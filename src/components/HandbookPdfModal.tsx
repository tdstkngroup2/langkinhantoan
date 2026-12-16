import React, { useCallback, useEffect, useRef, useState } from 'react';
import type {
  OnProgressParameters,
  PDFDocumentLoadingTask,
  PDFDocumentProxy,
  RenderTask,
} from 'pdfjs-dist';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  Scan,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { assetUrl } from '../utils/assets';
import { soundEngine } from '../utils/sound';

interface HandbookPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl?: string;
  initialPage?: number;
}

interface PdfCanvasPageProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  scale: number;
  eagerRender?: boolean;
  onRegisterElement?: (pageNumber: number, el: HTMLDivElement | null) => void;
  onBecameVisible?: (pageNumber: number) => void;
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2.4;
const ZOOM_STEP = 0.2;

function clampZoom(value: number): number {
  return Math.round(Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, value)) * 100) / 100;
}

const PdfCanvasPage: React.FC<PdfCanvasPageProps> = ({
  pdfDoc,
  pageNumber,
  scale,
  eagerRender = false,
  onRegisterElement,
  onBecameVisible,
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [shouldRender, setShouldRender] = useState(eagerRender || pageNumber <= 2);
  const [rendering, setRendering] = useState(true);

  const setWrapperNode = useCallback(
    (node: HTMLDivElement | null) => {
      wrapperRef.current = node;
      onRegisterElement?.(pageNumber, node);
    },
    [onRegisterElement, pageNumber]
  );

  // Lazy-enable rendering and active-page tracking in continuous scroll view
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldRender(true);
            if (entry.intersectionRatio >= 0.45) {
              onBecameVisible?.(pageNumber);
            }
          }
        }
      },
      { rootMargin: '320px 0px', threshold: [0.05, 0.45, 0.75] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onBecameVisible, pageNumber]);

  useEffect(() => {
    if (!shouldRender) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let activeTask: RenderTask | null = null;
    setRendering(true);

    (async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });

        canvas.width = Math.max(1, Math.floor(viewport.width * dpr));
        canvas.height = Math.max(1, Math.floor(viewport.height * dpr));
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        activeTask = page.render({
          canvas,
          viewport,
          transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
        });

        await activeTask.promise;
        if (!cancelled) setRendering(false);
      } catch (err) {
        const name = err instanceof Error ? err.name : '';
        if (!cancelled && name !== 'RenderingCancelledException') {
          setRendering(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      activeTask?.cancel();
    };
  }, [pdfDoc, pageNumber, scale, shouldRender]);

  return (
    <div
      ref={setWrapperNode}
      className="pdf-page-sheet"
      data-page-number={pageNumber}
      aria-label={`Trang ${pageNumber}`}
    >
      <canvas ref={canvasRef} className="pdf-page-canvas" />
      {rendering && (
        <div className="pdf-page-rendering-badge" aria-live="polite">
          Đang hiển thị trang {pageNumber}...
        </div>
      )}
      <div className="pdf-page-caption">
        <span>Cẩm nang Lăng Kính Nhỏ</span>
        <span>
          Trang {pageNumber} / {pdfDoc.numPages}
        </span>
      </div>
    </div>
  );
};

export const HandbookPdfModal: React.FC<HandbookPdfModalProps> = ({
  isOpen,
  onClose,
  pdfUrl,
  initialPage = 1,
}) => {
  const resolvedPdfUrl = pdfUrl ?? assetUrl('Cam-Nang-An-Toan-Lang-Kinh-Nho.pdf');
  const shellRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pageElementsRef = useRef<Record<number, HTMLDivElement | null>>({});
  const pendingInitialPageRef = useRef<number | null>(null);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomMode, setZoomMode] = useState<'fit' | 'manual'>('fit');
  const [manualScale, setManualScale] = useState(1);
  const [fitScale, setFitScale] = useState(1);
  const [basePageSize, setBasePageSize] = useState<{ width: number; height: number } | null>(null);
  const [loadProgress, setLoadProgress] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Load PDF document lazily when modal opens
  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    let loadingTask: PDFDocumentLoadingTask | null = null;
    let loadedDoc: PDFDocumentProxy | null = null;

    setIsLoading(true);
    setLoadError(null);
    setLoadProgress(0);
    setPdfDoc(null);
    setNumPages(0);
    const startPage = Math.max(1, initialPage);
    setCurrentPage(startPage);
    pendingInitialPageRef.current = startPage > 1 ? startPage : null;
    setZoomMode('fit');

    (async () => {
      try {
        const [pdfjs, workerMod] = await Promise.all([
          import('pdfjs-dist'),
          import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
        ]);
        if (cancelled) return;

        pdfjs.GlobalWorkerOptions.workerSrc = workerMod.default;
        const task = pdfjs.getDocument({ url: resolvedPdfUrl });
        loadingTask = task;

        task.onProgress = ({ loaded, total }: OnProgressParameters) => {
          if (cancelled) return;
          if (total > 0) {
            setLoadProgress(Math.min(100, Math.round((loaded / total) * 100)));
          }
        };

        const doc = await task.promise;
        if (cancelled) {
          await doc.cleanup();
          await task.destroy();
          return;
        }
        loadedDoc = doc;

        const firstPage = await doc.getPage(1);
        if (cancelled) return;
        const vp = firstPage.getViewport({ scale: 1 });

        setBasePageSize({ width: vp.width, height: vp.height });
        setNumPages(doc.numPages);
        setCurrentPage((prev) => Math.max(1, Math.min(doc.numPages, prev)));
        setPdfDoc(doc);
        setIsLoading(false);
        setLoadProgress(100);
      } catch (err) {
        if (cancelled) return;
        setLoadError(
          err instanceof Error ? err.message : 'Không thể khởi tạo trình hiển thị tài liệu.'
        );
        setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      void loadedDoc?.cleanup();
      void loadingTask?.destroy();
    };
  }, [isOpen, resolvedPdfUrl, initialPage]);

  // Scroll cleanly to requested initialPage once pages have rendered and sized
  useEffect(() => {
    if (!isOpen || !pdfDoc || !basePageSize || numPages === 0) return;
    const requested = pendingInitialPageRef.current;
    if (!requested) return;

    const target = Math.max(1, Math.min(numPages, requested));
    pendingInitialPageRef.current = null;
    setCurrentPage(target);

    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pageElementsRef.current[target]?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [isOpen, pdfDoc, basePageSize, numPages]);

  // Compute responsive fit-to-container scale whenever stage size or page dimensions change
  useEffect(() => {
    if (!isOpen || !basePageSize) return;
    const stage = stageRef.current;
    if (!stage) return;

    const updateFitScale = () => {
      const padX = window.innerWidth <= 640 ? 20 : 40;
      const availW = Math.max(240, stage.clientWidth - padX);
      const widthScale = availW / basePageSize.width;
      setFitScale(Math.max(0.35, Math.min(2.0, widthScale)));
    };

    updateFitScale();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateFitScale);
      return () => window.removeEventListener('resize', updateFitScale);
    }

    const observer = new ResizeObserver(updateFitScale);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [isOpen, basePageSize]);

  // Track fullscreen changes cleanly
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const activeScale = zoomMode === 'fit' ? fitScale : manualScale;
  const zoomPercent = Math.round(activeScale * 100);

  const goToPage = useCallback(
    (target: number) => {
      if (numPages <= 0) return;
      const clamped = Math.max(1, Math.min(numPages, target));
      setCurrentPage(clamped);
      soundEngine.playTap();

      const el = pageElementsRef.current[clamped];
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [numPages]
  );

  const handleZoomOut = useCallback(() => {
    const base = zoomMode === 'fit' ? fitScale : manualScale;
    setZoomMode('manual');
    setManualScale(clampZoom(base - ZOOM_STEP));
    soundEngine.playTap();
  }, [fitScale, manualScale, zoomMode]);

  const handleZoomIn = useCallback(() => {
    const base = zoomMode === 'fit' ? fitScale : manualScale;
    setZoomMode('manual');
    setManualScale(clampZoom(base + ZOOM_STEP));
    soundEngine.playTap();
  }, [fitScale, manualScale, zoomMode]);

  const handleFitWidth = useCallback(() => {
    setZoomMode('fit');
    soundEngine.playTap();
  }, []);

  const handleToggleFullscreen = async () => {
    const shell = shellRef.current;
    if (!shell) return;
    try {
      if (!document.fullscreenElement && shell.requestFullscreen) {
        await shell.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial on restricted browsers
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        goToPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft') {
        goToPage(currentPage - 1);
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPage, goToPage, handleZoomIn, handleZoomOut, isOpen, onClose]);

  const registerPageElement = useCallback((pageNum: number, el: HTMLDivElement | null) => {
    pageElementsRef.current[pageNum] = el;
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop pdf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-viewer-title"
      onClick={onClose}
    >
      <div
        ref={shellRef}
        className="pdf-viewer-shell"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="pdf-viewer-topbar">
          <div className="pdf-viewer-brand">
            <div className="pdf-viewer-icon" aria-hidden="true">
              <BookOpen size={18} />
            </div>
            <div className="pdf-viewer-title-group">
              <span className="pdf-viewer-eyebrow">ẤN PHẨM CHÍNH THỨC • NHÓM 2</span>
              <h2 id="pdf-viewer-title" className="pdf-viewer-title">
                Trình xem Cẩm nang
              </h2>
            </div>
          </div>

          <div className="pdf-viewer-top-actions">
            <button
              type="button"
              className="btn-ink btn-secondary pdf-btn-icon-label"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
              title={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span className="pdf-hide-sm">{isFullscreen ? 'Thu gọn' : 'Toàn màn hình'}</span>
            </button>

            <a
              href={resolvedPdfUrl}
              download="Cam-Nang-An-Toan-Lang-Kinh-Nho.pdf"
              className="btn-ink btn-secondary pdf-btn-icon-label"
              aria-label="Tải xuống"
              title="Tải xuống tài liệu Cẩm nang"
            >
              <Download size={15} />
              <span className="pdf-hide-sm">Tải xuống</span>
            </a>

            <button
              type="button"
              className="btn-ink btn-primary"
              onClick={onClose}
              aria-label="Đóng trình xem Cẩm nang"
            >
              <X size={16} />
              <span>Đóng</span>
            </button>
          </div>
        </header>

        <div className="pdf-viewer-toolbar">
          <nav className="pdf-page-pills" aria-label="Danh sách trang Cẩm nang">
            {numPages > 0 ? (
              Array.from({ length: numPages }, (_, idx) => {
                const pageNum = idx + 1;
                const active = pageNum === currentPage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    className={`pdf-page-pill ${active ? 'is-active' : ''}`}
                    onClick={() => goToPage(pageNum)}
                    aria-current={active ? 'page' : undefined}
                  >
                    Trang {pageNum}
                  </button>
                );
              })
            ) : (
              <span className="pdf-toolbar-hint">Cẩm nang An Toàn — Lăng Kính Nhỏ</span>
            )}
          </nav>

          <div className="pdf-zoom-controls" aria-label="Điều khiển thu phóng">
            <button
              type="button"
              className="pdf-tool-btn"
              onClick={handleZoomOut}
              disabled={activeScale <= MIN_ZOOM}
              aria-label="Thu nhỏ"
              title="Thu nhỏ (-)"
            >
              <ZoomOut size={15} />
            </button>

            <span className="pdf-zoom-readout" aria-live="polite">
              {zoomPercent}%
            </span>

            <button
              type="button"
              className="pdf-tool-btn"
              onClick={handleZoomIn}
              disabled={activeScale >= MAX_ZOOM}
              aria-label="Phóng to"
              title="Phóng to (+)"
            >
              <ZoomIn size={15} />
            </button>

            <button
              type="button"
              className={`pdf-tool-btn pdf-fit-btn ${zoomMode === 'fit' ? 'is-active' : ''}`}
              onClick={handleFitWidth}
              aria-label="Vừa khung"
              title="Tự động vừa khung màn hình"
            >
              <Scan size={14} />
              <span>Vừa khung</span>
            </button>
          </div>
        </div>

        <div ref={stageRef} className="pdf-viewer-stage is-scroll">
          {isLoading && (
            <div className="pdf-state-card" role="status" aria-live="polite">
              <div className="pdf-spinner" aria-hidden="true" />
              <strong>Đang tải Cẩm nang...</strong>
              <p>
                {loadProgress !== null && loadProgress > 0
                  ? `Đã tải ${loadProgress}% dữ liệu sách tranh`
                  : 'Đang chuẩn bị các trang sách minh họa'}
              </p>
              <div className="pdf-progress-track" aria-hidden="true">
                <div
                  className="pdf-progress-fill"
                  style={{ width: `${Math.max(8, loadProgress ?? 12)}%` }}
                />
              </div>
            </div>
          )}

          {!isLoading && loadError && (
            <div className="pdf-fallback-wrapper">
              <div className="pdf-fallback-banner">
                <span>
                  Trình duyệt đang dùng chế độ tương thích để hiển thị tài liệu ({loadError}).
                </span>
                <a
                  href={resolvedPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ink btn-secondary"
                >
                  <ExternalLink size={14} />
                  <span>Mở ở cửa sổ mới</span>
                </a>
              </div>
              <iframe
                src={resolvedPdfUrl}
                title="Cẩm nang Lăng Kính An Toàn"
                className="pdf-fallback-iframe"
              />
            </div>
          )}

          {!isLoading && !loadError && pdfDoc && (
            <div className="pdf-scroll-stack">
              {Array.from({ length: numPages }, (_, idx) => {
                const pageNum = idx + 1;
                return (
                  <PdfCanvasPage
                    key={pageNum}
                    pdfDoc={pdfDoc}
                    pageNumber={pageNum}
                    scale={activeScale}
                    eagerRender={Math.abs(pageNum - initialPage) <= 1}
                    onRegisterElement={registerPageElement}
                    onBecameVisible={setCurrentPage}
                  />
                );
              })}
            </div>
          )}
        </div>

        <footer className="pdf-viewer-footer">
          <button
            type="button"
            className="btn-ink btn-secondary"
            disabled={currentPage <= 1 || numPages === 0}
            onClick={() => goToPage(currentPage - 1)}
            aria-label="Trang Cẩm nang trước"
          >
            <ArrowLeft size={16} />
            <span>Trang trước</span>
          </button>

          <div className="pdf-footer-meta">
            <span className="pill-badge pdf-page-counter">
              {numPages > 0 ? `Trang ${currentPage} / ${numPages}` : 'Đang mở tài liệu...'}
            </span>
            <span className="pdf-shortcut-hint pdf-hide-sm">
              Phím ← / → chuyển trang • + / - thu phóng
            </span>
          </div>

          <button
            type="button"
            className="btn-ink btn-primary"
            disabled={numPages === 0 || currentPage >= numPages}
            onClick={() => goToPage(currentPage + 1)}
            aria-label="Trang Cẩm nang sau"
          >
            <span>Trang sau</span>
            <ArrowRight size={16} />
          </button>
        </footer>
      </div>
    </div>
  );
};

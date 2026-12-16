export interface HandbookComparisonRow {
  criteria: string;
  harassment: string;
  bullying: string;
}

export interface HandbookSubsection {
  title: string;
  summary?: string;
  bullets: string[];
}

export interface HandbookSection {
  id: string;
  partLabel: string;
  title: string;
  intro: string;
  highlightNote?: string;
  subsections: HandbookSubsection[];
  comparisonRows?: HandbookComparisonRow[];
}

export interface SupportChannel {
  source: string;
  whenToContact: string;
}

export const HOTLINE_111 = {
  title: 'Tổng đài Quốc gia Bảo vệ Trẻ em 111',
  number: '111',
  availability: 'Hoạt động 24/24 giờ • Miễn phí cuộc gọi và tư vấn',
  description:
    'Tiếp nhận thông tin, tư vấn và hỗ trợ kịp thời các vấn đề liên quan đến bảo vệ trẻ em và nguy cơ bị xâm hại, quấy rối, bắt nạt. Khi có nguy hiểm khẩn cấp, hãy tìm đến người lớn hoặc cơ quan chức năng tại địa phương ngay lập tức.',
};

export const HANDBOOK_SECTIONS: HandbookSection[] = [
  {
    id: 'intro',
    partLabel: 'Phần I',
    title: 'Lời ngỏ & Mục tiêu cẩm nang',
    intro:
      'Trong cuộc sống hằng ngày, chúng ta có thể gặp phải những hành vi khiến bản thân cảm thấy khó chịu, bị xúc phạm, đe dọa hoặc không được tôn trọng — từ trường học, nơi công cộng, các mối quan hệ quen biết đến không gian mạng.',
    highlightNote:
      'Hãy nhớ rằng: Bạn có quyền được tôn trọng, được an toàn và được lên tiếng khi quyền của mình bị xâm phạm.',
    subsections: [
      {
        title: 'Mục tiêu sau khi tìm hiểu cẩm nang',
        bullets: [
          'Nhận biết và phân biệt các hành vi quấy rối, bắt nạt.',
          'Hiểu về quyền riêng tư và ranh giới cá nhân.',
          'Nhận diện những dấu hiệu cảnh báo trong các tình huống không an toàn.',
          'Biết cách ứng phó khi bị quấy rối hoặc bắt nạt.',
          'Trang bị kỹ năng bảo vệ bản thân trên không gian mạng.',
          'Biết cách tìm kiếm sự giúp đỡ và hỗ trợ người khác.',
        ],
      },
    ],
  },
  {
    id: 'identify',
    partLabel: 'Phần II',
    title: 'Nhận diện Quấy rối và Bắt nạt',
    intro:
      'Quấy rối là những hành vi, lời nói, cử chỉ hoặc cách tiếp cận không được mong muốn, khiến người khác cảm thấy khó chịu, bị xúc phạm, bị đe dọa hoặc bị xâm phạm quyền và sự riêng tư. Bắt nạt là hành vi cố ý gây tổn thương thường có tính lặp lại và mất cân bằng quyền lực.',
    highlightNote:
      'Ghi nhớ: Cảm giác không thoải mái là tín hiệu đáng được chú ý. Bạn không cần chờ đến khi một tình huống trở nên nghiêm trọng mới tìm kiếm sự giúp đỡ.',
    subsections: [
      {
        title: 'Các hình thức quấy rối phổ biến',
        bullets: [
          'Quấy rối bằng lời nói: Nhận xét khiếm nhã về ngoại hình/cơ thể; dùng ngôn từ xúc phạm, chế giễu, đe dọa; liên tục đề nghị không mong muốn dù đã bị từ chối.',
          'Quấy rối bằng hành động, cử chỉ: Cố tình tiếp cận quá gần dù người khác không thoải mái; cử chỉ xúc phạm hoặc gợi dục; cố tình theo dõi hoặc làm phiền.',
          'Quấy rối thể chất & xâm phạm cơ thể: Tự ý chạm vào cơ thể khi chưa được đồng ý; cản trở, khống chế hoặc gây đau đớn.',
          'Quấy rối trên không gian mạng: Gửi tin nhắn/hình ảnh không mong muốn; đe dọa qua mạng; phát tán thông tin/ảnh riêng tư trái phép; giả mạo tài khoản xúc phạm danh dự.',
        ],
      },
      {
        title: '3 đặc điểm nhận diện hành vi bắt nạt (Quỹ Nhi đồng Liên Hợp Quốc) & các hình thức',
        bullets: [
          'Ý định: Có chủ đích gây tổn thương cho người khác.',
          'Sự lặp lại: Hành vi diễn ra nhiều lần hoặc có nguy cơ tiếp diễn.',
          'Mất cân bằng quyền lực: Người bị bắt nạt khó tự bảo vệ do chênh lệch sức mạnh, vị thế hoặc khả năng kiểm soát.',
          '4 hình thức: Bắt nạt thể chất (đánh, đẩy, phá đồ), lời nói (đặt biệt danh xúc phạm, đe dọa), tâm lý/xã hội (cô lập, tẩy chay, tung tin đồn) và trực tuyến.',
        ],
      },
      {
        title: '5 dấu hiệu cảnh báo cần chú ý',
        bullets: [
          'Một người liên tục phớt lờ lời từ chối của bạn.',
          'Có người cố tình kiểm soát các mối quan hệ hoặc hoạt động cá nhân của bạn.',
          'Bạn bị gây áp lực phải giữ bí mật về một hành vi khiến mình không thoải mái.',
          'Có người đe dọa, ép buộc hoặc dùng thông tin riêng tư để kiểm soát bạn.',
          'Bạn thường xuyên cảm thấy lo lắng, sợ hãi khi tiếp xúc với một người hoặc môi trường nhất định.',
        ],
      },
    ],
    comparisonRows: [
      {
        criteria: 'Bản chất',
        harassment: 'Hành vi không mong muốn, xâm phạm ranh giới',
        bullying: 'Hành vi cố ý gây tổn thương',
      },
      {
        criteria: 'Tần suất',
        harassment: 'Có thể xảy ra một hoặc nhiều lần',
        bullying: 'Thường có tính lặp lại',
      },
      {
        criteria: 'Mục đích',
        harassment: 'Xúc phạm, đe dọa, gây khó chịu hoặc xâm phạm',
        bullying: 'Thường nhằm gây tổn thương, áp đảo',
      },
      {
        criteria: 'Đối tượng',
        harassment: 'Người quen hoặc người lạ',
        bullying: 'Bạn bè, người cùng môi trường hoặc trên mạng',
      },
    ],
  },
  {
    id: 'boundaries',
    partLabel: 'Phần III',
    title: 'Ranh giới cá nhân & Quyền được tôn trọng',
    intro:
      'Ranh giới cá nhân giúp mỗi người xác định điều gì khiến mình thoải mái hoặc không thoải mái để bảo vệ quyền riêng tư, cơ thể, cảm xúc, thời gian và không gian cá nhân.',
    highlightNote:
      'Theo Điều 21 Luật Trẻ em năm 2016 (số 102/2016/QH13), trẻ em có quyền bất khả xâm phạm về đời sống riêng tư, bí mật cá nhân, bí mật gia đình và được bảo vệ danh dự, nhân phẩm.',
    subsections: [
      {
        title: '4 loại ranh giới cá nhân',
        bullets: [
          'Ranh giới thể chất: Bạn quyết định ai được tiếp xúc với cơ thể và không gian riêng tư của mình.',
          'Ranh giới cảm xúc: Không ai có quyền chế giễu, hạ thấp hoặc ép bạn phải cảm thấy theo ý họ.',
          'Ranh giới thông tin & riêng tư: Bạn kiểm soát tin nhắn, tài khoản, hình ảnh, mật khẩu của mình.',
          'Ranh giới trong các mối quan hệ: Quyền chọn bạn bè và từ chối mối quan hệ không lành mạnh.',
        ],
      },
      {
        title: 'Quyền được nói KHÔNG (không cần giải thích dài dòng)',
        bullets: [
          '“Mình không đồng ý với việc đó.”',
          '“Mình không cảm thấy thoải mái, hãy dừng lại.”',
          '“Mình không muốn chia sẻ thông tin này.”',
          '“Bạn hãy tôn trọng quyết định của mình.”',
          'Nếu từ chối trực tiếp gây nguy hiểm hơn, hãy ưu tiên rời đi và tìm hỗ trợ.',
        ],
      },
      {
        title: '5 nguyên tắc của Sự đồng thuận đúng nghĩa',
        bullets: [
          'Tự nguyện: Không bị ép buộc, đe dọa hay gây áp lực.',
          'Rõ ràng: Không suy diễn sự im lặng thành đồng ý.',
          'Cụ thể: Đồng ý việc này không đồng nghĩa đồng ý mọi việc khác.',
          'Có thể thay đổi: Có quyền rút lại sự đồng ý bất cứ lúc nào.',
          'Được tôn trọng: Khi một người từ chối, hành động cần dừng lại ngay (bất kể quen biết hay thân thiết).',
        ],
      },
      {
        title: 'Thực hành bảo vệ quyền riêng tư (Luật Trẻ em 2016)',
        bullets: [
          'Không tự ý xem điện thoại hoặc đọc tin nhắn riêng của người khác.',
          'Không chia sẻ hình ảnh, thông tin cá nhân khi chưa được phép.',
          'Không tiết lộ mật khẩu hoặc thông tin đăng nhập của bản thân.',
          'Tôn trọng ranh giới của người khác cũng quan trọng như bảo vệ ranh giới chính mình.',
        ],
      },
    ],
  },
  {
    id: 'skills',
    partLabel: 'Phần IV',
    title: 'Kỹ năng tự bảo vệ bản thân (Trực tiếp & Trên mạng)',
    intro:
      'Hãy tin vào cảm nhận bất an của bản thân để nhận diện sớm nguy cơ, ưu tiên thoát khỏi vùng nguy hiểm và lưu giữ chứng cứ an toàn.',
    subsections: [
      {
        title: '5 bước ứng phó khi bị quấy rối (linh hoạt theo tình huống)',
        bullets: [
          'Bước 1 — Nhận diện: Xác định hành vi khiến bạn không thoải mái hoặc bị xâm phạm.',
          'Bước 2 — Ưu tiên an toàn: Di chuyển ngay tới nơi đông người, sáng đèn hoặc có nhân viên/người lớn hỗ trợ.',
          'Bước 3 — Thể hiện ranh giới: Khi an toàn, nói rõ mình không đồng ý và yêu cầu dừng lại.',
          'Bước 4 — Tìm kiếm sự giúp đỡ: Chia sẻ với cha mẹ, giáo viên hoặc người lớn đáng tin cậy.',
          'Bước 5 — Ghi nhận sự việc: Ghi nhớ thời gian, địa điểm, diễn biến để phục vụ báo cáo.',
        ],
      },
      {
        title: 'Ứng phó khi bị bắt nạt',
        bullets: [
          'Không tự đổ lỗi cho bản thân; tìm kiếm sự giúp đỡ không phải yếu đuối.',
          'Không đáp trả bằng bạo lực hay lời lẽ xúc phạm.',
          'Chủ động chia sẻ với giáo viên, gia đình, tư vấn học đường và báo lại nếu tái diễn.',
        ],
      },
      {
        title: 'Bảo vệ bản thân trên không gian mạng',
        bullets: [
          'Hạn chế công khai địa chỉ, số điện thoại, lịch trình; giữ bí mật mật khẩu & mã xác thực một lần.',
          'Cân nhắc kết bạn người lạ; ngừng tương tác, chụp/quay màn hình lưu đường dẫn & tên tài khoản khi bị đe dọa.',
          'Dùng nút Chặn & Báo cáo của nền tảng, báo cho người lớn và tuyệt đối không phát tán tiếp hình ảnh nhạy cảm.',
        ],
      },
    ],
  },
  {
    id: 'support',
    partLabel: 'Phần V',
    title: 'Hỗ trợ người khác & Tìm kiếm sự giúp đỡ',
    intro:
      'Bạn không cần tự mình đối đầu với kẻ gây hại. Sự lắng nghe tôn trọng và hành động đúng lúc của bạn có thể bảo vệ chính bạn bè xung quanh.',
    subsections: [
      {
        title: 'Khi chứng kiến người khác bị quấy rối hoặc bắt nạt',
        bullets: [
          'Hỏi thăm và lắng nghe người đang gặp khó khăn; hỗ trợ họ đến nơi an toàn.',
          'Không cười đùa, cổ vũ hay chia sẻ nội dung bắt nạt.',
          'Báo cho giáo viên, người lớn có trách nhiệm và tôn trọng quyền riêng tư của nạn nhân.',
        ],
      },
      {
        title: 'Nên làm & Không nên làm khi lắng nghe chia sẻ',
        bullets: [
          'NÊN: Bình tĩnh lắng nghe, tin tưởng và khẳng định họ không có lỗi, hỏi họ cần giúp gì và cùng tìm người có trách nhiệm.',
          'KHÔNG NÊN: Đổ lỗi/nghi ngờ, ép kể lại nhiều lần, tự ý công khai câu chuyện, hứa giữ bí mật tuyệt đối khi có nguy cơ mất an toàn, hay tự ý đối đầu gây căng thẳng thêm.',
        ],
      },
    ],
  },
];

export const SUPPORT_CHANNELS: SupportChannel[] = [
  {
    source: 'Cha mẹ, người thân',
    whenToContact: 'Khi cần được lắng nghe và bảo vệ',
  },
  {
    source: 'Giáo viên chủ nhiệm',
    whenToContact: 'Khi xảy ra bắt nạt hoặc quấy rối ở trường',
  },
  {
    source: 'Ban giám hiệu, tư vấn học đường',
    whenToContact: 'Khi cần nhà trường can thiệp và hỗ trợ',
  },
  {
    source: 'Người lớn đáng tin cậy',
    whenToContact: 'Khi không thể chia sẻ với gia đình hoặc giáo viên',
  },
  {
    source: 'Tổng đài 111 (24/24 — Miễn phí)',
    whenToContact: 'Khi trẻ em cần tư vấn, thông báo hoặc tố giác nguy cơ, hành vi xâm hại',
  },
];

export const GOLDEN_RULES: string[] = [
  'Hiểu rõ quyền và ranh giới cá nhân.',
  'Không xem nhẹ cảm giác bất an của bản thân.',
  'Có quyền từ chối những điều khiến mình không thoải mái.',
  'Tôn trọng cơ thể và quyền riêng tư của người khác.',
  'Không chia sẻ thông tin cá nhân tùy tiện.',
  'Chủ động nhận diện những dấu hiệu cảnh báo nguy hiểm.',
  'Ưu tiên sự an toàn thay vì cố gắng đối đầu.',
  'Không im lặng khi cần được giúp đỡ.',
  'Không thờ ơ trước hành vi quấy rối và bắt nạt.',
  'Luôn tìm đến người đáng tin cậy khi cần hỗ trợ.',
];

export const HANDBOOK_REFERENCES: string[] = [
  'Quỹ Nhi đồng Liên Hợp Quốc tại Việt Nam: Bảo vệ trẻ em; Bắt nạt trực tuyến — Không gian ảo, tổn hại với trẻ là thật!; An toàn không gian mạng.',
  'Luật Trẻ em số 102/2016/QH13 (05/04/2016), Điều 21 về quyền bí mật đời sống riêng tư của trẻ em.',
  'Hiến pháp nước CHXHCN Việt Nam năm 2013 (Điều 21) & Bộ luật Dân sự số 91/2015/QH13 (Điều 38).',
  'Tổng đài Quốc gia Bảo vệ Trẻ em — Số điện thoại: 111.',
  'Báo Tuổi Trẻ (“Khi con lớn dần, ranh giới yêu thương thay đổi?”) & Chuyên mục Gia đình (“Sách hướng dẫn bố mẹ bảo vệ con khỏi bị quấy rối tình dục”).',
];

import React from 'react';
import { AvatarId, CharacterSpriteId } from '../types/game';
import { assetUrl } from '../utils/assets';

interface CharacterAvatarProps {
  avatarId: AvatarId;
  sprite?: CharacterSpriteId;
  size?: number;
}

const AVATAR_PALETTES: Record<
  AvatarId,
  { bg: string; hair: string; shirt: string; skin: string; label: string }
> = {
  player_female: {
    bg: '#FDEAE6',
    hair: '#4A2C22',
    shirt: '#48607D',
    skin: '#FFE3CE',
    label: 'Nữ sinh',
  },
  player_male: {
    bg: '#E6F1F8',
    hair: '#322520',
    shirt: '#2C5F84',
    skin: '#FCDCC3',
    label: 'Nam sinh',
  },
  friend_female: {
    bg: '#FEF2D9',
    hair: '#5A3828',
    shirt: '#DC5846',
    skin: '#FFE4D0',
    label: 'Bạn nữ',
  },
  friend_male: {
    bg: '#F3ECE4',
    hair: '#3A2820',
    shirt: '#D98A1C',
    skin: '#F9D6BC',
    label: 'Bạn nam',
  },
  teacher: {
    bg: '#E2F4ED',
    hair: '#2E1F18',
    shirt: '#1F7258',
    skin: '#FFE2CC',
    label: 'Cô giáo',
  },
  mother: {
    bg: '#FDEAE6',
    hair: '#3B2820',
    shirt: '#B34C5C',
    skin: '#FFE0C9',
    label: 'Mẹ',
  },
  family_uncle: {
    bg: '#FEF2D9',
    hair: '#50423B',
    shirt: '#6E5245',
    skin: '#F5CEA8',
    label: 'Người lớn',
  },
  stranger: {
    bg: '#ECE6E1',
    hair: '#2A1B14',
    shirt: '#544640',
    skin: '#ECC4A4',
    label: 'Người lạ',
  },
  staff: {
    bg: '#E2F4ED',
    hair: '#2D221D',
    shirt: '#2C5F84',
    skin: '#F6D3B8',
    label: 'Hỗ trợ',
  },
  anonymous: {
    bg: '#FCE8EA',
    hair: '#2A1B14',
    shirt: '#B32636',
    skin: '#DFD6D2',
    label: 'Ẩn danh',
  },
  thought: {
    bg: '#FEF2D9',
    hair: '#4A2C22',
    shirt: '#D98A1C',
    skin: '#FFE3CE',
    label: 'Suy nghĩ',
  },
};

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  avatarId,
  sprite,
  size = 56,
}) => {
  const palette = AVATAR_PALETTES[avatarId] ?? AVATAR_PALETTES.player_female;

  if (sprite) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 14,
          border: '2px solid var(--border-ink)',
          backgroundColor: palette.bg,
          flexShrink: 0,
          overflow: 'hidden',
          boxShadow: '0 2px 0 var(--border-ink)',
        }}
        aria-hidden="true"
      >
        <img
          src={assetUrl(`assets/characters/sprites/${sprite}.png`)}
          alt=""
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 14%',
            transform: 'scale(1.18)',
            display: 'block',
          }}
        />
      </div>
    );
  }

  const isThought = avatarId === 'thought';
  const isAnonymous = avatarId === 'anonymous';

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 14,
        border: '2px solid var(--border-ink)',
        backgroundColor: palette.bg,
        flexShrink: 0,
        overflow: 'hidden',
        display: 'grid',
        placeItems: 'center',
        boxShadow: '0 2px 0 var(--border-ink)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none">
        {isThought ? (
          <>
            <circle cx="20" cy="48" r="4" fill="#FFFDF8" stroke="#2A1B14" strokeWidth="2.5" />
            <circle cx="28" cy="40" r="6" fill="#FFFDF8" stroke="#2A1B14" strokeWidth="2.5" />
            <path
              d="M24 22C24 16.5 28.5 13 34 13C38.2 13 41.8 15.2 43.2 18.5C47 18.8 50 21.8 50 25.6C50 29.5 46.8 32.5 42.8 32.5H25.5C21.8 32.5 19 29.8 19 26.2C19 23.2 21.1 20.8 24 20.2"
              fill="#FFFDF8"
              stroke="#2A1B14"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="30" cy="24" r="2" fill="#DC5846" />
            <circle cx="36" cy="24" r="2" fill="#DC5846" />
            <circle cx="42" cy="24" r="2" fill="#DC5846" />
          </>
        ) : isAnonymous ? (
          <>
            <path
              d="M14 60C14 48 22 42 32 42C42 42 50 48 50 60"
              fill={palette.shirt}
              stroke="#2A1B14"
              strokeWidth="2.5"
            />
            <circle cx="32" cy="28" r="14" fill="#3D2B24" stroke="#2A1B14" strokeWidth="2.5" />
            <text
              x="32"
              y="34"
              textAnchor="middle"
              fill="#FFF7EB"
              fontSize="18"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              ?
            </text>
          </>
        ) : (
          <>
            <path
              d="M13 62C13 48.5 21 43 32 43C43 43 51 48.5 51 62"
              fill={palette.shirt}
              stroke="#2A1B14"
              strokeWidth="2.5"
            />
            <path
              d="M25 44L32 51L39 44"
              fill="#FFFDF8"
              stroke="#2A1B14"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle
              cx="32"
              cy="28"
              r="13"
              fill={palette.skin}
              stroke="#2A1B14"
              strokeWidth="2.5"
            />
            <circle cx="27" cy="29" r="2.1" fill="#2A1B14" />
            <circle cx="37" cy="29" r="2.1" fill="#2A1B14" />
          </>
        )}
      </svg>
    </div>
  );
};

import React from 'react';
import {
  BookOpen,
  Feather,
  GraduationCap,
  Rocket,
  Star,
  Trophy,
} from 'lucide-react';
import type { LiveAvatarId } from '../types/liveQuiz';

export const LIVE_AVATAR_OPTIONS: Array<{
  id: LiveAvatarId;
  label: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
}> = [
  {
    id: 'book',
    label: 'Kitap',
    bgClass: 'bg-[#EDE3F7]',
    textClass: 'text-[#4B2E6B]',
    borderClass: 'border-[#CFBBE7]',
  },
  {
    id: 'feather',
    label: 'Kalem',
    bgClass: 'bg-[#FCEBD9]',
    textClass: 'text-[#C2591D]',
    borderClass: 'border-[#ECC49D]',
  },
  {
    id: 'star',
    label: 'Yıldız',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200',
  },
  {
    id: 'owl',
    label: 'Bilge',
    bgClass: 'bg-[#E6F4ED]',
    textClass: 'text-[#2D6A4F]',
    borderClass: 'border-[#BBE0CD]',
  },
  {
    id: 'trophy',
    label: 'Kupa',
    bgClass: 'bg-sky-50',
    textClass: 'text-sky-700',
    borderClass: 'border-sky-200',
  },
  {
    id: 'rocket',
    label: 'Roket',
    bgClass: 'bg-rose-50',
    textClass: 'text-rose-700',
    borderClass: 'border-rose-200',
  },
];

export const LiveAvatarBadge: React.FC<{
  avatarId: LiveAvatarId;
  size?: 'sm' | 'md' | 'lg';
}> = ({ avatarId, size = 'md' }) => {
  const meta =
    LIVE_AVATAR_OPTIONS.find((item) => item.id === avatarId) ??
    LIVE_AVATAR_OPTIONS[0];

  const boxSize =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : size === 'lg'
        ? 'w-12 h-12 rounded-xl'
        : 'w-10 h-10 rounded-xl';
  const iconSize =
    size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';

  const renderIcon = () => {
    switch (avatarId) {
      case 'book':
        return <BookOpen className={iconSize} />;
      case 'feather':
        return <Feather className={iconSize} />;
      case 'star':
        return <Star className={iconSize} />;
      case 'owl':
        return <GraduationCap className={iconSize} />;
      case 'trophy':
        return <Trophy className={iconSize} />;
      case 'rocket':
        return <Rocket className={iconSize} />;
    }
  };

  return (
    <span
      aria-hidden="true"
      className={`${boxSize} ${meta.bgClass} ${meta.textClass} border ${meta.borderClass} inline-flex items-center justify-center shrink-0`}
    >
      {renderIcon()}
    </span>
  );
};

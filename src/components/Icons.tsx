import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  Info,
  Keyboard,
  Layers,
  LayoutGrid,
  MapPin,
  Menu,
  Minus,
  Plus,
  X,
} from 'lucide-react';

export type IconName =
  | 'menu'
  | 'close'
  | 'arrowDown'
  | 'arrowRight'
  | 'arrowUpRight'
  | 'bookOpen'
  | 'chevronLeft'
  | 'chevronRight'
  | 'clock'
  | 'compass'
  | 'eye'
  | 'info'
  | 'grid'
  | 'view2d'
  | 'keyboard'
  | 'mapPin'
  | 'plus'
  | 'minus'
  | 'check';

const ICON_REGISTRY = {
  menu: Menu,
  close: X,
  arrowDown: ArrowDown,
  arrowRight: ArrowRight,
  arrowUpRight: ArrowUpRight,
  bookOpen: BookOpen,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  clock: Clock,
  compass: Compass,
  eye: Eye,
  info: Info,
  grid: LayoutGrid,
  view2d: Layers,
  keyboard: Keyboard,
  mapPin: MapPin,
  plus: Plus,
  minus: Minus,
  check: Check,
} as const;

interface IconProps {
  name: IconName;
  size?: 16 | 20 | 24;
  className?: string;
}

/**
 * Single-source Museum Icon Registry (lucide-react).
 * Uniform strokeWidth={1.5}, inherits currentColor, decorative aria-hidden by default.
 */
export function Icon({ name, size = 16, className }: IconProps) {
  const Component = ICON_REGISTRY[name];
  return (
    <Component
      size={size}
      strokeWidth={1.5}
      aria-hidden="true"
      className={className}
    />
  );
}

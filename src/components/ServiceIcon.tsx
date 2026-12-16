import {
  MessagesSquare,
  PanelsTopLeft,
  Sparkles,
  ChartNoAxesCombined,
  ServerCog,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceId } from '@/lib/content';

const icons = {
  consulting: MessagesSquare,
  development: PanelsTopLeft,
  ai: Sparkles,
  data: ChartNoAxesCombined,
  it: ServerCog,
  automation: Zap,
} satisfies Record<ServiceId, LucideIcon>;

export default function ServiceIcon({
  id,
  size = 24,
  className,
}: {
  id: ServiceId;
  size?: number;
  className?: string;
}) {
  const Icon = icons[id];
  return (
    <Icon
      size={size}
      strokeWidth={1.75}
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  );
}

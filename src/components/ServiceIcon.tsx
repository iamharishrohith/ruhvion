import {
  BarChart3,
  Building2,
  Code2,
  Compass,
  Cpu,
  Film,
  Handshake,
  Kanban,
  Landmark,
  Layers,
  LayoutGrid,
  Megaphone,
  MessageSquare,
  Palette,
  Search,
  Share2,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { ServiceIconKey } from "@/lib/ruhvion-data";

const ICON_MAP = {
  building: Building2,
  shield: ShieldCheck,
  handshake: Handshake,
  landmark: Landmark,
  compass: Compass,
  code: Code2,
  wrench: Wrench,
  layout: LayoutGrid,
  kanban: Kanban,
  barChart: BarChart3,
  search: Search,
  megaphone: Megaphone,
  palette: Palette,
  film: Film,
  share2: Share2,
  messageSquare: MessageSquare,
  layers: Layers,
  cpu: Cpu,
} as const;

export function ServiceIcon({
  name,
  className = "h-4 w-4",
  strokeWidth = 1.7,
}: {
  name: ServiceIconKey;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

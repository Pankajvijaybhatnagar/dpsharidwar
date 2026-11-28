import {
  BookOpen, Bus, School, Users, Flame, FlaskConical, HeartPulse, Landmark, Library, Monitor, Music, Palette, Sigma, TrendingUp, Trophy,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  book: BookOpen, flame: Flame, trophy: Trophy, palette: Palette, flask: FlaskConical, sigma: Sigma,
  monitor: Monitor, music: Music, library: Library, bus: Bus, heart: HeartPulse, chart: TrendingUp, landmark: Landmark, school: School, users: Users,
};

export default function Icon({ name, className }: { name: string; className?: string }) {
  const C = map[name] ?? BookOpen;
  return <C className={className} />;
}

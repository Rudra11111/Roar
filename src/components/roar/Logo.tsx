import { Flame } from "lucide-react";
import { Link } from "react-router-dom";

export const Logo = ({ compact = false }: { compact?: boolean }) => (
  <Link to="/" className="group flex items-center gap-2.5">
    <div className="relative flex h-9 w-9 items-center justify-center rounded-sm bg-primary shadow-button transition-transform group-hover:scale-105">
      <Flame className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
    </div>
    <div className="flex flex-col leading-none">
      <span className="font-display text-[26px] tracking-wide text-foreground">ROAR</span>
      {!compact && (
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-primary">Fire Safety</span>
      )}
    </div>
  </Link>
);

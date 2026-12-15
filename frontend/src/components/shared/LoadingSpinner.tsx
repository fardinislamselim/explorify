import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const SIZE_CLASSES = {
  sm: "size-4",
  md: "size-6",
  lg: "size-10",
} as const;

export function LoadingSpinner({
  size = "md",
  label = "Loading...",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn("inline-flex flex-col items-center justify-center gap-3", className)}
    >
      <Loader2 className={cn("animate-spin text-[#0e76e2]", SIZE_CLASSES[size])} />
      <span className="sr-only">{label}</span>
    </div>
  );
}

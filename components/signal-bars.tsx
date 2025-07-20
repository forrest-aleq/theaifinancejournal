import { cn } from "@/lib/utils"

interface SignalBarsProps {
  strength: 1 | 2 | 3 | 4 | 5
  className?: string
}

export function SignalBars({ strength, className }: SignalBarsProps) {
  return (
    <div className={cn("signal-bars", className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className={cn("signal-bar", i >= strength && "noise-bar")} />
      ))}
    </div>
  )
}

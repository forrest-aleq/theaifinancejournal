import { cn } from "@/lib/utils"

interface SignalWaveProps {
  className?: string
}

export function SignalWave({ className }: SignalWaveProps) {
  return <div className={cn("signal-wave", className)} />
}

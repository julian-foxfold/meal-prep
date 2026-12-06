import * as React from "react"
import { cn } from "cn"

/* a 40px field drawn in the muted grey so its edge reads at 3:1; focus is the page's outline */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-lg border border-input bg-paper px-3 text-base text-ink transition-colors duration-(--dur-micro) placeholder:text-muted disabled:cursor-not-allowed disabled:bg-paper-2 disabled:opacity-50 aria-invalid:border-error",
        className
      )}
      {...props}
    />
  )
}

export { Input }

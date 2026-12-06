import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

/* a tag carries state and nothing else: in is pale basil, out is outlined, on is ink-filled */
const badgeVariants = cva(
  "inline-flex h-6 w-fit shrink-0 items-center gap-1 rounded-pill px-3 text-xs font-semibold whitespace-nowrap transition-colors duration-(--dur-micro)",
  {
    variants: {
      variant: {
        in: "bg-accent-soft text-accent-soft-ink",
        out: "text-muted shadow-[inset_0_0_0_1px_var(--color-rule)]",
        on: "bg-ink text-paper",
      },
    },
    defaultVariants: {
      variant: "out",
    },
  }
)

function Badge({
  className,
  variant = "out",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }

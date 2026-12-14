import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { cn } from "@/lib/utils"

export const Callout = ({
  title,
  children,
  icon,
  className,
  variant = "default",
  ...props
}: Omit<React.ComponentProps<typeof Alert>, "variant"> & {
  icon?: React.ReactNode
  variant?: "default" | "info" | "warning"
}) => (
  <Alert
    data-variant={variant}
    className={cn(
      "bg-surface text-surface-foreground mt-6 w-auto border-none md:-mx-1",
      variant === "info" &&
        "border border-emerald-600/60 bg-emerald-50 text-emerald-950 dark:border-emerald-500/80 dark:bg-emerald-950/80 dark:text-emerald-50",
      variant === "warning" &&
        "border border-amber-500/50 bg-amber-500/10 text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/50 dark:text-amber-50",
      className
    )}
    {...props}
  >
    {icon}
    {title && <AlertTitle>{title}</AlertTitle>}
    <AlertDescription
      className={cn(
        "text-card-foreground/80",
        variant === "info" && "text-emerald-900/90 dark:text-emerald-100/90",
        variant === "warning" && "text-amber-900/90 dark:text-amber-100/90"
      )}
    >
      {children}
    </AlertDescription>
  </Alert>
)

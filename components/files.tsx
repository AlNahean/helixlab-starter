import { FileIcon, FolderIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export function Files({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "bg-surface/50 my-4 rounded-lg border p-3 font-mono text-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function Folder({
  name,
  children,
  className,
}: {
  name: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("space-y-1", className)}>
      <div className="flex items-center gap-2 py-0.5">
        <FolderIcon className="text-muted-foreground size-4 shrink-0" />
        <span className="font-medium">{name}</span>
      </div>
      {children && (
        <div className="border-border/60 ml-2 space-y-1 border-l pl-4">
          {children}
        </div>
      )}
    </div>
  )
}

export function File({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  return (
    <div className={cn("flex items-center gap-2 py-0.5", className)}>
      <FileIcon className="text-muted-foreground size-4 shrink-0" />
      <span className="text-muted-foreground">{name}</span>
    </div>
  )
}

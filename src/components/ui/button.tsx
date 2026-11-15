import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
        primary:
          "h-10 gap-1.5 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-[0_0_0_1px_rgba(255,255,255,0.15)_inset] hover:bg-brand-hover active:bg-brand-active",
        dark: "h-10 gap-1.5 rounded-md border border-input bg-secondary px-4 text-sm font-medium text-secondary-foreground hover:bg-[#262626]",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
        none: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// "primary" and "dark" carry their own height/padding/gap classes, so the
// "size" variant (appended after "variant" in cva's output) must not also
// apply its own — otherwise tailwind-merge keeps size's classes as the
// later-occurring ones and silently overrides the variant's sizing.
function resolveButtonSize(
  variant: VariantProps<typeof buttonVariants>["variant"],
  size: VariantProps<typeof buttonVariants>["size"]
) {
  return size ?? (variant === "primary" || variant === "dark" ? "none" : "default")
}

// For styling a <Link>/<a> as a button (navigation, not a real <button>)
// without going through the Button/Base UI component at all. Always use
// this instead of calling buttonVariants() directly, so primary/dark keep
// their own sizing instead of being overridden by the default size variant.
function buttonClassName({
  variant,
  size,
  className,
}: VariantProps<typeof buttonVariants> & { className?: string }) {
  return cn(buttonVariants({ variant, size: resolveButtonSize(variant, size), className }))
}

function Button({
  className,
  variant = "default",
  size,
  nativeButton,
  render,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  // Every `render` usage in this codebase replaces the button with an <a> /
  // <Link> (navigation styled as a button), never a native <button>, so
  // nativeButton must be false there — otherwise Base UI warns that it
  // expected a real <button> and strips native button semantics.
  const resolvedNativeButton = nativeButton ?? !render

  return (
    <ButtonPrimitive
      data-slot="button"
      nativeButton={resolvedNativeButton}
      render={render}
      className={buttonClassName({ variant, size: resolveButtonSize(variant, size), className: className as string | undefined })}
      {...props}
    />
  )
}

export { Button, buttonVariants, buttonClassName }

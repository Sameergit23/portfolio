import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { TransitionLink } from "@/components/transition/transition-link";
import { cn } from "@/lib/cn";
import { ArrowIcon, type ArrowDirection } from "./arrow-icon";

type ButtonVariant = "primary" | "secondary";
type ButtonTone = "default" | "inverse";

type ButtonOwnProps = {
  /** primary: accent fill. secondary: 1px outline. Defaults to primary. */
  variant?: ButtonVariant;
  /**
   * default: on paper. inverse: on the footer, an ink block in light mode; in dark mode the
   * footer is surface, so the default colours come back.
   */
  tone?: ButtonTone;
  /** Trailing arrow. Primary shows a right arrow by default (DESIGN.md); pass false to hide it. */
  arrow?: ArrowDirection | false;
  children: ReactNode;
  className?: string;
};

type ButtonAsLink = ButtonOwnProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof ButtonOwnProps | "href"> & {
    /** Renders a link. Internal paths play the page transition; downloads stay plain links. */
    href: string;
  };

type ButtonAsButton = ButtonOwnProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof ButtonOwnProps> & {
    href?: never;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

// Hover: a block of colour crosses the button (the wipe utilities in globals.css).
const variantClasses: Record<ButtonTone, Record<ButtonVariant, string>> = {
  default: {
    // Paper text is white in light mode and near-black in dark mode, as DESIGN.md specifies.
    primary: "bg-accent text-paper wipe-ink",
    secondary: "border border-ink text-ink wipe-ink hover:text-paper",
  },
  // On an ink block an ink hover would disappear, so hover inverts to paper instead. In dark
  // mode the footer is surface (#171717), where paper text would vanish: back to the defaults.
  inverse: {
    primary: "bg-accent text-paper wipe-paper hover:text-ink dark:wipe-ink dark:hover:text-paper",
    secondary:
      "border border-paper text-paper wipe-paper hover:text-ink dark:border-ink dark:text-ink dark:wipe-ink dark:hover:text-paper",
  },
};

/**
 * DESIGN.md button: 56px tall, 28px side padding, 15px/600 label, optional trailing arrow.
 * Renders <a> when href is given, otherwise <button type="button">.
 */
export function Button({
  variant = "primary",
  tone = "default",
  arrow,
  className,
  children,
  ...rest
}: ButtonProps) {
  const icon = arrow ?? (variant === "primary" ? "right" : false);
  const classes = cn(
    "wipe relative inline-flex h-14 items-center justify-center gap-2 px-7 font-sans text-[15px] leading-none font-semibold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-70",
    variantClasses[tone][variant],
    className,
  );
  const content = (
    <>
      {children}
      {icon && <ArrowIcon direction={icon} />}
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return href.startsWith("/") && anchorProps.download === undefined ? (
      <TransitionLink href={href} className={classes} {...anchorProps}>
        {content}
      </TransitionLink>
    ) : (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const { type = "button", ...buttonProps } = rest;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}

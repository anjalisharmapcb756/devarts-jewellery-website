import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  tone?: "default" | "muted" | "secondary";
  size?: "md" | "lg";
  border?: boolean;
  id?: string;
};

const toneStyles: Record<NonNullable<SectionProps["tone"]>, string> = {
  default: "bg-background",
  muted: "bg-surface-muted",
  secondary: "bg-background-secondary",
};

const sizeStyles: Record<NonNullable<SectionProps["size"]>, string> = {
  md: "py-section",
  lg: "py-section-lg",
};

export function Section({
  children,
  className = "",
  tone = "default",
  size = "md",
  border = false,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={[
        toneStyles[tone],
        sizeStyles[size],
        border ? "border-y border-border" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </section>
  );
}

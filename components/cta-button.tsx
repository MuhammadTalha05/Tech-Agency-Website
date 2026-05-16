import { ArrowUpRight, CalendarDays } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { calendlyUrl } from "@/lib/utils";

type CtaButtonProps = {
  label?: string;
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
  href?: string;
};

export function CtaButton({
  label = "Book Free Consultation",
  variant = "default",
  size = "default",
  href = calendlyUrl,
}: CtaButtonProps) {
  const isExternal = href.startsWith("http");
  const icon =
    label.includes("Book") || label.includes("Schedule") ? (
      <CalendarDays className="h-4 w-4" />
    ) : (
      <ArrowUpRight className="h-4 w-4" />
    );

  return (
    <Button asChild variant={variant} size={size}>
      {isExternal ? (
        <a href={href} target="_blank" rel="noreferrer">
          {icon}
          {label}
        </a>
      ) : (
        <Link href={href} prefetch>
          {icon}
          {label}
        </Link>
      )}
    </Button>
  );
}

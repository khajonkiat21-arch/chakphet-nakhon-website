import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { lineConfig } from "@/config/site";

type FloatingLineButtonProps = {
  href?: string;
  label?: string;
};

export function FloatingLineButton({
  href = lineConfig.href,
  label = lineConfig.floatingLabel,
}: FloatingLineButtonProps) {
  return (
    <Button
      asChild
      size="lg"
      className="fixed bottom-4 right-3 z-50 h-12 rounded-full px-4 shadow-[0_12px_30px_rgba(34,34,34,0.2)] ring-4 ring-primary/25 animate-pulse md:bottom-5 md:right-6 md:h-14 md:px-4"
    >
      <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="text-sm leading-tight md:hidden">LINE</span>
        <span className="hidden max-w-none text-sm leading-tight md:inline">
          {label}
        </span>
      </a>
    </Button>
  );
}

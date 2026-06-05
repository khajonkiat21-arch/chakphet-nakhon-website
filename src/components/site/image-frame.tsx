import Image from "next/image";
import { cn } from "@/lib/utils";

type ImageFrameProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function ImageFrame({ src, alt, className, priority }: ImageFrameProps) {
  return (
    <div
      className={cn(
        "relative min-h-[260px] overflow-hidden rounded-lg border border-border bg-secondary",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}

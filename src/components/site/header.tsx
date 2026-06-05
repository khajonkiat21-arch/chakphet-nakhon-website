import { MessageCircle } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { imagePaths, siteConfig } from "@/config/site";

const navItems = [
  { label: "สินค้า", href: "#products" },
  { label: "แบรนด์", href: "#brands" },
  { label: "ส่งมอบ", href: "#delivery" },
  { label: "รีวิว", href: "#reviews" },
  { label: "ติดต่อ", href: "#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 leading-tight">
          <span className="relative h-10 w-10 overflow-hidden rounded-md border border-border bg-white">
            <Image src={imagePaths.logo} alt={siteConfig.name} fill sizes="40px" className="object-cover" />
          </span>
          <span className="flex flex-col">
            <span className="text-base font-bold md:text-lg">{siteConfig.name}</span>
            <span className="text-xs text-muted-foreground">
              จำหน่ายและซ่อมจักรเย็บผ้า ขอนแก่น
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>
        <Button asChild variant="accent" size="sm">
          <a href={siteConfig.line.href} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            LINE
          </a>
        </Button>
      </div>
    </header>
  );
}

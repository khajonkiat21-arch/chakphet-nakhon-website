import { CheckCircle2, MapPin, MessageCircle, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ImageFrame } from "@/components/site/image-frame";
import { imagePaths, siteConfig } from "@/config/site";

const highlights = [
  "มีหน้าร้านจริงที่ขอนแก่น",
  "รับประกันงานบริการ",
  "แนะนำรุ่นให้เหมาะกับงบ",
];

const stats = [
  { value: "4 แบรนด์", label: "BRUCE, Jack, SHUNFA, Janome" },
  { value: "2 เบอร์", label: "โทรและ LINE ปรึกษาได้" },
  { value: "ทุกวัน", label: "เปิดให้บริการพร้อมดูแลหลังการขาย" },
];

export function HeroSection() {
  return (
    <section id="top" className="overflow-hidden bg-secondary/55">
      <div className="container grid items-center gap-10 py-10 md:min-h-[calc(100vh-4rem)] md:grid-cols-[1fr_0.95fr] md:py-14">
        <div>
          <Badge className="mb-5 border border-primary/35 bg-white/80 shadow-sm">
            ร้านจักรเย็บผ้าและงานซ่อมครบวงจร ขอนแก่น
          </Badge>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
            จักรเย็บผ้าคุณภาพดี ราคาเข้าถึงได้ พร้อมดูแลหลังการขายจริง
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            ร้านจักรเพชรนครคัดจักรใหม่ จักรมือสอง และบริการซ่อมครบวงจร
            พร้อมช่วยดูอาการ เลือกรุ่น และแนะนำให้เหมาะกับงานจริงของคุณ
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="accent">
              <a href={siteConfig.line.href} target="_blank" rel="noreferrer">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                ปรึกษาฟรีผ่าน LINE
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#products">ดูสินค้าและบริการ</a>
            </Button>
          </div>
          <ul className="mt-7 grid gap-3 text-sm font-medium sm:grid-cols-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-md bg-white/65 px-3 py-2 shadow-sm">
                <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.value} className="rounded-lg border border-border bg-white/75 p-4 shadow-sm">
                <p className="text-xl font-extrabold">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <ImageFrame
            src={imagePaths.hero}
            alt="จักรเย็บผ้าอุตสาหกรรมคุณภาพดี"
            className="min-h-[340px] border-white/80 bg-white shadow-soft md:min-h-[560px]"
            priority
          />
          <div className="absolute -bottom-5 left-4 right-4 grid gap-3 rounded-lg border border-border bg-white/95 p-4 shadow-soft backdrop-blur sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-primary text-primary" aria-hidden="true" />
              <span className="text-sm font-bold">รีวิวลูกค้าจริง</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="text-sm font-bold">มีรับประกันค่าแรง</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="text-sm font-bold">หน้าร้านขอนแก่น</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

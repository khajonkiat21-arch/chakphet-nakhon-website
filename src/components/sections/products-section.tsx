import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageFrame } from "@/components/site/image-frame";
import { SectionHeading } from "@/components/site/section-heading";
import { imagePaths, siteConfig } from "@/config/site";

const products = [
  {
    title: "จักรใหม่",
    text: "จักรอุตสาหกรรมและจักรครัวเรือนจาก BRUCE, Jack, SHUNFA และ Janome พร้อมคำแนะนำก่อนซื้อและรับประกันค่าแรง 1 ปี",
    image: imagePaths.newProducts,
    alt: "จักรเย็บผ้าใหม่สำหรับงานอุตสาหกรรมและครัวเรือน",
  },
  {
    title: "จักรมือสองคัดสภาพ",
    text: "สต็อกเปลี่ยนตามการซื้อขาย เราตรวจเช็กก่อนส่งมอบและรับประกันค่าแรง 3 เดือน สอบถามรุ่นล่าสุดทาง LINE ได้เลย",
    image: imagePaths.usedProducts,
    alt: "จักรเย็บผ้ามือสองพร้อมตรวจเช็กก่อนส่งมอบ",
  },
  {
    title: "บริการซ่อม",
    text: "ตรวจเช็กอาการเสีย ให้คำแนะนำก่อนซ่อม พร้อมงานดูแลหลังการซ่อมสำหรับจักรอุตสาหกรรมและจักรครัวเรือน",
    image: imagePaths.repair,
    alt: "บริการซ่อมจักรเย็บผ้าโดยช่างผู้เชี่ยวชาญ",
  },
];

export function ProductsSection() {
  return (
    <section id="products" className="section-padding bg-white">
      <div className="container">
        <SectionHeading
          title="สินค้าและบริการของเรา"
          description="ครบทั้งจักรโพ้ง จักรลา เครื่องตัดผ้าอุตสาหกรรม เครื่องเย็บกระสอบ จักรกระเป๋าหิ้ว และงานซ่อมที่ตามต่อได้"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <Card key={product.title} className="group overflow-hidden transition-transform hover:-translate-y-1">
              <ImageFrame
                src={product.image}
                alt={product.alt}
                className="min-h-[260px] rounded-none border-0"
              />
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-2">
                  {product.title}
                  <ArrowUpRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-7 text-muted-foreground">{product.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-9 text-center">
          <Button asChild size="lg" variant="accent">
            <a href={siteConfig.line.href} target="_blank" rel="noreferrer">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              ส่งรูปเครื่องเพื่อขอคำแนะนำ
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { MessageCircle, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/section-heading";
import { imagePaths, siteConfig } from "@/config/site";

export function DeliverySection() {
  return (
    <section id="delivery" className="section-padding bg-muted/55">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
          <div>
            <SectionHeading
              className="mx-0 text-left"
              eyebrow="ส่งมอบจริง"
              title="ลูกค้าไว้วางใจ มีภาพส่งมอบสินค้าให้เห็นชัด"
              description="ไม่ใช่แค่ขายเครื่อง แต่ช่วยดูแลตั้งแต่เลือกรุ่น ตรวจเช็ก ไปจนถึงส่งมอบให้พร้อมใช้งาน"
            />
            <div className="mt-6 rounded-lg border border-border bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <Truck className="mt-1 h-6 w-6 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-bold">เหมาะสำหรับคนที่กลัวซื้อแล้วไม่มีคนดูแล</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    ส่งรูปงานที่ต้องการเย็บ งบประมาณ หรืออาการเสียมาให้เราช่วยแนะนำก่อนตัดสินใจได้ฟรี
                  </p>
                </div>
              </div>
              <Button asChild className="mt-5 w-full" variant="accent" size="lg">
                <a href={siteConfig.line.href} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  สอบถามรุ่นที่พร้อมส่งทาง LINE
                </a>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {imagePaths.delivery.map((image, index) => (
              <div
                key={image}
                className={`relative overflow-hidden rounded-lg border border-border bg-white shadow-sm ${
                  index === 0 ? "md:row-span-2 md:min-h-[420px]" : "min-h-[210px]"
                }`}
              >
                <Image
                  src={image}
                  alt={`ภาพส่งมอบจักรให้ลูกค้า ${index + 1}`}
                  fill
                  sizes="(min-width: 1024px) 24vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

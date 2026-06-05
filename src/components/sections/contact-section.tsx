import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ImageFrame } from "@/components/site/image-frame";
import { SectionHeading } from "@/components/site/section-heading";
import { imagePaths, siteConfig } from "@/config/site";

export function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-accent text-accent-foreground">
      <div className="container">
        <SectionHeading
          title="ปรึกษาเราได้ทุกวัน"
          description="ส่งรูปเครื่อง อาการเสีย หรืองานที่ต้องการเย็บมาให้เราช่วยดูและแนะนำฟรี"
          descriptionClassName="text-white/75"
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <ImageFrame
              src={imagePaths.storefront}
              alt="หน้าร้านจักรเพชรนคร จังหวัดขอนแก่น"
              className="min-h-[310px] border-white/15"
            />
            <div className="mt-5 rounded-lg border border-white/15 bg-white/10 p-6">
              <p className="text-lg font-bold">เดินทางมาที่ร้านได้</p>
              <p className="mt-2 text-sm leading-6 text-white/70">
                {siteConfig.address}
              </p>
              <Button asChild className="mt-5" variant="default">
                <a href={siteConfig.mapUrl} target="_blank" rel="noreferrer">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                  เปิดแผนที่ Google Maps
                </a>
              </Button>
            </div>
          </div>
          <Card className="border-white/15 bg-white text-foreground">
            <CardContent className="space-y-6 pt-6">
              <div>
                <p className="text-sm text-muted-foreground">ชื่อร้าน</p>
                <p className="text-2xl font-bold">{siteConfig.name}</p>
              </div>
              <div className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold">ขอนแก่น ประเทศไทย</p>
                  <p className="text-sm text-muted-foreground">
                    {siteConfig.address}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{siteConfig.phone}</p>
                  <p className="text-sm text-muted-foreground">
                    โทรสอบถามสินค้า งานซ่อม หรือส่งรูปเครื่องมาทาง LINE
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold">เวลาเปิด-ปิด</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.hours}</p>
                </div>
              </div>
              <div className="rounded-md bg-secondary p-4">
                <p className="text-sm text-muted-foreground">LINE OA</p>
                <p className="text-xl font-bold">{siteConfig.lineId}</p>
              </div>
              <Button asChild size="lg" variant="accent" className="w-full">
                <a href={siteConfig.line.href} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  เพิ่มเพื่อน Line เพื่อรับคำปรึกษาฟรี
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

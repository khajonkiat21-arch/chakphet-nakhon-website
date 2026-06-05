import { Award, Handshake, ShieldCheck, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageFrame } from "@/components/site/image-frame";
import { SectionHeading } from "@/components/site/section-heading";
import { imagePaths } from "@/config/site";

const reasons = [
  {
    title: "คัดเลือกแบรนด์คุณภาพ",
    text: "เน้นเครื่องที่หาอะไหล่ได้ ใช้งานคุ้ม และเหมาะกับงานเย็บจริง",
    icon: Award,
  },
  {
    title: "ช่วยเลือกเครื่องให้ตรงงาน",
    text: "เริ่มต้นเย็บผ้า ทำร้านตัดเย็บ หรือใช้ในโรงงาน เราช่วยเทียบรุ่นให้เข้าใจง่าย",
    icon: Handshake,
  },
  {
    title: "ขายตามความจำเป็น",
    text: "แนะนำตามงบและลักษณะงาน ไม่ผลักให้ซื้อเกินความต้องการ",
    icon: ShieldCheck,
  },
  {
    title: "มีบริการหลังการขาย",
    text: "ให้คำปรึกษา ตรวจเช็ก และซ่อมจักรทั้งอุตสาหกรรมและครัวเรือน",
    icon: Wrench,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <SectionHeading
          title="ทำไมลูกค้าจึงเลือกเรา"
          description="ร้านจริงในขอนแก่น คุยกับคนขายได้ ดูแลหลังการขายได้ และช่วยเลือกจักรตามงานจริง ไม่ใช่แค่ขายให้จบ"
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <ImageFrame
            src={imagePaths.about}
            alt="ทีมงานร้านจักรเพชรนครให้คำแนะนำลูกค้า"
            className="min-h-[340px]"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <Card key={reason.title}>
                  <CardHeader>
                    <Icon className="h-9 w-9 text-primary" aria-hidden="true" />
                    <CardTitle>{reason.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-7 text-muted-foreground">{reason.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

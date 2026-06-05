import { ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/section-heading";

const warranties = [
  {
    title: "สินค้าใหม่",
    text: "รับประกันค่าแรง 1 ปี",
  },
  {
    title: "สินค้ามือสอง",
    text: "รับประกันค่าแรง 3 เดือน",
  },
];

export function WarrantySection() {
  return (
    <section id="warranty" className="section-padding">
      <div className="container">
        <SectionHeading title="มั่นใจได้กับบริการหลังการขาย" />
        <div className="mx-auto mt-10 grid max-w-3xl gap-5 md:grid-cols-2">
          {warranties.map((warranty) => (
            <Card key={warranty.title}>
              <CardHeader>
                <ShieldCheck className="h-10 w-10 text-primary" aria-hidden="true" />
                <CardTitle>{warranty.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold">{warranty.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

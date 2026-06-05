import Image from "next/image";
import { SectionHeading } from "@/components/site/section-heading";
import { imagePaths } from "@/config/site";

export function BrandsSection() {
  return (
    <section id="brands" className="section-padding">
      <div className="container">
        <SectionHeading
          title="แบรนด์ที่เราจัดจำหน่าย"
          description="คัดแบรนด์ที่ใช้งานจริงในร้านตัดเย็บและงานอุตสาหกรรม หาอะไหล่และดูแลต่อได้"
        />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {imagePaths.brands.map((brand) => (
            <div
              key={brand.name}
              className="flex min-h-32 items-center justify-center rounded-lg border border-border bg-white px-6 shadow-sm transition-transform hover:-translate-y-1"
            >
              <Image
                src={brand.image}
                alt={`โลโก้ ${brand.name}`}
                width={180}
                height={90}
                className="max-h-20 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

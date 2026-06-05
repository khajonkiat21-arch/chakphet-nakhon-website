import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ImageFrame } from "@/components/site/image-frame";
import { SectionHeading } from "@/components/site/section-heading";
import { imagePaths, siteConfig } from "@/config/site";

const reviewLabels = [
  "รีวิวจริงจาก Google Maps",
  "ภาพส่งมอบสินค้า",
  "ภาพงานซ่อมจริง",
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="section-padding bg-secondary/35">
      <div className="container">
        <SectionHeading
          title="เสียงจากลูกค้าของเรา"
          description="รีวิว ภาพงานจริง และหลักฐานการดูแลลูกค้าที่ช่วยให้ตัดสินใจง่ายขึ้น"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {imagePaths.reviews.map((image, index) => (
            <Card key={image} className="overflow-hidden">
              <ImageFrame src={image} alt={reviewLabels[index]} className="min-h-[260px] rounded-none border-0" />
              <CardContent className="pt-5">
                <div className="mb-3 flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-semibold">{reviewLabels[index]}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-9 text-center">
          <Button asChild variant="outline" size="lg">
            <a href={siteConfig.mapUrl} target="_blank" rel="noreferrer">
              ดูรีวิวเพิ่มเติม
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

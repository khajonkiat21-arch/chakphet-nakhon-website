export const lineConfig = {
  href:
    process.env.NEXT_PUBLIC_LINE_OA_URL ??
    "https://lin.ee/rGzLjq2",
  label: "ปรึกษาฟรีผ่าน LINE",
  floatingLabel: "ปรึกษาอาการเสียฟรี",
};

export const siteConfig = {
  name: "ร้านจักรเพชรนคร",
  location: "ขอนแก่น",
  phone: process.env.NEXT_PUBLIC_SHOP_PHONE ?? "081-471-9078, 088-069-3840",
  address:
    "19/5 ถนนหลังเมือง ในเมือง อำเภอเมืองขอนแก่น จังหวัดขอนแก่น 40000",
  hours: "จันทร์-ศุกร์ 8:00-17:00 น. / เสาร์ 8:30-17:00 น. / อาทิตย์ 8:30-15:30 น.",
  lineId: "@741vodtr",
  mapUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ??
    "https://maps.app.goo.gl/HuDk2hkNCXkxCYZa8",
  line: lineConfig,
};

export const imagePaths = {
  logo: "/images/shop/logo/shop-logo.jpg",
  hero: "/images/optimized/hero/hero-01.webp",
  about: "/images/optimized/storefront/storefront-01.webp",
  newProducts: "/images/optimized/hero/hero-02.webp",
  usedProducts: "/images/products/used/used-machine.svg",
  repair: "/images/optimized/repair/repair-06.webp",
  reviews: [
    "/images/optimized/reviews/review-01.webp",
    "/images/optimized/delivery/delivery-01.webp",
    "/images/optimized/repair/repair-09.webp",
  ],
  storefront: "/images/optimized/storefront/storefront-01.webp",
  brands: [
    { name: "BRUCE", image: "/images/shop/brands/bruce.jpg" },
    { name: "Jack", image: "/images/shop/brands/jack.png" },
    { name: "SHUNFA", image: "/images/shop/brands/shunfa.jpg" },
    { name: "Janome", image: "/images/shop/brands/janome.webp" },
  ],
  delivery: [
    "/images/optimized/delivery/delivery-01.webp",
    "/images/optimized/delivery/delivery-02.webp",
    "/images/optimized/delivery/delivery-03.webp",
    "/images/optimized/delivery/delivery-04.webp",
    "/images/optimized/delivery/delivery-05.webp",
    "/images/optimized/delivery/delivery-06.webp",
    "/images/optimized/delivery/delivery-07.webp",
    "/images/optimized/delivery/delivery-08.webp",
    "/images/optimized/delivery/delivery-09.webp",
    "/images/optimized/delivery/delivery-10.webp",
    "/images/optimized/delivery/delivery-11.webp",
  ],
};

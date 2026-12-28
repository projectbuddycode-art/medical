import Image from "next/image";
import Link from "next/link";
import { Button, SectionHeading } from "@/components/ui";
import {
  IconChat,
  IconDevice,
  IconFlask,
  IconLeaf,
  IconLock,
  IconShield,
  IconUpload,
} from "@/components/icons";
import { ProductCard } from "./product-card";
import { HeroVideo } from "./hero-video";
import { getCategories, getFeaturedProducts } from "@/lib/data";

export function Hero() {
  return (
    <section className="container-wide pt-3 sm:pt-4">
      <div className="relative overflow-hidden rounded-2xl bg-emerald text-white lg:rounded-[1.5rem]">
        <div className="relative isolate min-h-[20.5rem] sm:min-h-[22rem] lg:grid lg:min-h-[22.5rem] lg:grid-cols-[1.2fr_0.8fr] xl:min-h-[24rem]">
          <div className="absolute inset-0 lg:relative lg:order-2 lg:min-h-full">
            <HeroVideo />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald via-emerald/75 to-emerald/25 sm:via-emerald/55 lg:bg-gradient-to-r lg:from-emerald lg:via-emerald/55 lg:to-transparent" />
          </div>
          <div className="relative z-10 flex max-w-xl flex-col justify-center px-5 py-7 sm:px-8 sm:py-9 lg:order-1 lg:max-w-none lg:px-10 lg:py-9 xl:px-12">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#E4C98A]">
              Premium healthcare commerce
            </p>
            <h1 className="mt-2.5 font-serif text-[1.85rem] leading-[1.12] text-white sm:text-[2.2rem] lg:text-[2.55rem] xl:text-[2.75rem]">
              Healthcare Delivered to
              <span className="block">Your Doorstep</span>
            </h1>
            <p className="mt-3 max-w-[36ch] text-[13px] leading-6 text-white/75 sm:text-sm">
              Your trusted healthcare destination for medicines, wellness
              essentials and everyday healthcare needs.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Button href="/products" variant="gold">
                Explore Products
              </Button>
              <Button href="/prescription" variant="secondary">
                <IconUpload size={15} /> Upload Prescription
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SearchPanel({
  categories,
  brands,
}: {
  categories: { slug: string; name: string }[];
  brands: { slug: string; name: string }[];
}) {
  return (
    <section className="container-wide relative z-10 -mt-5 sm:-mt-6">
      <form
        action="/products"
        className="surface-card rounded-2xl px-3 py-3 sm:px-4 sm:py-3.5"
      >
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_auto_minmax(0,1.15fr)_auto] lg:items-center">
          <p className="col-span-2 hidden px-1 text-[12px] font-medium text-emerald sm:block sm:text-[13px] lg:col-span-1 lg:px-2">
            Select a product
          </p>
          <label className="block">
            <span className="sr-only">Category</span>
            <select
              name="category"
              defaultValue=""
              className="h-10 w-full rounded-full border border-ink/10 bg-ivory px-4 text-[13px]"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="sr-only">Brand</span>
            <select
              name="brand"
              defaultValue=""
              className="h-10 w-full rounded-full border border-ink/10 bg-ivory px-4 text-[13px]"
            >
              <option value="">Brands</option>
              {brands.map((brand) => (
                <option key={brand.slug} value={brand.slug}>
                  {brand.name}
                </option>
              ))}
            </select>
          </label>
          <p className="hidden text-center text-[13px] text-mute lg:block">
            or
          </p>
          <label className="block lg:col-span-1">
            <span className="sr-only">SKU</span>
            <input
              name="sku"
              placeholder="Enter SKU"
              className="h-10 w-full rounded-full border border-ink/10 bg-white px-4 text-[13px]"
            />
          </label>
          <button
            type="submit"
            className="h-10 rounded-full bg-teal px-4 text-[13px] font-medium text-white hover:bg-emerald sm:px-6 lg:col-span-1"
          >
            Shop Now
          </button>
        </div>
      </form>
    </section>
  );
}

export async function CategoryGrid() {
  const categories = (await getCategories()).filter(
    (category) => category.slug !== "prescription-medicines",
  );
  return (
    <section className="container-wide py-10 sm:py-12 lg:py-14">
      <SectionHeading
        eyebrow="Catalogue"
        title="Shop by Category"
        action={
          <Link href="/products" className="text-[13px] text-teal hover:underline">
            Shop all products →
          </Link>
        }
      />
      <div className="hide-scrollbar flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible md:grid-cols-5 lg:gap-5">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products?category=${category.slug}`}
            className="flex w-[5.75rem] shrink-0 flex-col items-center text-center sm:w-auto"
          >
            <span className="relative block h-[4.75rem] w-[4.75rem] overflow-hidden rounded-full border border-ink/5 bg-white shadow-[0_10px_24px_-18px_rgba(3,61,53,0.5)] transition-transform duration-300 hover:-translate-y-0.5 sm:h-[5.5rem] sm:w-[5.5rem] lg:h-24 lg:w-24">
              <Image
                src={category.image}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </span>
            <span className="mt-2 text-[12px] font-medium leading-4 text-ink sm:text-[13px]">
              {category.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export async function FeaturedProducts() {
  const products = await getFeaturedProducts();
  return (
    <section className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Selected for the floor"
          title="Featured products"
          description="Demonstration catalogue with labelled illustrative pricing. Live inventory, batch and MRP must be connected before any sale."
          action={
            <Link href="/products" className="text-[13px] text-teal hover:underline">
              View catalogue →
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const items = [
    {
      title: "Lab Tests",
      text: "Diagnostic collections can be arranged with verified partners. Medicart does not claim to operate a clinical laboratory unless the client confirms that licence.",
      href: "/services",
      image: "/images/services/lab.jpg",
      icon: IconFlask,
    },
    {
      title: "Healthcare Consultations",
      text: "Online consultation is presented as a referral pathway, not as a medical practice of this pharmacy, until the client verifies the arrangement.",
      href: "/services",
      image: "/images/services/pharmacist.jpg",
      icon: IconChat,
    },
    {
      title: "Health Monitoring Devices",
      text: "Home monitoring instruments from the catalogue, with manufacturer instructions. Not a diagnostic service.",
      href: "/products?category=medical-devices",
      image: "/images/services/devices.jpg",
      icon: IconDevice,
    },
    {
      title: "Personal Healthcare Assistance",
      text: "A pharmacist-supported enquiry desk for product questions. Not a substitute for emergency care.",
      href: "/contact",
      image: "/images/services/assistance.jpg",
      icon: IconLeaf,
    },
  ];
  return (
    <section className="container-wide py-10 sm:py-12 lg:py-14">
      <SectionHeading
        eyebrow="Around the pharmacy"
        title="Healthcare services"
        description="Service descriptions stay conservative until the client verifies what the licensed premises actually provides."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="group grid overflow-hidden rounded-2xl border border-ink/8 bg-white sm:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="p-5 sm:p-6">
              <item.icon size={18} className="text-teal" />
              <h3 className="mt-3 font-serif text-xl text-emerald">{item.title}</h3>
              <p className="mt-1.5 text-[13px] leading-6 text-mute">{item.text}</p>
              <span className="mt-3 inline-block text-[13px] text-teal">Learn more</span>
            </div>
            <div className="relative min-h-32 sm:min-h-0">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="40vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Trust() {
  const items = [
    {
      icon: IconShield,
      title: "Licensed premises",
      text: "Retail drug licence numbers and validity are published only after the client supplies a verified copy.",
    },
    {
      icon: IconLeaf,
      title: "Registered pharmacist",
      text: "Prescription review is reserved for a registered pharmacist. Demo accounts are labelled as such.",
    },
    {
      icon: IconLock,
      title: "Product authenticity",
      text: "Live inventory, batch and expiry must be connected before any authenticity claim is shown as fact.",
    },
    {
      icon: IconChat,
      title: "Customer assistance",
      text: "Enquiries are logged with consent and handled by authorised staff.",
    },
    {
      icon: IconLock,
      title: "Information handling",
      text: "Prescription files are stored outside public web space, with role-based access and audit history.",
    },
  ];
  return (
    <section className="bg-emerald py-10 text-white sm:py-12 lg:py-14">
      <div className="container-wide">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#E4C98A]">
          Why choose us
        </p>
        <h2 className="mt-2 max-w-xl font-serif text-[1.65rem] leading-tight sm:text-[1.9rem]">
          Trust, written so the pharmacy can stand behind it.
        </h2>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <item.icon size={18} className="text-gold" />
              <h3 className="mt-3 text-[13px] font-medium">{item.title}</h3>
              <p className="mt-1.5 text-[12px] leading-5 text-white/70">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PrescriptionBand() {
  return (
    <section className="container-wide py-10 sm:py-12 lg:py-14">
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-ink/8 sm:grid sm:grid-cols-2">
        <div className="p-6 sm:p-8 lg:p-10">
          <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
            Pharmacist review
          </p>
          <h2 className="mt-2 font-serif text-[1.65rem] leading-tight text-emerald sm:text-[1.9rem]">
            Send a prescription. A pharmacist reviews it. Nothing is auto-approved.
          </h2>
          <p className="mt-3 text-[13px] leading-6 text-mute">
            PDF, JPG or PNG, up to 5 MB. We collect consent, store the file
            privately, and place it in a pending review queue. Restricted
            schedules never enter an open checkout.
          </p>
          <div className="mt-5">
            <Button href="/prescription">Upload prescription</Button>
          </div>
        </div>
        <div className="relative min-h-40 sm:min-h-0">
          <Image
            src="/images/services/pharmacist.jpg"
            alt="Pharmacist at a dispensary counter"
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

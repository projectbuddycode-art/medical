import { Suspense } from "react";
import Link from "next/link";
import { getBrands, getCategories, getSettings } from "@/lib/data";
import { getBasketItems } from "@/lib/basket";
import { getCurrentUser } from "@/lib/session";
import { HeaderClient, HeaderTools } from "./header";
import { Logo } from "@/components/logo";
import {
  IconArrow,
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
} from "@/components/icons";

export async function AnnouncementBar() {
  const settings = await getSettings();
  return (
    <div className="bg-forest text-[12px] text-white/80">
      <div className="container-wide flex min-h-9 items-center justify-between gap-4 py-1.5">
        <p className="truncate text-[11px] sm:text-[12px]">{settings.announcementText}</p>
        <p className="hidden shrink-0 sm:block">
          Support · {settings.supportEmail}
        </p>
      </div>
    </div>
  );
}

async function HeaderSession() {
  const user = await getCurrentUser();
  const basket = await getBasketItems();
  return (
    <HeaderTools
      name={user?.name}
      role={user?.role}
      count={basket.reduce((sum, item) => sum + item.quantity, 0)}
    />
  );
}

export async function StorefrontHeader() {
  const [categories, brands] = await Promise.all([getCategories(), getBrands()]);
  return (
    <HeaderClient
      categories={categories.map((c) => ({ slug: c.slug, name: c.name }))}
      brands={brands.map((b) => ({ slug: b.slug, name: b.name }))}
      tools={
        <Suspense
          fallback={
            <div className="h-10 w-24 rounded-full bg-ivory" aria-hidden />
          }
        >
          <HeaderSession />
        </Suspense>
      }
    />
  );
}

export async function CategoryNav() {
  const categories = await getCategories();
  const links = [
    { href: "/products", label: "Shop by Categories" },
    { href: "/products?under1000=1", label: "Under ₹1000" },
    { href: "/products?new=1", label: "New Arrivals" },
    { href: "/products?featured=1", label: "Featured" },
    { href: "/products?category=personal-care", label: "Personal Care" },
    {
      href: "/products?category=vitamins-supplements",
      label: "Vitamins & Supplements",
    },
    { href: "/products?category=first-aid", label: "First Aid" },
    { href: "/products?category=medical-devices", label: "Healthcare Products" },
  ];
  return (
    <div className="hidden border-b border-ink/5 bg-white lg:block">
      <div className="container-wide flex h-10 items-center gap-3 overflow-x-auto text-[12px] text-ink xl:gap-5">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="shrink-0 border-b-2 border-transparent py-3 transition-colors hover:border-gold hover:text-emerald"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/products"
          className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald text-white"
          aria-label="All products"
        >
          <IconArrow size={14} />
        </Link>
        <span className="sr-only">
          {categories.length} categories available
        </span>
      </div>
    </div>
  );
}

export async function StorefrontFooter() {
  const settings = await getSettings();
  return (
    <footer className="mt-auto bg-forest text-white">
      <div className="container-wide grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:py-12">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
            A considered healthcare storefront for an Indian retail pharmacy.
            Legal identity, licences and pharmacist details are configurable and
            unpublished until verified.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-xl">Visit</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex gap-2">
              <IconPin size={16} className="mt-0.5 text-gold" />
              <span>
                {settings.licenceVerified
                  ? `${settings.premisesAddress}, ${settings.city}`
                  : "Licensed premises — pending client verification"}
              </span>
            </li>
            <li className="flex gap-2">
              <IconClock size={16} className="mt-0.5 text-gold" />
              <span>{settings.workingHours}</span>
            </li>
            <li className="flex gap-2">
              <IconPhone size={16} className="mt-0.5 text-gold" />
              <span>{settings.supportPhone}</span>
            </li>
            <li className="flex gap-2">
              <IconMail size={16} className="mt-0.5 text-gold" />
              <span>{settings.supportEmail}</span>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-xl">Pharmacy</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/about" className="hover:text-gold">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/prescription" className="hover:text-gold">
                Prescription policy
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gold">
                Healthcare services
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-xl">Policies</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/legal/privacy" className="hover:text-gold">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/legal/terms" className="hover:text-gold">
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link href="/legal/refund" className="hover:text-gold">
                Refund and Cancellation
              </Link>
            </li>
            <li>
              <Link href="/legal/shipping" className="hover:text-gold">
                Shipping and Delivery
              </Link>
            </li>
            <li>
              <Link href="/legal/prescription-policy" className="hover:text-gold">
                Prescription Policy
              </Link>
            </li>
            <li>
              <Link href="/legal/grievance" className="hover:text-gold">
                Grievance
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col gap-2 py-5 text-[12px] text-white/50 sm:flex-row sm:justify-between">
          <p>
            Drug licence: {settings.licenceVerified ? settings.drugLicenceNumber : "Not published pending verification"}
            {" · "}
            Pharmacist: {settings.pharmacistVerified ? settings.pharmacistName : "Pending verification"}
          </p>
          <p>© 2026 Medicart. Demonstration storefront.</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/logo";
import {
  IconBag,
  IconChevron,
  IconClose,
  IconMenu,
  IconPin,
  IconSearch,
  IconUser,
} from "@/components/icons";
import { logoutAction } from "@/actions/auth";
import { cn } from "@/lib/utils";

export const DEMO_CITIES = [
  "Bengaluru",
  "Mysuru",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Mumbai",
];

type Cat = { slug: string; name: string };
type Brand = { slug: string; name: string };

export function HeaderClient({
  categories,
  brands,
  tools,
}: {
  categories: Cat[];
  brands: Brand[];
  tools: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [catsOpen, setCatsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function search(e: React.FormEvent) {
    e.preventDefault();
    const next = query.trim();
    router.push(next ? `/products?q=${encodeURIComponent(next)}` : "/products");
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-white/95 backdrop-blur-md">
      <div className="container-wide flex h-14 items-center gap-2 lg:h-16 lg:gap-5">
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-full text-emerald lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <IconMenu />
        </button>
        <Logo />
        <div className="relative hidden lg:block">
          <button
            type="button"
            className="flex items-center gap-1 text-sm text-ink"
            onClick={() => setCatsOpen((v) => !v)}
            aria-expanded={catsOpen}
          >
            All Categories <IconChevron size={16} />
          </button>
          {catsOpen ? (
            <div className="dropdown-enter absolute left-0 top-10 z-50 w-64 rounded-2xl border border-ink/10 bg-white p-2 shadow-[0_24px_50px_-28px_rgba(3,61,53,0.45)]">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/products?category=${category.slug}`}
                  className="block rounded-xl px-3 py-2 text-sm text-ink hover:bg-ivory"
                  onClick={() => setCatsOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
        <form onSubmit={search} className="hidden min-w-0 flex-1 lg:flex">
          <label className="relative flex w-full max-w-xl items-center">
            <span className="sr-only">Search medicines and healthcare products</span>
            <IconSearch className="pointer-events-none absolute left-4 text-mute" size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medicines, wellness products, SKU…"
              className="h-10 w-full rounded-full border border-ink/10 bg-ivory pl-11 pr-4 text-sm outline-none transition-shadow placeholder:text-mute focus:border-teal/30 focus:bg-white focus:shadow-[0_0_0_4px_rgba(8,127,112,0.08)]"
            />
          </label>
        </form>
        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          <LocationPicker />
          {tools}
          <Link
            href="/products"
            className="hidden h-10 w-10 place-items-center rounded-full text-emerald sm:grid lg:hidden"
            aria-label="Search"
          >
            <IconSearch />
          </Link>
        </div>
      </div>

      {open ? (
        <div className="menu-backdrop fixed inset-0 z-50 bg-forest/40 lg:hidden" onClick={() => setOpen(false)}>
          <nav
            className="menu-panel absolute inset-y-0 left-0 flex w-[min(22rem,88vw)] flex-col bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <Logo />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu">
                <IconClose />
              </button>
            </div>
            <form onSubmit={search} className="mb-5">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products or SKU"
                className="h-11 w-full rounded-full border border-ink/10 bg-ivory px-4 text-sm"
              />
            </form>
            <div className="space-y-1 overflow-y-auto text-sm">
              <Link href="/products" className="block rounded-xl px-3 py-2.5" onClick={() => setOpen(false)}>
                All products
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/products?category=${category.slug}`}
                  className="block rounded-xl px-3 py-2.5"
                  onClick={() => setOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
              <div className="my-3 h-px bg-ink/10" />
              {brands.slice(0, 6).map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/products?brand=${brand.slug}`}
                  className="block rounded-xl px-3 py-2.5 text-mute"
                  onClick={() => setOpen(false)}
                >
                  {brand.name}
                </Link>
              ))}
              <Link href="/prescription" className="block rounded-xl px-3 py-2.5" onClick={() => setOpen(false)}>
                Upload prescription
              </Link>
              <Link href="/contact" className="block rounded-xl px-3 py-2.5" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function LocationPicker() {
  const [city, setCity] = useState("Select locality");
  const [open, setOpen] = useState(false);

  return (
    <div className="relative hidden lg:block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-full px-2 py-1.5 text-left text-sm text-ink"
      >
        <IconPin size={16} className="text-teal" />
        <span>
          <span className="block text-[10px] uppercase tracking-wider text-mute">
            Service locality
          </span>
          <span className="flex items-center gap-1">
            {city} <IconChevron size={14} />
          </span>
        </span>
      </button>
      {open ? (
        <div className="dropdown-enter dropdown-enter-right absolute right-0 top-12 z-50 w-56 rounded-2xl border border-ink/10 bg-white p-2 shadow-[0_24px_50px_-28px_rgba(3,61,53,0.45)]">
          <p className="px-3 py-2 text-[11px] leading-4 text-mute">
            Demonstration cities. Coverage must be verified by the client.
          </p>
          {DEMO_CITIES.map((item) => (
            <button
              key={item}
              type="button"
              className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-ivory"
              onClick={() => {
                setCity(item);
                setOpen(false);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function HeaderTools({
  name,
  role,
  count,
}: {
  name?: string;
  role?: string;
  count: number;
}) {
  return (
    <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
      {name ? (
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-full px-2 py-1.5 text-sm text-ink"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ivory text-emerald">
              <IconUser size={16} />
            </span>
            <span className="hidden text-left leading-tight lg:block">
              <span className="block text-[10px] uppercase tracking-wider text-mute">
                {role === "CUSTOMER" ? "Account" : "Staff"}
              </span>
              {name.split(" ")[0]}
            </span>
          </button>
        </form>
      ) : (
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-full px-0 py-1.5 text-sm text-ink sm:px-2"
          >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ivory text-emerald">
            <IconUser size={16} />
          </span>
          <span className="hidden text-left leading-tight lg:block">
            <span className="block text-[10px] uppercase tracking-wider text-mute">
              Account
            </span>
            Sign in
          </span>
        </Link>
      )}
      <Link
        href="/enquiry"
        className="relative grid h-9 w-9 place-items-center rounded-full text-emerald sm:h-10 sm:w-10"
        aria-label={`Enquiry basket, ${count} items`}
      >
        <IconBag />
        <span
          className={cn(
            "absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-semibold text-forest",
            count === 0 && "opacity-0",
          )}
        >
          {count}
        </span>
      </Link>
    </div>
  );
}

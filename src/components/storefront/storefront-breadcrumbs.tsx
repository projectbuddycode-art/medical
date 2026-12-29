"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";

const routeLabels: Record<string, string> = {
  "/about": "About",
  "/account": "Account",
  "/contact": "Contact",
  "/enquiry": "Enquiry basket",
  "/enquiry/success": "Enquiry received",
  "/login": "Sign in",
  "/prescription": "Upload prescription",
  "/prescription/success": "Prescription received",
  "/products": "Catalogue",
  "/services": "Healthcare services",
};

function getDestination(pathname: string) {
  if (pathname.startsWith("/products/")) {
    return { href: "/products", label: "Catalogue" };
  }
  if (pathname === "/enquiry/success") {
    return { href: "/enquiry", label: "Enquiry basket" };
  }
  if (pathname === "/prescription/success") {
    return { href: "/prescription", label: "Upload prescription" };
  }
  if (pathname === "/enquiry") {
    return { href: "/products", label: "Catalogue" };
  }
  return { href: "/", label: "Home" };
}

function getCurrentLabel(pathname: string) {
  if (routeLabels[pathname]) return routeLabels[pathname];
  if (pathname.startsWith("/legal/") || pathname.startsWith("/products/")) {
    const segments = pathname.split("/");
    const slug = segments[segments.length - 1] ?? "page";
    return slug
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  }
  return "Page";
}

export function StorefrontBreadcrumbs() {
  const currentPathname = usePathname();
  const [pathname, setPathname] = useState("");

  useEffect(() => {
    setPathname(currentPathname);
  }, [currentPathname]);

  if (!pathname || pathname === "/") return null;

  const destination = getDestination(pathname);
  const current = getCurrentLabel(pathname);

  return (
    <nav
      aria-label="Breadcrumb"
      className="container-wide flex min-w-0 items-center gap-2 pt-3 text-[12px] sm:pt-4 sm:text-[13px]"
    >
      <Link
        href={destination.href}
        className="inline-flex shrink-0 items-center gap-1.5 text-teal transition-colors hover:text-emerald"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        <span>Back to {destination.label}</span>
      </Link>
      <ChevronRight size={13} className="shrink-0 text-mute/60" aria-hidden="true" />
      <span aria-current="page" className="truncate text-mute">
        {current}
      </span>
    </nav>
  );
}
import {
  AnnouncementBar,
  CategoryNav,
  StorefrontFooter,
  StorefrontHeader,
} from "@/components/storefront/chrome";
import { StorefrontBreadcrumbs } from "@/components/storefront/storefront-breadcrumbs";
import { Suspense } from "react";

function BarFallback() {
  return <div className="h-9 bg-forest" />;
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<BarFallback />}>
        <AnnouncementBar />
      </Suspense>
      <Suspense fallback={<div className="h-14 bg-white lg:h-16" />}>
        <StorefrontHeader />
      </Suspense>
      <Suspense fallback={null}>
        <CategoryNav />
      </Suspense>
      <main className="flex-1">
        <Suspense fallback={null}>
          <StorefrontBreadcrumbs />
        </Suspense>
        {children}
      </main>
      <Suspense fallback={null}>
        <StorefrontFooter />
      </Suspense>
    </>
  );
}

import { Suspense } from "react";
import { LoginForm } from "@/components/storefront/forms";
import { getParam } from "@/lib/utils";

export const instant = false;
export const metadata = { title: "Sign in" };

async function Form({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const next = getParam((await searchParams).next);
  return <LoginForm next={next} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <div className="container-page py-14">
      <div className="mx-auto max-w-md rounded-[1.4rem] border border-ink/8 bg-white p-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Staff access</p>
        <h1 className="mt-2 font-serif text-4xl text-emerald">Sign in</h1>
        <p className="mt-2 text-sm text-mute">
          Customer accounts are not required to send an enquiry. This sign-in is
          for authorised pharmacy personnel.
        </p>
        <div className="mt-6">
          <Suspense fallback={<div className="skeleton h-40 rounded-xl" />}>
            <Form searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

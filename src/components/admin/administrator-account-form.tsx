"use client";

import { useActionState } from "react";
import { updateAdministratorAccountAction } from "@/actions/auth";
import { Button, Field, Notice } from "@/components/ui";

export function AdministratorAccountForm({
  name,
  email,
}: {
  name: string;
  email: string;
}) {
  const [state, action, pending] = useActionState(
    updateAdministratorAccountAction,
    {},
  );

  return (
    <form action={action} className="max-w-2xl space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Administrator name" name="name" required defaultValue={name} />
        <Field label="Sign-in email" name="email" type="email" required defaultValue={email} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="New password" name="newPassword" type="password" />
        <Field label="Confirm new password" name="confirmPassword" type="password" />
      </div>
      <p className="text-xs leading-5 text-mute">
        Leave both new-password fields blank to keep the current password. New passwords must be at least 12 characters.
      </p>
      <Field label="Current password" name="currentPassword" type="password" required />
      {state.error ? <Notice tone="rx">{state.error}</Notice> : null}
      {state.message ? <Notice tone="gold">{state.message}</Notice> : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Updating…" : "Update administrator account"}
      </Button>
    </form>
  );
}
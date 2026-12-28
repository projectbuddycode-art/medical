"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { writeAudit } from "@/lib/audit";
import { administratorAccountSchema, loginSchema } from "@/lib/validations";
import { clearSession, getSession, setSession } from "@/lib/session";
import type { Role } from "@/lib/permissions";
import { requireAdmin } from "@/lib/auth";

export type AuthState = { error?: string; message?: string };

export async function updateAdministratorAccountAction(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const currentUser = await requireAdmin(["ADMIN"]);
  const parsed = administratorAccountSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    name: formData.get("name"),
    email: formData.get("email"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check the account details." };
  }

  const account = await prisma.user.findUnique({ where: { id: currentUser.id } });
  if (
    !account ||
    !account.isActive ||
    !(await bcrypt.compare(parsed.data.currentPassword, account.passwordHash))
  ) {
    return { error: "Your current password was not recognised." };
  }

  const email = parsed.data.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing && existing.id !== account.id) {
    return { error: "That email address is already in use." };
  }

  const passwordHash = parsed.data.newPassword
    ? await bcrypt.hash(parsed.data.newPassword, 12)
    : account.passwordHash;
  const updated = await prisma.user.update({
    where: { id: account.id },
    data: { name: parsed.data.name, email, passwordHash },
  });

  const session = await getSession();
  await setSession({
    ...session,
    user: {
      id: updated.id,
      email: updated.email,
      name: updated.name,
      role: updated.role as Role,
    },
  });
  await writeAudit({
    actor: {
      id: updated.id,
      email: updated.email,
      name: updated.name,
      role: updated.role as Role,
    },
    action: "USER_UPDATE",
    entity: "User",
    entityId: updated.id,
    detail: "Administrator account credentials updated.",
  });

  return { message: "Administrator account updated." };
}

export async function loginAction(
  _state: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid details." };
  }

  const user = await prisma.user.findUnique({
    where: { email: parsed.data.email.toLowerCase() },
  });
  const ok =
    user &&
    user.isActive &&
    (await bcrypt.compare(parsed.data.password, user.passwordHash));

  if (!ok || !user) {
    await writeAudit({
      action: "LOGIN_FAILED",
      entity: "User",
      detail: parsed.data.email,
    });
    return { error: "Those credentials were not recognised." };
  }

  await setSession({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role as Role,
    },
  });
  await writeAudit({
    actor: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role as Role,
    },
    action: "LOGIN",
    entity: "User",
    entityId: user.id,
  });

  const next = String(formData.get("next") || "");
  if (user.role === "CUSTOMER") {
    redirect(next.startsWith("/") ? next : "/account");
  }
  redirect(next.startsWith("/") ? next : "/admin");
}

export async function logoutAction() {
  const { getCurrentUser } = await import("@/lib/session");
  const user = await getCurrentUser();
  if (user) {
    await writeAudit({
      actor: user,
      action: "LOGOUT",
      entity: "User",
      entityId: user.id,
    });
  }
  await clearSession();
  redirect("/");
}

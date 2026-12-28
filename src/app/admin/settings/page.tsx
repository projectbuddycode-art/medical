import { getSettings } from "@/lib/data";
import { requireAdmin } from "@/lib/auth";
import { canManageSettings } from "@/lib/permissions";
import { SettingsForm } from "@/components/admin/settings-form";
import { AdministratorAccountForm } from "@/components/admin/administrator-account-form";
import { Notice } from "@/components/ui";

export default async function SettingsPage() {
  const user = await requireAdmin();
  const settings = await getSettings();
  return (
    <div>
      <h1 className="font-serif text-4xl text-emerald">Pharmacy settings</h1>
      <p className="mt-2 max-w-2xl text-sm text-mute">
        Legal identity, licence and pharmacist fields stay unpublished as verified
        facts until the corresponding verification flags are set.
      </p>
      <div className="mt-6">
        {canManageSettings(user.role) ? (
          <div className="space-y-12">
            <SettingsForm settings={settings} />
            <section className="border-t border-ink/10 pt-8">
              <h2 className="font-serif text-2xl text-emerald">Administrator account</h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-mute">
                Update the administrator name, sign-in email, or password. Your current password is required to save changes.
              </p>
              <div className="mt-5">
                <AdministratorAccountForm name={user.name} email={user.email} />
              </div>
            </section>
          </div>
        ) : (
          <Notice>Only the owner can change these settings.</Notice>
        )}
      </div>
    </div>
  );
}

import { MobileAppShell } from "@/components/layout/mobile-app-shell";
import { getCurrentProfile } from "@/services/auth/session";

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await getCurrentProfile();

  return <MobileAppShell profile={profile}>{children}</MobileAppShell>;
}

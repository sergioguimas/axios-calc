import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { MIN_PASSWORD_LENGTH, requireSession } from "@/lib/auth";
import { PasswordForm } from "./password-form";

export const metadata: Metadata = { title: "Minha conta" };
export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await requireSession();
  return (
    <>
      <PageHeader
        eyebrow="Conta"
        title="Minha conta"
        description={`Você está conectado como ${session.username}${session.role === "ADMIN" ? ", com acesso de administrador" : ""}.`}
      />
      <PasswordForm username={session.username} minLength={MIN_PASSWORD_LENGTH} />
    </>
  );
}

"use server";

import { hashPassword, MIN_PASSWORD_LENGTH, requireSession, revokeOtherSessions, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type PasswordState = { error?: string; success?: boolean };

export async function changePasswordAction(_previousState: PasswordState, formData: FormData): Promise<PasswordState> {
  const session = await requireSession();
  const current = String(formData.get("currentPassword") ?? "");
  const next = String(formData.get("newPassword") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");

  if (!current || !next || !confirm) return { error: "Preencha os três campos." };
  if (next.length < MIN_PASSWORD_LENGTH) return { error: `A nova senha precisa ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.` };
  if (next !== confirm) return { error: "A confirmação não bate com a nova senha." };
  if (next === current) return { error: "A nova senha precisa ser diferente da atual." };

  const user = await prisma.user.findUnique({ where: { id: session.id }, select: { passwordHash: true } });
  if (!user || !(await verifyPassword(current, user.passwordHash))) return { error: "A senha atual está incorreta." };

  await prisma.user.update({ where: { id: session.id }, data: { passwordHash: await hashPassword(next) } });
  await revokeOtherSessions(session.id);
  return { success: true };
}

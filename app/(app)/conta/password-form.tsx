"use client";

import { useActionState } from "react";
import { TbCheck, TbKey, TbLoader2 } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { changePasswordAction, type PasswordState } from "./actions";

const initialState: PasswordState = {};

export function PasswordForm({ username, minLength }: { username: string; minLength: number }) {
  const [state, formAction, pending] = useActionState(changePasswordAction, initialState);

  return (
    <form action={formAction} className="panel max-w-xl">
      <h2 className="section-title"><TbKey className="text-primary" /> Trocar senha</h2>
      <div className="space-y-4 p-5">
        {state.error ? (
          <div role="alert" className="border-l-2 border-red-500/60 bg-white/[0.02] px-4 py-3 text-sm text-red-300">{state.error}</div>
        ) : null}
        {state.success ? (
          <div role="status" className="flex items-center gap-2 border-l-2 border-primary bg-white/[0.02] px-4 py-3 text-sm text-zinc-200">
            <TbCheck className="shrink-0 text-primary" /> Senha trocada. As sessões abertas em outros aparelhos foram encerradas.
          </div>
        ) : null}

        {/* Ajuda o gerenciador de senhas a associar a nova senha à conta certa. */}
        <input type="text" name="username" value={username} autoComplete="username" readOnly hidden />

        <div>
          <Label htmlFor="currentPassword">Senha atual</Label>
          <Input id="currentPassword" name="currentPassword" type="password" required autoComplete="current-password" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="newPassword">Nova senha</Label>
            <Input id="newPassword" name="newPassword" type="password" required minLength={minLength} autoComplete="new-password" aria-describedby="password-hint" />
          </div>
          <div>
            <Label htmlFor="confirmPassword">Confirmar nova senha</Label>
            <Input id="confirmPassword" name="confirmPassword" type="password" required minLength={minLength} autoComplete="new-password" />
          </div>
        </div>
        <p id="password-hint" className="text-xs text-muted-foreground">Pelo menos {minLength} caracteres.</p>
      </div>
      <div className="flex justify-end border-t border-border px-5 py-4">
        <Button type="submit" disabled={pending}>
          {pending ? <TbLoader2 className="animate-spin" /> : <TbKey />}
          {pending ? "Salvando..." : "Trocar senha"}
        </Button>
      </div>
    </form>
  );
}

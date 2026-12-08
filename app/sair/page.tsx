"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { clearOnboarding } from "@/lib/onboarding";
import { esquecerDestinoDoApp } from "@/lib/pos-login";

/**
 * Sair da conta vindo de fora do site (o "Sair" do app de conversas, em
 * `app.`). O app não chama `/api/auth/logout` direto: a rota só aceita pedido
 * do próprio site (`requireSameOrigin`). Aqui o pedido sai do site, faz o
 * mesmo que o "Sair da conta" do workspace e cai no login.
 */
export default function SairPage() {
  const router = useRouter();
  const feito = useRef(false);

  useEffect(() => {
    if (feito.current) return;
    feito.current = true;
    fetch("/api/auth/logout", { method: "POST", keepalive: true })
      .catch(() => undefined)
      .finally(() => {
        clearOnboarding();
        esquecerDestinoDoApp();
        router.replace("/login");
      });
  }, [router]);

  return (
    <main style={{ display: "grid", placeItems: "center", minHeight: "100dvh" }}>
      <p>Saindo…</p>
    </main>
  );
}

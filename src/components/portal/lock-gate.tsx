import { FileSignature } from "lucide-react";
import { ui } from "@/components/ui/styles";

/**
 * Portal travado até assinar (D-SIGNLOCK): a creator ativa sem a própria assinatura em nenhum contrato só vê este aviso.
 * As vendas com o cupom continuam contando; o acesso volta sozinho depois da assinatura.
 */
export function LockGate({ brandName, lock }: { brandName: string; lock: { signLink: string | null; email: string | null } }) {
  return (
    <section className={`${ui.card} mx-auto w-full max-w-2xl`}>
      <span className={`${ui.pillOn} self-start`}>Falta 1 passo</span>
      <h1 className={`${ui.title} flex items-center gap-2`}>
        <FileSignature className="size-6" /> Assine o seu contrato para continuar
      </h1>
      <p className={ui.muted}>
        O seu acesso ao portal da {brandName} está pausado até a assinatura do contrato da parceria. Suas vendas com o cupom continuam contando
        normalmente.
      </p>
      {lock.signLink ? (
        <>
          <p className={ui.muted}>O contrato foi para o seu e-mail{lock.email ? ` (${lock.email})` : ""} pelo Autentique. Você também pode assinar por aqui:</p>
          <a href={lock.signLink} target="_blank" rel="noopener noreferrer" className={`${ui.btn} self-start`}>
            Assinar o contrato
          </a>
        </>
      ) : (
        <p className={ui.muted}>A equipe da {brandName} vai te mandar o contrato pelo Autentique, no seu e-mail. Se não chegar, fale com a equipe.</p>
      )}
      <p className={ui.hint}>Depois de assinar, o portal libera sozinho em alguns minutos.</p>
    </section>
  );
}

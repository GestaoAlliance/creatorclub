import { Hourglass } from "lucide-react";
import { ui } from "@/components/ui/styles";

/**
 * Portal travado (D-RETURNAPP): a creator voltou para Candidatas para refazer a parceria do jeito certo (aprovação,
 * contrato, cupom e portal). Até a equipe decidir, ela só vê este aviso.
 */
export function ReturnedGate({ brandName }: { brandName: string }) {
  return (
    <section className={`${ui.card} mx-auto w-full max-w-2xl`}>
      <span className={`${ui.pillOn} self-start`}>Em análise</span>
      <h1 className={`${ui.title} flex items-center gap-2`}>
        <Hourglass className="size-6" /> Cadastro em análise
      </h1>
      <p className={ui.muted}>
        A equipe da {brandName} está revendo o seu cadastro para formalizar a parceria. Quando aprovar, você recebe o contrato no seu e-mail para
        assinar e, depois da assinatura, o seu cupom e o portal ficam liberados.
      </p>
    </section>
  );
}

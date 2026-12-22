import { CircleAlert } from "lucide-react";
import Link from "next/link";
import { ui } from "@/components/ui/styles";

/** D-BRANDSETUP: aviso da marca em preparação, no Início e em Candidatas. */
export function SetupBanner({ brandName }: { brandName: string }) {
  return (
    <div className="glass flex flex-wrap items-center gap-3 rounded-3xl p-4 text-sm">
      <CircleAlert className="size-5 shrink-0 text-amber-600" aria-hidden />
      <p className="min-w-0 flex-1">A {brandName} está em preparação. Dá para cadastrar candidatas, mas ninguém pode ser aprovada ainda.</p>
      <Link href="/admin/configurar" className={ui.btnSm}>Ver o que falta</Link>
    </div>
  );
}

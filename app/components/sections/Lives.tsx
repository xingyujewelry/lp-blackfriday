import {
  Factory,
  Flag,
  Gem,
  Radio,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "../Reveal";
import { EventButton, SectionHeading } from "../ui";

const lives: {
  date: string;
  label: string;
  text: string;
  icon: LucideIcon;
}[] = [
  {
    date: "22/12",
    label: "Live 1 — Abertura oficial",
    text: "Abertura oficial do Natal de Semijoias e liberação da Coleção Nova Era com preço de fábrica + 48% de desconto para você montar seu estoque de 2027.",
    icon: Radio,
  },
  {
    date: "23/12",
    label: "Live 2 — Peças e oportunidades",
    text: "Mais um encontro para ver de perto as peças da Coleção Nova Era, tirar dúvidas ao vivo e garantir os modelos que você quer ter para vender em 2027.",
    icon: Factory,
  },
  {
    date: "27/12",
    label: "Live 3 — Mais peças para o seu estoque de 2027",
    text: "Novos modelos e combinações para variar o seu mostruário e comprar com preço de fábrica e 48% de desconto na Coleção Nova Era.",
    icon: Gem,
  },
  {
    date: "29/12",
    label: "Live 4 — Live de fechamento",
    text: "A última live do Natal de Semijoias! Veja as peças da Coleção Nova Era, tire suas dúvidas e use o cupom de 48% para fechar seu pedido. Quando essa live terminar, a condição acaba.",
    icon: Flag,
  },
];

export function Lives() {
  return (
    <section className="relative overflow-hidden bg-white py-28 sm:py-32">

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            tone="light"
            tag="Agenda do evento"
            title={
              <>
                Quatro lives para aproveitar
                <br className="hidden sm:block" /> o Natal de Semijoias da
                Xingyu
              </>
            }
            subtitle="O Natal de Semijoias da Xingyu acontece em quatro lives no Instagram, sempre às 21:30, no horário de Brasília."
          />
        </Reveal>

        <Reveal delay={100}>
          <ol className="mx-auto mt-16 max-w-2xl lg:max-w-3xl">
            {lives.map((live) => (
              <li
                key={live.date}
                className="flex flex-col items-center gap-4 border-t border-gold/35 py-8 text-center first:border-t-0 sm:grid sm:grid-cols-[3.5rem_1fr] sm:items-start sm:gap-8 sm:py-10 sm:text-left lg:grid-cols-[4rem_1fr] lg:gap-9 lg:py-11"
              >
                <div className="flex items-center justify-center sm:pt-1">
                  <live.icon
                    className="h-7 w-7 text-red sm:h-8 sm:w-8"
                    strokeWidth={1.3}
                    aria-hidden
                  />
                </div>
                <div className="max-w-sm sm:max-w-none">
                  <span className="block font-helvetica text-2xl font-medium tracking-tight text-red-deep sm:text-3xl lg:text-[1.85rem]">
                    {live.date}
                  </span>
                  <h3 className="mt-2 font-helvetica text-lg font-medium tracking-tight text-pine sm:text-xl lg:text-[1.25rem]">
                    {live.label}
                  </h3>
                  <p className="mt-3 text-base font-normal leading-relaxed text-pine/75 sm:text-lg lg:text-[1.05rem] lg:leading-[1.7]">
                    {live.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={160}>
          <div className="mx-auto mt-16 flex max-w-lg flex-col items-center gap-6 pt-4 text-center lg:gap-6">
            <p className="text-base font-normal leading-relaxed text-pine/75 lg:text-[1.05rem]">
              Entre no grupo VIP para receber o aviso das quatro lives, saber
              quando a Coleção Nova Era for liberada e não perder o cupom de
              48%.
            </p>
            <EventButton>Entrar no grupo VIP agora</EventButton>
            <p className="text-sm font-normal leading-relaxed text-pine/60">
              O desconto de 48% é válido para a Coleção Nova Era somente
              durante as lives do evento, com o uso do cupom divulgado ao vivo,
              conforme as condições do Natal de Semijoias.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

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
    date: "07/01",
    label: "Live 1 — Abertura oficial",
    text: "Abertura oficial do Eldorado e liberação da Coleção Triunfo com preços de fábrica e 45% de desconto para renovar seu estoque em 2027.",
    icon: Radio,
  },
  {
    date: "10/01",
    label: "Live 2 — Vendas e oportunidades",
    text: "Conheça peças versáteis da Coleção Triunfo, com potencial de giro e revenda, e descubra oportunidades para montar um estoque mais estratégico.",
    icon: Factory,
  },
  {
    date: "12/01",
    label: "Live 3 — Mais peças para reforçar seu estoque",
    text: "Explore diferentes modelos e combinações de semijoias para ampliar a variedade do seu estoque com as condições da Coleção Triunfo.",
    icon: Gem,
  },
  {
    date: "14/01",
    label: "Live 4 — Live de fechamento",
    text: "A última live do Eldorado! Confira as semijoias da Coleção Triunfo, tire suas dúvidas e aproveite os 45% de desconto com o cupom TRIUNFO45 para concluir seu pedido antes do encerramento do evento.",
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
                Quatro lives para começar
                <br className="hidden sm:block" /> 2027 com boas oportunidades
                de negócio
              </>
            }
            subtitle="O Eldorado acontece em quatro lives especiais da Xingyu no Instagram, sempre às 21:30, no horário de Brasília."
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
              Entre no grupo VIP para receber os avisos das quatro lives,
              acompanhar a liberação das peças e não perder a primeira
              oportunidade de renovar seu estoque com a Xingyu em 2027.
            </p>
            <EventButton>Entrar no grupo VIP agora</EventButton>
            <p className="text-sm font-normal leading-relaxed text-pine/60">
              O desconto de 45% é válido para a Coleção Triunfo durante o
              Eldorado, mediante o uso do cupom TRIUNFO45, conforme as
              condições do evento.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

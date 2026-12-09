import type { CSSProperties } from "react";
import { ExclusiveMarquee } from "../ExclusiveMarquee";
import { EventButton } from "../ui";

export function Hero() {
  return (
    <section
      // Mobile: a arte (9:16, altura natural = 177.78vw) fica ao fundo, na
      // largura toda. O rosto e os brincos ocupam o topo (até ~25% da arte).
      // --hero-room: espaço da tela acima do conteúdo = tela − (faixa + logo
      //   + título + texto + botão + folga). Em telas baixas o texto encolhe.
      // --hero-top: onde o conteúdo começa — logo abaixo dos brincos (30% da
      //   arte) ou mais acima se a tela for baixa (o botão sempre fica visível).
      className="relative flex flex-col overflow-hidden bg-pine [--hero-room:calc(100svh_-_28rem)] [@media(max-height:640px)]:[--hero-room:calc(100svh_-_24.5rem)] lg:h-dvh lg:min-h-[680px]"
      style={
        {
          "--hero-top": "max(1rem, min(calc(177.78vw * 0.3), var(--hero-room)))",
        } as CSSProperties
      }
    >
      {/* Sessão 1 — faixa exclusiva */}
      <ExclusiveMarquee />

      <div className="relative flex flex-1 flex-col">
        {/* Desktop — arte como fundo; lado esquerdo livre para o texto */}
        <div
          className="pointer-events-none absolute inset-0 hidden bg-cover bg-[center_top] bg-no-repeat lg:block"
          style={{ backgroundImage: "url('/eldorado-desktop.webp')" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(11,12,6,0.75) 0%, rgba(11,12,6,0.35) 40%, transparent 60%)",
          }}
          aria-hidden
        />

        {/* Mobile — arte ao fundo na largura toda; o conteúdo começa abaixo
            dos brincos e o fim da arte se funde ao fundo da página. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 lg:hidden" aria-hidden>
          <img
            src="/eldorado-mobile.webp"
            alt=""
            className="block aspect-[1080/1920] w-full"
            fetchPriority="high"
          />
          <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-pine via-pine/60 to-transparent" />
        </div>

        {/* Sessão 2 */}
        <div className="relative z-10 mx-auto mt-[var(--hero-top)] flex w-full max-w-7xl flex-1 flex-col px-6 pb-16 sm:pb-20 lg:mx-0 lg:mt-0 lg:max-w-none lg:justify-center lg:py-10 lg:pl-[16vw] lg:pr-0">
          <div className="mx-auto flex max-w-xl flex-col items-center text-center lg:mx-0 lg:max-w-[28rem] 2xl:max-w-[32rem] lg:items-start lg:text-left">
            <img
              src="/logo-eldorado.webp"
              alt="Eldorado"
              className="mb-4 h-auto w-40 [filter:drop-shadow(0_2px_10px_rgba(0,0,0,0.6))] [@media(max-height:640px)]:mb-3 [@media(max-height:640px)]:w-32 sm:w-52 lg:mb-8 lg:w-64 2xl:w-80"
            />

            <h1 className="font-helvetica text-[1.45rem] max-[374px]:text-[1.28rem] [@media(max-height:640px)]:text-[1.22rem] text-balance font-medium uppercase leading-[1.18] tracking-tight text-cream [text-shadow:0_2px_14px_rgba(0,0,0,0.75)] sm:text-[2rem] lg:text-[1.7rem] lg:leading-[1.2] 2xl:text-[2.05rem]">
              O ano mais próspero para quem
              <br />
              revende semijoias{" "}
              <span className="text-gold-light">
                está prestes a começar.
              </span>
            </h1>

            <p className="mt-4 text-[0.95rem] font-normal leading-[1.7] [@media(max-height:640px)]:mt-3 [@media(max-height:640px)]:text-[0.85rem] [@media(max-height:640px)]:leading-[1.55] text-cream/85 [text-shadow:0_1px_10px_rgba(0,0,0,0.7)] sm:mt-6 sm:text-base lg:mt-7 lg:text-[1.05rem] 2xl:text-[1.1rem]">
              No Eldorado, você terá acesso a novas semijoias direto da nossa
              fábrica na China, com 45% de desconto na Coleção Triunfo para
              renovar seu estoque, aumentar sua margem e começar 2027 com mais
              oportunidades de venda.
            </p>

            <p className="order-2 mt-6 lg:order-none lg:mt-8 border-[0.5px] border-gold/25 bg-red-deep/40 px-5 py-3 lg:px-6 lg:py-4 font-helvetica text-[0.78rem] font-medium uppercase leading-snug tracking-[0.08em] text-gold-light sm:text-sm lg:text-[0.9rem]">
              Coleção Triunfo com 45% de desconto! Use o cupom TRIUNFO45
            </p>

            <div className="order-1 mt-5 sm:mt-7 lg:order-none lg:mt-9">
              <EventButton className="px-7 py-3.5 text-[11px] sm:px-9 sm:text-xs lg:px-11 lg:py-[1.1rem] lg:text-[13px]">
                Entrar agora no grupo VIP
              </EventButton>
            </div>
            <p className="order-3 mt-5 max-w-lg lg:order-none text-[13px] font-normal leading-relaxed text-cream/75 [text-shadow:0_1px_10px_rgba(0,0,0,0.35)] lg:mt-6 lg:text-[0.9rem]">
              Entre no grupo VIP do Eldorado para receber os avisos das lives,
              acompanhar a liberação da Coleção Triunfo e aproveitar as
              condições especiais do primeiro lançamento de 2027.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

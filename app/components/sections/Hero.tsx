import type { CSSProperties } from "react";
import { ExclusiveMarquee } from "../ExclusiveMarquee";
import { EventButton } from "../ui";

export function Hero() {
  return (
    <section
      // Mobile: a arte ocupa sempre a largura toda (altura natural = 125vw).
      // --hero-room: espaço da tela acima do título = tela − (faixa + título
      //   + texto + botão + folga). Em telas baixas o texto encolhe um pouco,
      //   então sobra mais espaço para a arte.
      // --hero-cut: quanto cortar do topo da arte (fundo escuro acima do laço,
      //   até 10% da arte) para o título caber logo abaixo do queixo
      //   (queixo = 72% da altura da arte).
      // --hero-title: posição do título dentro da arte (no queixo, ou mais
      //   acima se a tela for baixa demais — o botão sempre fica visível).
      className="relative flex flex-col overflow-hidden bg-pine [--hero-room:calc(100svh_-_22.5rem)] [@media(max-height:640px)]:[--hero-room:calc(100svh_-_19rem)] lg:h-dvh lg:min-h-[680px]"
      style={
        {
          "--hero-cut":
            "clamp(0px, calc(125vw * 0.72 - var(--hero-room)), calc(125vw * 0.1))",
          "--hero-title":
            "min(calc(125vw * 0.72 - var(--hero-cut)), var(--hero-room))",
        } as CSSProperties
      }
    >
      {/* Sessão 1 — faixa exclusiva */}
      <ExclusiveMarquee />

      <div className="relative flex flex-1 flex-col">
        {/* Desktop — arte como fundo; lado esquerdo livre para o texto */}
        <div
          className="pointer-events-none absolute inset-0 hidden bg-cover bg-[center_top] bg-no-repeat lg:block"
          style={{ backgroundImage: "url('/heroDesktop.webp')" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,26,14,0.7) 0%, rgba(10,26,14,0.35) 40%, transparent 60%)",
          }}
          aria-hidden
        />

        {/* Mobile — arte na largura toda; corta só o fundo escuro do topo
            quando falta altura. O título entra logo abaixo do queixo. */}
        <div className="relative h-[calc(125vw_-_var(--hero-cut))] w-full overflow-hidden lg:hidden">
          <img
            src="/heroMobile.webp"
            alt="Natal de Semijoias Xingyu"
            className="block aspect-[1122/1402] w-full max-w-none mt-[calc(var(--hero-cut)*-1)]"
            fetchPriority="high"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-pine via-pine/70 to-transparent" />
        </div>

        {/* Sessão 2 */}
        <div className="relative z-10 mx-auto mt-[calc(var(--hero-title)_-_125vw_+_var(--hero-cut))] flex w-full max-w-7xl flex-1 flex-col px-6 pb-16 sm:pb-20 lg:mx-0 lg:mt-0 lg:max-w-none lg:justify-center lg:py-10 lg:pl-[16vw] lg:pr-0">
          <div className="mx-auto flex max-w-xl flex-col items-center text-center lg:mx-0 lg:max-w-[28rem] 2xl:max-w-[32rem] lg:items-start lg:text-left">
            <img
              src="/logo-natal.webp"
              alt="Natal de Semijoias Xingyu"
              className="logo-fade -ml-3 mb-6 hidden h-28 w-auto lg:block 2xl:h-32"
            />

            <h1 className="font-helvetica text-[1.6rem] max-[374px]:text-[1.4rem] [@media(max-height:640px)]:text-[1.35rem] text-balance font-medium uppercase leading-[1.18] tracking-tight text-cream [text-shadow:0_2px_14px_rgba(0,0,0,0.75)] sm:text-[2.2rem] lg:text-[1.8rem] lg:leading-[1.2] 2xl:text-[2.2rem]">
              Natal de Semijoias Xingyu:
              <br />
              <span className="text-gold-light">
                comece 2027 ganhando mais em cada peça
              </span>
            </h1>

            <p className="mt-4 text-[0.95rem] font-normal leading-[1.7] [@media(max-height:640px)]:mt-3 [@media(max-height:640px)]:text-[0.85rem] [@media(max-height:640px)]:leading-[1.55] text-cream/85 [text-shadow:0_1px_10px_rgba(0,0,0,0.7)] sm:mt-6 sm:text-base lg:mt-7 lg:text-[1.05rem] 2xl:text-[1.1rem]">
              Compre semijoias direto da nossa fábrica na China e monte seu
              estoque de 2027 com preço de fábrica + 48% de desconto na Coleção
              Nova Era.
            </p>

            <p className="order-2 mt-6 lg:order-none lg:mt-8 border-[0.5px] border-gold/25 bg-red-deep/40 px-5 py-3 lg:px-6 lg:py-4 font-helvetica text-[0.78rem] font-medium uppercase leading-snug tracking-[0.08em] text-gold-light sm:text-sm lg:text-[0.9rem]">
              Coleção Nova Era com 48% de desconto! O cupom é liberado só nas
              lives
            </p>

            <div className="order-1 mt-5 sm:mt-7 lg:order-none lg:mt-9">
              <EventButton className="px-7 py-3.5 text-[11px] sm:px-9 sm:text-xs lg:px-11 lg:py-[1.1rem] lg:text-[13px]">
                Entrar agora no grupo VIP
              </EventButton>
            </div>
            <p className="order-3 mt-5 max-w-lg lg:order-none text-[13px] font-normal leading-relaxed text-cream/75 [text-shadow:0_1px_10px_rgba(0,0,0,0.35)] lg:mt-6 lg:text-[0.9rem]">
              É gratuito. Entre no grupo VIP do WhatsApp para receber o aviso
              de cada live, saber quando a Coleção Nova Era for liberada e
              pegar o cupom de 48% na hora certa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

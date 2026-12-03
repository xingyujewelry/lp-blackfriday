import type { CSSProperties } from "react";
import { ExclusiveMarquee } from "../ExclusiveMarquee";
import { EventButton } from "../ui";

export function Hero() {
  return (
    <section
      className="relative flex flex-col overflow-hidden bg-pine lg:h-dvh lg:min-h-[680px]"
      style={
        {
          // Altura da arte no mobile: tela − (faixa + título + texto + botão ≈ 23rem + ~2.5rem p/ barra flutuante do Safari iOS 26),
          // compensando os 25% em que o texto sobrepõe a arte. Nunca passa do tamanho natural.
          "--hero-h": "min(125vw, max(13rem, calc((100svh - 25.5rem) / 0.75)))",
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

        {/* Mobile — arte completa (logo + modelo). A arte encolhe por inteiro
            (sem recortar) para que título, texto e botão caibam na 1ª dobra.
            O texto sobe só sobre os 25% de baixo da arte (abaixo do queixo). */}
        <div className="relative flex h-[var(--hero-h)] w-full justify-center lg:hidden">
          <div className="relative h-full aspect-[1122/1402] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <img
              src="/heroMobile.webp"
              alt="Natal de Semijoias Xingyu"
              className="block h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-pine via-pine/80 to-transparent" />
          </div>
        </div>

        {/* Sessão 2 */}
        <div className="relative z-10 mx-auto mt-[calc(var(--hero-h)*-0.25)] flex w-full max-w-7xl flex-1 flex-col px-6 pb-16 sm:pb-20 lg:mx-0 lg:mt-0 lg:max-w-none lg:justify-center lg:py-10 lg:pl-[16vw] lg:pr-0">
          <div className="mx-auto flex max-w-xl flex-col items-center text-center lg:mx-0 lg:max-w-[28rem] 2xl:max-w-[32rem] lg:items-start lg:text-left">
            <img
              src="/logo-natal.webp"
              alt="Natal de Semijoias Xingyu"
              className="logo-fade -ml-3 mb-6 hidden h-28 w-auto lg:block 2xl:h-32"
            />

            <h1 className="font-helvetica text-[1.6rem] max-[374px]:text-[1.4rem] text-balance font-medium uppercase leading-[1.18] tracking-tight text-cream [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] sm:text-[2.2rem] lg:text-[1.8rem] lg:leading-[1.2] 2xl:text-[2.2rem]">
              Natal de Semijoias Xingyu:
              <br />
              <span className="text-gold-light">
                comece 2027 ganhando mais em cada peça
              </span>
            </h1>

            <p className="mt-4 text-[0.95rem] font-normal leading-[1.7] text-cream/85 [text-shadow:0_1px_12px_rgba(0,0,0,0.35)] sm:mt-6 sm:text-base lg:mt-7 lg:text-[1.05rem] 2xl:text-[1.1rem]">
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

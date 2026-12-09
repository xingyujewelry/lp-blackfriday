export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-pine">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-12">
        <img
          src="/logo-eldorado.webp"
          alt="Eldorado"
          className="h-auto w-48 sm:w-56"
          loading="lazy"
        />
        <p className="mt-3 text-center text-[10px] font-normal uppercase tracking-[0.22em] text-cream/70">
          © {new Date().getFullYear()} Xingyu · Eldorado
        </p>
      </div>
    </footer>
  );
}

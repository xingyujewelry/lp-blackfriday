export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-pine">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-12">
        <img
          src="/logo-natal.webp"
          alt="Natal de Semijoias Xingyu"
          className="logo-fade h-28 w-auto sm:h-32"
          loading="lazy"
        />
        <p className="mt-3 text-center text-[10px] font-normal uppercase tracking-[0.22em] text-cream/70">
          © {new Date().getFullYear()} Xingyu · Natal de Semijoias
        </p>
      </div>
    </footer>
  );
}

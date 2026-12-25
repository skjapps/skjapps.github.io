import React from 'react';

// Shared layout for sub-pages, matching public/assets/css/skj.css:
// pixel-art background, one near-opaque paper panel, home icon, small footer.
export function SubpageShell({
  title,
  lede,
  footer = '© 2025 skjapps. All rights reserved.',
  children,
}: {
  title: string;
  lede?: React.ReactNode;
  footer?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 overflow-y-auto p-2 sm:p-4 bg-[#210f0c] bg-cover bg-center bg-fixed"
      style={{ backgroundImage: 'url(/assets/img/background.gif)' }}
    >
      <main className="relative mx-auto flex min-h-[calc(100vh-16px)] sm:min-h-[calc(100vh-32px)] max-w-[980px] flex-col items-center gap-4 rounded-[16px] bg-white/95 px-4 pt-[72px] pb-4 text-[#0f0f0f] sm:px-8 sm:pt-6">
        <a
          href="/"
          aria-label="Home"
          title="Home"
          className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-[8px] text-[#0f0f0f] hover:bg-black/5 sm:left-6 sm:top-6"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[30px] w-[30px] fill-current">
            <path d="M12 3 1.5 12H5v9h5v-6h4v6h5v-9h3.5z" />
          </svg>
        </a>

        <h1 className="mx-0 mt-0 text-center text-[26px] leading-tight sm:mx-14 sm:mt-2 sm:text-[32px]" style={{ fontFamily: 'var(--font-display)' }}>
          {title}
        </h1>

        {lede && <p className="m-0 max-w-[68ch] text-center text-base sm:text-lg">{lede}</p>}

        {children}

        <footer className="mt-auto pt-4 text-center text-[13px] text-[#6b6b6b]">{footer}</footer>
      </main>
    </div>
  );
}

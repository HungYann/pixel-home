import FadeIn from './FadeIn'

export default function FooterSection() {
  return (
    <footer
      className="rounded-t-[40px] sm:rounded-t-[60px] -mt-10 sm:-mt-14 relative z-10 px-6 md:px-10 py-16 sm:py-20"
      style={{ background: '#0C0C0C' }}
    >
      <div className="flex flex-col items-center gap-8">
        {/* Brand name */}
        <FadeIn delay={0} y={30}>
          <span
            className="hero-heading font-black"
            style={{ fontSize: 'clamp(3rem, 10vw, 120px)' }}
          >
            像素阶跃
          </span>
        </FadeIn>

        {/* Tagline */}
        <FadeIn delay={0.1}>
          <p
            className="tracking-widest text-sm uppercase"
            style={{ color: 'rgba(215,226,234,0.5)' }}
          >
            AIGC E-COMMERCE PLATFORM
          </p>
        </FadeIn>

        {/* CTA Buttons */}
        <FadeIn delay={0.2}>
          <div className="flex items-center gap-3">
            <a
              href="https://pixel.docs.agentdna.store"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full text-white font-medium uppercase tracking-widest px-6 py-3 text-xs sm:text-sm transition-opacity duration-200 hover:opacity-90"
              style={{
                background:
                  'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow:
                  '0px 4px 4px rgba(181,1,167,0.25), 4px 4px 12px #7721B1 inset',
                outline: '2px solid white',
                outlineOffset: '-3px',
              }}
            >
              查看文档
            </a>
            <a
              href="https://github.com/HungYann/pixel-docs"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-3 text-xs sm:text-sm transition-colors duration-200 hover:bg-[#D7E2EA]/10"
            >
              GitHub
            </a>
          </div>
        </FadeIn>

        {/* Divider */}
        <div
          className="border-t border-[#D7E2EA]/10 w-full max-w-2xl"
        />

        {/* Bottom row */}
        <FadeIn delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-2xl gap-2 sm:gap-0">
            <span
              className="text-sm"
              style={{ color: 'rgba(215,226,234,0.4)' }}
            >
              © 2026 像素阶跃
            </span>
            <span
              className="text-sm"
              style={{ color: 'rgba(215,226,234,0.4)' }}
            >
              像素阶跃 · AIGC电商平台
            </span>
          </div>
        </FadeIn>
      </div>
    </footer>
  )
}

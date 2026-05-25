import FadeIn from './FadeIn'

export default function HeroSection() {
  return (
    <section
      className="h-screen flex flex-col relative"
      style={{ background: '#0C0C0C' }}
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20}>
        <nav className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
          <a
            href="#about"
            className="text-sm md:text-lg font-medium uppercase tracking-wider transition-opacity duration-200 hover:opacity-70"
            style={{ color: '#D7E2EA' }}
          >
            关于我们
          </a>
          <a
            href="https://github.com/HungYann/pixel-docs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm md:text-lg font-medium uppercase tracking-wider transition-opacity duration-200 hover:opacity-70"
            style={{ color: '#D7E2EA' }}
          >
            GitHub
          </a>
          <a
            href="https://pixel.docs.agentdna.store"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm md:text-lg font-medium uppercase tracking-wider transition-opacity duration-200 hover:opacity-70"
            style={{ color: '#D7E2EA' }}
          >
            文档
          </a>
        </nav>
      </FadeIn>

      {/* Hero Heading */}
      <div className="overflow-hidden mt-6 px-4 md:px-8">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="hero-heading font-black tracking-tight leading-none whitespace-nowrap w-full text-[18vw] sm:text-[16vw] md:text-[14vw] lg:text-[12vw]"
          >
            像素阶跃
          </h1>
        </FadeIn>
      </div>

      {/* English Sub-heading */}
      <div className="px-4 md:px-8 mt-2">
        <FadeIn delay={0.25}>
          <p
            className="hero-heading font-light tracking-widest text-[5vw] sm:text-[4vw] md:text-[3vw]"
          >
            AIGC E-COMMERCE PLATFORM
          </p>
        </FadeIn>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom bar */}
      <div className="flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        {/* Left: description */}
        <FadeIn delay={0.35}>
          <p
            className="font-light uppercase leading-snug max-w-[200px] sm:max-w-[260px]"
            style={{
              color: '#D7E2EA',
              fontSize: 'clamp(0.75rem, 1.4vw, 1.2rem)',
            }}
          >
            AI 驱动的电商内容生成平台，让商品视频、图片、文案生成触手可及
          </p>
        </FadeIn>

        {/* Right: CTA buttons */}
        <div className="flex items-center gap-3">
          <FadeIn delay={0.5}>
            <a
              href="https://pixel.docs.agentdna.store"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full text-white font-medium uppercase tracking-widest px-6 py-3 text-xs sm:text-sm outline-white transition-opacity duration-200 hover:opacity-90"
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
          </FadeIn>
          <FadeIn delay={0.55}>
            <a
              href="https://github.com/HungYann/pixel-docs"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-3 text-xs sm:text-sm transition-colors duration-200 hover:bg-[#D7E2EA]/10"
            >
              GitHub
            </a>
          </FadeIn>
        </div>
      </div>

      {/* Center decoration */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center"
        style={{ pointerEvents: 'none' }}
      >
        <FadeIn delay={0.6} y={30}>
          <div
            className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full border-2 border-[#8b5cf6]/30 flex items-center justify-center"
            style={{
              boxShadow:
                '0 0 60px rgba(139,92,246,0.3), 0 0 120px rgba(139,92,246,0.15) inset',
            }}
          >
            <span
              className="hero-heading font-black"
              style={{ fontSize: 'clamp(6rem, 12vw, 10rem)' }}
            >
              AI
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

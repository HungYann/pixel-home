import FadeIn from './FadeIn'
import { BookOpen, Github } from 'lucide-react'

const stats = [
  { number: '13+', label: '微服务架构' },
  { number: '3', label: 'LLM 模型分层' },
  { number: '5+', label: 'Agent 专职角色' },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-16 py-20 relative"
      style={{ background: '#0C0C0C' }}
    >
      {/* Heading */}
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black text-center"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          ABOUT
        </h2>
      </FadeIn>

      {/* Stats row */}
      <div className="flex flex-row items-center justify-center gap-8 sm:gap-16 mt-12">
        {stats.map((stat, i) => (
          <FadeIn key={stat.label} delay={0.1 + i * 0.1} y={20}>
            <div className="flex flex-col items-center text-center">
              <span
                className="hero-heading font-black"
                style={{ fontSize: 'clamp(3rem, 8vw, 96px)' }}
              >
                {stat.number}
              </span>
              <span
                className="text-sm sm:text-base uppercase tracking-widest mt-1"
                style={{ color: '#D7E2EA' }}
              >
                {stat.label}
              </span>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Description */}
      <FadeIn delay={0.3} y={20} className="mt-12 sm:mt-16 max-w-[640px]">
        <p
          className="font-light leading-relaxed text-center"
          style={{
            color: '#D7E2EA',
            fontSize: 'clamp(0.9rem, 1.8vw, 1.2rem)',
          }}
        >
          像素阶跃是一个同时满足电商高并发交易与 AIGC 内容生成的智能平台。系统涵盖 Agent 意图识别、知识库分域、ReAct 推理、多模态内容生成，以及完善的分布式事务与可观测性体系。
        </p>
      </FadeIn>

      {/* CTA Cards */}
      <div className="flex flex-col sm:flex-row items-center justify-center mt-16 sm:mt-24 gap-6 sm:gap-8 w-full">
        {/* Docs Card */}
        <FadeIn delay={0.4} y={20} className="w-full max-w-[500px]">
          <div
            className="rounded-[32px] p-8 sm:p-10 md:p-12 border border-[#8b5cf6]/40 hover:border-[#8b5cf6]/80 transition-colors duration-300 w-full"
            style={{
              background:
                'linear-gradient(135deg, #18011F 0%, #3d0066 50%, #1a0033 100%)',
            }}
          >
            <BookOpen className="w-8 h-8 text-[#8b5cf6]" />
            <h3
              className="text-white font-bold text-2xl sm:text-3xl mt-4"
            >
              系统设计文档
            </h3>
            <p
              className="mt-2"
              style={{ color: 'rgba(215,226,234,0.7)', fontSize: 'clamp(0.85rem, 1.4vw, 1rem)' }}
            >
              完整的架构设计、API 规范、表结构、数据流
            </p>
            <a
              href="https://pixel.docs.agentdna.store"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 font-medium text-[#8b5cf6] hover:opacity-80 transition-opacity duration-200"
            >
              阅读文档 →
            </a>
          </div>
        </FadeIn>

        {/* GitHub Card */}
        <FadeIn delay={0.5} y={20} className="w-full max-w-[500px]">
          <div
            className="rounded-[32px] p-8 sm:p-10 md:p-12 border border-[#D7E2EA]/20 hover:border-[#D7E2EA]/50 transition-colors duration-300 w-full"
            style={{ background: '#111111' }}
          >
            <Github className="w-8 h-8" style={{ color: '#D7E2EA' }} />
            <h3
              className="text-white font-bold text-2xl sm:text-3xl mt-4"
            >
              开源仓库
            </h3>
            <p
              className="mt-2"
              style={{ color: 'rgba(215,226,234,0.7)', fontSize: 'clamp(0.85rem, 1.4vw, 1rem)' }}
            >
              查看完整代码、README 与架构决策记录
            </p>
            <a
              href="https://github.com/HungYann/pixel-docs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 font-medium hover:opacity-80 transition-opacity duration-200"
              style={{ color: '#D7E2EA' }}
            >
              访问 GitHub →
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

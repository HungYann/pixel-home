import FadeIn from './FadeIn'

const capabilities = [
  {
    number: '01',
    name: 'AIGC 内容生成',
    desc: '支持用户生成 AI 商品视频、场景图和营销文案，异步任务队列驱动，GPU 池化推理，内容去重节省成本约 30%。',
  },
  {
    number: '02',
    name: 'Agent 智能体',
    desc: 'Orchestrator 统一调度多个专职 Agent（视频/图片/文案/客服），ReAct 推理框架，最大 8 步推理，Tool Call 并行执行。',
  },
  {
    number: '03',
    name: '知识库分域',
    desc: 'L1 共享域（品牌/合规/通用知识）+ L2 独享域（各 Agent 专属），RAG 增强，pgvector 语义检索 P99 < 50ms。',
  },
  {
    number: '04',
    name: '电商交易',
    desc: '高并发下单/支付/库存核心链路，Redis 原子预扣 + 乐观锁双重防超卖，Outbox Pattern 保证事务消息可靠投递。',
  },
  {
    number: '05',
    name: '分布式架构',
    desc: '13 个微服务按 DDD 划分，Consul 服务发现，Sentinel 熔断限流，Request-ID 全链路追踪，Kafka 异步解耦。',
  },
  {
    number: '06',
    name: '可观测性',
    desc: 'Prometheus + Grafana + Jaeger + ELK 三支柱，定义 6 个核心 SLO，Agent 专项监控 Token 消耗/推理步数/内容安全。',
  },
]

export default function CapabilitiesSection() {
  return (
    <section
      className="bg-white rounded-t-[40px] sm:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      {/* Heading */}
      <FadeIn delay={0} y={40}>
        <h2
          className="font-black text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)', color: '#0C0C0C' }}
        >
          核心能力
        </h2>
      </FadeIn>

      {/* Capability list */}
      <div className="max-w-5xl mx-auto">
        {capabilities.map((cap, i) => (
          <FadeIn key={cap.number} delay={0.05 * i} y={20}>
            <div
              className="flex flex-row items-start gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12"
              style={{ borderBottom: '1px solid rgba(12,12,12,0.15)' }}
            >
              {/* Number */}
              <span
                className="font-black flex-shrink-0 leading-none"
                style={{
                  fontSize: 'clamp(3rem, 10vw, 140px)',
                  color: '#0C0C0C',
                }}
              >
                {cap.number}
              </span>

              {/* Name + Desc */}
              <div className="flex flex-col justify-center pt-1 sm:pt-2">
                <span
                  className="font-medium uppercase"
                  style={{
                    fontSize: 'clamp(1rem, 2.2vw, 2.1rem)',
                    color: '#0C0C0C',
                  }}
                >
                  {cap.name}
                </span>
                <span
                  className="font-light mt-2 leading-relaxed"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    color: 'rgba(12,12,12,0.6)',
                  }}
                >
                  {cap.desc}
                </span>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

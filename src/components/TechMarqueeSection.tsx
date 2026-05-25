const row1Items = [
  'Agent 编排', 'pgvector', 'LLM 路由', 'Claude 3.5', 'Gemini Pro',
  'DeepSeek', 'ReAct', 'RAG', '视频生成', 'Kafka', 'Redis', 'MySQL',
]

const row2Items = [
  'Consul', 'Sentinel', 'Docker', 'Kubernetes', 'Prometheus', 'Jaeger',
  'OpenTelemetry', 'Framer Motion', 'Go + Gin', 'Python', 'REST API', 'OSS + CDN',
]

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: string[]
  reverse?: boolean
}) {
  // Triple items for seamless loop
  const tripled = [...items, ...items, ...items]

  return (
    <div className="overflow-hidden py-3">
      <div className={reverse ? 'animate-marquee-reverse flex whitespace-nowrap' : 'animate-marquee flex whitespace-nowrap'}>
        {tripled.map((item, i) => (
          <span key={i} className="text-[#D7E2EA]/40 text-xl sm:text-2xl font-medium uppercase tracking-widest mx-6 flex-shrink-0">
            {item}
            {i < tripled.length - 1 && (
              <span className="mx-6 opacity-40">·</span>
            )}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function TechMarqueeSection() {
  return (
    <section className="pt-16 pb-10" style={{ background: '#0C0C0C' }}>
      <MarqueeRow items={row1Items} />
      <MarqueeRow items={row2Items} reverse />
    </section>
  )
}

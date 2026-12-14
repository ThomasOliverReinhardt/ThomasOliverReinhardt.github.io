const CROSS_FUNCTIONAL_TEAMS = [
  {
    team: "Product & Engineering",
    ownership: "Telegram bot & copy-trading Mini App MVP (pilot in 4 weeks), KOL partner entry flows, leaderboards, and share cards.",
  },
  {
    team: "Compliance & Legal",
    ownership: "Aligned regulated product wording across 8 locales and shipped automated no-advice checks before release.",
  },
  {
    team: "Marketing, Data & CRM",
    ownership: "United all three teams around one 3-layer attribution & UTM spec tying paid ads, web, and Telegram together.",
  },
  {
    team: "External Agencies & Brand",
    ownership: "Audited ORM & SEO vendors (2,044 URLs, 11 languages), moved replies in-house, advised on rebrand IA, and built Remotion video ops.",
  },
];

export function M4CrossFunctionalMap() {
  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#0A0B0E] p-6 text-white">
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <span className="text-xs font-semibold text-white">Cross-functional project ownership</span>
        <span className="font-mono text-[11px] text-[#34D399]">APAC · 4 stakeholders aligned</span>
      </div>

      <div className="divide-y divide-white/10">
        {CROSS_FUNCTIONAL_TEAMS.map((row) => (
          <div key={row.team} className="py-3.5 first:pt-4 last:pb-1">
            <div className="text-xs font-semibold text-[#6B96FF]">{row.team}</div>
            <p className="mt-1 text-sm leading-6 text-[#D1D5DB]">{row.ownership}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProofSchematic({ kind = "reddit-mcp" }: { kind?: "reddit-mcp" }) {
  if (kind !== "reddit-mcp") return null;

  return (
    <div className="flex h-full w-full flex-col justify-center bg-[#0A0B0E] p-6 text-white sm:p-8">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] text-[#9CA3B2]">
        <span>reddit-source-layer · MCP pipeline</span>
        <span className="text-[#34D399] tabular-nums">Disclosed review</span>
      </div>
      <svg
        viewBox="0 0 360 156"
        role="img"
        aria-label="Four-step Reddit citation mapping workflow: ingest, audit, gap map, disclosed review"
        className="mt-5 w-full"
      >
        <defs>
          <marker
            id="mcp-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 8 5 L 1 9 z" fill="#6B96FF" />
          </marker>
        </defs>
        {[
          { x: 4, title: "01 Ingest", sub: "2,500+ URLs" },
          { x: 95, title: "02 Audit", sub: "90+ topics" },
          { x: 186, title: "03 Gap map", sub: "AI share" },
          { x: 277, title: "04 Review", sub: "Disclosed" },
        ].map((node, i) => (
          <g key={node.title}>
            <rect
              x={node.x}
              y="32"
              width="78"
              height="80"
              rx="8"
              fill="#12141A"
              stroke={i === 3 ? "#34D399" : i === 0 ? "#6B96FF" : "#282E3D"}
            />
            <text x={node.x + 39} y="66" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
              {node.title}
            </text>
            <text
              x={node.x + 39}
              y="88"
              textAnchor="middle"
              fill="#9CA3B2"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              {node.sub}
            </text>
            {i < 3 ? (
              <path
                d={`M ${node.x + 78} 72 L ${node.x + 92} 72`}
                stroke="#6B96FF"
                strokeWidth="1.5"
                markerEnd="url(#mcp-arrow)"
              />
            ) : null}
          </g>
        ))}
      </svg>
    </div>
  );
}

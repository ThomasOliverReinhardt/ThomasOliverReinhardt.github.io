export function M4ArchitectureSchematic() {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0A0B0E] p-5 text-white sm:p-6">
      <div className="mb-4 flex items-center justify-end border-b border-white/10 pb-3">
        <span className="font-mono text-[11px] text-[#34D399] tabular-nums">
          8 locales · Internal rollout
        </span>
      </div>

      {/* Mobile: unified container separated by rules rather than nested boxes */}
      <div className="divide-y divide-white/10 border-t border-white/10 text-xs sm:hidden">
        <div className="py-3">
          <div className="font-semibold text-white">Telegram hub</div>
          <div className="mt-0.5 text-[#9CA3B2]">Bot and Mini App</div>
        </div>
        <div className="py-3">
          <div className="font-semibold text-[#9AB8FF]">Compliance gate</div>
          <div className="mt-0.5 text-[#9CA3B2]">Release-blocking no-advice check</div>
        </div>
        <div className="py-3">
          <div className="font-semibold text-[#6EE7B7]">Broker ops and rewards</div>
          <div className="mt-0.5 text-[#9CA3B2]">Account link · Draws · Share cards</div>
        </div>
        <div className="py-3">
          <div className="font-semibold text-white">Attribution and UTM spec</div>
          <div className="mt-0.5 text-[#9CA3B2]">Paid, web, CRM, and Telegram under one client ID</div>
        </div>
        <div className="py-3">
          <div className="font-semibold text-white">S1-S4 ORM and agency QA</div>
          <div className="mt-0.5 text-[#9CA3B2]">26-page playbook and GEO compliance review</div>
        </div>
        <div className="py-3">
          <div className="font-semibold text-white">Automated video and SEO</div>
          <div className="mt-0.5 text-[#9CA3B2]">Remotion pipeline and 11-language audit</div>
        </div>
      </div>

      {/* Desktop: clean schematic with crisp Geist Mono labels and drawn vector paths */}
      <svg
        viewBox="0 0 420 220"
        role="img"
        aria-label="M4Markets attribution spec, compliance-gated Telegram Mini App, and ORM architecture"
        className="hidden w-full sm:block"
      >
        <defs>
          <marker
            id="m4-arrow"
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

        <rect x="8" y="10" width="122" height="58" rx="8" fill="#12141A" stroke="#282E3D" />
        <text x="69" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
          Telegram hub
        </text>
        <text x="69" y="50" textAnchor="middle" fill="#9CA3B2" fontSize="9.5" fontFamily="var(--font-mono)">
          Bot + Mini App
        </text>

        <rect x="149" y="10" width="122" height="58" rx="8" fill="#131C30" stroke="#6B96FF" />
        <text x="210" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
          Compliance gate
        </text>
        <text x="210" y="50" textAnchor="middle" fill="#9AB8FF" fontSize="9.5" fontFamily="var(--font-mono)">
          CI no-advice check
        </text>

        <rect x="290" y="10" width="122" height="58" rx="8" fill="#0F1F1A" stroke="#34D399" />
        <text x="351" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
          Broker ops
        </text>
        <text x="351" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="var(--font-mono)">
          Link · Draws · Cards
        </text>

        <path d="M 130 39 L 146 39" stroke="#6B96FF" strokeWidth="1.5" markerEnd="url(#m4-arrow)" />
        <path d="M 271 39 L 287 39" stroke="#6B96FF" strokeWidth="1.5" markerEnd="url(#m4-arrow)" />

        <rect x="8" y="88" width="404" height="54" rx="8" fill="#12141A" stroke="#282E3D" />
        <text x="22" y="110" fill="#FFFFFF" fontSize="11" fontWeight="700">
          3-layer attribution &amp; global UTM spec (agreed in principle)
        </text>
        <text x="22" y="128" fill="#9CA3B2" fontSize="9.5" fontFamily="var(--font-mono)">
          Paid + web + CRM / Telegram
        </text>
        <path d="M 188 125 L 210 125" stroke="#6B96FF" strokeWidth="1.4" markerEnd="url(#m4-arrow)" />
        <text x="218" y="128" fill="#E5E7EE" fontSize="9.5" fontFamily="var(--font-mono)">
          one client ID
        </text>

        <rect x="8" y="156" width="196" height="52" rx="8" fill="#12141A" stroke="#282E3D" />
        <text x="22" y="177" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
          S1-S4 ORM &amp; agency QA
        </text>
        <text x="22" y="194" fill="#9CA3B2" fontSize="9" fontFamily="var(--font-mono)">
          26-page playbook + GEO audit
        </text>

        <rect x="216" y="156" width="196" height="52" rx="8" fill="#12141A" stroke="#282E3D" />
        <text x="230" y="177" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
          AI video &amp; 11-lang SEO
        </text>
        <text x="230" y="194" fill="#9CA3B2" fontSize="9" fontFamily="var(--font-mono)">
          Remotion + 2,044 URLs
        </text>
      </svg>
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

// Illustrated browser mockups shown when a project has no screenshot yet.
// Variant is chosen by `mockup` in src/data/portfolio.js.

// colours follow the active palette (see index.css)
const C = {
  plum: 'var(--color-plum)', deep: 'var(--color-plum-deep)', soft: 'var(--color-plum-soft)', pearl: 'var(--color-pearl)', gold: 'var(--color-gold)',
  dim: 'color-mix(in srgb, var(--color-pearl) 35%, transparent)', faint: 'color-mix(in srgb, var(--color-pearl) 14%, transparent)',
}

function Frame({ children, url }) {
  return (
    <svg viewBox="0 0 480 300" className="h-full w-full" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {/* window */}
      <g transform="translate(36 34)">
        <rect width="408" height="250" rx="12" fill={C.deep} stroke={C.faint} />
        <rect width="408" height="30" rx="12" fill={C.soft} />
        <rect y="18" width="408" height="12" fill={C.soft} />
        <circle cx="18" cy="15" r="4.5" fill={C.gold} />
        <circle cx="34" cy="15" r="4.5" fill={C.dim} />
        <circle cx="50" cy="15" r="4.5" fill={C.dim} />
        <rect x="120" y="8" width="168" height="14" rx="7" fill={C.deep} />
        <text x="204" y="18.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fill={C.dim}>{url}</text>
        <g transform="translate(0 30)">{children}</g>
      </g>
    </svg>
  )
}

const Line = ({ x, y, w, o = 0.35, h = 6 }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={C.pearl} opacity={o} />

function Paper() {
  const levels = [0.55, 0.8, 0.95, 0.7, 0.45, 0.3]
  return (
    <Frame url="qpgen.app/blueprint">
      {/* sidebar: Bloom levels */}
      <rect x="0" y="0" width="112" height="220" fill={C.plum} />
      <text x="14" y="22" fontFamily="JetBrains Mono, monospace" fontSize="8" fill={C.dim}>BLOOM LEVELS</text>
      {levels.map((v, i) => (
        <g key={i} transform={`translate(14 ${36 + i * 26})`}>
          <text y="8" fontFamily="JetBrains Mono, monospace" fontSize="8" fill={C.pearl}>K{i + 1}</text>
          <rect x="20" y="2" width="72" height="7" rx="3.5" fill={C.faint} />
          <rect x="20" y="2" width={72 * v} height="7" rx="3.5" fill={C.gold} opacity={0.45 + v * 0.55} />
        </g>
      ))}
      {/* question paper sheet */}
      <g transform="translate(132 14)">
        <rect width="200" height="196" rx="4" fill={C.pearl} />
        <rect x="60" y="12" width="80" height="7" rx="3.5" fill={C.plum} />
        <rect x="40" y="24" width="120" height="5" rx="2.5" fill={C.plum} opacity=".35" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(14 ${44 + i * 30})`}>
            <text y="8" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="600" fill={C.plum}>Q{i + 1}.</text>
            <rect x="20" y="2" width={120 - (i % 3) * 18} height="5" rx="2.5" fill={C.plum} opacity=".55" />
            <rect x="20" y="12" width={90 - (i % 2) * 22} height="5" rx="2.5" fill={C.plum} opacity=".3" />
            <rect x="146" y="0" width="26" height="12" rx="6" fill={C.gold} />
            <text x="159" y="8.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="600" fill={C.plum}>K{[2, 3, 1, 4, 6][i]}</text>
          </g>
        ))}
      </g>
      {/* set badges */}
      {['A', 'B', 'C'].map((s, i) => (
        <g key={s} transform={`translate(${346} ${24 + i * 40})`}>
          <rect width="48" height="30" rx="6" fill={i === 0 ? C.gold : C.soft} />
          <text x="24" y="19.5" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="13" fontWeight="600" fill={i === 0 ? C.plum : C.pearl}>Set {s}</text>
        </g>
      ))}
      <g transform="translate(346 150)">
        <rect width="48" height="24" rx="6" fill="none" stroke={C.dim} />
        <text x="24" y="15.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fill={C.pearl}>.docx</text>
        <rect y="30" width="48" height="24" rx="6" fill="none" stroke={C.dim} />
        <text x="24" y="45.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fill={C.pearl}>.pdf</text>
      </g>
    </Frame>
  )
}

function Invoice() {
  const fields = ['invoice_no', 'date', 'vendor', 'gstin', 'subtotal', 'tax', 'total']
  return (
    <Frame url="invoice-ai.app/extract">
      {/* scanned invoice */}
      <g transform="translate(18 16) rotate(-3 80 95)">
        <rect width="150" height="188" rx="3" fill={C.pearl} />
        <rect x="12" y="14" width="56" height="10" rx="2" fill={C.plum} />
        <rect x="100" y="14" width="38" height="6" rx="3" fill={C.plum} opacity=".4" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x="12" y={48 + i * 16} width="80" height="5" rx="2.5" fill={C.plum} opacity=".35" />
            <rect x="110" y={48 + i * 16} width="28" height="5" rx="2.5" fill={C.plum} opacity=".55" />
          </g>
        ))}
        <rect x="90" y="156" width="48" height="12" rx="2" fill={C.gold} opacity=".85" />
        {/* scan line */}
        <rect x="0" y="92" width="150" height="2" fill={C.gold} />
        <rect x="0" y="80" width="150" height="14" fill={C.gold} opacity=".12" />
      </g>
      {/* arrow */}
      <path d="M182 110 h34 m-8 -7 l8 7 -8 7" fill="none" stroke={C.gold} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="199" y="98" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fill={C.dim}>OCR+NLP</text>
      {/* extracted fields */}
      <g transform="translate(230 16)">
        <rect width="160" height="188" rx="6" fill={C.plum} stroke={C.faint} />
        <text x="12" y="20" fontFamily="JetBrains Mono, monospace" fontSize="8" fill={C.dim}>24 FIELDS EXTRACTED</text>
        {fields.map((f, i) => (
          <g key={f} transform={`translate(12 ${32 + i * 19})`}>
            <text y="9" fontFamily="JetBrains Mono, monospace" fontSize="8" fill={C.gold}>{f}</text>
            <rect x="70" y="3" width={50 + ((i * 17) % 18)} height="6" rx="3" fill={C.pearl} opacity=".6" />
          </g>
        ))}
        <rect x="12" y="166" width="62" height="14" rx="7" fill={C.gold} />
        <text x="43" y="175.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="600" fill={C.plum}>export .xlsx</text>
      </g>
    </Frame>
  )
}

function Results() {
  const rows = [['21IT01', 92], ['21IT02', 78], ['21IT03', 85], ['21IT04', 66], ['21IT05', 88], ['21IT06', 73]]
  return (
    <Frame url="results.college.edu/admin">
      <rect x="0" y="0" width="96" height="220" fill={C.plum} />
      {['Dashboard', 'Students', 'Subjects', 'Marks', 'Publish'].map((t, i) => (
        <g key={t} transform={`translate(10 ${18 + i * 26})`}>
          <rect width="76" height="18" rx="5" fill={i === 3 ? C.gold : 'transparent'} />
          <text x="10" y="12" fontFamily="Manrope, sans-serif" fontSize="8.5" fontWeight="600" fill={i === 3 ? C.plum : C.pearl} opacity={i === 3 ? 1 : 0.7}>{t}</text>
        </g>
      ))}
      <g transform="translate(112 14)">
        <text y="12" fontFamily="Fraunces, serif" fontSize="14" fontWeight="600" fill={C.pearl}>Subject-wise marks</text>
        <rect x="200" y="0" width="80" height="18" rx="9" fill={C.gold} />
        <text x="240" y="12" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600" fill={C.plum}>Publish ✓</text>
        <rect y="28" width="280" height="18" rx="3" fill={C.soft} />
        {['Reg. no', 'Score', 'Grade'].map((h, i) => (
          <text key={h} x={[10, 90, 240][i]} y="40" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill={C.dim}>{h}</text>
        ))}
        {rows.map(([id, s], i) => (
          <g key={id} transform={`translate(0 ${54 + i * 24})`}>
            <text x="10" y="9" fontFamily="JetBrains Mono, monospace" fontSize="8" fill={C.pearl}>{id}</text>
            <rect x="90" y="3" width="130" height="6" rx="3" fill={C.faint} />
            <rect x="90" y="3" width={1.3 * s} height="6" rx="3" fill={C.gold} opacity={0.5 + s / 200} />
            <text x="242" y="9" fontFamily="Fraunces, serif" fontSize="9" fontWeight="600" fill={C.pearl}>{s >= 90 ? 'O' : s >= 80 ? 'A+' : s >= 70 ? 'A' : 'B+'}</text>
            <line x1="0" y1="17" x2="280" y2="17" stroke={C.faint} />
          </g>
        ))}
      </g>
    </Frame>
  )
}

function Spam() {
  // inbox with a model score per email; >= 0.5 is flagged as spam
  const mails = [
    ['Team meeting notes', 'Agenda for Monday', 0.04],
    ['YOU WON $1,000,000!!!', 'Claim your prize now', 0.97],
    ['Internship offer letter', 'Please find attached', 0.08],
    ['Cheap meds, no Rx', 'Limited time deal', 0.91],
    ['Assignment reminder', 'Due this Friday', 0.12],
  ]
  return (
    <Frame url="spam-detector / inbox">
      <rect x="0" y="0" width="96" height="220" fill={C.plum} />
      {['Inbox', 'Spam', 'Model'].map((t, i) => (
        <g key={t} transform={`translate(10 ${18 + i * 26})`}>
          <rect width="76" height="18" rx="5" fill={i === 0 ? C.gold : 'transparent'} />
          <text x="10" y="12" fontFamily="Manrope, sans-serif" fontSize="8.5" fontWeight="600" fill={i === 0 ? C.plum : C.pearl} opacity={i === 0 ? 1 : 0.7}>{t}</text>
        </g>
      ))}
      <g transform="translate(14 120)">
        <text fontFamily="JetBrains Mono, monospace" fontSize="7" fill={C.dim}>LSTM · tf.keras</text>
        {[0, 1, 2].map((l) => [0, 1, 2, 3].slice(0, l === 1 ? 4 : 3).map((n) => (
          <circle key={`${l}${n}`} cx={8 + l * 30} cy={(l === 1 ? 18 : 24) + n * 14} r="4" fill={l === 2 && n === 1 ? C.gold : C.soft} stroke={C.faint} />
        )))}
      </g>
      <g transform="translate(108 12)">
        <text y="12" fontFamily="Fraunces, serif" fontSize="14" fontWeight="600" fill={C.pearl}>Inbox</text>
        <text x="288" y="12" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="7" fill={C.dim}>p(spam)</text>
        {mails.map(([subj, prev, p], i) => {
          const spam = p >= 0.5
          return (
            <g key={subj} transform={`translate(0 ${26 + i * 36})`}>
              <rect width="290" height="30" rx="6" fill={spam ? 'color-mix(in srgb, var(--color-gold) 12%, transparent)' : C.soft} stroke={spam ? 'color-mix(in srgb, var(--color-gold) 50%, transparent)' : 'none'} />
              <text x="10" y="13" fontFamily="Manrope, sans-serif" fontSize="8.5" fontWeight="700" fill={C.pearl} opacity={spam ? 0.6 : 0.95}>{subj}</text>
              <text x="10" y="24" fontFamily="Manrope, sans-serif" fontSize="7" fill={C.dim}>{prev}</text>
              <rect x="178" y="8" width="42" height="14" rx="7" fill={spam ? C.gold : 'transparent'} stroke={spam ? 'none' : C.dim} />
              <text x="199" y="17.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700" fill={spam ? C.plum : C.pearl}>{spam ? 'SPAM' : 'HAM'}</text>
              <rect x="230" y="13" width="34" height="4" rx="2" fill={C.faint} />
              <rect x="230" y="13" width={34 * p} height="4" rx="2" fill={spam ? C.gold : C.pearl} opacity={spam ? 1 : 0.6} />
              <text x="282" y="18" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="7" fill={C.pearl}>{p.toFixed(2)}</text>
            </g>
          )
        })}
      </g>
    </Frame>
  )
}

function Generic() {
  return (
    <Frame url="project.app">
      <Line x={24} y={26} w={140} o={0.9} h={12} />
      <Line x={24} y={48} w={220} />
      <Line x={24} y={62} w={180} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={24 + i * 124} y="92" width="112" height="100" rx="8" fill={i === 1 ? C.gold : C.soft} opacity={i === 1 ? 0.85 : 1} />
      ))}
    </Frame>
  )
}

const VARIANTS = { paper: Paper, invoice: Invoice, results: Results, spam: Spam, generic: Generic }

export default function ProjectMockup({ variant = 'generic' }) {
  const V = VARIANTS[variant] || Generic
  return <V />
}

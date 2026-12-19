// Small illustrations for the featured projects, chosen by the `art` field in projects.js.
const art = {
  blocks: (
    <svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style={{ background: '#ffd9e4' }}>
      <rect width="320" height="190" fill="#ffd9e4" />
      <ellipse cx="166" cy="168" rx="128" ry="11" fill="#eeb4c6" />
      <g stroke="#17130c" strokeWidth="3" strokeLinejoin="round">
        <path d="M50 92 100 72 150 92 100 112Z" fill="#fff" />
        <path d="M50 92 100 112V166L50 146Z" fill="#ffc933" />
        <path d="M150 92 100 112V166L150 146Z" fill="#e0a500" />
        <path d="M172 92 222 72 272 92 222 112Z" fill="#fff" />
        <path d="M172 92 222 112V166L172 146Z" fill="#5b6cf5" />
        <path d="M272 92 222 112V166L272 146Z" fill="#2438d6" />
        <path d="M112 38 160 19 208 38 160 57Z" fill="#fff" />
        <path d="M112 38 160 57V108L112 89Z" fill="#ff7a59" />
        <path d="M208 38 160 57V108L208 89Z" fill="#d9502f" />
      </g>
      <g fill="#17130c" fontWeight="700" fontSize="34" textAnchor="middle">
        <text transform="matrix(1 .4 0 1 75 131)">1</text>
        <text transform="matrix(1 .4 0 1 197 131)" fill="#fff">B</text>
        <text transform="matrix(1 .4 0 1 136 74)">A</text>
      </g>
    </svg>
  ),
  compress: (
    <svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style={{ background: '#cfe8ff' }}>
      <rect width="320" height="190" fill="#cfe8ff" />
      <g stroke="#17130c" strokeWidth="3" strokeLinejoin="round">
        <path d="M44 24H112L136 48V166H44Z" fill="#fff" />
        <path d="M112 24V48H136Z" fill="#9cc9f2" />
        <path d="M214 95H258L276 113V166H214Z" fill="#ffc933" />
        <path d="M258 95V113H276Z" fill="#fff" />
      </g>
      <g stroke="#17130c" strokeWidth="5" strokeLinecap="round">
        <path d="M62 66H116M62 84H108M62 102H118M62 120H100M62 138H114" />
        <path d="M228 130H262M228 146H254" />
        <path d="M156 130H194M182 118 194 130 182 142" fill="none" strokeLinejoin="round" />
      </g>
      <text x="245" y="78" fontSize="30" fontWeight="700" textAnchor="middle" fill="#17130c">~50%</text>
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style={{ background: '#d8f0c2' }}>
      <rect width="320" height="190" fill="#d8f0c2" />
      <path d="M0 160Q80 144 160 158T320 152V190H0Z" fill="#8a5a34" />
      <g stroke="#17130c" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M60 46Q30 22 14 44Q38 40 60 62M66 40Q74 10 104 16Q80 26 70 58M66 70Q98 48 116 72Q90 68 68 88" fill="#4f9d3a" />
        <path d="M56 164V40H72V164Z" fill="#a7cf5a" />
        <path d="M56 72H72M56 102H72M56 132H72" />
        <path d="M142 28H282Q292 28 292 38V76Q292 86 282 86H168L150 102V86H142Q132 86 132 76V38Q132 28 142 28Z" fill="#fff" />
        <path d="M172 106H272Q282 106 282 116V138Q282 148 272 148H268V162L252 148H172Q162 148 162 138V116Q162 106 172 106Z" fill="#2438d6" />
      </g>
      <g strokeWidth="6" strokeLinecap="round">
        <path d="M152 48H270M152 66H232" stroke="#17130c" />
        <path d="M180 127H262" stroke="#fff" />
      </g>
    </svg>
  ),
}

export default function ProjectArt({ name }) {
  return art[name] ?? null
}

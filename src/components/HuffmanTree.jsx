import { useState } from 'react'
import { buildHuffman } from '../lib/huffman.js'

const WIDTH = 560
const HEIGHT = 430
const TOP = 30
const BOTTOM = 70

export default function HuffmanTree({ name }) {
  const [value, setValue] = useState(name)
  const clean = (text) => text.toUpperCase().replace(/[^A-Z]/g, '')
  const text = clean(value) || clean(name)
  const { nodes, edges, leaves, bits, plainBits } = buildHuffman(text)

  const x = (node) => node.x * WIDTH
  const y = (node) => TOP + node.y * (HEIGHT - TOP - BOTTOM)
  // Sit each 0 or 1 beside the middle of its line, on the outer side.
  const labelPosition = (from, to) => {
    const dx = x(to) - x(from)
    const dy = y(to) - y(from)
    const gap = 15 / Math.hypot(dx, dy)
    return {
      x: (x(from) + x(to)) / 2 + Math.sign(dx) * dy * gap,
      y: (y(from) + y(to)) / 2 - Math.abs(dx) * gap,
    }
  }
  const size = Math.min(50, (WIDTH / leaves) * 0.8)

  return (
    <figure className="tree">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`Huffman tree for ${text}: ${bits} bits instead of ${plainBits}`}
      >
        {edges.map(({ from, to, bit }) => (
          <g key={to.id}>
            <line x1={x(from)} y1={y(from)} x2={x(to)} y2={y(to)} />
            <text
              className="bit"
              {...labelPosition(from, to)}
            >
              {bit}
            </text>
          </g>
        ))}
        {nodes.map((node) =>
          node.char ? (
            <g key={node.id} className={node.count > 1 ? 'leaf repeated' : 'leaf'}>
              <rect x={x(node) - size / 2} y={y(node) - size / 2} width={size} height={size} rx="9" />
              <text x={x(node)} y={y(node)} fontSize={size * 0.56}>{node.char}</text>
              <text className="code" x={x(node)} y={y(node) + size / 2 + 17} fontSize={Math.min(20, size * 0.45)}>
                {node.code}
              </text>
            </g>
          ) : (
            <g key={node.id} className="branch">
              <circle cx={x(node)} cy={y(node)} r="19" />
              <text x={x(node)} y={y(node)} fontSize="19">{node.count}</text>
            </g>
          ),
        )}
      </svg>
      <figcaption>
        <p>
          <strong>{text}</strong> takes {plainBits} bits as plain text and <strong>{bits} bits</strong> with
          this Huffman tree, the algorithm behind one of my C++ projects.
        </p>
        <label htmlFor="tree-name">Try your name</label>
        <input
          id="tree-name"
          value={value}
          maxLength={12}
          autoComplete="off"
          spellCheck="false"
          onChange={(event) => setValue(event.target.value)}
        />
      </figcaption>
    </figure>
  )
}

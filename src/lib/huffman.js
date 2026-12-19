// Builds a Huffman tree for a piece of text and lays it out for drawing.
// Returns nodes and edges with x and y between 0 and 1, plus the bit counts.
export function buildHuffman(text) {
  const counts = new Map()
  for (const char of text) counts.set(char, (counts.get(char) ?? 0) + 1)

  let order = 0
  const queue = [...counts].map(([char, count]) => ({ char, count, order: order++ }))
  const takeSmallest = () => {
    queue.sort((a, b) => a.count - b.count || a.order - b.order)
    return queue.shift()
  }
  while (queue.length > 1) {
    const left = takeSmallest()
    const right = takeSmallest()
    queue.push({ left, right, count: left.count + right.count, order: order++ })
  }

  const nodes = []
  const edges = []
  let leaves = 0
  let depth = 0
  let bits = 0

  function place(node, code) {
    depth = Math.max(depth, code.length)
    const placed = { id: code || 'root', level: code.length, count: node.count }
    if (node.char) {
      // A tree with a single letter still needs one bit per letter.
      Object.assign(placed, { char: node.char, code: code || '0', x: leaves++ })
      bits += node.count * placed.code.length
    } else {
      const left = place(node.left, code + '0')
      const right = place(node.right, code + '1')
      placed.x = (left.x + right.x) / 2
      edges.push({ from: placed, to: left, bit: '0' }, { from: placed, to: right, bit: '1' })
    }
    nodes.push(placed)
    return placed
  }
  place(queue[0], '')

  for (const node of nodes) {
    node.x = (node.x + 0.5) / leaves
    node.y = depth ? node.level / depth : 0.5
  }
  return { nodes, edges, leaves, bits, plainBits: text.length * 8 }
}

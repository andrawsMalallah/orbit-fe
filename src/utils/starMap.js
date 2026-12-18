/** Places stars by chance, but the same seed always gives the same sky. */

/** Returns a function that works like Math.random(), starting from a text. */
export function createRandom(seed) {
  // Turns the text into a number (FNV-1a).
  let state = 2166136261
  for (const character of seed) {
    state = Math.imul(state ^ character.codePointAt(0), 16777619)
  }

  // Mulberry32: tiny, and even enough for drawing. Not for anything secret.
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * One SVG path with a dot for every star, which is far lighter than an element for each.
 * Draw it with a round line end; the line width is the size of the stars.
 */
export function drawStars(random, { count, width, height }) {
  return Array.from({ length: count }, () => {
    const x = Math.round(random() * width)
    const y = Math.round(random() * height)
    return `M${x} ${y}h0`
  }).join('')
}

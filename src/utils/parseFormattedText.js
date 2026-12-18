const HEADING = /^(#{1,3})\s+(.+)$/
const BULLET = /^[-*•]\s+(.+)$/
const NUMBERED = /^(\d{1,2})[.)]\s+(.+)$/

/**
 * Splits text into headings, lists and paragraphs, for FormattedText.vue to show.
 * It returns plain text only, so nothing the owner types can become HTML.
 *
 *   ## Heading    ### Smaller heading    - List item    1. Numbered item
 */
export function parseFormattedText(text) {
  const blocks = []
  // The list or paragraph that the next line may still belong to.
  let openBlock = null

  function addListItem(type, item, start) {
    if (openBlock?.type !== type) {
      openBlock = { type, items: [], start }
      blocks.push(openBlock)
    }

    openBlock.items.push(item)
  }

  for (const rawLine of (text ?? '').split(/\r?\n/)) {
    const line = rawLine.trim()
    const heading = line.match(HEADING)
    const bullet = line.match(BULLET)
    const numbered = line.match(NUMBERED)

    if (!line) {
      openBlock = null
    } else if (heading) {
      blocks.push({ type: heading[1].length === 3 ? 'subheading' : 'heading', text: heading[2] })
      openBlock = null
    } else if (bullet) {
      addListItem('bullets', bullet[1])
    } else if (numbered) {
      addListItem('numbers', numbered[2], Number(numbered[1]))
    } else if (openBlock?.type === 'paragraph') {
      openBlock.text += ` ${line}`
    } else {
      openBlock = { type: 'paragraph', text: line }
      blocks.push(openBlock)
    }
  }

  return blocks
}

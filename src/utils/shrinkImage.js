// Enough for a full-width cover on a sharp screen.
const LONGEST_SIDE = 1920
const WEBP_QUALITY = 0.85

// Drawing a moving picture on a canvas keeps only its first frame, so those are left alone.
async function isAnimated(file) {
  if (file.type === 'image/gif') return true
  if (file.type !== 'image/webp') return false

  // In a WebP file, "VP8X" at byte 12 means byte 20 holds feature flags, and bit 2 is animation.
  const header = new Uint8Array(await file.slice(0, 21).arrayBuffer())
  const format = String.fromCharCode(...header.slice(12, 16))
  return format === 'VP8X' && (header[20] & 0b10) !== 0
}

/**
 * Makes a picture smaller before it is uploaded. Returns the original file when the
 * browser can't read it, when it is animated, or when shrinking would not save anything.
 */
export async function shrinkImage(file) {
  try {
    if (await isAnimated(file)) {
      return file
    }

    const picture = await createImageBitmap(file)
    const scale = Math.min(1, LONGEST_SIDE / Math.max(picture.width, picture.height))

    const canvas = document.createElement('canvas')
    canvas.width = Math.round(picture.width * scale)
    canvas.height = Math.round(picture.height * scale)

    const context = canvas.getContext('2d')
    context.imageSmoothingQuality = 'high'
    context.drawImage(picture, 0, 0, canvas.width, canvas.height)
    picture.close()

    // Browsers that can't write WebP, such as Safari, give a PNG instead.
    const shrunk = await new Promise((resolve) => {
      canvas.toBlob(resolve, 'image/webp', WEBP_QUALITY)
    })

    if (!shrunk || shrunk.size >= file.size) {
      return file
    }

    return new File([shrunk], file.name, { type: shrunk.type })
  } catch {
    return file
  }
}

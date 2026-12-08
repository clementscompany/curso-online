/**
 * Centralised image helper.
 * All web images are generated through the platform image service so the UI
 * never relies on external placeholders.
 */
const IMAGE_ENDPOINT = 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image';

export const IMAGE_SIZES = {
  square: 'square',
  squareHd: 'square_hd',
  portrait: 'portrait_4_3',
  portraitWide: 'portrait_16_9',
  landscape: 'landscape_4_3',
  landscapeWide: 'landscape_16_9',
};

/**
 * Build a deterministic image URL from a prompt.
 * @param {string} prompt - Visual description (SDXL friendly).
 * @param {string} size - One of IMAGE_SIZES values.
 */
export function generateImage(prompt, size = IMAGE_SIZES.landscape) {
  return `${IMAGE_ENDPOINT}?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;
}

/** Convenience wrappers used across the app. */
export const courseCover = (subject) =>
  generateImage(
    `modern clean tech illustration for a ${subject} programming course, flat vector style, blue and indigo palette, code symbols, minimal background, high quality`,
    IMAGE_SIZES.landscape,
  );

export const personAvatar = (description) =>
  generateImage(
    `professional portrait photo of ${description}, neutral studio background, soft lighting, friendly expression, high quality`,
    IMAGE_SIZES.square,
  );

export const heroIllustration = () =>
  generateImage(
    'modern 3d illustration of young african students learning programming together with laptops and floating code windows, solid deep blue background with small green accents, clean minimal style, high quality render',
    IMAGE_SIZES.landscape,
  );

export default generateImage;

/**
 * Photos drawn small in cards and thumbnails have a narrow copy next to the original: kaaba-dusk-sm.jpg
 * beside kaaba-dusk.jpg, 800px wide (640 for the gallery), sharp enough there at twice the pixel density.
 */
export const smallPhoto = (src: string) => src.replace(/(\.\w+)$/, "-sm$1");

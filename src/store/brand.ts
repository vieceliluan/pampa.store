export const brandAssets = {
  symbol: '/img/cuia-pampa-final.png?v=76748ae7',
  wordmark: '/img/letreiro-pampastore.jpeg',
  fullLogo: '/img/logo-pampastore.jpeg',
} as const

export interface CropBox {
  naturalWidth: number
  naturalHeight: number
  x: number
  y: number
  width: number
  height: number
}

// Recortes calculados a partir das áreas com conteúdo real das imagens oficiais.
export const wordmarkCrop: CropBox = {
  naturalWidth: 1536,
  naturalHeight: 1024,
  x: 152,
  y: 584,
  width: 1228,
  height: 350,
}

export const fullLogoCrop: CropBox = {
  naturalWidth: 1536,
  naturalHeight: 1024,
  x: 516,
  y: 12,
  width: 482,
  height: 590,
}

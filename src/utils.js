/**
 * Redimensiona e comprime a imagem no browser antes do upload.
 * Evita enviar fotos pesadas para o Supabase Storage.
 *
 * @param {File} file
 * @param {number} [maxWidth=1200]
 * @param {number} [quality=0.82]
 * @returns {Promise<File>}
 */
export function compressImage(file, maxWidth = 1200, quality = 0.82) {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)

        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

        canvas.toBlob(
          (blob) => resolve(new File([blob], file.name, { type: 'image/jpeg' })),
          'image/jpeg',
          quality
        )
      }
      img.src = e.target.result
    }
    reader.readAsDataURL(file)
  })
}

/**
 * Escapa caracteres HTML para evitar XSS em conteúdo dinâmico.
 * @param {string} str
 * @returns {string}
 */
export function escapeHtml(str) {
  if (!str) return ''
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}

/**
 * Retorna o SVG do Google para botões de login.
 * @returns {string}
 */
export function googleIcon() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>`
}

/**
 * Calcula a distância em quilômetros entre duas coordenadas (Fórmula de Haversine).
 * @param {number} lat1
 * @param {number} lon1
 * @param {number} lat2
 * @param {number} lon2
 * @returns {number|null} distância em km ou null
 */
export function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  if (lat1 == null || lon1 == null || lat2 == null || lon2 == null) return null
  const R = 6371 // Raio médio da Terra em km
  const dLat = (Number(lat2) - Number(lat1)) * (Math.PI / 180)
  const dLon = (Number(lon2) - Number(lon1)) * (Math.PI / 180)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(Number(lat1) * (Math.PI / 180)) * Math.cos(Number(lat2) * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

/**
 * Normaliza e extrai o nome base da cidade (remove sufixos como ", SP", "- SP", etc.)
 * @param {string} inputStr
 * @returns {string}
 */
export function cleanCityName(inputStr) {
  if (!inputStr || typeof inputStr !== 'string') return ''
  let str = inputStr.trim()
  if (str.toLowerCase() === 'all') return 'all'
  if (str.includes(',')) {
    str = str.split(',')[0].trim()
  } else if (str.includes(' - ')) {
    str = str.split(' - ')[0].trim()
  } else if (str.includes('/')) {
    str = str.split('/')[0].trim()
  }
  return str
}

/**
 * Verifica se um registro está desatualizado (mais de maxDays dias da data de criação).
 * @param {string|Date} createdAt
 * @param {number} [maxDays=30]
 * @returns {boolean}
 */
export function isProductOutdated(createdAt, maxDays = 30) {
  if (!createdAt) return false
  const time = new Date(createdAt).getTime()
  if (isNaN(time)) return false
  return (Date.now() - time) > (maxDays * 24 * 60 * 60 * 1000)
}

import { jsPDF } from 'jspdf'

export interface ConvertedImage {
  data: string
  width: number
  height: number
}

export async function loadImage(file: File): Promise<ConvertedImage> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        resolve({
          data: e.target?.result as string,
          width: img.width,
          height: img.height,
        })
      }
      img.onerror = reject
      img.src = e.target?.result as string
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export async function convertJpgToPdf(
  files: File[],
  onProgress?: (progress: number) => void
): Promise<Blob> {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 10

  for (let i = 0; i < files.length; i++) {
    const file = files[i]
    const imageData = await loadImage(file)

    const imgWidth = imageData.width
    const imgHeight = imageData.height

    const aspectRatio = imgWidth / imgHeight
    let finalWidth = pageWidth - margin * 2
    let finalHeight = finalWidth / aspectRatio

    if (finalHeight > pageHeight - margin * 2) {
      finalHeight = pageHeight - margin * 2
      finalWidth = finalHeight * aspectRatio
    }

    const x = (pageWidth - finalWidth) / 2
    const y = (pageHeight - finalHeight) / 2

    if (i > 0) {
      pdf.addPage()
    }

    pdf.addImage(imageData.data, 'JPEG', x, y, finalWidth, finalHeight)

    onProgress?.(((i + 1) / files.length) * 100)
  }

  return pdf.output('blob')
}

export function downloadPdf(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
'use client'

import { useState, useCallback } from 'react'
import { Upload, FileImage, X, Download, Loader2, FileCheck } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { convertJpgToPdf, downloadPdf } from '@/lib/pdf-converter'
import { cn } from '@/lib/utils'

interface ImageFile {
  id: string
  file: File
  preview: string
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export function JpgToPdfConverter() {
  const [images, setImages] = useState<ImageFile[]>([])
  const [isConverting, setIsConverting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [convertedBlob, setConvertedBlob] = useState<Blob | null>(null)
  const [isReady, setIsReady] = useState(false)
  const [estimatedSize, setEstimatedSize] = useState<string>('')

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files) return

    const newImages: ImageFile[] = []
    Array.from(files).forEach((file) => {
      if (file.type.startsWith('image/') || file.name.toLowerCase().endsWith('.jpg') || file.name.toLowerCase().endsWith('.jpeg')) {
        const reader = new FileReader()
        reader.onload = (e) => {
          newImages.push({
            id: Math.random().toString(36).substr(2, 9),
            file,
            preview: e.target?.result as string,
          })
          if (newImages.length === Array.from(files).filter(f => 
            f.type.startsWith('image/') || f.name.toLowerCase().endsWith('.jpg') || f.name.toLowerCase().endsWith('.jpeg')
          ).length) {
            setImages(prev => [...prev, ...newImages])
          }
        }
        reader.readAsDataURL(file)
      }
    })
  }, [])

  const removeImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id))
  }

  const handleConvert = async () => {
    if (images.length === 0) return

    setIsConverting(true)
    setProgress(0)
    setIsReady(false)

    try {
      const files = images.map(img => img.file)
      const blob = await convertJpgToPdf(files, setProgress)
      setConvertedBlob(blob)
      setEstimatedSize(formatFileSize(blob.size))
      setIsReady(true)
    } catch (error) {
      console.error('Conversion error:', error)
    } finally {
      setIsConverting(false)
      setProgress(0)
    }
  }

  const handleDownload = () => {
    if (!convertedBlob) return
    const fileName = `converted-${Date.now()}.pdf`
    downloadPdf(convertedBlob, fileName)
  }

  const handleReset = () => {
    setImages([])
    setConvertedBlob(null)
    setIsReady(false)
    setEstimatedSize('')
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">JPG to PDF Converter</CardTitle>
        <CardDescription>
          Convert your images to PDF instantly. Free, fast, and secure.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isReady ? (
          <div className="border-2 border-primary/50 rounded-lg p-6 text-center space-y-4">
            <FileCheck className="h-12 w-12 text-primary mx-auto" />
            <div>
              <p className="font-semibold text-lg">Conversion Complete!</p>
              <p className="text-sm text-muted-foreground">
                {images.length} image{images.length !== 1 ? 's' : ''} converted to PDF
              </p>
            </div>
            <div className="bg-secondary rounded-lg p-3 inline-block">
              <p className="text-sm text-muted-foreground">Estimated file size</p>
              <p className="text-lg font-semibold">{estimatedSize}</p>
            </div>
            <div className="flex gap-2 justify-center">
              <Button variant="outline" onClick={handleReset}>
                Convert More
              </Button>
              <Button onClick={handleDownload} className="gap-2">
                <Download className="h-4 w-4" />
                Download PDF
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                "border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer",
                isDragging ? "border-primary bg-primary/5" : "border-border",
                images.length > 0 && "border-primary/50"
              )}
            >
              <input
                type="file"
                id="file-input"
                multiple
                accept="image/jpeg,image/jpg,image/png"
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
              <label htmlFor="file-input" className="cursor-pointer">
                <div className="flex flex-col items-center gap-2">
                  <Upload className="h-12 w-12 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Drag & drop images here or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Supports JPG, JPEG, PNG
                  </p>
                </div>
              </label>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {images.map((img) => (
                  <div key={img.id} className="relative group">
                    <img
                      src={img.preview}
                      alt={img.file.name}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removeImage(img.id)}
                      className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3" />
                    </button>
                    <p className="text-xs truncate mt-1">{img.file.name}</p>
                  </div>
                ))}
              </div>
            )}

            {isConverting && (
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Converting... {Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex gap-2 justify-end">
              {images.length > 0 && (
                <Button
                  variant="outline"
                  onClick={() => setImages([])}
                  disabled={isConverting}
                >
                  Clear All
                </Button>
              )}
              <Button
                onClick={handleConvert}
                disabled={images.length === 0 || isConverting}
                className="gap-2"
              >
                {isConverting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                Convert to PDF
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
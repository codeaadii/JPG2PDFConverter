'use client'

import { Check, Zap, Shield, Clock, HardDrive, FileImage } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Convert multiple images to PDF in seconds with our optimized engine.',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your files are processed locally and never stored on our servers.',
  },
  {
    icon: Clock,
    title: 'Instant Download',
    description: 'Get your PDF immediately after conversion. No waiting, no delays.',
  },
  {
    icon: HardDrive,
    title: 'High Quality',
    description: 'Maintain original image quality with our lossless conversion.',
  },
  {
    icon: FileImage,
    title: 'Batch Convert',
    description: 'Convert multiple images at once. Process up to 50 images per conversion.',
  },
  {
    icon: Check,
    title: 'Easy to Use',
    description: 'Simple drag and drop interface. No registration required.',
  },
]

export function Features() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose JPGtoPDF?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Fast, secure, and free online converter that transforms your images to PDF in seconds.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-muted">
              <CardHeader>
                <feature.icon className="h-10 w-10 text-primary mb-2" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
import { Navbar } from "@/components/navbar"
import { JpgToPdfConverter } from "@/components/jpg-to-pdf-converter"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"
import { BackgroundParticles } from "@/components/three-background"

export default function Home() {
  return (
    <>
      <BackgroundParticles />
      <div className="relative flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 pt-24 pb-8">
          <section id="convert" className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Convert JPG to PDF Online
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Transform your images into professional PDF documents instantly.
                Free, fast, and no registration required.
              </p>
            </div>
            <JpgToPdfConverter />
          </section>
          <Features />
        </main>
        <Footer />
      </div>
    </>
  )
}
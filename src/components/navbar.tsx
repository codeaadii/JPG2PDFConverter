'use client'

import { FileImage } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileImage className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl">JPGtoPDF</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#convert" className="text-sm hover:text-primary transition-colors">
            Convert
          </a>
          <a href="#features" className="text-sm hover:text-primary transition-colors">
            Features
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="sm">
              GitHub
            </Button>
          </a>
        </div>
      </div>
    </header>
  )
}
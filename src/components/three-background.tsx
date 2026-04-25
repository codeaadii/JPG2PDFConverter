'use client'

import dynamic from 'next/dynamic'

export const BackgroundParticles = dynamic(
  () => import('./three-canvas').then((mod) => mod.ThreeCanvas),
  { 
    ssr: false,
    loading: () => <div className="fixed inset-0 -z-10 bg-background" />
  }
)
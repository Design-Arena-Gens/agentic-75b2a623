import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Entraînement en Binôme - 2* APNEA DIVER FASSAS/CMAS',
  description: 'Cours théorique pédagogique pour stagiaires 2* APNEA DIVER',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}

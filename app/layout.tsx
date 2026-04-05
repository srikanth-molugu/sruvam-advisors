import './globals.css'
import type { Metadata } from 'next'
import WhatsAppButton from './components/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Sruvam Advisors | Company Registration, GST, ROC Compliance',
  description:
    'Sruvam Advisors offers expert CS & CA services in India — company registration, GST filing, ROC compliance, taxation, and audit support.',
   icons: {
    icon: '/favicon.ico', // path to your favicon file in public folder
  },
  }

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        {children}

        {/* Floating WhatsApp Button */}
        <WhatsAppButton />
      </body>
    </html>
  )
}
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'OptiRig AI - PC Troubleshooting & Modding',
  description:
    'Chatbot specialist untuk optimasi PC, hardware modding, dan troubleshooting dengan AI Gemini',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

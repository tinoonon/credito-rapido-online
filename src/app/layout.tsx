import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CréditoRápido | Empréstimo Pessoal Online',
  description: 'Dinheiro na sua conta em até 30 minutos. Empréstimo pessoal rápido, sem burocracia e 100% online.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}

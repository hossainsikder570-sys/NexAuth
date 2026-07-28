import './globals.css';

export const metadata = {
  title: 'NexAuth',
  description: 'Discord Verification Platform'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="scrollbar-thin">
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'radial-gradient(ellipse at 30% 20%, rgba(0, 200, 83, 0.03) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(0, 200, 83, 0.02) 0%, transparent 50%)',
          pointerEvents: 'none',
          zIndex: 0
        }} />
        <main style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </main>
      </body>
    </html>
  );
}

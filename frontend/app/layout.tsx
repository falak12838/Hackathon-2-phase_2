import ClientProviderWrapper from './components/auth/ClientProviderWrapper';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ClientProviderWrapper>
          <div className="min-h-screen bg-gray-50">
            {children}
          </div>
        </ClientProviderWrapper>
      </body>
    </html>
  );
}
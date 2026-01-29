import { ReactNode } from 'react';

export default function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Don't include HeaderComponent here */}
      <main className="pt-0"> {/* Adjust padding as needed */}
        {children}
      </main>
    </div>
  );
}
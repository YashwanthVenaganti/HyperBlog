// src/app/layout.tsx
import ThemeRegistry from '@/components/ThemeRegistry';
import type { Metadata } from 'next';


export const metadata: Metadata = {
  title: 'HyperBlog – Multi-Blog Platform',
  description: 'Explore different blogs: Tech, Travel, Design and more',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/urbanist';
import './globals.css';
import './upgrade.css';

export const metadata: Metadata = {
  title: 'AECS — A world of possibility',
  description: 'Explore a world of education possibilities with Abroad Education Consultancy Services. An architectural journey from your first question to your next chapter.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#06162b' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

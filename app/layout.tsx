import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Student Time Manager',
    template: '%s | Student Time Manager',
  },
  description: 'A small Sunsama-style planner for students built with Next.js.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className='antialiased'>
        <div className='min-h-screen bg-[radial-gradient(circle_at_top,#e3f0ff_0%,#eef5ff_46%,#f8f9fc_100%)] text-slate-900'>
          <header className='border-b border-white/70 bg-white/80 backdrop-blur'>
            <div className='mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3'>
              <Link href='/' className='text-sm font-semibold tracking-wide text-slate-800'>
                Student Time Manager
              </Link>
              <nav className='flex items-center gap-2 text-sm'>
                <Link href='/student-planner' className='rounded-lg px-3 py-1.5 text-slate-700 hover:bg-slate-100'>
                  Student Planner
                </Link>
                <Link href='/clock' className='rounded-lg px-3 py-1.5 text-slate-700 hover:bg-slate-100'>
                  Clock
                </Link>
              </nav>
            </div>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}

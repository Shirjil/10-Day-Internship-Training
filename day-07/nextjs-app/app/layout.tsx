import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata = { title: 'Employee Dashboard' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav><Link href="/employees">Employees</Link> <Link href="/employees/create">Add employee</Link></nav>
        <main>{children}</main>
      </body>
    </html>
  );
}

'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [['/', 'Find a bus'], ['/bookings', 'My bookings'], ['/admin', 'Admin']];

export default function Nav() {
  const path = usePathname();
  return (
    <nav>
      {links.map(([href, label]) => (
        <Link key={href} href={href} className={path === href ? 'on' : ''}>{label}</Link>
      ))}
    </nav>
  );
}

import Link from 'next/link';
import Nav from './Nav';
import './globals.css';

export const metadata = {
  title: 'Bus Buddy | Hostel-to-City Bus Planner',
  description: 'Find bus timings from the hostel to the city, railway station and airport, and reserve seats.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="top">
          <div className="wrap bar">
            <Link href="/" className="brand">
              <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
                <rect x="5" y="7" width="38" height="29" rx="7" fill="#d9482b" stroke="#1d1b2e" strokeWidth="3" />
                <rect x="10" y="12" width="28" height="11" rx="2" fill="#fffaf0" stroke="#1d1b2e" strokeWidth="2" />
                <path d="M24 12v11" stroke="#1d1b2e" strokeWidth="2" />
                <rect x="9" y="28" width="7" height="3" rx="1.5" fill="#e8a317" />
                <rect x="32" y="28" width="7" height="3" rx="1.5" fill="#e8a317" />
                <circle cx="15" cy="38" r="5" fill="#1d1b2e" /><circle cx="33" cy="38" r="5" fill="#1d1b2e" />
              </svg>
              <span><b>Bus Buddy</b><small>Hostel-to-City Bus Planner</small></span>
            </Link>
            <Nav />
          </div>
          <div className="stripe" />
        </header>
        <main className="wrap">{children}</main>
        <footer className="wrap foot">Sample timetable for demonstration. Times are in Indian Standard Time.</footer>
      </body>
    </html>
  );
}

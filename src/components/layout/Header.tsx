import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

        <Link href="/" className="font-bold text-lg text-orange-700">
          Sai Murugan Trust
        </Link>

        <nav className="flex gap-6 text-sm font-medium">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/temple">Temple</Link>
          <Link href="/vedic-functions">Vedic Functions</Link>
          <Link href="/hall-booking">Hall Booking</Link>
          <Link href="/events">Events</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/donations">Donations</Link>
          <Link href="/contact">Contact</Link>
        </nav>

      </div>
    </header>
  );
}
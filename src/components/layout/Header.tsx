import Link from "next/link";
import NavLink from "@/components/layout/NavLink";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-3 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">

        <Link href="/" className="font-bold text-lg text-orange-700">
          Sai Murugan Trust
        </Link>

        <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium [&>a]:py-1">
          <NavLink href="/about" label="About" />
          <NavLink href="/temple" label="Temple" />
          <NavLink href="/vedic-functions" label="Vedic Functions" />
          <NavLink href="/hall-booking" label="Hall Booking" />
          <NavLink href="/events" label="Events" />
          <NavLink href="/donations" label="Donations" />
          <NavLink href="/contact" label="Contact" />
        </nav>

      </div>
    </header>
  );
}
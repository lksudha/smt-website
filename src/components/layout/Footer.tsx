import TextLink from "@/components/mdx/TextLink"
import { CALL_LABEL, MOBILES, PHONE_TEL } from "@/lib/contact"

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-600">

        <p className="font-medium">Sai Murugan Trust</p>

        <p className="mt-2">
          19, Vathiyar Thottam, Main Rd, Rangarajapuram, Kodambakkam, Chennai,
          Tamil Nadu 600024
        </p>

        <ul className="mt-2 flex flex-wrap gap-x-5 [&_a]:inline-block [&_a]:py-2">
          <li><TextLink href={PHONE_TEL}>{CALL_LABEL}</TextLink></li>
          {MOBILES.map(({ label, href }) => (
            <li key={href}><TextLink href={href}>{label}</TextLink></li>
          ))}
          <li><TextLink href="/contact">Contact</TextLink></li>
          <li><TextLink href="/hall-booking">Hall Booking</TextLink></li>
        </ul>

        <p className="mt-4 text-xs">
          © {new Date().getFullYear()} Sai Murugan Trust
        </p>

      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <footer className="border-t mt-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-600">

        <p className="font-medium">Sai Murugan Trust</p>

        <p className="mt-2">
          Temple • Trust • Service
        </p>

        <p className="mt-4 text-xs">
          © {new Date().getFullYear()} Sai Murugan Trust
        </p>

      </div>
    </footer>
  );
}
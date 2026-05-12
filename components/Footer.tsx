export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Q Lin&apos;s Project. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Powered by Cosmic CMS
          </p>
        </div>
      </div>
    </footer>
  )
}
import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-40 backdrop-blur-sm bg-white/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
            <span className="text-2xl">📝</span>
            <span>Q Lin&apos;s Project</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/posts" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Posts
            </Link>
            <Link href="/authors" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Authors
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
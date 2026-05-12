import { getPosts, getAuthors } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import Link from 'next/link'

export default async function HomePage() {
  const [posts, authors] = await Promise.all([getPosts(), getAuthors()])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <section className="text-center py-16 mb-12">
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
          Q Lin&apos;s Project
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Stories, ideas, and insights from our talented authors.
        </p>
      </section>

      {/* Latest Posts */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Latest Posts</h2>
          <Link href="/posts" className="text-blue-600 hover:text-blue-700 font-medium">
            View all →
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="text-gray-500">No posts available yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(0, 6).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>

      {/* Authors */}
      {authors.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Our Authors</h2>
            <Link href="/authors" className="text-blue-600 hover:text-blue-700 font-medium">
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {authors.slice(0, 4).map((author) => (
              <Link
                key={author.id}
                href={`/authors/${author.slug}`}
                className="group flex flex-col items-center text-center p-6 rounded-2xl border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all"
              >
                {author.metadata?.avatar?.imgix_url ? (
                  <img
                    src={`${author.metadata.avatar.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                    alt={author.title}
                    width={100}
                    height={100}
                    className="w-24 h-24 rounded-full object-cover mb-4"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 mb-4 flex items-center justify-center text-white text-2xl font-bold">
                    {author.title.charAt(0)}
                  </div>
                )}
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {author.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
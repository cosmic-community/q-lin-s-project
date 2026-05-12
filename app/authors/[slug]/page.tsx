// app/authors/[slug]/page.tsx
import { getAuthor, getPostsByAuthor } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import PostCard from '@/components/PostCard'

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const author = await getAuthor(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/authors" className="text-blue-600 hover:text-blue-700 font-medium mb-8 inline-block">
        ← Back to authors
      </Link>

      <header className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-12 pb-12 border-b border-gray-200">
        {author.metadata?.avatar?.imgix_url ? (
          <img
            src={`${author.metadata.avatar.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
            alt={author.title}
            width={160}
            height={160}
            className="w-40 h-40 rounded-full object-cover"
          />
        ) : (
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-5xl font-bold">
            {author.title.charAt(0)}
          </div>
        )}
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            {author.title}
          </h1>
          {author.metadata?.bio && (
            <p className="text-lg text-gray-600 leading-relaxed">
              {author.metadata.bio}
            </p>
          )}
        </div>
      </header>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Posts by {author.title}
        </h2>

        {posts.length === 0 ? (
          <p className="text-gray-500">No posts by this author yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
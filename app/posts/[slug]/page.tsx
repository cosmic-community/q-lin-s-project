// app/posts/[slug]/page.tsx
import { getPost } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const author = post.metadata?.author
  const featuredImage = post.metadata?.featured_image
  const content = post.metadata?.content || post.content || ''

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/posts" className="text-blue-600 hover:text-blue-700 font-medium mb-8 inline-block">
        ← Back to posts
      </Link>

      <header className="mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
          {post.title}
        </h1>

        {author && (
          <Link
            href={`/authors/${author.slug}`}
            className="flex items-center gap-3 group"
          >
            {author.metadata?.avatar?.imgix_url ? (
              <img
                src={`${author.metadata.avatar.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                alt={author.title}
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                {author.title.charAt(0)}
              </div>
            )}
            <div>
              <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {author.title}
              </p>
              <p className="text-sm text-gray-500">
                {new Date(post.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </Link>
        )}
      </header>

      {featuredImage?.imgix_url && (
        <div className="mb-10 rounded-2xl overflow-hidden">
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={post.title}
            width={800}
            height={450}
            className="w-full h-auto"
          />
        </div>
      )}

      <div
        className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-blue-600"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </article>
  )
}
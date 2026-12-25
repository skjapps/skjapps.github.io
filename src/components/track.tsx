export interface MusicPost {
  id: string;
  title: string;
  date: string;
  description?: string;
  audioFile: string;
  coverImage?: string;
  tab?: string;
}

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// One track: optional real cover art, title, date, notes, native audio controls.
// No cover art means no placeholder square.
export function Track({ post, linkTitle = true }: { post: MusicPost; linkTitle?: boolean }) {
  return (
    <article className="flex gap-4 py-5">
      {post.coverImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.coverImage}
          alt={`Cover art for ${post.title}`}
          className="h-20 w-20 shrink-0 rounded-[8px] object-cover"
        />
      )}
      <div className="min-w-0 flex-1">
        <h2 className="m-0 text-lg font-bold leading-snug">
          {linkTitle ? (
            <a href={`/music/${post.id}/`} className="text-[#0f0f0f] no-underline hover:underline">
              {post.title}
            </a>
          ) : (
            post.title
          )}
        </h2>
        <p className="m-0 text-sm text-[#6b6b6b]">{formatDate(post.date)}</p>
        {post.description && <p className="mt-2 mb-0">{post.description}</p>}
        <audio src={post.audioFile} controls preload="none" aria-label={`Play ${post.title}`} className="mt-3 block w-full max-w-[560px]" />
      </div>
    </article>
  );
}

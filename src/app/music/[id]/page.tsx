import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SubpageShell } from '@/components/subpage-shell';
import { Track, type MusicPost } from '@/components/track';
import { CopyLinkButton } from './copy-link';

async function getMusicPost(id: string): Promise<MusicPost | null> {
  try {
    const posts: MusicPost[] = (await import('@/../public/music/posts.json')).default;
    return posts.find((post) => post.id === id) || null;
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const posts: MusicPost[] = (await import('@/../public/music/posts.json')).default;
    return posts.map(post => ({ id: post.id }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const post = await getMusicPost(id);
  if (!post) {
    return {
      title: 'Track Not Found | Music',
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://skjapps.github.io';
  const trackUrl = `${siteUrl}/music/${post.id}`;

  return {
    title: `${post.title} | Music`,
    description: post.description || `Listen to ${post.title}`,
    openGraph: {
      title: post.title,
      description: post.description || `Listen to ${post.title}`,
      url: trackUrl,
      siteName: 'SKJ Apps',
      type: 'music.song',
      images: post.coverImage ? [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        }
      ] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description || `Listen to ${post.title}`,
      images: post.coverImage ? [post.coverImage] : [],
    },
  };
}

export default async function MusicTrackPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getMusicPost(id);
  if (!post) return notFound();
  return (
    <SubpageShell title="Music">
      <section className="w-full max-w-[720px]">
        <p className="m-0 text-sm">
          <a href="/music/" className="text-[#0000ee] underline">All tracks</a>
          {post.tab && <span className="text-[#6b6b6b]"> / {post.tab}</span>}
        </p>
        <Track post={post} linkTitle={false} />
        <CopyLinkButton />
      </section>
    </SubpageShell>
  );
}

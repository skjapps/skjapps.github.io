'use client';

import { useState, useEffect } from 'react';
import { SubpageShell } from '@/components/subpage-shell';
import { Track, type MusicPost } from '@/components/track';

export default function MusicPage() {
  const [posts, setPosts] = useState<MusicPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string | null>(null);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const res = await fetch('/music/posts.json');
        const data: MusicPost[] = await res.json();
        // newest first
        data.sort((a, b) => b.date.localeCompare(a.date));
        setPosts(data);
      } catch (error) {
        console.error('Error loading music posts:', error);
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  // Group posts by tab, keeping the order tabs first appear in posts.json
  const tabMap: Record<string, MusicPost[]> = {};
  posts.forEach((post) => {
    const tab = post.tab || 'Other';
    if (!tabMap[tab]) tabMap[tab] = [];
    tabMap[tab].push(post);
  });
  const tabNames = Object.keys(tabMap).sort((a, b) => {
    const order = ['Demos', 'WIP'];
    const ia = order.indexOf(a), ib = order.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  const current = activeTab && tabMap[activeTab] ? activeTab : tabNames[0];

  return (
    <SubpageShell
      title="Music"
      lede={<>Some tracks I&apos;ve been working on. Click play to listen!</>}
    >
      <section className="w-full max-w-[720px]">
        {loading && <p className="text-center text-[#6b6b6b]">Loading…</p>}

        {!loading && posts.length === 0 && (
          <p className="text-center text-[#6b6b6b]">Nothing here yet. Check back soon.</p>
        )}

        {tabNames.length > 1 && (
          <div role="tablist" aria-label="Track categories" className="flex gap-6 border-b border-[#dddddd]">
            {tabNames.map((tab, i) => {
              const selected = tab === current;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  id={`tab-${tab}`}
                  aria-selected={selected}
                  aria-controls="track-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveTab(tab)}
                  onKeyDown={(e) => {
                    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                    e.preventDefault();
                    const next = tabNames[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabNames.length) % tabNames.length];
                    setActiveTab(next);
                    document.getElementById(`tab-${next}`)?.focus();
                  }}
                  className={`-mb-px cursor-pointer border-0 border-b-2 bg-transparent px-1 pt-2 pb-2 text-base focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0f0f0f] focus-visible:shadow-[0_0_0_7px_#45c8d4] ${
                    selected ? 'border-[#0f0f0f] font-bold text-[#0f0f0f]' : 'border-transparent text-[#6b6b6b] hover:text-[#0f0f0f]'
                  }`}
                >
                  {tab} <span className="font-normal text-[#6b6b6b]">({tabMap[tab].length}<span className="sr-only"> tracks</span>)</span>
                </button>
              );
            })}
          </div>
        )}

        {current && (
          <div role="tabpanel" id="track-panel" aria-labelledby={`tab-${current}`} className="divide-y divide-[#dddddd]">
            {tabMap[current].map((post) => (
              <Track key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </SubpageShell>
  );
}

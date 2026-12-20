import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '@/lib/blogData';
import { relatedPosts } from '@/lib/blogRelated';
import MortenShort from '@/components/MortenShort';
import MikiShort from '@/components/MikiShort';

export default function BlogPost() {
    const { slug } = useParams<{ slug: string }>();
    const post = blogPosts.find(p => p.slug === slug);

    useEffect(() => {
        if (!post) return;

        // Decode HTML entities in title for use in meta
        const tempEl = document.createElement('textarea');
        tempEl.innerHTML = post.title.replace(/<[^>]*>/g, '');
        const cleanTitle = tempEl.value;

        // Title and description are the prerendered PAGE_META values (blogData metaTitle/metaDescription,
        // kept identical by prerender.mjs). Overwriting them after load used to give Google a second,
        // different title and a body-text snippet as description.
        const meta = post as { metaTitle?: string; metaDescription?: string };
        document.title = meta.metaTitle || cleanTitle;
        if (meta.metaDescription) document.querySelector('meta[name="description"]')?.setAttribute('content', meta.metaDescription);

        // Set canonical to this post's URL (overrides homepage canonical in index.html)
        let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.setAttribute('rel', 'canonical');
            document.head.appendChild(canonical);
        }
        canonical.setAttribute('href', `https://bactivate.eu/blog/${slug}`);

        // No client Article schema: the prerendered BlogPosting (authors, citations) is the one.

        return () => {
            // Restore homepage canonical on unmount
            document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://bactivate.eu/');
        };
    }, [post, slug]);

    if (!post) {
        return (
            <main>
                <section className="py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-3xl font-bold mb-4">Post not found</h1>
                        <Link to="/blog" className="text-primary hover:underline">← Back to blog</Link>
                    </div>
                </section>
            </main>
        );
    }

    const updated = (post as { updated?: string }).updated;
    const related = (relatedPosts[post.slug] || []).flatMap(s => {
        const p = blogPosts.find(x => x.slug === s);
        return p ? [p] : [];
    });

    return (
        <main>
            <section className="py-16">
                <div className="container mx-auto px-4 max-w-3xl">
                    <Link to="/blog" className="text-primary hover:underline text-sm mb-8 block">← Back to blog</Link>
                    <h1 className="text-3xl font-bold mb-2" dangerouslySetInnerHTML={{ __html: post.title }} />
                    <div className="text-gray-500 text-sm mb-8">{`Published ${post.date}${updated ? `, updated ${updated}` : ''}`}</div>
                    <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
                    {/* Next step: content to method to candidate check to shop, so readers (and link equity) move on from every post */}
                    <p className="next-step" style={{ marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid #e5e7eb', lineHeight: 1.7 }}>
                        {post.slug === 'positive-activation-culture-what-happens-next' ? (
                            <>Ready for the next cycle? <Link to="/shop" className="text-primary hover:underline">Order bActivate</Link> online, or find <Link to="/our-distributors" className="text-primary hover:underline">a distributor in your country</Link>.</>
                        ) : (
                            <>Suspect a dormant infection? See how an <Link to="/activation-culture" className="text-primary hover:underline">activation culture</Link> works, check whether <Link to="/is-my-mare-a-candidate" className="text-primary hover:underline">your mare is a candidate</Link>, and when your vet is ready, <Link to="/shop" className="text-primary hover:underline">order bActivate</Link>.</>
                        )}
                    </p>
                    <div className="not-prose" style={{ marginTop: '2rem' }}><MortenShort path={`/blog/${post.slug}`} /><MikiShort path={`/blog/${post.slug}`} /></div>
                    {related.length > 0 && (
                        <section aria-label="Related reading" style={{ marginTop: '3rem', borderTop: '1px solid #e5e7eb', paddingTop: '1.5rem' }}>
                            <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: '#901820', marginBottom: '0.75rem' }}>Related reading</p>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                {related.map(r => (
                                    <li key={r.slug} style={{ marginBottom: '0.5rem' }}>
                                        <Link to={`/blog/${r.slug}`} className="text-primary hover:underline" dangerouslySetInnerHTML={{ __html: r.title }} />
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>
            </section>
        </main>
    );
}

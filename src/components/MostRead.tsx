import { Link } from 'react-router-dom';

// The four blog posts with the most Google impressions (GSC, Sep to Dec 2026).
// Linked from the homepage so they sit one click from it and get its link equity.
// Titles and summaries are copied from blogData (title + metaDescription); the data
// file is not imported here so the homepage bundle stays small.
const POSTS = [
    {
        slug: 'fluid-in-mares-uterus-after-breeding',
        title: "Fluid in the Mare's Uterus After Breeding: What It Means",
        summary: 'Why some mares hold fluid after covering, when it is normal, when it is a problem, and what the vet does about it.',
    },
    {
        slug: 'streptococcus-zooepidemicus-in-horses',
        title: 'Streptococcus zooepidemicus in Horses: Symptoms & Treatment',
        summary: 'Symptoms, how it differs from strangles, treatment, and the dormant form swabs miss.',
    },
    {
        slug: 'uterine-swab-vs-lavage-vs-biopsy-mare',
        title: 'Uterine Swab, Lavage or Biopsy in Mares: What Each Finds',
        summary: 'What a uterine swab collects and how often it misses infection, compared with low-volume lavage and biopsy.',
    },
    {
        slug: 'older-mare-not-getting-in-foal',
        title: 'When Is a Mare Too Old to Breed? Age, Fertility and Checks',
        summary: 'Age alone rarely stops a mare getting in foal. What age does to the uterus, and the check an older mare deserves.',
    },
];

export default function MostRead() {
    return (
        <section aria-labelledby="most-read-heading" style={{ background: '#fff', padding: '3.5rem 1rem' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: '#901820', marginBottom: '0.5rem' }}>From the blog</p>
                <h2 id="most-read-heading" style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0 0 1.5rem', color: '#111' }}>Most read</h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1rem' }}>
                    {POSTS.map(p => (
                        <li key={p.slug} style={{ background: '#f8f8f8', padding: '1.25rem 1.5rem', borderLeft: '3px solid #901820' }}>
                            <Link to={`/blog/${p.slug}`} style={{ fontWeight: 700, color: '#111', fontSize: '0.95rem', lineHeight: 1.4, display: 'block', marginBottom: '0.4rem' }} className="hover:underline">
                                {p.title}
                            </Link>
                            <p style={{ fontSize: '0.85rem', color: '#666', margin: 0, lineHeight: 1.5 }}>{p.summary}</p>
                        </li>
                    ))}
                </ul>
                <p style={{ marginTop: '1.25rem', fontSize: '0.9rem' }}>
                    <Link to="/blog" style={{ color: '#901820', fontWeight: 600 }} className="hover:underline">All articles</Link>
                </p>
            </div>
        </section>
    );
}

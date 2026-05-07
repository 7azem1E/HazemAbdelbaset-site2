import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import BlogNewsletter from '@/components/blog/BlogNewsletter';
import { createClient } from '@/utils/supabase/server';
import styles from '@/app/PublicPages.module.css';

export const metadata = {
    title: 'Thinking | Hazem Abdelbaset',
    description: 'A thinking library on visual systems, brand clarity, consistency, and strategic design.',
};

const STATIC_ARTICLES = [
    {
        title: 'Prompt Injection Attacks',
        slug: 'prompt-injection',
        excerpt: 'A technical article kept from the previous site archive.',
        publish_date: '2026-04-17',
        category: 'Archive',
    },
];

export default async function BlogPage() {
    const supabase = await createClient();
    const { data: blogs, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('published', true)
        .order('publish_date', { ascending: false });

    if (error) {
        console.warn('Error fetching public blogs:', {
            message: error.message,
            code: error.code,
            details: error.details,
            hint: error.hint,
        });
    }

    const allPosts = [...(blogs || []), ...STATIC_ARTICLES]
        .sort((a, b) => new Date(b.publish_date || 0).getTime() - new Date(a.publish_date || 0).getTime());

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <section className={styles.hero}>
                    <div>
                        <span className={styles.eyebrow}>Thinking library</span>
                        <h1 className={`${styles.display} ${styles.displayCompact}`}>Ideas on clarity, systems, and brand presence.</h1>
                    </div>
                    <aside className={styles.heroAside}>
                        <p className={styles.arabicStatement}>الوضوح قبل الشكل.</p>
                        <p className={styles.lead}>
                            Notes for brands that want their visuals to carry strategy, not just decoration.
                        </p>
                    </aside>
                </section>

                <section className={styles.section}>
                    {allPosts.length > 0 ? (
                        <div className={styles.articleGrid}>
                            {allPosts.map((post: any) => (
                                <Link href={`/blog/${post.slug}`} className={styles.articleCard} key={post.slug}>
                                    <div className={styles.articleMeta}>
                                        <span>{post.category || 'Thinking'}</span>
                                        <span>{post.publish_date ? new Date(post.publish_date).toLocaleDateString() : 'Article'}</span>
                                    </div>
                                    <h2 className={styles.articleTitle}>{post.title}</h2>
                                    <p className={styles.cardText}>{post.excerpt}</p>
                                    <span className={styles.cardLink}>Read article</span>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className={styles.emptyState}>No articles published yet.</div>
                    )}
                </section>

                <BlogNewsletter />
            </main>
            <FooterSection />
        </>
    );
}

'use client';

import { useMemo } from 'react';
import DOMPurify from 'isomorphic-dompurify';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import BlogNewsletter from '@/components/blog/BlogNewsletter';
import {
    normalizeBlogContent,
    addHeadingIds,
    getReadTime,
} from '@/lib/blog-content';
import styles from './BlogPost.module.css';
import contentStyles from './BlogContent.module.css';

interface BlogData {
    title: string;
    slug: string;
    excerpt: string;
    image?: string | null;
    content: string[];
    content_html?: string | null;
    content_json?: any;
    content_text?: string | null;
    publish_date: string;
    category?: string | null;
    tags?: string[] | null;
}

export default function BlogClient({ post, related }: { post: BlogData, related: BlogData[] }) {
    const normalized = useMemo(() => normalizeBlogContent(post), [post]);
    const sanitizedHtml = useMemo(() => {
        if (!normalized.html) return '';
        return DOMPurify.sanitize(addHeadingIds(normalized.html), {
            ADD_TAGS: ['img'],
            ADD_ATTR: ['target', 'rel', 'loading', 'id', 'alt', 'src'],
        });
    }, [normalized.html]);

    const displayDate = post.publish_date
        ? new Date(post.publish_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        : 'Published article';

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <article>
                    <header className={styles.hero}>
                        <a href="/blog" className={styles.backLink}>Back to blog</a>
                        <div className={styles.meta}>
                            <span>{post.category || 'Thinking'}</span>
                            <span>{displayDate}</span>
                            <span>{getReadTime(post)} min read</span>
                        </div>
                        <h1>{post.title}</h1>
                        {post.excerpt && <p>{post.excerpt}</p>}
                    </header>

                    <div className={styles.articleShell}>
                        <aside className={styles.articleAside}>
                            <span>Article</span>
                            <p>Clarity before aesthetics. Strategy before styling.</p>
                        </aside>

                        <div className={styles.articleBody}>
                            {sanitizedHtml ? (
                                <div
                                    className={contentStyles.richContent}
                                    dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
                                />
                            ) : (
                                post.content?.map((paragraph, i) => (
                                    <p key={i} className={contentStyles.legacyParagraph}>{paragraph}</p>
                                ))
                            )}
                        </div>
                    </div>
                </article>

                {related.length > 0 && (
                    <section className={styles.related}>
                        <span className={styles.relatedLabel}>More thinking</span>
                        <div className={styles.relatedGrid}>
                            {related.map((item) => (
                                <a key={item.slug} href={`/blog/${item.slug}`} className={styles.relatedCard}>
                                    <span>{item.category || 'Article'}</span>
                                    <h2>{item.title}</h2>
                                    <p>{item.excerpt}</p>
                                </a>
                            ))}
                        </div>
                    </section>
                )}

                <BlogNewsletter />
            </main>
            <FooterSection />
        </>
    );
}

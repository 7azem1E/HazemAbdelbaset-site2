import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import { CASE_STUDIES } from '@/lib/constants';
import { createClient } from '@/utils/supabase/server';
import styles from '@/app/PublicPages.module.css';

type CaseStudy = {
    title: string;
    slug: string;
    category?: string | null;
    description?: string | null;
    challenge?: string | null;
    solution?: string | null;
    results?: string[] | null;
    created_at?: string | null;
};

async function getCaseStudy(slug: string): Promise<CaseStudy | undefined> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from('case_studies')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();

    if (error) {
        console.warn('Error fetching case study detail:', {
            message: error.message,
            code: error.code,
            details: error.details,
            hint: error.hint,
        });
    }

    return data || CASE_STUDIES.items.find((study) => study.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const study = await getCaseStudy(decodeURIComponent(slug));

    if (!study) {
        return { title: 'Case Study Not Found | Hazem Abdelbaset' };
    }

    return {
        title: `${study.title} | Case Study by Hazem Abdelbaset`,
        description: study.description || 'A strategic case study by Hazem Abdelbaset.',
    };
}

export async function generateStaticParams() {
    return CASE_STUDIES.items.map((study) => ({ slug: study.slug }));
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const study = await getCaseStudy(decodeURIComponent(slug));

    if (!study) {
        return (
            <>
                <Navbar />
                <main className={styles.page}>
                    <section className={styles.detailHero}>
                        <span className={styles.eyebrow}>Case study not found</span>
                        <h1 className={styles.detailTitle}>No system found.</h1>
                        <Link href="/case-studies" className={styles.button}>Back to case studies</Link>
                    </section>
                </main>
                <FooterSection />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <section className={styles.detailHero}>
                    <span className={styles.eyebrow}>{study.category || 'Case Study'}</span>
                    <h1 className={styles.detailTitle}>{study.title}</h1>
                    <p className={styles.lead}>{study.description}</p>
                </section>

                <section className={styles.detailGrid}>
                    <aside className={styles.detailAside}>
                        <span className={styles.eyebrow}>Strategic notes</span>
                        <p dir="rtl">البراند القوي محتاج ظهور ثابت، واضح، ومتماسك.</p>
                        <p>{study.created_at ? new Date(study.created_at).getFullYear() : 'Published case study'}</p>
                    </aside>

                    <div className={styles.detailBody}>
                        <div className={styles.detailBlock}>
                            <h2>Context</h2>
                            <p>{study.description || 'This case study is ready for richer context from the CMS.'}</p>
                        </div>

                        <div className={styles.detailBlock}>
                            <h2>Problem</h2>
                            <p>{study.challenge || 'The brand needed a clearer, more consistent visual system to show its real value.'}</p>
                        </div>

                        <div className={styles.detailBlock}>
                            <h2>Approach</h2>
                            <p>{study.solution || 'We focused on direction first, then built repeatable visual rules for consistent execution.'}</p>
                        </div>

                        <div className={styles.detailBlock}>
                            <h2>Outcome</h2>
                            {study.results && study.results.length > 0 ? (
                                <ul>
                                    {study.results.map((result) => <li key={result}>{result}</li>)}
                                </ul>
                            ) : (
                                <p>The system is structured to document measurable outcomes as the case study grows.</p>
                            )}
                        </div>

                        <div className={styles.detailBlock}>
                            <h2>Lesson</h2>
                            <p dir="rtl">بوست حلو مش كفاية لو مفيش نظام.</p>
                        </div>
                    </div>
                </section>

                <section className={styles.ctaBand}>
                    <div>
                        <h2>Your brand needs a system, not scattered visuals.</h2>
                        <p>Start with understanding. Build for consistency. Refine until the presence feels valuable.</p>
                    </div>
                    <Link href="/contact" className={styles.buttonGhost}>Start Project</Link>
                </section>
            </main>
            <FooterSection />
        </>
    );
}

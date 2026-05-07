import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import CaseStudiesNewsletter from '@/components/case-studies/CaseStudiesNewsletter';
import { CASE_STUDIES } from '@/lib/constants';
import { createClient } from '@/utils/supabase/server';
import styles from '@/app/PublicPages.module.css';

export const metadata = {
    title: 'Case Studies | Hazem Abdelbaset',
    description: 'Strategic case studies on brand-led visual systems, clarity, consistency, and structured presence.',
};

export const revalidate = 0;

export default async function CaseStudiesPage() {
    const supabase = await createClient();
    const { data: caseStudies, error } = await supabase
        .from('case_studies')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

    if (error) {
        console.warn('Error fetching public case studies:', {
            message: error.message,
            code: error.code,
            details: error.details,
            hint: error.hint,
        });
    }

    const items = caseStudies && caseStudies.length > 0 ? caseStudies : CASE_STUDIES.items;

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <section className={styles.hero}>
                    <div>
                        <span className={styles.eyebrow}>Strategic proof</span>
                        <h1 className={`${styles.display} ${styles.displayCompact}`}>Case studies that show the thinking.</h1>
                    </div>
                    <aside className={styles.heroAside}>
                        <p className={styles.arabicStatement}>التصميم يبدأ من الفهم، مش من الشكل.</p>
                        <p className={styles.lead}>
                            A case study should explain the system: what needed clarity, what direction was chosen,
                            and how consistency was built into the brand’s presence.
                        </p>
                    </aside>
                </section>

                <section className={styles.section}>
                    {items.length > 0 ? (
                        <div className={styles.projectGrid}>
                            {items.map((study: any, index: number) => (
                                <Link href={`/case-studies/${study.slug}`} className={styles.projectCard} key={study.slug}>
                                    <div className={styles.projectMeta}>
                                        <span>{study.category || 'Case Study'}</span>
                                        <span>{study.created_at ? new Date(study.created_at).getFullYear() : 'Deep dive'}</span>
                                    </div>
                                    <p className={styles.projectQuote}>
                                        {index % 2 === 0 ? 'البراند القوي محتاج نظام.' : 'الوضوح قبل الشكل.'}
                                    </p>
                                    <h2 className={styles.projectTitle}>{study.title}</h2>
                                    <p className={styles.cardText}>{study.description}</p>
                                    <span className={styles.cardLink}>Read full case</span>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className={styles.emptyState}>No case studies yet. Published CMS case studies will appear here.</div>
                    )}
                </section>

                <CaseStudiesNewsletter />
            </main>
            <FooterSection />
        </>
    );
}

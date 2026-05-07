import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import { createClient } from '@/utils/supabase/server';
import { PROJECTS } from '@/lib/constants';
import styles from '@/app/PublicPages.module.css';

type Project = {
    title: string;
    slug: string;
    category?: string | null;
    description?: string | null;
    long_description?: string | null;
    tools?: string[] | null;
    results?: string[] | null;
    created_at?: string | null;
};

function fallbackProject(slug: string): Project | undefined {
    const project = PROJECTS.items.find((item) => item.slug === slug);
    if (!project) return undefined;
    return {
        title: project.title,
        slug: project.slug,
        category: project.category,
        description: project.description,
        long_description: project.longDescription,
        tools: project.tools,
        results: project.results,
    };
}

async function getProject(slug: string) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from('projects')
        .select('title,slug,category,description,long_description,tools,results,created_at')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();

    if (error) {
        console.warn('Error fetching project detail:', {
            message: error.message,
            code: error.code,
            details: error.details,
            hint: error.hint,
        });
    }

    return data || fallbackProject(slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = await getProject(decodeURIComponent(slug));

    if (!project) {
        return { title: 'Project Not Found | Hazem Abdelbaset' };
    }

    return {
        title: `${project.title} | Work by Hazem Abdelbaset`,
        description: project.description || 'A brand-led visual system project by Hazem Abdelbaset.',
    };
}

export async function generateStaticParams() {
    return PROJECTS.items.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = await getProject(decodeURIComponent(slug));

    if (!project) {
        return (
            <>
                <Navbar />
                <main className={styles.page}>
                    <section className={styles.detailHero}>
                        <span className={styles.eyebrow}>Project not found</span>
                        <h1 className={styles.detailTitle}>No visual system here yet.</h1>
                        <Link href="/portfolio" className={styles.button}>Back to work</Link>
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
                    <span className={styles.eyebrow}>{project.category || 'Visual System'}</span>
                    <h1 className={styles.detailTitle}>{project.title}</h1>
                    <p className={styles.lead}>{project.description}</p>
                </section>

                <section className={styles.detailGrid}>
                    <aside className={styles.detailAside}>
                        <span className={styles.eyebrow}>Project logic</span>
                        <p>Strategy before styling. The page supports deeper CMS case content as the project record grows.</p>
                        <p>{project.created_at ? new Date(project.created_at).getFullYear() : 'Selected work'}</p>
                    </aside>

                    <div className={styles.detailBody}>
                        <div className={styles.detailBlock}>
                            <h2>Context</h2>
                            <p>{project.long_description || project.description || 'This project is ready for a richer strategic breakdown.'}</p>
                        </div>

                        <div className={styles.detailBlock}>
                            <h2>System Notes</h2>
                            <p dir="rtl">التصميم يبدأ من الفهم، مش من الشكل.</p>
                            <p>
                                The visual direction is treated as a system: hierarchy, repeatable formats, consistent presence,
                                and enough flexibility to keep future brand communication coherent.
                            </p>
                        </div>

                        {project.tools && project.tools.length > 0 && (
                            <div className={styles.detailBlock}>
                                <h2>Scope</h2>
                                <ul>
                                    {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
                                </ul>
                            </div>
                        )}

                        {project.results && project.results.length > 0 && (
                            <div className={styles.detailBlock}>
                                <h2>Outcome</h2>
                                <ul>
                                    {project.results.map((result) => <li key={result}>{result}</li>)}
                                </ul>
                            </div>
                        )}
                    </div>
                </section>

                <section className={styles.ctaBand}>
                    <div>
                        <h2>Build a system, not another random post.</h2>
                        <p>Let’s turn brand value into a clear and consistent visual presence.</p>
                    </div>
                    <Link href="/contact" className={styles.buttonGhost}>Start Project</Link>
                </section>
            </main>
            <FooterSection />
        </>
    );
}

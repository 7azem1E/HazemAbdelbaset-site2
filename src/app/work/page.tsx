import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import { createClient } from '@/utils/supabase/server';
import { PROJECTS } from '@/lib/constants';
import styles from '@/app/PublicPages.module.css';

export const metadata = {
    title: 'Work | Hazem Abdelbaset',
    description: 'A curated archive of brand-led visual systems, campaigns, and strategic design work by Hazem Abdelbaset.',
};

export const revalidate = 0;

type Project = {
    id?: string;
    title: string;
    slug: string;
    category?: string | null;
    description?: string | null;
    long_description?: string | null;
    results?: string[] | null;
    created_at?: string | null;
};

function fallbackProjects(): Project[] {
    return PROJECTS.items.map((project) => ({
        title: project.title,
        slug: project.slug,
        category: project.category,
        description: project.description,
        long_description: project.longDescription,
        results: project.results,
    }));
}

export default async function WorkPage() {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from('projects')
        .select('id,title,slug,category,description,long_description,results,created_at')
        .eq('published', true)
        .order('created_at', { ascending: false });

    if (error) {
        console.warn('Error fetching public projects:', {
            message: error.message,
            code: error.code,
            details: error.details,
            hint: error.hint,
        });
    }

    const projects = data && data.length > 0 ? data : fallbackProjects();

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <section className={`${styles.hero} ${styles.archiveHero}`}>
                    <div>
                        <span className={styles.eyebrow}>Curated work archive</span>
                        <h1 className={`${styles.display} ${styles.displayCompact}`}>Work shaped by clarity.</h1>
                    </div>
                    <aside className={styles.heroAside}>
                        <p className={styles.arabicStatement}>البراند القوي محتاج ظهور واضح ومتماسك.</p>
                        <p className={styles.lead}>
                            A calm archive of brand-led systems, campaign visuals, and design direction. Each project is organized around context, structure, and the thinking behind the visual output.
                        </p>
                    </aside>
                </section>

                <section className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.eyebrow}>Selected projects</span>
                        <p className={styles.sectionText}>
                            Not a gallery of random visuals. A curated record of how brands become clearer, more consistent, and easier to recognize.
                        </p>
                    </div>

                    {projects.length > 0 ? (
                        <div className={styles.projectGrid}>
                            {projects.map((project, index) => (
                                <Link key={project.slug} href={`/portfolio/${project.slug}`} className={styles.projectCard}>
                                    <div className={styles.projectMeta}>
                                        <span>{project.category || 'Visual System'}</span>
                                        <span>{project.created_at ? new Date(project.created_at).getFullYear() : 'Archive'}</span>
                                    </div>
                                    <p className={styles.projectQuote}>
                                        {index % 3 === 0 && 'مش بوستات. نظام.'}
                                        {index % 3 === 1 && 'الوضوح قبل الشكل.'}
                                        {index % 3 === 2 && 'الاتساق يبني الثقة.'}
                                    </p>
                                    <h2 className={styles.projectTitle}>{project.title}</h2>
                                    <p className={styles.cardText}>{project.description || project.long_description}</p>
                                    <span className={styles.cardLink}>View project</span>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className={styles.emptyState}>No projects yet. Published CMS projects will appear here.</div>
                    )}
                </section>

                <section className={styles.ctaBand}>
                    <div>
                        <h2>Need your brand to show up with structure?</h2>
                        <p>Start with clarity, then build the system that keeps every visual touchpoint consistent.</p>
                    </div>
                    <Link href="/book" className={styles.buttonGhost}>Start Project</Link>
                </section>
            </main>
            <FooterSection />
        </>
    );
}

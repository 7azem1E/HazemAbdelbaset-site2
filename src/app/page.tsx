import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import { createClient } from '@/utils/supabase/server';
import { PROJECTS } from '@/lib/constants';
import styles from './PublicPages.module.css';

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

type Blog = {
  title: string;
  slug: string;
  excerpt?: string | null;
  category?: string | null;
  publish_date?: string | null;
};

const services = [
  {
    title: 'Visual Systems',
    text: 'Reusable rules for layout, typography, color, rhythm, and content presence, so every appearance feels connected.',
  },
  {
    title: 'Social Presence',
    text: 'Post systems, campaign templates, and editorial formats that make the brand recognizable without repeating itself.',
  },
  {
    title: 'Identity Direction',
    text: 'Brand-led art direction that turns strategy into a visual language teams can actually use.',
  },
  {
    title: 'Campaign Visuals',
    text: 'Launch and campaign assets built around hierarchy, message clarity, and consistent recall.',
  },
  {
    title: 'Case Study Systems',
    text: 'Proof-driven visual storytelling that explains the thinking, not just the final image.',
  },
  {
    title: 'Brand Refinement',
    text: 'Tightening existing brands that look less valuable than the business behind them.',
  },
];

const process = ['Understand', 'Direction', 'System', 'Execution', 'Refinement'];

function normalizeProjects(projects: Project[] | null): Project[] {
  if (projects && projects.length > 0) return projects;
  return PROJECTS.items.slice(0, 4).map((project) => ({
    title: project.title,
    slug: project.slug,
    category: project.category,
    description: project.description,
    long_description: project.longDescription,
    results: project.results,
  }));
}

export default async function Home() {
  const supabase = await createClient();

  const [{ data: dbProjects }, { data: blogs }] = await Promise.all([
    supabase
      .from('projects')
      .select('id,title,slug,category,description,long_description,results,created_at')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .limit(4),
    supabase
      .from('blogs')
      .select('title,slug,excerpt,category,publish_date')
      .eq('published', true)
      .order('publish_date', { ascending: false })
      .limit(3),
  ]);

  const projects = normalizeProjects(dbProjects);

  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div>
            <span className={styles.eyebrow}>Brand-led visual designer</span>
            <h1 className={styles.display}>Hazem Abdelbaset</h1>
          </div>
          <aside className={styles.heroAside}>
            <p className={styles.arabicStatement}>مش بوستات. نظام.</p>
            <p className={styles.lead}>
              I do not design random posts. I build visual systems that make brands look clear,
              consistent, and valuable every time they show up.
            </p>
            <div className={styles.heroActions}>
              <Link href="/book" className={styles.button}>Start a Project</Link>
              <Link href="/work" className={styles.buttonGhost}>View Work</Link>
            </div>
          </aside>
        </section>

        <section className={`${styles.section} ${styles.sectionLight}`}>
          <div className={styles.splitStatement}>
            <p className={styles.largeArabic}>بوست حلو مش كفاية لو مفيش نظام.</p>
            <p className={styles.sectionText}>
              Many brands have real value, but their visual presence makes them look smaller.
              The problem is rarely one bad post. It is unclear direction, inconsistent rules,
              and visuals that do not build recognition over time.
            </p>
          </div>
        </section>

        <section className={styles.sectionGrid}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>What I build</span>
            <h2 className={styles.sectionTitle}>Systems over random visuals.</h2>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <article key={service.title} className={styles.card}>
                <span className={styles.cardNumber}>{String(index + 1).padStart(2, '0')}</span>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardText}>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Selected work</span>
            <p className={styles.sectionText}>
              Portfolio as proof of thinking: context, structure, and the visual decisions that make a brand easier to recognize.
            </p>
          </div>
          {projects.length > 0 ? (
            <div className={styles.projectGrid}>
              {projects.map((project, index) => (
                <Link key={project.slug} href={`/portfolio/${project.slug}`} className={styles.projectCard}>
                  <div className={styles.projectMeta}>
                    <span>{project.category || 'Visual System'}</span>
                    <span>{project.created_at ? new Date(project.created_at).getFullYear() : 'Selected'}</span>
                  </div>
                  <p className={styles.projectQuote}>
                    {index % 2 === 0 ? 'الاتساق يبني الثقة.' : 'التصميم يبدأ من الفهم، مش من الشكل.'}
                  </p>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.cardText}>{project.description}</p>
                  <span className={styles.cardLink}>Open project</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>No projects yet. Published CMS projects will appear here.</div>
          )}
        </section>

        <section className={`${styles.section} ${styles.sectionLight}`}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Method</span>
            <h2 className={styles.sectionTitle}>Clarity before aesthetics.</h2>
          </div>
          <div className={styles.processGrid}>
            {process.map((step, index) => (
              <article key={step} className={styles.card}>
                <span className={styles.cardNumber}>{String(index + 1).padStart(2, '0')}</span>
                <h3 className={styles.cardTitle}>{step}</h3>
                <p className={styles.cardText}>
                  {index === 0 && 'Define the brand, audience, message, and where the visual system needs to work.'}
                  {index === 1 && 'Set a clear art direction before any styling decisions are made.'}
                  {index === 2 && 'Build repeatable rules that make future execution consistent.'}
                  {index === 3 && 'Turn the system into practical assets, templates, and campaign visuals.'}
                  {index === 4 && 'Refine the rhythm until every touchpoint feels intentional.'}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Thinking</span>
            <h2 className={styles.sectionTitle}>Design starts with understanding.</h2>
          </div>
          {blogs && blogs.length > 0 ? (
            <div className={styles.articleGrid}>
              {blogs.map((post: Blog) => (
                <Link href={`/blog/${post.slug}`} className={styles.articleCard} key={post.slug}>
                  <div className={styles.articleMeta}>
                    <span>{post.category || 'Thinking'}</span>
                    <span>{post.publish_date ? new Date(post.publish_date).toLocaleDateString() : 'Article'}</span>
                  </div>
                  <h3 className={styles.articleTitle}>{post.title}</h3>
                  <p className={styles.cardText}>{post.excerpt}</p>
                  <span className={styles.cardLink}>Read article</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>No articles published yet.</div>
          )}
        </section>

        <section className={styles.ctaBand}>
          <div>
            <h2>Make the brand look as strong as it is.</h2>
            <p>For brands that need structured presence, clearer visuals, and a system that works beyond one campaign.</p>
          </div>
          <Link href="/book" className={styles.buttonGhost}>Start a Project</Link>
        </section>
      </main>
      <FooterSection />
    </>
  );
}

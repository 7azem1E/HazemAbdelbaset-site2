'use client';

import { useState } from 'react';
import { submitNewsletter } from '@/app/api/contact/actions';
import styles from './CaseStudiesNewsletter.module.css';

export default function CaseStudiesNewsletter() {
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        await submitNewsletter(formData, 'case_studies');
        setLoading(false);
        setSent(true);
    };

    return (
        <section className={styles.section}>
            <div className={styles.box}>
                <div>
                    <h2 className={styles.title}>Behind the system.</h2>
                    <p className={styles.desc}>
                        Get strategic notes on how brands become clearer, more consistent, and easier to recognize.
                    </p>
                </div>
                {sent ? (
                    <div className={styles.success}>We will be in touch.</div>
                ) : (
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <input type="email" name="email" placeholder="email@example.com" className={styles.input} required />
                        <button type="submit" className={styles.btn} disabled={loading}>
                            {loading ? 'Joining...' : 'Get updates'}
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}

'use client';

import { useState } from 'react';
import { submitNewsletter } from '@/app/api/contact/actions';
import styles from './BlogNewsletter.module.css';

export default function BlogNewsletter() {
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        await submitNewsletter(formData, 'blog');
        setLoading(false);
        setSent(true);
    };

    return (
        <section className={styles.section}>
            <div className={styles.box}>
                <div>
                    <h2 className={styles.title}>Stay close to the thinking.</h2>
                    <p className={styles.desc}>
                        Notes on visual systems, consistency, and brand clarity. No noise.
                    </p>
                </div>
                {sent ? (
                    <div className={styles.success}>You are in.</div>
                ) : (
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <input type="email" name="email" placeholder="email@example.com" className={styles.input} required />
                        <button type="submit" className={styles.btn} disabled={loading}>
                            {loading ? 'Joining...' : 'Join'}
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}

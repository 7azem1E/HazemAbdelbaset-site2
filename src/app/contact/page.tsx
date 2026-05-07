'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import { submitContactForm } from '../api/contact/actions';
import { SITE } from '@/lib/constants';
import styles from './ContactPage.module.css';

export default function ContactPage() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMsg, setErrorMsg] = useState('');

    async function clientAction(formData: FormData) {
        setStatus('loading');
        const res = await submitContactForm(formData);
        if (res?.error) {
            setStatus('error');
            setErrorMsg(res.error);
            return;
        }
        setStatus('success');
    }

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <section className={styles.shell}>
                    <div className={styles.copy}>
                        <span className={styles.eyebrow}>Start a project</span>
                        <h1>Let’s build a visual system, not another set of scattered posts.</h1>
                        <p dir="rtl">بوست حلو مش كفاية لو مفيش نظام.</p>
                        <div className={styles.contactOptions}>
                            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                            <a href="/book">Book a call</a>
                        </div>
                    </div>

                    <div className={styles.formPanel}>
                        {status === 'success' ? (
                            <div className={styles.success}>
                                <h2>Message received.</h2>
                                <p>I’ll review the context and reply with the next best step.</p>
                            </div>
                        ) : (
                            <form action={clientAction} className={styles.form}>
                                <label>
                                    <span>Name</span>
                                    <input type="text" name="name" required placeholder="Your name" />
                                </label>
                                <label>
                                    <span>Email</span>
                                    <input type="email" name="email" required placeholder="you@example.com" />
                                </label>
                                <label>
                                    <span>Project context</span>
                                    <textarea name="message" rows={7} required placeholder="Tell me what needs to become clearer, more consistent, or more valuable." />
                                </label>
                                <button type="submit" disabled={status === 'loading'}>
                                    {status === 'loading' ? 'Sending...' : 'Send project brief'}
                                </button>
                                {status === 'error' && <p className={styles.errorText}>{errorMsg}</p>}
                            </form>
                        )}
                    </div>
                </section>
            </main>
            <FooterSection />
        </>
    );
}

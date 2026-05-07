import { createClient } from '@/utils/supabase/server';
import { getBookingProfile } from '../admin/booking-profile/actions';
import Navbar from '@/components/Navbar';
import FooterSection from '@/components/FooterSection';
import Link from 'next/link';
import s from './Booking.module.css';

export const metadata = { title: 'Book a Call - Hazem Abdelbaset' };

export default async function BookPage() {
    const supabase = await createClient();
    const profile = await getBookingProfile();
    const { data: eventTypes } = await supabase
        .from('event_types')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: true });

    return (
        <>
            <Navbar />
            <main className={s.pageWrap}>
                <section className={s.intro}>
                    <span>Start Project</span>
                    <h1>Choose the conversation that fits the stage of your brand.</h1>
                    <p dir="rtl">التصميم يبدأ من الفهم، مش من الشكل.</p>
                </section>

                <div className={s.listingCard}>
                    <div className={s.profileName}>{profile.name || 'Hazem Abdelbaset'}</div>
                    <p className={s.profileBio}>
                        {profile.welcome_message || 'A focused call to understand your brand, the visual problem, and what kind of system it needs.'}
                    </p>
                    <div className={s.divider} />
                    {eventTypes && eventTypes.length > 0 ? (
                        eventTypes.map(ev => (
                            <Link key={ev.id} href={`/book/${ev.slug}`} className={s.eventItem}>
                                <div className={s.eventDot} style={{ background: ev.color || '#20C997' }} />
                                <div className={s.eventItemBody}>
                                    <div className={s.eventItemTitle}>
                                        {ev.title}
                                        <span className={s.eventItemArrow}>→</span>
                                    </div>
                                    <div className={s.eventItemDesc}>
                                        {ev.description ? ev.description.substring(0, 150) : ''}
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <p style={{ color: 'rgba(245, 240, 232, 0.62)', fontSize: '0.95rem' }}>No events available at the moment.</p>
                    )}
                </div>
            </main>
            <FooterSection />
        </>
    );
}

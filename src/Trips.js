import React from 'react';
import './Trips.css';

/*
 * One entry per trip.
 *
 * Adding a trip:
 *   1. add an entry to TRIPS below
 *   2. drop its page in public/trips/<slug>/index.html (copy
 *      public/trips/kerala-2026/ as the template, photos in <slug>/assets/)
 *
 * status "live" renders a plain <a> to href, so the static page loads on its
 * own without the React bundle. status "soon" renders a non-clickable card
 * with a SOON badge and needs no href.
 *
 * Card colours follow the 7-step mosaic cycle by list position, so appending
 * an entry keeps the fire -> cream -> sage -> lilac -> white -> ember -> gold
 * order.
 */
export const TRIPS = [
    {
        slug: 'kerala-2026',
        title: 'Kerala 2026',
        place: 'Kovalam, Kerala',
        date: '13–16 Dec 2026',
        blurb: 'Three nights by the Arabian Sea with a five-month-old.',
        photo: '/trips/kerala-2026/assets/hero.jpg',
        href: '/trips/kerala-2026/',
        status: 'live',
    },
    {slug: 'pondicherry', title: 'Pondicherry', place: 'Pondicherry', status: 'soon'},
    {slug: 'goa', title: 'Goa', place: 'Goa', status: 'soon'},
    {slug: 'hampi', title: 'Hampi', place: 'Hampi', status: 'soon'},
    {slug: 'mysore', title: 'Mysore', place: 'Mysore', status: 'soon'},
];

const TripCard = ({trip, index}) => {
    const live = trip.status === 'live';

    const card = (
        <>
            {live && trip.photo && (
                <div className="trips-thumb">
                    <img src={trip.photo} alt="" loading="lazy"/>
                </div>
            )}
            <div className="trips-card-body">
                <div className="trips-card-top">
                    <p className="trips-label">
                        {trip.place}{trip.date ? ` · ${trip.date}` : ''}
                    </p>
                    {live
                        ? <span className="trips-open">Open</span>
                        : <span className="trips-badge">Soon</span>}
                </div>
                <h2 className="trips-title">{trip.title}</h2>
                {trip.blurb && <p className="trips-blurb">{trip.blurb}</p>}
            </div>
            <span className="trips-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
            </span>
        </>
    );

    if (live && trip.href) {
        return (
            <a className={`trips-card trips-c${(index % 7) + 1} trips-card-live`} href={trip.href}>
                {card}
            </a>
        );
    }

    return <article className={`trips-card trips-c${(index % 7) + 1}`}>{card}</article>;
};

const Trips = () => (
    <main className="trips-page">
        <p className="trips-eyebrow">Travel log</p>
        <h1 className="trips-h1">Trips we took, trips we&rsquo;re <em>planning</em></h1>
        <div className="trips-grid">
            {TRIPS.map((trip, index) => (
                <TripCard key={trip.slug} trip={trip} index={index}/>
            ))}
        </div>
    </main>
);

export default Trips;

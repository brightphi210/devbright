import { useRef, useState, type PointerEvent } from 'react';

import image2 from '../assets/images/2.png';
import image3 from '../assets/images/3.png';
import image4 from '../assets/images/4.png';
import image6 from '../assets/images/6.png';
import image1 from '../assets/images/7.png';
import image5 from '../assets/images/8.png';
import bio from '../assets/images/bio.png';
import Scene from './Scene';

const EMAIL = 'brightchibuzorphilip@gmail.com';

const PROJECTS = [
    { title: 'Betamind', type: 'Mentorship Platform', image: image1, link: 'https://betaminds.online/', tags: ['React', 'Django', 'EdTech', 'Full-Stack'], description: 'Mentorship and growth platform for structured learning and digital skills development. Built full-stack architecture and core platform features.' },
    { title: 'CredentialPath', type: 'Identity & Verification', image: image2, link: 'https://credentialpath.io/', tags: ['Python (Django)', 'React', 'TypeScript', 'Security', 'SaaS'], description: 'Digital credential verification and identity validation platform with secure credential workflows and identity management systems.' },
    { title: 'Beta UI', type: 'Design System', image: image3, link: 'https://betaui.vercel.app/', tags: ['React', 'TypeScript', 'Design System'], description: 'Reusable UI system and modern frontend component library. A scalable design system built for rapid, consistent product development.' },
    { title: 'Creve Africa', type: 'Marketplace', image: image4, link: 'https://creve.vercel.app/', tags: ['Next.js', 'Marketplace', 'Africa'], description: 'Freelance ecosystem connecting vetted artisans and professionals with clients. Built talent-client matching system and booking architecture.' },
    { title: 'KubotAI', type: 'Web3', image: image5, link: 'https://kubotai.org/', tags: ['Web3', 'Blockchain', 'React'], description: 'Kubotai is a revolutionary platform that connects users with opportunities to earn real rewards. We believe everyone should have access to simple ways to earn money online.' },
    { title: 'Wintrice', type: 'Educational Platform', image: image6, link: 'https://wintrice.com/', tags: ['React', 'Performance'], description: 'Wintrice unifies financial education, real-world investing, and financial planning into one system, built for schools, students, and the modern workforce.' },
];

const SKILLS = [
    { branch: 'Frontend', tags: ['React JS', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
    { branch: 'Backend', tags: ['Python', 'Django', 'REST APIs'] },
    { branch: 'Mobile & Data', tags: ['React Native', 'TanStack Query', 'API Integration'] },
    { branch: 'Blockchain / Web3', tags: ['Web3 Interfaces', 'dApps'] },
    { branch: 'Tools', tags: ['Git', 'GitHub', 'CI/CD', 'Figma'] },
];

const QUESTS = [
    {
        period: '2025 — Present', status: 'Active quest', company: 'Betamind', location: 'Port Harcourt, NG · Remote', role: 'Founder & Full-Stack Developer',
        desc: 'Founded and lead development of Betamind, a mentorship and digital learning platform built for structured skills growth and community-driven education.',
        objectives: ['Designed and built the full platform architecture (frontend + backend systems)', 'Developed scalable UI components and reusable frontend design systems', 'Built core features: mentorship booking, learning interaction, user engagement', 'Led product direction, technical decisions, and UI/UX system design', 'Managed continuous product iteration based on user feedback'],
    },
    {
        period: '2021 — Present', status: 'Active quest', company: 'Freelance & Startups', location: 'Remote · Nigeria', role: 'Frontend / Full-Stack Developer',
        desc: 'Built production-ready web and mobile applications across fintech, education, Web3, and digital services for startups and independent clients.',
        objectives: ['Built scalable applications using React, Next.js, Django, and React Native', 'Integrated REST APIs, authentication, and third-party services (payments, Web3)', 'Translated UI/UX designs into responsive, production-grade interfaces', 'Collaborated with cross-functional teams to deliver end-to-end features', 'Improved performance using modular architecture and clean code practices'],
    },
    {
        period: 'Education', status: 'Training', company: 'NIIT Institute', location: 'Nigeria', role: 'Computer Software Engineering',
        desc: 'Studied software engineering fundamentals, building a foundation in computer science, algorithms, and software development principles.',
        objectives: [] as string[],
    },
];

const LINKS = [
    { label: 'GitHub', href: 'https://github.com/brightphi210' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chibuzor-philip12/' },
    { label: 'Portfolio', href: 'https://brightcode.vercel.app/' },
    { label: 'Betamind', href: 'https://app.betaminds.online/mentors/8b39f52f-64fc-41f0-930e-049a723e318c' },
];

const INTERESTS = ['React', 'TypeScript', 'Python', 'Artificial Intelligence', 'FinTech', 'E-commerce', 'Mentorship', 'Entrepreneurship'];

const PILLARS = [
    { n: '01', title: 'Technology', text: 'Using software and innovation to solve real-world problems.', tint: 'from-rose-100/80 to-rose-50/40' },
    { n: '02', title: 'Entrepreneurship', text: 'Building solutions that create opportunities and meaningful impact.', tint: 'from-violet-100/80 to-violet-50/40' },
    { n: '03', title: 'Mentorship', text: 'Helping people gain practical skills and turn knowledge into something valuable.', tint: 'from-sky-100/80 to-sky-50/40' },
];

// Nav items with the icon shown on small screens.
const NAV = [
    { name: 'About', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0' },
    { name: 'Ventures', icon: 'M12 3c4 2 6 6 5 11l-2 3H9l-2-3C6 9 8 5 12 3ZM12 8v2M7 14l-3 3v3l5-3M17 14l3 3v3l-5-3' },
    { name: 'Work', icon: 'M4 8h16v12H4zM9 8V5h6v3M4 13h16' },
    { name: 'Contact', icon: 'M3 6h18v12H3zM3 7l9 7 9-7' },
];

const CSS = `
    @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;1,300&display=swap');
    html { scroll-behavior: smooth; }
    /* Neue Montreal is used if it is installed; otherwise Inter Tight. */
    .page { font-family: 'Neue Montreal', 'Inter Tight', 'Helvetica Neue', Arial, sans-serif; }
    .display { font-weight: 400; letter-spacing: -0.04em; line-height: 0.95; }
    .webgl [data-plane].ready img { opacity: 0; }
    .rail { scrollbar-width: none; }
    .rail::-webkit-scrollbar { display: none; }
    @keyframes marquee { to { transform: translateX(-50%); } }
    .marquee { animation: marquee 30s linear infinite; }
    @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        .marquee { animation: none; }
    }
`;

const pill = 'inline-block rounded-full border border-neutral-900/15 bg-white/70 backdrop-blur px-5 py-2.5 text-sm transition hover:bg-neutral-900 hover:text-white';
const solid = 'inline-block rounded-full bg-neutral-900 text-white px-6 py-3 text-sm transition hover:-translate-y-0.5';
const label = 'text-xs uppercase tracking-[0.25em] text-neutral-500';

// Swipe on touch screens, drag with a mouse, or use the arrows.
function WorkSlider() {
    const rail = useRef<HTMLDivElement>(null);
    const drag = useRef({ active: false, x: 0, left: 0, moved: false });
    const [index, setIndex] = useState(0);

    const slides = () => Array.from(rail.current?.children ?? []) as HTMLElement[];
    const offsetOf = (el: HTMLElement) => el.offsetLeft - (slides()[0]?.offsetLeft ?? 0);

    const goTo = (i: number) => {
        const el = slides()[Math.max(0, Math.min(PROJECTS.length - 1, i))];
        if (el) rail.current?.scrollTo({ left: offsetOf(el), behavior: 'smooth' });
    };

    const onScroll = () => {
        const box = rail.current;
        if (!box) return;
        if (box.scrollLeft >= box.scrollWidth - box.clientWidth - 2) return setIndex(PROJECTS.length - 1);
        const distances = slides().map((el) => Math.abs(offsetOf(el) - box.scrollLeft));
        setIndex(distances.indexOf(Math.min(...distances)));
    };

    const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
        drag.current = { active: e.pointerType === 'mouse' && e.button === 0, x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
    };
    const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
        const d = drag.current;
        if (!d.active) return;
        const dx = e.clientX - d.x;
        if (!d.moved && Math.abs(dx) < 6) return;
        if (!d.moved) {
            d.moved = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.style.scrollSnapType = 'none';
        }
        e.currentTarget.scrollLeft = d.left - dx;
    };
    const endDrag = (e: PointerEvent<HTMLDivElement>) => {
        const d = drag.current;
        if (d.active && d.moved) {
            const dx = e.clientX - d.x;
            e.currentTarget.style.scrollSnapType = '';
            if (Math.abs(dx) > 60) goTo(index + (dx < 0 && offsetOf(slides()[index]) <= e.currentTarget.scrollLeft ? 1 : dx > 0 && offsetOf(slides()[index]) >= e.currentTarget.scrollLeft ? -1 : 0));
            else goTo(index);
        }
        d.active = false;
    };

    return (
        <section id="work" className="py-28 scroll-mt-10">
            <div className="px-5 md:px-10 flex flex-wrap items-end justify-between gap-6 mb-10">
                <div>
                    <p className={`${label} mb-4`}>Swipe or drag</p>
                    <h2 className="display text-6xl md:text-8xl">Selected work</h2>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-sm tabular-nums text-neutral-500">0{index + 1} / 0{PROJECTS.length}</span>
                    <button className={pill} aria-label="Previous project" onClick={() => goTo(index - 1)}>←</button>
                    <button className={pill} aria-label="Next project" onClick={() => goTo(index + 1)}>→</button>
                </div>
            </div>

            <div ref={rail} onScroll={onScroll} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}
                onDragStart={(e) => e.preventDefault()}
                onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); drag.current.moved = false; } }}
                className="rail flex gap-6 md:gap-12 overflow-x-auto snap-x snap-mandatory scroll-px-5 md:scroll-px-10 px-5 md:px-10 py-8 cursor-grab active:cursor-grabbing select-none">
                {PROJECTS.map((p, i) => (
                    <article key={p.title} className="snap-start shrink-0 w-[84vw] md:w-[58vw] max-w-[760px]">
                        <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Visit ${p.title}`} data-plane={p.image} data-side={i % 2 ? -0.5 : 0.5} className="block aspect-[16/10]">
                            <img src={p.image} alt="" className="w-full h-full object-cover rounded-[28px]" />
                        </a>
                        <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
                            <div className="max-w-md">
                                <p className={label}>{p.type}</p>
                                <h3 className="display text-4xl md:text-5xl my-3">{p.title}</h3>
                                <p className="leading-relaxed text-neutral-600">{p.description}</p>
                                <p className="text-sm text-neutral-500 mt-3">{p.tags.join(' / ')}</p>
                            </div>
                            <a href={p.link} target="_blank" rel="noreferrer" className={pill}>Visit live ↗</a>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

const Home = () => (
    <div className="page relative min-h-screen overflow-x-clip bg-white text-neutral-800">
        <style>{CSS}</style>
        <Scene />

        <header className="fixed top-3 inset-x-3 md:inset-x-8 z-20 flex items-center justify-between gap-2 rounded-full border border-neutral-900/10 bg-white/75 backdrop-blur-xl pl-5 pr-2 py-2">
            <a href="#top" className="font-medium tracking-tight whitespace-nowrap">Bright Philip</a>
            <nav className="flex text-sm">
                {NAV.map(({ name, icon }) => (
                    <a key={name} href={`#${name.toLowerCase()}`} aria-label={name}
                        className="flex items-center justify-center w-11 h-11 md:w-auto md:h-auto md:px-4 md:py-2 rounded-full transition hover:bg-neutral-900 hover:text-white">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-5 h-5 md:hidden">
                            <path d={icon} />
                        </svg>
                        <span className="hidden md:inline">{name}</span>
                    </a>
                ))}
            </nav>
        </header>

        <main className="relative z-10">
            {/* Hero */}
            <section id="top" className="min-h-screen flex items-center px-5 md:px-10 pt-28 pb-16">
                <div className="w-full max-w-7xl mx-auto grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
                    <div className="order-2 md:order-1">
                        <p className={`${label} mb-6`}>Software Engineer · Entrepreneur · Mentor</p>
                        <h1 className="display text-[clamp(3.5rem,9vw,9rem)]">Bright<br />Chibuzor<br />Philip</h1>
                        <p className="max-w-md text-lg leading-relaxed text-neutral-600 my-8">Passionate about using technology and innovation to create opportunities and solve real-world problems.</p>
                        <div className="flex flex-wrap gap-3">
                            <a href="#work" className={solid}>See my work</a>
                            <a href="#contact" className={pill}>Get in touch</a>
                        </div>
                    </div>
                    <div className="order-1 md:order-2 w-full max-w-[280px] md:max-w-[400px] mx-auto">
                        <div data-plane={bio} data-radius="999" data-side="0.6" className="aspect-[3/4]">
                            <img src={bio} alt="Bright Chibuzor Philip" className="w-full h-full object-cover rounded-full" />
                        </div>
                        <p className="text-center text-sm text-neutral-500 mt-6">Port Harcourt, Nigeria</p>
                    </div>
                </div>
            </section>

            {/* Interests marquee */}
            <div className="overflow-hidden border-y border-neutral-900/10 py-6 bg-white/60">
                <div className="marquee flex w-max">
                    {[0, 1].map((copy) => (
                        <ul key={copy} aria-hidden={copy === 1} className="flex">
                            {INTERESTS.map((item) => (
                                <li key={item} className="display text-3xl md:text-5xl px-6 whitespace-nowrap">{item} <span className="text-rose-300 pl-8">✦</span></li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>

            {/* About: editorial statement and bento */}
            <section id="about" className="px-5 md:px-10 py-32 scroll-mt-10">
                <div className="max-w-6xl mx-auto">
                    <p className={`${label} mb-6`}>Meet Bright Chibuzor Philip</p>
                    <h2 className="display text-4xl md:text-7xl mb-12">A software engineer, entrepreneur, technology enthusiast and mentor.</h2>
                    <div className="grid md:grid-cols-2 gap-8 text-lg leading-relaxed text-neutral-600 mb-20">
                        <p>He has experience in software development, with interests spanning React, TypeScript, Python, Artificial Intelligence, FinTech and E-commerce. He is also passionate about helping people acquire practical skills, discover opportunities and turn their knowledge into something valuable.</p>
                        <p>Through technology, entrepreneurship and mentorship, Bright is committed to building solutions that empower people, encourage growth and create meaningful impact.</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                        {PILLARS.map((p) => (
                            <div key={p.title} className={`rounded-[28px] bg-gradient-to-br ${p.tint} backdrop-blur p-8 min-h-64 flex flex-col justify-between transition hover:-translate-y-2`}>
                                <span className="text-sm text-neutral-500">{p.n}</span>
                                <div>
                                    <h3 className="display text-3xl mb-3">{p.title}</h3>
                                    <p className="text-neutral-600">{p.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <dl className="grid grid-cols-3 gap-4 mt-20 text-center">
                        {[['4+', 'Years of experience'], ['10+', 'Projects'], ['2021', 'Building since']].map(([n, text]) => (
                            <div key={text} className="flex flex-col-reverse">
                                <dt className="text-sm text-neutral-500 mt-2">{text}</dt>
                                <dd className="display text-5xl md:text-8xl">{n}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Ventures: two large cards */}
            <section id="ventures" className="px-3 md:px-8 py-24 scroll-mt-10">
                <h2 className="display text-5xl md:text-7xl text-center mb-14">Ventures</h2>
                <div className="grid gap-4 lg:grid-cols-2">
                    <article className="rounded-[36px] bg-neutral-900/95 text-white p-9 md:p-14 min-h-[440px] flex flex-col justify-between">
                        <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">Founder</p>
                        <div>
                            <h3 className="display text-6xl md:text-8xl mb-6">Betamind</h3>
                            <p className="text-lg text-neutral-300 max-w-md mb-8">A mentorship and knowledge-sharing platform designed to make learning, mentorship and opportunities more accessible.</p>
                            <a href="https://betaminds.online/" target="_blank" rel="noreferrer" className="inline-block rounded-full bg-white text-neutral-900 px-6 py-3 text-sm">Visit Betamind ↗</a>
                        </div>
                    </article>
                    <article className="rounded-[36px] bg-gradient-to-br from-rose-100/90 via-violet-100/90 to-sky-100/90 p-9 md:p-14 min-h-[440px] flex flex-col justify-between">
                        <p className={label}>Initiative</p>
                        <div>
                            <h3 className="display text-6xl md:text-8xl mb-6">WeLearn Global</h3>
                            <p className="text-lg text-neutral-700 max-w-md">An initiative focused on making quality learning more accessible.</p>
                        </div>
                    </article>
                </div>
            </section>

            <WorkSlider />

            {/* Experience: sticky heading and timeline */}
            <section className="px-5 md:px-10 py-32">
                <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-[1fr_2fr]">
                    <h2 className="display text-5xl md:text-7xl md:sticky md:top-32 self-start">The journey</h2>
                    <ol className="border-l border-neutral-900/15">
                        {QUESTS.map((q) => (
                            <li key={q.company} className="relative pl-8 md:pl-12 pb-16 last:pb-0">
                                <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-rose-300 ring-4 ring-white" />
                                <p className={label}>{q.period}</p>
                                <h3 className="display text-3xl md:text-4xl mt-3 mb-1">{q.role}</h3>
                                <p className="text-neutral-500 mb-4">{q.company} · {q.location}</p>
                                <p className="text-neutral-600 leading-relaxed">{q.desc}</p>
                                {q.objectives.length > 0 && (
                                    <details className="mt-4">
                                        <summary className="cursor-pointer text-sm underline underline-offset-4">What I did</summary>
                                        <ul className="list-disc pl-5 mt-3 space-y-1 text-neutral-600">{q.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
                                    </details>
                                )}
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Toolkit: big rows that shift on hover */}
            <section className="py-24">
                <h2 className={`${label} px-5 md:px-10 mb-8`}>Toolkit</h2>
                {SKILLS.map((s) => (
                    <div key={s.branch} className="group border-t border-neutral-900/10 last:border-b px-5 md:px-10 py-8 flex flex-wrap items-center justify-between gap-4 bg-white/60 transition-colors hover:bg-neutral-900 hover:text-white">
                        <h3 className="display text-3xl md:text-6xl transition-transform group-hover:translate-x-4">{s.branch}</h3>
                        <ul className="flex flex-wrap gap-2">
                            {s.tags.map((t) => <li key={t} className="rounded-full border border-current/20 px-4 py-1.5 text-sm">{t}</li>)}
                        </ul>
                    </div>
                ))}
            </section>

            {/* Contact */}
            <section id="contact" className="min-h-screen flex flex-col items-center justify-center text-center px-5 py-24 bg-gradient-to-b from-transparent to-rose-100/60">
                <p className={`${label} mb-6`}>Open to full-time roles, freelance and collaborations</p>
                <h2 className="display text-[clamp(4rem,15vw,13rem)] mb-10">Let's talk</h2>
                <a href={`mailto:${EMAIL}`} className={`${solid} break-all md:text-lg`}>{EMAIL}</a>
                <div className="flex flex-wrap justify-center gap-2 mt-10">
                    {LINKS.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={pill}>{l.label} ↗</a>)}
                </div>
                <p className="text-sm text-neutral-500 mt-20">© {new Date().getFullYear()} Bright Chibuzor Philip</p>
            </section>
        </main>
    </div>
);

export default Home;
import { useEffect } from 'react';
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaChevronDown } from 'react-icons/fa';
import usePageMeta from '../hooks/usePageMeta';
import data from '../data/arCondicionado.json';
import galleryData from '../data/gallery.json';
import styles from './ArCondicionado.module.css';

const PHONE_DISPLAY = '11 98120-0957';
const PHONE_LINK = 'tel:+5511981200957';
const WHATSAPP_MESSAGE = 'Olá! Vi o anúncio e quero um orçamento de ar-condicionado.';
const WHATSAPP_URL = `https://wa.me/5511981200957?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

// Fotos reaproveitadas do portfólio (src/data/gallery.json).
const PHOTO_TITLES = ['Climatização Split', 'Instalações de Ar'];
const photos = PHOTO_TITLES
    .map((title) => galleryData.find((item) => item.title === title))
    .filter(Boolean);

const getGalleryImage = (name) => new URL(`../assets/gallery/${name}`, import.meta.url).href;

// Eventos do Google tag (gtag já carregado em index.html). Sem gtag, não faz nada.
const track = (eventName, location) => {
    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, {
            link_location: location,
            page_path: '/ar-condicionado',
        });
    }
};

const trackWhatsApp = (location) => () => track('whatsapp_click', location);
const trackPhone = (location) => () => track('phone_click', location);

const serviceNames = data.services.map((s) => s.title.toLowerCase());
const serviceListText =
    serviceNames.length > 1
        ? `${serviceNames.slice(0, -1).join(', ')} e ${serviceNames[serviceNames.length - 1]}`
        : serviceNames.join('');

const faqItems = [
    {
        id: 'servicos',
        question: 'Quais serviços de ar-condicionado vocês fazem?',
        answer: `Fazemos ${serviceListText}.`,
    },
    ...data.faq,
];

// Evita quebrar "Ar-Condicionado" no hífen em telas estreitas (o texto do título não muda).
const heroTitleParts = data.hero.title.split(/(Ar-Condicionado)/);

const ArCondicionado = () => {
    usePageMeta({
        title: data.seo.title,
        description: data.seo.description,
        path: '/ar-condicionado',
    });

    // Reserva espaço no fim da página (mobile) para a barra fixa não cobrir o rodapé.
    useEffect(() => {
        document.body.classList.add('hasStickyCta');
        return () => document.body.classList.remove('hasStickyCta');
    }, []);

    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.heroInner}>
                    <span className={styles.label}>Ar-condicionado</span>
                    <h1 className={styles.heroTitle}>{heroTitleParts.map((part, i) => (i % 2 ? <span key={i} className={styles.nowrap}>{part}</span> : part))}</h1>
                    <p className={styles.heroSubtitle}>{data.hero.subtitle}</p>
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.btnPrimary}
                        onClick={trackWhatsApp('hero')}
                    >
                        <FaWhatsapp /> Pedir orçamento no WhatsApp
                    </a>
                    <a
                        href={PHONE_LINK}
                        className={styles.heroPhone}
                        onClick={trackPhone('hero')}
                    >
                        <FaPhoneAlt /> ou ligue: {PHONE_DISPLAY}
                    </a>
                </div>
            </section>

            <section className={styles.section} aria-labelledby="ar-servicos">
                <div className={styles.container}>
                    <header className={styles.header}>
                        <span className={styles.label}>O que fazemos</span>
                        <h2 id="ar-servicos" className={styles.title}>
                            Nossos <span>serviços</span>
                        </h2>
                    </header>
                    <ul className={styles.servicesGrid}>
                        {data.services.map((service) => (
                            <li key={service.id} className={styles.serviceCard}>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="ar-como">
                <div className={styles.container}>
                    <header className={styles.header}>
                        <span className={styles.label}>Passo a passo</span>
                        <h2 id="ar-como" className={styles.title}>
                            Como <span>funciona</span>
                        </h2>
                    </header>
                    <ol className={styles.steps}>
                        {data.steps.map((step, index) => (
                            <li key={step.id} className={styles.step}>
                                <span className={styles.stepNumber}>{String(index + 1).padStart(2, '0')}</span>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {photos.length > 0 && (
                <section className={styles.section} aria-labelledby="ar-fotos">
                    <div className={styles.container}>
                        <header className={styles.header}>
                            <span className={styles.label}>Portfólio</span>
                            <h2 id="ar-fotos" className={styles.title}>
                                Nosso <span>trabalho</span>
                            </h2>
                        </header>
                        <div className={styles.photos}>
                            {photos.map((photo) => (
                                <figure key={photo.id} className={styles.photo}>
                                    <img
                                        src={getGalleryImage(photo.image)}
                                        alt={photo.title}
                                        loading="lazy"
                                    />
                                    <figcaption>{photo.title}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="ar-regiao">
                <div className={styles.container}>
                    <div className={styles.area}>
                        <FaMapMarkerAlt className={styles.areaIcon} aria-hidden="true" />
                        <div>
                            <h2 id="ar-regiao" className={styles.areaTitle}>{data.area.title}</h2>
                            <p className={styles.areaText}>{data.area.text}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.section} aria-labelledby="ar-faq">
                <div className={`${styles.container} ${styles.faqLayout}`}>
                    <header className={styles.header}>
                        <span className={styles.label}>Dúvidas</span>
                        <h2 id="ar-faq" className={styles.title}>
                            Perguntas <span>frequentes</span>
                        </h2>
                    </header>
                    <div className={styles.faqList}>
                        {faqItems.map((item) => (
                            <details key={item.id} className={styles.faqItem}>
                                <summary>
                                    {item.question}
                                    <FaChevronDown className={styles.faqChevron} aria-hidden="true" />
                                </summary>
                                <p>{item.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.finalCta} aria-labelledby="ar-final">
                <div className={styles.finalInner}>
                    <h2 id="ar-final" className={styles.finalTitle}>Precisa de <span className={styles.nowrap}>ar-condicionado</span>?</h2>
                    <p className={styles.finalText}>
                        Chame no WhatsApp e peça seu orçamento. Atendemos Osasco e Grande São Paulo.
                    </p>
                    <div className={styles.finalButtons}>
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noreferrer"
                            className={styles.btnPrimary}
                            onClick={trackWhatsApp('final')}
                        >
                            <FaWhatsapp /> Pedir orçamento no WhatsApp
                        </a>
                        <a
                            href={PHONE_LINK}
                            className={styles.btnSecondary}
                            onClick={trackPhone('final')}
                        >
                            <FaPhoneAlt /> Ligar: {PHONE_DISPLAY}
                        </a>
                    </div>
                </div>
            </section>

            {/* Botão fixo desta página: substitui o flutuante genérico (ver Layout.jsx). */}
            <div className={styles.sticky}>
                <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.stickyWhatsApp}
                    onClick={trackWhatsApp('sticky')}
                >
                    <FaWhatsapp />
                    <span>Pedir orçamento no WhatsApp</span>
                </a>
                <a
                    href={PHONE_LINK}
                    className={styles.stickyPhone}
                    aria-label={`Ligar para ${PHONE_DISPLAY}`}
                    onClick={trackPhone('sticky')}
                >
                    <FaPhoneAlt />
                </a>
            </div>
        </div>
    );
};

export default ArCondicionado;

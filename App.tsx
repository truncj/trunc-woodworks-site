import { useCallback, useEffect, useMemo, useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, X } from 'lucide-react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { NavRoute, Project } from './types';
import {
  GALLERY_PROJECTS,
  CATALOG_ITEMS,
  TIKTOK_VIDEOS,
  SOCIAL_LINKS,
  CONTACT_EMAIL,
  mailtoWithSubject,
  PROJECT_MAILTO,
} from './constants';

// Projects in display order (lowest priority number first)
const PROJECTS = [...GALLERY_PROJECTS].sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));
const byId = (id: string) => PROJECTS.find((p) => p.id === id);
const projectNo = (p: Project) => String(PROJECTS.indexOf(p) + 1);
const projectLink = (p: Project) => `${NavRoute.PORTFOLIO}?p=${p.id}`;

// The home page is drawn as a floor plan: each room holds a piece built for it.
const PLAN_ROOMS: { area: string; room: string; id: string; note: string; focus?: string }[] = [
  { area: 'hall', room: 'Front hall', id: 'bench', note: 'Entryway bench with cubbies for shoes' },
  { area: 'kitchen', room: 'Kitchen', id: 'dog_crate', note: 'Dog crate that doubles as an end table', focus: '50% 60%' },
  { area: 'stairs', room: 'Stairs', id: 'baby_gate', note: 'Gate built to match the stair spindles' },
  { area: 'kids', room: "Kids' room", id: 'kids_wardrobe', note: 'Dress-up wardrobe at kid height', focus: '50% 35%' },
  { area: 'play', room: 'Playroom', id: 'toy_storage', note: 'Toy bins painted to match the built-ins' },
];

// In-progress shots for the "from the shop" strip: one per project, no repeats
const SHOP_PHOTOS: { src: string; caption: string }[] = [
  { src: 'images/portfolio/dog_crate/build/build1.jpeg', caption: 'Dog crate' },
  { src: 'images/portfolio/kids_wardrobe/build/build2.jpeg', caption: 'Kids wardrobe' },
  { src: 'images/portfolio/growth_chart/build/build3.jpeg', caption: 'Growth chart' },
  { src: 'images/portfolio/bench/build/build2.jpeg', caption: 'Bench' },
  { src: 'images/portfolio/mantle/build/build5.jpeg', caption: 'Mantle' },
  { src: 'images/portfolio/router_table/build/build3.jpeg', caption: 'Router table' },
  { src: 'images/portfolio/play_table/build/build4.jpeg', caption: 'Play table' },
  { src: 'images/portfolio/workshop_table/build/build2.jpeg', caption: 'Workshop table' },
  { src: 'images/portfolio/picture_frame/build/build3.jpeg', caption: 'Picture frame' },
];

const Pin = ({ n }: { n: string }) => <span className="pin" aria-hidden="true">{n}</span>;

// The project a shop photo belongs to, read from its folder name
const shopProject = (src: string) => byId(src.split('/')[2]);

// Email address with a copy button, for phones and in-app browsers where mailto does nothing
const CopyEmail = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address is still selectable text */
    }
  };
  return (
    <button type="button" className="copy-btn" onClick={copy}>
      {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span>
    </button>
  );
};

// --- Home -----------------------------------------------------------------
const HomePage = () => (
  <>
    <section className="wrap plan-wrap" aria-label="Recent work, room by room">
      <div className="plan">
        <div className="room living">
          <h1>Custom furniture for real family homes.</h1>
          <p className="lede">
            I'm Joe. From my shop in Mahwah, NJ, I build custom pieces for houses with kids, dogs, and walls that are never quite
            square: wardrobes, crates, benches, built-ins, and the occasional thing nobody sells.
            Practical, solid, and made to fit your space instead of a catalog's.
          </p>
          <div className="actions">
            <Link to={NavRoute.CONTACT} className="btn">Tell me about your space</Link>
            <Link to={NavRoute.PORTFOLIO} className="link">See all the work</Link>
          </div>
          <span className="room-name living-name">Living room</span>
        </div>

        {PLAN_ROOMS.map((r) => {
          const p = byId(r.id);
          if (!p) return null;
          return (
            <Link
              key={r.area}
              to={projectLink(p)}
              className={`room ${r.area}`}
              aria-label={`${r.room}: ${r.note}. See the finished piece and build photos.`}
            >
              <span className="photo">
                <img src={p.imageUrl} alt="" style={r.focus ? { objectPosition: r.focus } : undefined} />
              </span>
              <span className="room-name">{r.room}</span>
              <span className="room-note">{r.note}</span>
            </Link>
          );
        })}
      </div>
    </section>

    <section className="about wrap">
      <h2>Built for the way your family actually uses a room.</h2>
      <div className="about-copy">
        <p>
          Every piece starts with your space: the odd corner, the low ceiling, the spot by the door
          where the shoes pile up. If you've had a specific idea in your head for a while, even
          better. We'll figure it out together.
        </p>
        <p>
          I post most builds on Instagram and TikTok as they happen, so you can watch yours come
          together, sawdust and all.
        </p>
      </div>
      <dl className="legend">
        <div>
          <dt>Made for your home</dt>
          <dd>Sized to your space, down to the quarter inch. Nothing off a shelf.</dd>
        </div>
        <div>
          <dt>Built to last</dt>
          <dd>Solid wood, real joinery, and attention to detail. It stands up to daily life, and to kids.</dd>
        </div>
        <div>
          <dt>Safe and solid</dt>
          <dd>Durable hardwoods, rounded edges where little heads go, and family-friendly finishes.</dd>
        </div>
      </dl>
    </section>

    <section className="process wrap">
      <h2>How a project usually goes</h2>
      <ol className="steps">
        <li>
          <Pin n="1" />
          <h3>Tell me about the space</h3>
          <p>Send a photo, rough measurements, and what you're hoping for. A sketch on the back of an envelope is plenty.</p>
        </li>
        <li>
          <Pin n="2" />
          <h3>We settle on a design and a price</h3>
          <p>
            I'll suggest a wood, a finish, and a rough sketch, and we go back and forth until it's right.
            Standard pieces have starting prices on the <Link to={NavRoute.CATALOG}>price list</Link>.
          </p>
        </li>
        <li>
          <Pin n="3" />
          <h3>I build it</h3>
          <p>Cut, glued, sanded and finished in the shop. Follow along online if you like watching the progress.</p>
        </li>
      </ol>
    </section>

    <section className="shop" aria-labelledby="shop-title">
      <div className="wrap">
        <h2 id="shop-title">From the shop</h2>
      </div>
      <div className="shop-strip" role="region" aria-label="Build photos, scroll sideways" tabIndex={0}>
        {SHOP_PHOTOS.map((s) => {
          const p = shopProject(s.src);
          const fig = (
            <figure>
              <img src={s.src} alt={`${s.caption}, in progress`} loading="lazy" />
              <figcaption>{s.caption}</figcaption>
            </figure>
          );
          return p ? (
            <Link key={s.src} to={projectLink(p)} className="shop-item">{fig}</Link>
          ) : (
            <div key={s.src} className="shop-item">{fig}</div>
          );
        })}
      </div>
    </section>

    <section className="wrap">
      <div className="cta cta-home">
        <h2>Got a weird corner? Let's fill it.</h2>
        <div>
          <p>Email is the easiest way to reach me. Tell me what you're thinking and I'll usually get back to you within a day.</p>
          <p>A photo of the spot and rough measurements help a lot. A tape measure is plenty.</p>
          <div className="mail-row">
            <a href={PROJECT_MAILTO} className="mail">{CONTACT_EMAIL}</a>
            <CopyEmail />
          </div>
        </div>
      </div>
    </section>
  </>
);

// --- Lightbox ---------------------------------------------------------------
const Lightbox = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  const images = useMemo(() => [project.imageUrl, ...(project.additionalImages ?? [])], [project]);
  const [index, setIndex] = useState(0);
  const step = useCallback(
    (d: number) => setIndex((i) => (i + d + images.length) % images.length),
    [images.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, step]);

  const many = images.length > 1;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={project.title}>
      <div className="lb-top">
        <div className="lb-title">
          <Pin n={projectNo(project)} />
          <div>
            <h2>{project.title}</h2>
            <p className="lb-count">
              {index === 0 ? 'Finished' : `Build photo ${index} of ${images.length - 1}`}
            </p>
          </div>
        </div>
        <button className="lb-close" onClick={onClose} autoFocus>
          <X size={18} strokeWidth={2} aria-hidden="true" /> Close
        </button>
      </div>

      <div className="lb-stage">
        <img src={images[index]} alt={`${project.title}, photo ${index + 1} of ${images.length}`} />
        {many && (
          <>
            <button className="lb-nav lb-prev" onClick={() => step(-1)} aria-label="Previous photo">
              <ArrowLeft size={22} strokeWidth={2} />
            </button>
            <button className="lb-nav lb-next" onClick={() => step(1)} aria-label="Next photo">
              <ArrowRight size={22} strokeWidth={2} />
            </button>
          </>
        )}
      </div>

      <div className="lb-bottom">
        <p>{project.description}</p>
        {many && (
          <div className="thumbs">
            {images.map((src, i) => (
              <button
                key={src}
                onClick={() => setIndex(i)}
                aria-current={i === index}
                aria-label={i === 0 ? 'Finished piece' : `Build photo ${i}`}
              >
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --- Work -------------------------------------------------------------------
const PortfolioPage = () => {
  const location = useLocation();
  const [tab, setTab] = useState<'photos' | 'videos'>('photos');
  const [selected, setSelected] = useState<Project | null>(null);

  // Open a project directly when linked from the home page (?p=<id>)
  useEffect(() => {
    const id = new URLSearchParams(location.search).get('p');
    if (id) setSelected(byId(id) ?? null);
  }, [location.search]);

  return (
    <>
      <section className="page-head wrap">
        <h1>The work</h1>
        <p>
          Finished pieces, and the build photos behind them. Open any project to see how it came
          together, from rough lumber to the room it lives in.
        </p>
      </section>

      <div className="wrap">
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'photos'} onClick={() => setTab('photos')}>
            Projects <span className="count">{PROJECTS.length}</span>
          </button>
          <button role="tab" aria-selected={tab === 'videos'} onClick={() => setTab('videos')}>
            Videos <span className="count">{TIKTOK_VIDEOS.length}</span>
          </button>
        </div>

        {tab === 'photos' && (
          <div className="plan work-plan">
            {PROJECTS.map((p) => {
              const builds = p.additionalImages?.length ?? 0;
              return (
                <button key={p.id} className="room work-room" onClick={() => setSelected(p)}>
                  <span className="photo">
                    <img src={p.imageUrl} alt={p.title} loading="lazy" />
                    <Pin n={projectNo(p)} />
                  </span>
                  <span className="room-name">{p.title}</span>
                  <span className="room-note">{p.description}</span>
                  {builds > 0 && (
                    <span className="room-meta">{builds} build photo{builds === 1 ? '' : 's'}</span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {tab === 'videos' && (
          <div className="video-grid">
            {TIKTOK_VIDEOS.map((v) => (
              <div key={v.id}>
                <div className="frame">
                  <iframe
                    src={`https://www.tiktok.com/embed/v2/${v.embedUrl}`}
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    title={v.description}
                    loading="lazy"
                  />
                </div>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {selected && <Lightbox key={selected.id} project={selected} onClose={() => setSelected(null)} />}
    </>
  );
};

// --- Price list -------------------------------------------------------------
// Laid out like the schedule table on a set of drawings.
const CatalogPage = () => (
  <>
    <section className="page-head wrap">
      <h1>Price list</h1>
      <p>
        Things I've built before and am always happy to build again. Prices are starting points:
        size, wood, and finish all move the number, and every one of these can be changed to fit.
      </p>
    </section>

    <div className="wrap">
      <table className="schedule">
        <thead>
          <tr>
            <th scope="col" className="c-mark">Mark</th>
            <th scope="col" className="c-item">Piece</th>
            <th scope="col" className="c-notes">Notes</th>
            <th scope="col" className="c-price">Starting at</th>
          </tr>
        </thead>
        <tbody>
          {CATALOG_ITEMS.map((item, i) => (
            <tr key={item.id}>
              <td className="c-mark"><Pin n={String.fromCharCode(65 + i)} /></td>
              <td className="c-item">
                <div className="item">
                  <img src={item.imageUrl} alt="" loading="lazy" />
                  <span>
                    <strong>{item.name}</strong>
                    <a href={mailtoWithSubject(`Quote: ${item.name}`)} className="link">Ask about this</a>
                  </span>
                </div>
              </td>
              <td className="c-notes">
                <p>{item.description}</p>
                <ul>
                  {item.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </td>
              <td className="c-price">{item.basePrice}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cta">
        <h2>Something not on the list?</h2>
        <div>
          <p>Most of what I build started with someone saying "I can't find one that fits." Tell me about yours.</p>
          <Link to={NavRoute.CONTACT} className="btn">Start a project</Link>
        </div>
      </div>
    </div>
  </>
);

// --- Contact ----------------------------------------------------------------
// The contact details sit in a title block, like the corner of a drawing set.
const ContactPage = () => (
  <>
    <section className="page-head wrap">
      <h1>Let's build something.</h1>
      <p>Email is the best way to reach me. I usually reply within a day, often sooner.</p>
    </section>

    <section className="wrap contact">
      <div>
        <a href={PROJECT_MAILTO} className="mail mail-big">{CONTACT_EMAIL}</a>
        <div className="contact-help">
          <p>A few things that help me give you a real answer quickly:</p>
          <ol>
            <li>A photo of the space it's going in</li>
            <li>Rough measurements (a tape measure is fine)</li>
            <li>What it needs to do, and who's going to climb on it</li>
            <li>A wood or finish you like, if you already know</li>
          </ol>
        </div>
      </div>

      <dl className="title-block">
        <div><dt>Shop</dt><dd>Trunc Woodworks</dd></div>
        <div><dt>Built by</dt><dd>Joe</dd></div>
        <div><dt>Location</dt><dd>Mahwah, New Jersey</dd></div>
        <div><dt>Email</dt><dd><a className="link" href={mailtoWithSubject('A project idea')}>{CONTACT_EMAIL}</a></dd></div>
        <div>
          <dt>Follow the builds</dt>
          <dd className="socials">
            <a className="link" href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a className="link" href={SOCIAL_LINKS.tiktok} target="_blank" rel="noreferrer">TikTok</a>
            <a className="link" href={SOCIAL_LINKS.youtube} target="_blank" rel="noreferrer">YouTube</a>
          </dd>
        </div>
        <div className="tb-note"><dd>Measure ten times, cut once.</dd></div>
      </dl>
    </section>
  </>
);

// --- App shell --------------------------------------------------------------
const App = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path={NavRoute.HOME} element={<HomePage />} />
          <Route path={NavRoute.PORTFOLIO} element={<PortfolioPage />} />
          <Route path={NavRoute.CATALOG} element={<CatalogPage />} />
          <Route path={NavRoute.CONTACT} element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

const AppRoot = () => (
  <HashRouter>
    <App />
  </HashRouter>
);

export default AppRoot;

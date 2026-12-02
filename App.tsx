import { useCallback, useEffect, useMemo, useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { NavRoute, Project } from './types';
import {
  GALLERY_PROJECTS,
  CATALOG_ITEMS,
  TIKTOK_VIDEOS,
  SOCIAL_LINKS,
  HERO_IMAGE_URL,
  CONTACT_EMAIL,
  mailtoWithSubject,
} from './constants';

// Projects in display order (lowest priority number first)
const PROJECTS = [...GALLERY_PROJECTS].sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));
const byId = (id: string) => PROJECTS.find((p) => p.id === id);
const projectNo = (p: Project) => String(PROJECTS.indexOf(p) + 1).padStart(2, '0');

// A handful of in-progress shots for the "from the bench" strip on the home page
const SHOP_PHOTOS: { src: string; caption: string }[] = [
  { src: 'images/portfolio/dog_crate/build/build1.jpeg', caption: 'Dog crate' },
  { src: 'images/portfolio/dog_crate/build/build12.jpeg', caption: 'Dog crate' },
  { src: 'images/portfolio/kids_wardrobe/build/build2.jpeg', caption: 'Kids wardrobe' },
  { src: 'images/portfolio/mantle/build/build3.jpeg', caption: 'Mantle' },
  { src: 'images/portfolio/growth_chart/build/build8.jpeg', caption: 'Growth chart' },
  { src: 'images/portfolio/dog_crate/build/build16.jpeg', caption: 'Dog crate' },
  { src: 'images/portfolio/router_table/build/build3.jpeg', caption: 'Router table' },
  { src: 'images/portfolio/workshop_table/build/build2.jpeg', caption: 'Workshop table' },
];

// --- Home -----------------------------------------------------------------
const HomePage = () => {
  const crate = byId('dog_crate')!;
  const featured = ['kids_wardrobe', 'growth_chart', 'bookshelf', 'bench']
    .map(byId)
    .filter((p): p is Project => Boolean(p));

  return (
    <>
      <section className="intro">
        <div className="wrap intro-grid">
          <div>
            <p className="tag">Custom woodworking · Mahwah, NJ</p>
            <h1 style={{ marginTop: '1.25rem' }}>
              Furniture for the <em>odd corners</em> of real family homes.
            </h1>
            <p className="intro-lede">
              I'm Joe. I build custom pieces for houses with kids, dogs, and walls that are never
              quite square: wardrobes, crates, benches, built-ins, and the occasional thing nobody sells.
              Practical, solid, and made to fit your space instead of a catalog's.
            </p>
            <div className="intro-actions">
              <Link to={NavRoute.CONTACT} className="btn">Tell me what you need</Link>
              <Link to={NavRoute.PORTFOLIO} className="link arrow">See the work</Link>
            </div>
          </div>

          <figure className="intro-figure">
            <img src={crate.imageUrl} alt="A birch furniture-style dog crate with square cutouts, a black dog lying inside" />
            <span className="note">Reviewed by the dog. No complaints so far.</span>
            <figcaption>
              <b>No. {projectNo(crate)}</b>
              <span>Dog crate that doubles as an end table</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="about">
        <div className="wrap about-grid">
          <figure className="about-photo" style={{ margin: 0 }}>
            <img src={HERO_IMAGE_URL} alt="The workshop: a long assembly table, a bandsaw, and tools on the wall" />
            <figcaption><b>The shop</b><span>Where it all gets made</span></figcaption>
          </figure>

          <div>
            <p className="tag">How I work</p>
            <h2 style={{ marginTop: '1rem' }}>
              Built for the way your family actually uses a room.
            </h2>
            <div className="about-copy">
              <p>
                Every piece starts with your space: the weird corner, the low ceiling, the spot by the
                door where the shoes pile up. If you've had a specific idea in your head for a while,
                even better. We'll figure it out together.
              </p>
              <p>
                I post most builds on Instagram and TikTok as they happen, so you can watch yours come
                together, sawdust and all.
              </p>
            </div>

            <ul className="principles">
              <li>
                <span className="tag pencil">01</span>
                <h3>Made for your home</h3>
                <p>Sized to your space, down to the quarter inch. Nothing off a shelf.</p>
              </li>
              <li>
                <span className="tag pencil">02</span>
                <h3>Built to last</h3>
                <p>Solid wood, real joinery, and attention to detail. It stands up to daily life, and to kids.</p>
              </li>
              <li>
                <span className="tag pencil">03</span>
                <h3>Safe and solid</h3>
                <p>Durable hardwoods, rounded edges where little heads go, and family-friendly finishes.</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="selected">
        <div className="wrap">
          <div className="section-head">
            <h2>A few recent pieces</h2>
            <Link to={NavRoute.PORTFOLIO} className="link arrow">All {PROJECTS.length} projects</Link>
          </div>

          <div className="mosaic">
            {featured.map((p, i) => (
              <Link key={p.id} to={`${NavRoute.PORTFOLIO}?p=${p.id}`} className={`tile t${i + 1}`}>
                <img src={p.imageUrl} alt={p.title} loading="lazy" />
                <div className="tile-meta">
                  <span className="tile-title">{p.title}</span>
                  <span className="tag">No. {projectNo(p)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="process">
        <div className="wrap process-grid">
          <div>
            <p className="tag">Commissions</p>
            <h2 style={{ marginTop: '1rem' }}>How a project usually goes</h2>
          </div>
          <ol className="steps">
            <li>
              <div>
                <h3>Tell me about the space</h3>
                <p>Send a photo, rough measurements, and what you're hoping for. A sketch on the back of an envelope is plenty.</p>
              </div>
            </li>
            <li>
              <div>
                <h3>We settle on a design and a price</h3>
                <p>I'll suggest a wood, a finish, and a rough sketch, and we go back and forth until it's right.</p>
              </div>
            </li>
            <li>
              <div>
                <h3>I build it</h3>
                <p>Cut, glued, sanded and finished in the shop. Follow along online if you like watching the progress.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="shop" aria-labelledby="shop-title">
        <div className="wrap section-head">
          <h2 id="shop-title">From the bench</h2>
          <span className="tag">Scroll sideways →</span>
        </div>
        <div className="shop-strip">
          {SHOP_PHOTOS.map((s) => (
            <figure key={s.src}>
              <img src={s.src} alt={s.caption} loading="lazy" />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-inner">
          <h2>
            Got a <em>weird corner</em>? Let's fill it.
          </h2>
          <div>
            <p>Email is the easiest way to reach me. Tell me what you're thinking and I'll usually get back to you within a day.</p>
            <a href={mailtoWithSubject('A project idea')} className="big-mail">{CONTACT_EMAIL}</a>
          </div>
        </div>
      </section>
    </>
  );
};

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
        <div>
          <span className="tag">
            No. {projectNo(project)} · {project.category}
            {many && ` · ${index === 0 ? 'Finished' : `Build photo ${index} of ${images.length - 1}`}`}
          </span>
          <h2>{project.title}</h2>
        </div>
        <button className="lb-close" onClick={onClose} autoFocus>Close ✕</button>
      </div>

      <div className="lb-stage">
        <img src={images[index]} alt={`${project.title}, photo ${index + 1} of ${images.length}`} />
        {many && (
          <>
            <button className="lb-nav lb-prev" onClick={() => step(-1)} aria-label="Previous photo"><span>←</span></button>
            <button className="lb-nav lb-next" onClick={() => step(1)} aria-label="Next photo"><span>→</span></button>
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
      <section className="page-head">
        <div className="wrap page-head-grid">
          <h1>The <em>work</em></h1>
          <p>
            Finished pieces, and the build photos behind them. Click any project to see how it came
            together, from rough lumber to the room it lives in.
          </p>
        </div>
      </section>

      <div className="wrap">
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'photos'} onClick={() => setTab('photos')}>
            Projects<span className="count">{PROJECTS.length}</span>
          </button>
          <button role="tab" aria-selected={tab === 'videos'} onClick={() => setTab('videos')}>
            Videos<span className="count">{TIKTOK_VIDEOS.length}</span>
          </button>
        </div>

        {tab === 'photos' && (
          <div className="work-grid">
            {PROJECTS.map((p) => {
              const builds = p.additionalImages?.length ?? 0;
              return (
                <button key={p.id} className="work-item" onClick={() => setSelected(p)}>
                  <img src={p.imageUrl} alt={p.title} loading="lazy" />
                  <div className="tile-meta">
                    <span className="tile-title">{p.title}</span>
                    <span className="tag">No. {projectNo(p)}</span>
                  </div>
                  <p className="desc">{p.description}</p>
                  {builds > 0 && (
                    <p className="tag" style={{ marginTop: '0.4rem' }}>
                      + {builds} build photo{builds === 1 ? '' : 's'}
                    </p>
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
const CatalogPage = () => (
  <>
    <section className="page-head">
      <div className="wrap page-head-grid">
        <h1>Price <em>list</em></h1>
        <p>
          Things I've built before and am always happy to build again. Prices are starting points:
          size, wood, and finish all move the number, and every one of these can be changed to fit.
        </p>
      </div>
    </section>

    <div className="wrap">
      <ul className="price-list">
        {CATALOG_ITEMS.map((item) => {
          const from = item.basePrice.endsWith('+');
          return (
            <li key={item.id} className="price-item">
              <img src={item.imageUrl} alt={item.name} loading="lazy" />
              <div>
                <h2>{item.name}</h2>
                <p className="desc">{item.description}</p>
                <ul className="specs">
                  {item.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
              <div className="price-side">
                <span className="price">
                  {from && <small>from</small>}
                  {item.basePrice.replace(/\+$/, '')}
                </span>
                <a href={mailtoWithSubject(`Quote: ${item.name}`)} className="link arrow ask">Ask about this</a>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="price-foot">
        <h2>Something <em>not on the list?</em></h2>
        <div>
          <p>Most of what I build started with someone saying "I can't find one that fits." Tell me about yours.</p>
          <Link to={NavRoute.CONTACT} className="btn">Start a project</Link>
        </div>
      </div>
    </div>
  </>
);

// --- Contact ----------------------------------------------------------------
const ContactPage = () => (
  <>
    <section className="page-head">
      <div className="wrap page-head-grid">
        <h1>Let's build <em>something.</em></h1>
        <p>Email is the best way to reach me. I usually reply within a day, often sooner.</p>
      </div>
    </section>

    <section className="contact">
      <div className="wrap contact-grid">
        <div>
          <a href={mailtoWithSubject('A project idea')} className="contact-mail">{CONTACT_EMAIL}</a>
          <div className="contact-help">
            <p>A few things that help me give you a real answer quickly:</p>
            <ul>
              <li>A photo of the space it's going in</li>
              <li>Rough measurements (a tape measure is fine)</li>
              <li>What it needs to do, and who's going to climb on it</li>
              <li>A wood or finish you like, if you already know</li>
            </ul>
          </div>
        </div>

        <aside className="contact-side">
          <dl>
            <dt className="tag">Workshop</dt>
            <dd>Mahwah, New Jersey</dd>
            <dt className="tag">Follow the builds</dt>
            <dd>
              <a className="link" href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer">Instagram</a>
              <a className="link" href={SOCIAL_LINKS.tiktok} target="_blank" rel="noreferrer">TikTok</a>
              <a className="link" href={SOCIAL_LINKS.youtube} target="_blank" rel="noreferrer">YouTube</a>
            </dd>
            <dt className="tag">Handle everywhere</dt>
            <dd>@truncwoodworks</dd>
          </dl>
          <p className="quote">"Measure ten times, cut once."</p>
        </aside>
      </div>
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

import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  ChevronDown,
  Code2,
  Layers3,
  Menu,
  MonitorSmartphone,
  MousePointer2,
  Send,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';

const services = [
  {
    n: '01',
    icon: MonitorSmartphone,
    title: 'Business websites',
    text: 'A confident online home for your business. Clear messaging, considered design and a smooth experience on every screen.',
    tags: ['Responsive design', 'Custom layouts', 'SEO foundations'],
  },
  {
    n: '02',
    icon: Code2,
    title: 'Web applications',
    text: 'Purpose-built tools that make work easier — from customer portals to internal systems and interactive platforms.',
    tags: [
      'Custom functionality',
      'Secure architecture',
      'Scalable foundations',
    ],
  },
  {
    n: '03',
    icon: Layers3,
    title: 'E-commerce',
    text: 'Make it easy for customers to discover, understand and buy what you offer with a storefront built around your products.',
    tags: ['Product catalogues', 'Checkout integration', 'Order journeys'],
  },
  {
    n: '04',
    icon: ShieldCheck,
    title: 'Maintenance & support',
    text: 'Keep your website healthy after launch with practical updates, improvements and ongoing technical care.',
    tags: ['Content updates', 'Bug fixes', 'Performance checks'],
  },
];

const projects = [
  {
    id: 'A',
    type: 'BUSINESS WEBSITE',
    title: 'A better first impression.',
    desc: 'A polished digital storefront concept for a modern local business.',
    tone: 'sand',
    mark: 'FORM / FUNCTION',
  },
  {
    id: 'B',
    type: 'WEB APPLICATION',
    title: 'Less admin. More momentum.',
    desc: 'A clean dashboard concept that turns a complicated workflow into a clear one.',
    tone: 'blue',
    mark: 'WORKFLOW / 01',
  },
  {
    id: 'C',
    type: 'E-COMMERCE',
    title: 'Made to move products.',
    desc: 'A product-led shopping experience with a focused path to checkout.',
    tone: 'lime',
    mark: 'OBJECTS / GOODS',
  },
];

const faqs = [
  [
    'What kind of businesses do you work with?',
    'From independent businesses and start-ups to established teams. The right solution starts with understanding what your business needs to achieve.',
  ],
  [
    'How much does a website cost?',
    'Every project is different. Scope, content, integrations and functionality all affect the investment. Share your requirements and we can discuss a suitable approach and quote.',
  ],
  [
    'How long does a project take?',
    'A focused business website can take a few weeks; larger applications take longer. You will get a realistic timeline once the scope is clear.',
  ],
  [
    'Can you improve an existing website?',
    'Yes. We can assess an existing site and help with redesign, performance, usability, new features or ongoing maintenance.',
  ],
  [
    'Will my website work on mobile?',
    'Responsive behaviour is part of the foundation, not an optional extra. Your site should feel considered on phones, tablets and desktops.',
  ],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    business: '',
    service: 'Business website',
    budget: 'Not sure yet',
    details: '',
  });
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const brief = `WEB SOLUTIONS — PROJECT ENQUIRY
Name: ${form.name}
Email: ${form.email}
Business: ${form.business || 'Not provided'}
Interested in: ${form.service}
Budget: ${form.budget}

Project details:
${form.details}`;

  async function copyBrief(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.details.trim()) {
      setError(
        'Please add your name, email address and a short project description.'
      );
      return;
    }
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setError('');
    } catch {
      setError(
        'Clipboard access was blocked. Please select and copy your project details manually.'
      );
    }
  }

  const update = (key: keyof typeof form, value: string) =>
    setForm(current => ({ ...current, [key]: value }));

  return (
    <div className="site-shell">
      <div className="announcement">
        <span className="live-dot" /> INDEPENDENT WEB DEVELOPMENT STUDIO{' '}
        <span className="announcement-right">
          BUILT AROUND YOUR BUSINESS <ArrowUpRight size={13} />
        </span>
      </div>
      <header className="nav-wrap">
        <a className="brand" href="#top" aria-label="Web Solutions home">
          <span className="brand-symbol">
            W<span>.</span>
          </span>
          <span>
            WEB
            <br />
            SOLUTIONS
          </span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#services" onClick={() => setMenuOpen(false)}>
            What we do
          </a>
          <a href="#work" onClick={() => setMenuOpen(false)}>
            Selected work
          </a>
          <a href="#process" onClick={() => setMenuOpen(false)}>
            Our approach
          </a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>
            FAQs
          </a>
        </nav>
        <a className="nav-cta" href="#contact">
          Start a project <ArrowUpRight size={15} />
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" />
          <div className="hero-copy">            <div className="eyebrow">
              <span>WEB DESIGN</span>
              <i /> <span>DEVELOPMENT</span>
              <i /> <span>DIGITAL THINKING</span>
            </div>
            <h1>
              Good ideas
              <br />
              deserve a <em>better</em>
              <br />
              <span className="outlined">website.</span>
            </h1>
            <p className="hero-intro">
              We design and build thoughtful digital experiences that help
              businesses look credible, work smarter and move forward.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">
                Tell us what you need <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#services">
                Explore services <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="hero-foot">
              <span>DESIGNED WITH PURPOSE.</span>
              <span>DEVELOPED WITH CARE.</span>
              <span>01 — 04</span>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Abstract graphic representing web design and development"
          >
            <div className="art-top">
              <span>WS / DIGITAL STUDIO</span>
              <span>EST. FOR WHAT'S NEXT</span>
            </div>
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-core">
              <span>W</span>
              <b>.</b>
            </div>
            <div className="art-cross cross-one" />
            <div className="art-cross cross-two" />
            <div className="art-coordinate">
              -26.2041° / 28.0473°
              <br />
              CREATIVE / TECHNICAL
            </div>
            <div className="art-bottom">
              <span>IDEA → INTERFACE</span>
              <span>SCROLL TO EXPLORE ↓</span>
            </div>
          </div>
          <div className="hero-side-note">DIGITAL, MADE USEFUL — 2026</div>
        </section>

        <section className="intro-strip">
          <span className="strip-label">THE SHORT VERSION</span>
          <p>
            Not just another website. <strong>A useful business tool,</strong>{' '}
            built to make the right impression and make the next step easier.
          </p>
          <span className="strip-index">[ 001 ]</span>
        </section>

        <section className="section services-section" id="services">
          <div className="section-head">
            <div>
              <div className="eyebrow dark-eye">01 / WHAT WE DO</div>
              <h2>
                Digital work.
                <br />
                <em>Real purpose.</em>
              </h2>
            </div>
            <p className="section-aside">
              From your first online presence to a custom platform, we bring
              design thinking and practical development together.
            </p>
          </div>
          <div className="service-list">
            {services.map(item => {
              const Icon = item.icon;
              return (
                <article className="service-row" key={item.n}>
                  <div className="service-number">{item.n}</div>
                  <div className="service-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <div className="service-main">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <div className="service-tags">
                      {item.tags.map(tag => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                  <a
                    className="round-arrow"
                    href="#contact"
                    aria-label={`Enquire about ${item.title}`}
                  >
                    <ArrowUpRight size={19} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section work-inner">
            <div className="section-head work-head">
              <div>
                <div className="eyebrow">
                  <span>02 / THE POSSIBILITIES</span>
                </div>
                <h2>
                  Built to make
                  <br />
                  <em>you stand out.</em>
                </h2>
              </div>
              <p className="section-aside">
                Every project has a different job to do. These are illustrative
                directions showing the kinds of digital experiences we can
                create.
              </p>
            </div>
            <div className="project-grid">
              {projects.map((p, i) => (
                <article className={`project-card ${p.tone}`} key={p.id}>
                  <div className="project-visual">
                    <div className="project-top">
                      <span>WS — CONCEPT 0{i + 1}</span>
                      <span>{p.type}</span>
                    </div>
                    <div className="project-display">
                      <div className="display-mark">{p.mark}</div>
                      <div className="display-lines">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="display-shape">
                        {p.id === 'A' ? (
                          <span>F</span>
                        ) : p.id === 'B' ? (
                          <Layers3 size={42} />
                        ) : (
                          <Sparkles size={42} />
                        )}
                      </div>
                      <div className="display-footer">
                        <span>DESIGN / BUILD</span>
                        <span>VIEW CONCEPT ↗</span>
                      </div>
                    </div>
                  </div>
                  <div className="project-caption">
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                    </div>
                    <span className="project-id">0{i + 1}</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="concept-note">
              <span className="live-dot" /> CONCEPT DIRECTIONS — NOT CLIENT CASE
              STUDIES
            </div>
          </div>
        </section>

        <section className="process-section section" id="process">
          <div className="section-head">
            <div>
              <div className="eyebrow dark-eye">03 / HOW WE WORK</div>
              <h2>
                Clear steps.
                <br />
                <em>No guesswork.</em>
              </h2>
            </div>
            <p className="section-aside">
              Good outcomes come from a shared understanding of the problem, the
              priorities and what success looks like.
            </p>
          </div>
          <div className="process-grid">
            <article>
              <span className="process-no">01</span>
              <div className="process-icon">
                <MousePointer2 />
              </div>
              <h3>Understand</h3>
              <p>
                We listen, ask the right questions and get clear on your goals,
                audience and requirements.
              </p>
              <span className="process-foot">THE BRIEF</span>
            </article>
            <article>
              <span className="process-no">02</span>
              <div className="process-icon">
                <Sparkles />
              </div>
              <h3>Design</h3>
              <p>
                We shape the structure and visual direction around your
                business, not a one-size-fits-all template.
              </p>
              <span className="process-foot">THE EXPERIENCE</span>
            </article>
            <article>
              <span className="process-no">03</span>
              <div className="process-icon">
                <Braces />
              </div>
              <h3>Develop</h3>
              <p>
                We build the agreed experience, check the details and make sure
                it works across screen sizes.
              </p>
              <span className="process-foot">THE BUILD</span>
            </article>
            <article>
              <span className="process-no">04</span>
              <div className="process-icon">
                <Zap />
              </div>
              <h3>Launch & grow</h3>
              <p>
                We help get your project ready to go live and identify sensible
                next steps as your needs evolve.
              </p>
              <span className="process-foot">THE NEXT CHAPTER</span>
            </article>
          </div>
        </section>

        <section className="statement">
          <div className="statement-mark">“</div>
          <p>
            Technology should make
            <br />
            business feel <em>less complicated.</em>
          </p>
          <span>THAT'S THE STANDARD WE BUILD FOR.</span>
        </section>

        <section className="faq-section section" id="faq">
          <div className="faq-heading">
            <div className="eyebrow dark-eye">04 / GOOD TO KNOW</div>
            <h2>
              A few things
              <br />
              <em>you might ask.</em>
            </h2>
            <p>
              Have a question that isn't covered here? Tell us about your
              project and we'll take it from there.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map(([q, a], i) => (
              <div
                className={openFaq === i ? 'faq-item active' : 'faq-item'}
                key={q}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span className="faq-count">0{i + 1}</span>
                  <strong>{q}</strong>
                  <ChevronDown size={18} />
                </button>
                {openFaq === i && <p>{a}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-left">
            <div className="eyebrow">
              <span>05 / YOUR NEXT MOVE</span>
            </div>
            <h2>
              Let's make
              <br />
              something <em>work.</em>
            </h2>
            <p>
              Have a project in mind, a problem to solve or just an idea taking
              shape? Start with a few details. No pressure, just a conversation.
            </p>
            <div className="contact-aside">
              <span>WEB SOLUTIONS</span>
              <span>GOOD WORK STARTS HERE ↗</span>
            </div>
          </div>
          <form className="enquiry-form" onSubmit={copyBrief}>
            <div className="form-heading">
              <span>PROJECT ENQUIRY</span>
              <span>01 — START HERE</span>
            </div>
            <div className="form-row">
              <label>
                Your name *
                <input
                  value={form.name}
                  onChange={e => update('name', e.target.value)}
                  placeholder="How should we address you?"
                />
              </label>
              <label>
                Email address *
                <input
                  type="email"
                  value={form.email}
                  onChange={e => update('email', e.target.value)}
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label>
              Business / organisation
              <input
                value={form.business}
                onChange={e => update('business', e.target.value)}
                placeholder="Your business name (optional)"
              />
            </label>
            <div className="form-row">
              <label>
                What do you need?
                <select
                  value={form.service}
                  onChange={e => update('service', e.target.value)}
                >
                  <option>Business website</option>
                  <option>Web application</option>
                  <option>E-commerce website</option>
                  <option>Website redesign</option>
                  <option>Maintenance & support</option>
                  <option>Something else</option>
                </select>
              </label>
              <label>
                Estimated budget
                <select
                  value={form.budget}
                  onChange={e => update('budget', e.target.value)}
                >
                  <option>Not sure yet</option>
                  <option>Under R5,000</option>
                  <option>R5,000 – R10,000</option>
                  <option>R10,000 – R25,000</option>
                  <option>R25,000+</option>
                </select>
              </label>
            </div>
            <label>
              Tell us a little about your project *
              <textarea
                rows={4}
                value={form.details}
                onChange={e => update('details', e.target.value)}
                placeholder="What are you looking to build? What should it help you achieve?"
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button className="button button-lime submit-button" type="submit">
              {copied
                ? 'Brief copied — ready to send'
                : 'Prepare my project enquiry'}{' '}
              {copied ? <Check size={17} /> : <Send size={16} />}
            </button>
            <p className="form-privacy">
              Your details stay in this form until you copy your enquiry. This
              demo does not transmit or store submissions.
            </p>
          </form>
        </section>
      </main>
      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-symbol">
            W<span>.</span>
          </span>
          <span>
            WEB
            <br />
            SOLUTIONS
          </span>
        </a>
        <p>
          Thoughtful websites. Useful technology.
          <br />
          Built around your business.
        </p>
        <a className="back-top" href="#top">
          BACK TO TOP <ArrowUpRight size={15} />
        </a>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} WEB SOLUTIONS</span>
          <span>INDEPENDENT BY DESIGN. PRACTICAL BY NATURE.</span>
          <span>MADE WITH INTENTION.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

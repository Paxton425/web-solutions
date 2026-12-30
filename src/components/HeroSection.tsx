import { ArrowUpRight, ArrowDownRight} from 'lucide-react';
function HeroSection(){
    return (
        <section className="hero">
          <div className="hero-grid" />
          <div className="hero-copy">            
            <div className="eyebrow">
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
    )
}

export default HeroSection;
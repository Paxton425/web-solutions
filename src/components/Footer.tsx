import { ArrowUpRight } from 'lucide-react';

function Footer(){
    return (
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
    );
}

export default Footer;
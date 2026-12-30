import { useState } from "react";
import { ArrowUpRight, X, Menu } from "lucide-react";

import './Header.css';

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <>
            <div className="announcement">
                <span className="live-dot" /> INDEPENDENT WEB DEVELOPMENT STUDIO{" "}
                <span className="announcement-right">
                    BUILT AROUND YOUR BUSINESS <ArrowUpRight size={13} />
                </span>
            </div>

            <header className="nav-wrap">
                <a
                    className="brand"
                    href="#top"
                    aria-label="Web Solutions home"
                >
                    <span className="brand-symbol">
                        W<span>.</span>
                    </span>
                    <span>
                        WEB
                        <br />
                        SOLUTIONS
                    </span>
                </a>
                <nav className={menuOpen ? "nav-links open" : "nav-links"}>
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
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                >
                    {menuOpen ? <X /> : <Menu />}
                </button>
            </header>
        </>
    );
}

export default Header;

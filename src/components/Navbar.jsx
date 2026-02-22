import { useState, useEffect } from 'react'

const NAV_LINKS = ['about', 'skills', 'projects', 'contact']

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handler)
        return () => window.removeEventListener('scroll', handler)
    }, [])

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        setMenuOpen(false)
    }

    return (
        <>
            <nav className="navbar" style={{ boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.4)' : 'none' }}>
                <div className="navbar-logo">
                    <span>~/</span>vineetsev
                </div>

                {/* Desktop links */}
                <ul className="navbar-links">
                    {NAV_LINKS.map(s => (
                        <li key={s}>
                            <a href={`#${s}`} onClick={(e) => { e.preventDefault(); scrollTo(s) }}>
                                {s}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Hamburger button (mobile only) */}
                <button
                    className={`nav-hamburger${menuOpen ? ' open' : ''}`}
                    onClick={() => setMenuOpen(o => !o)}
                    aria-label="Toggle menu"
                >
                    <span />
                    <span />
                    <span />
                </button>
            </nav>

            {/* Mobile drawer */}
            {menuOpen && (
                <div className="nav-mobile-drawer" onClick={() => setMenuOpen(false)}>
                    <div className="nav-mobile-menu" onClick={e => e.stopPropagation()}>
                        {NAV_LINKS.map(s => (
                            <a
                                key={s}
                                href={`#${s}`}
                                className="nav-mobile-link"
                                onClick={(e) => { e.preventDefault(); scrollTo(s) }}
                            >
                                {s}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </>
    )
}

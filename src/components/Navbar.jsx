import { useState, useEffect } from 'react'

const ROLES = ['REST API Engineer', 'Spring Boot Dev', 'Backend Builder', 'API Architect']

export default function Navbar({ activeSection }) {
    const [roleIdx, setRoleIdx] = useState(0)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIdx(i => (i + 1) % ROLES.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handler)
        return () => window.removeEventListener('scroll', handler)
    }, [])

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <nav className="navbar" style={{ boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.4)' : 'none' }}>
            <div className="navbar-logo">
                <span>~/</span>vineetsev
            </div>
            <ul className="navbar-links">
                {['about', 'skills', 'projects', 'contact'].map(s => (
                    <li key={s}>
                        <a href={`#${s}`} onClick={(e) => { e.preventDefault(); scrollTo(s) }}>
                            {s}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

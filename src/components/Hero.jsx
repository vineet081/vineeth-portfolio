import { useState, useEffect } from 'react'

const ROLES = ['REST API Engineer', 'Spring Boot Developer', 'Backend Engineer', 'API Architect']

export default function Hero() {
    const [displayed, setDisplayed] = useState('')
    const [roleIdx, setRoleIdx] = useState(0)
    const [typing, setTyping] = useState(true)

    useEffect(() => {
        const role = ROLES[roleIdx]
        let timer

        if (typing) {
            if (displayed.length < role.length) {
                timer = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 60)
            } else {
                timer = setTimeout(() => setTyping(false), 2000)
            }
        } else {
            if (displayed.length > 0) {
                timer = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
            } else {
                setRoleIdx(i => (i + 1) % ROLES.length)
                setTyping(true)
            }
        }
        return () => clearTimeout(timer)
    }, [displayed, typing, roleIdx])

    const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

    return (
        <section className="hero" id="home">
            <div className="container">
                <div className="hero-tag">Java Backend Developer</div>
                <h1 className="hero-name">Vineeth<br />Soudri.</h1>
                <div className="hero-role">
                    {displayed}<span className="cursor" />
                </div>
                <p className="hero-desc">
                    I write backend systems with Spring Boot — clean, testable, and
                    built for the long run. Currently experimenting with AI integration
                    in real-world production APIs.
                </p>
                <div className="hero-actions">
                    <button className="btn-primary" onClick={() => scrollTo('projects')}>
                        See my work
                    </button>
                    <a className="btn-ghost" href="/resume.pdf" target="_blank" rel="noreferrer">
                        Resume ↗
                    </a>
                </div>
                <div className="hero-arch">btw i use arch <span>🐧</span></div>
            </div>
        </section>
    )
}

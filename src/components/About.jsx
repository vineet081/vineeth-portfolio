const stats = [
    { num: '4+', label: 'projects shipped' },
    { num: '2+', label: 'years coding' },
    { num: 'Arch', label: 'linux btw' },
    { num: '1st', label: 'preference: backend' },
]

export default function About() {
    return (
        <section id="about">
            <div className="container">
                <div className="section-label">About</div>
                <h2 className="section-title">Who I am</h2>

                <div className="about-layout">
                    {/* Bio Card */}
                    <div className="about-card">
                        <div className="about-card-name">Vineet</div>
                        <div className="about-card-role">// backend engineer</div>
                        <p className="about-card-bio">
                            I specialise in building backend systems that are clean, scalable,
                            and actually maintainable. Java and Spring Boot are my tools of choice —
                            I care about architecture and reliability, not just shipping features.
                            Outside of coding, I spend time automating repetitive workflows to
                            eliminate grunt work entirely. I run Arch Linux as my daily driver,
                            which means I've broken my system enough times to learn how it really works.
                        </p>
                        <div className="about-stats">
                            {stats.map(s => (
                                <div className="stat-box" key={s.label}>
                                    <div className="stat-num">{s.num}</div>
                                    <div className="stat-label">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Pixel Tux Panel */}
                    <div className="about-ascii-panel">
                        <img
                            src="/tux.png"
                            alt="Tux — Linux mascot"
                            className="about-tux-img"
                        />
                        <div className="about-ascii-badge">
                            <img
                                src="https://cdn.simpleicons.org/archlinux/1793d1"
                                alt="Arch Linux"
                                width={15}
                                height={15}
                            />
                            <span>btw i use arch</span>
                        </div>
                        <div className="about-ascii-label">vineet@archlinux</div>
                    </div>
                </div>
            </div>
        </section>
    )
}

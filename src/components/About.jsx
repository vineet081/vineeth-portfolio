import Terminal from './Terminal'

const stats = [
    { num: '4+', label: 'projects shipped' },
    { num: '2+', label: 'years coding' },
    { num: '∞', label: 'coffees consumed' },
    { num: '1st', label: 'preference: backend' },
]

export default function About() {
    return (
        <section id="about">
            <div className="container">
                <div className="section-label">About</div>
                <h2 className="section-title">Who I am</h2>

                <div className="about-grid">
                    {/* Bio Card */}
                    <div className="about-card">
                        <div className="about-card-name">Vineet</div>
                        <div className="about-card-role">// backend engineer</div>
                        <p className="about-card-bio">
                            I build APIs that hold up under load and don't break at 2am.
                            My stack is Java + Spring Boot, and I care about architecture,
                            not just making things work. I also tinker with AI integrations
                            and enjoy working on side projects that solve real problems.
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

                    {/* Terminal */}
                    <Terminal />
                </div>
            </div>
        </section>
    )
}

const WHOAMI_ROWS = [
    { label: 'user', value: 'vineet', color: 'green' },
    { label: 'role', value: 'backend engineer', color: 'amber' },
    { label: 'os', value: 'Arch Linux x86_64', color: '' },
    { label: 'shell', value: 'zsh 5.9', color: '' },
    { label: 'editor', value: 'vs code + neovim', color: '' },
    { label: 'lang', value: 'Java · Spring Boot · SQL', color: '' },
    { label: 'focus', value: 'backend · APIs · systems', color: '' },
    { label: 'uptime', value: '2+ years coding', color: 'dim' },
]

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

                    {/* Neofetch-style whoami terminal box */}
                    <div className="whoami-panel">
                        <div className="whoami-titlebar">
                            <div className="whoami-dot close" />
                            <div className="whoami-dot min" />
                            <div className="whoami-dot max" />
                            <span className="whoami-titlebar-text">vineet@archlinux — zsh</span>
                        </div>

                        <div className="whoami-body">
                            {/* prompt line */}
                            <div className="whoami-cmd-line">
                                <span className="whoami-prompt">›</span>
                                <span className="whoami-cmd"> whoami</span>
                            </div>

                            {/* ascii art logo area */}
                            <pre className="whoami-ascii">{`  ██╗   ██╗
  ██║   ██║
  ╚██╗ ██╔╝
   ╚████╔╝ 
    ╚═══╝  `}</pre>

                            <div className="whoami-header-line">
                                <span className="whoami-hl-user">vineet</span>
                                <span className="whoami-hl-at">@</span>
                                <span className="whoami-hl-host">archlinux</span>
                            </div>
                            <div className="whoami-separator">{'─'.repeat(24)}</div>

                            {WHOAMI_ROWS.map(r => (
                                <div className="whoami-row" key={r.label}>
                                    <span className="whoami-key">{r.label}</span>
                                    <span className="whoami-colon">: </span>
                                    <span className={`whoami-val ${r.color}`}>{r.value}</span>
                                </div>
                            ))}

                            <div className="whoami-separator" style={{ marginTop: 12 }}>{'─'.repeat(24)}</div>
                            <div className="whoami-palette">
                                {['#ff5f57', '#febc2e', '#28c840', '#1793d1', '#e8a048', '#4ec994', '#e8e4df', '#888480'].map(c => (
                                    <span key={c} className="whoami-color-dot" style={{ background: c }} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

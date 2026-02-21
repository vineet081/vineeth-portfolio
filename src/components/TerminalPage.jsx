import Terminal from './Terminal'

export default function TerminalPage() {
    return (
        <section id="terminal">
            <div className="container">
                <div className="section-label">Terminal</div>
                <h2 className="section-title">~/terminal</h2>
                <Terminal fullPage />
            </div>
        </section>
    )
}

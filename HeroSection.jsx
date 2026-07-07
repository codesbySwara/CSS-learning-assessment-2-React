import elephantImg from '../assets/elephant.png';

export default function HeroSection() {
    return (
        <main className="hero-grid">

            <div className="work-panel">
                <p className="work-index">/01</p>
                <div className="work-divider"></div>
                <h2>Work Collection</h2>
                <a href="#">Active Collection</a>
                <a href="#">Travel Collection</a>
            </div>

            <div className="hero-image">
                <img src={elephantImg} alt="3D rendered gray elephant model" />
            </div>

            <div className="hero-content">
                <span className="badge">🚶 Explore 3D Art Creations</span>
                <h1>Shape the Future with Artoo</h1>
                <p>
                    Dive into a collection of stunning 3D models and designs crafted
                    with Artoo software, tailored for the modern digital artist.
                </p>
                <a href="#" className="cta-btn">Start work</a>
            </div>

        </main>
    );
}

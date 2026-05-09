
function HeroSection() {
  return (
    <section className="hero">

      <div className="container hero-wrapper">

        <div className="hero-left">
          <h1>
            Build Premium Modern Websites With React
          </h1>

          <p>
            Production-ready architecture with reusable components,
            responsive UI, animations, and scalable systems.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Get Started
            </button>

            <button className="secondary-btn">
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-card">
            <h3>Production Ready UI</h3>

            <p>
              Responsive + scalable + reusable architecture.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default HeroSection;
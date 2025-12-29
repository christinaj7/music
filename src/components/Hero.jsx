import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="mountain-background">
        <div className="stars-layer"></div>
        <div className="mountains-layer">
          <div className="mountain mountain-1"></div>
          <div className="mountain mountain-2"></div>
          <div className="mountain mountain-3"></div>
          <div className="mountain mountain-4"></div>
        </div>
      </div>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-headline">
            <span className="headline-top">LET'S RESCUE FOOD</span>
            <span className="headline-main">TOGETHER</span>
          </h1>
          <div className="hero-buttons">
            <button className="cta-button">EXPLORE FOOD</button>
            <button className="cta-button">JOIN US</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

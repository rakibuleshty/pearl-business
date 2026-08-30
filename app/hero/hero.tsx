import "./hero.css"

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-content-header">
        <div className="hero-title">
          Discover the world of business
        </div>
        <div className="hero-description">
          Experience, accountability and innovation - all of which is reflected in the quality of our results.
        </div>
        <div className="hero-button-header">
          <a href="/" className="hero-button-one">
            Read More
          </a>
          <a href="/" className="hero-button-two">
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}

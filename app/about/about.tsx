import "./about.css"

export default function About() {
    return (
        <div className="about">
            <h3 className="about-title">Discover the world of Business</h3>
            <div className="about-description-box">
                <h4 className="about-description">We consider all the drivers of change from the ground up and we'll motivate you to make the change.</h4>
            </div>
            <div className="infobox">
                <a className="infobox-box">
                    <img src="/infobox1-500x335.jpg" alt="Infobox One" className="infobox-image" />
                    <div className="infobox-card">
                        <h3 className="infobox-title">About Company</h3>
                        <p className="infobox-description">17 years of experience helping people to find the best solutions.</p>
                        <span className="infobox-span">Read More</span>
                    </div>
                </a>
                <a className="infobox-box">
                    <img src="/infobox2-500x335.jpg" alt="Infobox Two" className="infobox-image" />
                    <div className="infobox-card">
                        <h3 className="infobox-title">Our Mission</h3>
                        <p className="infobox-description">Reducing risk and enhancing housing finance market liquidity.</p>
                        <span className="infobox-span">Read More</span>
                    </div>
                </a>
            </div>
        </div>
    );
}
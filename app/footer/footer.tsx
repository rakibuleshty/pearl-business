import "./footer.css"

export default function Footer() {
    return (
        <div className="footer">
            <div className="footer-box-one">
                <span>Copyright ©</span>
                <span>2026</span>
                <span><a>Pearl</a> Multipurpose WordPress Theme by StylemixThemes.</span>
            </div>
            <div className="footer-box-two">
                <a href="/"><img src="linkedin.png" className="icon" /></a>
                <a href="/"><img src="google-plus.png" className="icon" /></a>
                <a href="/"><img src="twitter.png" className="icon" /></a>
                <a href="/"><img src="facebook.png" className="icon" /></a>
            </div>
        </div>
    );
}
import logo from './assets/white-logo.png';
function Footer() {
    return (
        <section>
            <div className="footer">
                <div className="footer-cols">
                    <div className="footer-col">
                        <img src={logo} alt="" />
                        <p>Making the world a better place through
                            <br />
                            constructing elegant hierarchies.
                        </p>
                        <span>Designed and Developed by UIdeck</span>
                    </div>
                    <div className="footer-col">
                        <h3>Solutions</h3>
                        <ul>
                            <li><a href="#">Marketing</a></li>
                            <li><a href="#">Analytics</a></li>
                            <li><a href="#">Commerce</a></li>
                            <li><a href="#">Insights</a></li>
                            <li><a href="#">Promotion</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h3>Solutions</h3>
                        <ul>
                            <li><a href="#">Marketing</a></li>
                            <li><a href="#">Analytics</a></li>
                            <li><a href="#">Commerce</a></li>
                            <li><a href="#">Insights</a></li>
                            <li><a href="#">Promotion</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h3>Solutions</h3>
                        <ul>
                            <li><a href="#">Marketing</a></li>
                            <li><a href="#">Analytics</a></li>
                            <li><a href="#">Commerce</a></li>
                            <li><a href="#">Insights</a></li>
                            <li><a href="#">Promotion</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h3>Solutions</h3>
                        <ul>
                            <li><a href="#">Marketing</a></li>
                            <li><a href="#">Analytics</a></li>
                            <li><a href="#">Commerce</a></li>
                            <li><a href="#">Insights</a></li>
                            <li><a href="#">Promotion</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-container">
                    <div className="footer-text">
                        <h2>Subscribe to our newsletter</h2>
                        <p>The latest news, articles, and resources, sent to your inbox weekly.</p>
                    </div>
                    <div className="footer-form">
                        <input type="email" placeholder="Your email address" className="input" />
                        <button className="footer-btn">Subscribe</button>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default Footer;
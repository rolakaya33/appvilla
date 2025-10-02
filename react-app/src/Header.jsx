import logo from './assets/white-logo.png';

function Header() {
    return (
        <section>
            <div className="header">
                <img src={logo} alt="" className='logo' />
                <nav className="navbar">
                    <ul className="nav-ul">
                        <li><a href="#" className="nav-li">Home</a></li>
                        <li><a href="#features" className="nav-li">Features</a></li>
                        <li><a href="#overview" className="nav-li">Overview</a></li>
                        <li><a href="#pricing" className="nav-li">Pricing</a></li>
                        <li><a href="#team" className="nav-li">Team</a></li>
                        <li><a href="#blog" className="nav-li">Blog</a></li>
                        <li><a href="#contact" className="nav-li">Contact</a></li>
                    </ul>
                </nav>
                <a href="#" className="nav-btn">Get It Now</a>

            </div>

        </section>

    );
}
export default Header;
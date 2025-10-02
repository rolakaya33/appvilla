import app from './assets/app-ss1.png';
import app2 from './assets/app-ss2.png';
function Overview() {
    return (
        <section id='overview'>
            <div className="application">
                <div className="application-text">
                    <div className="bg"></div>
                    <h1>1,25,000 Customers Using The
                        <br />
                        Application!
                    </h1>
                    <p>Collaborate over projects with your team and clients optimised for mobile and tablet don't
                        <br />
                        let slow page speeds drive our innovative platform empowers anyone to convert clicks
                        <br />
                        ou'll publish your first landing page in minutes.
                    </p>
                    <a href="#" className="app-btn">Get Started</a>
                </div>
                <div className="application-img">
                    <img src={app} alt="" className="app-img" />
                </div>
            </div>

            <div className="application">
                <div className="application-img">
                    <img src={app2} alt="" className="app-img" />
                </div>
                <div className="application-text">
                    <div className="bg"></div>
                    <h1>Seamless Loyalty
                    </h1>
                    <p>Collaborate over projects with your team and clients optimised for mobile and tablet don't
                        <br />
                        let slow page speeds drive our innovative platform empowers anyone to convert clicks
                        <br />
                        ou'll publish your first landing page in minutes.
                    </p>
                    <a href="#" className="app-btn">Get Started</a>
                </div>

            </div>
            <div className='planets'>
                <h1>Trusted by developers from over 80 planets</h1>
                <p>There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                <div className='planets-col'>
                    <div className='col'>
                        <h2>100%</h2>
                        <p>satisfaction</p>
                    </div>
                    <div className='col'>
                        <h2>120K</h2>
                        <p>Happy Users</p>
                    </div>
                    <div className='col'>
                        <h2>125k+</h2>
                        <p> Downloads</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default Overview;
import team1 from "./assets/team1.jpg";
import team2 from "./assets/team2.jpg";
import team3 from "./assets/team3.jpg";
import ayroLogo from "./assets/brand2.png";
import ayro from "./assets/testi1.jpg";
import point from "./assets/testi-patern.png";
function Team() {
  return (
    <>
      <section id="pricing" >
        <div className="feature-title">
          <h3>Team</h3>
          <h1>Meat our team
          </h1>
          <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered
            <br />
            alteration in some form.
          </p>
        </div>
        <div className="team-cards">
          <div className="team-card">
            <img src={team1} alt="team1" className="team-img" />
            <a href="#">Leonard Krasner</a>
            <h5>Senior Designer</h5>
          </div>

          <div className="team-card">
            <img src={team2} alt="team1" className="team-img" />
            <a href="#">Leonard Krasner</a>
            <h5>Senior Designer</h5>
          </div>

          <div className="team-card">
            <img src={team3} alt="team1" className="team-img" />
            <a href="#">Leonard Krasner</a>
            <h5>Senior Designer</h5>
          </div>
        </div>
      </section>
      <div className="ayro">
        <img src={point} alt="" className="point1" />
        <img src={point} alt="" className="point2" />
        <div className=" ayro-text">
          <img src={ayroLogo} alt="ayro" className="ayro-logo" />
          <p>"It is a long established fact that a reader will be distracted by the
            <br />
            readable content of a page when looking at its layout. The point of
            <br />
            using Lorem Ipsum is that it has"
          </p>
          <img src={ayro} alt="" className="ayro-img" />
          <h5>Musharof Chowdhury</h5>
          <p className="small-p">CEO - Ayro UI</p>
          <div className="ayro-btn">
            <button></button>
            <button></button>
            <button></button>
          </div>
        </div>
      </div>
      <div className='planets'>
        <h1>Install Appvilla and Start Using</h1>
        <p>There are many variations of passages of Lorem Ipsum available, but the majority have
          <br />
          suffered alteration in some form, by injected humour, or randomised words which don't look
          <br />
          even slightly believable.</p>
        <div className='using-btn'>
          <a href="#" className='btn-1'>App Store</a>
          <a href="#" className='btn-2'>Google Play</a>
        </div>
      </div>
    </>
  );
}
export default Team;
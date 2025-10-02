import hero from './assets/phone.png';
function Hero() {
  return (
    <section>
      <div className='hero'>
        <div className='hero-text'>
          <h1>A powerful app for your
            <br />
            business.
          </h1>
          <p>From open source to pro services, Piqes helps you to build,
            <br />
            deploy, test, and monitor apps.
          </p>
          <div className='hero-btn'>
            <a href="#" className='btn-1'>App Store</a>
            <a href="#" className='btn-2'>Google Play</a>
          </div>
        </div>
        <div className='hero-img'>
          <img src={hero} alt="hero" className='hero-img' />
        </div>
      </div>
    </section>
  );
}
export default Hero;
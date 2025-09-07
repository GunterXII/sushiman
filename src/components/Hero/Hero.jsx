import React from 'react'
import sushi1 from "../../assets/assets/sushi-1.png"
import "./Hero.css"
import play from "../../assets/assets/play-circle.svg"
import user from "../../assets/assets/user.png"

const Hero = () => {
  return (
    <section className='hero'>
      <div className='hero-image'>
        <img src={sushi1} alt="sushi" data-aos="fade-up"/>
        <h2 data-aos="fade-up">
          日 <br />
          本 <br />
          食
        </h2>
        <div className="hero-image__overlay"></div>
      </div>

      <div className="hero-content">
        <div className="hero-content-info" data-aos="fade-left">
          <h1>Assapora il gusto del cibo giapponese</h1>
          <p>Assapora i piatti giapponesi più popolari, ovunque e in qualsiasi momento</p>
          <div className="hero-content__buttons">
            <button className='hero-content__order-button'>Ordina ora</button>
            <button className='hero-content__play-button'>
              <img src={play} alt="icona play" />
              Come ordinare
            </button>
          </div>
        </div>

        <div className="hero-content__testimonial" data-aos="fade-up">
          <div className='hero-content__customer flex-center'>
            <h4>24<span>k+</span></h4>
            <p>Clienti felici</p>
          </div>
          <div className="hero-content__review">
            <img src={user} alt="utente" />
            <p>"Questo è il miglior servizio di consegna di cibo giapponese mai esistito."</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

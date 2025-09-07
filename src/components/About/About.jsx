import React from 'react'
import sushi3 from "../../assets/assets/sushi-3.png"
import sushi2 from "../../assets/assets/sushi-2.png"
import arrowUp from "../../assets/assets/arrow-up-right.svg"
import "./About.css"

const About = () => {
  return (
    <section id='about' className='about'>
      <div className="about__image">
        <div className="about__image-sushi3">
            <img src={sushi3} alt="" data-aos="fade-right"/>
        </div>
        <button className='about__button'>
          Scopri di più <img src={arrowUp} alt="" />
        </button>
        <div className="about__image-sushi2">
            <img src={sushi2} alt="" data-aos="fade-right"/>
        </div>
      </div>

      <div className="about__content" data-aos="fade-left">
        <p className='sushi__subtitle'>Chi siamo / 私たちに関しては</p>
        <h3 className='sushi__title'>
          La nostra missione è portare i veri sapori giapponesi fino a te.
        </h3>
        <p className='sushi__description'>
          Continueremo a offrire l’esperienza dell’Omotenashi, la filosofia
          giapponese dell’ospitalità, attraverso lo shopping e la ristorazione
          per i nostri clienti.
        </p>
      </div>
    </section>
  )
}

export default About

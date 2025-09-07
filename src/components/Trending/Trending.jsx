import React from 'react'
import "./Trending.css"
import check from "../../assets/assets/check.svg"
import sushi5 from "../../assets/assets/sushi-5.png"
import arrowVertical from "../../assets/assets/arrow-vertical.svg"
import arrowHorizontal from "../../assets/assets/arrow-horizontal.svg"
import sushi4 from "../../assets/assets/sushi-4.png"

const Trending = () => {
  return (
    <section className="trending" id="food">
    
      {/* Sezione Sushi */}
      <section className="trending-sushi">
        <div className="trending__content" data-aos="fade-right">
          <p className="sushi__subtitle">Tendenze / トレンド</p>
          <h3 className="sushi__title">Sushi Giapponese</h3>
          <p className="sushi__description">
            Assapora il gusto dei Sushi più deliziosi qui.
          </p>

          <ul className="trending__list flex-between">
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Make Sushi</p></li>
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Nigiri</p></li>
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Oshizushi</p></li>
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Temaki</p></li>
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Uramaki</p></li>
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Inari</p></li>
          </ul>
        </div>

        <div className="trending__image flex-center">
          <img src={sushi5} alt="sushi-5" data-aos="fade-left" />

          <div className="trending__arrow trending__arrow-left">
            <img src={arrowVertical} alt="arrow-vertical" />
          </div>

          <div className="trending__arrow trending__arrow-bottom">
            <img src={arrowHorizontal} alt="arrow-horizontal" />
          </div>
        </div>
      </section>

      <div className="trending__discover" data-aos="zoom-in">
        <p>Scopri</p>
      </div>
      
      {/* Sezione Bevande */}
      <section className="trending-drink">
        <div className="trending__image flex-center">
          <img src={sushi4} alt="sushi-4" data-aos="fade-right" />

          <div className="trending__arrow trending__arrow-top">
            <img src={arrowHorizontal} alt="arrow-horizontal" />
          </div>

          <div className="trending__arrow trending__arrow-right">
            <img src={arrowVertical} alt="arrow-vertical" />
          </div>
        </div>

        <div className="trending__content" data-aos="fade-left">
          <p className="sushi__subtitle">Tendenze / トレンド</p>
          <h3 className="sushi__title">Bevande Giapponesi</h3>
          <p className="sushi__description">
            Assapora il gusto delle bevande giapponesi più deliziose.
          </p>

          <ul className="trending__list flex-between">
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Oruncha</p></li>
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Ofukucha</p></li>
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Sakura Tea</p></li>
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Kombu-cha</p></li>
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Aojiru</p></li>
            <li><div className="trending__icon flex-center"><img src={check} alt="check" /></div><p>Mugicha</p></li>
          </ul>
        </div>
      </section>
    
    </section>
  )
}

export default Trending

import React from 'react'
import "./PopularFood.css"
import sushi9 from "../../assets/assets/sushi-9.png"
import sushi8 from "../../assets/assets/sushi-8.png"
import sushi7 from "../../assets/assets/sushi-7.png"
import sushi6 from "../../assets/assets/sushi-6.png"
import sushi12 from "../../assets/assets/sushi-12.png"
import star from "../../assets/assets/star.svg"
import sushi11 from "../../assets/assets/sushi-11.png"
import sushi10 from "../../assets/assets/sushi-10.png"
import arrowR from "../../assets/assets/arrow-right.svg"

const PopularFood = () => {
  return (
    <section className="popular-foods" id="menu">
      <h2 className="popular-foods__title" data-aos="flip-up">
        Cibi Popolari / 人気
      </h2>

      <div className="popular-foods__filters sushi__hide-scrollbar" data-aos="fade-up">
        <button className="popular-foods__filter-btn active">Tutti</button>
        <button className="popular-foods__filter-btn">
          <img src={sushi9} alt="sushi-9" />
          Sushi
        </button>
        <button className="popular-foods__filter-btn">
          <img src={sushi8} alt="sushi-8" />
          Ramen
        </button>
        <button className="popular-foods__filter-btn">
          <img src={sushi7} alt="sushi-7" />
          Udon
        </button>
        <button className="popular-foods__filter-btn">
          <img src={sushi6} alt="sushi-6" />
          Dango
        </button>
        <button className="popular-foods__filter-btn">Altri</button>
      </div>

      <div className="popular-foods__catalogue" data-aos="fade-up">
        <article className="popular-foods__card">
          <img className="popular-foods__card-image" src={sushi12} alt="sushi-12" />
          <h4 className="popular-foods__card-title">Sushi al Formaggio</h4>

          <div className="popular-foods__card-details flex-between">
            <div className="popular-foods__card-rating">
              <img src={star} alt="stella" />
              <p>4.8</p>
            </div>

            <p className="popular-foods__card-price">€21.00</p>
          </div>
        </article>

        <article className="popular-foods__card active-card">
          <img className="popular-foods__card-image" src={sushi11} alt="sushi-11" />
          <h4 className="popular-foods__card-title">Sushi Originale</h4>

          <div className="popular-foods__card-details flex-between">
            <div className="popular-foods__card-rating">
              <img src={star} alt="stella" />
              <p>4.8</p>
            </div>

            <p className="popular-foods__card-price">€21.00</p>
          </div>
        </article>

        <article className="popular-foods__card">
          <img className="popular-foods__card-image" src={sushi10} alt="sushi-10" />
          <h4 className="popular-foods__card-title">Ramen Leggendario</h4>

          <div className="popular-foods__card-details flex-between">
            <div className="popular-foods__card-rating">
              <img src={star} alt="stella" />
              <p>4.8</p>
            </div>

            <p className="popular-foods__card-price">€21.00</p>
          </div>
        </article>
      </div>

      <button className="popular-foods__button">
        Esplora il Menu
        <img src={arrowR} alt="freccia-destra" />
      </button>
    </section>
  )
}

export default PopularFood

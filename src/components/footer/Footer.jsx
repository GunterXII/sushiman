import React from 'react'
import "./Footer.css"
import fb from "../../assets/assets/facebook.svg"
import ig from "../../assets/assets/instagram.svg"
import tw from "../../assets/assets/twitter.svg"

const Footer = () => {
  return (
    <footer className="footer flex-between">
      <h3 className="footer__logo"><span>Sushi</span>man</h3>

      <ul className="footer__nav">
        <li>
          <a href="#menu">Menu</a>
        </li>
        <li>
          <a href="#food">Cibo</a>
        </li>
        <li>
          <a href="#services">Servizi</a>
        </li>
        <li>
          <a href="#about-us">Chi siamo</a>
        </li>
      </ul>

      <ul className="footer__social">
        <li className="flex-center">
          <img src={fb} alt="facebook" />
        </li>
        <li className="flex-center">
          <img src={tw} alt="twitter" />
        </li>
        <li className="flex-center">
          <img src={ig} alt="instagram" />
        </li>
      </ul>
    </footer>
  )
}

export default Footer

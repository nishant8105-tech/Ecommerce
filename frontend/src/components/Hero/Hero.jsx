import React from 'react'
import styles from './Hero.module.css'
import hand_icon from '../../assets/Frontend_Assets/hand_icon.png'
import arrow_icon from '../../assets/Frontend_Assets/arrow.png'
import hero_image from '../../assets/Frontend_Assets/hero_image.png'

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroLeft}>
        <h2>New Arrivals Only</h2>
        <div>
          <div className={styles.heroHandIcon}>
            <p>new</p>
            <img src={hand_icon} alt="New arrivals indicator" />
            <p>collections</p>
            <p>for everyone</p>
          </div>
          <div className={styles.heroLatestBtn}>
            <div>latest collection</div>
            <img src={arrow_icon} alt="Navigate to collection" />
          </div>
        </div>
      </div>
      <div className={styles.heroRight}>
        <img src={hero_image} alt="Hero product showcase" />
      </div>
    </section>
  )
}

export default Hero

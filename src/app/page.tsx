'use client'
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./page.module.css";
import { useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPerson, faPlaneCircleCheck, faBus, faHotel } from "@fortawesome/free-solid-svg-icons";
import Carousel from "./components/Carousel/Carousel";
import Footer from "./components/Footer/Footer";
import Link from "next/link";

export default function Home() {

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  const path = process.env.NODE_ENV === 'production' ? '/Georgian' : ''

  const Data = [
    {
      icon: faPerson,
      title: "Guides",
      des: "Experienced guides ready to show you the hidden gems and rich culture of Georgia."
    },
    {
      icon: faPlaneCircleCheck,
      title: "Flights",
      des: "Enjoy smooth flights from Turkey to Georgia and start your adventure effortlessly."
    },
    {
      icon: faBus,
      title: "Transfers",
      des: "Comfortable and hassle-free transfers from the airport directly to your hotel."
    },
    {
      icon: faHotel,
      title: "Hotels",
      des: "Stay in comfortable accommodations with two-person rooms, including delicious breakfasts."
    }
  ]

  return (

    <>
      <div className={styles.containerOne}
        style={{ backgroundImage: `url(${path}/home-images/bg6.jpg)` }}
      >
        <div className={styles.componentTwo}>
          <Navbar />
        </div>

        <div className={styles.componentOne}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>Tour Georgia with Us</h1>
            <p className={styles.heroSubtitle}>
              Explore the best destinations and experiences across Georgia
            </p>
            <Link href="/book"
            style={{color: "white", textDecoration: "none"}}
            className={styles.button1}
            >Book Tour</Link>
          </div>
        </div>
      </div>

      <div className={styles.containerTwo}>
        <h1>ABOUT THE TOUR</h1>

        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.text}>
              <h3>Days 1-3</h3>
              <h2>Tbilisi</h2>
              <p>Start your journey in Tbilisi stroll through the Old Town, discover Narikala Fortress, and enjoy the vibrant city life.</p>
            </div>
            <div className={styles.image}>
              <img src={`${path}/home-images/tbilisi.jpg`} alt="Tbilisi" />
            </div>
          </div>

          <div className={styles.timelineItem}>
            <div className={styles.text}>
              <h3>Days 4-6</h3>
              <h2>Signagi</h2>
              <p>Walk the charming streets of Signagi, Georgia “City of Love,” overlooking the stunning Alazani Valley.</p>
            </div>
            <div className={styles.image}>
              <img src={`${path}/home-images/signagi.jpg`} alt="Signagi" />
            </div>
          </div>

          <div className={styles.timelineItem}>
            <div className={styles.text}>
              <h3>Days 7-9</h3>
              <h2>Kazbegi</h2>
              <p>Finish your journey in Kazbegi — explore the majestic Caucasus Mountains and visit Gergeti Trinity Church.</p>
            </div>
            <div className={styles.image}>
              <img src={`${path}/home-images/yazbegi.jpg`} alt="Kazbegi" />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.containerThree}>
        <h1>WHAT'S INCLUDED</h1>
        <div className={styles.componentThree}>
          {Data.map((i, k) => (
            <div className={styles.card} key={k}>
              <div className={styles.div}>
                {i.icon && <FontAwesomeIcon icon={i.icon} />}
                <h6>{i.title}</h6>
              </div>
              <p>{i.des}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.containerFour}>
        <h1>GALLERY</h1>
      </div>

      <Carousel />

      <Footer />

    </>
  );
}

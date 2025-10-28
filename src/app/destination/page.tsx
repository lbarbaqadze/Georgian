'use client'
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./page.module.css"
import Navbar from "../components/Navbar/Navbar"
import Footer from "../components/Footer/Footer";
import { useEffect } from "react";


export default function Home() {

    useEffect(() => {
        import("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    const path = process.env.NODE_ENV === 'production' ? '/Georgian' : ''

    const cards = [
        {
            img: `${path}/destination-images/tbilisi.jpg`,
            title: 'Tbilisi — The City That Never Sleeps',
            location: 'Tbilisi',
            duration: '2-3 days',
            text: 'Discover the heart of Georgia — a mix of ancient streets, sulfur baths, and modern architecture. A perfect harmony of tradition and innovation.',
        },
        {
            img: `${path}/destination-images/svaneti.webp`,
            title: 'Svaneti — The Land of Towers',
            location: 'Mestia',
            duration: '4-5 days',
            text: 'Nestled among the Caucasus Mountains, Svaneti offers breathtaking views, ancient towers, and a glimpse into Georgias untouched traditions.',
        },
        {
            img: `${path}/destination-images/batumi.jpeg`,
            title: 'Batumi — Pearl of the Black Sea',
            location: 'Adjara',
            duration: '3-4 days',
            text: 'A vibrant seaside city where the mountains meet the sea. Enjoy palm-lined boulevards, stunning sunsets, and the charm of Georgias coast.',
        },
        {
            img: `${path}/destination-images/kazbegi.jpg`,
            title: 'Kazbegi — Where Heaven Touches Earth',
            location: 'Stepantsminda',
            duration: '3-4 days',
            text: 'Experience majestic mountain peaks, the legendary Gergeti Trinity Church, and nature that feels truly divine.',
        },
        {
            img: `${path}/destination-images/kakheti.jpg`,
            title: 'Kakheti — The Wine Paradise',
            location: 'Telavi',
            duration: '2-3 days',
            text: 'Explore Georgias wine region — ancient vineyards, cozy cellars, and endless hospitality in the cradle of winemaking.',
        },
        {
            img: `${path}/destination-images/bakuriani.jpg`,
            title: 'Bakuriani — Winter Wonderland',
            location: 'Samtskhe-Javakheti',
            duration: '3-5 days',
            text: 'A perfect destination for skiing and winter adventures, surrounded by pine forests and peaceful alpine beauty.',
        },
    ]

    return (
        <>
            <div className={styles.containerOne}
                style={{ backgroundImage: `url(${path}/destination-images/bg6.jpg)` }}
            >
                <div className={styles.componentTwo}>
                    <Navbar />
                </div>

                <div className={styles.componentOne}>
                    <div className={styles.heroText}>
                        <h1 className={styles.heroTitle}>Destination In Georgia</h1>
                        <p className={styles.heroSubtitle}>
                            Discover the wonders of Georgia. From the snowy mountains to the shores of the Black Sea, explore the diverse
                            landscapes and grand history of this incredible country.
                            Visit the ancient architectural monuments, modern urban sights, and countless other attractions in the 11 regions
                            of Georgia. Start planning your next adventure today.
                        </p>
                    </div>
                </div>
            </div>

            <div className="container px-4 py-5" id="custom-cards">
                <h2 className="pb-2 border-bottom text-center" style={{ color: "#234738ff" }}>Explore Georgia</h2>
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 py-4">
                    {cards.map((card, idx) => (
                        <div className="col" key={idx}>
                            <div
                                className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
                                style={{
                                    backgroundImage: `url(${card.img})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                <div className="d-flex flex-column h-100 p-5 pb-3 text-shadow-1">
                                    <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">
                                        {card.title}
                                    </h3>
                                    <p className="fs-6">{card.text}</p>
                                    <ul className="d-flex list-unstyled mt-auto">
                                        <li className="me-auto">
                                        </li>
                                        <li className="d-flex align-items-center me-3">
                                            <svg
                                                className="bi me-2"
                                                width="1em"
                                                height="1em"
                                                role="img"
                                                aria-label="Location"
                                            >
                                                <use xlinkHref="#geo-fill"></use>
                                            </svg>
                                            <small>{card.location}</small>
                                        </li>
                                        <li className="d-flex align-items-center">
                                            <svg
                                                className="bi me-2"
                                                width="1em"
                                                height="1em"
                                                role="img"
                                                aria-label="Duration"
                                            >
                                                <use xlinkHref="#calendar3"></use>
                                            </svg>
                                            <small>{card.duration}</small>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>            

            <div className="container marketing py-5">
                
                <div className="row text-center">
                    <div className="col-lg-4">
                        <img
                            src={`${path}/destination-images/tbilisi.jpg`}
                            className="bd-placeholder-img rounded-circle"
                            width="140"
                            height="140"
                            alt="Tbilisi"
                        />
                        <h2 className="fw-normal mt-3">Tbilisi</h2>
                        <p>
                            Discover Georgia vibrant capital — a city of contrasts where
                            ancient churches meet modern glass bridges and lively nightlife.
                        </p>
                        <p>
                            <a className="btn btn-success" href="#">
                                View details »
                            </a>
                        </p>
                    </div>

                    <div className="col-lg-4">
                        <img
                            src={`${path}/destination-images/svaneti.webp`}
                            className="bd-placeholder-img rounded-circle"
                            width="140"
                            height="140"
                            alt="Svaneti"
                        />
                        <h2 className="fw-normal mt-3">Svaneti</h2>
                        <p>
                            Towering mountains, ancient watchtowers, and pristine beauty —
                            explore Georgia legendary region of Svaneti, where time stands
                            still.
                        </p>
                        <p>
                            <a className="btn btn-success" href="#">
                                View details »
                            </a>
                        </p>
                    </div>

                    <div className="col-lg-4">
                        <img
                            src={`${path}/destination-images/batumi.jpeg`}
                            className="bd-placeholder-img rounded-circle"
                            width="140"
                            height="140"
                            alt="Batumi"
                        />
                        <h2 className="fw-normal mt-3">Batumi</h2>
                        <p>
                            The Pearl of the Black Sea — a coastal city full of charm, modern
                            art, and palm-lined boulevards that never fail to impress.
                        </p>
                        <p>
                            <a className="btn btn-success" href="#">
                                View details »
                            </a>
                        </p>
                    </div>
                </div>
            
                <hr className="featurette-divider" />

                <div className="row featurette">
                    <div className="col-md-7">
                        <h2 className="featurette-heading fw-normal lh-1">
                            Breathtaking Landscapes <span className="text-body-secondary">— Explore Beyond.</span>
                        </h2>
                        <p className="lead">
                            From the snowy peaks of Kazbegi to the rolling vineyards of Kakheti,
                            Georgia offers landscapes that captivate every travelers soul.
                        </p>
                    </div>
                    <div className="col-md-5">
                        <img
                            src={`${path}/destination-images/kazbegi.jpg`}
                            className="featurette-image img-fluid mx-auto rounded-3 shadow"
                            alt="Kazbegi mountains"
                            width="500"
                            height="500"
                        />
                    </div>
                </div>

                <hr className="featurette-divider" />

                <div className="row featurette">
                    <div className="col-md-7 order-md-2">
                        <h2 className="featurette-heading fw-normal lh-1">
                            Ancient Culture <span className="text-body-secondary">— Deep Roots.</span>
                        </h2>
                        <p className="lead">
                            Walk through centuries of history, from cave cities like Uplistsikhe
                            to the majestic monasteries of Mtskheta — the cradle of Christianity
                            in Georgia.
                        </p>
                    </div>
                    <div className="col-md-5 order-md-1">
                        <img
                            src={`${path}/destination-images/mcxeta.jpg`}
                            className="featurette-image img-fluid mx-auto rounded-3 shadow"
                            alt="Mtskheta Jvari Monastery"
                            width="500"
                            height="500"
                        />
                    </div>
                </div>

                <hr className="featurette-divider" />

                <div className="row featurette">
                    <div className="col-md-7">
                        <h2 className="featurette-heading fw-normal lh-1">
                            Georgian Hospitality <span className="text-body-secondary">— Suphra & Smiles.</span>
                        </h2>
                        <p className="lead">
                            Theres no experience like the Georgian feast — where food, wine,
                            and song come together in a celebration of friendship and joy.
                        </p>
                    </div>
                    <div className="col-md-5">
                        <img
                            src={`${path}/destination-images/food.webp`}
                            className="featurette-image img-fluid mx-auto rounded-3 shadow"
                            alt="Georgian Supra"
                            width="500"
                            height="500"
                        />
                    </div>
                </div>

                <hr className="featurette-divider" />
            </div>

            <Footer />

        </>
    )
}
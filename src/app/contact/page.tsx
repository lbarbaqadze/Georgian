'use client'
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./page.module.css"
import Navbar from "../components/Navbar/Navbar"
import Footer from "../components/Footer/Footer"
import { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved, faTruck, faCalendar, faHotel, faLocationDot, faInfo, faIdBadge, faCircleInfo, faH } from "@fortawesome/free-solid-svg-icons";

export default function Home() {

    useEffect(() => {
        import("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    const path = process.env.NODE_ENV === 'production' ? '/Georgian' : ''

    const items = [
        {
            icon: faShieldHalved,
            title: "Visa Policy",
            text: "Learn about Georgia's visa requirements for your country before traveling."
        },
        {
            icon: faTruck,
            title: "Local Transport",
            text: "Get information on buses, trains, taxis, and other local transportation options."
        },
        {
            icon: faCalendar,
            title: "Weather & Climate",
            text: "Check seasonal weather, climate conditions, and best times to visit Georgia."
        },
        {
            icon: faHotel,
            title: "Accommodation",
            text: "Discover hotels, guesthouses, and other lodging options across Georgia."
        },
        {
            icon: faLocationDot,
            title: "Travel Tips",
            text: "Helpful tips about local customs, culture, and must-see attractions."
        },
        {
            icon: faInfo,
            title: "Regional Info",
            text: "Explore information about different regions of Georgia and their highlights."
        },
        {
            icon: faIdBadge,
            title: "Contacts",
            text: "Find emergency contacts, local authorities, and tourist assistance details."
        },
        {
            icon: faCircleInfo,
            title: "Other Details",
            text: "Additional useful information for planning your trip to Georgia."
        },
    ];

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
                        <h1 className={styles.heroTitle}>Useful Information</h1>
                        <p className={styles.heroSubtitle}>
                            Before you come to Georgia, be acknowledged with the lifestyle of our country and
                            such necessary details as visa policy, local and regional transport,
                            weather, climate, hotels, contacts and others.
                        </p>
                    </div>
                </div>
            </div>

            <div className="container px-4 py-5" id="georgia-info-grid">
                <h2 className="pb-2 border-bottom"
                    style={{ color: "#234738ff" }}
                >Before You Come to Georgia</h2>
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 py-5">
                    {items.map((item, idx) => (
                        <div key={idx} className="col d-flex align-items-start">
                            <svg className="bi text-body-secondary flex-shrink-0 me-3" width="1.75em" height="1.75em" aria-hidden="true">
                                <FontAwesomeIcon icon={item.icon} />
                            </svg>
                            <div>
                                <h3 className="fw-bold mb-0 fs-4 text-body-emphasis"
                                    style={{ color: "#234738ff" }}
                                >{item.title}</h3>
                                <p
                                    style={{ color: "#234738ff" }}
                                >{item.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className={`container ${styles.cont1}`}>
                <h2 className="mb-4"
                style={{color: "#234738ff"}}
                >Contact Us</h2>
                <div className="row">
                    <div className="col-md-6 mb-4">
                        <form>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Your Name</label>
                                <input type="text" className="form-control" id="name" placeholder="Name" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email address</label>
                                <input type="email" className="form-control" id="email" placeholder="Email" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="message" className="form-label">Message</label>
                                <textarea className="form-control" id="message" rows={5} placeholder="Write your message here"></textarea>
                            </div>
                            <button type="submit" className="btn btn-success">Send Message</button>
                        </form>
                    </div>

                    <div className="col-md-6">
                        <h5>Our Office</h5>
                        <p>123 Tbilisi Street, Tbilisi, Georgia</p>
                        <p>Email: info@georgiatours.com</p>
                        <p>Phone: +995 555 123 456</p>
                        <h5>Follow Us</h5>
                        <p>
                            <a href="#" className="me-3">Facebook</a>
                            <a href="#" className="me-3">Instagram</a>
                            <a href="#">Twitter</a>
                        </p>
                    </div>
                </div>
            </div>

            <Footer />

        </>
    )
}
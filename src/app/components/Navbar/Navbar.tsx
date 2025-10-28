'use client'
import Link from "next/link";
import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./Navbar.module.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faBars } from "@fortawesome/free-solid-svg-icons";

type Props = {
    style?: React.CSSProperties
}

export default function Navbar({ style }: Props) {


    useEffect(() => {
        import("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    return (
        <>
            <nav className={`navbar ${styles.container}`} style={style}>
                <div className={`container-fluid ${styles.containerFluid}`}>
                    <a className={`navbar-brand ${styles.logo}`} href="#"><FontAwesomeIcon icon={faGlobe} />Georgian Tours</a>
                    <div className={styles.menu}>
                        <ul>
                            <li><Link className={styles.link} href="/">Home</Link></li>
                            <li><Link className={styles.link} href="/destination">Destination</Link></li>
                            <li><Link className={styles.link} href="/contact">Contact</Link></li>
                        </ul>
                    </div>
                    <div className={styles.dark}>
                        <Link href="/book" style={{ textDecoration: "none", color: "white" }} className={styles.button}>Book</Link>
                    </div>
                    <button
                        className={`${styles.menuicon}`}
                        data-bs-toggle="offcanvas"
                        data-bs-target="#offcanvasNavbar"
                        aria-controls="offcanvasNavbar"
                        aria-label="Toggle navigation"
                    >
                        <FontAwesomeIcon icon={faBars} />
                    </button>
                </div>
            </nav>

            <div
                className="offcanvas offcanvas-end"
                tabIndex={-1}
                id="offcanvasNavbar"
                aria-labelledby="offcanvasNavbarLabel"
            >
                <div className="offcanvas-header">
                    <a className={`navbar-brand ${styles.logo}`}
                    style={{color: "black"}}
                    href="#"><FontAwesomeIcon icon={faGlobe} />Georgian Tours</a>
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div className="offcanvas-body">
                    <ul className="navbar-nav justify-content-center align-items-center flex-grow-1 pe-3">
                        <li className="nav-item">
                            <Link className="nav-link active" aria-current="page" href="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/destination">Destination</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/contact">Contact</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/book">Book</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}
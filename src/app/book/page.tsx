'use client'
import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import styles from "./page.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

const path = process.env.NODE_ENV === 'production' ? '/Georgian' : '';
const tours = [
    { id: 1, name: "Tbilisi Tour", desc: "Explore the city of Tbilisi", price: 200, image: `${path}/tours-images/tbilisi.jpg` },
    { id: 2, name: "Kazbegi Adventure", desc: "Mountains and nature", price: 350, image: `${path}/tours-images/kazbegi.jpg` },
    { id: 3, name: "Batumi Relax", desc: "Beach and fun", price: 250, image: `${path}/tours-images/batumi.jpg` },
    { id: 4, name: "Mtskheta Cultural Walk", desc: "Visit ancient churches and history", price: 180, image: `${path}/tours-images/mcxeta.jpg` },
    { id: 5, name: "Uplistsikhe & Gori Tour", desc: "Cave city and Stalin museum", price: 220, image: `${path}/tours-images/upliscixe.jpg` },
    { id: 6, name: "Svaneti Trek", desc: "Hiking in the Svaneti region", price: 400, image: `${path}/tours-images/svaneti.jpg` },
    { id: 7, name: "Borjomi & Bakuriani", desc: "Nature, spa, and relaxation", price: 300, image: `${path}/tours-images/borjomi.jpeg` },
    { id: 8, name: "Vardzia Cave Complex", desc: "Explore the ancient cave monastery", price: 270, image: `${path}/tours-images/vardzia.jpg` },
    { id: 9, name: "Signagi & Kakheti Wine Tour", desc: "Wine tasting and sightseeing", price: 320, image: `${path}/tours-images/kakheti.jpg` },
    { id: 10, name: "Racha & Shaori Lake", desc: "Adventure and nature trip", price: 380, image: `${path}/tours-images/racha.jpeg` },
];

export default function BookTour() {

    const [cart, setCart] = useState<{ id: number, name: string, price: number, quantity: number }[]>([]);
    const [showModal, setShowModal] = useState(false);

    const addToCart = (tour: { id: number, name: string, price: number }) => {
        const existing = cart.find(item => item.id === tour.id);
        if (existing) {
            setCart(cart.map(item => item.id === tour.id ? { ...item, quantity: item.quantity + 1 } : item));
        } else {
            setCart([...cart, { ...tour, quantity: 1 }]);
        }
        
        setShowModal(true);
        setTimeout(() => setShowModal(false), 1000);
    };

    const removeFromCart = (tourId: number) => {
        const existing = cart.find(item => item.id === tourId);
        if (!existing) return;
        if (existing.quantity === 1) {
            setCart(cart.filter(item => item.id !== tourId));
        } else {
            setCart(cart.map(item => item.id === tourId ? { ...item, quantity: item.quantity - 1 } : item));
        }
    };

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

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
                        <h1 className={styles.heroTitle}>Your Perfect Georgian Tour Awaits</h1>
                        <p className={styles.heroSubtitle}>
                            Select a tour, add it to your cart, and start your Georgian adventure today!
                        </p>
                    </div>
                </div>
            </div>
            
            <div className="container py-5">
                <h1 className="mb-4">Book a Tour</h1>
                <div className="row">
                    {tours.map(tour => (
                        <div key={tour.id} className="col-md-4 mb-4">
                            <div className="card h-100">
                                <img src={tour.image} className="card-img-top" alt={tour.name} />
                                <div className="card-body">
                                    <h5 className="card-title">{tour.name}</h5>
                                    <p className="card-text">{tour.desc}</p>
                                    <p className="fw-bold">${tour.price}</p>
                                    <button className={`${styles.btn1}`} onClick={() => addToCart(tour)}>Add to Cart</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <h2 className="mt-5">Your Cart</h2>
                {cart.length === 0 ? <p>Cart is empty</p> : (
                    <ul className="list-group mb-3">
                        {cart.map((item, idx) => (
                            <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                                <span>{item.name} x {item.quantity} - ${item.price * item.quantity}</span>
                                <button className="btn btn-sm" onClick={() => removeFromCart(item.id)}>
                                    <FontAwesomeIcon icon={faTrash} />
                                </button>
                            </li>
                        ))}
                        <li className="list-group-item d-flex justify-content-between fw-bold">
                            Total <span>${total}</span>
                        </li>
                    </ul>
                )}
            </div>

            {showModal && (
                <div className="modal fade show" style={{
                    display: 'block',
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 1055,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                }}>
                    <div className="modal-dialog">
                        <div className="modal-content text-center">
                            <div className="modal-header">
                                <h5 className="modal-title">✅ Added to Cart</h5>
                            </div>
                            <div className="modal-body">
                                <p>Your tour has been successfully added to your cart!</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </>
    );
}

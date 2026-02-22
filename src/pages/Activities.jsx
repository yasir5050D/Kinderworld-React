import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Import shared activities data
import { activitiesData } from '../data/activitiesData';

const Activities = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        if (window.AOS) {
            window.AOS.init();
        }
    }, []);


    return (
        <>
            {/* ======== 2.1. Subpage_Hero section ======== */}
            <section className="Subpage_Hero">
                <div className="container">
                    <div className="text-lg-start text-center" data-aos="fade-up">
                        <h1>Activities</h1>
                        <p>Unleashing the Best in Every Student: A Glimpse into Our Vibrant School Life. At Kinderworld school we believe that every student is unique, and we strive to provide a nurturing environment that fosters academic excellence, creativity, and personal growth.</p>
                    </div>
                </div>
            </section>
            {/* ======== End of 2.1. Subpage_Hero section ======== */}

            {/* ======== Activities Details Section ======== */}


            {/* ======== Our Activities Section ======== */}
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="d-flex justify-content-center align-items-center text-center flex-column mx-auto mb-5" data-aos="fade-up">
                        <h2 className="fw-bold mb-3">Our Activities</h2>
                        <p className="text-muted">Engaging activities designed to spark creativity, critical thinking, and a love for learning in every child.</p>
                    </div>
                    <div className="row gy-4">
                        {activitiesData.map((item, idx) => (
                            <div className="col-lg-4 col-md-6" key={item.id} data-aos="fade-up" data-aos-delay={idx * 100}>
                                <div className="modern-activity-card">
                                    <div className="card-image-wrapper">
                                        <img src={item.image} alt={item.title} className="card-image" />
                                        <div className="card-overlay"></div>
                                    </div>
                                    <div className="card-content">
                                        <div className="card-icon">
                                            <i className="fa-solid fa-star"></i>
                                        </div>
                                        <h4 className="card-title">{item.title}</h4>
                                        <p className="card-description">{item.description}</p>
                                        <Link to="/contact" className="modern-btn">
                                            <span>Join Now</span>
                                            <i className="fa fa-arrow-right-long ms-2"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>



            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[9999] d-flex align-items-center justify-content-center bg-black bg-opacity-90 p-3"
                        onClick={() => setSelectedImage(null)}
                        style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 9999 }}
                    >
                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            className="position-relative mw-100 mh-100"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedImage}
                                alt="Selected activity"
                                className="img-fluid rounded shadow-lg"
                                style={{ maxHeight: '90vh' }}
                            />
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="position-absolute top-0 end-0 m-3 btn btn-light rounded-circle d-flex align-items-center justify-content-center"
                                style={{ width: '40px', height: '40px' }}
                            >
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>
                {`
                /* Modern Activity Card Styles */
                .modern-activity-card {
                    position: relative;
                    background: white;
                    border-radius: 20px;
                    overflow: hidden;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                }

                .modern-activity-card:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
                }

                .card-image-wrapper {
                    position: relative;
                    width: 100%;
                    height: 280px;
                    overflow: hidden;
                }

                .card-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .modern-activity-card:hover .card-image {
                    transform: scale(1.15);
                }

                .card-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.3) 100%);
                    opacity: 0;
                    transition: opacity 0.4s ease;
                }

                .modern-activity-card:hover .card-overlay {
                    opacity: 1;
                }

                .card-content {
                    padding: 30px;
                    display: flex;
                    flex-direction: column;
                    flex-grow: 1;
                    position: relative;
                }

                .card-icon {
                    width: 50px;
                    height: 50px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 20px;
                    margin-bottom: 20px;
                    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
                    transition: all 0.3s ease;
                }

                .modern-activity-card:hover .card-icon {
                    transform: rotate(10deg) scale(1.1);
                    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
                }

                .card-title {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #2d3748;
                    margin-bottom: 15px;
                    line-height: 1.3;
                }

                .card-description {
                    color: #718096;
                    font-size: 0.95rem;
                    line-height: 1.7;
                    margin-bottom: 25px;
                    flex-grow: 1;
                }

                .modern-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    padding: 14px 30px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    text-decoration: none;
                    border-radius: 12px;
                    font-weight: 600;
                    font-size: 0.95rem;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
                }

                .modern-btn::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
                    transition: left 0.5s ease;
                }

                .modern-btn:hover::before {
                    left: 100%;
                }

                .modern-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
                    color: white;
                }

                .modern-btn i {
                    transition: transform 0.3s ease;
                }

                .modern-btn:hover i {
                    transform: translateX(5px);
                }

                /* Responsive adjustments */
                @media (max-width: 768px) {
                    .card-image-wrapper {
                        height: 220px;
                    }

                    .card-content {
                        padding: 20px;
                    }

                    .card-title {
                        font-size: 1.25rem;
                    }

                    .card-description {
                        font-size: 0.9rem;
                    }

                    .modern-btn {
                        padding: 12px 24px;
                        font-size: 0.9rem;
                    }
                }
                `}
            </style>
        </>
    );
};

export default Activities;
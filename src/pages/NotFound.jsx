import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Asset Imports
import plane from '../assets/images/index/plane.webp';
import balloon from '../assets/images/index/baloon.webp';
import turtle from '../assets/images/index/turtle.webp';
import bulb from '../assets/images/index/bulb.webp';

const NotFound = () => {
    return (
        <section className="NotFound-Section py-5 px-3 overflow-hidden d-flex align-items-center" style={{ minHeight: '85vh', background: 'linear-gradient(135deg, #f8f9ff 0%, #e0e7ff 100%)' }}>
            <div className="container position-relative">
                {/* Floating Elements */}
                <motion.img
                    src={plane}
                    alt="plane"
                    className="position-absolute d-none d-md-block"
                    style={{ top: '-40px', left: '10%', width: '80px', opacity: 0.6 }}
                    animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.img
                    src={balloon}
                    alt="balloon"
                    className="position-absolute d-none d-md-block"
                    style={{ bottom: '20px', right: '5%', width: '100px', opacity: 0.5 }}
                    animate={{ y: [0, -30, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.img
                    src={turtle}
                    alt="turtle"
                    className="position-absolute d-none d-lg-block"
                    style={{ top: '20%', right: '15%', width: '120px', transform: 'rotate(-20deg)', opacity: 0.4 }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />

                <div className="row align-items-center">
                    <div className="col-lg-12 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="error-code-container d-flex justify-content-center align-items-center mb-4">
                                <motion.span
                                    className="display-1 fw-bold"
                                    style={{ color: '#2d245b', fontSize: '10rem', letterSpacing: '-5px', lineHeight: 1 }}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                                >
                                    4
                                </motion.span>
                                <motion.img
                                    src={bulb}
                                    alt="zero"
                                    className="mx-2"
                                    style={{ width: '120px', height: '120px' }}
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                />
                                <motion.span
                                    className="display-1 fw-bold"
                                    style={{ color: '#2d245b', fontSize: '10rem', letterSpacing: '-5px', lineHeight: 1 }}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                                >
                                    4
                                </motion.span>
                            </div>

                            <h2 className="display-5 fw-bold mb-4" style={{ color: '#e33d5c' }}>
                                Oops! This page went on a field trip.
                            </h2>
                            <p className="lead text-muted mb-5 mx-auto" style={{ maxWidth: '600px', fontSize: '1.25rem' }}>
                                We couldn't find the page you're looking for. It might have been moved or doesn't exist anymore. Let's get you back to class!
                            </p>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Link
                                    to="/"
                                    className="btn px-5 py-3 rounded-pill shadow-lg"
                                    style={{
                                        backgroundColor: '#2d245b',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        fontSize: '1.1rem',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    <i className="fa-solid fa-home me-2"></i> Back to Homepage
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <style>
                {`
                    .NotFound-Section {
                        position: relative;
                        z-index: 1;
                    }
                    @media (max-width: 768px) {
                        .display-1.fw-bold {
                            font-size: 6rem !important;
                        }
                        .error-code-container img {
                            width: 80px !important;
                            height: 80px !important;
                        }
                    }
                `}
            </style>
        </section>
    );
};

export default NotFound;

import { motion } from 'framer-motion';

const LoadingSpinner = ({ message = "Loading..." }) => {
    return (
        <div className="d-flex flex-column align-items-center justify-content-center py-5 w-100">
            <div className="position-relative mb-4" style={{ width: '80px', height: '80px' }}>
                {/* Bouncing Book Icon */}
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, -5, 5, 0]
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{
                        fontSize: '3rem',
                        color: '#2d245b',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <i className="fa-solid fa-book-open"></i>
                </motion.div>

                {/* Pulse ring */}
                <motion.div
                    className="position-absolute top-50 start-50 translate-middle rounded-circle"
                    initial={{ width: 0, height: 0, opacity: 0.5 }}
                    animate={{ width: 100, height: 100, opacity: 0 }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeOut"
                    }}
                    style={{ border: '4px solid #e33d5c' }}
                />
            </div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="fw-bold text-muted mt-2"
                style={{ fontFamily: '"Maven Pro", sans-serif', letterSpacing: '1px' }}
            >
                {message}
            </motion.p>
        </div>
    );
};

export default LoadingSpinner;

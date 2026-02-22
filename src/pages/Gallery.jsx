import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePublicStore } from '../store/publicStore';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [activeCategory, setActiveCategory] = useState('Moments');
    const { galleryItems, fetchGalleryItems, isGalleryLoading, galleryError } = usePublicStore();

    useEffect(() => {
        fetchGalleryItems({ category: activeCategory });
    }, [fetchGalleryItems, activeCategory]);
    const isLoading = isGalleryLoading;

    if (galleryError) {
        return <div className="text-center py-5 text-danger">Error loading gallery: {galleryError}</div>;
    }

    return (
        <>
            {/* ======== 2.1. Subpage_Hero section ======== */}
            <section className="Subpage_Hero">
                <div className="container">
                    <div className="text-lg-start text-center">
                        <h1>Amazing Moments</h1>
                        <p>Take a peek at our photo and video gallery to see our students in action! We're proud of our school community, and we're always excited to share our story with you. Come visit us today and experience the magic of Kinderworld school.</p>
                    </div>
                </div>
            </section>
            {/* ======== End of 2.1. Subpage_Hero section ======== */}

            {/* ======== Gallery Grid Section ======== */}
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="d-flex justify-content-center align-items-center text-center flex-column mx-auto mb-5">
                        <h2>Our Gallery</h2>
                        <p>Explore the vibrant moments that make our school a special place for learning and growth.</p>
                        {/* 
                        <div className="d-flex justify-content-center gap-3 mt-4">
                            <button
                                className={`btn ${activeCategory === 'Moments' ? 'btn-primary' : 'btn-outline-primary'} rounded-pill px-4`}
                                onClick={() => setActiveCategory('Moments')}
                            >
                                Moments
                            </button>
                            <button
                                className={`btn ${activeCategory === 'activity' ? 'btn-primary' : 'btn-outline-primary'} rounded-pill px-4`}
                                onClick={() => setActiveCategory('activity')}
                            >
                                Activity
                            </button>
                        </div> */}
                    </div>

                    {isLoading ? (
                        <LoadingSpinner message="Gathering our favorite moments..." />
                    ) : (
                        <div className="row gy-4">
                            {galleryItems.map((item, i) => {
                                const imageUrl = item.mediaUrl
                                    ? (item.mediaUrl.startsWith('http')
                                        ? item.mediaUrl
                                        : `http://localhost:5132/${item.mediaUrl.startsWith('/') ? item.mediaUrl.slice(1) : item.mediaUrl}`)
                                    : '';
                                return (
                                    <div className="col-lg-3 col-md-4 col-sm-6" key={item.id || i}>
                                        <div
                                            className="position-relative overflow-hidden rounded-3 shadow-sm h-100 cursor-pointer"
                                            onClick={() => setSelectedImage(imageUrl)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <figure className="m-0 h-100">
                                                <img className="w-100 h-100 object-fit-cover transition-transform duration-500 hover-scale" src={imageUrl} alt={item.title || `Moment ${i + 1}`} style={{ aspectRatio: '1/1', objectFit: 'cover' }} />
                                            </figure>
                                            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-50 opacity-0 hover-opacity transition-opacity duration-300">
                                                <i className="fa-solid fa-expand text-white fs-3"></i>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>
            {/* ======== End of Gallery Grid Section ======== */}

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
                                alt="Selected moment"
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
                .hover-scale:hover {
                    transform: scale(1.1);
                }
                .hover-opacity:hover {
                    opacity: 1 !important;
                }
                `}
            </style>
        </>
    );
};

export default Gallery;

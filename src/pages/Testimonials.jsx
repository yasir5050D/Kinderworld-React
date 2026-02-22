import { useEffect } from 'react';

// Import images
import testimonial1 from '../assets/images/Testimonial/testimonial_1.webp';
import testimonial2 from '../assets/images/Testimonial/testimonial_2.webp';
import testimonial3 from '../assets/images/Testimonial/testimonial_3.webp';
import testimonial4 from '../assets/images/Testimonial/testimonial_4.webp';
import testimonial5 from '../assets/images/Testimonial/testimonial_5.webp';
import testimonial6 from '../assets/images/Testimonial/testimonial_6.webp';
import testimonial7 from '../assets/images/Testimonial/testimonial_7.webp';
import testimonial8 from '../assets/images/Testimonial/testimonial_8.webp';

const Testimonials = () => {
    useEffect(() => {
        if (window.AOS) {
            window.AOS.init();
        }
    }, []);

    const testimonials = [
        { img: testimonial1, name: 'Hazel Nutt', role: 'Artisan' },
        { img: testimonial2, name: 'Jane Doe', role: 'Designer' },
        { img: testimonial3, name: 'John Smith', role: 'Engineer' },
        { img: testimonial4, name: 'Mary Johnson', role: 'Chef' },
        { img: testimonial5, name: 'Emily Davis', role: 'Photographer' },
        { img: testimonial6, name: 'Anna Brown', role: 'Writer' },
        { img: testimonial7, name: 'Michael Lee', role: 'Developer' },
        { img: testimonial8, name: 'David Wilson', role: 'Architect' },
    ];

    return (
        <>
            {/* ======== Subpage_Hero section ======== */}
            <section className="Subpage_Hero">
                <div className="container">
                    <div className="text-lg-start text-center" data-aos="fade-up">
                        <h1>Testimonial</h1>
                        <p>What parents say about us. We are proud of our community and the feedback we receive.</p>
                    </div>
                </div>
            </section>
            {/* ======== End of Subpage_Hero section ======== */}

            {/* ======== Review section ======== */}
            <section className="Reviews">
                <div className="container">
                    <div className="row gy-4">
                        {testimonials.map((t, i) => (
                            <div className="col-xl-3 col-lg-4 col-md-6" key={i}>
                                <div className="position-relative d-flex flex-column justify-content-center align-items-center text-center" data-aos="flip-left">
                                    <figure className="position-absolute">
                                        <img className="rounded-circle" src={t.img} alt={`Testimonial_${i + 1}`} />
                                    </figure>
                                    <div className="d-flex flex-column justify-content-center align-items-center text-center">
                                        <p>"The best decision we made for our child's education. The supportive environment and dedicated teachers have helped our child thrive."</p>
                                        <figure className="d-flex gap-2">
                                            <i className="fa-solid fa-star"></i>
                                            <i class="fa-solid fa-star"></i>
                                            <i class="fa-solid fa-star"></i>
                                            <i class="fa-solid fa-star"></i>
                                            <i class="fa-solid fa-star"></i>
                                        </figure>
                                        <h6>{t.name}</h6>
                                        <p className="pt-1">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* ======== End of Review section ======== */}
        </>
    );
};

export default Testimonials;

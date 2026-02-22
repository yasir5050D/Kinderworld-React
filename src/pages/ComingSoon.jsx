import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const ComingSoon = () => {
    useEffect(() => {
        if (window.AOS) {
            window.AOS.init();
        }
    }, []);

    return (
        <section className="ComingSoon" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
            <div className="container">
                <div data-aos="fade-up">
                    <div>
                        <h1>We Are <span className="d-block">Coming Soon</span></h1>
                        <p>We are working hard to bring you an amazing experience. Stay tuned!</p>
                    </div>
                    <div className="d-flex flex-column">
                        <p>Follow us for updates:</p>
                        <figure className="d-flex gap-3 justify-content-lg-start justify-content-center">
                            <a href="#"><i className="fa-brands fa-facebook"></i></a>
                            <a href="#"><i className="fa-brands fa-instagram"></i></a>
                            <a href="#"><i className="fa-brands fa-pinterest-p"></i></a>
                            <a href="#"><i className="fa-brands fa-linkedin"></i></a>
                        </figure>
                        <p>Copyright © {new Date().getFullYear()} Kinderworld. All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ComingSoon;

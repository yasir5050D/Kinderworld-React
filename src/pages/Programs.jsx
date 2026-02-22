import { useEffect } from 'react';
import { Link } from 'react-router-dom';

// Import icons
import prog1 from '../assets/images/icon/programs1.svg';
import prog2 from '../assets/images/icon/programs2.svg';
import prog3 from '../assets/images/icon/programs3.svg';
import prog4 from '../assets/images/icon/programs4.svg';
import prog5 from '../assets/images/icon/programs5.svg';
import prog6 from '../assets/images/icon/programs6.svg';

const Programs = () => {
    useEffect(() => {
        if (window.AOS) {
            window.AOS.init();
        }
    }, []);

    const programsData = [
        {
            icon: prog1,
            title: 'Academic Enrichment',
            desc: 'Encouraging intellectual curiosity through diverse subjects.',
        },
        {
            icon: prog2,
            title: 'Sports and Fitness',
            desc: 'Promoting teamwork and health through Tycando , MarshalArt and Ground Activities',
        },
        {
            icon: prog3,
            title: 'Arts and Culture',
            desc: 'Encouraging creative expression through  Dance, Art and Craft.',
        },

        {
            icon: prog4,
            title: 'Toddler Program',
            desc: 'A nurturing environment for our youngest learners to explore world-class materials.',
        },
        {
            icon: prog6,
            title: 'Summer Enrichment',
            desc: 'Seasonal programs focused on skill-building, adventure, and creative exploration.',
        }
    ];

    return (
        <>
            {/* ======== 2.1. Subpage_Hero section ======== */}
            <section className="Subpage_Hero">
                <div className="container">
                    <div className="text-lg-start text-center" data-aos="fade-up">
                        <h1>Our Programs</h1>
                        <p>Explore our diverse range of world-class activities and academic programs designed to nurture the holistic development of every child at Kinderworld School.</p>
                    </div>
                </div>
            </section>
            {/* ======== End of 2.1. Subpage_Hero section ======== */}

            {/* ======== 1.4. Programs section ========  */}
            <section className="Programs px-0">
                <div className="container">
                    <div className="d-flex justify-content-center align-items-center flex-column mx-auto p-0 border-0 text-center" data-aos="fade-up">
                        <h2>Our Programs For Your Kids</h2>
                        <p>Our school life is vibrant and full of opportunities. We integrate academic rigor with hands-on extracurricular activities to ensure every child thrives in a dynamic environment.</p>
                    </div>
                    <div className="row gy-lg-5 gy-4">
                        {programsData.map((item, idx) => (
                            <div className="col-lg-4 col-md-4" key={idx}>
                                <div className="position-relative h-100" data-aos="flip-left">
                                    <div className="d-flex flex-column justify-content-center align-items-center h-100 position-relative z-3">
                                        <figure className="d-flex justify-content-center align-items-center">
                                            <img src={item.icon} alt={item.title} />
                                        </figure>
                                        <div className="text-center">
                                            <h5>{item.title}</h5>
                                            <p>{item.desc}</p>
                                        </div>
                                    </div>
                                    <div className="position-absolute"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* ======== End of 1.4. Programs section ========  */}

            {/* --- Call to Action --- */}
            <section className="py-5" style={{ backgroundColor: 'rgba(45, 36, 91, 0.05)' }}>
                <div className="container text-center">
                    <h2 className="fw-bold mb-3" style={{ color: '#1C1340', fontSize: '2.5rem' }}>Ready to Join Our Program?</h2>
                    <p className="text-muted fs-5 mb-4 mx-auto" style={{ maxWidth: '700px' }}>Enroll your child today and give them the best start in their educational journey with our comprehensive approach.</p>
                    <div>
                        <Link to="/contact" className="hover1">Contact Us Today</Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Programs;

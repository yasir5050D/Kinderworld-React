import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Classes = () => {
    useEffect(() => {
        if (window.AOS) {
            window.AOS.init();
        }
    }, []);

    const classList = [
        {
            title: 'Drawing Class',
            img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=400',
            desc: 'Unleash creativity through guided drawing sessions, exploring colors, shapes, and imagination.'
        },
        {
            title: 'Number Matching',
            img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=400',
            desc: 'Interactive math games that make learning numbers fun and engaging for young minds.'
        },
        {
            title: 'Paper Art',
            img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
            desc: 'Develop fine motor skills and artistic expression through cutting, folding, and crafting.'
        },
        {
            title: 'Swimming Class',
            img: 'https://images.unsplash.com/photo-1530549387074-dcf46c75634d?auto=format&fit=crop&q=80&w=400',
            desc: 'Build confidence and physical fitness in the water with safe, supervised swimming lessons.'
        },
        {
            title: 'Sports Class',
            img: 'https://images.unsplash.com/photo-1579306194872-64d3b7bac4c2?auto=format&fit=crop&q=80&w=400',
            desc: 'Team sports and physical activities to promote teamwork, discipline, and healthy habits.'
        },
        {
            title: 'Kids Care',
            img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400',
            desc: 'A nurturing environment where children are cared for with love and attention throughout the day.'
        }
    ];

    return (
        <>
            {/* ======== 2.1. Subpage_Hero section ======== */}
            <section className="Subpage_Hero">
                <div className="container">
                    <div className="text-lg-start text-center" data-aos="fade-up">
                        <h1>Our Classes</h1>
                        <p>Tailored Learning for Every Stage At Kinderworld, we offer a nurturing environment designed to meet the unique developmental needs of every child. From curious toddlers to independent pre-schoolers, our classes combine structured play with foundational academics to ensure your child is ready for the world ahead.</p>
                    </div>
                </div>
            </section>
            {/* ======== End of 2.1. Subpage_Hero section ======== */}

            {/* ======== 1.5. Courses section ========  */}
            <section className="Courses Classes_Courses">
                <div className="container">
                    <div className="row gy-4">
                        {classList.map((item, idx) => (
                            <div className="col-lg-4 col-md-6" key={idx} data-aos="flip-left">
                                <div className="d-flex flex-column position-relative h-100">
                                    <figure>
                                        <img className="w-100 rounded-3" src={item.img} alt={item.title} style={{ height: '300px', objectFit: 'cover' }} />
                                    </figure>
                                    <div className="d-flex flex-column text-center">
                                        <h4>{item.title}</h4>
                                        <p>{item.desc}</p>
                                        <div>
                                            <Link to="/contact" className="hover3">
                                                Join Now <i className="fa fa-arrow-right-long"></i>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="position-absolute"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* ======== End of 1.5. Courses section ========  */}
        </>
    );
};

export default Classes;

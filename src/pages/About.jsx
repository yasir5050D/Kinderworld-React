import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePublicStore } from '../store/publicStore';
import { toAbsoluteUrl } from '../api/publicApi';
import LoadingSpinner from '../components/common/LoadingSpinner';

// Import teacher images
import chairman from '../assets/images/Teachers/Chairman.jpeg';
import teacher2 from '../assets/images/Teachers/Sushma Mahajan.jpg';
import teacher3 from '../assets/images/Teachers/Nitika.jpg';
import teacher4 from '../assets/images/Teachers/Mamta.jpg';
import teacher5 from '../assets/images/Logo/Teachers/New folder/IMG-20260207-WA0025.jpg';

// Import about images
import aboutImgMain from '../assets/images/Join a Place Where Every Student Should Be/WhatsApp Image 2026-02-05 at 11.45.07.jpeg';
import aboutImg2 from '../assets/images/Join a Place Where Every Student Should Be/WhatsApp Image 2026-02-05 at 11.45.07 (1).jpeg';
import aboutImg3 from '../assets/images/Join a Place Where Every Student Should Be/WhatsApp Image 2026-02-06 at 10.31.22.jpeg';
import aboutImg4 from '../assets/images/Join a Place Where Every Student Should Be/WhatsApp Image 2026-02-06 at 11.46.16.jpeg';
import aboutImg5 from '../assets/images/Join a Place Where Every Student Should Be/WhatsApp Image 2026-02-07 at 12.35.28.jpeg';

const About = () => {
    const { teacherItems, fetchTeachers, isTeachersLoading } = usePublicStore();

    useEffect(() => {
        fetchTeachers({ pageSize: 3 }); // Fetch top 3 for the about page
    }, [fetchTeachers]);

    return (
        <>
            {/* ======== 2.1. Subpage_Hero section ======== */}
            <section className="Subpage_Hero">
                <div className="container">
                    <div className="text-lg-start text-center">
                        <h1>About Us</h1>
                        <p>Welcome to a vibrant learning community where every child is inspired to reach their full potential. At Kinderworld School, we are committed to providing a safe, and nurturing environment for holistic development.</p>
                    </div>
                </div>
            </section>
            {/* ======== End of 2.1. Subpage_Hero section ======== */}

            {/* ======== 1.3. About section ========  */}
            <section className="About m-0">
                <div className="container">
                    <div className="row justify-content-between gy-md-0 gy-4">
                        <div className="col-lg-4 col-md-5">
                            <div className="d-flex flex-column justify-content-lg-center h-100 position-relative">
                                <h2>Why Choose Kinderworld School</h2>
                                <p>Welcome to a vibrant learning community where every child is inspired to reach their full potential. Our school offers a nurturing, safe, and positive environment designed for holistic development. We believe in fostering curiosity and a lifelong love for learning in every student.</p>
                                <div className="d-flex flex-column gap-lg-4 gap-3 mb-lg-5 mt-lg-3">
                                    <div className="d-flex gap-lg-3 gap-2 flex-md-row flex-column align-items-lg-start align-items-center">
                                        <figure className="rounded-circle">
                                            <img src="/assets/images/About/Learning.webp" alt="Learning" />
                                        </figure>
                                        <div>
                                            <h6>Academic Excellence</h6>
                                            <p>Curriculum balances rigorous academics with creative arts and sports for comprehensive growth.</p>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-lg-3 gap-2 flex-md-row flex-column align-items-lg-start align-items-center">
                                        <figure className="rounded-circle">
                                            <img src="/assets/images/About/Food.webp" alt="Food" />
                                        </figure>
                                        <div>
                                            <h6>Holistic Well-being</h6>
                                            <p>We emphasize mental and physical well-being alongside academic achievement.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="pb-0">
                                    <Link to="/contact" className="hover1">Contact Us</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7 col-md-7">
                            <div className="d-flex position-relative gap-lg-4 gap-3 align-items-center h-100 flex-sm-row flex-column">
                                <div className="d-flex flex-column gap-lg-4 gap-3 w-100 align-items-end h-100 ps-md-0 ps-sm-3">
                                    <figure className="w-100">
                                        <img className="w-100 rounded-3" src={aboutImgMain} alt="About_Img" />
                                    </figure>
                                    <figure className="w-100">
                                        <img className="w-100 rounded-3" src={aboutImg2} alt="About_Img" />
                                    </figure>
                                </div>
                                <figure className="mt-lg-5 mt-md-5 pt-lg-5 pt-md-5 w-75">
                                    <img className="w-100 rounded-3" src={aboutImg3} alt="About_Img" />
                                </figure>
                                <div><img className="bounce-slow" src="/assets/images/icon/baloons.svg" alt="baloon" /></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ======== End of 1.3. About section ========  */}

            {/* ======== 2.2. Stats section ======== */}
            <section className="Stats">
                <div className="container">
                    <div className="text-center">
                        <h5>We Are in Numbers</h5>
                        <div className="d-flex justify-content-center align-items-center flex-md-row flex-column">
                            <div className="d-flex justify-content-center align-items-center text-center flex-column">
                                <h2><span className="number" data-final-value="3">3</span>+</h2>
                                <p>Years of Transformative Learning</p>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-center align-items-center text-center flex-column">
                                <h2><span className="number" data-final-value="500">500</span>+</h2>
                                <p>Happy Students and Growing</p>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-center align-items-center text-center flex-column">
                                <h2><span className="number" data-final-value="20">20</span>+</h2>
                                <p>Passionate and Certified Educators</p>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-center align-items-center text-center flex-column">
                                <h2><span className="number" data-final-value="10">10</span>+</h2>
                                <p>Awards for Excellence in Education</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ======== End of 2.2. Stats section ======== */}

            {/* ======== 2.3. Mission section ======== */}
            <section className="Mission">
                <div className="container">
                    <div className="row flex-md-row flex-column-reverse gy-md-0 gy-4">
                        <div className="col-lg-6 col-md-6">
                            <figure className="w-100 h-100">
                                <img className="w-100 h-100 rounded-3 object-fit-cover" src={aboutImg4} alt="mission_img" />
                            </figure>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="d-flex flex-column justify-content-between h-100 gap-4">
                                <div className="text-center h-50 d-flex flex-column justify-content-center">
                                    <h3>Mission</h3>
                                    <p>Our mission is to nurture young minds into responsible, confident, and compassionate individuals. We emphasize character building alongside academics, ensuring that our students grow in both intellect and moral character.</p>
                                </div>
                                <div className="text-center h-50  d-flex flex-column justify-content-center">
                                    <h3>Vision</h3>
                                    <p>We envision a vibrant learning community where curiosity is encouraged, values are respected, and every child reaches their highest potential as lifelong learners and globally-minded citizens.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ======== End of 2.3. Mission section ======== */}

            {/* ======== Chairman Message (Custom Section) ======== */}
            <section className="ChooseUs bg-light">
                <div className="container position-relative">
                    <div className="row flex-md-row flex-column-reverse gy-md-0 gy-4 align-items-center">
                        <div className="col-lg-5 col-md-5">
                            <figure data-aos="zoom-in-up">
                                <img className="w-100 border border-5 border-white" src={chairman} alt="Chairman" />
                            </figure>
                        </div>
                        <div className="col-lg-7 col-md-7">
                            <div className="d-flex flex-column ps-lg-4 mt-lg-4 mt-md-3">
                                <div className="text-md-start text-center" data-aos="fade-up">
                                    <h5 className="text-uppercase text-danger">Leadership Message</h5>
                                    <h2>Message from Mr. Mohit, Chairman</h2>
                                    <div className="mt-3">
                                        <p className="fst-italic fw-bold mb-3">"We're proud of our school community, and we're always excited to share our story with you. Come visit us today and experience the magic of Kinderworld school"</p>
                                        <p>At <strong>Kinderworld School</strong> we believe that education is not merely about acquiring knowledge—it is about shaping lives. Our vision is to create a vibrant learning community where curiosity is encouraged, values are respected, and every child feels inspired to reach their potential.</p>
                                        <p className="mt-2 text-wrap">We are committed to nurturing young minds into responsible, confident, and compassionate individuals. In our school, behaviour is as important as academics. We emphasize respect, honesty, discipline, and empathy in everyday interactions, ensuring that our students grow not just in intellect, but also in character. These values form the moral compass that will guide them through life's challenges.</p>
                                        <p className="mt-2 text-wrap">Our purpose extends beyond preparing students for examinations. We aim to equip them with skills for critical thinking, problem-solving, and effective communication. Whether in the classroom, on the sports field, or during cultural events, every experience at <strong>Kinderworld School</strong> is designed to contribute to the holistic growth of our learners.</p>
                                        <p className="mt-2 text-wrap">We envision our students as lifelong learners and leaders who will contribute positively to society. Our role is to provide them with the best environment, resources, and guidance to make that vision a reality.</p>
                                        <p className="mt-2 text-wrap">With the dedicated efforts of our teachers, the trust of our parents, and the enthusiasm of our students, we continue to move forward—creating an educational experience where excellence and values go hand in hand. Together, let us keep building a future we can all be proud of.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ======== Principal Message (Custom Section) ======== */}
            <section className="ChooseUs">
                <div className="container position-relative">
                    <hr />
                    <div className="row flex-md-row flex-column gy-md-0 gy-4 align-items-center">
                        <div className="col-lg-7 col-md-7 order-2 order-md-1">
                            <div className="d-flex flex-column pe-lg-4 mt-lg-4 mt-md-3">
                                <div className="text-md-start text-center" data-aos="fade-up">
                                    <h5 className="text-uppercase" style={{ color: '#2D245B' }}>Principal's Desk</h5>
                                    <h2>Greetings from the Principal’s Desk!</h2>
                                    <div className="mt-3">
                                        <p>At <strong>Kinderworld school</strong>, we are committed to providing a, safe, and nurturing environment where every child is encouraged to thrive. We blend academic rigor with extracurricular opportunities to ensure the holistic development of our students.</p>
                                        <p className="mt-2">Our goal is to foster a community of critical thinkers who are equipped to meet the challenges of a rapidly changing world. We value the partnership between home and school, and I welcome you to explore our vibrant school culture through this website.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5 col-md-5 order-1 order-md-2">
                            <figure data-aos="zoom-in-up">
                                <img className="w-100 rounded border-3 border-white" src={teacher5} alt="Principal" />
                            </figure>
                        </div>
                    </div>
                </div>
            </section>

            {/* ======== 1.8. Teachers section ========  */}
            <section className="Teachers pt-0">
                <div className="container">
                    <div className="d-flex justify-content-center align-items-center text-center flex-column mx-auto">
                        <h2>Experienced Teachers</h2>
                        <p>Our dedicated team of educators is committed to providing the best learning experience for your child.</p>
                    </div>

                    {isTeachersLoading ? (
                        <LoadingSpinner message="Loading our passionate educators..." />
                    ) : (
                        <div className="row gy-sm-0 gy-4">
                            {teacherItems.slice(0, 3).map((teacher, i) => (
                                <div className="col-lg-4 col-md-4 col-sm-4" key={teacher.id || i}>
                                    <div className="position-relative overflow-hidden">
                                        <figure>
                                            <img
                                                className="rounded-circle w-100"
                                                src={toAbsoluteUrl(teacher.photoUrl)}
                                                alt={teacher.fullName}
                                                style={{ aspectRatio: '1/1', objectFit: 'cover' }}
                                            />
                                        </figure>
                                        <div className="position-absolute text-center h-100 w-100 flex-column align-items-center justify-content-center">
                                            <h3>{teacher.fullName}</h3>
                                            <p>{teacher.designation}</p>
                                            <div className="d-flex justify-content-center gap-2 align-items-center">
                                                <a href="#"><i className="fab fa-facebook-f"></i></a>
                                                <a href="#"><i className="fab fa-linkedin-in"></i></a>
                                                <a href="#"><i className="fab fa-pinterest-p"></i></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="d-flex justify-content-center">
                        <Link to="/teachers" className="hover1">View All Teachers</Link>
                    </div>
                </div>
            </section>
            {/* ======== End of 1.8. Teachers section ========  */}
        </>
    );
};

export default About;


import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePublicStore } from '../store/publicStore';
import { toAbsoluteUrl } from '../api/publicApi';
import LoadingSpinner from '../components/common/LoadingSpinner';

import plane from '../assets/images/index/plane.webp';
import pencils from '../assets/images/index/pencils.webp';

// Hero Images
import heroImg1 from '../assets/images/Better Future For Your Kids/WhatsApp Image 2026-02-05 at 13.08.50.jpeg';
import heroImg2 from '../assets/images/Better Future For Your Kids/WhatsApp Image 2026-02-05 at 00.22.33.jpeg';
import heroImg3 from '../assets/images/Better Future For Your Kids/WhatsApp Image 2026-02-05 at 13.08.50 (1).jpeg';

// About Images
import aboutImgMain from '../assets/images/Join a Place Where Every Student Should Be/WhatsApp Image 2026-02-06 at 11.46.16.jpeg';

// Teacher Images
import teacher1 from '../assets/images/Teachers/monika.jpg'; // Monika ? (Assumption based on order/availability, user said don't change images so using available user images)
import teacher2 from '../assets/images/Teachers/priya saini.jpg'; // Priya ?
import teacher3 from '../assets/images/Teachers/mamta.jpg'; // Mamta ?

// Moments Images (Public Folder)
// Moments Images (Sample - using first few found)
import moment1 from '../assets/images/Moments/M1.jpeg';
import moment2 from '../assets/images/Moments/WhatsApp Image 2026-02-05 at 11.44.48.jpeg';
import moment3 from '../assets/images/Moments/WhatsApp Image 2026-02-06 at 12.02.54.jpeg';
import moment4 from '../assets/images/Moments/WhatsApp Image 2026-02-06 at 12.15.49.jpeg';
import moment5 from '../assets/images/Moments/WhatsApp Image 2026-02-07 at 12.39.43.jpeg';


// Leadership Images
import chairman from '../assets/images/Teachers/Chairman.jpeg';
import principal from '../assets/images/Logo/Teachers/New folder/IMG-20260207-WA0025.jpg';

// Import shared activities data
import { activitiesData } from '../data/activitiesData';


const Home = () => {
    const [chairmanExpanded, setChairmanExpanded] = useState(false);
    const [principalExpanded, setPrincipalExpanded] = useState(false);
    const { teacherItems, fetchTeachers, isTeachersLoading, notifications, fetchNotifications, isNotificationsLoading } = usePublicStore();


    useEffect(() => {
        fetchTeachers({ pageSize: 3 });
        fetchNotifications();
        // Initialize AOS
        if (window.AOS) {
            window.AOS.init();
        }

        // Initialize Slick Sliders with a slight delay to ensure DOM is ready
        const $ = window.$;
        if ($ && $.fn.slick) {
            // Use setTimeout to ensure React has finished rendering the mapped elements
            const timer = setTimeout(() => {
                // Courses Slider
                if ($(".Courses_Slider").length) {
                    // Destroy existing slider if already initialized
                    if ($(".Courses_Slider").hasClass('slick-initialized')) {
                        $(".Courses_Slider").slick('unslick');
                    }
                    // Initialize the slider
                    $(".Courses_Slider").slick({
                        arrows: false,
                        dots: true,
                        infinite: true,
                        autoplay: true,
                        autoplaySpeed: 1500,
                        cssEase: "linear",
                        slidesToShow: 3,
                        slidesToScroll: 1,
                        responsive: [
                            { breakpoint: 767, settings: { slidesToShow: 2 } },
                            { breakpoint: 481, settings: { slidesToShow: 1 } },
                        ],
                    });
                }
                // Testimonial Slider
                if ($(".Testimonial_Slider").length) {
                    if ($(".Testimonial_Slider").hasClass('slick-initialized')) {
                        $(".Testimonial_Slider").slick('unslick');
                    }
                    $(".Testimonial_Slider").slick({
                        arrows: true,
                        dots: false,
                        infinite: true,
                        autoplay: true,
                        autoplaySpeed: 4500,
                        cssEase: "linear",
                        slidesToShow: 1,
                        slidesToScroll: 1,
                    });
                }
            }, 100); // 100ms delay to ensure DOM is ready

            // Cleanup function
            return () => {
                clearTimeout(timer);
                if ($(".Courses_Slider").hasClass('slick-initialized')) {
                    $(".Courses_Slider").slick('unslick');
                }
                if ($(".Testimonial_Slider").hasClass('slick-initialized')) {
                    $(".Testimonial_Slider").slick('unslick');
                }
            };
        }
    }, []); // Empty dependency array means this runs once on mount


    return (
        <>
            {/* ======== 1.2. Hero section ========  */}
            <section className="Hero">
                <div className="container">
                    <div className="d-flex justify-content-center align-items-center text-center flex-column">
                        <h1>Better Future For Your Kids</h1>
                        <p>KINDERWORLD SCHOOL</p>
                        <div>
                            <a href="/assets/docs/admission-form.pdf" className="hover1" download>Enroll now</a>
                        </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-center gap-lg-5 pt-lg-5 position-relative flex-md-row flex-column">
                        <figure>
                            <img className="position-absolute rotate-animation" src="/assets/images/index/plane.webp" alt="plane" />
                        </figure>
                        <div>
                            <div className="p-0"></div>
                            <figure>
                                <img className="position-absolute bounce-animation" src="/assets/images/index/pencils.webp" alt="pencils" />
                            </figure>
                        </div>
                        <div className="d-flex flex-column gap-0">
                            <div className="d-flex flex-column align-items-center gap-2">
                                <h2><span className="number" data-final-value="500">500</span>+</h2>
                                <p>Total active students</p>
                            </div>
                            <hr />
                            <div className="d-flex flex-column align-items-center gap-2">
                                <h2><span className="number" data-final-value="300">300</span>+</h2>
                                <p>Our Global Community</p>
                            </div>
                        </div>
                        <div className="d-flex align-items-md-end justify-content-center gap-lg-3 gap-md-2 gap-3 position-relative flex-md-row flex-column mt-md-0 mt-4">
                            <figure className="m-0">
                                <img className="w-100" src={heroImg1} alt="HeroImg" />
                            </figure>
                            <div className="position-relative">
                                <figure>
                                    <img className="rounded-circle w-100" src={heroImg2} alt="HeroImg2" />
                                </figure>
                            </div>
                            <div>
                                <div className="p-0 z-1"></div>
                                <figure>
                                    <img className="position-absolute bounce-slow" src="/assets/images/index/bulb.webp" alt="bulb" />
                                </figure>
                            </div>
                            <figure>
                                <img className="position-absolute rotate-animation" src="/assets/images/index/baloon.webp" alt="Baloon" />
                            </figure>
                        </div>
                    </div>
                    <div className="d-flex mx-0 gap-lg-5 flex-md-row flex-column">
                        <div className="d-flex flex-column gap-lg-2 justify-content-center text-md-start text-center">
                            <h5>A safe and nurturing environment for your child.</h5>
                            <p>We cultivate a culture of inclusion, ensuring every child feels valued and supported.</p>
                        </div>
                        <div className="d-flex gap-lg-4 gap-3 flex-sm-row flex-column">
                            <div className="d-flex flex-column align-items-sm-start align-items-center">
                                <figure><img src="/assets/images/index/stationary.webp" alt="stationary" /></figure>
                                <h6>Holistic Development</h6>
                                <p>Fostering curiosity and a lifelong love for learning.</p>
                            </div>
                            <div className="d-flex flex-column align-items-sm-start align-items-center">
                                <figure><img src="/assets/images/index/apple.webp" alt="apple" /></figure>
                                <h6>Nutritious Food</h6>
                                <p>Prioritizing mental and physical well-being.</p>
                            </div>
                            <div className="d-flex flex-column align-items-sm-start align-items-center">
                                <figure><img className="w-100" src="/assets/images/index/dot_game.webp" alt="dot_game" /></figure>
                                <h6>Extracurriculars</h6>
                                <p>From music to robotics, exploring passions.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ======== End of 1.2. Hero section ========  */}

            {/* ======== Dynamic Notice Board Section ======== */}
            {notifications.length > 0 && (
                <section className="NoticeBoard py-4" style={{ backgroundColor: '#fdf3f4', borderBottom: '2px dashed #E33D5C' }}>
                    <div className="container">
                        <div className="d-flex align-items-center gap-3 overflow-hidden">
                            <div className="notice-badge flex-shrink-0">
                                <i className="fa-solid fa-bullhorn me-2 text-white"></i>
                                <span className="text-white fw-bold">NOTICE BOARD</span>
                            </div>
                            <div className="notice-marquee px-3 py-1 flex-grow-1">
                                <div className="marquee-content d-flex gap-5 align-items-center">
                                    {notifications.map((notice, idx) => (
                                        <div key={notice.id || idx} className="d-flex align-items-center gap-2 notice-item">
                                            <span className="notice-dot"></span>
                                            <span className="notice-text fw-semibold" style={{ color: '#2d245b' }}>
                                                {notice.title}:
                                            </span>
                                            <span className="notice-description text-muted">
                                                {notice.content}
                                            </span>
                                            {notice.publishedOn && (
                                                <small className="notice-date badge bg-white text-muted border">
                                                    {notice.publishedOn}
                                                </small>
                                            )}
                                        </div>
                                    ))}
                                    {/* Duplicate items for infinite loop if sparse */}
                                    {notifications.length < 5 && notifications.map((notice, idx) => (
                                        <div key={`dup-${notice.id || idx}`} className="d-flex align-items-center gap-2 notice-item">
                                            <span className="notice-dot"></span>
                                            <span className="notice-text fw-semibold" style={{ color: '#2d245b' }}>
                                                {notice.title}:
                                            </span>
                                            <span className="notice-description text-muted">
                                                {notice.content}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            <style>
                {`
                .notice-badge {
                    background: #E33D5C;
                    padding: 8px 18px;
                    border-radius: 50px;
                    font-size: 0.8rem;
                    box-shadow: 0 4px 10px rgba(227, 61, 92, 0.3);
                    z-index: 2;
                }

                .notice-marquee {
                    white-space: nowrap;
                    overflow: hidden;
                    position: relative;
                }

                .marquee-content {
                    display: inline-flex;
                    animation: marquee-scroll 40s linear infinite;
                }

                .marquee-content:hover {
                    animation-play-state: paused;
                }

                .notice-item {
                    white-space: nowrap;
                    flex-shrink: 0;
                }

                .notice-dot {
                    width: 8px;
                    height: 8px;
                    background: #E33D5C;
                    border-radius: 50%;
                }

                .notice-text {
                    font-size: 0.95rem;
                }

                .notice-description {
                    font-size: 0.9rem;
                }

                .notice-date {
                    font-size: 0.7rem;
                    padding: 4px 8px;
                    border-radius: 10px;
                }

                @keyframes marquee-scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }

                @media (max-width: 768px) {
                    .notice-badge span {
                        display: none;
                    }
                    .notice-badge i {
                        margin: 0 !important;
                    }
                    .notice-badge {
                        padding: 8px 12px;
                    }
                }
                `}
            </style>

            {/* ======== 1.3. About section ========  */}
            <section className="About">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-4">
                            <div className="d-flex flex-column justify-content-lg-center h-100 position-relative">
                                <h2>Join a Place Where Every Student Should Be</h2>
                                <p>Nurturing young minds through hands-on learning experiences. We provide a supportive environment that encourages curiosity, creativity, and academic excellence.</p>
                                <div>
                                    <Link to="/about" className="hover1">About More</Link>
                                </div>
                                <div>
                                    <img className="bounce-slow" src="/assets/images/icon/kite.svg" alt="kite" />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-8 col-md-8">
                            <div className="d-flex position-relative">
                                <figure className="w-100">
                                    <img className="w-100" src={aboutImgMain} alt="About_Img" />
                                </figure>
                                <div className="d-flex flex-column ms-1 gap-lg-4 gap-3">
                                    <div className="d-flex gap-lg-3 gap-2">
                                        <figure className="rounded-circle">
                                            <img src="/assets/images/index/Learning.webp" alt="Learning" />
                                        </figure>
                                        <div>
                                            <h6>Best Learning</h6>
                                            <p>Curriculum balances rigorous academics with creative arts and sports.</p>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-lg-3 gap-2">
                                        <figure className="rounded-circle">
                                            <img src="/assets/images/index/Food.webp" alt="Food" />
                                        </figure>
                                        <div>
                                            <h6>Nutritious Food</h6>
                                            <p>We emphasize mental and physical well-being alongside academic achievement.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="position-absolute">
                                    <p>Nurturing young minds to be confident, compassionate, and ready for the world. A foundation for lifelong success.</p>
                                </div>
                                <div><img src="/assets/images/icon/baloons.svg" alt="baloon" className="bounce-slow" /></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ======== End of 1.3. About section ========  */}

            {/* ======== 1.4. Programs section ========  */}
            <section className="Programs">
                <div className="container">
                    <div className="row gy-lg-5 gy-4">
                        <div className="col-lg-3 col-md-3">
                            <div className="position-relative h-100" data-aos="flip-left">
                                <div className="d-flex flex-column justify-content-center align-items-center h-100 position-relative z-3">
                                    <figure className="d-flex justify-content-center align-items-center">
                                        <img src="/assets/images/icon/programs1.svg" alt="programs1" />
                                    </figure>
                                    <div className="text-center flex-grow-1">
                                        <h5>Academic Enrichment</h5>
                                        <p>Science fairs and Math Olympiads.</p>
                                    </div>
                                </div>
                                <div className="position-absolute"></div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3">
                            <div className="position-relative h-100" data-aos="flip-left">
                                <div className="d-flex flex-column justify-content-center align-items-center h-100">
                                    <figure className="d-flex justify-content-center align-items-center">
                                        <img src="/assets/images/icon/programs2.svg" alt="programs2" />
                                    </figure>
                                    <div className="text-center flex-grow-1">
                                        <h5>Sports and Fitness</h5>
                                        <p>Cricket, Basketball, Swimming, Yoga.</p>
                                    </div>
                                    <div className="position-absolute"></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="text-md-start text-center h-100">
                                <h2>Our Programs For Your Kids</h2>
                                <p>We integrate academic rigor with hands-on extracurricular activities to ensure every child thrives in a dynamic environment.</p>
                                <div className="d-flex gap-lg-4 gap-3 justify-content-md-start justify-content-center">
                                    <div>
                                        <Link to="/programs" className="hover1">Get Started</Link>
                                    </div>
                                    <div>
                                        <Link to="/programs" className="hover2">View All Programs</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3">
                            <div className="position-relative h-100" data-aos="flip-left">
                                <div className="d-flex flex-column justify-content-center align-items-center h-100">
                                    <figure className="d-flex justify-content-center align-items-center">
                                        <img src="/assets/images/icon/programs3.svg" alt="programs3" />
                                    </figure>
                                    <div className="text-center flex-grow-1">
                                        <h5>Arts and Culture</h5>
                                        <p>Music, Dance, Theater, Fine arts.</p>
                                    </div>
                                    <div className="position-absolute"></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3">
                            <div className="position-relative h-100" data-aos="flip-left">
                                <div className="d-flex flex-column justify-content-center align-items-center h-100">
                                    <figure className="d-flex justify-content-center align-items-center">
                                        <img src="/assets/images/icon/programs5.svg" alt="programs5" />
                                    </figure>
                                    <div className="text-center flex-grow-1">
                                        <h5>Clubs & Initiatives</h5>
                                        <p>Robotics, Debate club, NCC.</p>
                                    </div>
                                    <div className="position-absolute"></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3">
                            <div className="position-relative h-100" data-aos="flip-left">
                                <div className="d-flex flex-column justify-content-center align-items-center h-100">
                                    <figure className="d-flex justify-content-center align-items-center">
                                        <img src="/assets/images/icon/programs4.svg" alt="programs4" />
                                    </figure>
                                    <div className="text-center flex-grow-1">
                                        <h5>Toddler Program</h5>
                                        <p>Nurturing environment for youngest learners.</p>
                                    </div>
                                    <div className="position-absolute"></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-3">
                            <div className="position-relative h-100" data-aos="flip-left">
                                <div className="d-flex flex-column justify-content-center align-items-center h-100">
                                    <figure className="d-flex justify-content-center align-items-center">
                                        <img src="/assets/images/icon/programs6.svg" alt="programs6" />
                                    </figure>
                                    <div className="text-center flex-grow-1">
                                        <h5>Summer Enrichment</h5>
                                        <p>Skill-building, adventure, creative exploration.</p>
                                    </div>
                                    <div className="position-absolute"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ======== End of 1.4. Programs section ========  */}

            <div className="Courses_Choice_bg">
                {/* ======== 1.5. Courses section ========  */}
                <section className="Courses">
                    <div className="container">
                        <div className="d-flex justify-content-center align-items-center text-center flex-column mx-auto">
                            <h1>Awesome Activities For Kids</h1>
                            <p>Engaging activities designed to spark creativity, critical thinking, and a love for learning in every child.</p>
                        </div>
                        <div className="Courses_Slider">
                            {activitiesData.map((activity) => (
                                <div key={activity.id}>
                                    <div className="d-flex flex-column position-relative">
                                        <figure className='image-fixed-size-figure'>
                                            <img className="w-100" src={activity.image} alt={activity.alt} />
                                        </figure>
                                        <div className="d-flex flex-column text-center">
                                            <h4>{activity.title}</h4>
                                            <div className='fixed-content-card'>
                                                <p>{activity.description}</p>
                                            </div>
                                            <div>
                                                <Link to="/activities" className="hover3">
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

                {/* ======== 1.6. Choice section ========  */}
                <section className="Choice">
                    <div className="container">
                        <div className="row gy-md-0 gy-4">
                            <div className="col-lg-6 col-md-6">
                                <div className="d-flex gap-lg-4 gap-3 w-100 position-relative">
                                    <div className="d-flex flex-column gap-lg-4 gap-3 w-50">
                                        <div className="d-flex flex-column text-center">
                                            <h2>500+</h2>
                                            <h6>Enrolled Kids </h6>
                                        </div>
                                        <figure className="h-100">
                                            <img className="w-100 h-100" src="/assets/images/index/choiceImg_1.webp" alt="choiceImg_1" />
                                        </figure>
                                    </div>
                                    <div className="d-flex flex-column gap-lg-4 gap-3 w-50">
                                        <figure className="h-100">
                                            <img className="w-100 h-100" src="/assets/images/index/choiceImg_2.webp" alt="choiceImg_2" />
                                        </figure>
                                        <figure className="h-100">
                                            <img className="w-100 h-100" src="/assets/images/index/choiceImg_3.webp" alt="choiceImg_3" />
                                        </figure>
                                    </div>
                                    <div>
                                        <img className="position-absolute rounded-0 bounce-slow" src="/assets/images/icon/magicWand.svg"
                                            alt="magicWand" />
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6">
                                <div className="d-flex flex-column ps-lg-3 position-relative">
                                    <div className="text-md-start">
                                        <h2>Why Kinderworld Is The Perfect Choice</h2>
                                        <p>Our dedicated, experienced faculty focuses on nurturing individual talents and academic excellence. The curriculum balances rigorous academics with creative arts and sports for comprehensive growth.</p>
                                    </div>
                                    <div className="d-flex gap-md-0 gap-3">
                                        <div className="d-flex flex-column align-items-md-start align-items-center" data-aos="fade-up">
                                            <figure className="d-flex justify-content-center align-items-center">
                                                <img src="/assets/images/icon/basketBall.svg" alt="basketBall" />
                                            </figure>
                                            <div>
                                                <h6>Sport Activities</h6>
                                                <p>Expansive playgrounds encouraging physical fitness and teamwork.</p>
                                            </div>
                                        </div>
                                        <div className="d-flex flex-column align-items-md-start align-items-center" data-aos="fade-up">
                                            <figure className="d-flex justify-content-center align-items-center">
                                                <img src="/assets/images/icon/book.svg" alt="book" />
                                            </figure>
                                            <div>
                                                <h6>Creative Lessons</h6>
                                                <p>Arts and culture programs unleashing creativity.</p>
                                            </div>
                                        </div>
                                        <div className="d-flex flex-column align-items-md-start align-items-center" data-aos="fade-up">
                                            <figure className="d-flex justify-content-center align-items-center">
                                                <img src="/assets/images/icon/abc_board.svg" alt="abc_board" />
                                            </figure>
                                            <div>
                                                <h6>Easy Learning</h6>
                                                <p>Small class sizes ensuring personalized attention.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-lg-3 gap-2 justify-content-md-start justify-content-center">
                                        <div>
                                            <Link to="/classes" className="hover1">Get Started</Link>
                                        </div>
                                        <div>
                                            <Link to="/programs" className="hover2">View All Programs</Link>
                                        </div>
                                    </div>
                                    <div>
                                        <img className="position-absolute bounce-slow" src="/assets/images/icon/kite.svg" alt="kite" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* ======== End of 1.6. Choice section ========  */}
            </div>

            {/* ======== 1.7. Learning section ========  */}
            <section className="Learning">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-5 col-md-6">
                            <div className="d-flex flex-column">
                                <div className="text-md-start text-center" data-aos="fade-up">
                                    <h1>Play-Based Learning</h1>
                                    <p>We use play as a primary tool for learning, allowing children to explore concepts in a hands-on, engaging way that builds confidence and curiosity.</p>
                                </div>
                                <div className="d-flex flex-column gap-4">
                                    <div className="d-flex gap-lg-3" data-aos="fade-up">
                                        <figure className="rounded-circle d-flex justify-content-center align-items-center">
                                            <img src="/assets/images/icon/Clipboard.svg" alt="Clipboard" />
                                        </figure>
                                        <div>
                                            <h6>Reading & Writing</h6>
                                            <p className="pt-1">Building strong literacy skills from an early age.</p>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-lg-3" data-aos="fade-up">
                                        <figure className="rounded-circle d-flex justify-content-center align-items-center">
                                            <img src="/assets/images/icon/SchoolBell.svg" alt="SchoolBell" />
                                        </figure>
                                        <div>
                                            <h6>Events & Party</h6>
                                            <p className="pt-1">Celebrating milestones and cultural festivals together.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-lg-5 mt-4">
                                    <Link to="/about" className="hover1">Learn More</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7 col-md-6">
                            <div className="position-relative d-flex justify-content-md-end justify-content-center">
                                <figure style={{ height: "30rem", width: "30rem" }}>
                                    <img className="rounded-circle w-100" src="/assets/images/index/bookOnHead.webp" alt="bookOnHead"
                                        style={{ objectFit: "cover", height: "100%" }} />
                                </figure>
                                <div>
                                    <div>
                                        <img className="position-absolute bounce-slow" src="/assets/images/index/learning_Plane.webp" alt="plane" />
                                    </div>
                                    <div>
                                        <img className="position-absolute rotate-animation" src="/assets/images/index/turtle.webp" alt="turtle" />
                                    </div>
                                    <div>
                                        <img className="position-absolute bounce-slow" src="/assets/images/icon/learning_wand.svg" alt="magicWand" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ======== End of 1.7. Learning section ========  */}

            {/* ======== Leadership Messages Section - Side by Side ======== */}
            <section className="py-5" style={{ background: 'linear-gradient(135deg, #FFF5F7 0%, #FFE5EC 100%)' }}>
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold mb-3" style={{ color: '#2d245b' }}>Messages from Our Leadership</h2>
                        <p className="text-muted">Hear from our dedicated leaders who shape the vision and values of our school</p>
                    </div>

                    <div className="row g-4">
                        {/* Chairman Message */}
                        <div className="col-lg-6">
                            <div className="modern-message-card h-100">
                                <div className="message-image-wrapper-compact">
                                    <div className="gradient-border"></div>
                                    <img src={chairman} alt="Chairman" className="message-image" />
                                    <div className="image-overlay">
                                        <div className="role-badge">
                                            <i className="fa-solid fa-user-tie me-2"></i>
                                            Chairman
                                        </div>
                                    </div>
                                </div>

                                <div className="message-content-compact">
                                    <div className="message-header">
                                        <span className="message-label">Leadership Message</span>
                                        <h3 className="message-title-compact">Mr. Mohit</h3>
                                    </div>

                                    <div className="message-quote-compact">
                                        <i className="fa-solid fa-quote-left quote-icon-small"></i>
                                        <p>"Experience the magic of Kinderworld school"</p>
                                    </div>

                                    <div className={`message-text-compact ${chairmanExpanded ? 'expanded' : 'collapsed'}`}>
                                        <p>At <strong>Kinderworld School</strong> we believe that education is about shaping lives. Our vision is to create a vibrant learning community where curiosity is encouraged and every child reaches their highest potential.</p>

                                        {chairmanExpanded && (
                                            <>
                                                <p className="mt-3">We are committed to nurturing young minds into responsible, confident, and compassionate individuals. We emphasize respect, honesty, discipline, and empathy.</p>
                                                <p className="mt-3">Our purpose extends beyond examinations. We equip students with skills for critical thinking, problem-solving, and effective communication.</p>
                                            </>
                                        )}
                                    </div>

                                    <button
                                        className="read-more-btn-compact"
                                        onClick={() => setChairmanExpanded(!chairmanExpanded)}
                                    >
                                        {chairmanExpanded ? (
                                            <>Read Less <i className="fa-solid fa-chevron-up ms-2"></i></>
                                        ) : (
                                            <>Read More <i className="fa-solid fa-chevron-down ms-2"></i></>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Principal Message */}
                        <div className="col-lg-6">
                            <div className="modern-message-card h-100">
                                <div className="message-image-wrapper-compact">
                                    <div className="gradient-border"></div>
                                    <img src={principal} alt="Principal" className="message-image" />
                                    <div className="image-overlay">
                                        <div className="role-badge">
                                            <i className="fa-solid fa-user-graduate me-2"></i>
                                            Principal
                                        </div>
                                    </div>
                                </div>

                                <div className="message-content-compact">
                                    <div className="message-header">
                                        <span className="message-label">Principal's Desk</span>
                                        <h3 className="message-title-compact">Our Principal</h3>
                                    </div>

                                    <div className="message-quote-compact">
                                        <i className="fa-solid fa-quote-left quote-icon-small"></i>
                                        <p>"Fostering critical thinkers for a brighter tomorrow"</p>
                                    </div>

                                    <div className={`message-text-compact ${principalExpanded ? 'expanded' : 'collapsed'}`}>
                                        <p>At <strong>Kinderworld school</strong>, we are committed to providing a safe and nurturing environment where every child is encouraged to thrive. We blend academic rigor with extracurricular opportunities.</p>

                                        {principalExpanded && (
                                            <p className="mt-3">Our goal is to foster a community of critical thinkers equipped to meet the challenges of a rapidly changing world. We value the partnership between home and school.</p>
                                        )}
                                    </div>

                                    <button
                                        className="read-more-btn-compact"
                                        onClick={() => setPrincipalExpanded(!principalExpanded)}
                                    >
                                        {principalExpanded ? (
                                            <>Read Less <i className="fa-solid fa-chevron-up ms-2"></i></>
                                        ) : (
                                            <>Read More <i className="fa-solid fa-chevron-down ms-2"></i></>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <style>
                {`
                /* Modern Message Card Styles - Theme Aligned */
                .modern-message-card {
                    background: white;
                    border-radius: 30px;
                    overflow: hidden;
                    box-shadow: 0 10px 40px rgba(227, 61, 92, 0.15);
                    transition: all 0.4s ease;
                    display: flex;
                    flex-direction: column;
                    border: 3px solid transparent;
                }

                .modern-message-card:hover {
                    box-shadow: 0 15px 50px rgba(227, 61, 92, 0.25);
                    transform: translateY(-8px);
                    border-color: #E33D5C;
                }

                /* Compact Image Wrapper */
                .message-image-wrapper-compact {
                    position: relative;
                    width: 100%;
                    height: 280px;
                    overflow: hidden;
                    background: linear-gradient(135deg, #FFE5EC 0%, #FFF0F5 100%);
                }

                .gradient-border {
                    position: absolute;
                    inset: 0;
                    background: #E33D5C;
                    z-index: 0;
                    opacity: 0.1;
                }

                .message-image {
                    position: relative;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center top;
                    z-index: 1;
                    transition: transform 0.5s ease;
                }

                .modern-message-card:hover .message-image {
                    transform: scale(1.05);
                }

                .image-overlay {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    background: linear-gradient(to top, rgba(227, 61, 92, 0.9), transparent);
                    padding: 20px;
                    z-index: 2;
                }

                .role-badge {
                    display: inline-flex;
                    align-items: center;
                    background: white;
                    color: #E33D5C;
                    padding: 8px 20px;
                    border-radius: 25px;
                    font-weight: 700;
                    font-size: 0.85rem;
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
                    font-family: "Maven Pro", sans-serif;
                }

                /* Compact Message Content */
                .message-content-compact {
                    padding: 30px;
                    flex-grow: 1;
                    display: flex;
                    flex-direction: column;
                }

                .message-header {
                    margin-bottom: 20px;
                }

                .message-label {
                    display: inline-block;
                    background: #E33D5C;
                    color: white;
                    padding: 6px 16px;
                    border-radius: 20px;
                    font-size: 0.75rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    margin-bottom: 12px;
                    font-family: "Maven Pro", sans-serif;
                }

                .message-title-compact {
                    font-size: 1.75rem;
                    font-weight: 700;
                    color: #2d245b;
                    margin: 0;
                    line-height: 1.2;
                    font-family: "Maven Pro", sans-serif;
                    letter-spacing: -0.02em;
                }

                .message-quote-compact {
                    background: #FFF5F7;
                    padding: 18px 24px;
                    border-radius: 20px;
                    margin-bottom: 20px;
                    border-left: 4px solid #E33D5C;
                    box-shadow: 0 2px 10px rgba(227, 61, 92, 0.1);
                }

                .quote-icon-small {
                    font-size: 18px;
                    color: #E33D5C;
                    margin-bottom: 8px;
                }

                .message-quote-compact p {
                    font-style: italic;
                    font-weight: 600;
                    color: #2d245b;
                    margin: 0;
                    line-height: 1.6;
                    font-size: 0.95rem;
                    font-family: "Roboto", sans-serif;
                }

                .message-text-compact {
                    color: #666;
                    font-size: 1rem;
                    line-height: 1.75;
                    transition: max-height 0.5s ease, opacity 0.3s ease;
                    flex-grow: 1;
                    font-family: "Roboto", sans-serif;
                }

                .message-text-compact.collapsed {
                    max-height: 120px;
                    overflow: hidden;
                    position: relative;
                }

                .message-text-compact.collapsed::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 60px;
                    background: linear-gradient(to bottom, transparent, white);
                    pointer-events: none;
                }

                .message-text-compact.expanded {
                    max-height: 1000px;
                }

                .message-text-compact strong {
                    color: #2d245b;
                    font-weight: 700;
                }

                .message-text-compact p {
                    margin-bottom: 0;
                }

                /* Compact Read More Button */
                .read-more-btn-compact {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    margin-top: 20px;
                    padding: 12px 28px;
                    background: #E33D5C;
                    color: white;
                    border: none;
                    border-radius: 25px;
                    font-weight: 700;
                    font-size: 0.9rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 15px rgba(227, 61, 92, 0.3);
                    width: 100%;
                    font-family: "Maven Pro", sans-serif;
                    letter-spacing: 0.5px;
                }

                .read-more-btn-compact:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(227, 61, 92, 0.5);
                    background: #d32f4f;
                }

                .read-more-btn-compact i {
                    transition: transform 0.3s ease;
                }

                .read-more-btn-compact:hover i {
                    transform: translateY(2px);
                }

                /* Responsive Design */
                @media (max-width: 991px) {
                    .message-title-compact {
                        font-size: 1.5rem;
                    }

                    .message-image-wrapper-compact {
                        height: 240px;
                    }

                    .message-content-compact {
                        padding: 25px;
                    }
                }

                @media (max-width: 576px) {
                    .message-content-compact {
                        padding: 20px;
                    }

                    .message-title-compact {
                        font-size: 1.3rem;
                    }

                    .message-text-compact {
                        font-size: 0.95rem;
                    }

                    .message-image-wrapper-compact {
                        height: 220px;
                    }

                    .read-more-btn-compact {
                        padding: 10px 24px;
                        font-size: 0.85rem;
                    }
                }
                `}
            </style>

            {/* ======== 1.8. Teachers section ========  */}
            <section className="Teachers">
                <div className="container">
                    <hr />
                    <div className="d-flex justify-content-center align-items-center text-center flex-column mx-auto">
                        <h2>Experienced Teachers</h2>
                        <p>Our dedicated team of educators is committed to providing the best learning experience, nurturing each child's individual potential.</p>
                    </div>
                    {isTeachersLoading ? (
                        <LoadingSpinner message="Bringing you our best teachers..." />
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


                    <div className="d-flex justify-content-center mt-4">
                        <Link to="/teachers" className="hover1">View All Teachers</Link>
                    </div>
                </div>
            </section>
            {/* ======== End of 1.8. Teachers section ======== */}

            <div className="Courses_Choice_bg">
                {/* ======== 1.9. Testimonial section ======== */}
                <section className="Testimonial">
                    <div className="container">
                        <div className="position-relative text-center">
                            <h2>What Parents Say</h2>
                            <div className="Testimonial_Slider position-relative">
                                {/* Slide 1 */}
                                <div className="d-flex flex-column justify-content-center align-items-center">
                                    <figure>
                                        {/* <img className="rounded-circle" src="/assets/images/Testimonial/testimonial_1.webp" alt="testmional1" /> */}
                                        {/* Note: In original code, src ended with .html? probably .webp in real usage */}
                                        {/* Assuming typo in original, will use teacher_1 as placeholder if file missing */}
                                    </figure>
                                    <p>"Kinderworld has been a blessing for our family. The teachers are so caring and attentive, and our daughter loves going to school every day. We've seen such a positive change in her confidence."</p>
                                    <div className="d-flex gap-2 justify-content-center">
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                    </div>
                                    <div className="d-flex flex-column">
                                        <h5>Sandeep</h5>
                                        <p className="p-0">Artisan</p>
                                    </div>
                                </div>
                                {/* Slide 2 */}
                                <div className="d-flex flex-column justify-content-center align-items-center">
                                    <figure>
                                        {/* <img className="rounded-circle" src="/assets/images/Testimonial/testimonial_2.webp" alt="testmional2" /> */}
                                    </figure>
                                    <p>"The curriculum is excellent, balancing academics with sports and arts. My son has learned so much and made great friends. Highly recommended!"</p>
                                    <div className="d-flex gap-2 justify-content-center">
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                    </div>
                                    <div className="d-flex flex-column">
                                        <h5>Neelam</h5>
                                        <p className="p-0">Businesswoman</p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div>
                                    {/* <img className="position-absolute" src="/assets/images/icon/quotation_Marks.svg" alt="quotation_Marks" /> */}
                                </div>
                                <div>
                                    {/* <img className="position-absolute rotate-animation" src="/assets/images/index/ball.webp" alt="ball" /> */}
                                </div>
                                <div>
                                    {/* <img className="position-absolute bounce-slow" src="/assets/images/icon/kite.svg"
                                        alt="Testimonial_kite" /> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </section >
                {/* ======== End of 1.9. Testimonial section ========  */}

                {/* ======== 1.10. Moments section ========  */}
                <section className="Moments">
                    <div className="container">
                        <div className="d-flex justify-content-center align-items-center flex-column mx-auto text-center">
                            <h1>Amazing Moments</h1>
                            <p>Capturing the joy of learning, friendship, and discovery. Every day is a new adventure at Kinderworld.</p>
                        </div>
                        <div className="row gx-lg-4 gx-3 gy-sm-0 gy-3">
                            <div className="col-lg-4 col-sm-4">
                                <div className="d-flex flex-column gap-lg-4 gap-3 h-100">
                                    <div className="position-relative h-100" data-aos="flip-left">
                                        <figure className="h-100">
                                            <img className="w-100 h-100" src={moment1} alt="moments_1" />
                                        </figure>
                                        <div className="position-absolute justify-content-center align-items-end d-flex text-center">
                                            <h6>KinderWorld Moments</h6>
                                        </div>
                                    </div>
                                    <div className="position-relative h-100" data-aos="flip-left">
                                        <figure className="h-100">
                                            <img className="w-100 h-100" src={moment2} alt="moments_2" />
                                        </figure>
                                        <div className="position-absolute justify-content-center align-items-end d-flex text-center">
                                            <h6>KinderWorld Moments</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-sm-4">
                                <div className="d-flex flex-column gap-lg-4 gap-3 h-100">
                                    <div className="position-relative h-100">
                                        <figure className="h-100">
                                            <img className="w-100 h-100" src={moment3} alt="moments_3" />
                                        </figure>
                                        <div className="position-absolute justify-content-center align-items-end d-flex text-center">
                                            <h6>KinderWorld Moments</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-sm-4">
                                <div className="d-flex flex-column gap-lg-4 gap-3 h-100">
                                    <div className="position-relative h-100" data-aos="flip-left">
                                        <figure className="h-100">
                                            <img className="w-100 h-100" src={moment4} alt="moments_4" />
                                        </figure>
                                        <div className="position-absolute justify-content-center align-items-end d-flex text-center">
                                            <h6>KinderWorld Moments</h6>
                                        </div>
                                    </div>
                                    <div className="position-relative h-100" data-aos="flip-left">
                                        <figure className="h-100">
                                            <img className="w-100 h-100" src={moment5} alt="moments_5" />
                                        </figure>
                                        <div className="position-absolute justify-content-center align-items-end d-flex text-center">
                                            <h6>KinderWorld Moments</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="d-flex justify-content-center align-items-center">
                            <Link to="/gallery" className="hover4">View More</Link>
                        </div>
                    </div>
                </section>
                {/* ======== End of 1.10. Moments section ========  */}
            </div >

            {/* ======== 1.11. ChooseUs section ========  */}
            < section className="ChooseUs" >
                <div className="container">
                    <div className="row flex-md-row flex-column-reverse gy-md-0 gy-4">
                        <div className="col-lg-6 col-md-6">
                            <figure style={{ height: '600px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <img className="w-100 h-100" src="/assets/images/index/Parctise.jpg" alt="chooseUs" style={{ objectFit: 'cover' }} />
                            </figure>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="d-flex flex-column ps-lg-4 mt-lg-4 mt-md-3">
                                <div className="text-md-start text-center" data-aos="fade-up">
                                    <h2>Practice Based Learning</h2>
                                    <p>Our approach emphasizes learning by doing. Interactive experiments and real-world projects help students understand concepts deeply and retain knowledge better.
                                    </p>
                                </div>
                                <div className="d-flex flex-column gap-4">
                                    <div className="d-flex gap-lg-3 align-items-center">
                                        <figure className="rounded-circle d-flex justify-content-center align-items-center">
                                            <img src="/assets/images/icon/lab.svg" alt="lab" />
                                        </figure>
                                        <div>
                                            <h6>Science Based Experiments</h6>
                                            <p className="pt-1">Hands-on science activities to spark curiosity.</p>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-lg-3 align-items-center mt-lg-2">
                                        <figure className="rounded-circle d-flex justify-content-center align-items-center">
                                            <img src="/assets/images/icon/Ruler.svg" alt="Ruler" />
                                        </figure>
                                        <div>
                                            <h6>Mathematics and Experiments</h6>
                                            <p className="pt-1">Practical math applications for everyday life.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-lg-5 mt-4">
                                    <Link to="/contact" className="hover1">Get Started</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >
            {/* ======== End of 1.11. ChooseUs section ========  */}

            {/* Newsletter, FAQ, Enroll omitted for brevity, adding if needed or end here */}
        </>
    );
};
export default Home;

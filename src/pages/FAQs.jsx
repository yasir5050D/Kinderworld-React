import { useState, useEffect } from 'react';

// Import images
import faqImg from '../assets/images/Faq/FAQ_Img.webp';
import openBook from '../assets/images/Faq/OpenBook.webp';

const FAQs = () => {
    const [openIndex, setOpenIndex] = useState(0);

    useEffect(() => {
        if (window.AOS) {
            window.AOS.init();
        }
    }, []);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    const faqs = [
        {
            question: "What is the age range for admission?",
            answer: "We welcome children from ages 2 to 10 years old, offering tailored programs for toddlers, preschoolers, and primary students. Our curriculum is designed to meet the developmental needs of each age group."
        },
        {
            question: "What is the student-teacher ratio?",
            answer: "We maintain small class sizes to ensure personalized attention for every student. Our typical student-teacher ratio is 15:1, allowing teachers to mentor and support each child effectively."
        },
        {
            question: "Do you offer transportation services?",
            answer: "Yes, we provide safe and secure transportation services covering major routes in Baddi and surrounding areas. Our buses are equipped with safety features and supervised by trained staff."
        },
        {
            question: "What extracurricular activities are available?",
            answer: "We offer a wide range of activities including sports (cricket, basketball), creative arts (music, dance), and clubs (robotics, debate) to foster holistic development and allow students to explore their passions."
        }
    ];

    return (
        <>
            {/* ======== Subpage_Hero section ======== */}
            <section className="Subpage_Hero">
                <div className="container">
                    <div className="text-lg-start text-center" data-aos="fade-up">
                        <h1>Helps & FAQs</h1>
                        <p>Find answers to common questions about our admission process, curriculum, and school life. We are here to help you every step of the way.</p>
                    </div>
                </div>
            </section>
            {/* ======== End of Subpage_Hero section ======== */}

            {/* ======== FAQ section ======== */}
            <section className="FAQ z-2">
                <div className="container">
                    <div className="row justify-content-md-between flex-md-row flex-column-reverse gy-md-0 gy-4">
                        <div className="col-lg-5 col-md-5">
                            <div className="position-relative">
                                <figure className="m-0">
                                    <img className="w-100" src={faqImg} alt="FAQ_img" data-aos="zoom-in-up" />
                                </figure>
                                <div>
                                    <img className="position-absolute" src={openBook} alt="OpenBook" />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-7">
                            <div className="d-flex flex-column justify-content-center h-100" data-aos="fade-up">
                                <div className="accordion" id="accordionExample">
                                    {faqs.map((faq, index) => (
                                        <div className="accordion-item" key={index}>
                                            <h6 className="accordion-header">
                                                <button
                                                    className={`accordion-button ${openIndex === index ? '' : 'collapsed'}`}
                                                    type="button"
                                                    onClick={() => toggleAccordion(index)}
                                                    aria-expanded={openIndex === index}
                                                >
                                                    {faq.question}
                                                </button>
                                            </h6>
                                            <div
                                                className={`accordion-collapse collapse ${openIndex === index ? 'show' : ''}`}
                                            >
                                                <div className="accordion-body">
                                                    <p>{faq.answer}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ======== End of FAQ section ======== */}
        </>
    );
};

export default FAQs;

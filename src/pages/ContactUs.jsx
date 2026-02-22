import { useEffect } from 'react';

const Contact = () => {
    useEffect(() => {
        if (window.AOS) {
            window.AOS.init();
        }
    }, []);

    return (
        <>
            {/* ======== 2.1. Subpage_Hero section ======== */}
            <section className="Subpage_Hero">
                <div className="container">
                    <div className="text-lg-start text-center" data-aos="fade-up">
                        <h1>Contact Us</h1>
                        <p>Connect With Us Your child’s growth is our priority. Get in touch with the Kinderworld team to discuss enrollment, school hours, or any other inquiries. We look forward to welcoming you into our family!</p>
                    </div>
                </div>
            </section>
            {/* ======== End of 2.1. Subpage_Hero section ======== */}

            {/* ======== 3.1. Contact section ======== */}
            <section className="Contact">
                <div className="container">
                    <div className="row gy-lg-0 gy-4">
                        <div className="col-lg-6">
                            <div className="ps-lg-3 text-sm-start text-center" data-aos="fade-up">
                                <h3>Let’s Talk</h3>
                                <p>We are here to answer your questions. Fill out the form below and we'll get back to you shortly.</p>
                                <form className="d-flex flex-column">
                                    <div className="d-flex w-100 gap-3">
                                        <input type="text" placeholder="Your Name" required autoComplete="off" name="contactName" />
                                        <input type="email" placeholder="Email Address" required autoComplete="off" name="contactEmail" />
                                    </div>
                                    <div className="d-flex w-100 gap-3">
                                        <input type="number" placeholder="Phone Number" required autoComplete="off" name="contactNumber" />
                                        <input type="text" placeholder="Subject" required autoComplete="off" name="contactSubject" />
                                    </div>
                                    <textarea required placeholder="Write your message here" rows="5" name="contactMessage"></textarea>
                                    <button type="submit" className="hover1">Submit</button>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-1">
                            <div className="h-100 d-none d-lg-block">
                                <hr style={{ height: '100%', width: '1px', margin: '0 auto' }} />
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="d-flex flex-column" data-aos="fade-up">
                                <div className="text-sm-start text-center">
                                    <h3>Contact with us</h3>
                                    <p>Ready to learn more about our "place to shape little minds"? We’re excited to meet you and your little one!</p>
                                </div>
                                <div className="d-flex flex-column gap-lg-4 gap-3 mt-4">
                                    <div className="d-flex gap-lg-4 gap-3 align-items-center">
                                        <figure className="mb-0">
                                            <i className="fa-solid fa-home d-flex justify-content-center align-items-center"></i>
                                        </figure>
                                        <p className="mb-0">Kinderworld School, House no. 467, HBC Amravati Road, Phase 3, Baddi, Himachal Pradesh 173205</p>
                                    </div>
                                    <div className="d-flex gap-lg-4 gap-3 align-items-center">
                                        <figure className="mb-0">
                                            <i className="fa-solid fa-phone d-flex justify-content-center align-items-center"></i>
                                        </figure>
                                        <div>
                                            <p className="mb-0">+91 82190 72314</p>
                                            <p className="mb-0">+91 75918 72314</p>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-lg-4 gap-3 align-items-center">
                                        <figure className="mb-0">
                                            <i className="fa-solid fa-envelope d-flex justify-content-center align-items-center"></i>
                                        </figure>
                                        <p className="mb-0">Kinderworld2023@gmail.com</p>
                                    </div>
                                </div>
                                <div className="mt-lg-5 mt-sm-4 mt-4 text-sm-start text-center">
                                    <h3>Follow Us</h3>
                                    <div className="d-flex mt-lg-4 mt-3 gap-3 justify-content-sm-start justify-content-center">
                                        <a href="#">
                                            <figure className="mb-0">
                                                <i className="fa-brands fa-facebook d-flex justify-content-center align-items-center"></i>
                                            </figure>
                                        </a>
                                        <a href="#">
                                            <figure className="mb-0">
                                                <i className="fa-brands fa-instagram d-flex justify-content-center align-items-center"></i>
                                            </figure>
                                        </a>
                                        <a href="#">
                                            <figure className="mb-0">
                                                <i className="fa-brands fa-pinterest-p d-flex justify-content-center align-items-center"></i>
                                            </figure>
                                        </a>
                                        <a href="#">
                                            <figure className="mb-0">
                                                <i className="fa-brands fa-linkedin d-flex justify-content-center align-items-center"></i>
                                            </figure>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ======== End of 3.1. Contact section ======== */}

            {/* ======== 3.2. Map section ======== */}
            <section className="Map" data-aos="fade-up">
                <h1 className="d-none">Location Map</h1>
                <iframe
                    title="KINDERWORLD - Baddi"
                    src="https://www.google.com/maps?q=Kinderworld School, House no. 467, HBC Amravati Road, Phase 3, Baddi, Himachal Pradesh 173205&output=embed"
                    style={{ border: 0, width: '100%', height: '500px' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </section>
            {/* ======== End of 3.2. Map section ======== */}
        </>
    );
};

export default Contact;
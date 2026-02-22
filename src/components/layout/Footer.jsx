import { Link } from 'react-router-dom';
import footerLogo from '../../assets/images/Logo/LOGO.png';

const Footer = () => {
    return (
        <>
            <footer>
                <div className="container">
                    <div className="d-flex justify-content-center align-items-center flex-column">
                        <figure>
                            <Link to="/">
                                <img src={footerLogo} alt="footer_logo" style={{ height: '75px', width: 'auto' }} />
                            </Link>
                        </figure>
                        <ul className="d-flex justify-content-center align-items-center flex-md-nowrap flex-wrap gap-3 list-unstyled">
                            <li><Link to="/" className="text-decoration-none text-dark">Home</Link></li>
                            <li><Link to="/about" className="text-decoration-none text-dark">About us</Link></li>
                            <li><Link to="/programs" className="text-decoration-none text-dark">Programs</Link></li>
                            <li><Link to="/teachers" className="text-decoration-none text-dark">Team</Link></li>
                            <li><Link to="/gallery" className="text-decoration-none text-dark">Moments</Link></li>
                            <li><Link to="/activities" className="text-decoration-none text-dark">Activities</Link></li>
                            <li><Link to="/contact" className="text-decoration-none text-dark">Contact</Link></li>
                        </ul>
                        <hr className="w-100" />
                        <div className="d-flex gap-lg-3 gap-2 justify-content-center align-items-center">
                            <h6 className="mb-0">Opening Hours</h6>
                            <div className="vr"></div>
                            <p className="mb-0">Monday - Saturday</p>
                            <div className="vr"></div>
                            <p className="mb-0">08:00 AM - 05:00 PM</p>
                        </div>
                        <hr className="w-100" />
                        <div className="d-flex justify-content-md-center align-items-md-center flex-md-row flex-column w-100 gap-4">
                            <a href="#" className="text-decoration-none text-dark">
                                <div className="d-flex justify-content-md-center align-items-center gap-lg-4 gap-3">
                                    <figure className="mb-0"><i className="fa fa-home d-flex justify-content-center align-items-center fs-5"></i></figure>
                                    <div>
                                        <h6 className="mb-0">Address</h6>
                                        <p className="pt-lg-1 pt-md-2 mb-0"> # 467,HBC Amravati Road, Phase 3, Baddi, HP Distt. Solan - 173205</p>
                                    </div>
                                </div>
                            </a>
                            <div className="vr d-none d-md-block"></div>
                            <a href="#" className="text-decoration-none text-dark">
                                <div className="d-flex justify-content-md-center align-items-center gap-lg-4 gap-3">
                                    <figure className="mb-0"><i className="fa fa-envelope d-flex justify-content-center align-items-center fs-5"></i>
                                    </figure>
                                    <div>
                                        <h6 className="mb-0">Email Address</h6>
                                        <p className="pt-lg-1 pt-md-2 mb-0">Kinderworld2023@gmail.com</p>
                                    </div>
                                </div>
                            </a>
                            <div className="vr d-none d-md-block"></div>
                            <a href="#" className="text-decoration-none text-dark">
                                <div className="d-flex justify-content-md-center align-items-center gap-lg-4 gap-3">
                                    <figure className="mb-0"><i className="fa fa-phone d-flex justify-content-center align-items-center fs-5"></i>
                                    </figure>
                                    <div>
                                        <h6 className="mb-0">Phone Number</h6>
                                        <p className="pt-lg-1 pt-md-2 mb-0">+91 82190 72314</p>
                                    </div>
                                </div>
                            </a>
                            <div className="vr d-none d-md-block"></div>
                            <div className="d-flex justify-content-center align-items-center gap-3">
                                <a href="https://www.instagram.com/kinder_world_little_ones23?igsh=MW50bHd0ODl5bG1taA==" target="_blank" rel="noopener noreferrer" className="text-decoration-none" style={{ color: '#E1306C' }}>
                                    <figure className="mb-0">
                                        <i className="fa-brands fa-instagram d-flex justify-content-center align-items-center fs-5"></i>
                                    </figure>
                                </a>
                                <a href="https://www.facebook.com/share/17367y87ku/" target="_blank" rel="noopener noreferrer" className="text-decoration-none" style={{ color: '#1877F2' }}>
                                    <figure className="mb-0">
                                        <i className="fa-brands fa-facebook d-flex justify-content-center align-items-center fs-5"></i>
                                    </figure>
                                </a>
                            </div>
                        </div>
                        <hr className="mb-0 w-100" />
                        <div className="d-flex justify-content-center align-items-center w-100 flex-sm-row flex-column text-center py-3">
                            <p className="mb-0">Copyright &copy; <span id="year">{new Date().getFullYear()}</span> Kinderworld School. Powered by PiousDove. All Rights Reserved.</p>
                        </div>
                    </div>
                </div>
            </footer>
            {/* scroll to top  */}
            <div className="scrollToTop">
                <div className="arrowUp">
                    <i className="fa-solid fa-arrow-up"></i>
                </div>
                <div className="water">
                    <svg viewBox="0 0 560 20" className="water_wave water_wave_back">
                        <use xlinkHref="#wave"></use>
                    </svg>
                    <svg viewBox="0 0 560 20" className="water_wave water_wave_front">
                        <use xlinkHref="#wave"></use>
                    </svg>
                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"
                        viewBox="0 0 560 20" style={{ display: 'none' }}>
                        <symbol id="wave">
                            <path
                                d="M420,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C514,6.5,518,4.7,528.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H420z">
                            </path>
                            <path
                                d="M420,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C326,6.5,322,4.7,311.5,2.7C304.3,1.4,293.6-0.1,280,0c0,0,0,0,0,0v20H420z">
                            </path>
                            <path
                                d="M140,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C234,6.5,238,4.7,248.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H140z">
                            </path>
                            <path
                                d="M140,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C46,6.5,42,4.7,31.5,2.7C24.3,1.4,13.6-0.1,0,0c0,0,0,0,0,0l0,20H140z">
                            </path>
                        </symbol>
                    </svg>
                </div>
            </div>
        </>
    );
};

export default Footer;

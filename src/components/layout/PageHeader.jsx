import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const PageHeader = ({ title, breadcrumbs = [] }) => {
    return (
        <section className="pt-40 pb-20 bg-primary relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32"></div>

            <div className="container-custom relative z-10 text-center space-y-4">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-bold font-fredoka text-dark"
                >
                    {title}
                </motion.h1>

                <nav className="flex justify-center items-center space-x-2 font-bold text-dark/70">
                    <Link to="/" className="hover:text-dark transition-colors">Home</Link>
                    {breadcrumbs.map((crumb, i) => (
                        <div key={i} className="flex items-center space-x-2">
                            <span>/</span>
                            {crumb.path ? (
                                <Link to={crumb.path} className="hover:text-dark transition-colors">{crumb.name}</Link>
                            ) : (
                                <span className="text-secondary">{crumb.name}</span>
                            )}
                        </div>
                    ))}
                </nav>
            </div>
        </section>
    );
};

export default PageHeader;

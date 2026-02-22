const SectionTitle = ({ subtitle, title, description, centered = false, dark = false }) => {
    return (
        <div className={`space-y-4 mb-16 ${centered ? 'text-center max-w-2xl mx-auto' : 'max-w-xl'}`}>
            {subtitle && (
                <span className="text-accent1 font-bold tracking-widest uppercase text-sm block">
                    {subtitle}
                </span>
            )}
            <h2 className={`text-4xl md:text-5xl font-bold font-fredoka ${dark ? 'text-white' : 'text-dark'}`}>
                {title}
            </h2>
            {description && (
                <p className={`${dark ? 'text-gray-300' : 'text-gray-600'} text-lg leading-relaxed`}>
                    {description}
                </p>
            )}
        </div>
    );
};

export default SectionTitle;

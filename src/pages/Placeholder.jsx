const PagePlaceholder = ({ name }) => (
    <div className="pt-32 pb-16 min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
            <h1 className="text-6xl font-fredoka text-secondary">{name}</h1>
            <p className="text-xl text-gray-500">Exciting content coming soon!</p>
        </div>
    </div>
);

export default PagePlaceholder;

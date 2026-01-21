const NavLinks = ({ scrollToSection, className }) => {
    const links = ['home', 'features', 'upload','How it Works?', 'about'];

    return (
        <div className={className}>
            {links.map((link) => (
                <button
                    key={link}
                    onClick={() => scrollToSection(link)}
                    className="text-gray-700 hover:text-green-600 hover:bg-green-200 transition capitalize p-2 rounded-4xl cursor-pointer"
                >
                    {link === 'upload' ? 'Diagnose' : link}
                </button>
            ))}
        </div>
    );
};

export default NavLinks;

const MobileMenu = ({ scrollToSection, setIsMenuOpen }) => {
    const links = ['home', 'features', 'upload','How it Works?', 'about'];

    const handleClick = (link) => {
        scrollToSection(link);
        setIsMenuOpen(false);
    };

    return (
        <div className="md:hidden pb-4 space-y-2">
            {links.map((link) => (
                <button
                    key={link}
                    onClick={() => handleClick(link)}
                    className="block w-full text-left px-4 py-2 text-gray-700 cursor-pointer rounded-2xl hover:bg-[#c2f8b6] capitalize hover:text-green-400 transition delay-0 duration-300 ease-in-out hover:-translate-y-1"
                >
                    {link === 'upload' ? 'Diagnose' : link}
                </button>
            ))}
        </div>
    );
};

export default MobileMenu;

const FooterLinks = ({ title, links, scrollToSection }) => (
    <div>
        <h4 className="font-semibold mb-4">{title}</h4>
        <ul className="space-y-2 text-green-200">
            {links.map((link) => (
                <li key={link}>
                    <button
                        onClick={() => scrollToSection(link)}
                        className="hover:text-white transition capitalize"
                    >
                        {link === 'upload' ? 'Diagnose' : link === 'database' ? 'Disease Database' : link.toUpperCase() === 'FAQ' ? 'FAQ' : link}
                    </button>
                </li>
            ))}
        </ul>
    </div>
);

export default FooterLinks;

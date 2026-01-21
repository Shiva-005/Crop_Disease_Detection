import FooterBrand from './FooterBrand';
import FooterLinks from './FooterLinks';
import FooterContact from './FooterContact';

const Footer = ({ scrollToSection }) => (
    <footer className="bg-green-800 w-full  text-white py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-around items-center gap-8 mb-3">
                <FooterBrand />
                <FooterLinks title="Quick Links" links={['home', 'features', 'upload']} scrollToSection={scrollToSection} />
                {/* <FooterLinks title="Resources" links={['blogs', 'database', 'faq']} scrollToSection={scrollToSection} /> */}
                <FooterContact />
            </div>
        </div>
    </footer>
);

export default Footer;

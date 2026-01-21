import Navbar from '../components/Navbar/Navbar';
import HeroSection from '../components/HeroSection/HeroSection';
import FeaturesSection from '../components/FeaturesSection/FeaturesSection';
import UploadSection from '../components/UploadSection/UploadSection';
import HowItWorksSection from '../components/HowItWorksSection/HowItWorksSection';
import BlogsSection from '../components/BlogsSection/BlogsSection';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer/Footer';


const Home = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen custom-gradient flex flex-col items-center">
            <Navbar scrollToSection={scrollToSection} />
            <HeroSection scrollToSection={scrollToSection} />
            <FeaturesSection />
            <UploadSection />
            <HowItWorksSection />
            {/* <BlogsSection /> */}
            <AboutSection />
            <Footer scrollToSection={scrollToSection} />
        </div>
    );
};

export default Home;



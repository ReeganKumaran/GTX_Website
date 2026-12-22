import { motion } from 'framer-motion';
import Hero from './Hero';
import AboutUs from './About';
import Services from './Services';
import Ourdesign from './Ourdesign';
import TechStack from './TechStack';
import TimeLine from './TimeLine/TimeLine';
import HireDevelopers from './HireDevelopers';
import ContactFooter from './ContactFooter';
import usePageTitle from '../hooks/usePageTitle';

const SinglePage = () => {
  usePageTitle();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <section id="home" className="scroll-mt-24">
        <Hero />
      </section>
      
      <section id="about" className="scroll-mt-14">
        <motion.div {...fadeInUp}>
          <AboutUs />
        </motion.div>
        {/* <motion.div {...fadeInUp}>
          <MeetThePeople />
        </motion.div> */}
        <motion.div {...fadeInUp}>
          <TimeLine />
        </motion.div>
      </section>
      
      <section id="services" className="scroll-mt-14">
        <motion.div {...fadeInUp}>
          <Services />
        </motion.div>
        <motion.div {...fadeInUp}>
          <TechStack />
        </motion.div>
        <motion.div {...fadeInUp}>
          <Ourdesign />
        </motion.div>
      </section>
      
      {/* <motion.div {...fadeInUp}>
        <GreatSoftware />
      </motion.div> */}
      <section id="contact" className="scroll-mt-14">
        <motion.div {...fadeInUp}>
          <HireDevelopers />
        </motion.div>
        <motion.div {...fadeInUp}>
          <ContactFooter />
        </motion.div>
      </section>
      
    </motion.div>
  );
};

export default SinglePage;

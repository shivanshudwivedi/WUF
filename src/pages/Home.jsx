import Hero from '../components/Home/Hero';
import Motto from '../components/Home/Motto';
import Mission from '../components/Home/Mission';
import ImpactStats from '../components/Home/ImpactStats';
import ServicesSlider from '../components/Home/ServicesSlider';
import SuccessStories from '../components/Home/SuccessStories';
import Testimonials from '../components/Home/Testimonials';
import Partners from '../components/Home/Partners';
import Newsletter from '../components/Home/Newsletter';

const Home = () => {
  return (
    <div>
      <Hero />
      <Motto />
      <Mission />
      <ImpactStats />
      <ServicesSlider />
      <SuccessStories />
      <Testimonials />
      <Partners />
      <Newsletter />
    </div>
  );
};

export default Home;

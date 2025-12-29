import { Link } from 'react-router-dom';
import { FaHeart, FaHandsHelping } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-primary-50 overflow-hidden">
      <div className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-display mb-6 animate-fade-in">
            Building Peace,
            <span className="block text-primary-600">Empowering Communities</span>
          </h1>
          <p className="text-body text-xl mb-8 max-w-2xl mx-auto animate-slide-up">
            Join us in our mission to create a more united, peaceful, and prosperous world. 
            Together, we can make a lasting difference in the lives of those who need it most.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
            <Link to="/donate" className="btn-primary inline-flex items-center space-x-2">
              <FaHeart />
              <span>Make a Donation</span>
            </Link>
            <Link to="/volunteer" className="btn-secondary inline-flex items-center space-x-2">
              <FaHandsHelping />
              <span>Become a Volunteer</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
    </section>
  );
};

export default Hero;


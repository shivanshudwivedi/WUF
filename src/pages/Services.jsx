import { services } from '../data/services';
import ServiceCard from '../components/Services/ServiceCard';
import { Link } from 'react-router-dom';
import { FaHeart, FaHandsHelping } from 'react-icons/fa';

const Services = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Our Services
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Comprehensive programs designed to address critical needs and create sustainable positive change in communities around the world.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-container bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-br from-gray-50 to-primary-50 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Your support helps us continue these vital programs and expand our reach to more communities in need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/donate" className="btn-primary inline-flex items-center justify-center space-x-2">
              <FaHeart />
              <span>Support Our Work</span>
            </Link>
            <Link to="/volunteer" className="btn-secondary inline-flex items-center justify-center space-x-2">
              <FaHandsHelping />
              <span>Volunteer With Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { 
  FaHandHoldingHeart, 
  FaGraduationCap, 
  FaHeartbeat, 
  FaChartLine, 
  FaLeaf, 
  FaDove, 
  FaUsers 
} from 'react-icons/fa';
import { services } from '../../data/services';
import { Link } from 'react-router-dom';

const iconMap = {
  FaHandHoldingHeart,
  FaGraduationCap,
  FaHeartbeat,
  FaChartLine,
  FaLeaf,
  FaDove,
  FaUsers
};

const ServicesSlider = () => {
  return (
    <section className="section-container bg-white">
      <div className="text-center mb-12">
        <h2 className="heading-section mb-4">Our Services</h2>
        <p className="text-body text-xl max-w-2xl mx-auto">
          Comprehensive programs designed to create lasting positive change in communities worldwide
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          className="services-swiper pb-12"
        >
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <SwiperSlide key={service.id}>
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg p-8 sm:p-12 min-h-[400px] flex flex-col">
                  <div className="flex items-start space-x-6 mb-6">
                    <div className="w-16 h-16 flex-shrink-0 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center">
                      <IconComponent className="text-white text-3xl" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <ul className="space-y-3">
                      {service.features.slice(0, 4).map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mt-8">
                    <Link 
                      to="/services" 
                      className="inline-block text-primary-600 font-semibold hover:text-primary-700 transition-colors"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default ServicesSlider;


import { 
  FaHandHoldingHeart, 
  FaGraduationCap, 
  FaHeartbeat, 
  FaChartLine, 
  FaLeaf, 
  FaDove, 
  FaUsers 
} from 'react-icons/fa';

const iconMap = {
  FaHandHoldingHeart,
  FaGraduationCap,
  FaHeartbeat,
  FaChartLine,
  FaLeaf,
  FaDove,
  FaUsers
};

const ServiceCard = ({ service }) => {
  const IconComponent = iconMap[service.icon];

  return (
    <div className="card group hover:-translate-y-2 h-full flex flex-col">
      <div className="flex items-start space-x-4 mb-6">
        <div className="w-14 h-14 flex-shrink-0 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
          <IconComponent className="text-white text-2xl" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
            {service.title}
          </h3>
        </div>
      </div>
      
      <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
        {service.description}
      </p>
      
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Key Services:</h4>
        <ul className="space-y-2">
          {service.features.map((feature, index) => (
            <li key={index} className="flex items-start space-x-3 text-sm text-gray-700">
              <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ServiceCard;


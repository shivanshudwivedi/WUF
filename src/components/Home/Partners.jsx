import { partners } from '../../data/partners';
import { FaHandshake } from 'react-icons/fa';

const Partners = () => {
  return (
    <section className="section-container bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="heading-section mb-4">Our Partners</h2>
        <p className="text-body text-xl max-w-2xl mx-auto">
          Working together with leading organizations to maximize our impact
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {partners.map((partner) => (
          <div 
            key={partner.id}
            className="bg-white rounded-xl p-6 flex flex-col items-center justify-center hover:shadow-lg transition-shadow group"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mb-4 group-hover:from-primary-500 group-hover:to-primary-700 transition-all">
              <FaHandshake className="text-3xl text-primary-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-center font-semibold text-gray-900 text-sm leading-tight mb-2">
              {partner.name}
            </h3>
            <span className="text-xs text-gray-500 text-center">{partner.type}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Partners;


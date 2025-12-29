import { FaGlobeAmericas, FaHandsHelping, FaHeart } from 'react-icons/fa';

const Mission = () => {
  const values = [
    {
      icon: FaGlobeAmericas,
      title: "Global Unity",
      description: "Building bridges across cultures, religions, and communities to foster understanding and cooperation."
    },
    {
      icon: FaHandsHelping,
      title: "Compassionate Action",
      description: "Responding to needs with immediate support and sustainable long-term solutions that empower communities."
    },
    {
      icon: FaHeart,
      title: "Lasting Impact",
      description: "Creating meaningful change that transforms lives and builds resilient, self-sufficient communities."
    }
  ];

  return (
    <section className="section-container bg-white">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="heading-section mb-6">Our Mission</h2>
        <p className="text-body text-xl">
          World Unity Foundation is dedicated to building world peace, providing essential resources to those in need, 
          and creating opportunities for meaningful volunteer engagement. We believe that through collective action and 
          compassion, we can create a more just, peaceful, and prosperous world for all.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {values.map((value, index) => (
          <div 
            key={index}
            className="card text-center group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform">
              <value.icon className="text-white text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
            <p className="text-gray-600 leading-relaxed">{value.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Mission;


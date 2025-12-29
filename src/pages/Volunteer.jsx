import VolunteerForm from '../components/Volunteer/VolunteerForm';
import { testimonials } from '../data/testimonials';
import { FaHeart, FaUsers, FaGlobeAmericas, FaStar } from 'react-icons/fa';

const Volunteer = () => {
  const benefits = [
    {
      icon: FaHeart,
      title: "Make a Real Difference",
      description: "Your time and skills directly impact lives and communities in meaningful ways."
    },
    {
      icon: FaUsers,
      title: "Join a Global Community",
      description: "Connect with like-minded individuals from around the world who share your passion for change."
    },
    {
      icon: FaGlobeAmericas,
      title: "Flexible Opportunities",
      description: "Choose from local, remote, or international volunteering options that fit your schedule."
    },
    {
      icon: FaStar,
      title: "Develop New Skills",
      description: "Gain valuable experience and skills while contributing to causes you care about."
    }
  ];

  const volunteerTestimonials = testimonials.filter(t => 
    t.role.toLowerCase().includes('volunteer')
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Volunteer With Us
          </h1>
          <p className="text-xl text-primary-100">
            Join our global community of changemakers and help create a more peaceful, 
            equitable world. Your time and talents can transform lives.
          </p>
        </div>
      </section>

      {/* Why Volunteer Section */}
      <section className="section-container bg-white">
        <div className="text-center mb-12">
          <h2 className="heading-section mb-4">Why Volunteer With WUF?</h2>
          <p className="text-body text-xl max-w-2xl mx-auto">
            Volunteering with World Unity Foundation offers unique opportunities to contribute 
            to global peace and community development while growing personally and professionally.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
                <benefit.icon className="text-white text-2xl" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Application Form Section */}
      <section className="section-container bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-section mb-4">Apply to Volunteer</h2>
            <p className="text-body text-xl">
              Fill out the form below to start your volunteering journey with us. 
              We'll match you with opportunities that align with your interests and availability.
            </p>
          </div>

          <div className="card">
            <VolunteerForm />
          </div>
        </div>
      </section>

      {/* Volunteer Stories */}
      {volunteerTestimonials.length > 0 && (
        <section className="section-container bg-white">
          <div className="text-center mb-12">
            <h2 className="heading-section mb-4">Volunteer Stories</h2>
            <p className="text-body text-xl max-w-2xl mx-auto">
              Hear from our volunteers about their experiences and the impact they've made
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {volunteerTestimonials.map((testimonial) => (
              <div key={testimonial.id} className="card">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-sm text-gray-500">{testimonial.location}</div>
                  </div>
                </div>
                <p className="text-gray-700 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Volunteer;

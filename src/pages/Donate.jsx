import DonationForm from '../components/Donate/DonationForm';
import { FaShieldAlt, FaChartLine, FaHandHoldingHeart, FaUsers } from 'react-icons/fa';

const Donate = () => {
  const impactExamples = [
    { amount: 25, impact: "Provides a week of nutritious meals for a child" },
    { amount: 50, impact: "Supplies educational materials for 5 students" },
    { amount: 100, impact: "Funds medical care for a family in need" },
    { amount: 250, impact: "Supports a micro-loan for a woman entrepreneur" },
    { amount: 500, impact: "Provides clean water access for a small community" },
    { amount: 1000, impact: "Funds disaster relief supplies for 50 families" }
  ];

  const transparencyStats = [
    {
      icon: FaChartLine,
      percentage: "85%",
      label: "Program Services",
      description: "Goes directly to our programs and services"
    },
    {
      icon: FaUsers,
      percentage: "10%",
      label: "Fundraising",
      description: "Invested in sustainable fundraising"
    },
    {
      icon: FaShieldAlt,
      percentage: "5%",
      label: "Administration",
      description: "Covers operational and administrative costs"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Make a Difference Today
          </h1>
          <p className="text-xl text-primary-100">
            Your generous donation helps us continue our mission to build peace, 
            provide essential resources, and empower communities worldwide.
          </p>
        </div>
      </section>

      {/* Impact Message */}
      <section className="section-container bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaHandHoldingHeart className="text-white text-3xl" />
          </div>
          <h2 className="heading-section mb-6">Every Dollar Makes an Impact</h2>
          <p className="text-body text-xl mb-8">
            Last year, with the support of donors like you, we reached over 50,000 people across 100+ countries. 
            Your contribution directly transforms lives and builds stronger, more resilient communities.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-8">
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-1">50K+</div>
              <div className="text-sm text-gray-600">Lives Impacted</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-1">100+</div>
              <div className="text-sm text-gray-600">Countries</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-1">1K+</div>
              <div className="text-sm text-gray-600">Volunteers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-1">500+</div>
              <div className="text-sm text-gray-600">Partners</div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="section-container bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="text-center mb-12">
          <h2 className="heading-section mb-4">Transparency & Accountability</h2>
          <p className="text-body text-xl max-w-2xl mx-auto">
            We believe in complete transparency. Here's how your donations are used to maximize impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-8">
          {transparencyStats.map((stat, index) => (
            <div key={index} className="card text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-white text-2xl" />
              </div>
              <div className="text-4xl font-bold text-primary-600 mb-2">{stat.percentage}</div>
              <div className="font-semibold text-gray-900 mb-2">{stat.label}</div>
              <p className="text-sm text-gray-600">{stat.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a href="#" className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
            View Our Annual Financial Reports →
          </a>
        </div>
      </section>

      {/* Impact Calculator */}
      <section className="section-container bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-section mb-4">Your Impact Calculator</h2>
            <p className="text-body text-xl">
              See the tangible difference your donation can make
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {impactExamples.map((example, index) => (
              <div key={index} className="card border-l-4 border-primary-500">
                <div className="text-2xl font-bold text-primary-600 mb-2">${example.amount}</div>
                <p className="text-gray-700">{example.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="section-container bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-section mb-4">Complete Your Donation</h2>
            <p className="text-body text-xl">
              Choose your donation amount and see your impact come to life
            </p>
          </div>

          <div className="card">
            <DonationForm />
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              Prefer to donate by phone or mail?
            </p>
            <div className="space-y-2 text-gray-700">
              <p><strong>Phone:</strong> +1 (416) 555-0123</p>
              <p><strong>Mail:</strong> World Unity Foundation, 123 Unity Street, Toronto, ON M5V 3A8, Canada</p>
            </div>
          </div>
        </div>
      </section>

      {/* Other Ways to Give */}
      <section className="section-container bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="heading-section mb-6">Other Ways to Give</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-2">Legacy Gifts</h3>
              <p className="text-gray-600 text-sm">Include WUF in your will or estate planning</p>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-2">Corporate Matching</h3>
              <p className="text-gray-600 text-sm">Double your impact with employer matching programs</p>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-2">Stock Donations</h3>
              <p className="text-gray-600 text-sm">Donate appreciated securities for tax benefits</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;

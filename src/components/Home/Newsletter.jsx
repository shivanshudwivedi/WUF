import { useState } from 'react';
import { FaEnvelope } from 'react-icons/fa';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setMessage('Thank you for subscribing! Check your email for confirmation.');
      setEmail('');
      setName('');
      setLoading(false);
      
      setTimeout(() => setMessage(''), 5000);
    }, 1000);
  };

  return (
    <section className="section-container bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <FaEnvelope className="text-3xl" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Stay Connected</h2>
        <p className="text-xl text-primary-100 mb-8">
          Subscribe to our newsletter to receive updates about our programs, impact stories, and ways you can get involved.
        </p>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              required
              className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-primary-300"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              required
              className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-primary-300"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto bg-white text-primary-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Subscribing...' : 'Subscribe Now'}
          </button>
          
          {message && (
            <div className="mt-4 p-4 bg-white/20 rounded-lg text-white">
              {message}
            </div>
          )}
        </form>

        <p className="mt-6 text-sm text-primary-200">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;


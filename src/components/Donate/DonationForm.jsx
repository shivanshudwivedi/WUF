import { useState } from 'react';
import { services } from '../../data/services';

const DonationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    amount: '',
    frequency: 'one-time',
    designation: 'general',
    tribute: '',
    message: ''
  });

  const [selectedAmount, setSelectedAmount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const presetAmounts = [25, 50, 100, 250, 500, 1000];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount);
    setFormData(prev => ({
      ...prev,
      amount: amount.toString()
    }));
  };

  const handleCustomAmount = (e) => {
    setSelectedAmount(null);
    setFormData(prev => ({
      ...prev,
      amount: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      
      // Reset after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          amount: '',
          frequency: 'one-time',
          designation: 'general',
          tribute: '',
          message: ''
        });
        setSelectedAmount(null);
      }, 5000);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You for Your Generosity!</h3>
        <p className="text-gray-600 mb-4">
          Your donation of ${formData.amount} will make a meaningful difference in the lives of those we serve.
        </p>
        <p className="text-sm text-gray-500">
          A tax receipt will be sent to your email address within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Donation Amount */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Select Donation Amount *
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-4">
          {presetAmounts.map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => handleAmountSelect(amount)}
              className={`py-3 px-4 rounded-lg border-2 font-semibold transition-all ${
                selectedAmount === amount
                  ? 'border-primary-600 bg-primary-50 text-primary-700'
                  : 'border-gray-300 hover:border-primary-400 text-gray-700'
              }`}
            >
              ${amount}
            </button>
          ))}
        </div>
        <div>
          <label htmlFor="customAmount" className="block text-sm text-gray-600 mb-2">
            Or enter custom amount
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
            <input
              type="number"
              id="customAmount"
              value={selectedAmount ? '' : formData.amount}
              onChange={handleCustomAmount}
              min="1"
              required
              className="input-field pl-8"
              placeholder="Enter amount"
            />
          </div>
        </div>
      </div>

      {/* Frequency */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Donation Frequency *
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { value: 'one-time', label: 'One-Time' },
            { value: 'monthly', label: 'Monthly' },
            { value: 'yearly', label: 'Yearly' }
          ].map((option) => (
            <label
              key={option.value}
              className={`flex items-center justify-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                formData.frequency === option.value
                  ? 'border-primary-600 bg-primary-50'
                  : 'border-gray-300 hover:border-primary-400'
              }`}
            >
              <input
                type="radio"
                name="frequency"
                value={option.value}
                checked={formData.frequency === option.value}
                onChange={handleChange}
                className="sr-only"
              />
              <span className={`font-medium ${
                formData.frequency === option.value ? 'text-primary-700' : 'text-gray-700'
              }`}>
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Personal Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="input-field"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="input-field"
            placeholder="john@example.com"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number (Optional)
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="input-field"
            placeholder="+1 (123) 456-7890"
          />
        </div>
      </div>

      {/* Designation */}
      <div>
        <label htmlFor="designation" className="block text-sm font-medium text-gray-700 mb-2">
          Designate Your Donation *
        </label>
        <select
          id="designation"
          name="designation"
          value={formData.designation}
          onChange={handleChange}
          required
          className="input-field"
        >
          <option value="general">General Fund - Where Most Needed</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.title}
            </option>
          ))}
        </select>
      </div>

      {/* Tribute/Memorial */}
      <div>
        <label htmlFor="tribute" className="block text-sm font-medium text-gray-700 mb-2">
          Tribute or Memorial (Optional)
        </label>
        <input
          type="text"
          id="tribute"
          name="tribute"
          value={formData.tribute}
          onChange={handleChange}
          className="input-field"
          placeholder="In honor of / In memory of..."
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
          Message (Optional)
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="3"
          className="textarea-field"
          placeholder="Share why you're donating or leave a message..."
        />
      </div>

      {/* Tax Receipt Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          <strong>Tax Receipt:</strong> A tax-deductible receipt will be automatically sent to your email address. 
          World Unity Foundation is a registered charity, and your donation is tax-deductible to the fullest extent allowed by law.
        </p>
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Processing...' : `Donate $${formData.amount || '0'} ${formData.frequency === 'one-time' ? '' : formData.frequency}`}
        </button>
      </div>

      <p className="text-xs text-center text-gray-600">
        By submitting this form, you agree to our terms and privacy policy. Your information is secure and will never be shared.
      </p>
    </form>
  );
};

export default DonationForm;


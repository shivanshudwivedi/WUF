import { successStories } from '../../data/successStories';
import { FaMapMarkerAlt, FaCalendar } from 'react-icons/fa';

const SuccessStories = () => {
  const featuredStories = successStories.slice(0, 3);

  return (
    <section className="section-container bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="text-center mb-12">
        <h2 className="heading-section mb-4">Success Stories</h2>
        <p className="text-body text-xl max-w-2xl mx-auto">
          Real stories of hope, transformation, and lasting impact from communities we serve
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredStories.map((story) => (
          <div 
            key={story.id}
            className="card group hover:-translate-y-2"
          >
            <div className="mb-4">
              <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                {story.category}
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
              {story.title}
            </h3>
            
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center space-x-1">
                <FaMapMarkerAlt className="text-primary-500" />
                <span>{story.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <FaCalendar className="text-primary-500" />
                <span>{story.date}</span>
              </div>
            </div>
            
            <p className="text-gray-600 leading-relaxed mb-4">
              {story.summary}
            </p>
            
            <div className="pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-center">
                {Object.entries(story.impact).slice(0, 2).map(([key, value], index) => (
                  <div key={index}>
                    <div className="font-bold text-primary-600 text-lg">{value}</div>
                    <div className="text-xs text-gray-600 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SuccessStories;


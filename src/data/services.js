export const services = [
  {
    id: 1,
    title: "Humanitarian Aid & Relief Services",
    icon: "FaHandHoldingHeart",
    shortDescription: "Providing emergency support and long-term recovery assistance to communities in crisis.",
    description: "We respond swiftly to disasters and crises, providing essential support to those who need it most. Our comprehensive relief programs ensure that affected communities receive immediate aid and long-term recovery assistance.",
    features: [
      "Emergency disaster response including food, clean water, shelter, and medical supplies",
      "Support for refugees and displaced communities",
      "Crisis response coordination with local and international partners",
      "Long-term rehabilitation and recovery after natural or man-made disasters"
    ]
  },
  {
    id: 2,
    title: "Education & Skill Development",
    icon: "FaGraduationCap",
    shortDescription: "Empowering through education and building skills for a brighter future.",
    description: "Education is the foundation of progress. We provide access to quality education and skill development programs that empower individuals to build better futures for themselves and their communities.",
    features: [
      "Free and subsidized education programs for underprivileged children",
      "Scholarship and sponsorship opportunities for deserving students",
      "Digital literacy and technology access initiatives",
      "Vocational training and employability skill development programs",
      "Adult education and literacy enhancement programs"
    ]
  },
  {
    id: 3,
    title: "Healthcare & Wellness Services",
    icon: "FaHeartbeat",
    shortDescription: "Ensuring access to quality healthcare and promoting wellness for all.",
    description: "Good health is a fundamental right. We work to ensure that everyone has access to quality healthcare services, mental health support, and wellness programs that improve quality of life.",
    features: [
      "Free medical camps and routine health check-ups",
      "Mental health awareness, counseling, and support programs",
      "Maternal and child healthcare services",
      "Nutrition support and malnutrition prevention initiatives",
      "Health education and disease prevention campaigns"
    ]
  },
  {
    id: 4,
    title: "Poverty Alleviation & Economic Empowerment",
    icon: "FaChartLine",
    shortDescription: "Breaking the cycle of poverty through economic empowerment and opportunity.",
    description: "We believe in creating sustainable pathways out of poverty. Our economic empowerment programs provide resources, training, and support to help individuals and families achieve financial independence.",
    features: [
      "Micro-grants and micro-loans for small entrepreneurs and families",
      "Livelihood generation and income-support programs",
      "Women and youth economic empowerment initiatives",
      "Financial literacy and responsible money management education",
      "Sustainable income-generation and self-reliance projects"
    ]
  },
  {
    id: 5,
    title: "Environmental Sustainability",
    icon: "FaLeaf",
    shortDescription: "Protecting our planet for current and future generations.",
    description: "Environmental sustainability is crucial for our collective future. We implement programs that protect ecosystems, combat climate change, and promote sustainable practices in communities worldwide.",
    features: [
      "Climate awareness and environmental education programs",
      "Tree plantation, reforestation, and conservation initiatives",
      "Clean water access and sanitation improvement projects",
      "Waste management, recycling, and pollution reduction programs",
      "Community education on sustainable development practices"
    ]
  },
  {
    id: 6,
    title: "Peacebuilding & Global Unity Initiatives",
    icon: "FaDove",
    shortDescription: "Fostering peace, dialogue, and unity across cultures and communities.",
    description: "Building a peaceful world requires active effort and collaboration. Our peacebuilding programs bring people together, promote understanding, and develop leaders committed to global unity and harmony.",
    features: [
      "Intercultural and interfaith dialogue programs",
      "Conflict resolution and peace education workshops",
      "Global youth leadership and cultural exchange programs",
      "Community harmony and social unity campaigns",
      "International collaboration projects promoting peace and cooperation"
    ]
  },
  {
    id: 7,
    title: "Community Development Programs",
    icon: "FaUsers",
    shortDescription: "Building stronger, more resilient communities through comprehensive development.",
    description: "Strong communities are built through collective effort and comprehensive support. We work with local communities to develop infrastructure, leadership, and resources that create lasting positive change.",
    features: [
      "Infrastructure support including schools, sanitation facilities, and community centers",
      "Rural and urban community upliftment initiatives",
      "Improved access to clean water, electricity, and basic services",
      "Local leadership development and civic engagement programs",
      "Community resilience building and capacity development initiatives",
      "Support for newcomers and immigrants in Canada",
      "Hosting refugees on arrival and integration support"
    ]
  }
];

export const getServiceById = (id) => {
  return services.find(service => service.id === id);
};

export const getServiceByTitle = (title) => {
  return services.find(service => service.title === title);
};


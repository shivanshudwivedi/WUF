export const successStories = [
  {
    id: 1,
    title: "Rebuilding Lives After the Flood",
    location: "Bangladesh",
    category: "Humanitarian Aid",
    image: null,
    summary: "After devastating floods displaced thousands, WUF provided emergency relief and helped 500 families rebuild their homes and livelihoods.",
    details: "In the aftermath of severe flooding, our rapid response team delivered food, clean water, and medical supplies to over 2,000 affected individuals. We then implemented a long-term recovery program that helped families rebuild their homes and restart their small businesses.",
    impact: {
      familiesHelped: 500,
      duration: "6 months",
      volunteers: 50
    },
    date: "2024"
  },
  {
    id: 2,
    title: "Education for Every Child",
    location: "Rural Kenya",
    category: "Education",
    image: null,
    summary: "Established three new schools providing free education to over 1,200 children who previously had no access to formal schooling.",
    details: "Through community partnerships and donor support, we built three fully-equipped schools with qualified teachers, learning materials, and daily meals for students. The program also includes adult literacy classes in the evenings.",
    impact: {
      studentsEnrolled: 1200,
      schoolsBuilt: 3,
      teachers: 24
    },
    date: "2023-2024"
  },
  {
    id: 3,
    title: "Empowering Women Entrepreneurs",
    location: "India & Pakistan",
    category: "Economic Empowerment",
    image: null,
    summary: "Micro-loan program helped 300 women start sustainable businesses, lifting their families out of poverty.",
    details: "Our women's economic empowerment program provided micro-loans, business training, and mentorship to aspiring female entrepreneurs. Within a year, 85% of participants reported significant income increases and improved family living standards.",
    impact: {
      womenEmpowered: 300,
      businessesCreated: 280,
      averageIncomeIncrease: "150%"
    },
    date: "2023-2024"
  },
  {
    id: 4,
    title: "Welcoming New Canadians",
    location: "Toronto & Vancouver, Canada",
    category: "Community Development",
    image: null,
    summary: "Comprehensive refugee settlement program helped 150 families successfully integrate into Canadian society.",
    details: "Our refugee support initiative provides airport reception, temporary housing assistance, language training, job placement support, and cultural integration programs. Families receive ongoing support for their first year in Canada.",
    impact: {
      familiesSupported: 150,
      jobPlacements: 200,
      languageStudents: 350
    },
    date: "2024"
  }
];

export const getStoryById = (id) => {
  return successStories.find(story => story.id === id);
};

export const getStoriesByCategory = (category) => {
  return successStories.filter(story => story.category === category);
};


export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Volunteer - Education Program",
    image: null,
    quote: "Volunteering with World Unity Foundation has been life-changing. Seeing the impact of education on children's lives reminds me why this work matters so much.",
    location: "Toronto, Canada"
  },
  {
    id: 2,
    name: "Dr. Rajesh Kumar",
    role: "Medical Volunteer",
    image: null,
    quote: "The healthcare programs reach communities that desperately need support. I'm proud to contribute my skills to such meaningful work.",
    location: "Mumbai, India"
  },
  {
    id: 3,
    name: "Maria Garcia",
    role: "Donor & Supporter",
    image: null,
    quote: "World Unity Foundation's transparency and commitment to making real change convinced me to become a monthly donor. I've seen firsthand how my contributions help.",
    location: "Madrid, Spain"
  },
  {
    id: 4,
    name: "Ahmed Hassan",
    role: "Community Program Coordinator",
    image: null,
    quote: "Working with WUF has allowed me to give back to my community in meaningful ways. The refugee support program has helped countless families start new lives.",
    location: "Vancouver, Canada"
  },
  {
    id: 5,
    name: "Jennifer Chen",
    role: "Environmental Initiative Volunteer",
    image: null,
    quote: "The tree plantation drives and environmental education programs are making a real difference. It's inspiring to be part of something bigger than myself.",
    location: "Singapore"
  },
  {
    id: 6,
    name: "Michael O'Brien",
    role: "Youth Program Mentor",
    image: null,
    quote: "Mentoring young people through WUF's peacebuilding programs has been incredibly rewarding. These youth are the future leaders of our world.",
    location: "Dublin, Ireland"
  }
];

export const getTestimonialById = (id) => {
  return testimonials.find(testimonial => testimonial.id === id);
};


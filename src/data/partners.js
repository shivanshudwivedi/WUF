export const partners = [
  {
    id: 1,
    name: "United Nations Development Programme",
    logo: null,
    type: "International Organization",
    website: "https://www.undp.org"
  },
  {
    id: 2,
    name: "Red Cross International",
    logo: null,
    type: "Humanitarian Organization",
    website: "https://www.icrc.org"
  },
  {
    id: 3,
    name: "World Health Organization",
    logo: null,
    type: "Health Organization",
    website: "https://www.who.int"
  },
  {
    id: 4,
    name: "UNICEF",
    logo: null,
    type: "Children's Rights Organization",
    website: "https://www.unicef.org"
  },
  {
    id: 5,
    name: "Government of Canada - IRCC",
    logo: null,
    type: "Government Agency",
    website: "https://www.canada.ca/en/immigration-refugees-citizenship.html"
  },
  {
    id: 6,
    name: "Global Peace Foundation",
    logo: null,
    type: "Peacebuilding Organization",
    website: null
  },
  {
    id: 7,
    name: "Environmental Defense Fund",
    logo: null,
    type: "Environmental Organization",
    website: "https://www.edf.org"
  },
  {
    id: 8,
    name: "Oxfam International",
    logo: null,
    type: "Development Organization",
    website: "https://www.oxfam.org"
  }
];

export const getPartnerById = (id) => {
  return partners.find(partner => partner.id === id);
};

export const getPartnersByType = (type) => {
  return partners.filter(partner => partner.type === type);
};


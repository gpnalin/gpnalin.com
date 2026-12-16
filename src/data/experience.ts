export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    company: "Ounass",
    role: "Magento Developer",
    location: "Dubai, UAE",
    startDate: "Oct 2019",
    endDate: "Present",
    description: [
      "Build and maintain the online store for luxury fashion shoppers across the Gulf",
      "Optimize Magento 2 performance with Varnish caching and AWS infrastructure",
      "Work with other teams to ship features and keep the storefront reliable",
    ],
    technologies: ["Magento 2", "PHP", "AWS", "Varnish", "MySQL", "JavaScript"],
  },
  {
    company: "Netstarter (A Salmat Company)",
    role: "Senior Software Engineer",
    location: "Sri Lanka",
    startDate: "Oct 2018",
    endDate: "Oct 2019",
    description: [
      "Led development of online stores using PHP and Magento 1 and 2",
      "Integrated third-party services and payment gateways with Magento platforms",
    ],
    technologies: ["Magento 1", "Magento 2", "PHP", "MySQL"],
  },
  {
    company: "Netstarter (A Salmat Company)",
    role: "Software Engineer",
    location: "Colombo, Sri Lanka",
    startDate: "Jan 2017",
    endDate: "Oct 2018",
    description: [
      "Built and maintained Magento storefronts",
      "Integrated third-party services with Magento platforms",
    ],
    technologies: ["Magento 1", "Magento 2", "PHP", "MySQL", "JavaScript"],
  },
  {
    company: "Coalition Technologies",
    role: "Back-end Developer",
    location: "Remote",
    startDate: "Jun 2016",
    endDate: "Jan 2017",
    description: [
      "Developed Magento storefronts",
      "Estimated development work and planned implementations with team leads",
    ],
    technologies: ["Magento", "PHP", "MySQL"],
  },
  {
    company: "EIGHT25MEDIA",
    role: "Senior Developer",
    location: "Colombo, Sri Lanka",
    startDate: "Jan 2016",
    endDate: "Jul 2016",
    description: [
      "Developed and maintained PHP web applications",
      "Provided technical consultation and expertise to project managers",
      "Wrote object-oriented PHP and optimized SQL queries",
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
  },
  {
    company: "One Creations Limited",
    role: "Associate Software Engineer",
    location: "Colombo, Sri Lanka",
    startDate: "Jan 2014",
    endDate: "Dec 2015",
    description: [
      "Created web applications using PHP-based CMS platforms (WordPress, Joomla, Drupal)",
      "Built both the front end and the back end of client websites",
    ],
    technologies: ["PHP", "WordPress", "Joomla", "Drupal", "jQuery", "MySQL", "SASS"],
  },
  {
    company: "One Creations Limited",
    role: "SEO Specialist",
    location: "Colombo, Sri Lanka",
    startDate: "Jun 2012",
    endDate: "Dec 2013",
    description: [
      "Managed Google Merchant Center, AdWords campaigns, and analytics",
      "Implemented backlink strategies, internal link optimization, and technical SEO audits",
    ],
    technologies: ["Google Analytics", "Google AdWords", "SEO", "Social Media"],
  },
];

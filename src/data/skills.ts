export interface SkillCategory {
  name: string;
  icon: string;
  skills: { name: string; primary: boolean }[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "E-Commerce",
    icon: "🛒",
    skills: [
      { name: "Magento 2", primary: true },
      { name: "Magento 1", primary: true },
      { name: "E-Commerce Architecture", primary: false },
      { name: "Payment Integration", primary: false },
    ],
  },
  {
    name: "Backend",
    icon: "⚙️",
    skills: [
      { name: "PHP", primary: true },
      { name: "MySQL", primary: true },
      { name: "OOP", primary: true },
      { name: "REST APIs", primary: false },
      { name: "SQL", primary: false },
    ],
  },
  {
    name: "Cloud & DevOps",
    icon: "☁️",
    skills: [
      { name: "AWS", primary: true },
      { name: "Varnish", primary: true },
      { name: "Git", primary: true },
      { name: "CI/CD", primary: false },
    ],
  },
  {
    name: "Frontend",
    icon: "🎨",
    skills: [
      { name: "JavaScript", primary: true },
      { name: "HTML5", primary: true },
      { name: "CSS3 / SASS", primary: true },
      { name: "jQuery", primary: false },
      { name: "AJAX", primary: false },
    ],
  },
  {
    name: "CMS",
    icon: "📝",
    skills: [
      { name: "WordPress", primary: true },
      { name: "Drupal", primary: false },
      { name: "Joomla", primary: false },
    ],
  },
  {
    name: "SEO & Marketing",
    icon: "📈",
    skills: [
      { name: "Technical SEO", primary: true },
      { name: "Google Analytics", primary: true },
      { name: "Google AdWords", primary: false },
      { name: "Social Media", primary: false },
    ],
  },
];

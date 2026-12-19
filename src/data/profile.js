// Name, intro text, skills and contact links. Experience, education and
// achievements live in resume.js; project cards live in projects.js.
export const profile = {
  name: 'Sahil Otari',
  title: 'Software Developer',
  tagline:
    'Technology Analyst at Morgan Stanley. Before that, I interned there on machine learning and at NICE Actimize on containerised Java.',
  about: [
    'I am a Technology Analyst at Morgan Stanley, where I started as an intern in January 2024 and joined full time that August.',
    'I studied Computer Science and Engineering at Walchand College of Engineering, Sangli, graduating in 2024. During my degree I also interned at NICE Actimize and built mobile apps with Flutter and Firebase.',
    'I also enjoy competitive programming: I have solved more than 800 problems on LeetCode, where I reached the Knight badge.',
  ],
  stats: [
    { value: '1867', label: 'highest LeetCode rating' },
    { value: '800+', label: 'LeetCode problems solved' },
    { value: '8.97', label: 'CGPA out of 10' },
    { value: '2024', label: 'joined Morgan Stanley' },
  ],
  skills: [
    { group: 'Languages', items: ['C', 'C++', 'Core Java', 'Python', 'SQL'] },
    {
      group: 'Development',
      items: ['Spring Boot', 'Angular', 'SQL Server', 'Message Queues', 'HTML', 'CSS', 'Flutter', 'Dart', 'Google Firebase', 'MySQL'],
    },
    { group: 'Developer tools', items: ['Linux', 'Git', 'Docker (basics)', 'GitHub', 'VS Code', 'Android Studio'] },
    {
      group: 'Coursework',
      items: ['Data Structures', 'Algorithms', 'Operating Systems', 'Computer Networking', 'DBMS', 'OOP'],
    },
  ],
  links: {
    github: 'https://github.com/sahilotari',
    email: 'sahilotari3@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sahilotari/',
  },
}

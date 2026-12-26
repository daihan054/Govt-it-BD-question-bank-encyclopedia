export const GENERAL = ['gk', 'bangla', 'english', 'math'];

export const NAMES: Record<string, string> = {
  'ai-and-ml': 'AI & ML', algorithm: 'Algorithm', bangla: 'বাংলা', 'c-programming': 'C Programming',
  'cloud-computing': 'Cloud Computing', 'compiler-and-toc': 'Compiler & TOC', 'computer-fundamental': 'Computer Fundamentals',
  'computer-network-security': 'Network Security', 'computer-networks': 'Computer Networks', 'data-structure': 'Data Structure',
  database: 'Database', dld: 'Digital Logic Design', 'electrical-and-electronics': 'Electrical & Electronics', english: 'English',
  gk: 'সাধারণ জ্ঞান', math: 'গণিত ও IQ', 'mechanical-engineering': 'Mechanical', 'microprocessor-and-computer-architecture': 'Microprocessor & Architecture',
  'ms-office': 'MS Office', oop: 'OOP', 'operating-system': 'Operating System', 'programming-languages': 'Programming Languages',
  'software-engineering': 'Software Engineering', 'web-technology': 'Web Technology',
};

export const tn = (t: string): string => NAMES[t] || t;

export const LETTERS = ['ক', 'খ', 'গ', 'ঘ', 'ঙ'];

export const isGeneral = (t: string): boolean => GENERAL.includes(t);

export const IT_TOPIC = (t: string): boolean => !GENERAL.includes(t) && t !== 'mechanical-engineering';

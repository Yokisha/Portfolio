export const links = {
  email: 'yokishaa.poudel@gmail.com',
  github: 'https://github.com/Yokisha',
  linkedin: 'https://www.linkedin.com/in/yokisha-p-873a382a0',
  scholar: 'https://scholar.google.com/citations?user=tlk6EDcAAAAJ',
  paper: 'https://doi.org/10.3126/jhce.v1i1.100223',
}

const repository = (name: string) => `${links.github}/${name}`

export const repositories = {
  retina: repository('oct-segmentation-ynet'),
  report: repository('oct-retinal-segmentation-report'),
  tissue: repository('tissue-shift-reliability'),
  medscan: repository('medscan-ai-interface'),
}

export const citation = `@article{pyakurel2026oct,
  title   = {Comparative Study On Optical Coherence Tomography (OCT) Retinal Disease Segmentation},
  author  = {Pyakurel, D. and Poudel, Y. and Prasai, S. and Acharya, S. and Shrestha, T. and Rauniyar, A. K.},
  journal = {Journal of Hillside College of Engineering},
  volume  = {1},
  number  = {1},
  pages   = {115--133},
  year    = {2026},
  doi     = {10.3126/jhce.v1i1.100223}
}`

export type Project = { name: string; summary: string; tools: string; url: string; assisted?: boolean }

export const projectGroups: { title: string; projects: Project[] }[] = [
  {
    title: 'Health',
    projects: [
      {
        name: 'OvaRhythm',
        summary:
          'Menstrual health app. An LSTM predicts the next cycle length from the previous five, and a retrieval chatbot answers questions in English and romanized Nepali.',
        tools: 'TensorFlow, FastAPI, FAISS, Flutter, Firebase',
        url: repository('ovarythm-app'),
      },
      {
        name: 'Mental Health Chatbot',
        summary:
          'Educational prototype that checks each message for crisis language first, then grounds its reply in a reference text.',
        tools: 'Qwen2.5-0.5B, Transformers, scikit-learn',
        url: repository('mental-health-chatbot'),
      },
    ],
  },
  {
    title: 'Data and vision',
    projects: [
      {
        name: 'Student Performance Fairness',
        summary:
          'Predicts which students may fail before any grades exist, then checks whether the model catches them equally well in different groups.',
        tools: 'scikit-learn, pandas',
        url: repository('student-performance-fairness'),
        assisted: true,
      },
      {
        name: 'Slit-scan Traffic Counter',
        summary:
          'Counts vehicles and estimates their speed from two lines of pixels, with no neural network. Tested on simulated scenes so far.',
        tools: 'OpenCV, NumPy, SciPy',
        url: repository('slit-scan-traffic'),
        assisted: true,
      },
      {
        name: 'Page Finder',
        summary:
          'Answers questions about PDF files with an exact quote and its page number, or says the answer was not found.',
        tools: 'Python, BM25 search',
        url: repository('page-finder'),
        assisted: true,
      },
    ],
  },
  {
    title: 'Software',
    projects: [
      {
        name: 'Expense App',
        summary: 'Mobile app for personal finances and shared bills.',
        tools: 'Flutter, Supabase',
        url: repository('Expense-Splitter'),
      },
      {
        name: 'Library Management',
        summary: 'Desktop app for books and members, built as a sixth-semester database project.',
        tools: 'Python, SQL Server',
        url: repository('DBMS-Project'),
      },
    ],
  },
]

export const timeline = [
  {
    period: 'May 2026 to present',
    title: 'Frontend Engineer',
    place: 'Midas Health Services, Kathmandu',
    text: 'I build healthcare dashboards and hospital management features in React and TypeScript, connected to REST APIs.',
  },
  {
    period: 'November 2025 to February 2026',
    title: 'Frontend Engineering Intern',
    place: 'Midas Health Services, Kathmandu',
    text: 'I worked on healthcare dashboards and reduced initial page load time by 40%.',
  },
  {
    period: '2022 to 2026',
    title: 'Bachelor in Computer Engineering',
    place: 'Advanced College of Engineering and Management, Tribhuvan University',
    text: 'Ranked first in the college batch in the final semester. Registered Engineer with the Nepal Engineering Council.',
  },
]

export const skills = [
  { title: 'Machine learning', items: 'PyTorch, TensorFlow, scikit-learn, Hugging Face, OpenCV, NumPy, FAISS, CVAT' },
  { title: 'Programming', items: 'Python, C++, SQL, TypeScript, JavaScript, Dart' },
  { title: 'Software', items: 'React, FastAPI, Flutter, Firebase, Git' },
  { title: 'Spoken', items: 'Nepali (native), English (professional)' },
]

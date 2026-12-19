export const links = {
  email: 'yokishaa.poudel@gmail.com',
  github: 'https://github.com/Yokisha',
  linkedin: 'https://www.linkedin.com/in/yokisha-p-873a382a0',
  instagram: 'https://www.instagram.com/yokishaaa',
  facebook: 'https://www.facebook.com/yokisha.poudel.2025',
  scholar: 'https://scholar.google.com/citations?user=tlk6EDcAAAAJ',
  resume: '/Yokisha-Poudel-Resume.pdf',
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

export const hero = 'Computer engineer from Nepal. I build software for hospitals and research deep learning for medical images.'

export const about = 'I care about software that people can depend on, most of all when their health is involved.'

export const contact = 'Have a project, a question or just want to talk about research? Write to me, or find me here.'

export const research = {
  title: 'Comparative Study On Optical Coherence Tomography (OCT) Retinal Disease Segmentation',
  points: [
    {
      heading: 'Why it matters',
      text: 'Fluid in the retina is a sign of diabetic macular edema, which can damage sight. Outlining it by hand on every scan is slow, so we asked how well deep learning could do it.',
    },
    {
      heading: 'What I contributed',
      text: 'I am the second author. I proposed the project, designed the Y-Net variant, wrote most of the code, and annotated 400 scans together with teammates.',
    },
    {
      heading: 'What we found',
      text: 'In the paper, the Y-Net variant had the highest validation scores: F1 0.8651 and IoU 0.8142. Each network was trained once, and in our later code U-Net++ came out ahead, so the ranking is not settled.',
    },
  ],
  networks: [
    { name: 'U-Net', text: 'An encoder and a decoder, joined by direct links that keep fine detail.' },
    { name: 'U-Net++', text: 'The same idea with denser, nested links between the two halves.' },
    { name: 'Y-Net variant', text: 'One shared encoder with two decoders, one for fluid and one for swelling.' },
  ],
}

export type Chapter = { title: string; text: string[]; photo: 'view' | 'flowers' | 'sun' | 'lake' }

export const chapters: Chapter[] = [
  {
    title: 'Pokhara and Kathmandu',
    photo: 'view',
    text: [
      'I was born in Pokhara and brought up in Kathmandu, where I now work. Pokhara, with its lakes and mountains, is still what keeps me grounded.',
    ],
  },
  {
    title: 'Finding my way into software',
    photo: 'flowers',
    text: [
      'I came to computer engineering from physics, my focus in higher secondary school. My first university projects were small and practical: a game written in Pygame, then a library system for a database course.',
      'From there I moved to web and mobile apps built around ordinary needs, such as keeping to a monthly budget or understanding a menstrual cycle. One of them, OvaRhythm, answers health questions in both English and romanized Nepali.',
    ],
  },
  {
    title: 'Why health, and why images',
    photo: 'sun',
    text: [
      'My interest in medical imaging began with a patient whose small retinal lesion was missed and later became serious. How to find such signs earlier became the question behind my final-year project, and then my first published paper.',
      'It also led me further into machine learning and data science. I am drawn to lesion segmentation, radiology and pathology, and to a question that sits underneath them all: can a model be trusted on patients it has never seen?',
      'My day job meets the same field from the other side. At Midas Health Services I work on the screens that hospital staff use.',
    ],
  },
  {
    title: 'How I approach a problem',
    photo: 'lake',
    text: [
      'I start with how a thing could go wrong. A mental health chatbot should look for signs of crisis before it replies. A document search should say so when the answer is not there. A classifier that looks accurate should be tested again on people from somewhere else.',
      'I build with those failures in mind, test for them, and write down the limits as plainly as the results.',
    ],
  },
]

export type ProjectId =
  | 'ovarhythm' | 'tissue' | 'medscan' | 'chatbot'
  | 'pagefinder' | 'traffic' | 'notes' | 'students'
  | 'gallery' | 'text' | 'expenses'
  | 'library' | 'fruits'

export type Project = {
  id: ProjectId
  name: string
  summary: string
  tag: string
  features: string[]
  tools: string
  url: string
  note?: string
}

export const projects: Record<ProjectId, Project> = {
  ovarhythm: {
    id: 'ovarhythm',
    name: 'OvaRhythm',
    tag: 'Cycle tracking, with a chatbot that understands romanized Nepali',
    summary: 'A menstrual health app that estimates the next cycle and answers questions in English and romanized Nepali.',
    features: [
      'Estimates the next period and ovulation date from the previous five cycle lengths',
      'Records symptoms alongside each cycle',
      'Finds chatbot answers in a set of 591 question-and-answer pairs',
    ],
    tools: 'Flutter, Firebase, FastAPI, TensorFlow, LangChain, FAISS',
    url: repository('ovarythm-app'),
    note: 'The estimates are for information and are not medical advice.',
  },
  tissue: {
    id: 'tissue',
    name: 'Reliability of Cancer Tissue Classifiers',
    tag: 'Does the model know when it is unsure?',
    summary: 'Tests whether a tissue classifier still knows when it is unsure, once the patients change.',
    features: [
      'Ten networks trained on colorectal cancer slides and tested on an external patient cohort',
      'Measures both accuracy and how often the stated confidence holds',
      'Shows that varying stain colours during training closes much of the gap',
    ],
    tools: 'PyTorch, scikit-learn, NumPy',
    url: repositories.tissue,
  },
  medscan: {
    id: 'medscan',
    name: 'MedScan',
    tag: 'Three networks read one eye scan',
    summary: 'The web interface for my retinal study. It runs three networks on one scan and shows the results side by side.',
    features: [
      'Upload a retinal scan and choose which models to run',
      'Compare the original with the output of U-Net, U-Net++ and Y-Net',
      'Rated by one ophthalmologist on ten cases',
    ],
    tools: 'React, TypeScript, Python, FastAPI',
    url: repositories.medscan,
    note: 'A research prototype, not a clinical tool.',
  },
  chatbot: {
    id: 'chatbot',
    name: 'Mental Health Chatbot',
    tag: 'Checks for a crisis before it replies',
    summary: 'Checks every message for crisis language first, then grounds its reply in a reference text.',
    features: [
      'Crisis check runs before any reply is written',
      'Retrieves passages from a reference PDF to support the answer',
      'Remembers the conversation and can show its sources',
    ],
    tools: 'Python, Qwen2.5-0.5B, Transformers, scikit-learn',
    url: repository('mental-health-chatbot'),
    note: 'An educational prototype. It does not replace professional care.',
  },
  pagefinder: {
    id: 'pagefinder',
    name: 'Page Finder',
    tag: 'Finds the exact sentence and its page',
    summary: 'Ask a question about a set of PDFs and get the exact sentence, with its page number.',
    features: [
      'Quotes the document word for word and names the page',
      'Says the answer was not found when nothing matches',
      'Uses no language model, so there is nothing to invent',
    ],
    tools: 'Python, BM25 search',
    url: repository('page-finder'),
  },
  traffic: {
    id: 'traffic',
    name: 'Slit-scan Traffic Counter',
    tag: 'Counts cars from two lines of pixels',
    summary: 'Counts vehicles and measures their speed from two lines of pixels.',
    features: [
      'Turns two lines of video into one long image in which each vehicle is a shape',
      'Works out speed from the delay between the lines',
      'Needs no neural network and no training data',
    ],
    tools: 'Python, OpenCV, NumPy, SciPy',
    url: repository('slit-scan-traffic'),
    note: 'Tested on simulated scenes, not on real traffic yet.',
  },
  notes: {
    id: 'notes',
    name: 'Note Trail',
    tag: 'Follow the links between your own notes',
    summary: 'Answers a question with sections of your own notes, ranked by how they connect.',
    features: [
      'Joins sections, words and linked notes into one graph',
      'Ranks sections with a random walk that starts from the question',
      'Names the words it could not find, and keeps every note in the browser',
    ],
    tools: 'JavaScript, HTML, CSS',
    url: repository('note-trail'),
  },
  students: {
    id: 'students',
    name: 'Student Performance Fairness',
    tag: 'Is an early warning fair to every student?',
    summary: 'Predicts which students may fail, then checks whether the model serves every group equally.',
    features: [
      'Uses only what is known before any grades exist',
      'Found 16 of the 25 failing students in the test set',
      'Compares groups: in cross-validation it found 52% of failing students at one school and 80% at the other',
    ],
    tools: 'Python, scikit-learn, pandas',
    url: repository('student-performance-fairness'),
    note: 'Public data on 649 students. The groups are small, so the gap is a warning sign and not a conclusion.',
  },
  gallery: {
    id: 'gallery',
    name: 'Colour Gallery',
    tag: 'Search photos by colour',
    summary: 'A photo gallery you can search by colour.',
    features: [
      'Finds up to six main colours in every photo',
      'Orders photos by how close they are to a chosen colour',
      'Fills each row without cropping, and never uploads a photo',
    ],
    tools: 'JavaScript, HTML, CSS',
    url: repository('colour-gallery'),
  },
  text: {
    id: 'text',
    name: 'Text Manipulator',
    tag: 'Quick text tools and a password maker',
    summary: 'Small text tools in one place, with a password generator.',
    features: [
      'Changes case and removes extra spaces',
      'Counts words and characters as you type',
      'Generates passwords from the length and characters you choose',
    ],
    tools: 'React, JavaScript, Bootstrap',
    url: repository('text-manipulator'),
  },
  expenses: {
    id: 'expenses',
    name: 'Expense App',
    tag: 'A monthly budget in your pocket',
    summary: 'A mobile app for a monthly budget, spending by category and yearly savings.',
    features: [
      'Adds expenses by category and charts the breakdown',
      'Compares spending with what remains of the budget',
      'Closes a month by carrying the balance forward or moving it to savings',
    ],
    tools: 'Flutter, Dart, Supabase',
    url: repository('Expense-Splitter'),
  },
  library: {
    id: 'library',
    name: 'Library Management',
    tag: 'Books and members, for a database course',
    summary: 'Desktop software for a library’s books and members, built for my sixth-semester database course.',
    features: ['Adds, updates and deletes books', 'Keeps count of copies', 'Assigns books to members'],
    tools: 'Python, Tkinter, SQL Server',
    url: repository('DBMS-Project'),
  },
  fruits: {
    id: 'fruits',
    name: 'Fruits in the Basket',
    tag: 'Catch the falling fruit',
    summary: 'A small game in which you catch falling fruit, made for my fifth-semester computer graphics course.',
    features: ['Moves a basket to catch falling fruit', 'Detects collisions and keeps score'],
    tools: 'Python, Pygame',
    url: repository('Fruits_in_the_Basket'),
    note: 'It started from a CODE NUST video tutorial, which the source file credits.',
  },
}

export type Group = { title: string; tiles: ProjectId[]; rows: ProjectId[] }

export const groups: Group[] = [
  {
    title: 'AI, search and vision',
    tiles: ['ovarhythm', 'tissue', 'medscan', 'chatbot', 'students', 'pagefinder', 'traffic'],
    rows: [],
  },
  { title: 'Web, mobile and coursework', tiles: [], rows: ['gallery', 'notes', 'text', 'expenses', 'library', 'fruits'] },
]

export const timeline = [
  {
    when: 'May 2026 to present',
    title: 'Frontend Developer',
    place: 'Midas Health Services, Kathmandu',
    text: 'I build healthcare dashboards and hospital management features in React and TypeScript, connected to REST APIs.',
  },
  {
    when: 'Nov 2025 to Feb 2026',
    title: 'Frontend Engineering Intern',
    place: 'Midas Health Services, Kathmandu',
    text: 'I worked on healthcare dashboards and reduced their initial page load time by 40%.',
  },
  {
    when: '2022 to 2026',
    title: 'Bachelor in Computer Engineering',
    place: 'Advanced College of Engineering and Management, affiliated with Tribhuvan University',
    text: 'I completed the degree with a final-year project on retinal disease segmentation and am now a Registered Engineer with the Nepal Engineering Council.',
  },
  {
    when: '2019 to 2021',
    title: 'Science and Mathematics',
    place: 'Uniglobe College',
    text: 'Higher secondary studies with a focus on physics.',
  },
]

export const skills = [
  { title: 'Web and mobile', items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Ant Design', 'Flutter', 'Dart'] },
  { title: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'OpenCV', 'NumPy', 'FAISS'] },
  { title: 'Back end and data', items: ['Python', 'FastAPI', 'REST APIs', 'SQL', 'Firebase', 'Supabase'] },
  { title: 'Also', items: ['C++', 'Git', 'CVAT annotation', 'Nepali (native)', 'English (professional)'] },
]

export const chat = {
  intro: 'Talk to my Mental Health Chatbot. Tell it about your day, ask it a question, or just breathe with it for a moment.',
}

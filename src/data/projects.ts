export type ProjectStatus = 'In development' | 'Experimental' | 'Concept';

export type ProjectVisualId =
  | 'jarvis'
  | 'parttrace'
  | 'exam-bot'
  | 'qelvi'
  | 'nexora'
  | 'calcverse';

export interface ProjectItem {
  id: string;
  slug: string;
  visualId: ProjectVisualId;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  problem: string;
  approach: string;
  features: string[];
  techStack: string[];
  status: ProjectStatus;
  /** Add a real GitHub URL only when the repository is public */
  repoUrl: string | null;
  /** Add a real live demo URL only when deployed */
  liveDemoUrl: string | null;
  relatedSlugs: string[];
}

export const projects: ProjectItem[] = [
  {
    id: 'jarvis',
    slug: 'jarvis',
    visualId: 'jarvis',
    title: 'JARVIS',
    category: 'AI Assistant',
    shortDescription:
      'An experimental AI assistant exploring voice interaction, Groq API, and local models with Ollama.',
    overview:
      'JARVIS is my hands-on sandbox for learning how voice input, fast cloud inference, and local open-weight language models can work together in a single Python assistant.',
    problem:
      'Most AI assistants live strictly inside a browser and depend entirely on cloud access, leaving little room to learn how local inference and voice routing work under the hood.',
    approach:
      'Build a modular Python prototype that experiments with voice interaction, switches between Groq API and local Ollama models, and explores multilingual interaction.',
    features: [
      'Voice input and spoken response loop',
      'Fast cloud inference testing with Groq API',
      'Local model experimentation via Ollama',
      'Modular Python command routing',
      'Early exploration of multilingual prompts',
    ],
    techStack: ['Python', 'Groq API', 'Ollama', 'AI Integration'],
    status: 'Experimental',
    repoUrl: null,
    liveDemoUrl: null,
    relatedSlugs: ['parttrace', 'ethiopian-entrance-exam-bot'],
  },
  {
    id: 'parttrace',
    slug: 'parttrace',
    visualId: 'parttrace',
    title: 'PARTTRACE',
    category: 'AI & Vision Concept',
    shortDescription:
      'An AI spare-parts identification concept using camera recognition, serial codes, and component data.',
    overview:
      'PARTTRACE is a concept focused on helping workshops and spare-parts shops identify unfamiliar mechanical components by combining visual lookup with serial numbers, dimensions, and machine records.',
    problem:
      'Identifying worn or unlabeled spare parts manually takes significant time and frequently leads to incorrect replacements.',
    approach:
      'Design a structured spare-parts database paired with camera-based lookup concepts, dimension checks, and potential Ethiopian language support.',
    features: [
      'Camera-based mechanical part recognition concept',
      'Serial number and stamped-code lookup',
      'Component dimensions and machine reference data',
      'Searchable spare-parts database design',
      'Planned Ethiopian language accessibility',
    ],
    techStack: ['Python', 'FastAPI', 'PostgreSQL', 'AI Exploration'],
    status: 'Concept',
    repoUrl: null,
    liveDemoUrl: null,
    relatedSlugs: ['jarvis', 'ethiopian-entrance-exam-bot'],
  },
  {
    id: 'ethiopian-entrance-exam-bot',
    slug: 'ethiopian-entrance-exam-bot',
    visualId: 'exam-bot',
    title: 'Ethiopian Entrance Exam Bot',
    category: 'Educational Automation',
    shortDescription:
      'A Telegram automation project helping Ethiopian students practice entrance exam questions daily.',
    overview:
      'An educational bot built around Telegram polls to deliver scheduled multiple-choice practice questions and clear explanations across core subjects on low-bandwidth connections.',
    problem:
      'Students preparing for national entrance exams need lightweight, accessible daily practice that works reliably without heavy apps.',
    approach:
      'Automate scheduled subject questions inside Telegram using interactive voting polls followed by concise answer explanations.',
    features: [
      'Automated question scheduling',
      'Interactive multiple-choice poll voting',
      'Answer explanations across multiple subjects',
      'Lightweight delivery through Telegram',
    ],
    techStack: ['Python', 'Telegram Bot API', 'SQLite'],
    status: 'In development',
    repoUrl: null,
    liveDemoUrl: null,
    relatedSlugs: ['qelvi-campus-connect', 'jarvis'],
  },
  {
    id: 'qelvi',
    slug: 'qelvi-campus-connect',
    visualId: 'qelvi',
    title: 'QELVI / Campus Connect',
    category: 'Social Platform Concept',
    shortDescription:
      'A social networking platform concept evolving from a student community application.',
    overview:
      'QELVI explores how a student community hub can organize profiles, posts, events, and interest groups in one dedicated platform.',
    problem:
      'Campus updates, student clubs, and events are often fragmented across unrelated chat threads.',
    approach:
      'Design a community-centered platform with authentication, media posts, groups, and event feeds backed by cloud services.',
    features: [
      'User authentication and profiles',
      'Posts with images, stories, and reels concepts',
      'Likes, comments, communities, and events',
      'Firebase integration and cloud media storage',
    ],
    techStack: ['Firebase', 'Authentication', 'Cloud Storage'],
    status: 'Concept',
    repoUrl: null,
    liveDemoUrl: null,
    relatedSlugs: ['ethiopian-entrance-exam-bot', 'nexora'],
  },
  {
    id: 'nexora',
    slug: 'nexora',
    visualId: 'nexora',
    title: 'NEXORA',
    category: 'Desktop Application',
    shortDescription:
      'A Windows-first productivity desktop application exploring C#, .NET, and WinUI architecture.',
    overview:
      'NEXORA is a desktop software project focused on practicing clean MVVM architecture, local database storage, and native Windows UI.',
    problem:
      'Many productivity apps rely on constant internet access and heavy browser wrappers rather than fast offline desktop workflows.',
    approach:
      'Build a native Windows workspace using C#, .NET, WinUI, Entity Framework Core, and CommunityToolkit.Mvvm with local persistence.',
    features: [
      'Native WinUI desktop interface',
      'MVVM architecture with CommunityToolkit.Mvvm',
      'Local persistence via Entity Framework Core',
      'Task tracking and simple progress visualization',
    ],
    techStack: ['C#', '.NET', 'WinUI', 'SQLite'],
    status: 'In development',
    repoUrl: null,
    liveDemoUrl: null,
    relatedSlugs: ['calcverse', 'jarvis'],
  },
  {
    id: 'calcverse',
    slug: 'calcverse',
    visualId: 'calcverse',
    title: 'CALCVERSE',
    category: 'Android Application',
    shortDescription:
      'A clean, offline Android calculator built to practice Kotlin and Jetpack Compose.',
    overview:
      'CALCVERSE is a focused Android project designed to practice declarative mobile UI and reliable offline state management.',
    problem:
      'Simple utility apps are frequently cluttered with ads or unnecessary permissions when users only need a fast offline calculator.',
    approach:
      'Implement a distraction-free Android calculator in Kotlin and Jetpack Compose that runs completely offline.',
    features: [
      'Offline-first calculation workflow',
      'Declarative UI built with Jetpack Compose',
      'Clean state handling in Kotlin',
    ],
    techStack: ['Kotlin', 'Jetpack Compose', 'Android Studio'],
    status: 'In development',
    repoUrl: null,
    liveDemoUrl: null,
    relatedSlugs: ['nexora', 'qelvi-campus-connect'],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

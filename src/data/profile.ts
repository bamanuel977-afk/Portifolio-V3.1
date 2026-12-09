export interface ProfileConfig {
  fullName: string;
  professionalTitle: string;
  primaryDirection: string;
  location: string;
  githubUsername: string;
  githubDisplayIdentity: string;
  githubUrl: string;
  heroHeadline: string;
  heroDescription: string;
  profilePhoto: {
    /** Optional: drop your real photo at public/images/profile/amanuel.jpg */
    src: string;
    alt: string;
  };
  aboutParagraphs: string[];
  focusAreas: {
    title: string;
    detail: string;
  }[];
  welcomeMessages: string[];
}

export const profile: ProfileConfig = {
  fullName: 'Amanuel Bereket',
  professionalTitle: 'AI & Software Developer',
  primaryDirection: 'Learning and developing toward becoming an AI Engineer',
  location: 'Ethiopia',
  githubUsername: 'bamanuel977-afk',
  githubDisplayIdentity: 'Big-Aman',
  githubUrl: 'https://github.com/bamanuel977-afk',
  heroHeadline: 'Learning to build intelligent systems.',
  heroDescription:
    'Software engineering student from Ethiopia exploring artificial intelligence, Python, backend systems, and practical software development.',
  profilePhoto: {
    src: '/images/profile/amanuel.jpg',
    alt: 'Amanuel Bereket',
  },
  aboutParagraphs: [
    "Hi, I'm Amanuel Bereket, a Software Engineering student from Ethiopia with a growing interest in Artificial Intelligence and software development.",
    "I'm currently learning and exploring the technologies, programming concepts, and systems behind intelligent applications.",
    'My interests include AI engineering, Python, backend development, databases, and building practical software projects.',
    'I enjoy learning new technologies, experimenting with ideas, and understanding how things work.',
  ],
  focusAreas: [
    {
      title: 'AI Engineering Direction',
      detail:
        'Exploring AI API integration (Groq), local models (Ollama), voice assistants, and practical intelligent tools.',
    },
    {
      title: 'Backend & Data Foundations',
      detail:
        'Practicing Python, FastAPI, and relational databases including PostgreSQL, MySQL, and SQLite.',
    },
    {
      title: 'Supporting Application Development',
      detail:
        'Building practical software ideas across Android (Kotlin, Jetpack Compose) and Windows desktop (.NET, WinUI).',
    },
  ],
  welcomeMessages: [
    "Currently teaching computers to think... one line of code at a time.",
    "I enjoy coding, AI, and occasionally fighting bugs.",
    "AI is getting smarter. I'm trying to keep up.",
  ],
};

export interface JourneyEntry {
  id: string;
  stage: string;
  title: string;
  focus: string;
  description: string;
}

export const journeyEntries: JourneyEntry[] = [
  {
    id: 'swe-foundations',
    stage: '01',
    title: 'Software Engineering Foundations',
    focus: 'Core Computer Science',
    description:
      'Studying software engineering fundamentals—programming logic, data structures, algorithms, and system design as a student in Ethiopia.',
  },
  {
    id: 'python-data',
    stage: '02',
    title: 'Python & Data Fundamentals',
    focus: 'Python · Pandas',
    description:
      'Built comfort writing Python scripts, organizing code cleanly, and exploring tabular datasets with Pandas.',
  },
  {
    id: 'backend-databases',
    stage: '03',
    title: 'Backend APIs & Relational Databases',
    focus: 'FastAPI · PostgreSQL · MySQL · SQLite',
    description:
      'Learning how backend services work—building REST endpoints with FastAPI and designing relational schemas in PostgreSQL and SQLite.',
  },
  {
    id: 'app-dev',
    stage: '04',
    title: 'Mobile & Desktop Practice',
    focus: 'Kotlin · Jetpack Compose · C# · .NET · WinUI',
    description:
      'Practicing how complete user-facing applications are structured across Android (CalcVerse) and Windows desktop (Nexora).',
  },
  {
    id: 'ai-direction',
    stage: '05',
    title: 'Exploring AI Engineering',
    focus: 'Groq API · Ollama · AI Integration · Automation',
    description:
      'Focusing my energy toward AI engineering—experimenting with local and cloud language models, voice assistant prototypes (Jarvis), automation bots, and real-world concepts like PartTrace.',
  },
];

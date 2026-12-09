export type SkillCategory =
  | 'AI'
  | 'Programming'
  | 'Backend'
  | 'Databases'
  | 'Application Development'
  | 'Tools';

export type SkillStatus = 'Exploring' | 'Learning' | 'Practicing' | 'Familiar';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  status: SkillStatus;
  description: string;
  iconKey: string;
}

/** AI is placed first to reflect the primary engineering direction. */
export const skillCategories: SkillCategory[] = [
  'AI',
  'Programming',
  'Backend',
  'Databases',
  'Application Development',
  'Tools',
];

export const skills: SkillItem[] = [
  // AI (Primary Direction)
  {
    id: 'ai-exploration',
    name: 'AI Development Exploration',
    category: 'AI',
    status: 'Exploring',
    description:
      'Studying how intelligent applications, model prompts, and automated workflows work in practice.',
    iconKey: 'cpu',
  },
  {
    id: 'groq-api',
    name: 'Groq API',
    category: 'AI',
    status: 'Learning',
    description:
      'Testing fast cloud inference APIs for responsive assistant and text-processing experiments.',
    iconKey: 'zap',
  },
  {
    id: 'ollama',
    name: 'Ollama',
    category: 'AI',
    status: 'Learning',
    description:
      'Running local open-weight models on my machine to understand offline AI tooling.',
    iconKey: 'terminal',
  },
  {
    id: 'ai-integration',
    name: 'AI Integration',
    category: 'AI',
    status: 'Practicing',
    description:
      'Connecting Python scripts and prototypes to AI models for voice, automation, and utility ideas.',
    iconKey: 'workflow',
  },

  // Programming
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    status: 'Practicing',
    description:
      'Core language for AI experiments, automation bots, data basics, and backend APIs.',
    iconKey: 'code',
  },
  {
    id: 'csharp',
    name: 'C#',
    category: 'Programming',
    status: 'Practicing',
    description:
      'Object-oriented language practiced through Windows desktop software architecture.',
    iconKey: 'code',
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    category: 'Programming',
    status: 'Learning',
    description:
      'Modern language learned for building straightforward native Android utilities.',
    iconKey: 'code',
  },

  // Backend
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Backend',
    status: 'Learning',
    description:
      'Python framework used to learn REST API design, request validation, and backend structure.',
    iconKey: 'server',
  },

  // Databases
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Databases',
    status: 'Learning',
    description:
      'Relational database modeling, SQL queries, and structured data storage.',
    iconKey: 'database',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Databases',
    status: 'Familiar',
    description:
      'Foundational relational database concepts and standard SQL operations.',
    iconKey: 'database',
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    category: 'Databases',
    status: 'Practicing',
    description:
      'Lightweight embedded database used in local desktop tools and small prototypes.',
    iconKey: 'database',
  },

  // Application Development
  {
    id: 'android',
    name: 'Android',
    category: 'Application Development',
    status: 'Learning',
    description:
      'Exploring mobile app fundamentals and simple offline-first utilities.',
    iconKey: 'smartphone',
  },
  {
    id: 'jetpack-compose',
    name: 'Jetpack Compose',
    category: 'Application Development',
    status: 'Learning',
    description:
      'Declarative Android UI toolkit practiced in projects like CalcVerse.',
    iconKey: 'layers',
  },
  {
    id: 'dotnet',
    name: '.NET',
    category: 'Application Development',
    status: 'Learning',
    description:
      'Desktop application ecosystem explored alongside C# and Entity Framework Core.',
    iconKey: 'monitor',
  },
  {
    id: 'winui',
    name: 'WinUI',
    category: 'Application Development',
    status: 'Learning',
    description:
      'Native Windows interface framework explored for the Nexora desktop project.',
    iconKey: 'layout',
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    status: 'Practicing',
    description: 'Version control for tracking code changes and project iterations.',
    iconKey: 'git-branch',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    status: 'Practicing',
    description: 'Hosting public repositories and sharing ongoing development work.',
    iconKey: 'github',
  },
  {
    id: 'visual-studio',
    name: 'Visual Studio',
    category: 'Tools',
    status: 'Familiar',
    description: 'IDE used for building and debugging C#, .NET, and WinUI projects.',
    iconKey: 'wrench',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    status: 'Practicing',
    description: 'Primary editor for Python, AI experiments, and web tooling.',
    iconKey: 'terminal',
  },
  {
    id: 'android-studio',
    name: 'Android Studio',
    category: 'Tools',
    status: 'Practicing',
    description: 'Development environment for Kotlin and Jetpack Compose Android apps.',
    iconKey: 'wrench',
  },
];

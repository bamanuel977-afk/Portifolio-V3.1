import {
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Layout,
  Monitor,
  Server,
  Smartphone,
  Terminal,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react';
import { SkillItem } from '../data/skills';

interface SkillCardProps {
  skill: SkillItem;
}

function renderSkillIcon(iconKey: string) {
  const cls = 'w-4 h-4 text-[#D7FF00] shrink-0';
  switch (iconKey) {
    case 'code':
      return <Code2 className={cls} strokeWidth={1.75} />;
    case 'server':
      return <Server className={cls} strokeWidth={1.75} />;
    case 'database':
      return <Database className={cls} strokeWidth={1.75} />;
    case 'smartphone':
      return <Smartphone className={cls} strokeWidth={1.75} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.75} />;
    case 'monitor':
      return <Monitor className={cls} strokeWidth={1.75} />;
    case 'layout':
      return <Layout className={cls} strokeWidth={1.75} />;
    case 'cpu':
      return <Cpu className={cls} strokeWidth={1.75} />;
    case 'zap':
      return <Zap className={cls} strokeWidth={1.75} />;
    case 'terminal':
      return <Terminal className={cls} strokeWidth={1.75} />;
    case 'workflow':
      return <Workflow className={cls} strokeWidth={1.75} />;
    case 'git-branch':
    case 'github':
      return <GitBranch className={cls} strokeWidth={1.75} />;
    default:
      return <Wrench className={cls} strokeWidth={1.75} />;
  }
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <article className="flex flex-col gap-3 p-5 rounded-xl bg-[#101010] hairline-border transition-colors duration-200 hover:border-[#D7FF00]/45">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-lg bg-[#000000] hairline-border flex items-center justify-center shrink-0">
          {renderSkillIcon(skill.iconKey)}
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-[#FFFFFF] truncate">
            {skill.name}
          </h3>
          <p className="text-xs text-[#A3A3A3]">
            {skill.category} <span aria-hidden="true">·</span>{' '}
            <span className="font-mono text-[#D7FF00]">{skill.status}</span>
          </p>
        </div>
      </div>

      <p className="text-sm text-[#A3A3A3] leading-relaxed">{skill.description}</p>
    </article>
  );
}

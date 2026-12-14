import type { ComponentType } from 'react';
import { Code2, Globe, Layout, Megaphone, Sparkles, Webhook } from 'lucide-react';
import { FaJava } from 'react-icons/fa6';
import {
  SiAndroidstudio,
  SiCss,
  SiDart,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import type { SkillIconKey, SkillItem } from '@/types';

interface SkillBadgeProps {
  skill: SkillItem;
}

type IconComponent = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

const SKILL_ICONS: Record<SkillIconKey, IconComponent> = {
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  java: FaJava,
  python: SiPython,
  nodejs: SiNodedotjs,
  firebase: SiFirebase,
  supabase: SiSupabase,
  mysql: SiMysql,
  'rest-api': Webhook,
  flutter: SiFlutter,
  dart: SiDart,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  'android-studio': SiAndroidstudio,
  antigravity: Sparkles,
  'web-design': Globe,
  'ui-ux': Layout,
  'digital-marketing': Megaphone,
};

const badgeClass =
  'inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-3 py-1.5 font-mono text-xs font-medium leading-5 text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0';

/**
 * Minimal skill label with a consistent, restrained technology icon and optional external link.
 */
export function SkillBadge({ skill }: SkillBadgeProps) {
  const Icon = SKILL_ICONS[skill.icon] ?? Code2;

  const content = (
    <>
      <Icon className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden={true} />
      <span>{skill.name}</span>
    </>
  );

  return (
    <li>
      {skill.url ? (
        <a
          href={skill.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${skill.name} (opens in a new tab)`}
          className={badgeClass}
        >
          {content}
        </a>
      ) : (
        <span className={badgeClass}>{content}</span>
      )}
    </li>
  );
}

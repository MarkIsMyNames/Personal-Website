import { leafKeys } from '@markcom/i18n';
import type { ParseKeys } from 'i18next';
import type { IconType } from 'react-icons';
import { AiOutlineDatabase } from 'react-icons/ai';
import { BiCodeBlock } from 'react-icons/bi';
import { DiRuby } from 'react-icons/di';
import {
  FaBrain,
  FaChartLine,
  FaDatabase,
  FaJava,
  FaLinux,
  FaMobileAlt,
  FaProjectDiagram,
  FaPython,
  FaReact,
  FaServer,
} from 'react-icons/fa';
import { IoLogoJavascript } from 'react-icons/io5';
import {
  SiCplusplus,
  SiEmberdotjs,
  SiFlask,
  SiKotlin,
  SiRubyonrails,
  SiTypescript,
} from 'react-icons/si';
import { locales, type Locale } from './i18n/locales';

/** Everything the site shows that is the same in every language; the text itself is in the locale files. */
export type Contact = Readonly<{ email: string; github: string }>;

export type Skill = Readonly<{ name: keyof Locale['skills']['names']; Icon: IconType }>;

type WorkSource = Readonly<{
  /** The entry's name under `work` in the locale files, which hold its text and highlights. */
  id: keyof Locale['work'];
  /** Files in `public/`, the first shown first. */
  images: readonly string[];
  tags: readonly (keyof Locale['tags'])[];
}>;

export type WorkEntry = Readonly<{
  title: ParseKeys;
  role: ParseKeys;
  description: ParseKeys;
  highlights: readonly ParseKeys[];
  tags: readonly ParseKeys[];
  images: readonly string[];
}>;

function toWorkEntry({ id, images, tags }: WorkSource): WorkEntry {
  return {
    title: `work.${id}.title`,
    role: `work.${id}.role`,
    description: `work.${id}.description`,
    highlights: leafKeys(locales.defaultLocale)
      .filter((key: string): boolean => key.startsWith(`work.${id}.highlights.`))
      .filter((key: string): key is ParseKeys => locales.isLocaleKey(key)),
    tags: tags.map((tag: keyof Locale['tags']): ParseKeys => `tags.${tag}`),
    images,
  };
}

export const PROFILE_IMAGE: string = '/PersonalProfile.jpg';
export const GRADUATION_YEAR: number = 2027;

export const contact: Contact = {
  email: 'MarkDrohan@protonmail.com',
  github: 'MarkIsMyNames',
};

export const skills: readonly Skill[] = [
  { name: 'java', Icon: FaJava },
  { name: 'kotlin', Icon: SiKotlin },
  { name: 'javaScript', Icon: IoLogoJavascript },
  { name: 'typeScript', Icon: SiTypescript },
  { name: 'python', Icon: FaPython },
  { name: 'cAndCpp', Icon: SiCplusplus },
  { name: 'ruby', Icon: DiRuby },
  { name: 'sql', Icon: FaDatabase },
  { name: 'react', Icon: FaReact },
  { name: 'ember', Icon: SiEmberdotjs },
  { name: 'flask', Icon: SiFlask },
  { name: 'rails', Icon: SiRubyonrails },
  { name: 'objectOriented', Icon: BiCodeBlock },
  { name: 'dataStructures', Icon: AiOutlineDatabase },
  { name: 'algorithmicDesign', Icon: FaProjectDiagram },
  { name: 'mobileDevelopment', Icon: FaMobileAlt },
  { name: 'machineLearning', Icon: FaBrain },
  { name: 'quantitativeFinance', Icon: FaChartLine },
  { name: 'mcpServers', Icon: FaServer },
  { name: 'linux', Icon: FaLinux },
];

const WORK: readonly WorkSource[] = [
  {
    id: 'susquehanna',
    images: ['/Susquehanna.png'],
    tags: [
      'python',
      'cSharp',
      'cpp',
      'lowLatency',
      'ai',
      'machineLearning',
      'quantitativeFinance',
      'finTech',
    ],
  },
  {
    id: 'intercom',
    images: ['/Intercom.png'],
    tags: [
      'ember',
      'javaScript',
      'typeScript',
      'ruby',
      'ai',
      'mcpServers',
      'gitHubActions',
      'voiceRecognition',
    ],
  },
  {
    id: 'ganzy',
    images: ['/Ganzy.png'],
    tags: ['nextJs', 'typeScript', 'react', 'tailwindCss', 'ai', 'edTech', 'startup', 'uiDesign'],
  },
  {
    id: 'nasaSpaceApps',
    images: ['/NASA1.jpg', '/NASA2.jpg', '/NASA3.jpg'],
    tags: [
      'typeScript',
      'python',
      'imageProcessing',
      'webDevelopment',
      'performanceOptimisation',
      'teamLeadership',
      'algorithmDesign',
    ],
  },
  {
    id: 'kepler',
    images: ['/Hult1.jpg', '/Hult2.png', '/Hult3.jpg'],
    tags: [
      'python',
      'ai',
      'robotics',
      'entrepreneurship',
      'climateTech',
      'businessStrategy',
      'sustainability',
    ],
  },
  {
    id: 'hackJunction',
    images: ['/Junction1.jpg', '/Junction2.jpg', '/Junction3.jpg'],
    tags: [
      'python',
      'ai',
      'dataAnalysis',
      'finTech',
      'machineLearning',
      'personalFinance',
      'patternRecognition',
    ],
  },
  {
    id: 'breakingBarriers',
    images: ['/AWSHACK1.jpg', '/AWSHACK2.png', '/AWSHACK3.jpg'],
    tags: [
      'python',
      'ai',
      'mcpServers',
      'cybersecurity',
      'penetrationTesting',
      'osint',
      'aws',
      'socialEngineering',
    ],
  },
  {
    id: 'hackEurope',
    images: ['/HackEurope1.jpg', '/HackEurope2.svg', '/HackEurope3.jpg'],
    tags: ['ruby', 'rails', 'ai', 'cybersecurity', 'promptInjection', 'nlp'],
  },
];

export const workEntries: readonly WorkEntry[] = WORK.map(toWorkEntry);

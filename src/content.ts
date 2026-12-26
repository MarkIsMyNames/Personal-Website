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

/** Everything the site shows that is the same in every language; the text itself is in the locale files. */
export type Contact = Readonly<{ email: string; github: string }>;

export type Skill = Readonly<{ name: ParseKeys; Icon: IconType }>;

export type WorkEntry = Readonly<{
  title: ParseKeys;
  role: ParseKeys;
  description: ParseKeys;
  highlights: readonly ParseKeys[];
  tags: readonly ParseKeys[];
  /** Files in `public/`, the first shown first. */
  images: readonly string[];
}>;

export const PROFILE_IMAGE: string = '/PersonalProfile.jpg';
export const GRADUATION_YEAR: number = 2027;

export const contact: Contact = {
  email: 'MarkDrohan@protonmail.com',
  github: 'MarkIsMyNames',
};

export const skills: readonly Skill[] = [
  { name: 'skills.names.java', Icon: FaJava },
  { name: 'skills.names.kotlin', Icon: SiKotlin },
  { name: 'skills.names.javaScript', Icon: IoLogoJavascript },
  { name: 'skills.names.typeScript', Icon: SiTypescript },
  { name: 'skills.names.python', Icon: FaPython },
  { name: 'skills.names.cAndCpp', Icon: SiCplusplus },
  { name: 'skills.names.ruby', Icon: DiRuby },
  { name: 'skills.names.sql', Icon: FaDatabase },
  { name: 'skills.names.react', Icon: FaReact },
  { name: 'skills.names.ember', Icon: SiEmberdotjs },
  { name: 'skills.names.flask', Icon: SiFlask },
  { name: 'skills.names.rails', Icon: SiRubyonrails },
  { name: 'skills.names.objectOriented', Icon: BiCodeBlock },
  { name: 'skills.names.dataStructures', Icon: AiOutlineDatabase },
  { name: 'skills.names.algorithmicDesign', Icon: FaProjectDiagram },
  { name: 'skills.names.mobileDevelopment', Icon: FaMobileAlt },
  { name: 'skills.names.machineLearning', Icon: FaBrain },
  { name: 'skills.names.quantitativeFinance', Icon: FaChartLine },
  { name: 'skills.names.mcpServers', Icon: FaServer },
  { name: 'skills.names.linux', Icon: FaLinux },
];

export const workEntries: readonly WorkEntry[] = [
  {
    title: 'work.susquehanna.title',
    role: 'work.susquehanna.role',
    description: 'work.susquehanna.description',
    highlights: [
      'work.susquehanna.highlights.exchangeConnectivity',
      'work.susquehanna.highlights.testExchange',
      'work.susquehanna.highlights.marketAnalysis',
    ],
    tags: [
      'tags.python',
      'tags.cSharp',
      'tags.cpp',
      'tags.lowLatency',
      'tags.ai',
      'tags.machineLearning',
      'tags.quantitativeFinance',
      'tags.finTech',
    ],
    images: ['/Susquehanna.png'],
  },
  {
    title: 'work.intercom.title',
    role: 'work.intercom.role',
    description: 'work.intercom.description',
    highlights: [
      'work.intercom.highlights.customEmoji',
      'work.intercom.highlights.incidents',
      'work.intercom.highlights.incidentResolver',
      'work.intercom.highlights.voiceTranscription',
    ],
    tags: [
      'tags.ember',
      'tags.javaScript',
      'tags.typeScript',
      'tags.ruby',
      'tags.ai',
      'tags.mcpServers',
      'tags.gitHubActions',
      'tags.voiceRecognition',
    ],
    images: ['/Intercom.png'],
  },
  {
    title: 'work.ganzy.title',
    role: 'work.ganzy.role',
    description: 'work.ganzy.description',
    highlights: [
      'work.ganzy.highlights.ledTeam',
      'work.ganzy.highlights.schedulingInterface',
      'work.ganzy.highlights.scalability',
    ],
    tags: [
      'tags.nextJs',
      'tags.typeScript',
      'tags.react',
      'tags.tailwindCss',
      'tags.ai',
      'tags.edTech',
      'tags.startup',
      'tags.uiDesign',
    ],
    images: ['/Ganzy.png'],
  },
  {
    title: 'work.nasaSpaceApps.title',
    role: 'work.nasaSpaceApps.role',
    description: 'work.nasaSpaceApps.description',
    highlights: [
      'work.nasaSpaceApps.highlights.thirdPlace',
      'work.nasaSpaceApps.highlights.technicalDirection',
      'work.nasaSpaceApps.highlights.imageRendering',
      'work.nasaSpaceApps.highlights.webScraper',
      'work.nasaSpaceApps.highlights.renderingOptimisation',
    ],
    tags: [
      'tags.typeScript',
      'tags.python',
      'tags.imageProcessing',
      'tags.webDevelopment',
      'tags.performanceOptimisation',
      'tags.teamLeadership',
      'tags.algorithmDesign',
    ],
    images: ['/NASA1.jpg', '/NASA2.jpg', '/NASA3.jpg'],
  },
  {
    title: 'work.kepler.title',
    role: 'work.kepler.role',
    description: 'work.kepler.description',
    highlights: [
      'work.kepler.highlights.ledBusiness',
      'work.kepler.highlights.underwaterRobots',
      'work.kepler.highlights.marketStrategy',
      'work.kepler.highlights.pitch',
    ],
    tags: [
      'tags.python',
      'tags.ai',
      'tags.robotics',
      'tags.entrepreneurship',
      'tags.climateTech',
      'tags.businessStrategy',
      'tags.sustainability',
    ],
    images: ['/Hult1.jpg', '/Hult2.png', '/Hult3.jpg'],
  },
  {
    title: 'work.hackJunction.title',
    role: 'work.hackJunction.role',
    description: 'work.hackJunction.description',
    highlights: [
      'work.hackJunction.highlights.participants',
      'work.hackJunction.highlights.financeTool',
      'work.hackJunction.highlights.spendingModels',
      'work.hackJunction.highlights.recommendations',
    ],
    tags: [
      'tags.python',
      'tags.ai',
      'tags.dataAnalysis',
      'tags.finTech',
      'tags.machineLearning',
      'tags.personalFinance',
      'tags.patternRecognition',
    ],
    images: ['/Junction1.jpg', '/Junction2.jpg', '/Junction3.jpg'],
  },
  {
    title: 'work.breakingBarriers.title',
    role: 'work.breakingBarriers.role',
    description: 'work.breakingBarriers.description',
    highlights: [
      'work.breakingBarriers.highlights.penetrationTesting',
      'work.breakingBarriers.highlights.osint',
      'work.breakingBarriers.highlights.phishingSimulation',
      'work.breakingBarriers.highlights.phishingEmails',
    ],
    tags: [
      'tags.python',
      'tags.ai',
      'tags.mcpServers',
      'tags.cybersecurity',
      'tags.penetrationTesting',
      'tags.osint',
      'tags.aws',
      'tags.socialEngineering',
    ],
    images: ['/AWSHACK1.jpg', '/AWSHACK2.png', '/AWSHACK3.jpg'],
  },
  {
    title: 'work.hackEurope.title',
    role: 'work.hackEurope.role',
    description: 'work.hackEurope.description',
    highlights: [
      'work.hackEurope.highlights.injectionPipeline',
      'work.hackEurope.highlights.safetyAnalysis',
      'work.hackEurope.highlights.inputTesting',
    ],
    tags: [
      'tags.ruby',
      'tags.rails',
      'tags.ai',
      'tags.cybersecurity',
      'tags.promptInjection',
      'tags.nlp',
    ],
    images: ['/HackEurope1.jpg', '/HackEurope2.svg', '/HackEurope3.jpg'],
  },
];

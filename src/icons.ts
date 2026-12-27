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

// Imported one by one, because looking any name up would ship every react-icons icon to visitors.
const ICONS: ReadonlyMap<string, IconType> = new Map(
  Object.entries({
    AiOutlineDatabase,
    BiCodeBlock,
    DiRuby,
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
    IoLogoJavascript,
    SiCplusplus,
    SiEmberdotjs,
    SiFlask,
    SiKotlin,
    SiRubyonrails,
    SiTypescript,
  }),
);

export function iconNamed(name: string): IconType {
  const icon: IconType | undefined = ICONS.get(name);
  if (icon === undefined) {
    throw new Error(`Add the icon ${name} to src/icons.ts`);
  }
  return icon;
}

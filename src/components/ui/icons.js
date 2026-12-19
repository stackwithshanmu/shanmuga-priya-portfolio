// Maps the `icon` keys used in src/data/portfolio.js to icon components.
// Tech logos come from Simple Icons (react-icons/si); generic ones from Lucide.
import {
  SiPython, SiJavascript, SiTypescript, SiHtml5, SiCss, SiReact, SiNextdotjs,
  SiTailwindcss, SiDjango, SiFlask, SiMysql, SiMongodb, SiSqlite, SiGooglegemini,
  SiTensorflow, SiScikitlearn, SiNumpy, SiPandas, SiSpacy, SiGit, SiGithub,
  SiGooglecolab, SiLangchain,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { ChartLine, ScanText, Swords, Code2, DatabaseZap, Workflow, Binary } from 'lucide-react'

export const ICONS = {
  python: SiPython,
  javascript: SiJavascript,
  typescript: SiTypescript,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  next: SiNextdotjs,
  tailwind: SiTailwindcss,
  django: SiDjango,
  ninja: Swords,
  flask: SiFlask,
  mysql: SiMysql,
  mongodb: SiMongodb,
  sqlite: SiSqlite,
  gemini: SiGooglegemini,
  tensorflow: SiTensorflow,
  sklearn: SiScikitlearn,
  numpy: SiNumpy,
  pandas: SiPandas,
  chart: ChartLine,
  spacy: SiSpacy,
  ocr: ScanText,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  colab: SiGooglecolab,
  langchain: SiLangchain,
  rag: DatabaseZap,
  graph: Workflow,
  dsa: Binary,
}

export const getIcon = (key) => ICONS[key] || Code2

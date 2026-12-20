import {
  Atom,
  Blocks,
  Box,
  Braces,
  Code2,
  Compass,
  Cpu,
  Database,
  FileCode2,
  Figma,
  GitBranch,
  Globe,
  Layers,
  LayoutGrid,
  Network,
  Package,
  Palette,
  Send,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';

export function TechIcon({ iconKey, className = 'h-4 w-4' }: { iconKey: string; className?: string }) {
  switch (iconKey) {
    case 'react':
      return <Atom className={className} aria-hidden="true" />;
    case 'js':
    case 'ts':
      return <Braces className={className} aria-hidden="true" />;
    case 'html':
      return <FileCode2 className={className} aria-hidden="true" />;
    case 'css':
    case 'tailwind':
    case 'bootstrap':
      return <Palette className={className} aria-hidden="true" />;
    case 'node':
    case 'express':
      return <Server className={className} aria-hidden="true" />;
    case 'api':
      return <Globe className={className} aria-hidden="true" />;
    case 'python':
      return <Terminal className={className} aria-hidden="true" />;
    case 'mongo':
    case 'sql':
      return <Database className={className} aria-hidden="true" />;
    case 'schema':
      return <Layers className={className} aria-hidden="true" />;
    case 'ethereum':
    case 'solidity':
      return <Blocks className={className} aria-hidden="true" />;
    case 'web3':
      return <Network className={className} aria-hidden="true" />;
    case 'git':
    case 'github':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'postman':
      return <Send className={className} aria-hidden="true" />;
    case 'vscode':
      return <Code2 className={className} aria-hidden="true" />;
    case 'figma':
    case 'canva':
      return <Figma className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'npm':
      return <Package className={className} aria-hidden="true" />;
    case 'tenant':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'oop':
      return <Box className={className} aria-hidden="true" />;
    case 'dsa':
      return <Cpu className={className} aria-hidden="true" />;
    case 'agile':
      return <Workflow className={className} aria-hidden="true" />;
    default:
      return <LayoutGrid className={className} aria-hidden="true" />;
  }
}

import { CircuitIcon } from '@/atoms/icons/CircuitIcon';
import { GitIcon } from '@/atoms/icons/GitIcon';
import { McpIcon } from '@/atoms/icons/McpIcon';
export const capabilities = [
  {
    command: 'architecture',
    icon: CircuitIcon,
    title: 'Systems that hold up.',
    description:
      'Full-stack applications, cloud-native platforms, and clear boundaries that make software easier to evolve.',
    technologies: ['TypeScript', 'Next.js', 'Python', 'AWS'],
  },
  {
    command: 'delivery',
    icon: GitIcon,
    title: 'From idea to production.',
    description:
      'Reliable delivery, practical automation, and testing that builds confidence in every release.',
    technologies: ['CI/CD', 'Docker', 'Terraform', 'Playwright'],
  },
  {
    command: 'intelligence',
    icon: McpIcon,
    title: 'Better tools for builders.',
    description:
      'AI-enabled engineering, agent workflows, MCP integrations, and retrieval systems grounded in real problems.',
    technologies: ['MCP', 'LangGraph', 'RAG', 'Developer tooling'],
  },
];

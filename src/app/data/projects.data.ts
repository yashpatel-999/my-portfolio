import { Project } from '../models/portfolio.models';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'expense-share',
    title: 'Expense Share',
    description: 'A full-stack collaborative expense management application built with Rust, Angular, and TypeScript',
    longDescription: 'A collaborative expense management application featuring Rust backend services and an Angular frontend. Includes user authentication, expense tracking, group management, and administrative workflows. Configured Docker-based deployment and an Azure GitHub Actions workflow.',
    techStack: ['Rust', 'Angular', 'TypeScript', 'PostgreSQL', 'Docker', 'Azure'],
    category: 'Fullstack',
    status: 'Completed',
    githubUrl: 'https://github.com/yashpatel-999/expense-share.git',
    featured: true
  },
  {
    id: 'distributed-banking-system',
    title: 'Distributed Banking System',
    description: 'A distributed banking application using Python, gRPC, Protocol Buffers, and SQLite',
    longDescription: 'A distributed banking system featuring separate account management and transaction processing servers. Uses Protocol Buffers to define banking service contracts and gRPC for structured communication between services. Includes a Python-based SQLite database layer to manage banking data.',
    techStack: ['Python', 'gRPC', 'Protocol Buffers', 'SQLite'],
    category: 'Backend',
    status: 'Completed',
    githubUrl: 'https://github.com/yashpatel-999/DistributedBankingSystem.git',
    featured: true
  }
];
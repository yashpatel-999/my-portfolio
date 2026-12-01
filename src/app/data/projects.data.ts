import { Project } from '../models/portfolio.models';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'expense-share',
    title: 'Expense Share',
    description: 'A full-stack collaborative expense management application built with Rust, Angular, and TypeScript',
    longDescription: 'Built a full-stack expense management application with Rust, Angular, and TypeScript. The Angular frontend includes login, user dashboard, group details, and admin dashboard components. The Rust backend organizes errors into seven categories: authentication, database, expenses, groups, users, validation, and application errors. Configured Docker-based deployment and an Azure GitHub Actions workflow.',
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
    longDescription: 'Developed a distributed banking system with two independent Python server components for account management and transaction processing. Defined service contracts in a centralized Protocol Buffers schema and used gRPC for communication. A separate SQLite database layer manages banking data, alongside a client and the two server modules.',
    techStack: ['Python', 'gRPC', 'Protocol Buffers', 'SQLite'],
    category: 'Backend',
    status: 'Completed',
    githubUrl: 'https://github.com/yashpatel-999/DistributedBankingSystem.git',
    featured: true
  }
];
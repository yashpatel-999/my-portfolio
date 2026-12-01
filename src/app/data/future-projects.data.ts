export interface FutureProject {
  id: string;
  title: string;
  description: string;
  icon: string;
  techStack: string[];
  status: 'planned' | 'in-development' | 'research';
}

export interface LearningItem {
  id: string;
  name: string;
  category: string;
  icon: string;
  progress: number; // 0-100
  priority: 'high' | 'medium' | 'low';
}

export const FUTURE_PROJECTS: FutureProject[] = [
];

export const LEARNING_ROADMAP: LearningItem[] = [
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'AI/ML',
    icon: 'fas fa-robot',
    progress: 30,
    priority: 'high'
  },
  {
    id: 'cloud-architecture',
    name: 'Cloud Architecture',
    category: 'DevOps',
    icon: 'fab fa-aws',
    progress: 60,
    priority: 'high'
  },
  {
    id: 'devops-automation',
    name: 'DevOps Automation',
    category: 'Infrastructure',
    icon: 'fas fa-cogs',
    progress: 75,
    priority: 'high'
  }
];

// Helper functions
export const getFutureProjectsByStatus = (status: FutureProject['status']) => {
  return FUTURE_PROJECTS.filter(project => project.status === status);
};

export const getLearningItemsByPriority = (priority: LearningItem['priority']) => {
  return LEARNING_ROADMAP.filter(item => item.priority === priority).sort((a, b) => b.progress - a.progress);
};

export const getAverageProgress = () => {
  const total = LEARNING_ROADMAP.reduce((sum, item) => sum + item.progress, 0);
  return Math.round(total / LEARNING_ROADMAP.length);
};
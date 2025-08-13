import type { LucideIcon } from "lucide-react";
import { Landmark, Sigma, FlaskConical, Milestone } from "lucide-react";

export interface Topic {
  id: string;
  title: string;
  overview: string;
  notes: string;
  resources: {
    name: string;
    type: 'PDF' | 'Video' | 'Link';
    url: string;
  }[];
}

export interface Subject {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  colorClass: string;
  topics: Topic[];
}

export const subjects: Subject[] = [
  {
    id: "social-studies",
    name: "Social Studies",
    icon: Landmark,
    description: "Explore history, geography, and civics.",
    colorClass: 'from-blue-500 to-indigo-600',
    topics: [
      { 
        id: "world-war-2", 
        title: "World War II", 
        overview: "A comprehensive study of the global conflict that lasted from 1939 to 1945, involving the great powers of the world.",
        notes: "Key events include the invasion of Poland, the Battle of Britain, Pearl Harbor, D-Day, and the final surrender of Axis powers. Focus on causes, major battles, and consequences.",
        resources: [
          { name: "WWII Timeline.pdf", type: 'PDF', url: '#' },
          { name: "Crash Course History: WWII", type: 'Video', url: '#' },
        ]
      },
    ],
  },
  {
    id: "math",
    name: "Math",
    icon: Sigma,
    description: "Master algebra, geometry, and calculus.",
    colorClass: 'from-red-500 to-orange-600',
    topics: [
      { 
        id: "algebra-1", 
        title: "Algebra 1", 
        overview: "An introduction to the fundamental concepts of algebra, including variables, equations, and functions.",
        notes: "Core concepts: linear equations, inequalities, polynomials, and factoring. Practice solving for variables and graphing functions.",
        resources: [
          { name: "Algebra Formulas Sheet.pdf", type: 'PDF', url: '#' },
        ]
      },
    ],
  },
  {
    id: "science",
    name: "Science",
    icon: FlaskConical,
    description: "Discover biology, chemistry, and physics.",
    colorClass: 'from-green-500 to-teal-600',
    topics: [
      { 
        id: "photosynthesis", 
        title: "Photosynthesis", 
        overview: "Learn how plants use sunlight, water, and carbon dioxide to create their own food and release oxygen.",
        notes: "Chemical equation: 6CO2 + 6H2O → C6H12O6 + 6O2. Understand the roles of chlorophyll and chloroplasts. Two stages: light-dependent reactions and the Calvin cycle.",
        resources: [
          { name: "Photosynthesis Diagram.pdf", type: 'PDF', url: '#' },
          { name: "Amoeba Sisters: Photosynthesis", type: 'Video', url: '#' },
        ]
      },
    ],
  },
  {
    id: "english",
    name: "English",
    icon: Milestone,
    description: "Enhance reading, writing, and literature skills.",
    colorClass: 'from-yellow-500 to-amber-600',
    topics: [
       { 
        id: "shakespeare", 
        title: "Shakespeare's Tragedies", 
        overview: "An analysis of William Shakespeare's most famous tragic plays, such as Hamlet, Macbeth, and Romeo and Juliet.",
        notes: "Common themes include ambition, fate, and tragic flaws. Study iambic pentameter and character archetypes. Compare and contrast protagonists.",
        resources: [
          { name: "Intro to Shakespeare.pdf", type: 'PDF', url: '#' },
        ]
      },
    ]
  },
];

export const getSubjectById = (id: string) => subjects.find(s => s.id === id);

export const getTopicById = (subjectId: string, topicId: string) => {
    const subject = getSubjectById(subjectId);
    return subject?.topics.find(t => t.id === topicId);
}

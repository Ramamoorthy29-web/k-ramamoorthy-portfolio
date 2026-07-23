/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  company?: string;
  role?: string;
  date: string;
  techStack: string[];
  points: string[];
  award?: string;
  category: 'blockchain' | 'iot' | 'cybersecurity' | 'ai-ml';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  points: string[];
  credentials?: string;
  category: 'cybersecurity' | 'blockchain';
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  location: string;
  duration: string;
  cgpa?: string;
  percentage?: string;
  coursework?: string[];
  points?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  details?: string;
}

export interface Award {
  id: string;
  title: string;
  event: string;
  issuer: string;
  year: string;
  description: string;
}

export interface Hackathon {
  id: string;
  name: string;
  award: string;
  organizer: string;
  date: string;
  details: string[];
}

export interface Leadership {
  id: string;
  role: string;
  organization: string;
  location?: string;
  duration: string;
  points: string[];
}

export interface Skill {
  name: string;
  category: 'languages' | 'frameworks' | 'blockchain' | 'cybersecurity' | 'ai-ml' | 'tools';
  level: number; // 0 - 100 for visual metrics
}

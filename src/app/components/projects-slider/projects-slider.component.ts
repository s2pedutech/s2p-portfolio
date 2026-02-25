import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ProjectSlide {
  type: 'project';
  title: string;
  description: string;
  problem: string;
  highlights: string[];
  impact: string;
  icon: string;
  category: string;
  tech: string[];
  year: string;
  status: string;
  gradient: string;
  link?: string;
}

export interface AboutSlide {
  type: 'about';
}

export type Slide = AboutSlide | ProjectSlide;

@Component({
  selector: 'app-projects-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects-slider.component.html',
  styleUrl: './projects-slider.component.scss'
})
export class ProjectsSliderComponent {
  currentIndex = 0;

  slides: Slide[] = [
    { type: 'about' },
    {
      type: 'project',
      title: 'Agentic GenAI Knowledge & Predictive Intelligence Platform',
      description: 'An enterprise-ready GenAI platform that enables fast, accurate decision-making by combining structured SQL data and unstructured documents using Retrieval-Augmented Generation (RAG) and Agentic AI — with built-in predictive analytics for proactive maintenance.',
      problem: 'Enterprise teams struggle with fragmented knowledge spread across SQL databases and documents, leading to slow decisions, recurring unresolved issues, and reactive rather than proactive operations.',
      highlights: [
        'Multi-agent orchestration converts natural language questions into validated SQL queries',
        'Semantic document search with RAG pipeline over unstructured knowledge bases',
        'Role-based, explainable responses with full data provenance tracking',
        'Predictive analytics on historical data surfaces recurring issues automatically',
        'Supports proactive maintenance by identifying patterns before incidents occur'
      ],
      impact: 'Accelerates enterprise decision-making, eliminates manual data hunting across silos, and shifts operations from reactive to predictive — cutting incident response time significantly.',
      icon: '🤖',
      category: 'Agentic AI',
      tech: ['LangChain', 'RAG', 'Agentic AI', 'SQL', 'Vector DB', 'Azure OpenAI', 'Python', 'Angular'],
      year: '2025',
      status: 'Completed',
      gradient: 'linear-gradient(135deg, #1a1a2e, #16213e)'
    },
    {
      type: 'project',
      title: 'AI Call Transcription & Quality Audit',
      description: 'An AI-driven system that automatically transcribes customer call recordings and performs intelligent quality audits using LangChain and LLMs — replacing manual QA processes with consistent, scalable, structured reporting.',
      problem: 'Manual call auditing is time-consuming, inconsistent, prone to human bias, and impossible to scale across thousands of daily calls.',
      highlights: [
        'Automated speech-to-text transcription of call recordings',
        'LangChain-orchestrated multi-step LLM workflows for evaluation',
        'Scoring across tone, clarity, script adherence & disclosures',
        'Customer sentiment detection and objection handling analysis',
        'JSON-structured audit reports for dashboards and compliance teams'
      ],
      impact: 'Reduced manual audit effort by 70–80%, improved scoring consistency across agents, and enabled faster coaching feedback loops.',
      icon: '🎙️',
      category: 'NLP',
      tech: ['LangChain', 'LLMs', 'Speech-to-Text', 'Python', 'JSON Reporting'],
      year: '2025',
      status: 'Completed',
      gradient: 'linear-gradient(135deg, #6a11cb, #2575fc)'
    },
    {
      type: 'project',
      title: 'CVRes',
      description: 'An AI-driven web application designed to streamline the entire job application process by generating tailored resumes, cover letters, and professional headshots using Generative AI and LLMs.',
      problem: 'Job seekers spend hours crafting resumes and cover letters for each application, often without knowing what resonates with recruiters or ATS systems.',
      highlights: [
        'Personalized resume generation aligned to job descriptions',
        'AI-crafted cover letters that match tone and role requirements',
        'Professional headshot generation using Generative AI',
        'LLM-powered skill gap analysis and keyword optimization',
        'One-click multi-format export (PDF, DOCX)'
      ],
      impact: 'Reduces application preparation time from hours to minutes, improving quality and consistency across job applications.',
      icon: '📝',
      category: 'GenAI',
      tech: ['Generative AI', 'LLMs', 'React', 'Python', 'Stable Diffusion'],
      year: '2025',
      status: 'Completed',
      gradient: 'linear-gradient(135deg, #f7971e, #ffd200)'
    },
    {
      type: 'project',
      title: 'Knowledge Manager',
      description: 'An advanced GenAI-powered platform that transforms how teams access information — featuring an intelligent document chatbot and an automated meeting summarization engine for maximum productivity.',
      problem: 'Teams waste hours searching through documents and deciphering lengthy meeting notes, slowing down decisions and creating information silos.',
      highlights: [
        'AI Chatbot for instant Q&A over uploaded documents (RAG pipeline)',
        'Automated meeting recording summarization with action items',
        'Multi-document context understanding and comparison',
        'Role-based access with secure document management',
        'Integrates with existing productivity and collaboration tools'
      ],
      impact: 'Dramatically reduces time spent searching for information and following up on meeting outcomes, accelerating team productivity.',
      icon: '🧠',
      category: 'GenAI',
      tech: ['Generative AI', 'LLMs', 'RAG', 'NLP', 'Vector DB'],
      year: '2025',
      status: 'Completed',
      gradient: 'linear-gradient(135deg, #11998e, #38ef7d)',
      link: 'https://kbot.commercepulse.co.uk'
    }
  ];

  get total(): number { return this.slides.length; }
  get current(): Slide { return this.slides[this.currentIndex]; }
  isProject(slide: Slide): slide is ProjectSlide { return slide.type === 'project'; }

  prev() { if (this.currentIndex > 0) this.currentIndex--; }
  next() { if (this.currentIndex < this.total - 1) this.currentIndex++; }
  goTo(i: number) { this.currentIndex = i; }
}

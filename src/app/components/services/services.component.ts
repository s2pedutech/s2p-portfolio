import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services = [
    {
      icon: '🤖',
      title: 'AI/ML Project Development',
      desc: 'End-to-end development of custom AI and ML solutions for industry-specific problems — from requirement analysis to deployment.',
      tags: ['TensorFlow', 'PyTorch', 'Scikit-learn']
    },
    {
      icon: '🎓',
      title: 'Industry Training Programs',
      desc: 'Structured bootcamps and workshops covering ML fundamentals, Deep Learning, NLP, Computer Vision, and MLOps.',
      tags: ['Bootcamp', 'Workshops', 'Certification']
    },
    {
      icon: '📊',
      title: 'Data Analytics & BI',
      desc: 'Transform raw data into actionable insights using advanced analytics, dashboards, and business intelligence platforms.',
      tags: ['Power BI', 'Tableau', 'Python']
    },
    {
      icon: '👁️',
      title: 'Computer Vision Solutions',
      desc: 'Build intelligent vision systems for object detection, facial recognition, quality inspection, and medical imaging.',
      tags: ['OpenCV', 'YOLO', 'CNN']
    },
    {
      icon: '💬',
      title: 'NLP & Conversational AI',
      desc: 'Develop smart chatbots, sentiment analysis tools, text classifiers, and document intelligence systems.',
      tags: ['Transformers', 'BERT', 'GPT']
    },
    {
      icon: '☁️',
      title: 'MLOps & Cloud Deployment',
      desc: 'Deploy, monitor, and scale ML models on cloud platforms with CI/CD pipelines and automated retraining workflows.',
      tags: ['AWS', 'Docker', 'MLflow']
    }
  ];
}

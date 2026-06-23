'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FadeInCard } from '@/components/ui/fade-in-section';

interface SkillCategory {
  title: string;
  skills: string[];
}

const skillsByCategory: SkillCategory[] = [
  {
    title: 'AI & Machine Learning',
    skills: ['Llama 3.2 (3B)', 'Fine-Tuning (QLoRA, Unsloth)', 'Hugging Face', 'Scikit-learn', 'TensorFlow.js', 'Random Forest', 'Feature Engineering'],
  },
  {
    title: 'Languages & Data Science',
    skills: ['Python', 'SQL', 'C++', 'JavaScript', 'PHP', 'Pandas', 'NumPy'],
  },
  {
    title: 'Full Stack & MERN',
    skills: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'RESTful APIs', 'Vercel', 'Hugging Face Spaces'],
  },
  {
    title: 'Databases & DBMS',
    skills: ['MongoDB', 'MySQL', 'Supabase', 'PostgreSQL', 'SQL Queries', 'Database Design', 'DBMS Management'],
  },
  {
    title: 'Cybersecurity',
    skills: ['Penetration Testing', 'Vulnerability Assessment', 'Web Application Security', 'Info. Security Fundamentals', 'Secure Coding Practices'],
  },
  {
    title: 'Software Engineering',
    skills: ['SDLC', 'Requirements Engineering', 'SRS Documentation', 'UML Diagrams', 'High-Level System Design', 'System Analysis & Design'],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="w-full py-24 px-4 bg-[#0d1410]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl lg:text-5xl font-inter mb-4">
            <span className="text-white italic font-light">Skills</span> <span className="text-[#6b7a5a] font-bold">&</span> <span className="text-[#6b7a5a] font-bold">Expertise</span>
          </h2>
          <p className="text-[#a1a1aa] text-lg max-w-2xl mx-auto">
            Comprehensive technical skills developed through hands-on projects and continuous learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsByCategory.map((category, index) => (
            <FadeInCard key={index} delay={index * 0.1} className="h-full">
              <Card className="bg-gray-900/40 border border-[#a8e6a1]/30 hover:border-[#a8e6a1] transition-all duration-300 hover:shadow-lg hover:shadow-[#a8e6a1]/20 h-full">
                <CardHeader>
                  <CardTitle className="text-[#a8e6a1] text-lg">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-[#a8e6a1]/10 border border-[#a8e6a1]/40 text-[#a8e6a1] rounded-full text-xs font-medium hover:bg-[#a8e6a1]/20 transition-colors duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </FadeInCard>
          ))}
        </div>
      </div>
    </section>
  );
}

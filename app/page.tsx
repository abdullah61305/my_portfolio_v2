'use client';

import { useState, useEffect } from 'react';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';
import { OrbitingSkills } from '@/components/ui/orbiting-skills';
import { ContactPage } from '@/components/ui/contact-page';
import { SkillsSection } from '@/components/ui/skills-section';
import { Navbar } from '@/components/ui/navbar';
import { LoadingScreen } from '@/components/ui/loading-screen';
import { FadeInSection, FadeInCard } from '@/components/ui/fade-in-section';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, BrainCircuit, Bot, Network, ExternalLink } from 'lucide-react';

const services = [
  {
    icon: Code,
    title: 'Build Full Stack Scalable Websites',
    description: 'I create robust, scalable web applications using modern tech stacks like Next.js, React, and Node.js. From frontend design to backend architecture, I build production-grade systems that handle real-world complexities efficiently.'
  },
  {
    icon: BrainCircuit,
    title: 'Train ML Models',
    description: 'I develop and train custom machine learning models tailored to specific use cases and business requirements. Using frameworks like TensorFlow and Scikit-learn, I build models that solve real problems with high accuracy and reliability.'
  },
  {
    icon: Bot,
    title: 'Integrate Agentic AI & AI APIs',
    description: 'I build intelligent systems by integrating cutting-edge AI capabilities using LLMs and AI APIs like Groq and Hugging Face. Creating agents that automate complex workflows and deliver intelligent solutions to your applications.'
  },
  {
    icon: Network,
    title: 'Fine Tune Models',
    description: 'I specialize in optimizing and fine-tuning models using advanced techniques like QLoRA and Unsloth for improved performance. Reducing training costs while maintaining accuracy and deploying models at scale efficiently.'
  },
];

const projects = [
  {
    title: 'LexGuard AI',
    description: 'Fine-tuned Llama 3.2-3B on 300k legal samples using QLoRA and Unsloth. Reduced training loss by 59%.',
    link: 'https://huggingface.co/spaces/mickey61305/LexGuard-Legal-AI',
    tags: ['LLM', 'QLoRA', 'Legal AI']
  },
  {
    title: 'Plug.ai',
    description: 'Agentic Career Intelligence Platform using LLAMA 3.3-70B, Groq, and JSearch API for real-time Match Scores.',
    link: 'https://plugaijobfinder.streamlit.app/',
    tags: ['AI Agents', 'Groq', 'Career Tech']
  },
  {
    title: 'Cardiology Clinic System',
    description: 'Production-grade system using Next.js and Supabase. Reduced scheduling errors by 90%.',
    link: 'https://v0-cardiology-clinic-system-ei.vercel.app/',
    tags: ['Next.js', 'Supabase', 'Healthcare']
  },
];

export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;
  }

  return (
    <main className="min-h-screen bg-[#0d1410] text-[#a8e6a1]">
      <Navbar />
      {/* Hero Section */}
      <section id="home" className="min-h-screen w-full flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#a8e6a1] rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#a8e6a1] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto px-4 w-full items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-[#a8e6a1] text-lg font-mono tracking-widest">Welcome to my portfolio</p>
              <h1 className="text-5xl lg:text-7xl font-inter font-bold text-[#6b7a5a] leading-tight">
                Abdullah Farooq
              </h1>
              <h2 className="text-2xl lg:text-3xl font-inter text-[#a8e6a1]">
                Full Stack Developer & AI Engineer
              </h2>
            </div>
            <p className="text-[#a8e6a1]/80 text-lg leading-relaxed max-w-lg">
              I build scalable full-stack applications, train ML models, integrate agentic AI systems, and fine-tune models to create intelligent solutions.
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-3 bg-[#a8e6a1] hover:bg-white text-[#0a0a0a] font-medium transition-colors rounded"
            >
              Get in Touch
            </a>
          </div>
          
          <div className="h-96 lg:h-full relative">
            <InteractiveRobotSpline
              scene="https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode"
              className="w-full h-full"
            />
            {/* Cover Spline watermark button with custom message */}
            <div className="absolute bottom-4 right-4 bg-black px-4 py-3 rounded-lg pointer-events-none z-50 max-w-xs">
              <p className="text-[#a8e6a1] text-sm font-inter leading-snug">Hey Visitor, Ima keep my eyes on you</p>
            </div>
          </div>
        </div>
      </section>

      {/* What I Do Section */}
      <section id="what-i-do" className="w-full py-24 px-4 bg-[#0d1410]">
        <FadeInSection className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl lg:text-5xl font-inter mb-4">
              <span className="text-white italic font-light">What</span> <span className="text-[#6b7a5a] font-bold">I Do</span>
            </h2>
            <p className="text-[#a1a1aa] text-lg max-w-2xl mx-auto">
              I specialize in building intelligent systems that scale.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <FadeInCard key={index} delay={index * 0.1} className="h-full">
                <Card className="bg-gray-900/40 border border-[#a8e6a1]/30 hover:border-[#a8e6a1] transition-colors h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-[#a8e6a1]/20 rounded-lg">
                        <service.icon className="w-6 h-6 text-[#a8e6a1]" />
                      </div>
                      <CardTitle className="text-[#a8e6a1] text-xl">{service.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-[#a1a1aa] text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </FadeInCard>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* My Work Section */}
      <section id="my-work" className="w-full py-24 px-4 bg-[#0d1410]">
        <FadeInSection className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl lg:text-5xl font-inter mb-4">
              <span className="text-white italic font-light">My</span> <span className="text-[#6b7a5a] font-bold">Work</span>
            </h2>
            <p className="text-[#a1a1aa] text-lg max-w-2xl mx-auto">
              Recent projects showcasing my expertise in AI and full-stack development.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <FadeInCard key={index} delay={index * 0.1} className="h-full">
                <Card className="bg-gray-900/40 border border-[#a8e6a1]/30 hover:border-[#a8e6a1] transition-colors overflow-hidden group h-full">
                  <CardHeader>
                    <CardTitle className="text-[#a8e6a1] text-xl group-hover:text-white transition-colors">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-[#a1a1aa] text-sm leading-relaxed">
                      {project.description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-1 bg-[#a8e6a1]/20 text-[#a8e6a1] rounded-full border border-[#a8e6a1]/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#a8e6a1] hover:text-white transition-colors mt-4"
                    >
                      View Project <ExternalLink className="w-4 h-4" />
                    </a>
                  </CardContent>
                </Card>
              </FadeInCard>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Tech Stack Section */}
      <section id="tech-stack" className="w-full py-24 px-4 bg-[#0d1410]">
        <FadeInSection className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl lg:text-5xl font-inter mb-4">
              <span className="text-white italic font-light">Tech</span> <span className="text-[#6b7a5a] font-bold">Stack</span>
            </h2>
            <p className="text-[#a1a1aa] text-lg">
              Technologies I work with
            </p>
          </div>
          
          <OrbitingSkills />
        </FadeInSection>
      </section>

      {/* Skills Section */}
      <SkillsSection />

      {/* Contact Section */}
      <section id="contact" className="w-full">
        <ContactPage />
      </section>
    </main>
  );
}

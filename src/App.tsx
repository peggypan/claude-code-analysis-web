import { useState, useEffect, useRef } from 'react';
import { sections } from './data/content';
import { CodeBlock } from './components/CodeBlock';
import { Table } from './components/Table';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';

function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const sectionRefs = useRef<{ [key: string]: HTMLElement }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        sectionRefs.current[section.id] = element;
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderContent = (content: typeof sections[0]['content']) => {
    return content.map((block, index) => {
      switch (block.type) {
        case 'heading':
          const HeadingTag = `h${block.level}` as keyof JSX.IntrinsicElements;
          const headingClasses = {
            1: 'text-5xl font-bold mb-8 gradient-text',
            2: 'text-3xl font-bold mt-12 mb-6 text-cyber-accent',
            3: 'text-xl font-semibold mt-8 mb-4 text-cyber-accent2',
          };
          return (
            <HeadingTag key={index} className={headingClasses[block.level as keyof typeof headingClasses]}>
              {block.content}
            </HeadingTag>
          );
        
        case 'text':
          return (
            <p key={index} className="text-cyber-text leading-relaxed mb-6 text-lg">
              {block.content}
            </p>
          );
        
        case 'code':
          return <CodeBlock key={index} code={block.content || ''} language={block.language || 'typescript'} />;
        
        case 'list':
          return (
            <ul key={index} className="space-y-3 mb-6 ml-6">
              {block.items?.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-cyber-accent mt-1">›</span>
                  <span className="text-cyber-text">{item}</span>
                </li>
              ))}
            </ul>
          );
        
        case 'table':
          return <Table key={index} headers={block.headers || []} rows={block.rows || []} />;
        
        default:
          return null;
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-darker via-cyber-dark to-cyber-darker">
      {/* Background grid */}
      <div className="fixed inset-0 bg-grid opacity-50 pointer-events-none" />
      
      {/* Glow effects */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-cyber-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex">
        {/* Navigation */}
        <Navigation 
          sections={sections} 
          activeSection={activeSection} 
          onSectionClick={scrollToSection} 
        />

        {/* Main content */}
        <main className="flex-1 ml-80">
          {/* Hero Section */}
          <Hero />

          {/* Stats */}
          <Stats />

          {/* Content sections */}
          <div className="px-8 pb-20">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="min-h-screen py-16 border-t border-cyber-border/30"
              >
                <div className="max-w-4xl">
                  {renderContent(section.content)}
                </div>
              </section>
            ))}
          </div>

          {/* Footer */}
          <footer className="border-t border-cyber-border/30 py-12 px-8">
            <div className="max-w-4xl text-center">
              <p className="text-cyber-muted text-sm">
                Claude Code 源码深度解析 · 基于公开泄露的源码分析
              </p>
              <p className="text-cyber-muted/60 text-xs mt-2">
                仅供学习研究使用 · 2026
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;

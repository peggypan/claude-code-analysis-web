import { sections } from '../data/content';

interface NavigationProps {
  sections: typeof sections;
  activeSection: string;
  onSectionClick: (id: string) => void;
}

export function Navigation({ sections, activeSection, onSectionClick }: NavigationProps) {
  return (
    <nav className="fixed left-0 top-0 h-screen w-80 glass border-r border-cyber-border/30 overflow-y-auto z-50">
      <div className="p-6">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold gradient-text mb-2">CLAUDE CODE</h1>
          <p className="text-xs text-cyber-muted">源码深度解析</p>
        </div>

        {/* Navigation items */}
        <div className="space-y-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => onSectionClick(section.id)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                activeSection === section.id
                  ? 'bg-cyber-accent/10 text-cyber-accent border border-cyber-accent/30 shadow-cyber'
                  : 'text-cyber-muted hover:text-cyber-text hover:bg-cyber-accent/5'
              }`}
            >
              <span className={activeSection === section.id ? 'text-glow' : ''}>
                {section.title}
              </span>
            </button>
          ))}
        </div>

        {/* Decorative element */}
        <div className="mt-8 pt-8 border-t border-cyber-border/30">
          <div className="flex items-center gap-2 text-xs text-cyber-muted">
            <div className="w-2 h-2 rounded-full bg-cyber-accent animate-pulse" />
            <span>512K+ 行代码</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-cyber-muted mt-2">
            <div className="w-2 h-2 rounded-full bg-cyber-purple animate-pulse" style={{ animationDelay: '0.5s' }} />
            <span>1,900+ 个文件</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

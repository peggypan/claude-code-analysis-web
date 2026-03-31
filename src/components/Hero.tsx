export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyber-accent/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-purple/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center px-8">
        {/* Main title */}
        <h1 className="text-7xl md:text-9xl font-bold mb-6 text-glow-strong tracking-tight">
          <span className="gradient-text">CLAUDE</span>
          <br />
          <span className="text-white">CODE</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-cyber-muted mb-8 max-w-2xl mx-auto">
          源码深度解析
        </p>

        {/* Description */}
        <p className="text-cyber-text/80 max-w-3xl mx-auto mb-12 leading-relaxed">
          深入剖析 Anthropic 的 AI 终端编程工具，探索 51 万行代码背后的架构设计、
          工具系统、多 Agent 协调和 MCP 开放协议。
        </p>

        {/* CTA */}
        <div className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-cyber-accent/10 border border-cyber-accent text-cyber-accent rounded-lg hover:bg-cyber-accent/20 hover:shadow-cyber transition-all duration-300"
          >
            开始阅读
          </button>
          <div className="px-8 py-3 border border-cyber-border/50 text-cyber-muted rounded-lg">
            14 个章节 · 深度解析
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cyber-muted animate-pulse">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}

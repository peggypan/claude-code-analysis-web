const stats = [
  { label: '代码行数', value: '512,664', suffix: '+', color: 'cyber-accent' },
  { label: '文件数量', value: '1,900', suffix: '+', color: 'cyber-purple' },
  { label: 'UI 组件', value: '140', suffix: '+', color: 'cyber-pink' },
  { label: '工具数量', value: '40', suffix: '+', color: 'cyber-accent2' },
];

export function Stats() {
  return (
    <section className="py-16 border-y border-cyber-border/30 bg-cyber-panel/30">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center p-6 rounded-lg border border-cyber-border/30 hover:border-cyber-accent/30 transition-all duration-300 hover:shadow-cyber group"
            >
              <div className={`text-4xl md:text-5xl font-bold mb-2 text-${stat.color} group-hover:text-glow transition-all`}>
                {stat.value}
                <span className="text-2xl">{stat.suffix}</span>
              </div>
              <div className="text-cyber-muted text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

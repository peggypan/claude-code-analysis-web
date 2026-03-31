export interface Section {
  id: string;
  title: string;
  content: ContentBlock[];
}

export interface ContentBlock {
  type: 'text' | 'code' | 'list' | 'table' | 'quote' | 'heading';
  content?: string;
  language?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
  level?: number;
}

export const sections: Section[] = [
  {
    id: 'overview',
    title: '整体架构',
    content: [
      { type: 'heading', content: 'Claude Code 源码深度解析', level: 1 },
      { type: 'text', content: 'Claude Code 是 Anthropic 推出的 AI 驱动的终端开发工具。2026年3月，其源码通过 npm 包中的 source map 意外泄露，为研究现代 AI 编程工具架构提供了宝贵机会。' },
      { type: 'heading', content: '项目规模', level: 2 },
      { type: 'table', headers: ['指标', '数值'], rows: [
        ['总代码行数', '512,664 行'],
        ['文件总数', '~1,900 个'],
        ['UI 组件', '~140 个 (React + Ink)'],
        ['Slash 命令', '~50 个'],
        ['Agent 工具', '~40 个'],
      ]},
      { type: 'heading', content: '核心技术栈', level: 2 },
      { type: 'table', headers: ['类别', '技术'], rows: [
        ['运行时', 'Bun (JavaScript/TypeScript)'],
        ['终端 UI', 'React + Ink'],
        ['CLI 解析', 'Commander.js'],
        ['Schema 验证', 'Zod v4'],
        ['代码搜索', 'ripgrep'],
        ['协议支持', 'MCP SDK, LSP'],
        ['API', 'Anthropic SDK'],
        ['特征开关', 'GrowthBook'],
        ['认证', 'OAuth 2.0 + JWT'],
      ]},
    ]
  },
  {
    id: 'startup',
    title: '启动流程',
    content: [
      { type: 'heading', content: '启动流程与性能优化', level: 2 },
      { type: 'text', content: 'Claude Code 的启动时间约为 200-300ms，这在 Node.js/Bun 生态中是非常优秀的表现。' },
      { type: 'heading', content: '并行初始化策略', level: 3 },
      { type: 'code', language: 'typescript', content: `// main.tsx - 关键代码
import { startMdmRawRead } from './utils/settings/mdm/rawRead.js';
startMdmRawRead();  // 并行启动 MDM 读取

import { startKeychainPrefetch } from './utils/secureStorage/keychainPrefetch.js';
startKeychainPrefetch();  // 并行启动钥匙串预取` },
      { type: 'text', content: '在传统同步执行模式下，钥匙串读取需要 ~65ms 串行执行。通过并行化，这些操作与模块导入同时进行，节省了宝贵的启动时间。' },
      { type: 'heading', content: '延迟加载策略', level: 3 },
      { type: 'code', language: 'typescript', content: `// 重模块延迟加载
const heavyModules = await Promise.all([
  import('./services/analytics/index.js'),      // 埋点分析
  import('./services/telemetry/index.js'),      // 遥测数据
  import('./utils/plugins/pluginLoader.js'),    // 插件系统
]);

// 特性开关控制的模块
const sleepTool = feature('PROACTIVE') 
  ? require('./tools/SleepTool/SleepTool.js').SleepTool 
  : null;` },
      { type: 'heading', content: '特性开关死代码消除', level: 3 },
      { type: 'code', language: 'typescript', content: `// Bun 的 DCE 特性
import { feature } from 'bun:bundle';

const voiceCommand = feature('VOICE_MODE')
  ? require('./commands/voice/index.js').default
  : null;

// 构建时，如果 VOICE_MODE=false，这段代码会被完全移除` },
    ]
  },
  {
    id: 'tools',
    title: '工具系统',
    content: [
      { type: 'heading', content: '工具系统设计', level: 2 },
      { type: 'text', content: 'Claude Code 采用模块化工具系统，每个工具都是自包含的模块，定义自己的输入 Schema、权限模型和执行逻辑。' },
      { type: 'heading', content: '核心工具列表', level: 3 },
      { type: 'table', headers: ['工具', '功能描述'], rows: [
        ['BashTool', 'Shell 命令执行'],
        ['FileReadTool', '文件读取（支持图片、PDF、Notebook）'],
        ['FileWriteTool', '文件创建/覆盖'],
        ['FileEditTool', '部分文件修改（字符串替换）'],
        ['GlobTool', '文件模式匹配搜索'],
        ['GrepTool', '基于 ripgrep 的内容搜索'],
        ['WebFetchTool', 'URL 内容获取'],
        ['WebSearchTool', '网络搜索'],
        ['AgentTool', '子 Agent 生成'],
        ['SkillTool', 'Skill 执行'],
        ['MCPTool', 'MCP 服务器工具调用'],
        ['LSPTool', '语言服务器协议集成'],
        ['NotebookEditTool', 'Jupyter Notebook 编辑'],
        ['TaskCreateTool/TaskUpdateTool', '任务创建和管理'],
        ['SendMessageTool', 'Agent 间消息发送'],
        ['TeamCreateTool/TeamDeleteTool', '团队 Agent 管理'],
      ]},
      { type: 'heading', content: '工具注册机制', level: 3 },
      { type: 'code', language: 'typescript', content: `// Tool.ts - 工具类型定义
export interface Tool<TInput, TOutput> {
  name: string;
  description: string;
  inputSchema: z.ZodSchema<TInput>;
  outputSchema: z.ZodSchema<TOutput>;
  
  // 权限相关
  permissionType: PermissionType;
  requiresApproval: boolean;
  
  // 执行
  execute(input: TInput, context: ToolContext): Promise<TOutput>;
  
  // UI 渲染
  render?(input: TInput, result: TOutput): React.ReactNode;
}` },
      { type: 'heading', content: 'AgentTool - 最复杂的工具', level: 3 },
      { type: 'text', content: 'AgentTool 是 Claude Code 中最复杂的工具（AgentTool.tsx 233KB），支持多种 Agent 运行模式：' },
      { type: 'list', items: [
        '同步模式 - 阻塞等待 Agent 完成',
        '异步模式 - 后台运行 Agent',
        'Teammate 模式 - 多 Agent 协作',
        'Remote 模式 - 远程环境执行',
        'Worktree 隔离 - Git 工作树隔离',
        'Fork 子 Agent - 并行子任务',
      ]},
    ]
  },
  {
    id: 'queryengine',
    title: 'QueryEngine',
    content: [
      { type: 'heading', content: 'QueryEngine 核心引擎', level: 2 },
      { type: 'text', content: 'QueryEngine 是 Claude Code 的核心组件，负责管理 LLM API 调用的完整生命周期。' },
      { type: 'heading', content: '核心职责', level: 3 },
      { type: 'list', items: [
        '流式响应处理 - 实时处理 LLM 流式输出',
        '工具调用循环 - 处理 Tool Use / Tool Result 循环',
        'Thinking 模式 - 支持 Claude 3.7 的扩展思考',
        '重试逻辑 - 自动重试可恢复的错误',
        'Token 计数 - 实时追踪 API 使用量',
        '消息截断 - 超长上下文的智能截断',
      ]},
      { type: 'heading', content: 'QueryEngine 架构', level: 3 },
      { type: 'code', language: 'typescript', content: `// QueryEngine.ts
export class QueryEngine {
  private config: QueryEngineConfig;
  private mutableMessages: Message[];
  private abortController: AbortController;
  private permissionDenials: SDKPermissionDenial[];
  private totalUsage: NonNullableUsage;
  
  // 核心方法
  async submitMessage(userInput: string): Promise<QueryResult>;
  async handleToolUse(toolUse: ToolUseBlock): Promise<ToolResult>;
  
  // 流式处理
  async *streamResponse(): AsyncGenerator<StreamChunk>;
  
  // 上下文管理
  private manageContextWindow(): void;
  private compactIfNeeded(): Promise<void>;
}` },
      { type: 'heading', content: '消息生命周期', level: 3 },
      { type: 'text', content: '每条消息在 QueryEngine 中经历完整的生命周期：' },
      { type: 'list', items: [
        '用户输入 → 预处理（附件、引用提取）',
        '上下文组装 → System Prompt + History + User Message',
        'API 调用 → 流式响应处理',
        '工具检测 → 解析 tool_use 块',
        '权限检查 → 验证工具调用权限',
        '工具执行 → 调用对应 Tool',
        '结果反馈 → 将 tool_result 加入上下文',
        '循环或结束 → 继续对话或完成',
      ]},
    ]
  },
  {
    id: 'commands',
    title: '命令系统',
    content: [
      { type: 'heading', content: 'Slash 命令系统', level: 2 },
      { type: 'text', content: 'Claude Code 实现了丰富的 Slash 命令系统，用户通过 / 前缀调用各种功能。' },
      { type: 'heading', content: '命令分类', level: 3 },
      { type: 'table', headers: ['命令', '功能'], rows: [
        ['/commit', '创建 Git 提交'],
        ['/review', '代码审查'],
        ['/compact', '上下文压缩'],
        ['/mcp', 'MCP 服务器管理'],
        ['/config', '设置管理'],
        ['/doctor', '环境诊断'],
        ['/login / /logout', '认证管理'],
        ['/memory', '持久化记忆管理'],
        ['/skills', 'Skill 管理'],
        ['/tasks', '任务管理'],
        ['/vim', 'Vim 模式切换'],
        ['/diff', '查看变更'],
        ['/cost', '检查使用成本'],
        ['/theme', '切换主题'],
        ['/context', '上下文可视化'],
        ['/resume', '恢复上次会话'],
        ['/share', '分享会话'],
      ]},
      { type: 'heading', content: '命令注册', level: 3 },
      { type: 'code', language: 'typescript', content: `// commands.ts - 命令注册
export interface Command {
  name: string;
  description: string;
  aliases?: string[];
  
  // 执行函数
  execute(args: string[], context: CommandContext): Promise<void>;
  
  // 自动补全
  complete?(partial: string): string[];
  
  // UI 组件（用于复杂交互）
  component?: React.ComponentType<CommandProps>;
}

// 命令注册表
const commands = new Map<string, Command>();

export function registerCommand(cmd: Command): void {
  commands.set(cmd.name, cmd);
  cmd.aliases?.forEach(alias => commands.set(alias, cmd));
}` },
    ]
  },
  {
    id: 'ui',
    title: 'UI 系统',
    content: [
      { type: 'heading', content: '终端 UI 架构', level: 2 },
      { type: 'text', content: 'Claude Code 使用 React + Ink 在终端中构建丰富的交互式 UI，这在 CLI 工具中是非常创新的做法。' },
      { type: 'heading', content: 'Ink 核心概念', level: 3 },
      { type: 'text', content: 'Ink 是一个基于 React 的终端渲染库，它将 React 组件渲染为终端输出。' },
      { type: 'code', language: 'tsx', content: `// 示例：Ink 组件
import { Box, Text, useInput } from 'ink';

function ChatMessage({ message, isUser }: { message: string; isUser: boolean }) {
  return (
    <Box flexDirection="row">
      <Text color={isUser ? 'cyan' : 'green'}>
        {isUser ? 'You' : 'Claude'}: 
      </Text>
      <Text>{message}</Text>
    </Box>
  );
}` },
      { type: 'heading', content: '组件层次结构', level: 3 },
      { type: 'list', items: [
        'App.tsx - 根组件，管理全局状态',
        'MessageList.tsx - 消息列表渲染',
        'InputBox.tsx - 用户输入处理',
        'ToolUseUI.tsx - 工具调用可视化',
        'Spinner.tsx - 加载状态',
        'PermissionDialog.tsx - 权限请求对话框',
      ]},
      { type: 'heading', content: '状态管理', level: 3 },
      { type: 'code', language: 'typescript', content: `// AppState.ts - 全局状态
interface AppState {
  messages: Message[];
  isLoading: boolean;
  currentTool?: ToolUseBlock;
  permissionRequest?: PermissionRequest;
  
  // Agent 相关
  activeAgents: Agent[];
  backgroundTasks: Task[];
  
  // 配置
  config: UserConfig;
  theme: Theme;
}` },
    ]
  },
  {
    id: 'permissions',
    title: '权限系统',
    content: [
      { type: 'heading', content: '权限控制模型', level: 2 },
      { type: 'text', content: 'Claude Code 实现了精细的权限控制系统，每个工具调用都需要权限验证。' },
      { type: 'heading', content: '权限模式', level: 3 },
      { type: 'table', headers: ['模式', '描述'], rows: [
        ['default', '默认模式，每次危险操作都询问'],
        ['auto', '自动模式，基于分类器自动批准低风险操作'],
        ['plan', '计划模式，批量批准一系列操作'],
        ['bypassPermissions', '绕过权限（危险）'],
      ]},
      { type: 'heading', content: '权限检查流程', level: 3 },
      { type: 'code', language: 'typescript', content: `// 权限检查流程
async function checkPermission(
  tool: Tool,
  input: unknown,
  context: ToolContext
): Promise<PermissionResult> {
  // 1. 检查规则匹配
  const rule = matchPermissionRule(tool, input);
  if (rule) return applyRule(rule);
  
  // 2. 检查权限模式
  if (context.permissionMode === 'bypass') {
    return { allowed: true };
  }
  
  // 3. 自动分类器判断
  if (context.permissionMode === 'auto') {
    const riskScore = await classifyRisk(tool, input);
    if (riskScore < AUTO_APPROVE_THRESHOLD) {
      return { allowed: true };
    }
  }
  
  // 4. 用户确认
  return await promptUserForPermission(tool, input);
}` },
    ]
  },
  {
    id: 'mcp',
    title: 'MCP 集成',
    content: [
      { type: 'heading', content: 'Model Context Protocol', level: 2 },
      { type: 'text', content: 'MCP 是 Anthropic 推出的开放协议，用于标准化 AI 助手与外部工具的集成。Claude Code 是 MCP 的首个重要实现。' },
      { type: 'heading', content: 'MCP 架构', level: 3 },
      { type: 'list', items: [
        'MCP Client - Claude Code 内置的 MCP 客户端',
        'MCP Server - 外部工具提供的服务',
        'Transport - stdio / SSE / HTTP 传输层',
        'Tools - 服务器暴露的工具',
        'Resources - 服务器提供的资源',
      ]},
      { type: 'heading', content: 'MCP 服务器配置', level: 3 },
      { type: 'code', language: 'typescript', content: `// mcp-config.json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "<token>"
      }
    },
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/allowed"]
    }
  }
}` },
      { type: 'heading', content: 'MCPTool 实现', level: 3 },
      { type: 'text', content: 'Claude Code 通过 MCPTool 将 MCP 服务器的工具无缝集成到工具系统中，对用户透明。' },
    ]
  },
  {
    id: 'agents',
    title: '多 Agent 系统',
    content: [
      { type: 'heading', content: '多 Agent 协调', level: 2 },
      { type: 'text', content: 'Claude Code 支持复杂的 Agent 协调模式，包括子 Agent、团队 Agent 和远程 Agent。' },
      { type: 'heading', content: 'Agent 类型', level: 3 },
      { type: 'table', headers: ['类型', '特点'], rows: [
        ['子 Agent (Sub-agent)', '临时生成的 Agent，完成特定任务后销毁'],
        ['后台 Agent (Background)', '异步运行，不阻塞主流程'],
        ['团队 Agent (Teammate)', '长期运行的协作 Agent'],
        ['远程 Agent (Remote)', '在 Claude Code Remote 环境中运行'],
      ]},
      { type: 'heading', content: 'Agent 生成示例', level: 3 },
      { type: 'code', language: 'typescript', content: `// 使用 AgentTool 生成子 Agent
const result = await AgentTool.execute({
  description: "分析代码库结构",
  prompt: "请分析这个代码库的目录结构，找出主要的模块和依赖关系...",
  subagent_type: "code_analyzer",
  run_in_background: false
});

// 后台 Agent
const asyncResult = await AgentTool.execute({
  description: "运行测试套件",
  prompt: "请在后台运行所有测试，并报告结果...",
  run_in_background: true
});` },
      { type: 'heading', content: 'Coordinator 模式', level: 3 },
      { type: 'text', content: 'Coordinator 是 Claude Code 的高级功能，用于协调多个 Agent 并行工作，类似于项目管理者的角色。' },
    ]
  },
  {
    id: 'memory',
    title: '记忆系统',
    content: [
      { type: 'heading', content: '持久化记忆', level: 2 },
      { type: 'text', content: 'Claude Code 实现了多层次的记忆系统，帮助 AI 记住跨会话的信息。' },
      { type: 'heading', content: '记忆类型', level: 3 },
      { type: 'list', items: [
        'Session Memory - 当前会话的短期记忆',
        'Persistent Memory - 跨会话的长期记忆',
        'Project Memory - 项目特定的知识',
        'User Preferences - 用户偏好设置',
      ]},
      { type: 'heading', content: '记忆自动提取', level: 3 },
      { type: 'code', language: 'typescript', content: `// 自动提取记忆
async function extractMemories(messages: Message[]): Promise<Memory[]> {
  const memoryPrompt = \`
    请从对话中提取值得长期记住的信息：
    - 用户的编程习惯和偏好
    - 项目的重要决策
    - 常用的命令和工作流
    - 技术选型的理由
  \`;
  
  const extracted = await queryLLM(memoryPrompt, messages);
  return parseMemories(extracted);
}` },
    ]
  },
  {
    id: 'skills',
    title: 'Skill 系统',
    content: [
      { type: 'heading', content: 'Skill 工作流', level: 2 },
      { type: 'text', content: 'Skill 是可复用的工作流定义，封装了特定的任务模式。' },
      { type: 'heading', content: 'Skill 结构', level: 3 },
      { type: 'code', language: 'yaml', content: `# skill.yaml
name: "create-api-endpoint"
description: "创建一个新的 API 端点"

inputs:
  - name: endpoint
    type: string
    description: "端点路径"
  - name: method
    type: string
    enum: [GET, POST, PUT, DELETE]

steps:
  - tool: FileReadTool
    input:
      file: "src/routes/index.ts"
  
  - tool: FileEditTool
    input:
      file: "src/routes/index.ts"
      old_string: "// ADD ROUTES HERE"
      new_string: |
        router.{{method}}('{{endpoint}}', async (req, res) => {
          // TODO: implement
        });` },
    ]
  },
  {
    id: 'bridge',
    title: 'IDE Bridge',
    content: [
      { type: 'heading', content: 'IDE 桥接系统', level: 2 },
      { type: 'text', content: 'Bridge 是 Claude Code 的双向通信层，连接 IDE 扩展（VS Code、JetBrains）与 CLI。' },
      { type: 'heading', content: 'Bridge 组件', level: 3 },
      { type: 'list', items: [
        'bridgeMain.ts - Bridge 主循环',
        'bridgeMessaging.ts - 消息协议',
        'bridgePermissionCallbacks.ts - 权限回调',
        'replBridge.ts - REPL 会话桥接',
        'jwtUtils.ts - JWT 认证',
        'sessionRunner.ts - 会话执行管理',
      ]},
      { type: 'heading', content: '工作流程', level: 3 },
      { type: 'text', content: 'IDE 扩展通过 Bridge 与 Claude Code 通信，实现以下功能：' },
      { type: 'list', items: [
        '在 IDE 中显示 Claude Code 的对话',
        '同步文件编辑',
        '共享终端输出',
        '统一的权限提示',
      ]},
    ]
  },
  {
    id: 'cost',
    title: '成本追踪',
    content: [
      { type: 'heading', content: 'Token 成本追踪', level: 2 },
      { type: 'text', content: 'Claude Code 内置了精细的成本追踪系统，帮助用户了解 API 使用情况。' },
      { type: 'heading', content: '追踪维度', level: 3 },
      { type: 'table', headers: ['维度', '说明'], rows: [
        ['Input Tokens', '输入文本的 Token 数'],
        ['Output Tokens', '输出文本的 Token 数'],
        ['Cost USD', '预估成本（美元）'],
        ['Cache Hits', '提示缓存命中次数'],
        ['API Duration', 'API 调用耗时'],
      ]},
      { type: 'heading', content: '/cost 命令', level: 3 },
      { type: 'text', content: '用户可以通过 /cost 命令查看当前会话的成本统计。' },
    ]
  },
  {
    id: 'summary',
    title: '总结启示',
    content: [
      { type: 'heading', content: '技术启示', level: 2 },
      { type: 'heading', content: '架构设计亮点', level: 3 },
      { type: 'list', items: [
        '模块化工具系统 - 每个工具自包含，易于扩展和测试',
        'QueryEngine 抽象 - 将 LLM 交互逻辑与 UI 分离',
        'React + Ink 创新 - 在终端实现现代 UI 框架',
        'MCP 开放协议 - 标准化的外部工具集成',
        '多 Agent 架构 - 支持复杂的工作流协调',
        '精细的权限控制 - 平衡便利性和安全性',
      ]},
      { type: 'heading', content: '性能优化经验', level: 3 },
      { type: 'list', items: [
        '并行初始化 - 利用 Bun/Node 的异步特性',
        '延迟加载 - 按需加载重模块',
        'DCE 优化 - 构建时死代码消除',
        '状态本地化 - 避免不必要的重渲染',
      ]},
      { type: 'heading', content: '可借鉴的设计模式', level: 3 },
      { type: 'list', items: [
        '工具即函数 - 将工具抽象为带 Schema 的函数',
        '消息即状态 - 对话历史是唯一的真相源',
        '权限即规则 - 灵活的规则引擎控制权限',
        '特性即开关 - 通过特性开关控制功能发布',
      ]},
      { type: 'heading', content: '对 AI 编程工具的启示', level: 3 },
      { type: 'text', content: 'Claude Code 的源码揭示了现代 AI 编程工具的核心要素：强大的基础模型、灵活的工具体系、流畅的用户体验、开放的生态协议。这些设计理念将对未来的 AI 开发工具产生深远影响。' },
    ]
  },
];

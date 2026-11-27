// 官网内容集中在这里：改文案、换截图、加一节都只动这个文件。
// 原则：只用真实产品截图；示例数据界面在页面上明确标注。

export const site = {
  name: 'jobpilot',
  version: '0.1.0',
  repo: 'https://github.com/aaronzyf/jobpilot',
  docs: 'https://github.com/aaronzyf/jobpilot/tree/main/docs',
  description:
    'Jobpilot 是一个装在自己电脑上的求职工作台。岗位发现、匹配打分、投递记录、沟通和面试邀约收进一个应用，数据只留在本机。',
};

export const nav = [
  { label: '为什么本地', href: '#why' },
  { label: '工作链路', href: '#pipeline' },
  { label: '界面', href: '#screens' },
  { label: '常见问题', href: '#faq' },
];

export const hero = {
  eyebrow: 'LOCAL-FIRST JOB WORKSPACE',
  title: ['把求职现场，', '收回这台电脑。'],
  accentLine: 1,
  accentWord: '这台电脑',
  lede:
    '岗位发现、匹配打分、投递记录、沟通与面试邀约，收进一个桌面应用。没有账号，没有云端，数据只在这台电脑上。',
  primary: { label: '获取第一版', href: '#download' },
  secondary: { label: '先看看界面', href: '#screens' },
  meta: ['macOS 优先 · Windows 规划中', '本地 SQLite', '无需注册'],
  shot: {
    src: '/screenshots/dashboard-zh-dark.png',
    alt: 'Jobpilot 概览页，展示今日汇总、匹配分布与近期趋势',
    caption: '概览 · 示例数据 · 本地 SQLite',
  },
};

export const reasons = [
  {
    index: '01',
    title: '数据不出本机',
    body: '岗位、简历正文、投递记录、往来邮件都在本机 SQLite 里。关掉界面进程，数据仍在主进程里；换台电脑之前，它一直属于你。',
  },
  {
    index: '02',
    title: '一个池子，多份简历',
    body: '岗位只抓一次、解析一次，全局共享；匹配结果按每位求职者独立保存。切换档案不会污染另一个人的判断。',
  },
  {
    index: '03',
    title: '每一步都留痕',
    body: '匹配分项与缺口、投递时的简历快照、邮件主题与正文、状态流转，都能翻回去核对。',
  },
];

export const pipeline = {
  eyebrow: 'THE PIPELINE',
  title: '从抓到投，一条看得见的链路。',
  lede:
    '后台每 30 秒为一轮，只补算缺失的分数；分数是标记而不是删除，调完阈值，昨天归入未匹配的岗位会立刻重新出现。',
  steps: [
    {
      index: '01',
      title: '采集',
      body: '按渠道刷新间隔拉取，断点续爬，失败退避后重试。',
      note: '一个渠道一个适配器',
    },
    {
      index: '02',
      title: '归一',
      body: '各渠道字段收成一套领域模型，去重后进入全局岗位池。',
      note: '只解析一次',
    },
    {
      index: '03',
      title: '分档',
      body: '简历与 JD 分项打分：≥85 自动档，40–84 待确认，<40 归入未匹配。',
      note: '阈值可调',
    },
    {
      index: '04',
      title: '投递',
      body: '邮件、官网表单、站内消息各走各的通道，发前预览，主题按 JD 规则校验。',
      note: '每次绑定简历快照',
    },
    {
      index: '05',
      title: '跟进',
      body: '回复归档到岗位下，邀约单独成表，自动检出同一求职者的时间冲突。',
      note: '状态可回溯',
    },
  ],
  shot: {
    src: '/screenshots/job-detail-zh-dark.png',
    alt: '岗位池与岗位详情：匹配总分、分项评分、缺口与投递通道',
    caption: '岗位池 · 85 / 40 为默认阈值 · 匹配按当前档案计算',
  },
};

export type Feature = {
  index: string;
  label: string;
  title: string;
  body: string;
  points: string[];
  shots: { src: string; alt: string; caption: string }[];
  flip?: boolean;
  wide?: boolean;
};

export const features: Feature[] = [
  {
    index: '01',
    label: '岗位池',
    title: '一个池子，按每份简历各算一遍。',
    body: '岗位是全局的客观事实，匹配是每位求职者自己的判断。JD 的结构化解析只做一次，多份简历共享；换人、调阈值，都不用重跑整条链路。',
    points: [
      '工作方式、城市、薪资、匹配分数的筛选直接下推到 SQL',
      '点开岗位就能看到分项评分与缺口，不只是一个总数',
      '收藏与自定义视图按自己的筛选条件保存',
    ],
    shots: [
      {
        src: '/screenshots/jobs-zh-dark.png',
        alt: 'Jobpilot 岗位池列表，含匹配分数与投递通道',
        caption: '岗位池 · 13 个岗位 · 按当前档案计算匹配',
      },
    ],
  },
  {
    index: '02',
    label: '投递',
    title: '投出去的那一封，要能翻回来。',
    body: '投递不是点一下按钮。每次投递绑定当次的简历快照、邮件主题与正文，失败原因、回执、证据都写进日志；同一岗位对同一个人只投一次。',
    points: [
      '发前预览，主题按 JD 约定的格式校验，不合规就报错而不是静默发出',
      '状态从草稿、待确认、已投递一路走到已回复或已拒绝',
      '投递详情可以追到每一次尝试与留痕',
    ],
    shots: [
      {
        src: '/screenshots/applications-zh-dark.png',
        alt: 'Jobpilot 投递页，展示状态、简历快照与邮件正文',
        caption: '投递 · 状态流转 · 简历快照',
      },
    ],
    flip: true,
  },
  {
    index: '03',
    label: '沟通与面试',
    title: '回复和邀约，落回同一个岗位上。',
    body: '招聘方的来信按岗位归档，未读、阶段、站内回复都留在会话里。面试邀约单独成表：轮次、时间、形式、面试官，以及同一求职者之间的时间冲突。',
    points: [
      '未读角标与沟通阶段，一眼看出哪条线索还热',
      '同一求职者的面试时间冲突自动检出',
      '轮次、形式与面试官集中记录，不必再翻聊天记录',
    ],
    shots: [
      {
        src: '/screenshots/messages-zh-dark.png',
        alt: 'Jobpilot 沟通页，按岗位归档的往来消息',
        caption: '沟通 · 按岗位归档',
      },
      {
        src: '/screenshots/interviews-zh-dark.png',
        alt: 'Jobpilot 面试邀约页，展示轮次、面试官与时间冲突',
        caption: '面试 · 冲突已标出',
      },
    ],
    wide: true,
  },
];

export const gallery = {
  eyebrow: 'INSIDE JOBPILOT',
  title: '同一套界面，明暗两版，中英双语。',
  lede:
    '窗口外壳固定、内容区滚动；整页滚、表格滚、设置滚右栏。英文文案比中文长，我们逐页实拍核对过溢出。',
  items: [
    {
      src: '/screenshots/dashboard-zh-light.png',
      alt: '概览页浅色主题',
      label: '概览',
      meta: '浅色 / 中文',
    },
    {
      src: '/screenshots/jobs-en-dark.png',
      alt: 'Jobs 页面英文版',
      label: 'Jobs',
      meta: '深色 / English',
    },
    {
      src: '/screenshots/applications-en-dark.png',
      alt: 'Applications 页面英文版',
      label: 'Applications',
      meta: '深色 / English',
    },
    {
      src: '/screenshots/interviews-zh-light.png',
      alt: '面试邀约页浅色主题',
      label: '面试邀约',
      meta: '浅色 / 中文',
    },
  ],
};

export const faq = {
  eyebrow: 'QUESTIONS',
  title: '先把话说清楚。',
  items: [
    {
      q: '数据存在哪里？会传云端吗？',
      a: '全部存在系统用户数据目录下的 jobpilot.db（SQLite），简历正文、投递记录、邮件与邀约都在里面，不上传云端。数据库连接只在主进程持有，关掉界面窗口数据依然在。',
    },
    {
      q: '需要注册账号吗？',
      a: '不需要。多个人共用一个应用，靠切换「求职者档案」区分，不是多人 SaaS。岗位池全局共享，匹配结果按人分开保存。',
    },
    {
      q: '要用自己的大模型 Key 吗？',
      a: '会提供两种模式：内置服务（由项目服务端代理转发，用户不用填 Key），以及自带 Key（密钥用系统级 safeStorage 加密后落库，直连供应商）。这条链路仍在接入中，当前版本的设置页还没有真实调用。',
    },
    {
      q: '现在可以下载吗？',
      a: '第一版还在内部验证，暂不公开分发。界面、本地库和读写链路已经完成；渠道抓取、简历上传解析、LLM 网关与 SMTP 发信仍在推进。急着跑起来可以从仓库拿源码。',
    },
    {
      q: '支持 Windows 吗？',
      a: '技术栈本身双端通用，但还没有实际打包验证，当前以 macOS 为主。打包时会处理原生模块的 asarUnpack 与签名公证。',
    },
  ],
};

export const download = {
  eyebrow: 'GET STARTED',
  title: '第一版，先给愿意折腾的人。',
  lede:
    '暂不提供公开下载。想先跑起来，可以从仓库拉源码；想跟进进度，仓库里有需求、交接与协作三份文档。',
  primary: { label: '在 GitHub 查看', href: 'https://github.com/aaronzyf/jobpilot' },
  secondary: { label: '阅读设计文档', href: 'https://github.com/aaronzyf/jobpilot/tree/main/docs' },
  note: '本地优先 · 无需注册 · 数据留在本机',
};

export const footer = {
  tagline: 'Local-first job search workspace',
  columns: [
    {
      title: '产品',
      links: [
        { label: '为什么本地', href: '#why' },
        { label: '工作链路', href: '#pipeline' },
        { label: '界面', href: '#screens' },
      ],
    },
    {
      title: '项目',
      links: [
        { label: 'GitHub', href: 'https://github.com/aaronzyf/jobpilot' },
        { label: '设计文档', href: 'https://github.com/aaronzyf/jobpilot/tree/main/docs' },
        { label: '常见问题', href: '#faq' },
      ],
    },
  ],
};

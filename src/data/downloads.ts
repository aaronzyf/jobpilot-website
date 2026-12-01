import type { Locale } from './landing';

// Set the public installer URLs at build time. Empty URLs render an honest
// unavailable state rather than linking visitors to a nonexistent installer.
function installerUrl(value: string | undefined): string | null {
  if (!value?.trim()) return null;
  const url = new URL(value.trim());
  if (!['https:', 'http:'].includes(url.protocol)) {
    throw new Error('Download URLs must use HTTP or HTTPS.');
  }
  return url.href;
}

export const installers = {
  macos: installerUrl(import.meta.env.PUBLIC_DOWNLOAD_MACOS_URL),
  windows: installerUrl(import.meta.env.PUBLIC_DOWNLOAD_WINDOWS_URL),
};

const zh = {
  title: '下载 Jobpilot — 你的桌面求职工作台',
  description: '下载适用于 macOS 和 Windows 的 Jobpilot，将职位、投递、沟通与面试收进你的桌面。',
  eyebrow: 'JOBPILOT FOR DESKTOP',
  heading: ['把下一程，', '带到你的桌面。'],
  intro: '熟悉的工作台，就在自己的电脑上。\n选择你的系统，让求职的每一步井然有序。',
  choose: '选择你的桌面版本',
  platformLabel: '桌面应用', available: '可供下载', coming: '即将提供',
  platforms: [
    { id: 'macos', name: 'macOS', symbol: '⌘', label: '为你的 Mac 而来', body: '从发现职位到准备面试，让每一步都在同一个工作台完成。', action: '下载 macOS 版', hint: '适用于 Mac', pending: 'macOS 安装包即将提供。' },
    { id: 'windows', name: 'Windows', symbol: '⊞', label: '在 Windows 上，从容开始', body: '把分散的机会、投递与对话，整理成清晰可见的下一步。', action: '下载 Windows 版', hint: '适用于 Windows 电脑', pending: 'Windows 安装包即将提供。' },
  ],
  unavailable: '安装包正在准备中，发布后即可在这里下载。',
  stepsLabel: '准备好，开始下一程', stepsTitle: '从安装到就绪，只需三步。',
  steps: [
    { title: '安装桌面应用', body: '选择适合电脑系统的版本，下载并完成安装。' },
    { title: '添加你的简历', body: '建立求职档案，整理你的经历与职位偏好。' },
    { title: '连接招聘来源', body: '汇集机会、查看匹配，在一个地方跟进求职进度。' },
  ],
  back: '先了解 jobpilot  →',
};

export type DownloadCopy = typeof zh;

const en: DownloadCopy = {
  title: 'Download Jobpilot — Your desktop job search workspace',
  description: 'Get Jobpilot for macOS and Windows. Bring jobs, applications, conversations and interviews to your desktop.',
  eyebrow: 'JOBPILOT FOR DESKTOP',
  heading: ['Your next chapter.', 'Right on your desktop.'],
  intro: 'One calm workspace, on the computer you call your own.\nChoose your platform and make space for your next move.',
  choose: 'Choose your desktop version',
  platformLabel: 'DESKTOP APP', available: 'Available to download', coming: 'Coming soon',
  platforms: [
    { id: 'macos', name: 'macOS', symbol: '⌘', label: 'At home on your Mac', body: 'From finding a good match to preparing for an interview. Keep every step in one workspace.', action: 'Download for macOS', hint: 'For your Mac', pending: 'The macOS installer is coming soon.' },
    { id: 'windows', name: 'Windows', symbol: '⊞', label: 'A clearer search on Windows', body: 'Turn scattered opportunities, applications and conversations into a clear next step.', action: 'Download for Windows', hint: 'For your Windows PC', pending: 'The Windows installer is coming soon.' },
  ],
  unavailable: 'The installers are being prepared. Download them here once they are released.',
  stepsLabel: 'A LITTLE SETUP. A CLEARER SEARCH.', stepsTitle: 'Three steps, and you’re ready.',
  steps: [
    { title: 'Install the desktop app', body: 'Choose the version for your computer, download it and complete the installation.' },
    { title: 'Add your resume', body: 'Create a candidate profile with your experience and job preferences.' },
    { title: 'Connect your sources', body: 'Bring opportunities together, review matches and follow your progress in one place.' },
  ],
  back: 'Get to know jobpilot  →',
};

export const downloadCopy: Record<Locale, DownloadCopy> = { zh, en };

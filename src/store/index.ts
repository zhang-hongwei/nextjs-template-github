// 直接导出 GitHub store
export { default as useGitHubStore } from './github/store';
export * from './github/types';

// 初始化函数
export const initializeStore = async () => {
  if (typeof window === 'undefined') return;

  const { default: useGitHubStore } = await import('./github/store');

  // 初始化认证状态
  await useGitHubStore.getState().initializeAuth();

  // 加载保存的报告
  const savedReports = localStorage.getItem('github_reports');
  if (savedReports) {
    try {
      const reports = JSON.parse(savedReports);
      useGitHubStore.setState({ reports });
    } catch (error) {
      console.warn('Failed to load saved reports:', error);
    }
  }
};
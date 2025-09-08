/**
 * Material-UI 阴影系统配置 - 动态配置
 */

export function createShadowsConfig(config?: any) {
  // UKO风格的柔和阴影
  return config?.shadows || [
    'none',
    '0px 1px 3px rgba(0, 0, 0, 0.05)',
    '0px 1px 4px rgba(0, 0, 0, 0.05)',
    '0px 2px 8px rgba(0, 0, 0, 0.06)',
    '0px 3px 12px rgba(0, 0, 0, 0.08)',
    '0px 4px 16px rgba(0, 0, 0, 0.1)',
    '0px 5px 20px rgba(0, 0, 0, 0.12)',
    '0px 6px 24px rgba(0, 0, 0, 0.14)',
    '0px 8px 32px rgba(0, 0, 0, 0.16)',
    '0px 10px 40px rgba(0, 0, 0, 0.18)',
    '0px 12px 48px rgba(0, 0, 0, 0.2)',
    '0px 14px 56px rgba(0, 0, 0, 0.22)',
    '0px 16px 64px rgba(0, 0, 0, 0.24)',
    '0px 18px 72px rgba(0, 0, 0, 0.26)',
    '0px 20px 80px rgba(0, 0, 0, 0.28)',
    '0px 22px 88px rgba(0, 0, 0, 0.3)',
    '0px 24px 96px rgba(0, 0, 0, 0.32)',
    '0px 26px 104px rgba(0, 0, 0, 0.34)',
    '0px 28px 112px rgba(0, 0, 0, 0.36)',
    '0px 30px 120px rgba(0, 0, 0, 0.38)',
    '0px 32px 128px rgba(0, 0, 0, 0.4)',
    '0px 34px 136px rgba(0, 0, 0, 0.42)',
    '0px 36px 144px rgba(0, 0, 0, 0.44)',
    '0px 38px 152px rgba(0, 0, 0, 0.46)',
    '0px 40px 160px rgba(0, 0, 0, 0.48)'
  ] as const;
}

export const site = {
  name: 'BetterLazi',
  government: import.meta.env.VITE_GOVERNMENT_NAME || 'Municipality of Lazi',
  province: import.meta.env.VITE_PROVINCE || 'Siquijor',
  region: import.meta.env.VITE_REGION || 'Negros Island Region (NIR)',
  description:
    'BetterLazi is an independent, unofficial civic technology initiative for the Municipality of Lazi, Siquijor, Philippines.',
  url: import.meta.env.VITE_WEBSITE_URL || 'https://betterlazi.vercel.app',
  repository: 'https://github.com/Yzquile/betterlazi',
  correctionIssueUrl: import.meta.env.VITE_CORRECTION_ISSUE_URL?.trim(),
};

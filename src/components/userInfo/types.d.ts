export interface InfoItemProps {
  label: string;
  value: string;
  color?: string;
}

export interface UserHeaderProps {
  username?: string;
  userRole?: string;
  onLogout?: () => void;
}

export interface PlatformInfoProps {
  title?: string;
  data?: InfoItemProps[];
  onSettingsClick?: () => void;
}

export interface UserInfoProps {
  className?: string;
  username?: string;
  userRole?: string;
  platformTitle?: string;
  platformData?: InfoItemProps[];
  onLogout?: () => void;
  onSettingsClick?: () => void;
}
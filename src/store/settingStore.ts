import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

// 简化的字体预设，替代已删除的 tokens
const FontFamilyPreset = {
	openSans: '"Open Sans", sans-serif',
} as const;

const typographyTokens = {
	fontSize: {
		sm: '14',
	},
} as const;
import { StorageEnum, ThemeColorPresets, ThemeLayout, ThemeMode } from "@/types/enum";

export type SettingsType = {
	// 基础主题设置
	mode: 'light' | 'dark';

	// 颜色设置
	primaryColor: string;
	secondaryColor: string;
	errorColor: string;
	warningColor: string;
	infoColor: string;
	successColor: string;

	// 字体设置
	fontFamily: string;
	fontSize: number; // 基础字体大小
	fontScale: number; // 字体缩放比例

	// 间距设置
	spacingUnit: number; // 基础间距单位
	spacingScale: number; // 间距缩放比例

	// 形状设置
	borderRadius: number; // 基础圆角

	// 阴影设置
	shadowIntensity: 'none' | 'subtle' | 'normal' | 'strong';

	// 布局配置（保留原有的）
	themeLayout: ThemeLayout;
	themeStretch: boolean;
	breadCrumb: boolean;
	accordion: boolean;
	multiTab: boolean;
	darkSidebar: boolean;

	// 其他配置
	direction: "ltr" | "rtl";

	// 自定义扩展
	custom?: Record<string, any>;
};
type SettingStore = {
	settings: SettingsType;
	// 使用 actions 命名空间来存放所有的 action
	actions: {
		setSettings: (settings: SettingsType) => void;
		clearSettings: () => void;
	};
};

const useSettingStore = create<SettingStore>()(
	persist(
		(set) => ({
			settings: {
				// 基础主题设置
				mode: 'light',

				// 🔥 颜色设置 - 全部为空，使用 Uko 主题作为默认值
				primaryColor: '',
				secondaryColor: '',
				errorColor: '',
				warningColor: '',
				infoColor: '',
				successColor: '',

				// 🔥 字体设置 - 全部为空，使用 Uko 主题作为默认值
				fontFamily: '',
				fontSize: 0, // 0 表示使用默认值
				fontScale: 1, // 保留缩放比例

				// 🔥 间距设置 - 全部为空，使用 Uko 主题作为默认值
				spacingUnit: 0, // 0 表示使用默认值
				spacingScale: 1, // 保留缩放比例

				// 🔥 形状设置 - 全部为空，使用 Uko 主题作为默认值
				borderRadius: 0, // 0 表示使用默认值

				// 🔥 阴影设置 - 使用默认值
				shadowIntensity: 'normal',

				// 布局配置（保留原有的）
				themeLayout: ThemeLayout.Vertical,
				themeStretch: false,
				breadCrumb: true,
				accordion: false,
				multiTab: false,
				darkSidebar: false,

				// 其他配置
				direction: "ltr",
			},
			actions: {
				setSettings: (settings) => {
					set({ settings });
				},
				clearSettings() {
					useSettingStore.persist.clearStorage();
				},
			},
		}),
		{
			name: StorageEnum.Settings, // name of the item in the storage (must be unique)
			storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
			partialize: (state) => ({ [StorageEnum.Settings]: state.settings }),
		},
	),
);

export const useSettings = () => useSettingStore((state) => state.settings);
export const useSettingActions = () => useSettingStore((state) => state.actions);

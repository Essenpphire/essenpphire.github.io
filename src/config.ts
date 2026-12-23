import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "緋雲書屋",
	subtitle: "不止于技术",
	lang: "zh_CN", // Language code, e.g. 'en', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 200, // Default hue for the theme color, from 0 to 360. e.g. red: 0, teal: 200, cyan: 250, pink: 345
		fixed: false, // Hide the theme color picker for visitors
	},
	banner: {
		enable: true,
		src: "assets/images/banner.jpg", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
		position: "center", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		credit: {
			enable: false, // Display the credit text of the banner image
			text: "", // Credit text to be displayed
			url: "", // (Optional) URL link to the original artwork or artist's page
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [
		// Leave this array empty to use the default favicon
		// {
		//   src: '/favicon/icon.png',    // Path of the favicon, relative to the /public directory
		//   theme: 'light',              // (Optional) Either 'light' or 'dark', set only if you have different favicons for light and dark mode
		//   sizes: '32x32',              // (Optional) Size of the favicon, set only if you have favicons of different sizes
		// }
	],
};

export const scenePresets = {
	default: {
		name: "默认", icon: "landscape-rounded", background: "half",
		hue: siteConfig.themeColor.hue, banner: siteConfig.banner,
	},
	feiyun: {
		name: "緋雲", icon: "cloud", background: "half", hue: 0,
		banner: {
			...siteConfig.banner, src: "/scenes/feiyun.webp",
			credit: { enable: true, text: "fasnakegod", url: "https://www.pixiv.net/artworks/97510148" },
		},
	},
	autumn: {
		name: "霜叶知秋", icon: "eco-rounded", background: "full", hue: 75,
		banner: {
			...siteConfig.banner, src: "/scenes/autumn.webp",
			credit: { enable: true, text: "fasnakegod", url: "https://www.pixiv.net/artworks/114342410" },
		},
	},
} as const;

export const defaultScene: keyof typeof scenePresets = "feiyun";

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		LinkPreset.Portfolio,
		// 自定义的友链页面
		LinkPreset.Friends
		//{
		//	name: "GitHub",
		//	url: "https://github.com/saicaca/fuwari", // Internal links should not include the base path, as it is automatically added
		//	external: true, // Show an external link icon and will open in a new tab
		//},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "/avatar.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "緋雲",
	bio: "一個沒有脫離低級趣味的人。",
	links: [
		{
			name: "bilibili",
			icon: "fa6-brands:bilibili", // Visit https://icones.js.org/ for icon codes
			// You will need to install the corresponding icon set if it's not already included
			// `pnpm add @iconify-json/<icon-set-name>`
			url: "https://space.bilibili.com/491475707",
		},
		{
			name: "Steam",
			icon: "fa6-brands:steam",
			url: "https://steamcommunity.com/id/new_era_lolicon/",
		},
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/essenpphire",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};

export interface FriendLink {
  name: string;
  url: string;
  description: string;
  avatar?: string;
  // avatar 支持三种格式：
  // 1. 外部链接：以 http:// 或 https:// 开头
  // 2. public 目录：以 / 开头，如 /images/avatar.jpg
  // 3. 本地路径：相对于 src 目录，如 assets/images/avatar.jpg
}

export const friendLinks: FriendLink[] = [
  {
    name: "knhuui",
    url: "https://knhuui2-kh.github.io/",
    description: "",
    avatar: "assets/images/friends/miku.jpg",
  },
  {
	name: "金元宝",
    url: "https://gold-rsc.github.io/",
    description: "这个人很懒，没有留下内容",
    avatar: "assets/images/friends/gold_rsc.jpg",
  },
  {
    name: "mareep",
    url: "https://www.mareep.cn/",
    description: "",
    avatar: "https://www.mareep.cn/wp-content/uploads/2023/08/QQ图片20230805211435.jpg",
  },
  {
    name: "Qinnivka",
    url: "https://qinnivka.tech/",
    description: "qinnivka's personal webblog！",
    avatar: "assets/images/friends/qinnivka.png",
}
];
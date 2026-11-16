/**
 * 站点信息集中配置。
 * 第一次使用时，先改这里的名字、头像、GitHub 和导航。
 */
export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'mail' | 'rss' | 'bilibili' | 'douban' | 'link';
}

export interface NavItem {
  label: string;
  href: string;
  match: string;
}

export const siteConfig = {
  /** 站点短名，用于页脚、首页称呼、RSS */
  name: '你的名字',
  /** 浏览器标题 */
  title: '个人主页模板',
  /** 默认 description */
  description: '一个用 Markdown 写作的个人站点模板。',
  /** 头像：可以换成 /images/avatar.jpg */
  avatar: '/avatar.svg',
  /** 页脚与关于页的社交链接 */
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-name', icon: 'github' },
    { label: 'RSS', href: '/rss.xml', icon: 'rss' },
  ] as SocialLink[],
  /** 顶栏导航 */
  nav: [
    { label: '首页', href: '/', match: '/' },
    { label: '博客', href: '/blog/', match: '/blog' },
    { label: '笔记', href: '/notes/', match: '/notes' },
    { label: '书影音', href: '/shelf/', match: '/shelf' },
    { label: '卡片', href: '/cards/', match: '/cards' },
    { label: '关于', href: '/about/', match: '/about' },
  ] as NavItem[],
  /** 各列表页的标题和说明；{count} 等占位符会在页面里替换 */
  copy: {
    blog: {
      eyebrow: 'Writing',
      title: '博客',
      lede: '共 {count} 篇。',
    },
    notes: {
      eyebrow: 'Notes',
      title: '笔记',
      lede: '共 {count} 本，{reading} 本在读。',
    },
    shelf: {
      eyebrow: 'Shelf',
      title: '书影音',
      lede: '每个分类里按首字母排序。目前共 {count} 条。',
    },
    cards: {
      eyebrow: 'Cards',
      title: '卡片',
      lede: '目前共 {count} 张。',
    },
    stats: {
      posts: '篇文章',
      notes: '篇笔记',
      recreation: '条书影音',
      cards: '张卡片',
      words: '字',
    },
  },
  /** 首页置顶笔记（对应 src/content/notes 下的目录名）；留空则不显示 */
  pinnedBooks: [] as string[],
  /** 页脚版权起始年份 */
  since: 2026,
} as const;

export type SiteConfig = typeof siteConfig;

import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

const profileCard = Component.ProfileCard({
  profile: {
    name: "Tanphoon",
    avatar: "/static/avatar.jpg",
    title: "Coder",
    bio: "一个喜欢分享知识的人",
    social: {
      GitHub: "https://github.com/xtf0214",
      Bilibili: "https://space.bilibili.com/387752793",
      Email: "mailto:xtf0214@foxmail.com",
    },
  },
})

const recentNotes = Component.RecentNotes({
  title: "📝 最近笔记",
  limit: 6,
  showTags: true,
  linkToMore: false,
})

const searchCard = Component.Flex({
  components: [
    {
      Component: Component.Search(),
      grow: true,
    },
    { Component: Component.Darkmode() },
    { Component: Component.ReaderMode() },
  ],
})

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      "鲁ICP备2024106937号-2": "https://beian.miit.gov.cn/",
    },
  }),
}

// special layout for the home page focused on RecentNotes
export const homePageLayout: PageLayout = {
  beforeBody: [Component.MobileOnly(profileCard), Component.MobileOnly(recentNotes)],
  left: [
    Component.DesktopOnly(profileCard),
    Component.MobileOnly(Component.Spacer()),
    searchCard,
    Component.Explorer(),
  ],
  right: [Component.DesktopOnly(recentNotes)],
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.Breadcrumbs(),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    searchCard,
    Component.Explorer(),
  ],
  right: [Component.TableOfContents(), Component.Backlinks(), Component.Graph()],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    searchCard,
    Component.Explorer(),
  ],
  right: [],
}

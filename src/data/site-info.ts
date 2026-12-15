/** 站点基础信息：标题、标语（首页封面副标题）与建站日期（用于计算站点运行天数） */
export type SiteInfo = {
  title: string;
  slogan: string;
  createdAt: string;
}

const siteInfo: SiteInfo = {
  title: "cmchen的博客",
  slogan: "去期待那些还未发生的美好",
  createdAt: "2026-02-12",
}

export default siteInfo

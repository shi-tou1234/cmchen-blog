/** 关于页「个人档案」卡片的数据：MBTI、专业、近况与在读，以及各自的外链 */
export type AboutProfile = {
  mbti: string
  mbtiLink: string
  major: string
  majorLink: string
  recentDoing: string
  recentReading: string
}

const aboutProfile: AboutProfile = {
  "mbti": "INTJ",
  "mbtiLink": "https://www.16personalities.com/ch/intj-%E4%BA%BA%E6%A0%BC",
  "major": "电子信息工程",
  "majorLink": "https://baike.baidu.com/item/%E7%94%B5%E5%AD%90%E4%BF%A1%E6%81%AF%E5%B7%A5%E7%A8%8B/87638",
  "recentDoing": "大二开学啦，努力学习硬件和ai中，博客更新可能延迟",
  "recentReading": "人间草木"
}

export default aboutProfile

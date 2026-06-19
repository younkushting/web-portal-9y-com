const contentSections = [
  {
    id: "section-1",
    title: "九游资讯",
    slug: "news",
    tags: ["九游", "游戏动态", "平台公告"],
    description: "九游平台最新资讯与活动消息"
  },
  {
    id: "section-2",
    title: "九游攻略",
    slug: "guides",
    tags: ["九游", "游戏攻略", "新手教程"],
    description: "九游游戏实用攻略与技巧分享"
  },
  {
    id: "section-3",
    title: "九游社区",
    slug: "community",
    tags: ["九游", "玩家交流", "论坛"],
    description: "九游玩家社区讨论与互动"
  }
];

const keywordTags = [
  "九游",
  "游戏",
  "攻略",
  "新手",
  "活动",
  "礼包",
  "下载",
  "更新",
  "评测",
  "赛事"
];

const siteUrl = "https://web-portal-9y.com";

function filterContentByKeyword(sections, keyword) {
  const lowerKeyword = keyword.toLowerCase();
  return sections.filter(function(section) {
    const titleMatch = section.title.toLowerCase().includes(lowerKeyword);
    const descMatch = section.description.toLowerCase().includes(lowerKeyword);
    const tagMatch = section.tags.some(function(tag) {
      return tag.toLowerCase().includes(lowerKeyword);
    });
    return titleMatch || descMatch || tagMatch;
  });
}

function filterContentByTag(sections, tag) {
  const lowerTag = tag.toLowerCase();
  return sections.filter(function(section) {
    return section.tags.some(function(t) {
      return t.toLowerCase() === lowerTag;
    });
  });
}

function getSectionById(sections, id) {
  for (let i = 0; i < sections.length; i++) {
    if (sections[i].id === id) {
      return sections[i];
    }
  }
  return null;
}

function getAllTags(sections) {
  const tagSet = {};
  for (let i = 0; i < sections.length; i++) {
    const tags = sections[i].tags;
    for (let j = 0; j < tags.length; j++) {
      tagSet[tags[j]] = true;
    }
  }
  return Object.keys(tagSet);
}

function generateSectionLink(section) {
  return siteUrl + "/" + section.slug;
}

function searchContent(query) {
  const trimmed = query.trim();
  if (trimmed === "") {
    return contentSections;
  }
  const results = filterContentByKeyword(contentSections, trimmed);
  if (results.length > 0) {
    return results;
  }
  const tagResults = filterContentByTag(contentSections, trimmed);
  return tagResults;
}

function getSectionsByFirstLetter(letter) {
  const lowerLetter = letter.toLowerCase();
  return contentSections.filter(function(section) {
    return section.title.charAt(0).toLowerCase() === lowerLetter;
  });
}

const contentMap = {
  sections: contentSections,
  tags: keywordTags,
  siteUrl: siteUrl,
  search: searchContent,
  getById: getSectionById,
  allTags: getAllTags,
  generateLink: generateSectionLink,
  getByFirstLetter: getSectionsByFirstLetter
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = contentMap;
}
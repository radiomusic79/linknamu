// 보여주기용 더미 데이터입니다. 실제 내용은 차후 교체 예정.

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "최개발",
  bio: "늙깍이 개발자 | AI 따라가기 어렵네",
  imageUrl: "https://placehold.co/150x150/bae6fd/0c4a6e",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];

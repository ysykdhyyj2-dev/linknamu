// 프로필과 링크는 이 파일에서 수정합니다.
import type { IconName } from "@/components/Icon";

export type LinkItem = { id: string; title: string; url: string; icon: IconName };

export const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  photo: "https://placehold.co/150x150/orange/white", // public 폴더의 사진은 "/profile.jpg"처럼 적습니다.
};

// 아래 링크 주소는 보여주기용 더미입니다.

// id는 클릭 수를 구분하는 값이므로, 바꾸면 그 링크의 집계가 0부터 다시 시작합니다.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com", icon: "github" },
  { id: "linkedin", title: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
  { id: "blog", title: "Blog", url: "https://example.com/blog", icon: "blog" },
];

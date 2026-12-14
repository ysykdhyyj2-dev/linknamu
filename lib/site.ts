// 프로필과 링크는 이 파일에서 수정합니다.
export type LinkItem = { id: string; title: string; url: string; icon?: string };

// 아래 값은 모두 보여주기용 더미입니다. 실제 내용으로 바꿔 주세요.
export const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  photo: "/profile.svg", // public 폴더에 사진을 넣고 "/profile.jpg"처럼 바꾸면 됩니다.
};

// id는 클릭 수를 구분하는 값이므로, 바꾸면 그 링크의 집계가 0부터 다시 시작합니다.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com", icon: "💻" },
  { id: "linkedin", title: "LinkedIn", url: "https://linkedin.com", icon: "💼" },
  { id: "blog", title: "Blog", url: "https://example.com/blog", icon: "✍️" },
];

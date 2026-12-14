import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/lib/site";

export default function Home() {
  return (
    <main className="page">
      <ThemeToggle />

      <header className="profile">
        {profile.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="avatar" src={profile.photo} alt={`${profile.name} 프로필 사진`} />
        ) : (
          <div className="avatar avatar-fallback" aria-hidden="true">
            {profile.name.charAt(0)}
          </div>
        )}
        <h1 className="name">{profile.name}</h1>
        <p className="bio">{profile.bio}</p>
      </header>

      <LinkList links={links} />
    </main>
  );
}

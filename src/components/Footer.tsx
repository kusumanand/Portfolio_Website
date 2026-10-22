import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot reveal">
        <div>
          <b>{profile.name}</b>
          <span>Software Developer • Full Stack • Java</span>
        </div>
        <nav aria-label="Footer">
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </nav>
        <p className="copy">© 2026 {profile.name}</p>
      </div>
    </footer>
  );
}

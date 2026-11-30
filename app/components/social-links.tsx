import { platforms, type SocialLinks as Links } from "../collections";

export function SocialLinks({ links }: { links: Links }) {
  return (
    <ul className="social-list">
      {platforms.map((platform) => {
        const url = links[platform];
        return (
          <li key={platform}>
            {url ? <a href={url}>{platform}</a> : <span>{platform} · Link pending</span>}
          </li>
        );
      })}
    </ul>
  );
}

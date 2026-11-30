import Link from "next/link";
import { collectionPath, featuredCollection, ministryProfiles, youVersion } from "./collections";
import { SocialLinks } from "./components/social-links";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-inner">
          <div>
            <h1>YAHWEH IS<br />SPEAKING.</h1>
            <p className="hero-question">Are you listening?</p>
            <p className="hero-intro">Take time each week to read God’s Word, reflect on it, and carry it into daily life.</p>
            <Link className="button" href={collectionPath(featuredCollection.slug)}>Read this week’s collection</Link>
          </div>
          <div className="hero-passage">
            <blockquote>“Your word is a lamp for my feet, a light on my path.”</blockquote>
            <a href={youVersion("PSA.119.105")}>Psalm 119:105 (NIV)</a>
          </div>
        </div>
      </section>
      <section className="shell section feature" aria-labelledby="featured">
        <div>
          <p className="eyebrow">Featured Scripture collection</p>
          <h2 id="featured">{featuredCollection.title}</h2>
          <p className="summary">{featuredCollection.summary}</p>
          <Link className="text-link" href={collectionPath(featuredCollection.slug)}>Explore {featuredCollection.title}</Link>
        </div>
        <ul className="reference-list">
          {featuredCollection.passages.map((passage) => (
            <li key={passage.id}><a href={youVersion(passage.id)}>{passage.reference} <span>NIV</span></a></li>
          ))}
        </ul>
      </section>
      <section className="social-band" aria-labelledby="connect">
        <div className="shell section">
          <h2 id="connect">Connect with YIS</h2>
          <SocialLinks links={ministryProfiles} />
        </div>
      </section>
    </>
  );
}

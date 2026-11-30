import type { Metadata } from "next";
import Link from "next/link";
import { collectionPath, collections } from "../collections";

export const metadata: Metadata = { title: "The Word" };

export default function Archive() {
  return (
    <div className="shell section archive">
      <h1>The Word</h1>
      <p className="summary">Explore the weekly Scripture collections.</p>
      <ul className="archive-list grid gap-5 md:grid-cols-2">
        {collections.map((collection) => (
          <li key={collection.slug} className="panel">
            <h2><Link href={collectionPath(collection.slug)}>{collection.title}</Link></h2>
            <p>{collection.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

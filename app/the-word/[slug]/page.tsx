import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { collections, youVersion } from "../../collections";
import { SocialLinks } from "../../components/social-links";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

async function getCollection(params: Props["params"]) {
  const { slug } = await params;
  const collection = collections.find((entry) => entry.slug === slug);
  if (!collection) notFound();
  return collection;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = await getCollection(params);
  return { title: collection.title, description: collection.summary };
}

export default async function CollectionPage({ params }: Props) {
  const collection = await getCollection(params);
  return (
    <article>
      <header className="collection-header">
        <div className="shell section">
          <Link href="/the-word/">All Scripture collections</Link>
          <h1>{collection.title}</h1>
          <p className="summary">{collection.summary}</p>
        </div>
      </header>
      <div className="shell section collection-body">
        <section aria-labelledby="scripture">
          <h2 id="scripture">Scripture</h2>
          <ul className="passage-list">
            {collection.passages.map((passage) => (
              <li key={passage.id}>
                <h3><a href={youVersion(passage.id)}>{passage.reference} (NIV)</a></h3>
                <p>{passage.reflection}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="reflection">
          <h2 id="reflection">Ministry reflection</h2>
          <p>{collection.message}</p>
          <p className="focus">{collection.focus}</p>
        </section>
        <section aria-labelledby="posts">
          <h2 id="posts">Related posts</h2>
          <SocialLinks links={collection.social} />
        </section>
        <section aria-labelledby="merchandise">
          <h2 id="merchandise">Related merchandise</h2>
          {collection.products.length ? (
            <ul className="social-list">
              {collection.products.map((product) => <li key={product.url}><a href={product.url}>{product.name}</a></li>)}
            </ul>
          ) : <p className="pending">Product links pending.</p>}
        </section>
      </div>
    </article>
  );
}

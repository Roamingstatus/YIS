export const platforms = ["Instagram", "TikTok", "Facebook"] as const;
export type SocialLinks = Partial<Record<(typeof platforms)[number], string>>;
export const ministryProfiles: SocialLinks = {};

type Passage = { reference: string; id: string; reflection: string };
type Collection = {
  slug: string;
  title: string;
  summary: string;
  focus: string;
  message: string;
  passages: Passage[];
  social: SocialLinks;
  products: { name: string; url: string }[];
};

export const collections: Collection[] = [
  {
    slug: "the-living-word",
    title: "The Living Word",
    summary: "God’s Word searches the heart, lights the next step, and carries out His purpose.",
    focus: "What is one step you can take in response to what you read today?",
    message: "Read slowly enough to notice what Scripture brings to the surface. Hebrews invites us to let God’s Word examine our hearts. The psalmist gives us a picture of what comes next: enough light to take a step. Isaiah reminds us that we can trust God to accomplish what He sends His Word to do.",
    passages: [
      { reference: "Hebrews 4:12", id: "HEB.4.12", reflection: "God’s Word is alive and active. It exposes the thoughts and intentions of the heart." },
      { reference: "Psalm 119:105", id: "PSA.119.105", reflection: "The psalmist pictures God’s Word as a lamp that gives light for the path ahead." },
      { reference: "Isaiah 55:11", id: "ISA.55.11", reflection: "God’s Word accomplishes the purpose for which He sends it." },
    ],
    social: {},
    products: [],
  },
  {
    slug: "the-power-of-gods-word",
    title: "The Power of God’s Word",
    summary: "The Word that called the heavens into being still teaches and shapes how we live.",
    focus: "His joy, your strength.",
    message: "God’s Word stands firm from generation to generation. Paul reminds Timothy that Scripture equips us to live faithfully through teaching, correction, and training. In Nehemiah, the people hear the Law and are called to rejoice and share with those who have nothing prepared. This week, ask how what you read can shape what you do for someone else.",
    passages: [
      { reference: "Psalm 119:89", id: "PSA.119.89", reflection: "God’s Word stands firm in the heavens forever." },
      { reference: "Psalm 33:6", id: "PSA.33.6", reflection: "The psalm points to the heavens as evidence of the power of God’s Word." },
      { reference: "2 Timothy 3:16", id: "2TI.3.16", reflection: "Scripture is God-breathed and trains us in righteousness." },
      { reference: "Nehemiah 8:10", id: "NEH.8.10", reflection: "The people are called to celebrate, share what they have, and find strength in the joy of the Lord." },
    ],
    social: {},
    products: [],
  },
];

export const featuredCollection = collections[0];
export const collectionPath = (slug: string) => `/the-word/${slug}/`;
export const youVersion = (id: string) => `https://www.bible.com/bible/111/${id}.NIV`;

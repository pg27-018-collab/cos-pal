export interface ProductReviewItem {
  id: string;
  authorName: string;
  rating: number;
  title: string;
  location: string;
  comment: string;
}

const REVIEWERS = [
  { name: 'Rhea Kapoor', city: 'Mumbai' },
  { name: 'Vikramaditya Rao', city: 'Bengaluru' },
  { name: 'Ananya Verma', city: 'New Delhi' },
  { name: 'Kabir Mehta', city: 'Pune' },
  { name: 'Meera Nair', city: 'Hyderabad' },
  { name: 'Devansh Joshi', city: 'Ahmedabad' },
  { name: 'Tara Singhania', city: 'Jaipur' },
  { name: 'Arjun Malhotra', city: 'Chandigarh' },
  { name: 'Sanya Mirza-Khan', city: 'Kolkata' },
];

const TITLES = [
  'Breathtaking craftsmanship & fit',
  'True to size & runway quality',
  'Worth every rupee',
  'Architectural perfection',
  'Showstopper piece',
  'Effortless luxury & comfort',
  'Exceeded all expectations',
  'Impeccable detailing',
];

const COMMENTS = [
  (name: string, mat: string) =>
    `The ${name} looks even more extraordinary in person. The ${mat} drapes effortlessly and feels weightless.`,
  (name: string, mat: string) =>
    `Ordered the ${name} for an evening event—the ${mat} finish and tailored structure fit like a glove.`,
  (name: string, _mat: string) =>
    `Fast delivery, minimal luxury packaging, and impeccable stitching on the ${name}. Already eyeing another piece.`,
  (name: string, mat: string) =>
    `Received endless compliments wearing the ${name}. The ${mat} quality is genuinely top-tier.`,
  (name: string, _mat: string) =>
    `Very comfortable for all-day wear and true to size. ${name} has become my instant favorite.`,
  (name: string, mat: string) =>
    `Love how ${mat} feels on the skin. ${name} is worth every rupee for the intricate detailing.`,
];

export function getUniqueProductReviews(
  productKey: string,
  productName: string,
  material: string
): ProductReviewItem[] {
  let hash = 0;
  for (let i = 0; i < productKey.length; i++) {
    hash = (hash * 31 + productKey.charCodeAt(i)) >>> 0;
  }

  return [0, 1, 2].map((offset) => {
    const rIdx = (hash + offset * 3) % REVIEWERS.length;
    const tIdx = (hash + offset * 5) % TITLES.length;
    const cIdx = (hash + offset * 2) % COMMENTS.length;
    const reviewer = REVIEWERS[rIdx];
    const rating = (hash + offset) % 4 === 0 ? 4 : 5;

    return {
      id: `rev-${productKey}-${offset}`,
      authorName: reviewer.name,
      rating,
      title: TITLES[tIdx],
      location: `Verified Purchase • ${reviewer.city}`,
      comment: COMMENTS[cIdx](productName, material),
    };
  });
}

/**
 * Case Study Page
 * Route: /work/[slug]
 */

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;

  return (
    <main>
      <h1>Case Study: {slug}</h1>
      <p>Case study content coming soon...</p>
    </main>
  );
}


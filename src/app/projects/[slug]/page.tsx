type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  return (
    <>
      <h1 className="text-3xl font-bold">Project: {slug}</h1>
      <p className="mt-4">Placeholder paragraph. Lorem ipsum dolor sit amet.</p>
    </>
  );
}

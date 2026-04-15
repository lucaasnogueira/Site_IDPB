export default function PostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-4xl font-bold">Post: {params.slug}</h1>
      <p className="mt-4">Conteúdo do post em desenvolvimento...</p>
    </div>
  );
}

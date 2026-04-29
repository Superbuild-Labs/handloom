export default function SimplePage({ title, body }: { title: string; body: string }) {
  return (
    <div className="container-loom py-20 max-w-3xl">
      <h1 className="font-serif text-5xl text-primary">{title}</h1>
      <div className="reed-divider mt-6" />
      <p className="text-iron/85 leading-relaxed mt-8 text-lg">{body}</p>
    </div>
  );
}

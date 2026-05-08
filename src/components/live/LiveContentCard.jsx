export default function LiveContentCard({
  content,
}) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
      <img
        src={content.image}
        alt={content.title}
        className="h-125 w-full object-cover"
      />

      <div className="p-6">
        <h1 className="text-3xl font-bold">
          {content.title}
        </h1>

        <p className="mt-2 text-gray-500">
          Subject: {content.subject}
        </p>

        <p className="mt-4 leading-7 text-gray-700">
          {content.description}
        </p>
      </div>
    </div>
  );
}
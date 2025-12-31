export default function ArticleCard({ article }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6 flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-start gap-4">
        <h2 className="text-lg font-semibold text-gray-800">
          {article.title}
        </h2>

        <span
          className={`text-xs px-3 py-1 rounded-full font-medium
            ${
              article.source === "ai-generated"
                ? "bg-purple-100 text-purple-700"
                : "bg-blue-100 text-blue-700"
            }
          `}
        >
          {article.source === "ai-generated" ? "AI Updated" : "Original"}
        </span>
      </div>

      {/* Content */}
      <p className="text-gray-600 mt-4 leading-relaxed">
        {article.content || article.excerpt}
      </p>

      {/* References */}
      {article.references && article.references.length > 0 && (
        <div className="mt-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-1">
            References
          </h4>
          <ul className="list-disc list-inside text-sm text-blue-600">
            {article.references.map((link, i) => (
              <li key={i}>
                <a
                  href={link}
                  target="_blank"
                  className="hover:underline"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto pt-4 flex justify-between text-xs text-gray-500">
        <span>{article.author || "Unknown Author"}</span>
        <span>
          {new Date(article.createdAt).toDateString()}
        </span>
      </div>
    </div>
  );
}

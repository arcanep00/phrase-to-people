import { Post } from "@/types";

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-4 py-3 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-gray-800">{post.author}</span>
          <span className="text-xs text-gray-400">{post.date}</span>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">{post.snippet}</p>
      </div>
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-blue-600 hover:underline whitespace-nowrap shrink-0 mt-0.5"
      >
        View post →
      </a>
    </div>
  );
}

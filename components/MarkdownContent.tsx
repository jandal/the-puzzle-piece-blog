import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownContentProps {
  content: string;
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="prose prose-lg max-w-none text-text-light dark:text-text-dark prose-headings:font-bold prose-headings:text-text-light dark:prose-headings:text-text-dark prose-p:text-text-light dark:prose-p:text-text-dark prose-strong:text-text-light dark:prose-strong:text-text-dark prose-a:text-primary hover:prose-a:text-primary/80 prose-ul:text-text-light dark:prose-ul:text-text-dark prose-ol:text-text-light dark:prose-ol:text-text-dark prose-li:text-text-light dark:prose-li:text-text-dark">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h2 className="mt-8 mb-4 text-2xl font-bold text-text-light dark:text-text-dark">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-6 mb-3 text-xl font-bold text-text-light dark:text-text-dark">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mb-4 text-text-light dark:text-text-dark leading-relaxed">
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="mb-4 ml-6 list-disc text-text-light dark:text-text-dark">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-4 ml-6 list-decimal text-text-light dark:text-text-dark">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="mb-2 text-text-light dark:text-text-dark">{children}</li>
          ),
          strong: ({ children }) => (
            <strong className="font-bold text-text-light dark:text-text-dark">
              {children}
            </strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-primary pl-4 italic my-4 text-muted-light dark:text-muted-dark">
              {children}
            </blockquote>
          ),
          code: ({ children }) => (
            <code className="bg-primary/10 px-1 py-0.5 rounded text-sm">
              {children}
            </code>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

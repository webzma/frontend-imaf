import Link from "next/link";
import type { InlineToken, LegalBlock } from "@/lib/legal";

function renderTokens(tokens: InlineToken[]) {
  return tokens.map((token, idx) => {
    switch (token.type) {
      case "strong":
        return (
          <strong key={idx} className="font-semibold text-on-surface">
            {token.text}
          </strong>
        );
      case "em":
        return (
          <em key={idx} className="italic">
            {token.text}
          </em>
        );
      case "link": {
        const cls =
          "font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary-hover rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none";
        if (token.href.startsWith("/")) {
          return (
            <Link key={idx} href={token.href} className={cls}>
              {token.text}
            </Link>
          );
        }
        return (
          <a
            key={idx}
            href={token.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cls}
          >
            {token.text}
          </a>
        );
      }
      default:
        return <span key={idx}>{token.text}</span>;
    }
  });
}

export function LegalArticle({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <div>
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return (
            <h2
              key={`${block.id}-${index}`}
              id={block.id}
              className="mt-10 mb-4 border-t border-outline-variant/60 pt-7 text-2xl leading-tight font-bold tight-tracking text-on-surface first:mt-0 first:border-t-0 first:pt-0"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "list") {
          const Tag = block.ordered ? "ol" : "ul";
          const listStyle = block.ordered
            ? "list-decimal marker:font-semibold marker:text-primary"
            : "list-disc marker:text-primary";

          return (
            <Tag
              key={index}
              className={`mb-5 space-y-2.5 pl-6 leading-relaxed text-muted-foreground last:mb-0 ${listStyle}`}
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="pl-1">
                  {renderTokens(item)}
                </li>
              ))}
            </Tag>
          );
        }

        return (
          <p
            key={index}
            className="mb-4 leading-relaxed text-muted-foreground last:mb-0"
          >
            {renderTokens(block.inlines)}
          </p>
        );
      })}
    </div>
  );
}

// Draws the inline part of rich text: plain, bold and italic text, links and
// line breaks (see lib/richtext/readLexical.js).
export default function InlineText({ nodes, linkClassName }) {
  return nodes.map((node, i) => {
    if (node.type === "break") return <br key={i} />;
    if (node.type === "link") {
      return (
        <a
          key={i}
          href={node.href}
          target={node.external ? "_blank" : undefined}
          rel={node.external ? "noopener noreferrer" : undefined}
          className={linkClassName}
        >
          {node.children ? <InlineText nodes={node.children} /> : node.text}
        </a>
      );
    }
    let text = node.text;
    if (node.italic) text = <em>{text}</em>;
    if (node.bold) text = <strong className="font-semibold text-white">{text}</strong>;
    return <span key={i}>{text}</span>;
  });
}

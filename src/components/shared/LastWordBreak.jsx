// Puts the last word of a heading on its own line on phones.
export default function LastWordBreak({ text }) {
  const words = text.split(" ");
  const last = words.pop();
  if (words.length === 0) return last;
  return (
    <>
      {words.join(" ")}
      <br className="md:hidden" /> {last}
    </>
  );
}

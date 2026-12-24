// Only staff who pressed "Preview" in the admin see this.
export default function PreviewBar() {
  return (
    <p className="fixed bottom-4 left-4 z-50 rounded-md border border-brand bg-black px-4 py-3 text-sm text-white">
      Preview: unpublished changes are visible to you only.{" "}
      {/* A plain link, so it is never prefetched and switched off early. */}
      <a href="/preview/exit" className="underline underline-offset-4 hover:text-brand">
        Exit preview
      </a>
    </p>
  );
}

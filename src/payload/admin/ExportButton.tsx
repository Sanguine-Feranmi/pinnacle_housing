"use client";

import { useConfig, useListQuery } from "@payloadcms/ui";

export function ExportButton({ collectionSlug }: { collectionSlug: string }) {
  const { config } = useConfig();
  const { data } = useListQuery();
  const total = data?.totalDocs ?? 0;
  if (!total) return null;

  function download() {
    // The list keeps its search and filters in the address bar.
    window.location.assign(`${config.routes.api}/${collectionSlug}/export${window.location.search}`);
  }

  return (
    <div className="pin-export">
      <button type="button" className="pin-button" onClick={download}>
        Download {total === 1 ? "this row" : `these ${total} rows`} as a spreadsheet
      </button>
    </div>
  );
}

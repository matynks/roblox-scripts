/** Escape text for safe use with set:html. */
export function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/**
 * Turn `*phrase*` into a quiet serif-italic emphasis. Content comes from our
 * own dictionaries and is escaped first, so the output is safe for set:html.
 */
export function em(text: string): string {
  return escapeHtml(text).replace(/\*(.+?)\*/g, '<em class="em">$1</em>');
}

/** Plain text without emphasis markers (for meta tags, aria labels). */
export function plain(text: string): string {
  return text.replace(/\*/g, '');
}

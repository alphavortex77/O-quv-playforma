export type PaginationItem = number | "ellipsis-left" | "ellipsis-right";

/**
 * Computes a compact, predictable page list with ellipsis markers for large page counts.
 */
export function buildPaginationItems(
  currentPage: number,
  totalPages: number,
  siblingCount = 1
): PaginationItem[] {
  const safeTotal = Math.max(1, Math.floor(totalPages));
  const safeCurrent = Math.min(safeTotal, Math.max(1, Math.floor(currentPage)));

  if (safeTotal <= 5 + siblingCount * 2) {
    return Array.from({ length: safeTotal }, (_, i) => i + 1);
  }

  const leftSibling = Math.max(2, safeCurrent - siblingCount);
  const rightSibling = Math.min(safeTotal - 1, safeCurrent + siblingCount);

  const showLeftEllipsis = leftSibling > 2;
  const showRightEllipsis = rightSibling < safeTotal - 1;

  const items: PaginationItem[] = [1];

  if (showLeftEllipsis) {
    items.push("ellipsis-left");
  } else {
    for (let p = 2; p < leftSibling; p++) {
      items.push(p);
    }
  }

  for (let p = leftSibling; p <= rightSibling; p++) {
    items.push(p);
  }

  if (showRightEllipsis) {
    items.push("ellipsis-right");
  } else {
    for (let p = rightSibling + 1; p < safeTotal; p++) {
      items.push(p);
    }
  }

  items.push(safeTotal);
  return items;
}

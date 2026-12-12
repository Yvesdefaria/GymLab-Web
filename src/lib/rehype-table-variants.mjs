// Classifies every Markdown table by the shape of its content and tags it, so one
// CSS pattern stops doing four incompatible jobs.
//
// Shapes:
//   numbers   mostly short numeric cells ("4 x 6-8", "80 kg", "20 %").
//   explainer one label column plus prose that wraps for a line or two.
//   matrix    four or more short columns (week by week, per phase).
//   prose     cells holding sentences; on a phone the table becomes stacked rows,
//             which is why every body cell also carries `data-label`.
//
// The classifier reads rendered text, so it stays correct when an article is
// edited. It adds attributes only: the DOM shape is unchanged and no gate sees a
// different structure.

const cellText = (node) => {
  let text = '';
  const walk = (child) => {
    if (!child) return;
    if (child.type === 'text') text += child.value;
    if (Array.isArray(child.children)) child.children.forEach(walk);
  };
  walk(node);
  return text.replace(/\s+/g, ' ').trim();
};

const isCell = (node) => node?.type === 'element' && /^t[hd]$/.test(node.tagName);
const cellsOf = (row) => (row.children ?? []).filter(isCell);

const rowsOf = (table) => {
  const rows = [];
  for (const section of table.children ?? []) {
    if (section.type !== 'element') continue;
    for (const row of section.children ?? []) {
      if (row.type === 'element' && row.tagName === 'tr') rows.push(row);
    }
  }
  return rows;
};

const numeric = /^[\d.,%x×/\s-]+$/;

export default function rehypeTableVariants() {
  return (tree) => {
    const visit = (node) => {
      if (node.type === 'element' && node.tagName === 'table') {
        const rows = rowsOf(node);
        const header = rows.length > 1 ? cellsOf(rows[0]).map(cellText) : [];
        const bodyCells = rows.slice(1).flatMap(cellsOf);
        const texts = bodyCells.map(cellText).filter(Boolean);
        const columns = Math.max(0, ...rows.map((row) => cellsOf(row).length));
        const average = texts.length ? texts.join(' ').length / texts.length : 0;
        const numericShare = texts.length
          ? texts.filter((text) => text.length <= 12 && numeric.test(text)).length / texts.length
          : 0;

        let variant = 'explainer';
        if (columns >= 4 && average <= 30) variant = 'matrix';
        else if (numericShare >= 0.4) variant = 'numbers';
        else if (average > 70) variant = 'prose';

        // Stacked rows on a phone need the column name next to each value.
        rows.slice(1).forEach((row) => {
          cellsOf(row).forEach((cell, index) => {
            cell.properties = { ...(cell.properties ?? {}) };
            if (header[index]) cell.properties['data-label'] = header[index];
          });
        });

        node.properties = { ...(node.properties ?? {}), 'data-table': variant };
      }
      if (Array.isArray(node.children)) node.children.forEach(visit);
    };
    visit(tree);
  };
}

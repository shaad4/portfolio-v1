const ease = 'cubic-bezier(.22, 1, .36, 1)';

// Measure the actual wrapped words. The temporary, non-interactive layer keeps
// the document's headings, selection, links and tab stops intact throughout.
function* visibleWords(block: HTMLElement) {
  const nodes = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  while (nodes.nextNode()) {
    const node = nodes.currentNode;
    const parent = node.parentElement!;
    if (parent.closest('svg, .sr-only, [aria-hidden=true], [role=status], [href="#github-graph"]')) continue;
    const style = getComputedStyle(parent);
    if (style.opacity === '0' || style.visibility === 'hidden') continue;
    for (const word of node.textContent!.matchAll(/\S+/g)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      const box = range.getBoundingClientRect();
      if (box.width && box.top < innerHeight && box.bottom > 0) yield { text: word[0], box, style };
    }
  }
}

export function revealHome(layer: HTMLElement) {
  const blocks = document.querySelectorAll<HTMLElement>('#top header [data-blueprint], #projects [role=tablist]');
  const cards = document.querySelectorAll<HTMLElement>('#panel [data-blueprint=card], #github-graph, #top footer');
  const dark = document.documentElement.classList.contains('dark');
  const page = getComputedStyle(document.body);
  const pink = dark ? '#f08fc0' : '#d0458f';
  const blue = dark ? '#6fb1ff' : '#1d5fd1';
  const words = Array.from(blocks).flatMap(block => [...visibleWords(block)]);
  const animations: Animation[] = [];

  let baseline = -Infinity;
  let line = 0;
  let settled = 0;
  const fragment = document.createDocumentFragment();
  for (const { text, box, style } of words) {
    if (Math.abs(box.bottom - baseline) > box.height / 2) line++;
    baseline = box.bottom;
    const delay = 42 * line + 220 * box.left / innerWidth;
    settled = Math.max(settled, delay + 620);
    // The mobile contact button has inverse text. The ink layer underneath
    // it is still the page color until the button itself fades in.
    const color = style.color === page.backgroundColor ? page.color : style.color;
    const span = document.createElement('span');
    span.textContent = text;
    Object.assign(span.style, {
      position: 'absolute', left: box.left + 'px', top: box.top + 'px', whiteSpace: 'pre',
      fontFamily: style.fontFamily, fontSize: style.fontSize, fontWeight: style.fontWeight,
      letterSpacing: style.letterSpacing, lineHeight: box.height + 'px', color,
    });
    fragment.append(span);
    const timing = { delay, duration: 620, fill: 'backwards' } as const;
    animations.push(
      span.animate([
        { opacity: 0, transform: 'translateY(3px)', filter: 'blur(7px)' },
        { opacity: 1, transform: 'none', filter: 'blur(0)' },
      ], { ...timing, easing: ease }),
      span.animate([
        { color: pink }, { color: pink, offset: .14 },
        { color: blue, offset: .4 }, { color },
      ], timing),
    );
  }

  for (const card of cards) {
    const { top, left, width } = card.getBoundingClientRect();
    if (!width || top >= innerHeight) continue;
    const position = .7 * top / innerHeight + .3 * left / innerWidth;
    animations.push(card.animate([
      { opacity: 0, filter: 'blur(14px)', transform: 'translateY(6px)' },
      { opacity: 1, filter: 'blur(0)', transform: 'none' },
    ], { duration: 900, delay: 42 * line + 220 + 420 * position, easing: ease, fill: 'backwards' }));
  }

  layer.append(fragment);
  const handoff = { delay: settled, duration: 160, fill: 'backwards' } as const;
  for (const block of blocks) animations.push(block.animate({ opacity: [0, 1] }, handoff));
  animations.push(layer.animate({ opacity: [1, 0] }, { ...handoff, fill: 'forwards' }));
  for (const item of document.querySelectorAll('#top > [role=region], #top header > :first-child')) {
    animations.push(item.animate({ opacity: [0, 1] }, { duration: 480, easing: ease }));
  }
  return animations;
}

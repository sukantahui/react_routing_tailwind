/**
 * Allocate a realistic, 16-byte-aligned non-contiguous hexadecimal heap address
 * (e.g. "0x4B20", "0x8F90") that does not collide with any existing address in usedSet.
 */
export function allocRandomHeapAddress(usedSet = new Set(), base = 0x1000) {
  for (let attempt = 0; attempt < 128; attempt++) {
    const offset = (Math.floor(Math.random() * 0x8ef) + 1) * 0x10;
    const candidate = `0x${(base + offset).toString(16).toUpperCase()}`;
    if (!usedSet.has(candidate)) {
      usedSet.add(candidate);
      return candidate;
    }
  }
  let n = base + 0x9000;
  while (usedSet.has(`0x${n.toString(16).toUpperCase()}`)) n += 0x10;
  const fallback = `0x${n.toString(16).toUpperCase()}`;
  usedSet.add(fallback);
  return fallback;
}

/**
 * Attach unique random heap addresses to a list of node objects.
 */
export function attachRandomAddresses(items, base = 0x1000) {
  const used = new Set();
  return items.map((item) => ({
    ...item,
    addr: allocRandomHeapAddress(used, base),
  }));
}

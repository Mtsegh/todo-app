type Child = Node | string | null | undefined;

/** A tiny DOM helper that keeps user-entered text out of HTML string templates. */
export function element<K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  options: { className?: string; id?: string; text?: string; attributes?: Record<string, string> } = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tagName);
  if (options.className) node.className = options.className;
  if (options.id) node.id = options.id;
  if (options.text !== undefined) node.textContent = options.text;
  const attributes = options.attributes ?? {};
  for (const name in attributes) {
    if (Object.prototype.hasOwnProperty.call(attributes, name)) node.setAttribute(name, attributes[name] ?? "");
  }
  children.forEach((child) => {
    if (typeof child === "string") node.append(document.createTextNode(child));
    else if (child) node.append(child);
  });
  return node;
}

export function button(label: string, className = "nav-btn"): HTMLButtonElement {
  return element("button", { className, text: label, attributes: { type: "button" } });
}

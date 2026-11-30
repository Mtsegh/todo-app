/** A tiny DOM helper that keeps user-entered text out of HTML string templates. */
export function element(tagName, options = {}, ...children) {
    var _a, _b;
    const node = document.createElement(tagName);
    if (options.className)
        node.className = options.className;
    if (options.id)
        node.id = options.id;
    if (options.text !== undefined)
        node.textContent = options.text;
    const attributes = (_a = options.attributes) !== null && _a !== void 0 ? _a : {};
    for (const name in attributes) {
        if (Object.prototype.hasOwnProperty.call(attributes, name))
            node.setAttribute(name, (_b = attributes[name]) !== null && _b !== void 0 ? _b : "");
    }
    children.forEach((child) => {
        if (typeof child === "string")
            node.append(document.createTextNode(child));
        else if (child)
            node.append(child);
    });
    return node;
}
export function button(label, className = "nav-btn") {
    return element("button", { className, text: label, attributes: { type: "button" } });
}

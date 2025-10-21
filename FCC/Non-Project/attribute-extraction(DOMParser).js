const extractAttributes = (element) => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(element, "text/html");
  const el = doc.body.firstElementChild;

  if (!el || !el.attributes.length) return [];

  return Array.from(el.attributes).map((attr) => `${attr.name}, ${attr.value}`);
};

console.log(extractAttributes('<meta charset="UTF-8" />'));
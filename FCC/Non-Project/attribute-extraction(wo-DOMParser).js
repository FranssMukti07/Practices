const extractAttributes = (element) => {
  const regex = /([\w-]+)\s*=\s*"([^"]*)"/g;
  const attributes = [];
  let match;

  while ((match = regex.exec(element)) !== null) {
    attributes.push(`${match[1]}, ${match[2]}`);
  }

  return attributes;
};

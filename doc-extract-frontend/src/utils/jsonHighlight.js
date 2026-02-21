const escapeHtml = (value) => {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
};

export const jsonToHighlightedHTML = (input) => {
  const jsonString = typeof input === 'string' ? input : JSON.stringify(input, null, 2);
  const escaped = escapeHtml(jsonString);
  const regex = /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"\s*:?)|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+\-]?\d+)?/g;

  return escaped.replace(regex, (match) => {
    if (match.startsWith('"')) {
      if (match.endsWith(':')) {
        return `<span class="json-key">${match}</span>`;
      }
      return `<span class="json-string">${match}</span>`;
    }
    if (match === 'true' || match === 'false') {
      return `<span class="json-boolean">${match}</span>`;
    }
    if (match === 'null') {
      return `<span class="json-null">${match}</span>`;
    }
    return `<span class="json-number">${match}</span>`;
  });
};

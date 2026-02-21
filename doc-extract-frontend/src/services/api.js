const API_BASE = 'https://03-doc-api.vercel.app';

const parseResponse = async (response) => {
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }
  const text = await response.text();
  return { message: text };
};

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE}${path}`, options);
  const payload = await parseResponse(response);
  if (!response.ok) {
    const message = payload?.message || 'Request failed';
    const detail = payload?.detail || payload;
    throw { status: response.status, message, detail };
  }
  return payload;
};

export const checkHealth = async () => {
  return request('/health', { method: 'GET' });
};

export const getSchemas = async () => {
  return request('/schemas', { method: 'GET' });
};

export const extractFile = async (file, documentType) => {
  const formData = new FormData();
  formData.append('file', file);
  if (documentType) {
    formData.append('document_type', documentType);
  }
  return request('/extract', {
    method: 'POST',
    body: formData
  });
};

export const extractText = async (text, documentType) => {
  return request('/extract/text', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      text,
      document_type: documentType || undefined
    })
  });
};

export const extractBatch = async (documents) => {
  return request('/extract/batch', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ documents })
  });
};

export { API_BASE };

import { apiRequest } from './client.js';

export const createUrl = (payload) => apiRequest('/urls', {
  method: 'POST',
  body: JSON.stringify(payload)
});

export const listUrls = () => apiRequest('/urls');

export const getUrl = (id) => apiRequest(`/urls/${id}`);

export const updateUrl = (id, payload) => apiRequest(`/urls/${id}`, {
  method: 'PUT',
  body: JSON.stringify(payload)
});

export const deleteUrl = (id) => apiRequest(`/urls/${id}`, {
  method: 'DELETE'
});

export const getUrlAnalytics = (id) => apiRequest(`/urls/${id}/analytics`);

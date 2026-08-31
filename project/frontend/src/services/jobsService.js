import api from './api';
export const getMatchedJobs = (filters = {}) => api.get('/jobs', { params: filters }).then((r) => r.data);
export const getRecruiterPreview = (username) => api.get(`/jobs/recruiter-preview/${username}`).then((r) => r.data);
export const listApplications = () => api.get('/jobs/applications').then((r) => r.data);
export const createApplication = (payload) => api.post('/jobs/applications', payload).then((r) => r.data);
export const updateApplication = (id, payload) => api.put(`/jobs/applications/${id}`, payload).then((r) => r.data);
export const deleteApplication = (id) => api.delete(`/jobs/applications/${id}`).then((r) => r.data);

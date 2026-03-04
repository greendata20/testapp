import axios from 'axios';
import { JobSeeker, SearchFilters, ApiResponse, PaginatedResponse, Statistics, FilterOptions, UploadResult, JobSeekerFormData } from '../types';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 에러 처리를 위한 인터셉터
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API 오류:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// 구직자 관련 API
export const jobSeekerApi = {
  // 구직자 목록 조회
  getJobSeekers: async (params?: Record<string, any>): Promise<PaginatedResponse<JobSeeker>> => {
    const { data } = await api.get('/job-seekers', { params });
    return data;
  },

  // 구직자 상세 조회
  getJobSeeker: async (id: number): Promise<ApiResponse<JobSeeker>> => {
    const { data } = await api.get(`/job-seekers/${id}`);
    return data;
  },

  // 구직자 생성
  createJobSeeker: async (jobSeekerData: JobSeekerFormData): Promise<ApiResponse<{ id: number }>> => {
    const { data } = await api.post('/job-seekers', jobSeekerData);
    return data;
  },

  // 구직자 수정
  updateJobSeeker: async (id: number, jobSeekerData: Partial<JobSeeker>): Promise<ApiResponse<void>> => {
    const { data } = await api.put(`/job-seekers/${id}`, jobSeekerData);
    return data;
  },

  // 구직자 삭제
  deleteJobSeeker: async (id: number): Promise<ApiResponse<void>> => {
    const { data } = await api.delete(`/job-seekers/${id}`);
    return data;
  },

  // 통계 조회
  getStatistics: async (): Promise<ApiResponse<Statistics>> => {
    const { data } = await api.get('/job-seekers/stats/summary');
    return data;
  },

  // 일괄 생성
  bulkCreate: async (jobSeekers: Partial<JobSeeker>[]): Promise<ApiResponse<UploadResult>> => {
    const { data } = await api.post('/job-seekers/bulk', { jobSeekers });
    return data;
  },
};

// 검색 관련 API
export const searchApi = {
  // 고급 검색
  advancedSearch: async (filters: SearchFilters): Promise<PaginatedResponse<JobSeeker>> => {
    const { data } = await api.post('/search/advanced', filters);
    return data;
  },

  // 필터 옵션 조회
  getFilterOptions: async (): Promise<ApiResponse<FilterOptions>> => {
    const { data } = await api.get('/search/filters');
    return data;
  },

  // 자동완성
  getAutocomplete: async (field: string, query: string): Promise<ApiResponse<string[]>> => {
    const { data } = await api.get(`/search/autocomplete?field=${field}&query=${query}`);
    return data;
  },
};

// 파일 업로드 관련 API
export const uploadApi = {
  // CSV 파일 업로드
  uploadCsv: async (file: File): Promise<ApiResponse<UploadResult>> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const { data } = await api.post('/upload/csv', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },

  // Excel 파일 업로드
  uploadExcel: async (file: File): Promise<ApiResponse<UploadResult>> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const { data } = await api.post('/upload/excel', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },

  // 구글 시트 연동
  importGoogleSheet: async (spreadsheetUrl: string, range?: string): Promise<ApiResponse<any>> => {
    const { data } = await api.post('/upload/google-sheet', { spreadsheetUrl, range });
    return data;
  },
};

export default api;
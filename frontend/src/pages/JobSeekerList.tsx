import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { jobSeekerApi } from '../services/api';
import { JobSeeker } from '../types';

export const JobSeekerList: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<any>({});

  const { data, isLoading, error } = useQuery(
    ['job-seekers', page, search, filters],
    () => jobSeekerApi.getJobSeekers({ page, search, ...filters, limit: 20 }),
    {
      keepPreviousData: true,
    }
  );

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">구직자 정보를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-600">
          <p>데이터를 불러오는 중 오류가 발생했습니다.</p>
          <p className="text-sm mt-2">서버가 실행 중인지 확인해 주세요.</p>
        </div>
      </div>
    );
  }

  const jobSeekers = data?.data?.jobSeekers || [];
  const pagination = data?.data?.pagination;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* 헤더 */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">구직자 목록</h1>
          <p className="text-gray-600">
            총 {pagination?.total || 0}명의 구직자가 등록되어 있습니다
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Link
            to="/job-seekers/new"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            새 구직자 등록
          </Link>
        </div>
      </div>

      {/* 검색 및 필터 */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
              이름 검색
            </label>
            <input
              type="text"
              id="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="이름을 입력하세요"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
              성별
            </label>
            <select
              id="gender"
              value={filters.gender || ''}
              onChange={(e) => setFilters(prev => ({ ...prev, gender: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">전체</option>
              <option value="남성">남성</option>
              <option value="여성">여성</option>
              <option value="기타">기타</option>
            </select>
          </div>

          <div>
            <label htmlFor="province" className="block text-sm font-medium text-gray-700 mb-1">
              지역
            </label>
            <select
              id="province"
              value={filters.province || ''}
              onChange={(e) => setFilters(prev => ({ ...prev, province: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">전체</option>
              <option value="서울특별시">서울특별시</option>
              <option value="경기도">경기도</option>
              <option value="인천광역시">인천광역시</option>
              <option value="부산광역시">부산광역시</option>
              <option value="대구광역시">대구광역시</option>
              <option value="대전광역시">대전광역시</option>
              <option value="광주광역시">광주광역시</option>
              <option value="울산광역시">울산광역시</option>
            </select>
          </div>

          <div>
            <label htmlFor="disabilityLevel" className="block text-sm font-medium text-gray-700 mb-1">
              장애정도
            </label>
            <select
              id="disabilityLevel"
              value={filters.disabilityLevel || ''}
              onChange={(e) => setFilters(prev => ({ ...prev, disabilityLevel: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">전체</option>
              <option value="경증">경증</option>
              <option value="중증">중증</option>
            </select>
          </div>
        </div>
      </div>

      {/* 구직자 카드 목록 */}
      {jobSeekers.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-24 w-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM9 9a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">구직자가 없습니다</h3>
          <p className="text-gray-600 mb-4">검색 조건을 변경하거나 새로운 구직자를 등록해보세요.</p>
          <Link
            to="/job-seekers/new"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            구직자 등록하기
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobSeekers.map((jobSeeker: JobSeeker) => (
            <div key={jobSeeker.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {jobSeeker.name}
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    {jobSeeker.gender && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">
                        {jobSeeker.gender}
                      </span>
                    )}
                    {jobSeeker.age && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded">
                        {jobSeeker.age}세
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4 text-sm">
                {jobSeeker.address?.province && (
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-gray-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <span>{jobSeeker.address.province} {jobSeeker.address.city}</span>
                  </div>
                )}
                
                {jobSeeker.disability?.disabilityType && (
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-gray-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>
                      {jobSeeker.disability.disabilityType}
                      {jobSeeker.disability.disabilityLevel && ` (${jobSeeker.disability.disabilityLevel})`}
                    </span>
                  </div>
                )}

                {jobSeeker.phone && (
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-gray-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    <span>{jobSeeker.phone}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">
                  등록일: {new Date(jobSeeker.createdAt).toLocaleDateString()}
                </span>
                <Link
                  to={`/job-seekers/${jobSeeker.id}`}
                  className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
                >
                  상세보기
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 페이지네이션 */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center mt-8">
          <nav className="flex space-x-2">
            {/* 이전 페이지 */}
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              이전
            </button>

            {/* 페이지 번호들 */}
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
              .filter(pageNum => 
                pageNum === 1 || 
                pageNum === pagination.totalPages || 
                Math.abs(pageNum - page) <= 2
              )
              .map((pageNum, index, array) => (
                <React.Fragment key={pageNum}>
                  {index > 0 && array[index - 1] < pageNum - 1 && (
                    <span className="px-3 py-2 text-gray-500">...</span>
                  )}
                  <button
                    onClick={() => setPage(pageNum)}
                    className={`px-3 py-2 border rounded-md text-sm ${
                      pageNum === page
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                </React.Fragment>
              ))}

            {/* 다음 페이지 */}
            <button
              onClick={() => setPage(Math.min(pagination.totalPages, page + 1))}
              disabled={page === pagination.totalPages}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              다음
            </button>
          </nav>
        </div>
      )}
    </div>
  );
};
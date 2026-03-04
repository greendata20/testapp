import React from 'react';
import { Link } from 'react-router-dom';

export const Homepage: React.FC = () => {
  return (
    <div className="homepage">
      {/* 히어로 섹션 */}
      <section className="hero bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            장애인 취업의 새로운 시작
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            브이드림과 함께 맞춤형 일자리를 찾아보세요
          </p>
          <div className="space-x-4">
            <Link
              to="/job-seekers"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-block"
            >
              구직자 찾기
            </Link>
            <Link
              to="/job-seekers/new"
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-block"
            >
              구직자 등록
            </Link>
          </div>
        </div>
      </section>

      {/* 통계 섹션 */}
      <section className="stats py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            브이드림 현황
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="stat-card bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">1,234</div>
              <div className="text-gray-600">등록된 구직자</div>
            </div>
            <div className="stat-card bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">856</div>
              <div className="text-gray-600">성공 취업</div>
            </div>
            <div className="stat-card bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">342</div>
              <div className="text-gray-600">재택 근무자</div>
            </div>
            <div className="stat-card bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">78%</div>
              <div className="text-gray-600">취업 성공률</div>
            </div>
          </div>
        </div>
      </section>

      {/* 기능 소개 */}
      <section className="features py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            주요 기능
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="feature-card bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">정확한 매칭</h3>
              <p className="text-gray-600">
                장애 유형, 지역, 스킬 등 다양한 조건을 고려한
                정교한 검색 시스템
              </p>
            </div>

            <div className="feature-card bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">편리한 관리</h3>
              <p className="text-gray-600">
                구직자 정보를 체계적으로 관리하고
                필요한 데이터를 쉽게 찾을 수 있습니다
              </p>
            </div>

            <div className="feature-card bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">접근성 최적화</h3>
              <p className="text-gray-600">
                장애인 사용자를 고려한 UI/UX로
                누구나 쉽게 이용할 수 있습니다
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="cta bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            지금 시작하세요
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            브이드림과 함께 장애인 취업의 새로운 가능성을 열어보세요
          </p>
          <Link
            to="/upload"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-block"
          >
            데이터 업로드하기
          </Link>
        </div>
      </section>
    </div>
  );
};
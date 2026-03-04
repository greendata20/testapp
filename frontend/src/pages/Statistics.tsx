import React from 'react';

export const Statistics: React.FC = () => {
  // 임시 통계 데이터
  const stats = {
    total: 1234,
    genderStats: [
      { gender: '남성', count: 640 },
      { gender: '여성', count: 580 },
      { gender: '기타', count: 14 }
    ],
    locationStats: [
      { province: '서울특별시', count: 456 },
      { province: '경기도', count: 234 },
      { province: '부산광역시', count: 123 },
      { province: '대구광역시', count: 89 },
      { province: '기타', count: 332 }
    ],
    disabilityStats: [
      { level: '경증', count: 856 },
      { level: '중증', count: 378 }
    ]
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">통계 현황</h1>

      {/* 전체 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{stats.total.toLocaleString()}</div>
            <div className="text-gray-600">총 구직자 수</div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {Math.round((856 / stats.total) * 100)}%
            </div>
            <div className="text-gray-600">취업 성공률</div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">342</div>
            <div className="text-gray-600">재택 근무자</div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">78%</div>
            <div className="text-gray-600">만족도</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 성별 분포 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">성별 분포</h2>
          <div className="space-y-3">
            {stats.genderStats.map((stat, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className={`w-4 h-4 rounded mr-3 ${
                      index === 0 ? 'bg-blue-500' : 
                      index === 1 ? 'bg-pink-500' : 'bg-gray-500'
                    }`}
                  />
                  <span>{stat.gender}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium">{stat.count}명</span>
                  <span className="text-sm text-gray-500">
                    ({Math.round((stat.count / stats.total) * 100)}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 장애 정도 분포 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">장애 정도 분포</h2>
          <div className="space-y-3">
            {stats.disabilityStats.map((stat, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className={`w-4 h-4 rounded mr-3 ${
                      stat.level === '경증' ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  />
                  <span>{stat.level}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium">{stat.count}명</span>
                  <span className="text-sm text-gray-500">
                    ({Math.round((stat.count / stats.total) * 100)}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 지역별 분포 */}
        <div className="bg-white p-6 rounded-lg shadow-md lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4">지역별 분포</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.locationStats.map((stat, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span>{stat.province}</span>
                <div className="flex items-center space-x-2">
                  <span className="font-medium">{stat.count}명</span>
                  <span className="text-sm text-gray-500">
                    ({Math.round((stat.count / stats.total) * 100)}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 추가 인사이트 */}
      <div className="mt-8 bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">📊 주요 인사이트</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-blue-800">
          <div className="flex items-start">
            <span className="text-blue-600 mr-2">•</span>
            <span>서울/경기 지역에 전체 구직자의 56%가 집중</span>
          </div>
          <div className="flex items-start">
            <span className="text-blue-600 mr-2">•</span>
            <span>경증 장애인이 전체의 69%를 차지</span>
          </div>
          <div className="flex items-start">
            <span className="text-blue-600 mr-2">•</span>
            <span>재택근무 가능 구직자가 지속적으로 증가</span>
          </div>
          <div className="flex items-start">
            <span className="text-blue-600 mr-2">•</span>
            <span>IT 분야 구직자의 취업 성공률이 평균 대비 높음</span>
          </div>
        </div>
      </div>
    </div>
  );
};
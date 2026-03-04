import React, { useState, useEffect } from 'react';
import './App.css';

// 간단한 API 호출 함수
const fetchJobSeekers = async () => {
  try {
    const response = await fetch('http://localhost:3001/api/job-seekers');
    const data = await response.json();
    return data.success ? data.data.jobSeekers : [];
  } catch (error) {
    console.error('데이터 가져오기 실패:', error);
    return [];
  }
};

// 헤더 컴포넌트
const Header = () => (
  <header style={{ 
    background: '#2563eb', 
    color: 'white', 
    padding: '1rem 2rem',
    marginBottom: '2rem'
  }}>
    <h1 style={{ margin: 0 }}>🌟 브이드림 장애인 취업 지원 플랫폼</h1>
    <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>
      장애인 구직자 데이터 관리 및 매칭 시스템
    </p>
  </header>
);

// 네비게이션 컴포넌트
const Navigation = ({ currentView, setCurrentView }) => (
  <nav style={{
    background: '#f8fafc',
    padding: '1rem 2rem',
    marginBottom: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  }}>
    {[
      { key: 'home', label: '🏠 홈' },
      { key: 'list', label: '👥 구직자 목록' },
      { key: 'search', label: '🔍 고급검색' },
      { key: 'stats', label: '📊 통계' }
    ].map(item => (
      <button
        key={item.key}
        onClick={() => setCurrentView(item.key)}
        style={{
          marginRight: '1rem',
          padding: '0.75rem 1.5rem',
          background: currentView === item.key ? '#2563eb' : 'white',
          color: currentView === item.key ? 'white' : '#374151',
          border: '2px solid #e5e7eb',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: '500',
          transition: 'all 0.2s'
        }}
      >
        {item.label}
      </button>
    ))}
  </nav>
);

// 홈 컴포넌트
const Home = () => (
  <div style={{ textAlign: 'center', padding: '3rem 2rem' }}>
    <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#1f2937' }}>
      👋 환영합니다!
    </h2>
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '2rem',
      borderRadius: '12px',
      marginBottom: '2rem'
    }}>
      <h3 style={{ marginTop: 0 }}>🎯 플랫폼 주요 기능</h3>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1rem',
        marginTop: '1rem'
      }}>
        <div>
          <h4>👥 구직자 관리</h4>
          <p>장애인 구직자의 상세 프로필 관리</p>
        </div>
        <div>
          <h4>🔍 고급 검색</h4>
          <p>지역, 성별, 연령, 장애등급 교차검색</p>
        </div>
        <div>
          <h4>📊 통계 분석</h4>
          <p>성별, 지역, 장애유형별 통계</p>
        </div>
        <div>
          <h4>📁 파일 업로드</h4>
          <p>CSV/Excel 파일 일괄 업로드</p>
        </div>
      </div>
    </div>
    
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem',
      marginTop: '2rem'
    }}>
      <div style={{ 
        background: '#f0f9ff', 
        padding: '1.5rem', 
        borderRadius: '8px',
        border: '2px solid #0ea5e9'
      }}>
        <h4 style={{ color: '#0369a1', margin: '0 0 0.5rem 0' }}>🚀 빠른 시작</h4>
        <p style={{ margin: 0, color: '#0369a1' }}>
          구직자 목록에서 샘플 데이터를 확인해보세요
        </p>
      </div>
      <div style={{ 
        background: '#f0fdf4', 
        padding: '1.5rem', 
        borderRadius: '8px',
        border: '2px solid #22c55e'
      }}>
        <h4 style={{ color: '#15803d', margin: '0 0 0.5rem 0' }}>✨ 접근성 최적화</h4>
        <p style={{ margin: 0, color: '#15803d' }}>
          스크린 리더와 키보드 탐색을 완벽 지원
        </p>
      </div>
    </div>
  </div>
);

// 구직자 카드 컴포넌트
const JobSeekerCard = ({ jobSeeker }) => (
  <div style={{
    background: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '1.5rem',
    marginBottom: '1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s'
  }} 
  onMouseOver={(e) => {
    e.target.style.transform = 'translateY(-2px)';
    e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
  }}
  onMouseOut={(e) => {
    e.target.style.transform = 'translateY(0)';
    e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
  }}>
    
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
      <div>
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#1f2937', fontSize: '1.25rem' }}>
          👤 {jobSeeker.name}
        </h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.9rem', color: '#6b7280' }}>
          <span>📞 {jobSeeker.phone}</span>
          <span>📧 {jobSeeker.email}</span>
          <span>🎂 {jobSeeker.age}세 ({jobSeeker.ageGroup})</span>
          <span>⚥ {jobSeeker.gender}</span>
        </div>
      </div>
      <div style={{
        background: jobSeeker.disability?.disabilityLevel === '중증' ? '#fee2e2' : '#f0f9ff',
        color: jobSeeker.disability?.disabilityLevel === '중증' ? '#dc2626' : '#2563eb',
        padding: '0.25rem 0.75rem',
        borderRadius: '20px',
        fontSize: '0.8rem',
        fontWeight: '600',
        whiteSpace: 'nowrap'
      }}>
        {jobSeeker.disability?.disabilityLevel === '중증' ? '🔴' : '🟡'} {jobSeeker.disability?.disabilityLevel}
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
      
      {/* 주소 정보 */}
      <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#374151', fontSize: '0.9rem' }}>📍 거주지</h4>
        <p style={{ margin: 0, fontSize: '0.85rem' }}>
          {jobSeeker.address?.province} {jobSeeker.address?.city} {jobSeeker.address?.district}
        </p>
      </div>

      {/* 장애 정보 */}
      <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#374151', fontSize: '0.9rem' }}>🏥 장애정보</h4>
        <p style={{ margin: 0, fontSize: '0.85rem' }}>
          {jobSeeker.disability?.disabilityType} {jobSeeker.disability?.disabilityGrade}
        </p>
      </div>

      {/* 학력 정보 */}
      <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#374151', fontSize: '0.9rem' }}>🎓 학력</h4>
        <p style={{ margin: 0, fontSize: '0.85rem' }}>
          {jobSeeker.educations?.[0]?.educationLevel} 
          {jobSeeker.educations?.[0]?.schoolName && ` - ${jobSeeker.educations[0].schoolName}`}
          {jobSeeker.educations?.[0]?.major && ` (${jobSeeker.educations[0].major})`}
        </p>
      </div>

      {/* 희망근무 */}
      <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#374151', fontSize: '0.9rem' }}>💼 희망근무</h4>
        <p style={{ margin: 0, fontSize: '0.85rem' }}>
          {jobSeeker.jobPreference?.preferredIndustry} - {jobSeeker.jobPreference?.preferredPosition}
          <br />
          {jobSeeker.jobPreference?.workType} ({jobSeeker.jobPreference?.employmentType})
        </p>
      </div>
    </div>

    {/* 보유 기술 */}
    {jobSeeker.skills && jobSeeker.skills.length > 0 && (
      <div style={{ marginTop: '1rem' }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#374151', fontSize: '0.9rem' }}>🛠 보유기술/자격증</h4>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {jobSeeker.skills.map((skill, index) => (
            <span key={index} style={{
              background: '#e0e7ff',
              color: '#3730a3',
              padding: '0.25rem 0.75rem',
              borderRadius: '16px',
              fontSize: '0.8rem',
              fontWeight: '500'
            }}>
              {skill.skillName} {skill.skillLevel && `(${skill.skillLevel})`}
            </span>
          ))}
        </div>
      </div>
    )}
  </div>
);

// 구직자 목록 컴포넌트
const JobSeekerList = ({ jobSeekers }) => (
  <div style={{ padding: '0 2rem' }}>
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      marginBottom: '2rem' 
    }}>
      <div>
        <h2 style={{ margin: 0, color: '#1f2937' }}>👥 구직자 목록</h2>
        <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280' }}>
          총 {jobSeekers.length}명의 구직자가 등록되어 있습니다
        </p>
      </div>
      <div style={{
        background: '#ddd6fe',
        color: '#5b21b6',
        padding: '1rem',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>{jobSeekers.length}</div>
        <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>등록된 구직자</div>
      </div>
    </div>
    
    {jobSeekers.length === 0 ? (
      <div style={{ 
        textAlign: 'center', 
        padding: '3rem',
        background: '#f9fafb',
        borderRadius: '8px',
        color: '#6b7280'
      }}>
        <p style={{ fontSize: '1.1rem', margin: 0 }}>📋 등록된 구직자가 없습니다</p>
      </div>
    ) : (
      <div>
        {jobSeekers.map(jobSeeker => (
          <JobSeekerCard key={jobSeeker.id} jobSeeker={jobSeeker} />
        ))}
      </div>
    )}
  </div>
);

// 검색 컴포넌트 (기본 틀)
const Search = () => (
  <div style={{ padding: '0 2rem', textAlign: 'center' }}>
    <h2 style={{ color: '#1f2937' }}>🔍 고급 검색</h2>
    <div style={{
      background: '#f0f9ff',
      border: '2px solid #0ea5e9',
      borderRadius: '12px',
      padding: '2rem',
      marginTop: '2rem'
    }}>
      <p style={{ fontSize: '1.1rem', margin: 0, color: '#0369a1' }}>
        🚧 고급 검색 기능은 곧 구현될 예정입니다!
      </p>
      <p style={{ margin: '1rem 0 0 0', color: '#0369a1' }}>
        지역, 성별, 연령, 장애등급별 교차 검색 기능을 제공할 예정입니다.
      </p>
    </div>
  </div>
);

// 통계 컴포넌트
const Statistics = ({ jobSeekers }) => {
  const stats = {
    gender: jobSeekers.reduce((acc, js) => {
      acc[js.gender] = (acc[js.gender] || 0) + 1;
      return acc;
    }, {}),
    ageGroup: jobSeekers.reduce((acc, js) => {
      acc[js.ageGroup] = (acc[js.ageGroup] || 0) + 1;
      return acc;
    }, {}),
    disabilityLevel: jobSeekers.reduce((acc, js) => {
      const level = js.disability?.disabilityLevel || '미정';
      acc[level] = (acc[level] || 0) + 1;
      return acc;
    }, {}),
    province: jobSeekers.reduce((acc, js) => {
      const province = js.address?.province || '미정';
      acc[province] = (acc[province] || 0) + 1;
      return acc;
    }, {})
  };

  const StatCard = ({ title, data, emoji }) => (
    <div style={{
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '12px',
      padding: '1.5rem',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ margin: '0 0 1rem 0', color: '#374151' }}>{emoji} {title}</h3>
      {Object.entries(data).map(([key, value]) => (
        <div key={key} style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          marginBottom: '0.5rem',
          padding: '0.5rem',
          background: '#f8fafc',
          borderRadius: '6px'
        }}>
          <span>{key}</span>
          <strong style={{ color: '#2563eb' }}>{value}명</strong>
        </div>
      ))}
    </div>
  );

  return (
    <div style={{ padding: '0 2rem' }}>
      <h2 style={{ margin: '0 0 2rem 0', color: '#1f2937' }}>📊 구직자 통계</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem'
      }}>
        <StatCard title="성별 분포" data={stats.gender} emoji="⚥" />
        <StatCard title="연령대 분포" data={stats.ageGroup} emoji="👥" />
        <StatCard title="장애정도 분포" data={stats.disabilityLevel} emoji="🏥" />
        <StatCard title="지역 분포" data={stats.province} emoji="📍" />
      </div>
    </div>
  );
};

const App = () => {
  const [currentView, setCurrentView] = useState('home');
  const [jobSeekers, setJobSeekers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJobSeekers = async () => {
      setLoading(true);
      const data = await fetchJobSeekers();
      setJobSeekers(data);
      setLoading(false);
    };

    loadJobSeekers();
  }, []);

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <div style={{ fontSize: '2rem' }}>⏳</div>
        <p>데이터를 불러오는 중입니다...</p>
      </div>
    );
  }

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <Home />;
      case 'list':
        return <JobSeekerList jobSeekers={jobSeekers} />;
      case 'search':
        return <Search />;
      case 'stats':
        return <Statistics jobSeekers={jobSeekers} />;
      default:
        return <Home />;
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      background: '#f9fafb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <Header />
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <Navigation currentView={currentView} setCurrentView={setCurrentView} />
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
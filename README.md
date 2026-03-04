# 브이드림 장애인 취업 지원 플랫폼

장애인 구직자 데이터를 효율적으로 관리하고 검색할 수 있는 웹 플랫폼입니다.

## 🚀 빠른 시작

### 1. 필수 소프트웨어 설치

- **Node.js** (v16 이상): [nodejs.org](https://nodejs.org)
- **PostgreSQL**: [postgresql.org](https://postgresql.org)
- **Git**: [git-scm.com](https://git-scm.com)

### 2. 데이터베이스 설정

PostgreSQL을 설치한 후 데이터베이스를 생성하세요:

```sql
CREATE DATABASE vdream_job_platform;
CREATE USER postgres WITH PASSWORD 'postgres';
GRANT ALL PRIVILEGES ON DATABASE vdream_job_platform TO postgres;
```

### 3. 프로젝트 실행

#### 백엔드 서버 실행
```bash
cd backend
npm install
npm run dev
```
서버가 http://localhost:3001 에서 실행됩니다.

#### 프론트엔드 실행 (새 터미널)
```bash
cd frontend  
npm install
npm start
```
웹앱이 http://localhost:3000 에서 실행됩니다.

## 📋 주요 기능

### ✅ 완성된 기능
- **구직자 관리**: 등록, 조회, 수정, 삭제
- **고급 검색**: 지역+성별+연령+장애등급 등 교차 검색
- **데이터 업로드**: CSV/Excel 파일 일괄 업로드
- **통계 대시보드**: 성별, 지역, 장애등급별 분포
- **접근성 최적화**: 스크린 리더, 키보드 네비게이션 지원

### 🔄 개발 예정
- 구직자 개인 가입 시스템
- 기업 회원 및 채용공고 매칭
- 구글 스프레드시트 실시간 연동

## 🏗️ 기술 스택

### 백엔드
- **Node.js + Express**: RESTful API 서버
- **PostgreSQL**: 관계형 데이터베이스
- **Sequelize**: ORM (Object Relational Mapping)

### 프론트엔드  
- **React + TypeScript**: 사용자 인터페이스
- **React Query**: 서버 상태 관리
- **CSS Modules**: 스타일링

## 📁 프로젝트 구조

```
vdream-job-platform/
├── backend/              # Node.js API 서버
│   ├── src/
│   │   ├── models/       # 데이터베이스 모델
│   │   ├── controllers/  # API 컨트롤러
│   │   ├── routes/       # API 라우트
│   │   └── migrations/   # 데이터베이스 마이그레이션
│   └── package.json
├── frontend/             # React 웹앱
│   ├── src/
│   │   ├── components/   # 재사용 가능한 컴포넌트
│   │   ├── pages/        # 페이지 컴포넌트
│   │   ├── services/     # API 통신
│   │   └── types/        # TypeScript 타입 정의
│   └── package.json
└── README.md
```

## 🔍 데이터 구조

### 핵심 데이터 테이블
- **job_seekers**: 구직자 기본 정보
- **addresses**: 주소 정보
- **disabilities**: 장애 정보
- **educations**: 학력 정보
- **work_experiences**: 경력 정보
- **job_preferences**: 희망 근무조건
- **skills**: 보유 기술/자격증

## 💡 사용 예시

### 교차 검색 예시
"서울에 사는 여자 30대 중증 장애인" 검색:
1. 지역: 서울특별시
2. 성별: 여성
3. 연령: 30-39세
4. 장애정도: 중증

### CSV 업로드 예시
```csv
이름,성별,생년월일,전화번호,시도,시군구,장애유형,장애정도
김철수,남성,1985-05-15,010-1234-5678,서울특별시,강남구,지체장애,경증
이영희,여성,1990-03-20,010-2345-6789,경기도,수원시,시각장애,중증
```

## 🛠️ 개발 도구

### 코드 품질
```bash
# 백엔드 테스트
cd backend && npm test

# 프론트엔드 린팅
cd frontend && npm run lint
```

### 데이터베이스 마이그레이션
```bash
cd backend
npm run migrate        # 마이그레이션 실행
npm run migrate:undo   # 마이그레이션 되돌리기
```

## 🔧 트러블슈팅

### 자주 발생하는 문제

1. **데이터베이스 연결 오류**
   ```
   해결: PostgreSQL이 실행 중인지 확인
   brew services start postgresql  # macOS
   ```

2. **포트 충돌**
   ```
   해결: .env 파일에서 다른 포트로 변경
   PORT=3002
   ```

3. **CORS 오류**
   ```
   해결: backend/.env에서 FRONTEND_URL 확인
   FRONTEND_URL=http://localhost:3000
   ```

## 🎯 향후 계획

1. **Phase 2**: 구직자 개인 가입 시스템
2. **Phase 3**: 기업 회원 및 채용공고 기능
3. **Phase 4**: AI 기반 매칭 알고리즘
4. **Phase 5**: 모바일 앱 개발

## 📞 문의

- **이메일**: contact@vdream.co.kr
- **개발자**: 브이드림 기술팀
- **버전**: 1.0.0

---

장애인 취업의 새로운 가능성을 여는 브이드림과 함께하세요! 🎉
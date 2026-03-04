#!/bin/bash
echo "🚀 브이드림 플랫폼 초기 설정을 시작합니다..."

# 백엔드 디렉토리로 이동하여 의존성 설치
echo "📦 백엔드 의존성을 설치합니다..."
cd backend
npm install

# uploads 디렉토리 생성
echo "📁 uploads 디렉토리를 생성합니다..."
mkdir -p uploads

# 데이터베이스 마이그레이션 실행
echo "🗃️ 데이터베이스 마이그레이션을 실행합니다..."
npm run migrate 2>/dev/null || echo "⚠️ 데이터베이스가 준비되지 않았습니다. PostgreSQL을 먼저 설치하고 실행해주세요."

# 프론트엔드 의존성 설치
echo "📦 프론트엔드 의존성을 설치합니다..."
cd ../frontend
npm install

echo "✅ 설정이 완료되었습니다!"
echo ""
echo "📋 다음 단계:"
echo "1. PostgreSQL을 설치하고 실행하세요"
echo "2. 데이터베이스를 생성하세요: CREATE DATABASE vdream_job_platform;"
echo "3. 백엔드 실행: cd backend && npm run dev"
echo "4. 프론트엔드 실행: cd frontend && npm start"
echo ""
echo "💡 자세한 내용은 README.md를 참고하세요!"
#!/bin/bash
echo "🚀 브이드림 플랫폼 개발 서버를 시작합니다..."

# 백그라운드에서 백엔드 서버 시작
echo "🔧 백엔드 서버를 시작합니다..."
cd backend
npm run dev &
BACKEND_PID=$!

# 잠시 대기 (백엔드 서버가 시작될 시간)
sleep 3

# 프론트엔드 서버 시작
echo "🎨 프론트엔드 서버를 시작합니다..."
cd ../frontend
npm start &
FRONTEND_PID=$!

echo "✅ 서버가 시작되었습니다!"
echo "📱 프론트엔드: http://localhost:3000"
echo "🔧 백엔드 API: http://localhost:3001"
echo ""
echo "종료하려면 Ctrl+C를 누르세요."

# 사용자가 Ctrl+C를 누르면 두 서버 모두 종료
trap "echo ''; echo '🛑 서버를 종료합니다...'; kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT

# 백그라운드 프로세스들이 종료될 때까지 대기
wait
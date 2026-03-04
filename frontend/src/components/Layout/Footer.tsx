import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto" role="contentinfo">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 회사 정보 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">브이드림</h3>
            <p className="text-gray-300 text-sm">
              장애인들의 성공적인 취업을 지원하는<br />
              전문 플랫폼입니다.
            </p>
          </div>

          {/* 연락처 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">연락처</h3>
            <div className="text-gray-300 text-sm space-y-2">
              <p>이메일: contact@vdream.co.kr</p>
              <p>전화: 02-1234-5678</p>
              <p>주소: 서울시 강남구 테헤란로</p>
            </div>
          </div>

          {/* 링크 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">바로가기</h3>
            <div className="text-gray-300 text-sm space-y-2">
              <a href="#" className="block hover:text-white transition-colors">개인정보처리방침</a>
              <a href="#" className="block hover:text-white transition-colors">이용약관</a>
              <a href="#" className="block hover:text-white transition-colors">고객지원</a>
              <a href="#" className="block hover:text-white transition-colors">사이트맵</a>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 my-6" />

        <div className="text-center text-gray-400 text-sm">
          <p>&copy; 2024 브이드림. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
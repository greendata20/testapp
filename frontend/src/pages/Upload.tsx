import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';

export const Upload: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMethod, setUploadMethod] = useState<'csv' | 'excel' | 'google'>('csv');
  const { addNotification } = useNotification();

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    
    try {
      // 파일 업로드 시뮬레이션
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      addNotification({
        type: 'success',
        title: '파일 업로드 완료',
        message: `${file.name} 파일이 성공적으로 업로드되었습니다.`
      });
    } catch (error) {
      addNotification({
        type: 'error',
        title: '업로드 실패',
        message: '파일 업로드 중 오류가 발생했습니다.'
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">데이터 업로드</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">업로드 방법 선택</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div
              className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                uploadMethod === 'csv' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setUploadMethod('csv')}
            >
              <div className="text-center">
                <div className="text-2xl mb-2">📄</div>
                <h3 className="font-semibold">CSV 파일</h3>
                <p className="text-sm text-gray-600 mt-1">CSV 형식의 파일을 업로드</p>
              </div>
            </div>

            <div
              className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                uploadMethod === 'excel' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setUploadMethod('excel')}
            >
              <div className="text-center">
                <div className="text-2xl mb-2">📊</div>
                <h3 className="font-semibold">Excel 파일</h3>
                <p className="text-sm text-gray-600 mt-1">XLS, XLSX 파일 업로드</p>
              </div>
            </div>

            <div
              className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                uploadMethod === 'google' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setUploadMethod('google')}
            >
              <div className="text-center">
                <div className="text-2xl mb-2">🔗</div>
                <h3 className="font-semibold">구글 시트</h3>
                <p className="text-sm text-gray-600 mt-1">구글 스프레드시트 연동</p>
              </div>
            </div>
          </div>

          {/* 파일 업로드 영역 */}
          {(uploadMethod === 'csv' || uploadMethod === 'excel') && (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <div className="text-4xl text-gray-400 mb-4">📁</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                {uploadMethod === 'csv' ? 'CSV' : 'Excel'} 파일을 선택하세요
              </h3>
              <p className="text-gray-600 mb-4">
                파일을 드래그 앤 드롭하거나 클릭하여 선택하세요
              </p>
              <input
                type="file"
                accept={uploadMethod === 'csv' ? '.csv' : '.xlsx,.xls'}
                onChange={handleFileUpload}
                disabled={isUploading}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 cursor-pointer inline-block transition-colors disabled:opacity-50"
              >
                {isUploading ? '업로드 중...' : '파일 선택'}
              </label>
            </div>
          )}

          {/* 구글 시트 연동 */}
          {uploadMethod === 'google' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  구글 스프레드시트 URL
                </label>
                <input
                  type="url"
                  placeholder="https://docs.google.com/spreadsheets/d/..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                disabled={isUploading}
              >
                {isUploading ? '연동 중...' : '구글 시트 연동'}
              </button>
            </div>
          )}
        </div>

        {/* 업로드 가이드 */}
        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">📋 업로드 가이드</h3>
          <div className="space-y-3 text-sm text-blue-800">
            <div className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>파일 첫 번째 행은 컬럼 헤더로 사용됩니다</span>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>필수 컬럼: 이름</span>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>선택 컬럼: 성별, 생년월일, 전화번호, 이메일, 주소, 장애정보 등</span>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>빈 데이터가 있어도 업로드 가능하며, 나중에 수정할 수 있습니다</span>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>최대 파일 크기: 5MB</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { jobSeekerApi } from '../services/api';

export const JobSeekerDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const jobSeekerId = parseInt(id || '0');

  const { data, isLoading, error } = useQuery(
    ['job-seeker', jobSeekerId],
    () => jobSeekerApi.getJobSeeker(jobSeekerId),
    {
      enabled: !!jobSeekerId,
    }
  );

  if (isLoading) {
    return <div className="container mx-auto px-4 py-8">로딩 중...</div>;
  }

  if (error || !data?.data) {
    return <div className="container mx-auto px-4 py-8">구직자 정보를 찾을 수 없습니다.</div>;
  }

  const jobSeeker = data.data;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/job-seekers" className="text-blue-600 hover:text-blue-800">
          ← 목록으로 돌아가기
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{jobSeeker.name}</h1>
              <div className="flex space-x-4 text-sm text-gray-600">
                {jobSeeker.gender && <span>성별: {jobSeeker.gender}</span>}
                {jobSeeker.age && <span>나이: {jobSeeker.age}세</span>}
                {jobSeeker.phone && <span>연락처: {jobSeeker.phone}</span>}
                {jobSeeker.email && <span>이메일: {jobSeeker.email}</span>}
              </div>
            </div>
            <Link
              to={`/job-seekers/${jobSeeker.id}/edit`}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              수정
            </Link>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 주소 정보 */}
            {jobSeeker.address && (
              <div>
                <h3 className="text-lg font-semibold mb-3">주소 정보</h3>
                <div className="bg-gray-50 p-4 rounded">
                  <p>{jobSeeker.address.province} {jobSeeker.address.city}</p>
                  {jobSeeker.address.district && <p>{jobSeeker.address.district}</p>}
                  {jobSeeker.address.detailAddress && <p>{jobSeeker.address.detailAddress}</p>}
                </div>
              </div>
            )}

            {/* 장애 정보 */}
            {jobSeeker.disability && (
              <div>
                <h3 className="text-lg font-semibold mb-3">장애 정보</h3>
                <div className="bg-gray-50 p-4 rounded">
                  {jobSeeker.disability.disabilityType && (
                    <p>유형: {jobSeeker.disability.disabilityType}</p>
                  )}
                  {jobSeeker.disability.disabilityGrade && (
                    <p>등급: {jobSeeker.disability.disabilityGrade}</p>
                  )}
                  {jobSeeker.disability.disabilityLevel && (
                    <p>정도: {jobSeeker.disability.disabilityLevel}</p>
                  )}
                </div>
              </div>
            )}

            {/* 학력 정보 */}
            {jobSeeker.educations && jobSeeker.educations.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3">학력 정보</h3>
                <div className="space-y-3">
                  {jobSeeker.educations.map((education, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded">
                      {education.schoolName && <p className="font-medium">{education.schoolName}</p>}
                      {education.major && <p>전공: {education.major}</p>}
                      {education.educationLevel && <p>학력: {education.educationLevel}</p>}
                      {education.graduationStatus && <p>상태: {education.graduationStatus}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 경력 정보 */}
            {jobSeeker.workExperiences && jobSeeker.workExperiences.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3">경력 정보</h3>
                <div className="space-y-3">
                  {jobSeeker.workExperiences.map((experience, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded">
                      {experience.companyName && <p className="font-medium">{experience.companyName}</p>}
                      {experience.position && <p>직책: {experience.position}</p>}
                      {experience.industry && <p>업종: {experience.industry}</p>}
                      {experience.employmentType && <p>고용형태: {experience.employmentType}</p>}
                      <div className="text-sm text-gray-600">
                        {experience.startDate} - {experience.isCurrent ? '현재' : experience.endDate}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 희망 근무조건 */}
            {jobSeeker.jobPreference && (
              <div className="lg:col-span-2">
                <h3 className="text-lg font-semibold mb-3">희망 근무조건</h3>
                <div className="bg-gray-50 p-4 rounded grid grid-cols-1 md:grid-cols-2 gap-4">
                  {jobSeeker.jobPreference.preferredIndustry && (
                    <p>희망 업종: {jobSeeker.jobPreference.preferredIndustry}</p>
                  )}
                  {jobSeeker.jobPreference.preferredPosition && (
                    <p>희망 직무: {jobSeeker.jobPreference.preferredPosition}</p>
                  )}
                  {jobSeeker.jobPreference.workType && (
                    <p>근무형태: {jobSeeker.jobPreference.workType}</p>
                  )}
                  {jobSeeker.jobPreference.preferredSalaryMin && (
                    <p>희망 급여: {jobSeeker.jobPreference.preferredSalaryMin}만원 이상</p>
                  )}
                </div>
              </div>
            )}

            {/* 보유 기술 */}
            {jobSeeker.skills && jobSeeker.skills.length > 0 && (
              <div className="lg:col-span-2">
                <h3 className="text-lg font-semibold mb-3">보유 기술</h3>
                <div className="flex flex-wrap gap-2">
                  {jobSeeker.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                    >
                      {skill.skillName} {skill.skillLevel && `(${skill.skillLevel})`}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {jobSeeker.notes && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-3">특이사항</h3>
              <div className="bg-gray-50 p-4 rounded">
                <p className="whitespace-pre-wrap">{jobSeeker.notes}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
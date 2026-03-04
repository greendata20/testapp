// 구직자 관련 타입
export interface JobSeeker {
  id: number;
  name: string;
  birthDate?: string;
  age?: number;
  ageGroup?: string;
  gender?: '남성' | '여성' | '기타';
  phone?: string;
  email?: string;
  profileImage?: string;
  notes?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  
  // 관련 정보들
  address?: Address;
  disability?: Disability;
  educations?: Education[];
  workExperiences?: WorkExperience[];
  jobPreference?: JobPreference;
  skills?: Skill[];
}

export interface Address {
  id: number;
  jobSeekerId: number;
  province?: string;
  city?: string;
  district?: string;
  detailAddress?: string;
  postalCode?: string;
  isPrimary: boolean;
}

export interface Disability {
  id: number;
  jobSeekerId: number;
  disabilityType?: string;
  disabilityGrade?: '1급' | '2급' | '3급' | '4급' | '5급' | '6급';
  disabilityLevel?: '중증' | '경증';
  registrationNumber?: string;
  registrationDate?: string;
  additionalInfo?: string;
}

export interface Education {
  id: number;
  jobSeekerId: number;
  educationLevel?: string;
  schoolName?: string;
  major?: string;
  graduationStatus?: '졸업' | '재학' | '중퇴' | '수료';
  graduationDate?: string;
  gpa?: number;
  additionalInfo?: string;
}

export interface WorkExperience {
  id: number;
  jobSeekerId: number;
  companyName?: string;
  position?: string;
  industry?: string;
  employmentType?: string;
  startDate?: string;
  endDate?: string;
  isCurrent: boolean;
  jobDescription?: string;
  achievements?: string;
  leavingReason?: string;
}

export interface JobPreference {
  id: number;
  jobSeekerId: number;
  preferredIndustry?: string;
  preferredPosition?: string;
  employmentType?: string;
  workType?: '출근' | '재택' | '하이브리드' | '상관없음';
  preferredSalaryMin?: number;
  preferredSalaryMax?: number;
  preferredLocation?: string;
  workingHours?: string;
  remoteWorkPossible?: boolean;
  specialRequirements?: string;
}

export interface Skill {
  id: number;
  jobSeekerId: number;
  skillType: '기술스킬' | '자격증' | '언어능력' | '컴퓨터활용' | '기타';
  skillName: string;
  skillLevel?: '초급' | '중급' | '고급' | '전문가';
  certificationName?: string;
  certificationNumber?: string;
  certificationDate?: string;
  issuingAuthority?: string;
  expiryDate?: string;
  description?: string;
}

// API 응답 타입
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: {
    [key: string]: T[];
    pagination: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  };
}

// 검색 관련 타입
export interface SearchFilters {
  name?: string;
  email?: string;
  phone?: string;
  gender?: string;
  ageMin?: number;
  ageMax?: number;
  province?: string;
  city?: string;
  district?: string;
  disabilityType?: string;
  disabilityGrade?: string;
  disabilityLevel?: string;
  educationLevel?: string;
  major?: string;
  industry?: string;
  employmentType?: string;
  hasWorkExperience?: boolean;
  preferredIndustry?: string;
  workType?: string;
  remoteWorkPossible?: boolean;
  salaryMin?: number;
  salaryMax?: number;
  skillType?: string;
  skillName?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

export interface FilterOptions {
  provinces: string[];
  cities: Record<string, string[]>;
  disabilityTypes: string[];
  educationLevels: string[];
  majors: string[];
  industries: string[];
  skills: Skill[];
}

// 통계 타입
export interface Statistics {
  total: number;
  genderDistribution: Array<{ gender: string; count: number }>;
  disabilityLevelDistribution: Array<{ disabilityLevel: string; count: number }>;
  locationDistribution: Array<{ province: string; count: number }>;
}

// 파일 업로드 타입
export interface UploadResult {
  totalRows: number;
  successCount: number;
  errorCount: number;
  parseErrors: Array<{
    row: number;
    data: any;
    error: string;
  }>;
  saveErrors: Array<{
    row: number;
    data: any;
    error: string;
  }>;
}

// 폼 데이터 타입
export interface JobSeekerFormData {
  jobSeeker: Partial<JobSeeker>;
  address?: Partial<Address>;
  disability?: Partial<Disability>;
  educations?: Partial<Education>[];
  workExperiences?: Partial<WorkExperience>[];
  jobPreference?: Partial<JobPreference>;
  skills?: Partial<Skill>[];
}

// 컴포넌트 props 타입
export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// 테이블 관련 타입
export interface TableColumn<T> {
  key: keyof T | string;
  header: string;
  accessor?: (item: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}

export interface SortConfig {
  key: string;
  direction: 'ASC' | 'DESC';
}
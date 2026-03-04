module.exports = (sequelize, DataTypes) => {
  const JobSeeker = sequelize.define('JobSeeker', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: '이름은 필수 입력 항목입니다.'
        },
        len: {
          args: [1, 100],
          msg: '이름은 1-100자 사이여야 합니다.'
        }
      }
    },
    birthDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'birth_date',
      validate: {
        isDate: {
          msg: '올바른 날짜 형식이 아닙니다.'
        },
        isBefore: {
          args: new Date().toISOString(),
          msg: '생년월일은 오늘 날짜보다 과거여야 합니다.'
        }
      }
    },
    gender: {
      type: DataTypes.ENUM('남성', '여성', '기타'),
      allowNull: true
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true,
      validate: {
        isPhoneNumber(value) {
          if (value && !/^\d{2,3}-\d{3,4}-\d{4}$/.test(value)) {
            throw new Error('올바른 전화번호 형식이 아닙니다. (예: 010-1234-5678)');
          }
        }
      }
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: true,
      validate: {
        isEmail: {
          msg: '올바른 이메일 형식이 아닙니다.'
        }
      }
    },
    profileImage: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'profile_image'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active'
    }
  }, {
    tableName: 'job_seekers',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        fields: ['name']
      },
      {
        fields: ['gender']
      },
      {
        fields: ['birth_date']
      },
      {
        fields: ['is_active']
      }
    ]
  });

  // Instance methods
  JobSeeker.prototype.getAge = function() {
    if (!this.birthDate) return null;
    const today = new Date();
    const birthDate = new Date(this.birthDate);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  JobSeeker.prototype.getAgeGroup = function() {
    const age = this.getAge();
    if (!age) return null;
    
    if (age < 20) return '10대';
    if (age < 30) return '20대';
    if (age < 40) return '30대';
    if (age < 50) return '40대';
    if (age < 60) return '50대';
    return '60대 이상';
  };

  return JobSeeker;
};
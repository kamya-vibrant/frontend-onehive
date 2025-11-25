import React from "react";

const PasswordValidator = ({ password = "", className = "" }) => {
  const validatePassword = (pwd) => {
    return {
      hasLowerUpper: /(?=.*[a-z])(?=.*[A-Z])/.test(pwd),
      hasNumberSymbol: /(?=.*[\d\W])/.test(pwd),
      hasMinLength: pwd.length >= 8
    };
  };

  const passwordValidation = validatePassword(password);

  return (
    <div className={`my-1 text-sm space-y-1 ${className}`}>
      <div className={`flex items-center gap-2 ${passwordValidation.hasLowerUpper ? 'text-green-600' : 'text-gray-500'}`}>
        <span>•</span>
        <span>Include both lower and upper case characters</span>
      </div>
      <div className={`flex items-center gap-2 ${passwordValidation.hasNumberSymbol ? 'text-green-600' : 'text-gray-500'}`}>
        <span>•</span>
        <span>Include at least one number or symbol</span>
      </div>
      <div className={`flex items-center gap-2 ${passwordValidation.hasMinLength ? 'text-green-600' : 'text-gray-500'}`}>
        <span>•</span>
        <span>Be at least 8 characters long</span>
      </div>
    </div>
  );
};

export default PasswordValidator;
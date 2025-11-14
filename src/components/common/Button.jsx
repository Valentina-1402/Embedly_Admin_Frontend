// Button.js
import React from 'react';
import PropTypes from 'prop-types';
import BtnLoading from '../../helper/BtnLoading';

const Button = ({ label, onClick, buttonStyle, disabled, icon, isLoading }) => {
  onClick;
  return (
    <button
      className={`button ${buttonStyle}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span>{icon}</span>
      <span>      {isLoading? <BtnLoading /> : label}</span>

    </button>
  );
};

Button.propTypes = {
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
  disabled: PropTypes.bool,
};

export default Button;

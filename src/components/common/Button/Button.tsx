import React from 'react';
import { Button as AntButton } from 'antd';
import type { ButtonProps as AntButtonProps } from 'antd';

type BaseButtonProps = Omit<AntButtonProps, 'type' | 'variant'>;

export interface ButtonProps extends BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  htmlType?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary',
  className = '',
  htmlType,
  children,
  ...props 
}) => {
  const variantClasses = {
    primary: 'bg-primary hover:bg-primary-dark text-white',
    secondary: 'bg-navy hover:bg-navy-dark text-white',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
  };

  // Map our variants to Ant Design's type prop
  const getAntType = () => {
    switch (variant) {
      case 'outline':
        return 'default';
      case 'primary':
      case 'secondary':
        return 'primary';
      default:
        return 'default';
    }
  };

  return (
    <AntButton
      {...props}
      htmlType={htmlType}
      type={getAntType()}
      className={`${variantClasses[variant]} ${className}`}
    >
      {children}
    </AntButton>
  );
};

export default Button; 
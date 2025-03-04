import React from 'react';
import { Input as AntInput } from 'antd';
import type { InputProps as AntInputProps, InputRef } from 'antd';

export interface InputProps extends AntInputProps {
  error?: string;
}

interface CompoundedComponent
  extends React.ForwardRefExoticComponent<InputProps & React.RefAttributes<InputRef>> {
  Password: typeof AntInput.Password;
}

const Input = React.forwardRef<InputRef, InputProps>(({ 
  error,
  className = '',
  ...props 
}, ref) => {
  return (
    <div className="w-full">
      <AntInput
        ref={ref}
        {...props}
        className={`w-full rounded-md ${error ? 'border-red-500' : ''} ${className}`}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}) as CompoundedComponent;

Input.Password = AntInput.Password;

export default Input; 
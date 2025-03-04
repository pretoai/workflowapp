import React from 'react';
import { Input, Select, DatePicker, Button, Upload } from 'antd';
import type { SelectProps } from 'antd';

export type FormElementType = 'text' | 'select' | 'date' | 'file' | 'button' | 'number' | 'email';

export interface ValidationRule {
  required?: boolean;
  pattern?: RegExp;
  message?: string;
  min?: number;
  max?: number;
}

export interface FormElementProps {
  type: FormElementType;
  label: string;
  name: string;
  value?: any;
  placeholder?: string;
  required?: boolean;
  options?: SelectProps['options'];
  onChange?: (value: any) => void;
  onButtonClick?: () => void;
  buttonText?: string;
  className?: string;
  error?: string;
  disabled?: boolean;
  rules?: ValidationRule[];
  showVerifyButton?: boolean;
}

const FormElement: React.FC<FormElementProps> = ({
  type,
  label,
  name,
  value,
  placeholder,
  required,
  options,
  onChange,
  onButtonClick,
  buttonText,
  className,
  error,
  disabled,
  rules = [],
  showVerifyButton
}) => {
  const validateInput = (value: any): string | undefined => {
    if (!rules.length) return undefined;

    for (const rule of rules) {
      if (rule.required && !value) {
        return rule.message || 'This field is required';
      }
      if (rule.pattern && value && !rule.pattern.test(value)) {
        return rule.message || 'Invalid format';
      }
      if (rule.min && value && value.length < rule.min) {
        return rule.message || `Minimum ${rule.min} characters required`;
      }
      if (rule.max && value && value.length > rule.max) {
        return rule.message || `Maximum ${rule.max} characters allowed`;
      }
    }
    return undefined;
  };

  const handleChange = (val: any) => {
    if (!validateInput(val)) {
      onChange?.(val);
    }
  };

  const renderInput = () => {
    switch (type) {
      case 'text':
      case 'email':
      case 'number':
        return (
          <div className="flex gap-2">
            <Input
              type={type}
              placeholder={placeholder}
              value={value}
              onChange={(e) => handleChange(e.target.value)}
              disabled={disabled}
              status={error ? 'error' : ''}
              className="w-full"
            />
            {showVerifyButton && (
              <Button
                type="primary"
                onClick={onButtonClick}
                className="bg-[#F59E0B] hover:bg-[#D97706] flex-shrink-0"
              >
                Verify
              </Button>
            )}
          </div>
        );
      case 'select':
        return (
          <Select
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            options={options}
            disabled={disabled}
            status={error ? 'error' : ''}
            style={{ 
              width: '100%',
            }}
            className="h-8 min-h-[32px]"
            dropdownStyle={{ 
              padding: '8px',
              borderRadius: '6px',
              minWidth: '200px',
              zIndex: 1050
            }}
            listHeight={256}
            optionFilterProp="label"
            showSearch
            allowClear
            size="large"
            getPopupContainer={(trigger) => trigger.parentNode}
            rootClassName="custom-select"
          />
        );
      case 'date':
        return (
          <DatePicker
            placeholder={placeholder}
            onChange={(date) => handleChange(date)}
            format="DD/MM/YYYY"
            disabled={disabled}
            className="w-full"
            status={error ? 'error' : ''}
          />
        );
      case 'file':
        return (
          <Upload>
            <Button>{buttonText || 'Choose file'}</Button>
          </Upload>
        );
      case 'button':
        return (
          <Button
            onClick={onButtonClick}
            disabled={disabled}
          >
            {buttonText}
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <div 
      className={`${className} w-full custom-form-element`} 
      style={{ 
        position: 'relative',
        zIndex: type === 'select' ? 1 : 'auto'
      }}
    >
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {renderInput()}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

export default FormElement; 
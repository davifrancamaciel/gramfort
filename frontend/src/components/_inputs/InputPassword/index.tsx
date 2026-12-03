import React from 'react';
import { Input, InputProps } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import Label from '../Label';

const { Password } = Input;

interface PropTypes extends InputProps {
  label?: string;
  tooltip?: string;
  description?: string;
}

const InputPassword: React.FC<PropTypes> = (props) => (
  <>
    {props.label && (
      <Label
        label={props.label}
        description={props.description}
        required={props.required}
      />
    )}
    <Password
      prefix={<LockOutlined className="site-form-item-icon" />}
      allowClear
      {...props}
    />
  </>
);

export default InputPassword;

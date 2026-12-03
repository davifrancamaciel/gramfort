import { Typography } from 'antd';
import React from 'react';
import Required from '../Required';
import Popover from '../Popover';

interface PropTypes {
  label?: string;
  required?: boolean;
  description?: string;
}

const Label: React.FC<PropTypes> = (props) => (
  <Typography.Title level={5} style={{ marginBottom: 0 }}>
    {props.label}{' '}
    <Popover title={props.label} description={props.description} />
    {props.required ? <Required /> : ' '}
    {props.children}
  </Typography.Title>
);

export default Label;

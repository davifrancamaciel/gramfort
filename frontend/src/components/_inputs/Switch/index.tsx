import React from 'react';
import { Switch as SwitchAnt, SwitchProps, Tooltip } from 'antd';
import Label from '../Label';

interface PropTypes extends SwitchProps {
  label?: string;
  title: string;
  tooltip?: string;
  description?: string;
}

const Switch: React.FC<PropTypes> = (props) => (
  <>
    {props.label && (
      <Label
        label={props.label}
        description={props.tooltip || props.description}
        required={false}
      />
    )}
    <Tooltip title={props.title}>
      <SwitchAnt defaultChecked {...props} />
    </Tooltip>
  </>
);

export default Switch;

import React, { ReactNode } from 'react';
import { Popover, PopoverProps } from 'antd';
import { systemColors } from '../../../utils/defaultValues';
import { InfoCircleOutlined } from '@ant-design/icons';

interface PropTypes extends PopoverProps {
  title?: string;
  description?: string;
  children?: ReactNode;
}

const PopoverComponent: React.FC<PropTypes> = (props) => {
  const createContent = (description: string) => {
    if (!description.includes('\n'))
      return (
        <div>
          <p>{description}</p>
        </div>
      );

    const array = description.split('\n');
    return (
      <div>
        {array.map((element) => (
          <p>{element}</p>
        ))}
      </div>
    );
  };

  return props.description ? (
    <Popover content={createContent(props.description!)} title={props.title}>
      {props.children ? (
        props.children
      ) : (
        <InfoCircleOutlined color={systemColors.BLUE} />
      )}
    </Popover>
  ) : props.children ? (
    <>{props.children}</>
  ) : (
    <></>
  );
};

export default PopoverComponent;

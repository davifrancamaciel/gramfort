import React, { useEffect, useState } from 'react';
import { Input } from 'antd';
import CharLimit from '../CharLimit';
import { TextAreaProps } from 'antd/lib/input/TextArea';
import Label from '../Label';

const { TextArea } = Input;

interface PropTypes extends TextAreaProps {
  label: string;
  description?: string;
}

const TextareaCustom: React.FC<PropTypes> = (props) => {
  const [value, setValue] = useState<any>();

  useEffect(() => {
    let newValue = props.value;
    const length = Number(props?.value?.toString().length);
    if (props.maxLength && length > props.maxLength) {
      newValue = props.value?.toString().slice(0, props.maxLength);
    }
    setValue(newValue);
  }, [props.value]);

  return (
    <>
      {props.label && (
        <Label
          label={props.label}
          description={props.description}
          required={props.required}
        >
          {props.maxLength && (
            <CharLimit
              maxLength={props.maxLength}
              length={Number(value?.toString().length)}
            />
          )}
        </Label>
      )}
      <TextArea
        rows={props.rows ? props.rows : 4}
        allowClear
        value={value}
        {...props}
      />
    </>
  );
};

export default TextareaCustom;

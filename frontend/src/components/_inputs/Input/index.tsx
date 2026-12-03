import React, { useEffect, useState } from 'react';
import { Input, InputProps } from 'antd';
import CharLimit from '../CharLimit';
import Label from '../Label';
interface PropTypes extends InputProps {
  label?: string;
  description?: string;
}

const InputCustom: React.FC<PropTypes> = (props) => {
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
      <Input allowClear value={value} {...props} />
    </>
  );
};

export default InputCustom;

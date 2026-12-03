import React from 'react';
import { DatePicker } from 'antd';
import { RangePickerDateProps } from 'antd/lib/date-picker/generatePicker';
import locale from 'antd/es/date-picker/locale/pt_BR';
import { Moment } from 'moment';
import 'moment/locale/pt-br';
import Label from '../Label';

const { RangePicker } = DatePicker;

interface PropTypes extends RangePickerDateProps<Moment> {
  label?: string;
  required?: boolean;
  description?: string;
}

const RangePickerComponent: React.FC<PropTypes> = (props) => {
  return (
    <>
      {props.label && (
        <Label
          label={props.label}
          description={props.description}
          required={props.required}
        />
      )}
      <RangePicker
        style={{ width: '100%' }}
        format="DD/MM/YYYY"
        locale={locale}
        {...props}
      />
    </>
  );
};

export default RangePickerComponent;

import React from 'react';
import { Link } from 'react-router-dom';
import { LoadingOutlined } from '@ant-design/icons';
import { CardPropTypes } from './interfaces';
import { Container } from './styles';
import Popover from 'components/_inputs/Popover';

const Card: React.FC<CardPropTypes> = (props) => {
  return (
    <Link to={props.url}>
      <Popover title={props.text} description={props.description}>
        <Container color={props.color}>
          <span>
            {props.loading ? (
              <LoadingOutlined />
            ) : props.value ? (
              props.value
            ) : (
              0
            )}
          </span>
          <div className="card-decription">
            <strong>{props.text}</strong>
            {props?.subText && <strong>{props.subText}</strong>}
          </div>
          <div className="card-icon">{props.icon}</div>
        </Container>
      </Popover>
    </Link>
  );
};

export default Card;

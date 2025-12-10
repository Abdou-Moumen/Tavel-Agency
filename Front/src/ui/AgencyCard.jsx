import styled from 'styled-components';
import Heading from './Heading';
import { useNavigate } from 'react-router-dom';

const CardComponant = styled.div`
  display: grid;
  justify-content: center;
  align-items: center;
  height: 200px;
  width: 200px;
  background: linear-gradient(to bottom right, var(--color-brand-700), var(--color-brand-500));
  color: white;
  border-radius: 10px;
  margin: 10px;
  word-wrap: break-word;
  text-align: center;
  padding: 10px;
  cursor: pointer;
`;

const Card = ({ name ,id }) => {
    const navigate = useNavigate();

    console.log(id);
  return <CardComponant onClick={()=>navigate(`/agencies/${id}`)} ><Heading as="h3">{name}</Heading></CardComponant>
}

export default Card;
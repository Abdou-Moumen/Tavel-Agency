import styled from 'styled-components';
import Card from './AgencyCard'

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
`;

const GridComponent = ({ agencies }) => {
  return (
    <Grid>
      {agencies.map((agencie) => <Card key={agencie.id} name={agencie.first_name} id={agencie.id} />)}
    </Grid>
  );
}

export default GridComponent;
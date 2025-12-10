import styled from "styled-components";
import HeaderMenu from "./HeaderMenu";
import UserAvatar from "../features/authentication/UserAvatar";
import { useGetUser } from "../features/authentication/useGetUser";



const StyledHeader = styled.header`
  background-color: var(--color-grey-0);
  padding: 1.2rem 4.8rem;
  border-bottom: 1px solid var(--color-grey-100);

  display: flex;
  align-items: center;
  gap: 2.4rem;
  justify-content: flex-end;
`;

function Header() {

  const {user} = useGetUser()
  //const userObj = JSON.parse(user);
  const {first_name,last_name,email} = user
  console.log(' i am on the header avatar ' , first_name , last_name , email);

  return (
  <StyledHeader> 
    <UserAvatar lastName={last_name} name={first_name}/>
    <HeaderMenu/>
    
  </StyledHeader>
  )
}

export default Header;

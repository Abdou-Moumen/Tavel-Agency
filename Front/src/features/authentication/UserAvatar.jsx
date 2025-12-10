import styled from "styled-components";
//import { useGetUser } from "./useGetUser";

const StyledUserAvatar = styled.div`
  display: flex;
  gap: 1.2rem;
  align-items: center;
  font-weight: 500;
  font-size: 1.4rem;
  color: var(--color-grey-600);
`;

// const Avatar = styled.img`
//   display: block;
//   width: 4rem;
//   width: 3.6rem;
//   aspect-ratio: 1;
//   object-fit: cover;
//   object-position: center;
//   border-radius: 50%;
//   outline: 2px solid var(--color-grey-100);
// `;

const AvatarWrapper = styled.div`
  width: ${props => props.size}rem;
  height: ${props => props.size}rem;
  border-radius: 50%;
  background-color: ${props => props.backgroundColor};
  color: ${props => props.color};
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
  font-size: ${props => props.size * 0.5}rem;
  outline: 2px solid var(--color-grey-100);
`;


const UserAvatar = ({ lastName,name, size = 4, backgroundColor = '#ccc', color = '#333' }) => {
  // const {user} = useGetUser()
  // const {first_name,last_name}=user
  const initials = name.split(' ').map(word => word.charAt(0).toUpperCase()).join('');


  return (
    <StyledUserAvatar>
      {/* <Avatar src="../../../public/vite.svg"  alt='user avatar'/> */}
      {/* <span>{`${first_name} ${last_name}`}</span> */}
      <AvatarWrapper size={size} backgroundColor={backgroundColor} color={color}>
      {initials}
    </AvatarWrapper>
      <span>{`${name} ${lastName}`}</span>
      
    </StyledUserAvatar>
  )
}

export default UserAvatar


import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { MdOutlineEmail } from "react-icons/md";
import { FaRegBuilding } from "react-icons/fa";
import { LuFolderClosed } from "react-icons/lu";
import {
  HiOutlineCalendarDays,
  HiOutlineHome,
  HiOutlineBriefcase,
  HiOutlineUsers,
} from "react-icons/hi2";
import ProtectedPath from "./ProtectedPath";
import ProtactedPathAgency from "./ProtactedPathAgency.jsx";
import ProtactedPathEmplyee from "./ProtactedPathEmplyee.jsx";
import { useTranslation } from 'react-i18next';

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const StyledNavLink = styled(NavLink)`
  &:link,
  &:visited {
    display: flex;
    align-items: center;
    gap: 1.2rem;

    color: var(--color-grey-600);
    font-size: 1.6rem;
    font-weight: 500;
    padding: 1.2rem 2.4rem;
    transition: all 0.3s;
  }

  /* This works because react-router places the active class on the active NavLink */
  &:hover,
  &:active,
  &.active:link,
  &.active:visited {
    color: var(--color-grey-800);
    background-color: var(--color-grey-50);
    border-radius: var(--border-radius-sm);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  &:hover svg,
  &:active svg,
  &.active:link svg,
  &.active:visited svg {
    color: var(--color-brand-600);
  }
`;

function MainNav() {
  const { t } = useTranslation();
  
  return (
    <nav>
      <NavList>
        <ProtectedPath>
          <li>
            <StyledNavLink to="/dashboard">
              <HiOutlineHome />
              <span>{t('Home')}</span>
            </StyledNavLink>
          </li>
        </ProtectedPath>
        <ProtactedPathEmplyee>
          <li>
            <StyledNavLink to="/orders">
              <HiOutlineCalendarDays />
              <span>{t('Orders')}</span>
            </StyledNavLink>
          </li>
        </ProtactedPathEmplyee>
        <ProtectedPath>
          <li>
            <StyledNavLink to="/users">
              <HiOutlineBriefcase />
              <span>{t('Users')}</span>
            </StyledNavLink>
          </li>
        </ProtectedPath>
        <ProtactedPathEmplyee>
          <li>
            <StyledNavLink to="/client">
              <HiOutlineUsers />
              <span>{t('Clients')}</span>
            </StyledNavLink>
          </li>
        </ProtactedPathEmplyee>
        <ProtactedPathAgency>
          <li>
            <StyledNavLink to="/emails">
              <MdOutlineEmail />
              <span>{t('Emails')}</span>
            </StyledNavLink>
          </li>
        </ProtactedPathAgency>
        <ProtectedPath>
          <li>
            <StyledNavLink to="/agencies">
              <FaRegBuilding />
              <span>{t('Agencies')}</span>
            </StyledNavLink>
          </li>
        </ProtectedPath>
        <ProtectedPath>
          <li>
            <StyledNavLink to="/archive">
              <LuFolderClosed />
              <span>{t('Archive')}</span>
            </StyledNavLink>
          </li>
        </ProtectedPath>
      </NavList>
    </nav>
  );
}

export default MainNav;

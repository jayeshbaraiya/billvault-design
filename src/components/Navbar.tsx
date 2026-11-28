import React from 'react';
import { Header, HeaderProps } from './Header';
export { Header } from './Header';
export type { HeaderProps } from './Header';
export { NAV_LINKS } from '../config/navigation';
export type { AppPage, NavLinkItem } from '../config/navigation';

export interface NavbarProps extends HeaderProps {}

/**
 * Navbar component alias pointing directly to the unified shared Header component.
 */
export const Navbar: React.FC<NavbarProps> = (props) => {
  return <Header {...props} />;
};

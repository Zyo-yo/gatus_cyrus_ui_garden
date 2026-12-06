import styled, { createGlobalStyle } from 'styled-components';
import { Text } from '../components/Text/Index';
import { Label } from '../components/Label/Index';
import { Button } from '../components/Button/Index';

export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }

  body {
    margin: 0;
    background: #f0f5ff;
    color: #10234b;
    font-family: "Times New Roman", Times, serif;
  }

  a {
    color: #174ab8;
    text-underline-offset: 4px;
  }

  a:hover { color: #4930b8; }

  a:focus-visible, button:focus-visible {
    outline: 3px solid #6545e8;
    outline-offset: 4px;
  }

  p, li { line-height: 1.75; }

  h1 {
    font-size: clamp(2.75rem, 7vw, 5.5rem);
    line-height: 1.05;
    letter-spacing: -0.04em;
  }

  h2 {
    font-size: clamp(1.6rem, 4vw, 2.2rem);
    line-height: 1.2;
  }

  img { max-width: 100%; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      transition: none !important;
      animation: none !important;
    }
  }
`;

export const PortfolioText = styled(Text).attrs({
  backgroundColor: '#eef3ff',
  textColor: '#20345b',
})`
  max-width: none;
  border-left: 3px solid #356bf1;
`;

export const PortfolioLabel = styled(Label).attrs({
  backgroundColor: '#e9eaff',
  textColor: '#34277d',
})`
  font-size: 0.95rem;
  letter-spacing: 0.03em;
`;

export const PortfolioButton = styled(Button).attrs({
  backgroundColor: '#2057d4',
  textColor: '#ffffff',
})`
  box-shadow: 0 6px 16px #184bb522;
  &:hover:not(:disabled) {
    background-color: #183fa4;
  }
`;

export const Header = styled.header`
  border-top: 5px solid #4160e8;
  border-bottom: 1px solid #d3def4;
  background: #ffffff;
`;

export const HeaderContent = styled.div`
  max-width: 1160px;
  margin: auto;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;

  .name {
    color: #10234b;
    font-weight: 800;
    font-size: clamp(1.6rem, 3vw, 2rem);
    display: inline-flex;
    align-items: center;
    gap: 12px;

    img {
      display: block;
      width: 56px;
      height: 56px;
      object-fit: contain;
      flex-shrink: 0;
    }
    text-decoration: none;
  }
`;

export const Navigation = styled.nav`
  font-size: 1.15rem;
  font-weight: 600;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 8px 14px;
    border-radius: 8px;
    color: #20345b;
    text-decoration: none;
    transition: background-color 150ms ease;
  }

  a:hover {
    background: #edf2ff;
  }

  a[aria-current='page'] {
    background: #2057d4;
    color: #ffffff;
  }
`;

export const Main = styled.main`
  max-width: 1160px;
  min-height: 75vh;
  margin: auto;
  padding: 56px 24px 80px;

  h1 {
    margin: 24px 0;
  }

  > section {
    margin-top: 40px;
  }

  .intro {
    max-width: 70ch;
    font-size: 1.2rem;
    color: #344769;
  }

  @media (max-width: 480px) {
    padding: 32px 16px 48px;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  align-items: start;

  > * {
    min-width: 0;
  }

  article {
    max-width: none;
    height: 100%;
    border-color: #cbd8f2;
    box-shadow: 0 8px 24px #10234b08;
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const Panel = styled.section`
  padding: 28px;
  border: 1px solid #d1dcf2;
  border-top: 3px solid #4968dc;
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0 8px 24px #10234b06;

  h2 {
    margin-top: 0;
  }
  p {
    color: #344769;
  }

  @media (max-width: 480px) {
    padding: 20px;
  }
`;

export const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  padding: 0;

  li {
    padding: 4px 10px;
    color: #283e7a;
    background: #edf1ff;
    border: 1px solid #d9e1fa;
    border-radius: 6px;
    font-size: 0.95rem;
  }
`;

export const Footer = styled.footer`
  padding: 32px 24px;
  text-align: center;
  background: #0c2048;
  color: #ffffff;

  a {
    color: #c7ddff;
  }
  a:hover {
    color: #ffffff;
  }
`;

export const SkipLink = styled.a`
  position: absolute;
  left: 16px;
  top: -100px;
  padding: 12px;
  background: #ffffff;
  z-index: 10;

  &:focus {
    top: 12px;
  }
`;

export const ProjectGrid = styled(Grid)`
  article > img {
    height: 260px;
    aspect-ratio: auto;
    object-fit: contain;
    background: #edf2fc;
  }

  @media (max-width: 480px) {
    article > img {
      height: 200px;
    }
  }
`;

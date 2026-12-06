import { projects } from './portfolio/projects';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('shows basic information and navigation', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Hi, I’m Cyrus.' })).toBeVisible();
  expect(
    screen.getByRole('navigation', { name: 'Main navigation' }),
  ).toBeVisible();
});

test('opens the Work page and shows project links', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Explore my work' }));
  expect(screen.getByRole('heading', { name: 'Work' })).toBeVisible();
  expect(
    screen.getAllByRole('link', { name: 'View project on GitHub' }),
  ).toHaveLength(projects.length);
});

test('opens developer setup from navigation', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Developer Setup' }));
  expect(screen.getByRole('heading', { name: 'VS Code' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Terminal' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Editor font' })).toBeVisible();
});

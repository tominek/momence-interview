import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ConversionsPage', () => {
  render(<App />);
  expect(screen.getByText(/Convert CZK/i)).toBeInTheDocument();
});

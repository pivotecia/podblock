// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders podblock title', () => {
    render(<App />);
    const titleElement = screen.getByText(/podblock/i);
    expect(titleElement).toBeInTheDocument();
});

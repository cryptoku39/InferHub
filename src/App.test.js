// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders InferHub title', () => {
    render(<App />);
    const titleElement = screen.getByText(/InferHub/i);
    expect(titleElement).toBeInTheDocument();
});

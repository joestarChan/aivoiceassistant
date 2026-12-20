// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders aivoiceassistant title', () => {
    render(<App />);
    const titleElement = screen.getByText(/aivoiceassistant/i);
    expect(titleElement).toBeInTheDocument();
});

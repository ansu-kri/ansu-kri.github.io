import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import App from './App';
import ThemeContextProvider from './ThemeContext/ThemeContextProvider';

test('renders the portfolio name', () => {
  render(
    <ChakraProvider>
      <ThemeContextProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeContextProvider>
    </ChakraProvider>
  );
  expect(screen.getByRole('heading', { name: /Ansu Kumari/i })).toBeInTheDocument();
});

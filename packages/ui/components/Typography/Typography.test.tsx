import react from 'react';
import { render, screen } from '@testing-library/react';
import Typography from './Typography';

describe('packages', () => {
  describe('ui', () => {
    it('should renders typography component with default props', () => {
      render(
        <Typography
          text="Default Text"
          font="font-sans"
          fontWeight="font-normal"
          color="text-gray-700"
          fontFamily="font-sans"
        />,
      );
      const typographyElement = screen.getByText('Default Text');
      expect(typographyElement).toBeInTheDocument();
      expect(typographyElement).toHaveClass('font-sans font-normal text-gray-700');
    });

    it('renders Typography component with custom text and styles', () => {
      render(
        <Typography
          text="Custom Text"
          font="font-serif"
          fontWeight="font-bold"
          color="text-blue-500"
          fontFamily="font-serif"
        />,
      );
      const typographyElement = screen.getByText('Custom Text');
      expect(typographyElement).toBeInTheDocument();
      expect(typographyElement).toHaveClass('font-serif font-bold text-blue-500');
    });

    it('renders with dark mode styles', () => {
      render(
        <Typography
          text="Dark Mode Text"
          font="font-serif"
          fontWeight="font-normal"
          color="text-gray-800"
          fontFamily="font-serif"
        />,
      );
      const typographyElement = screen.getByText('Dark Mode Text');
      expect(typographyElement).toBeInTheDocument();
      expect(typographyElement).toHaveClass('font-serif font-normal text-gray-800 dark:text-white');
    });

    it('should render with different font family', () => {
      render(
        <Typography
          text="Different Font Family"
          font="font-mono"
          fontWeight="font-normal"
          color="text-gray-900"
          fontFamily="font-mono"
        />,
      );
      const typographyElement = screen.getByText('Different Font Family');
      expect(typographyElement).toBeInTheDocument();
      expect(typographyElement).toHaveClass('font-mono font-normal text-gray-900');
    });
  });
});

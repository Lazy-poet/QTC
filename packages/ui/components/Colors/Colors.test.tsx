import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom'
import Colors from './Colors';

describe('packages', () => {
  describe('ui', () => {
    it('renders button with default props', () => {
      const defaultProps = {
        color: 'text-white',
        backgroundColor: 'bg-blue-500',
      };

      const { getByText } = render(<Colors {...defaultProps} />);
      const buttonElement = getByText('Button');

      expect(buttonElement).toBeInTheDocument();
      expect(buttonElement).toHaveClass('text-white');
      expect(buttonElement).toHaveClass('bg-blue-500');
    });

    it('renders button with different color and background', () => {
      const customProps = {
        color: 'text-gray-800',
        backgroundColor: 'bg-yellow-300',
      };

      const { getByText } = render(<Colors {...customProps} />);
      const buttonElement = getByText('Button');

      expect(buttonElement).toBeInTheDocument();
      expect(buttonElement).toHaveClass('text-gray-800');
      expect(buttonElement).toHaveClass('bg-yellow-300');
    });
    it('renders button with default text "Button"', () => {
      const { getByText } = render(<Colors color="text-black" backgroundColor="bg-gray-300" />);
      const buttonElement = getByText('Button');

      expect(buttonElement).toBeInTheDocument();
    });
  });
});

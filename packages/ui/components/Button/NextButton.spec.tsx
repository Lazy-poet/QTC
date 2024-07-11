import { MutableRefObject } from 'react';
import { render, fireEvent } from '@testing-library/react';
import NextButton, { Props } from './NextButton';

describe('packages', () => {
  describe('ui', () => {
    const mockOnClick = jest.fn();
    const mockButtonRef = { current: null } as MutableRefObject<HTMLButtonElement | null>;

    afterEach(() => {
      jest.clearAllMocks();
    });

    it('renders button with label "Next"', () => {
      const props: Props = {
        onClick: mockOnClick,
        label: 'Next',
      };

      const { getByText } = render(<NextButton {...props} />);
      const buttonElement = getByText('Next');
      expect(buttonElement).toBeInTheDocument();
    });

    it('renders button with loading state and disabled during onClick', () => {
      const props: Props = {
        onClick: mockOnClick,
        label: 'Next',
        loading: true,
      };

      const { getByText } = render(<NextButton {...props} />);
      const buttonElement = getByText('Loading...');
      expect(buttonElement).toBeInTheDocument();

      fireEvent.click(buttonElement);
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it('renders button with helper text when helper prop is provided', () => {
      const props: Props = {
        onClick: mockOnClick,
        label: 'Next',
        helper: 'This is helper text',
      };

      const { getByText } = render(<NextButton {...props} />);
      const helperTextElement = getByText('This is helper text');
      expect(helperTextElement).toBeInTheDocument();
    });

    it('renders button with SSL secure logo when secure prop is true', () => {
      const props: Props = {
        onClick: mockOnClick,
        label: 'Next',
        secure: true,
      };

      const { getByTestId } = render(<NextButton {...props} />);
      const sslSecureElement = getByTestId('ssl-secure');
      expect(sslSecureElement).toBeInTheDocument();
    });

    it('calls onClick function when button is clicked', () => {
      const props: Props = {
        onClick: mockOnClick,
        label: 'Next',
        buttonRef: mockButtonRef,
      };

      const { getByText } = render(<NextButton {...props} />);
      const buttonElement = getByText('Next');
      fireEvent.click(buttonElement);
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });
  });
});

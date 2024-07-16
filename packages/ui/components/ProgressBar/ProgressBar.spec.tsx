import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/';
import ProgressBar, { Props } from './ProgressBar';

describe('packages', () => {
  describe('ui', () => {
    const mockGoToPrevStep = jest.fn();

    it('renders with provided value and does not hide when hide prop is false', () => {
      const props: Props = {
        value: 50,
        goToPrevStep: mockGoToPrevStep,
        hide: false,
      };

      const { getByTestId, getByText } = render(<ProgressBar {...props} />);

      const progressBarElement = getByTestId('progress-bar');
      expect(progressBarElement).toBeInTheDocument();

      const backButton = getByText('Go back');
      expect(backButton).toBeInTheDocument();

      fireEvent.click(backButton);
      expect(mockGoToPrevStep).toHaveBeenCalledTimes(1);

      const completionText = getByText('50% completed');
      expect(completionText).toBeInTheDocument();
    });

    it('clamps value to between 0 and 100', () => {
      const props: Props = {
        value: 120,
        goToPrevStep: mockGoToPrevStep,
        hide: false,
      };

      const { getByText } = render(<ProgressBar {...props} />);

      const completionText = getByText('100% completed');
      expect(completionText).toBeInTheDocument();
    });
    it('clamps value to 0 when negative value is provided', () => {
      const props: Props = {
        value: -10,
        goToPrevStep: mockGoToPrevStep,
        hide: false,
      };

      const { getByText } = render(<ProgressBar {...props} />);

      const completionText = getByText('0% completed');
      expect(completionText).toBeInTheDocument();
    });
    it('renders with minimum value (0%)', () => {
      const props: Props = {
        value: 0,
        goToPrevStep: mockGoToPrevStep,
        hide: false,
      };

      const { getByText } = render(<ProgressBar {...props} />);

      const completionText = getByText('0% completed');
      expect(completionText).toBeInTheDocument();
    });
  });
});

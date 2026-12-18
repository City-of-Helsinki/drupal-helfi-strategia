import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SearchContainer } from '../../containers/SearchContainer';
import { TestProvider } from '../../testutils/TestProvider';

vi.mock('swr/immutable', () => ({
  default: () => ({ data: undefined, isLoading: true, isValidating: false }),
}));

describe('SearchContainer.tsx', () => {
  it('Renders the form and the loading placeholder before initialization', () => {
    const { container } = render(
      <TestProvider initialValues={[]}>
        <SearchContainer />
      </TestProvider>,
    );

    // jsdom does not map the <search> element to the search role yet.
    expect(container.querySelector('search > form')).toBeTruthy();
    expect(screen.getByText('Search results are loading')).toBeTruthy();
  });
});

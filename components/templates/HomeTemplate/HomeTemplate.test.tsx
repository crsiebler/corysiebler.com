import { cleanup, render } from '@testing-library/react';
import { afterEach, beforeAll, expect, test } from 'vitest';
import { HomeTemplate } from './HomeTemplate';
import { emailUrl } from '@/constants/contact';
import { ResumeHeroSection } from '@/templates/ResumeTemplate/ResumeHeroSection/ResumeHeroSection';

beforeAll(() => {
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME = 'mock-cloud-name';
});
afterEach(cleanup);

test('primary links share one destination per screen', () => {
  const { container, rerender } = render(<HomeTemplate />);
  function destinations() {
    return new Set(
      Array.from(
        container.querySelectorAll('[data-variant="primary"]'),
        (link) => link.getAttribute('href'),
      ),
    );
  }
  expect(destinations()).toEqual(new Set([emailUrl]));
  rerender(<ResumeHeroSection />);
  expect([...destinations()]).toEqual([
    expect.stringMatching(/^https:\/\/docs.google.com\//),
  ]);
});

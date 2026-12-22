import React from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import RaiseProblemPage from '../src/app/raise/page';

vi.mock('@/store/useAppStore', () => ({
  useAppStore: () => ({
    language: 'en', user: null, administrativeAreas: [],
    loadAdministrativeAreas: vi.fn(), showToast: vi.fn(),
  }),
}));

const original = Object.getOwnPropertyDescriptor(navigator, 'geolocation');

afterEach(() => {
  cleanup();
  if (original) Object.defineProperty(navigator, 'geolocation', original);
  else Reflect.deleteProperty(navigator, 'geolocation');
});

function locate(getCurrentPosition?: Geolocation['getCurrentPosition']) {
  Object.defineProperty(navigator, 'geolocation', {
    configurable: true, value: getCurrentPosition ? { getCurrentPosition } : undefined,
  });
  render(<RaiseProblemPage />);
  fireEvent.click(screen.getByText('Auto-Detect Current GPS Coordinates'));
}

it('marks only device coordinates as verified', () => {
  locate((success) => success({ coords: { latitude: 23.12, longitude: 85.45 } } as GeolocationPosition));
  expect(screen.getByText('Verified On-Device')).toBeInTheDocument();
  expect(screen.getByText(/23\.1200° N, 85\.4500° E/)).toBeInTheDocument();
});

it.each(['denied', 'unavailable'])('labels fallback coordinates when GPS is %s', (reason) => {
  locate(reason === 'denied' ? (_, fail) => fail?.({ code: 1 } as GeolocationPositionError) : undefined);
  expect(screen.queryByText('Verified On-Device')).not.toBeInTheDocument();
  expect(screen.getByText('Sample coordinates:')).toBeInTheDocument();
  expect(screen.getByText('Auto-Detect Current GPS Coordinates')).toBeEnabled();
});

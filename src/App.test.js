import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

jest.mock('./map', () => () => <div>map</div>);
jest.mock('react-dotenv', () => ({ WEATHER_API: 'test-key' }), { virtual: true });

function mockFetch(ok, body) {
  global.fetch = jest.fn(() => Promise.resolve({ ok, json: () => Promise.resolve(body) }));
}

beforeEach(() => {
  // pretend the user blocked location so tests only use the search box
  global.navigator.geolocation = { getCurrentPosition: (success, fail) => fail() };
});

test('shows a message when location is blocked', () => {
  render(<App />);
  expect(screen.getByText(/location access was blocked/i)).toBeInTheDocument();
});

test('shows the weather for a city', async () => {
  mockFetch(true, { name: 'Oshawa', main: { temp: -3.4 }, weather: [{ description: 'light snow', icon: '13d' }] });
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/city location/i), { target: { value: 'Oshawa' } });
  fireEvent.click(screen.getByText(/get weather info/i));

  expect(await screen.findByText('Oshawa')).toBeInTheDocument();
  expect(screen.getByText('light snow')).toBeInTheDocument();
  expect(screen.getByAltText('light snow').src).toMatch(/^https:/);
  expect(global.fetch.mock.calls[0][0]).toContain('units=metric');
});

test('shows an error for a city that does not exist', async () => {
  mockFetch(false, { message: 'city not found' });
  render(<App />);
  fireEvent.change(screen.getByPlaceholderText(/city location/i), { target: { value: 'asdfgh' } });
  fireEvent.click(screen.getByText(/get weather info/i));

  expect(await screen.findByText(/city not found/i)).toBeInTheDocument();
});

import { render } from '@testing-library/react';
import App from './App';
jest.mock('react-dotenv', () => ({ WEATHER_API: 'k', MAP_API: 'k' }), { virtual: true });
test('page renders with the real map component', () => {
  global.navigator.geolocation = { getCurrentPosition: () => {} };
  render(<App />);
});

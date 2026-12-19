/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

import {screen, render} from '@testing-library/react-native'

import { Product } from '../src/features/products/domain/entities/Product';

// describe('Screen should load', () => {
//   it("loading should load", () => {

//     render(
//       <Product products={[]}
//       loader={true}
//       error={null}
//       />
//     )

//     expect(screen.getByTestId('loader')).toBeTruthy();
//   })
// })

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});

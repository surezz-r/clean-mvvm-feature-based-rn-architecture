import { configureStore } from '@reduxjs/toolkit';
import { addToCart } from '../../features/cart/presentation/redux/cartSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

import { useReducer } from 'react';

const checkReducer = (state: number, actoin: string) => {
    switch(actoin) {
        case 'add':  {

            break;
        }
        case 'remove': {
break;
        }
        default: 
        return state
    }
}
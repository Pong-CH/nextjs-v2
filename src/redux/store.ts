



import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from './features/counter/counterSlide'
import { cartSlice } from './features/cart/cardSlice'
import { ecommerceApi } from './services/ecommerce'
import { productDataTableApi } from './services/productDataTable'


export const makeStore = () => {
    return configureStore({
        reducer: {
            [counterSlice.reducerPath]: counterSlice.reducer,
            [cartSlice.reducerPath] : cartSlice.reducer,
            [ecommerceApi.reducerPath]: ecommerceApi.reducer,
            [productDataTableApi.reducerPath]: productDataTableApi.reducer,
        },
        // middleware
         middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
        ecommerceApi.middleware,
        productDataTableApi.middleware
    ),
    })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']

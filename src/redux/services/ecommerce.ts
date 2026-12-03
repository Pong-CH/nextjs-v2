import { title } from 'process';

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface Product {
    id: number;
    title: string;
    price: number;
    thumbnail: string;
}

export interface ProductResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}

export const ecommerceApi = createApi({
    reducerPath: "ecommerceApi",

    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_DUMMY_BASE_URL,
    }),

    endpoints: (builder) => ({
        //get,post,put,delete
        // get all products
        getAllProducts: builder.query<ProductResponse, {limit: number; skip: number}>({
            query: ({limit, skip}) => `/products?limit=${limit}&skip=${skip}`,
        }),
        getSingleProductById: builder.query<Product, number>({
            query: (id) => ({
                url: `/products/${id}`
            }),

        }),
        addNewProduct: builder.mutation<undefined, {title: string}>({
            query: ({title}) => ({
                url: `/products/add`,
                method: 'POST',
                // headers: {
                //     'Content-Type' : 'application/json',
                // },
                body: title
            })
        }),
        updateExistingProductById: builder.mutation<undefined, {id: number, title: string}>({
             query: ({id, title}) => ({
                url: `/products/${id}`,
                method: 'PUT',
                // headers: {
                //     'Content-Type' : 'application/json',
                // },
                body: title
            })
        }),

        deleteExistingProductById: builder.mutation<undefined, {id: number}>({
             query: ({id}) => ({
                url: `/products/${id}`,
                method: 'DELETE',
                // headers: {
                //     'Content-Type' : 'application/json',
                // }
            })
        })

    })

});


export const {
    useGetAllProductsQuery,
    useGetSingleProductByIdQuery,
    useAddNewProductMutation,
    useUpdateExistingProductByIdMutation,
    useDeleteExistingProductByIdMutation
} = ecommerceApi;

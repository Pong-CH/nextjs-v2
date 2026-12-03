import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productDataTableApi = createApi({
  reducerPath: "productDataTableApi",

  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_ISHOP_PRODUCT,
  }),

  endpoints: (builder) => ({
  getProducts: builder.query<any, number>({
  query: (page) => `products?page=${page}&size=12`,
})
  }),
});

export const { useGetProductsQuery } = productDataTableApi;
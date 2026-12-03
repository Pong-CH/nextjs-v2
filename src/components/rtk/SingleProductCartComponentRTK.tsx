"use client"

import { useGetSingleProductByIdQuery } from "@/redux/services/ecommerce";

type ProductIdType = {
    id: number;
}

export default function SingleProductCartComponentRTK({id}:ProductIdType) {
    const {data, isLoading, isError} = useGetSingleProductByIdQuery(id)
  return (
       <div>
            Product ID: {id}
            <br />
            Product title: {data?.title}
        </div>
  )
}

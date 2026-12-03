
"use client";

import SingleProductCartComponentRTK from "@/components/rtk/SingleProductCartComponentRTK";
import { use } from "react";


export default function SingleProductPage({
    params,
}: {
    params: Promise<{ id: number }>;
}) {
    const { id } = use(params);


    return (
        <SingleProductCartComponentRTK id={id}/>
    );
}

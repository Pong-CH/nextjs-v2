"use client";
import {
  useAddNewProductMutation,
  useDeleteExistingProductByIdMutation,
  useGetAllProductsQuery,
  useUpdateExistingProductByIdMutation,
} from "@/redux/services/ecommerce";

export default function ProductCartListComponentRTK() {
  const { data, isLoading, isError } = useGetAllProductsQuery({
    limit : 5,
    skip : 1
  })


  // Add new product
 const [addNewProductRequest, { data: newProduct }] =
  useAddNewProductMutation();

  const handleAddNewProductRTK = () => addNewProductRequest({title:'New Iphone Release'});

  // update product by id
 const [updateExistingProductRequest, { data: updatedProduct }] =
  useUpdateExistingProductByIdMutation();

  const handleUpdateProductRTK = () => updateExistingProductRequest({
    id: 1,
    title: 'Relase Iphone update'
  });

  // delete  product by id
 const [deleteExistingProductRequest, { data: deltedProduct }] =
  useDeleteExistingProductByIdMutation();

  const handleDeleteProductRTK = () => deleteExistingProductRequest({
    id: 1
  });


  if (isLoading) return <p>Loading...</p>;

  if (isError) return <p>Error fetching products!</p>;

  return (
    <section className="container grid grid-cols-2 mx-auto gap-8 items-center">
      {/* get all product */}
      <div>
        {/* Header */}
        <div className="flex items-center mb-3 justify-between">
          <h2 className="text-[#191919] text-xl font-medium leading-[30px]">
            Products ({data?.products.length ?? 0})
          </h2>
        </div>

        {/* Products */}
        <div className="overflow-y-auto">
          {data?.products.map((product) => (
            <div key={product.id} className="flex gap-2 mb-6 items-center">
              <img
                width={120}
                height={100}
                src={product.thumbnail}
                alt={product.title}
                className="object-cover"
              />

              <div>
                <h3 className="w-[216px] text-[#191919] text-sm font-normal leading-[21px]">
                  {product.title}
                </h3>

                <p className="text-[#191919] text-sm font-semibold">
                  ${product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* button using mutation (create, update, delete) */}
      <section className="flex gap-5">

        {/* add New Proudct button */}
        <button className="border bg-blue-500 text-2xl p-5 text-white" onClick={handleAddNewProductRTK}>
          Add New Prouduct
        </button>


        {/*update existing product */}
        <button className="border bg-yellow-500 text-2xl p-5 text-white" onClick={handleUpdateProductRTK}>
          Update Existing Product
        </button>

        {/*update existing product */}
        <button className="border bg-red-500 text-2xl p-5 text-white" onClick={handleDeleteProductRTK}>
          Delete Existing Product
        </button>


      </section>
    </section>
  );
}

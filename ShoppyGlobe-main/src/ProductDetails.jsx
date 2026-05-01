import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductDetails() {
    const [productDetails, setProductDetails] = useState();

    // gets product id from URL
    const params = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    console.log(params);

    // fetch product details from API
    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${params.id}`)
            .then(response => response.json())
            .then(data => {
                // Store the fetched data in the component’s state. 
                setProductDetails(data)
            }).catch(error => {
                console.log(error)
            });
    }, [])

    return (
        // product details container
        <div className="flex flex-col p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl m-5 gap-4 shadow-lg">
            <h1 className="text-3xl font-bold text-gray-800 border-l-4 border-blue-600 pl-4">Product Details:</h1>
            <div className="lg:flex bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
                <img src={productDetails?.image} alt={productDetails?.title} className="sm:size-1/10 md:size-1/7 lg:size-1/10 m-4 rounded-xl object-contain bg-gray-50 p-4" />
                <div className="lg:p-5 lg:text-xl">
                    <h1 className="text-xl font-bold lg:text-2xl lg:my-5 text-gray-800">{productDetails?.title}</h1>
                    <p className="text-gray-600 leading-relaxed"> <i>{productDetails?.description}</i></p>
                    <p className="text-2xl text-green-600 font-bold mt-3"> <b>Price: Rs.{productDetails?.price}</b></p>
                    <div className="flex flex-wrap gap-4 mt-3 text-gray-700">
                        <p className="bg-gray-100 px-3 py-1 rounded-full text-sm"> Category: <b>{productDetails?.category}</b></p>
                        <p className="bg-yellow-100 px-3 py-1 rounded-full text-sm"> Rating: <b>{productDetails?.rating?.rate}⭐</b></p>
                    </div>
                </div>
            </div>


            {/* add id to redux slice */}
            <button onClick={() => dispatch(addToCart(product))} className="btn bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-6 py-2 rounded-xl text-white font-semibold shadow-md transition-all duration-200 w-full sm:w-auto">Add to Cart</button>
            {/* go back button navigates to previous page */}
            <button onClick={() => navigate(-1)} className="btn mt-2 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 px-6 py-2 rounded-xl text-white font-semibold shadow-md transition-all duration-200 w-full sm:w-auto">Go Back</button>
        </div>
    )
}
import { Link } from "react-router-dom"
import { useDispatch } from "react-redux"
import { addToCart, removeFromCart } from "./redux/cartSlice"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"

// ProductItem component and props to decide whether to show incart, buy button or not
export default function ProductItem({ id, inCart = false, buyBtn = true }) {
    const dispatch = useDispatch()
    const [product, setProduct] = useState({})

    // fetch product details from API, product id from props
    useEffect(() => {
        const product = fetch(`https://fakestoreapi.com/products/${id}`)
            .then(response => response.json())
            .then(data => {
                // Store the fetched data in the component’s state. 
                setProduct(data)
            }).catch(error => {
                console.log(error)
            });
    }, [])

    // dispatch addToCart action to add product to cart
    const handleAddToCart = () => {
        dispatch(addToCart({
            ...product,
            quantity: 1
        }))
        toast.success("Product added to cart")
    }

    // dispatch removeFromCart action to remove product from cart
    const handleRemoveFromCart = () => {
        dispatch(removeFromCart(product.id))
        toast.success("Product removed from cart")
    }

    return (
        <div className="m-5 p-5 bg-gradient-to-r from-white to-gray-50 rounded-2xl shadow-lg shadow-gray-300 hover:shadow-xl transition-all duration-300 gap-4 flex items-center border border-gray-100">
            <img src={product.image} alt={product.title} className="h-[10vh] px-4 object-contain" />
            <div className="flex-1">
                <h1 className="text-xl font-bold text-gray-800 line-clamp-1">{product.title}</h1>
                <p className="text-green-600 font-semibold text-lg mt-1">₹{product.price}</p>
                {/* <p>Ratings: {product.rating.rate} ⭐ </p> */}

            </div>
            <div className="flex gap-3 items-end ml-auto">
                {
                    inCart ?
                        <button onClick={handleRemoveFromCart} className="btn bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 px-5 py-2 rounded-xl text-white font-semibold shadow-md transition-all duration-200">Remove from Cart</button>
                        : <button onClick={handleAddToCart} className="btn bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-5 py-2 rounded-xl text-white font-semibold shadow-md transition-all duration-200">Add to Cart</button>
                }
                
                {/* buy button + navigate to place order page */}
                {buyBtn && <Link to={`/PlaceOrder/${product.id}`}><button className="btn bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 px-5 py-2 rounded-xl text-white font-semibold shadow-md transition-all duration-200">Buy Now</button></Link>}

                {/* link to product details page */}
                <Link to={`/ProductDetails/${product.id}`} className="text-md text-blue-600 font-semibold underline hover:text-blue-800 transition-colors duration-200">Product details →</Link>
            </div>
        </div>
    )
}
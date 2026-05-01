import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "./redux/cartSlice";
import { addToOrderedItemsSlice } from "./redux/OrderedItemsSlice";
import { toast } from "react-toastify";
import Modal from "react-modal";
Modal.setAppElement('#root');

export default function PlaceOrder() {
    const [product, setProduct] = useState(null); 
    const params = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [modalIsOpen, setModalIsOpen] = useState(false);

    const [formData, setFormData] = useState({
        id: params.id,
        deliveryAddress: '',
        paymentMethod: '',
        quantity: '1',
        userName: '',
        deliveryDate: '',
    });

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${params.id}`)
            .then(response => response.json())
            .then(data => {
                setProduct(data);
            }).catch(error => {
                console.log(error);
            });
    }, [params.id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        // This block makes sure quantity is minimum 1
        const parsedValuee = parseInt(value, 10);
        if (name === 'quantity') {
            const parsedValue = Math.max(1, parsedValuee || 1)
            setFormData((prev) => ({
                ...prev,
                [name]: parsedValue,
            }))
            return
        } else {

            // This block updates the form data as input changes
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    // called when form is submitted
    const handleSubmit = (e) => {
        e.preventDefault();

        // create final order object to pass to addToOrderedItemsSlice (redux)
        const finalOrder = {
            ...formData,
            productTitle: product.title,
            totalPrice: product.price * (parseInt(formData.quantity) || 1),
            status: "Ordered",
        };

        // addToOrderedItemsSlice to add order to orderedItemsSlice (redux)
        dispatch(addToOrderedItemsSlice(finalOrder));

        // remove item from cart after ordering successfully
        dispatch(removeFromCart(product.id));
        toast.success("Removed Item from Cart!")
        setModalIsOpen(true);
        toast("Order Placed Successfully!")
        // navigate("/Cart")
    };

    if (!product) {
        return <div className="p-10 text-center text-2xl">Loading Product Details...</div>;
    }

    return (
        <div className="flex flex-col p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl m-5 gap-4 shadow-lg">
            <h1 className="text-3xl font-bold text-gray-800 border-l-4 border-blue-600 pl-4 mb-2">Product Details:</h1>

            {/* product image and details before purchasing */}
            <div className="lg:flex bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 mb-6">
                <img src={product.image} alt={product.title} className="w-32 h-32 object-contain m-4 rounded-xl bg-gray-50 p-2" />
                <div className="lg:p-5 lg:text-xl">
                    <h1 className="text-xl font-bold lg:text-2xl text-gray-800">{product.title}</h1>
                    <p className="my-2 text-gray-600 leading-relaxed"><i>{product.description}</i></p>
                    <p className="text-2xl text-green-600 font-bold mt-2">Price: Rs.{product.price}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                        <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">Category: {product.category}</span>
                        <span className="bg-yellow-100 px-3 py-1 rounded-full text-sm text-gray-700">Rating: {product.rating?.rate}⭐</span>
                    </div>
                </div>
            </div>

            {/* buttons to add to cart or go back */}
            <div className="flex gap-4 mb-6">
                <button onClick={() => dispatch(addToCart(product))} className="btn bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-6 py-2 rounded-xl text-white font-semibold shadow-md transition-all duration-200">Add to Cart</button>
                <button onClick={() => navigate(-1)} className="btn bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 px-6 py-2 rounded-xl text-white font-semibold shadow-md transition-all duration-200">Go Back</button>
            </div>

            <div className="flex flex-col gap-3 p-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl shadow-lg">
                <h1 className="text-2xl font-bold text-green-800 mb-3 border-l-4 border-green-600 pl-3">Enter Delivery Details: *</h1>
                {/* form to enter delivery details */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" autoComplete="on">
                    <label className="flex flex-col font-semibold text-gray-700">
                        Delivery Address
                        <input name="deliveryAddress" type="text" placeholder="House No, Street, City" className="input mt-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" onChange={handleChange} required />
                    </label>

                    <label className="flex flex-col font-semibold text-gray-700">
                        Payment Method
                        <select name="paymentMethod" className="input mt-1 border border-gray-300 p-3 rounded-lg bg-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all cursor-pointer" onChange={handleChange} required>
                            <option value="">Select Payment</option>
                            <option value="COD">Cash on Delivery</option>
                            <option value="Card">Credit/Debit Card</option>
                            <option value="UPI">UPI</option>
                        </select>
                    </label>

                    <label className="flex flex-col font-semibold text-gray-700">
                        Quantity
                        <input name="quantity" type="number" placeholder="Minimum quantity is 1" className="input mt-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" onChange={handleChange} required />
                    </label>

                    <label className="flex flex-col font-semibold text-gray-700">
                        Your Full Name
                        <input name="userName" type="text" placeholder="Enter your name" className="input mt-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" onChange={handleChange} required />
                    </label>

                    <label className="flex flex-col font-semibold text-gray-700">
                        Preferred Delivery Date
                        <input name="deliveryDate" type="date" className="input mt-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" onChange={handleChange} required />
                    </label>

                    <button type="submit" className="btn bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-xl font-bold py-3 mt-4 rounded-xl shadow-md transition-all duration-200">
                        Confirm & Place Order
                    </button>
                </form>

                {/* Modal opens only after placing order with valid details */}
                <Modal
                    isOpen={modalIsOpen}
                    onRequestClose={() => setModalIsOpen(false)}
                    contentLabel="Example Modal"
                    className={'w-[90%] max-w-md bg-white rounded-2xl shadow-2xl fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 p-0 outline-none'}
                    overlayClassName={'fixed inset-0 bg-black bg-opacity-50'}
                >
                    <div className="flex flex-col gap-4">
                        <div className="bg-gradient-to-r from-green-600 to-green-700 p-5 rounded-t-2xl">
                            <h2 className="text-2xl font-bold text-white text-center">🎉 Order Placed Successfully!</h2>
                        </div>
                        <div className="p-6">
                            <p className="mb-2"><strong>Order ID:</strong> {formData.id}</p>
                            <p className="mb-2">Thank you for your order. Your order will be delivered to you on <strong className="text-green-700">{formData.deliveryDate}</strong>.</p>
                            <p className="mb-2">Our delivery agent will contact you soon.</p>
                            <p className="mb-4"><strong>Payment method:</strong> {formData.paymentMethod}</p>
                            <div className="flex gap-3 mt-4">
                                <button onClick={() => setModalIsOpen(false)} className="btn bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 px-4 py-2 rounded-lg text-white font-semibold">Close</button>
                                <button onClick={() => navigate("/Cart")} className="btn bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-4 py-2 rounded-lg text-white font-semibold">Go to Cart</button>
                            </div>
                        </div>
                    </div>
                </Modal>
            </div>
        </div>
    );
}
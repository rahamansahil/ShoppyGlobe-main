import ProductList from "./ProductList";

export default function Home() {
    return (
        <div>
            {/* welcome message */}
            <div>
                <h1 className='text-4xl font-extrabold text-blue-900 italic p-4'>Welcome Sahil !</h1>
                <p className='text-xl font-bold text-blue-900 italic px-4'> "Start exploring and save big!"</p>
            </div>
            {/* product list displayed in home*/}
            <ProductList />
        </div>
    )
}

const ProductCard = () => {
    return (
        <>

            <div className="card">
                <div className="card-header">
                    <h2 className="text-center">Royal Kundan Ring</h2></div>
                <div className="card-body">
                    <img className="img-fluid card-image" src="assets/ring5.jpg " alt="" />
                </div>
                <div className="card-footer">
                    <button className="btn btn-danger">Add to Cart</button>
                    <button className="btn btn-danger">View Product</button>
                </div>
            </div>

        </>
    )
}

export default ProductCard
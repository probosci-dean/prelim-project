function ProductCard({product}){
    const purchaseItem = () => {
        console.log(`Purchased ${product.name}!`);
        alert(`Purchased ${product.name}!`);
    };
    return(
        <div className="product-card">
         <img className="product-img" src={product.image} alt={product.name}></img>
             <div className="product-text">
                  <h1 className="product-name">{product.name}</h1>
                  <p className="product-price">{product.price}</p>
                  <p className="product-desc">{product.description}</p>
                  
        </div>
         <button className="btn" onClick={purchaseItem}>Buy Now</button>
        </div>

    )

}



export default ProductCard;
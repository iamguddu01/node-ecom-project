import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
const ProductList = () => {
    const [products, setProducts] = useState([]);
    const getProducts = async () => {
        let result = await fetch('http://localhost:4000/products', {
            headers: {
                authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        result = await result.json();
        setProducts(result)
    }
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getProducts()
    }, [])
    const deleteProduct = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            await fetch(`http://localhost:4000/product/${id}`, {
                method: 'delete',
                headers: {
                    authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
                }
            })
            getProducts()
        }
    }
    const searchHandle = async (e) => {
        let key = e.target.value
        if (key) {
            let result = await fetch(`http://localhost:4000/search/${key}`, {
                headers: {
                    authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
                }
            })
            result = await result.json()
            if (result) {
                setProducts(result);
            }
        } else {
            getProducts()
        }
    }

    return (
        <div className="productpage">
            <h1>Product List</h1>
            <input type="text" placeholder="Search Product" className="searchbar"
                onChange={searchHandle}
            />
            <ul>
                <li>S. No</li>
                <li>Name</li>
                <li>Price</li>
                <li>Category</li>
                <li>Company</li>
                <li>Operation</li>
            </ul>
            {
                products.length > 0 ? products.map((item, index) =>
                    <ul key={item._id}>
                        <li>{index + 1}</li>
                        <li>{item.name}</li>
                        <li>Rs. {item.price}</li>
                        <li>{item.category}</li>
                        <li>{item.company}</li>
                        <li><button onClick={() => deleteProduct(item._id)}>Delete</button>
                            <Link to={`/update/${item._id}`}> Update </Link></li>
                    </ul>
                )
                    : <h1>No Result Found</h1>
            }
        </div>
    )
}
export default ProductList;
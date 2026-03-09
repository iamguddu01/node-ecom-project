import React, { useState } from "react";
import { useNavigate } from 'react-router-dom'
const AddProduct = () => {
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [category, setCategory] = useState('')
    const [company, setCompany] = useState('')
    const [error, setError] = useState(false)
    const navigate = useNavigate()
    const addProduct = async () => {
        if (!name || !price || !category || !company) {
            setError(true)
            return false
        }
        const userId = JSON.parse(localStorage.getItem('user'))._id
        await fetch('http://localhost:4000/add-product', {
            method: 'post',
            body: JSON.stringify({ name, price, category, company, userId }),
            headers: {
                "Content-Type": "application/json",
                authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        })

        navigate('/')
    }
    return (
        <div className="addproduct">
            <h1>Add Product</h1>
            <input className="inputbox" type="text" placeholder="Enter product name" name="name" onChange={(e) => setName(e.target.value)} value={name} /> {error && !name && <span className="invalid-input">Enter valid name</span>}
            <input className="inputbox" type="text" placeholder="Enter price" name="price" onChange={(e) => setPrice(e.target.value)} value={price} /> {error && !price && <span className="invalid-input">Enter valid price</span>}
            <input className="inputbox" type="text" placeholder="Enter category" name="category" onChange={(e) => setCategory(e.target.value)} value={category} /> {error && !category && <span className="invalid-input">Enter valid category</span>}
            <input className="inputbox" type="text" placeholder="Enter company" name="company" onChange={(e) => setCompany(e.target.value)} value={company} /> {error && !company && <span className="invalid-input">Enter valid company</span>}
            <button onClick={addProduct}>Add Product</button>
        </div>
    )
}
export default AddProduct;
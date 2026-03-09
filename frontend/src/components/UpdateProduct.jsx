import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from 'react-router-dom'
const UpdateProduct = () => {
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [category, setCategory] = useState('')
    const [company, setCompany] = useState('')
    const params = useParams();
    const navigate = useNavigate()
    const getproductdetail = async () => {
        let result = await fetch(`http://localhost:4000/update/${params.id}`, {
            headers: {
                authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        })
        result = await result.json()
        setName(result.name)
        setPrice(result.price)
        setCategory(result.category)
        setCompany(result.company)

    }
    useEffect(() => {
        getproductdetail();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const updateproduct = async () => {
        await fetch(`http://localhost:4000/update/${params.id}`, {
            method: 'put',
            body: JSON.stringify({ name, price, category, company }),
            headers: {
                'Content-Type': 'application/json',
                authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        })
        navigate('/')
    }
    return (
        <div className="addproduct">
            <h1>Update Product</h1>
            <input className="inputbox" type="text" placeholder="Enter product name" name="name" value={name} onChange={(e) => { setName(e.target.value) }} />
            <input className="inputbox" type="text" placeholder="Enter price" name="price" value={price} onChange={(e) => { setPrice(e.target.value) }} />
            <input className="inputbox" type="text" placeholder="Enter category" name="category" value={category} onChange={(e) => { setCategory(e.target.value) }} />
            <input className="inputbox" type="text" placeholder="Enter company" name="company" value={company} onChange={(e) => { setCompany(e.target.value) }} />
            <button onClick={updateproduct}>Update Product</button>
        </div>
    )
}
export default UpdateProduct;

import React, { useState, useEffect } from 'react'
import './Api.css'

function Api() {

  const [users, setUsers] = useState([])
  const [products, setProducts] = useState([])

  // User API Fetch
  useEffect(() => {

    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => {
        setUsers(data)
      })
      .catch((error) => console.log(error))

  }, [])

  // Product API Fetch
  useEffect(() => {

    fetch('https://dummyjson.com/products')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.products)
      })
      .catch((error) => console.log(error))

  }, [])

  return (

    <div className="main">

      {/* User List */}

      <h1 className="heading">User List Application</h1>

      <div className="user-container">

        {users.map((user) => (

          <div className="user-card" key={user.id}>

            <h2>{user.name}</h2>

            <p><b>Email:</b> {user.email}</p>

            <p><b>Phone:</b> {user.phone}</p>

          </div>

        ))}

      </div>


      {/* Product List */}

      <h1 className="heading">Product List Application</h1>

      <div className="product-container">

        {products.map((product) => (

          <div className="product-card" key={product.id}>

            <img
              src={product.thumbnail}
              alt={product.title}
            />

            <h3>{product.title}</h3>

            <p className="price">
              Price: ${product.price}
            </p>

            <p className="rating">
              ⭐ Rating: {product.rating}
            </p>

          </div>

        ))}

      </div>

    </div>

  )

}

export default Api

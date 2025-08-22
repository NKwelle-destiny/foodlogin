import React from "react";
import { useState } from "react";
import './Cart.css';
import KMC from './images/KMC.png';
import wangis from './images/wangis.jpeg';
import bierut from './images/bierut.jpeg';
import foodhuh from './images/foodhub.png';
import myway from './images/myway.jpeg';
import Sparkland from './images/sparkland.jpeg';
import delice from './images/delice.png';
import njieforbi from './images/njieforbi.jpeg';
import people1 from './images/people1.png';
import people2 from './images/people2.png';
import people3 from './images/people3.png';
import people4 from './images/people4.png';
import people5 from './images/people5.png';
import people6 from './images/people6.png';
import { useNavigate } from "react-router-dom";

const Cart = () => {
    const navigate =useNavigate();
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Apple', quantity: 0 },
    { id: 2, name: 'Banana', quantity: 0 },
    {id: 3,name:'juice',quantity: 0 },
  ]);

  const addItem = (itemName) => {
    const existingItem = cartItems.find(item => item.name === itemName);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.name === itemName ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, { id: Date.now(), name: itemName, quantity: 1 }]);
    }
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>
      <ul className="list-group">
        {cartItems.map(item => (
          <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
            {item.name} (x{item.quantity})

            <div>
                            <button className="btn btn-sm btn-success me-2" onClick={() => addItem(item.name)}>
                <i className="bi bi-plus"></i>
              </button>
              <button className="btn btn-sm btn-danger" onClick={() => removeItem(item.id)}>
                <i className="bi bi-dash"></i>
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4">
        <h5>Add New Item</h5>
        <button className="btn btn-primary me-2" onClick={() => addItem('Orange')}>Add Orange</button>
        <button className="btn btn-primary" onClick={() => addItem('Mango')}>Add Mango</button>
      </div>
    </div>
  );
};

export default Cart;

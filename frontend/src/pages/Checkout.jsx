import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import axios from '../api/axios';

const Checkout = () => {
    const navigate = useNavigate();
    const { cart, getCartTotal, clearCart } = useCart();
    const [formData, setFormData] = useState({
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const orderData = {
            orderItems: cart.items.map(item => ({
                product: item.product._id,
                name: item.product.name,
                quantity: item.quantity,
                price: item.product.price,
                image: item.product.images[0]
            })),
            shippingAddress: formData,
            paymentMethod: 'Card',
            itemsPrice: getCartTotal(),
            shippingPrice: getCartTotal() > 50 ? 0 : 9.99,
            taxPrice: getCartTotal() * 0.1,
            totalPrice: getCartTotal() + (getCartTotal() > 50 ? 0 : 9.99) + getCartTotal() * 0.1
        };

        try {
            const response = await axios.post('/orders', orderData);
            await axios.put(`/orders/${response.data._id}/pay`, { id: 'MOCK_PAYMENT', status: 'COMPLETED' });
            await clearCart();
            alert('Order placed successfully!');
            navigate('/profile');
        } catch (error) {
            alert('Error placing order: ' + error.response?.data?.message);
        }
    };

    return (
        <div className="container py-lg">
            <h1>Checkout</h1>
            <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '2rem auto' }}>
                <div className="form-group">
                    <label className="form-label">Street</label>
                    <input className="form-input" required onChange={(e) => setFormData({ ...formData, street: e.target.value })} />
                </div>
                <div className="form-group">
                    <label className="form-label">City</label>
                    <input className="form-input" required onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
                </div>
                <div className="form-group">
                    <label className="form-label">State</label>
                    <input className="form-input" required onChange={(e) => setFormData({ ...formData, state: e.target.value })} />
                </div>
                <div className="form-group">
                    <label className="form-label">Zip Code</label>
                    <input className="form-input" required onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })} />
                </div>
                <div className="form-group">
                    <label className="form-label">Country</label>
                    <input className="form-input" required onChange={(e) => setFormData({ ...formData, country: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-primary btn-full">Place Order</button>
            </form>
        </div>
    );
};

export default Checkout;

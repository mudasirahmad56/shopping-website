import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from '../api/axios';

const Profile = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await axios.get('/orders');
                setOrders(response.data);
            } catch (error) {
                console.error('Error fetching orders:', error);
            }
        };
        if (user) fetchOrders();
    }, [user]);

    if (!user) return <div className="container py-xl"><h2>Please log in</h2></div>;

    return (
        <div className="container py-lg">
            <h1>My Profile</h1>
            <div style={{ marginTop: '2rem' }}>
                <h3>Account Information</h3>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
            </div>
            <div style={{ marginTop: '3rem' }}>
                <h3>Order History ({orders.length})</h3>
                {orders.map(order => (
                    <div key={order._id} className="card" style={{ marginTop: '1rem', padding: '1.5rem' }}>
                        <p><strong>Order ID:</strong> {order._id}</p>
                        <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                        <p><strong>Total:</strong> ${order.totalPrice.toFixed(2)}</p>
                        <p><strong>Status:</strong> {order.status}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Profile;

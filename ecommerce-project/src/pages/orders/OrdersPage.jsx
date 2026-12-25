import axios from 'axios';
import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Header } from '../../components/Header';
import './OrdersPage.css';
import { OrdersGrid } from './OrdersGrid';

export function OrdersPage({ cart, loadCart }) {
    const [orders, setOrders] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        const fetchOrdersData = async () => {
            if (user) {
                // userId is now taken from the Authorization token by backend
                const response = await axios.get(`/api/orders?expand=products`);
                setOrders(response.data);
            }
        } 
        
        fetchOrdersData();
    }, [user]);

    return (
        <>
            <title>Orders</title>
            <link rel="icon" type="image/svg+xml" href="Omnivo-svg.svg" />

            <Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <OrdersGrid orders={orders} loadCart={loadCart} />
            </div>
        </>
    );
}
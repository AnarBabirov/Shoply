import { getMyOrders, cancelOrder, deleteCancelledOrder } from "../../api/api";
import { useState, useEffect } from "react";

export const Order = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [orders, setOrders] = useState([]);

    useEffect(() => {

        const fetchOrders = async () => {
            try {
                setError("");
                setLoading(true);
                const cartOrders = await getMyOrders();
                setOrders(cartOrders.getOrder);




            }
            catch (error) {
                setError(error.message)
            }
            finally {
                setLoading(false)
            }


        }

        fetchOrders();


    }, []);

    const handleCancel = async (orderid) => {
        try {
            setError("")
            const cancel = await cancelOrder(orderid);
            if (!cancel) {
                throw new Error("Order does not exit!")
            }
            setOrders(
                orders.map(order => {
                    if (order._id === cancel._id) {
                        return cancel;
                    } else {
                        return order;
                    }
                })
            );


        }
        catch (error) {
            setError(error.message);
        }
    }
    const handleDelete = async (orderid) => {

        try {

            setError("");
            const cancelledOrder = await deleteCancelledOrder(orderid);
            if (!cancelledOrder) {
                throw new Error("Cant delete order!");


            }
            setOrders(
                orders.filter(order => (
                    order._id !== orderid

                ))
            );

        }


        catch (error) {
            setError(error.message);
        }

    }
    return (
        <>
            {loading && <h2>Loading...</h2>}
            {error && <h2>{error}</h2>}


            {
                !loading && orders.length === 0 && !error ? (<div><h2>Order is empty!</h2></div>) : (


                    orders.map(order => (
                        <div key={order._id} className="orders-class-list">
                            <p>{order.totalPrice}</p>
                            <p>{order.status}</p>
                            <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                            {order.products.map(product => (
                                <div key={product.product._id}>
                                    <img src={product.product.img} alt={product.product.name} />
                                    <h3>{product.product.name}</h3>
                                    <p>{product.price}</p>
                                    <p>{product.quantity}</p>
                                    <p>Subtotal: ${product.price * product.quantity}</p>

                                </div>

                            ))



                            }
                            {order.status === "pending" ? (<button onClick={() => { handleCancel(order._id) }}>Cancel Order</button>) :


                                (<p>Cant cancel!</p>)}
                            {order.status === "cancelled" ? (<button onClick={() => { handleDelete(order._id) }}>Clear</button>) :
                                (<p>Cant delete!</p>)}

                        </div>





                    ))







                )
            }


        </>

    )
}

import { useEffect, useState } from "react";
import axios from "axios";

function App() {
    const [users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/users")
            .then(res => setUsers(res.data));

        axios.get("http://localhost:5000/products")
            .then(res => setProducts(res.data));
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Users (MySQL)</h2>
            {users.map(user => (
                <p key={user.id}>{user.name} - {user.email}</p>
            ))}

            <h2>Products (MongoDB)</h2>
            {products.map(product => (
                <p key={product._id}>{product.name} - Rs {product.price}</p>
            ))}
        </div>
    );
}

export default App;

import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";

export default function ViewMedical() {
    const [items, setItems] = useState([]);
    const [editData, setEditData] = useState(null);

    const loadData = async () => {
        const res = await axiosInstance.get("/medical/get-medical");
        if (res.data.status) setItems(res.data.message);
    };

    useEffect(() => {
        loadData();
    }, []);

    const deleteMedical = async (id) => {
        await axiosInstance.delete(`/medical/delete-medical/${id}`);
        loadData();
    };

    const updateMedical = async () => {
        await axiosInstance.put(`/medical/update-medical/${editData._id}`, editData);
        setEditData(null);
        loadData();
    };

    return (
        <div className="view-product-container">
            <h2>View Medical</h2>

            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((m, i) => (
                        <tr key={m._id}>
                            <td>{i + 1}</td>
                            <td>{m.name}</td>
                            <td>₹{m.price}</td>
                            <td>
                                <button className="edit-btn" onClick={() => setEditData(m)}>Edit</button>
                                <button className="delete-btn" onClick={() => deleteMedical(m._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {editData && (
                <div className="edit-form">
    <input
        value={editData.name}
        onChange={e => setEditData({ ...editData, name: e.target.value })}
    />
    <input
        value={editData.price}
        type="number"
        onChange={e => setEditData({ ...editData, price: e.target.value })}
    />
    <div className="buttons-container">
        <button type="button" className="update-btn" onClick={updateMedical}>Update</button>
        <button type="button" className="cancel-btn" onClick={() => setEditData(null)}>Cancel</button>
    </div>
</div>
            )}
        </div>
    );
}
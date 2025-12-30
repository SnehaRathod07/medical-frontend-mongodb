import { useForm } from "react-hook-form"
import axiosInstance from "../utils/axiosInstance"

export default function AddMedical() {
    const { register, handleSubmit } = useForm()

    const onAddMedical = async (data) => {
        const res = await axiosInstance.post("/medical/add-medical", {
            name: data.name,
            price: data.price,
            category: data.category,
            inStock: true,
            medicineType: data.medicineType,
            dosage: data.dosage,
            manufacturer: data.manufacturer,
            batchNumber: data.batchNumber,
            expiryDate: data.expiryDate,
            prescriptionRequired: data.prescriptionRequired
        })
        alert(res.data.message)
    }

    return (
        <div className="add-product-container">
            <h2>Add Medical Item</h2>
            <form onSubmit={handleSubmit(onAddMedical)}>
                <div className="input-field">
                    <label>Medicine Name</label>
                    <input {...register("name")} placeholder="Enter medicine name" required />
                </div>

                <div className="input-field">
                    <label>Price</label>
                    <input {...register("price")} type="number" placeholder="Enter price" required />
                </div>

                <div className="input-field">
                    <label>Category</label>
                    <input {...register("category")} placeholder="Enter category" required />
                </div>

                <div className="input-field">
                    <label>Medicine Type</label>
                    <input {...register("medicineType")} placeholder="Tablet / Syrup" />
                </div>

                <div className="input-field">
                    <label>Dosage</label>
                    <input {...register("dosage")} placeholder="500mg / 10ml" />
                </div>

                <div className="input-field">
                    <label>Manufacturer</label>
                    <input {...register("manufacturer")} placeholder="Enter manufacturer" />
                </div>

                <div className="input-field">
                    <label>Batch Number</label>
                    <input {...register("batchNumber")} placeholder="Enter batch number" />
                </div>

                <div className="input-field">
                    <label>Expiry Date</label>
                    <input {...register("expiryDate")} type="date" />
                </div>

                <div className="input-field">
                    <label>
                        <input type="checkbox" {...register("prescriptionRequired")} />
                        Prescription Required
                    </label>
                </div>

                <button type="submit">Add Medical</button>
            </form>
        </div>
    )
}
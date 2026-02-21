import AddProduct from "../components/admin/AddProduct";
import ProductTable from "../components/admin/ProductTable";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <AddProduct />
        <ProductTable />
      </div>
    </div>
  );
};

export default AdminDashboard;
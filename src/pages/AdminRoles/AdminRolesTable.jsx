import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { Modal } from "../../components/ui/fullScreenModal/Modal";
import Input from "../../components/form/input/InputField";
import Button from "../../components/ui/button/Button";
import { IoIosEye } from "react-icons/io";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";

/* ---------------- ROLE DATA ---------------- */
export const initialRoleData = [
  {
    id: 1,
    roleName: "Prime",
    createdAt: "2024-08-16",
  },
  {
    id: 2,
    roleName: "Admin",
    createdAt: "2024-09-01",
  },
];

/* ---------------- SORT ICONS ---------------- */
const icons = {
  asc: "▲",
  desc: "▼",
};

/* ---------------- COMPONENT ---------------- */
export default function AdminRolesTable() {
  const [data, setData] = useState(initialRoleData);
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [deleteRow, setDeleteRow] = useState(null);

  const navigate = useNavigate();

  /* ---------------- FILTER ---------------- */
  const filteredData = useMemo(() => {
    return data.filter((item) =>
      item.roleName.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, data]);

  /* ---------------- SORT ---------------- */
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;

    const sorted = [...filteredData].sort((a, b) =>
      a[sortConfig.key]?.toString().localeCompare(
        b[sortConfig.key]?.toString()
      )
    );

    return sortConfig.direction === "asc" ? sorted : sorted.reverse();
  }, [filteredData, sortConfig]);

  /* ---------------- PAGINATION ---------------- */
  const start = (currentPage - 1) * perPage;
  const paginatedData = sortedData.slice(start, start + perPage);
  const totalPages = Math.ceil(sortedData.length / perPage);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const handleDelete = () => {
    setData((prev) => prev.filter((i) => i.id !== deleteRow.id));
    setDeleteRow(null);
  };

  return (
    <>
      <PageBreadcrumb pageTitle="Admin Roles" />

      <div className="rounded-2xl border border-gray-100 bg-white p-6">
        {/* Controls */}
        <div className="mb-4 flex items-center justify-between gap-3">
          {/* Left: Per page */}
          <select
            value={perPage}
            onChange={(e) => setPerPage(Number(e.target.value))}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
          >
            <option value={5}>5 rows</option>
            <option value={10}>10 rows</option>
          </select>

          {/* Right: Search + Add Button */}
          <div className="flex items-center gap-3">
            <Input
              placeholder="Search role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="min-w-[260px]"
            />

            <Button
              variant="primary"
              onClick={() => navigate("/admin/admin-role/add")}
            >
              + Add Role
            </Button>
          </div>
        </div>


        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                {[
                  { key: "id", label: "S No." },
                  { key: "roleName", label: "Role Name" },
                  { key: "createdAt", label: "Created At" },
                  { key: "actions", label: "Action" },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() =>
                      col.key !== "actions" && handleSort(col.key)
                    }
                    className="cursor-pointer px-4 py-3 text-left font-semibold text-gray-600"
                  >
                    {col.label}
                    {sortConfig.key === col.key && (
                      <span className="ml-1">
                        {icons[sortConfig.direction]}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 text-sm">
              {paginatedData.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {(currentPage - 1) * perPage + index + 1}
                  </td>
                  <td className="px-4 py-3 font-medium">{item.roleName}</td>
                  <td className="px-4 py-3">{item.createdAt}</td>
                  <td className="px-4 py-3 flex gap-2">
                    {/* View */}
                    <Button
                      size="sm"
                      variant="view"
                      onClick={() =>
                        navigate(`/admin/admin-role/permissions/${item.id}`)
                      }
                      startIcon={<IoIosEye size={20} />}
                    />


                    {/* Permission */}
                    <Button
                      size="sm"
                      variant="edit"
                      onClick={() =>
                        navigate(`/admin/admin-role/edit/${item.id}`)
                      }
                      startIcon={<CiEdit size={20} />}
                    />

                    {/* Delete */}
                    <Button
                      size="sm"
                      variant="delete"
                      onClick={() => setDeleteRow(item)}
                      startIcon={<MdDeleteOutline size={20} />}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-4 flex justify-end gap-3">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="rounded border px-3 py-1 text-sm"
          >
            Prev
          </button>
          <span className="text-sm">
            Page {currentPage} of {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="rounded border px-3 py-1 text-sm"
          >
            Next
          </button>
        </div>
      </div>

      {/* Delete modal */}
      <Modal
        isOpen={!!deleteRow}
        onClose={() => setDeleteRow(null)}
        className="flex items-center justify-center max-w-[350px] m-4"
      >
        <div className="bg-gray-200 rounded-2xl shadow-xl w-full max-w-md p-6 animate-fadeIn">
          <div className="flex flex-col items-center text-center">
            <div className="bg-red-100 text-red-600 rounded-full p-4 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>

            <h3 className="text-xl font-semibold mb-2 text-gray-800">Delete this item?</h3>
            <p className="text-gray-500 mb-6">
              This action cannot be undone. Are you sure you want to delete{" "}
              <span className="font-medium text-gray-700">{deleteRow?.name}</span>?
            </p>

            <div className="flex justify-center gap-4 w-full">
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteRow(null)}
                className="flex-1 border border-gray-300 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}

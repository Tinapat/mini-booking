import React from "react";

export default function TableCustom({ columns, data }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200 rounded-lg shadow-md">
        <thead className="bg-gray-100">
          <tr>
            {columns?.map((col) => (
              <th
                key={col.header}
                className="px-4 py-2 text-left text-sm font-semibold text-gray-600 border-b"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data?.map((row, rowIndex) => (
            <tr
              key={row.id || rowIndex} // ใช้ row.id ถ้ามี ถ้าไม่มี fallback เป็น index
              className="hover:bg-gray-50"
            >
              {columns.map((col, colIndex) => (
                <td
                  key={col.header || colIndex} // ใช้ col.header หรือ index fallback
                  className="px-4 py-2 border-b"
                >
                  {col.render
                    ? col.render(row[col.accessor], row) // render ทั้ง row ได้
                    : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

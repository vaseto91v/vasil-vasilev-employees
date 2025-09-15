'use client';

import { ResultRow } from '@/utils/processRecords';

type Props = {
  data: ResultRow[];
};

export default function EmployeeTable({ data }: Props) {
  return (
    <div className="overflow-x-auto border rounded-md border-gray-300 dark:border-gray-700">
      <table className="min-w-full text-sm text-left border-collapse">
        <thead className="bg-blue-600 text-white dark:bg-sky-600">
          <tr>
            <th className="px-6 py-3">Employee ID #1</th>
            <th className="px-6 py-3">Employee ID #2</th>
            <th className="px-6 py-3">Project ID</th>
            <th className="px-6 py-3">Days Worked</th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-[#17171a] text-gray-800 dark:text-gray-200 text-[15px]">
          {data.map((row, i) => (
            <tr key={i} className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700">
              <td className="px-6 py-3">{row.emp1}</td>
              <td className="px-6 py-3">{row.emp2}</td>
              <td className="px-6 py-3">{row.projectId}</td>
              <td className="px-6 py-3">{row.daysWorked}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

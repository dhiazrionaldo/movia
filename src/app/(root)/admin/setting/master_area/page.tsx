'use client'

import { DataTable } from '@/app/(root)/admin/setting/master_area/table/data-table'; // Adjust the import based on your actual DataTable component path
import areaMaster from '@/app/hook/setting/master_area';
import { columns } from '@/app/(root)/admin/setting/master_area/table/columns'; // Assuming you have a columns definition for the table


export default function AreaMaster() {
  const { isFetching, data:area } = areaMaster();
  
  return (
    <div className="container w-full mx-auto py-6">
      <h1 className="text-3xl font-semibold">Cargo Area Master</h1>
      {isFetching ? (
        <p>Loading...</p>
      ) : (
        <DataTable columns={columns} data={area} />
      )}
    </div>
  );
}
'use client'

import { DataTable } from '@/app/(root)/admin/movement/table/data-table'; // Adjust the import based on your actual DataTable component path
import cargoMovement from '@/app/hook/cargo_movement/movement';
import { columns } from '@/app/(root)/admin/movement/table/columns'; // Assuming you have a columns definition for the table

export default function MovementData() {
  const { isFetching, data: cargo_movement } = cargoMovement();
  
  return (
    <div className="container w-full mx-auto py-6">
      <h1 className="text-3xl font-semibold">Cargo Data Movement</h1>
      {isFetching ? (
        <p>Loading...</p>
      ) : (
        <DataTable columns={columns} data={cargo_movement ?? []} />
      )}
    </div>
  );
}
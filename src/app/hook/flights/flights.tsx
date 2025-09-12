import createClient from '@/utils/supabase/client';
import { useQuery } from '@tanstack/react-query';
import { getUserDetail } from '../useUser';
import FlightDataModel from '@/app/model/flight_model'; 

export default function getAllFlight() {
    return useQuery({
        queryKey: ["all_flights"],
        queryFn: async () => {
            const supabase = createClient();
            const { data, error } = await supabase.auth.getSession();

            if (data.session?.user) {
                const { data: flight_data } = await supabase
                    .from("flights")
                    .select("*");


                if (error) {
                    console.error("Error get data:", error);
                    throw new Error(error.message);
                }    
                return FlightDataModel.fromApiArray(flight_data ?? []);
            }
        }
    });
}

export function getAllFlightbyType(type: string) {
    return useQuery({
        queryKey: ["all_flights", type],
        queryFn: async () => {
            const supabase = createClient();
            const { data, error } = await supabase.auth.getSession();
            console.log("flight_type: ", type)
            if (data.session?.user) {
                const { data: flight_data_byflight } = await supabase
                    .from("flights")
                    .select("*")
                    .eq("flight_type", type);

                if (error) {
                    console.error("Error get data:", error);
                    throw new Error(error.message);
                }    
                return FlightDataModel.fromApiArray(flight_data_byflight ?? []);
            }
        },
        enabled: !!type,
    });
}
// belom dikerjain
// export async function editMovement(datas) {
//     const supabase = createClient();
//     const { data } = await supabase.auth.getSession();
//     const user_id = data?.session?.user.id;
//     const userDet = await getUserDetail(user_id);
//     const today = new Date().toISOString();
    
//     if (data.session?.user) {
//         // Update the profile with the provided data
//         const { data: cargo_movement, error } = await supabase
//             .from("cargo_movement")
//             .update({
//                 ake_no: datas.ake_no,
//                 area_id: datas.area_id,
//                 remark: datas.remark,
//                 flight_no: datas.flight_no,
//                 modified_at: today, // Use the today date for modified date
//                 modified_by: userDet.display_name // Use the display name for modified by
//             })
//             .eq('id', datas.id)
//             .select();

//         const {error: errorHistory} = await supabase
//             .from("cargo_movement_history")
//             .insert({
//                 ake_no: datas.ake_no,
//                 area_id: datas.area_id,
//                 action: 'UPDATE DATA',
//                 remark: datas.remark,
//                 flight_no: datas.flight_no,
//                 created_at: datas.created_at,
//                 created_by: datas.created_by,
//                 modified_at: today, // Use the today date for modified date
//                 modified_by: userDet.display_name // Use the display name for modified by
//             })

//         if (error || errorHistory) {
//             console.error("Error inserting record:", error);
//             throw new Error(error.message);
//         }    

//         return FlightDataModel.fromApiArray(cargo_movement ?? []);
//     }
// }

// export async function createMovement(datas) {
//     const supabase = createClient();
//     const { data } = await supabase.auth.getSession();
//      const user_id = data?.session?.user.id;
//     const userDet = await getUserDetail(user_id);
//     const today = new Date().toISOString();
    
//     if (data.session?.user) {
//     // Insert into cargo_movement
//     const { data: cargo_movement, error } = await supabase
//         .from("cargo_movement")
//         .insert({
//         ake_no: datas.ake_no,
//         area_id: datas.area_id,
//         remark: datas.remark,
//         flight_no: datas.flight_no,
//         created_by: userDet.display_name
//         })
//         .select();

//     if (error) {
//         console.error("Error inserting record:", error);
//         throw new Error(error.message);
//     }

//     // Get the inserted row
//     const insertedMovement = cargo_movement?.[0];

//     // Insert into cargo_movement_history
//     const { error: errorHistory } = await supabase
//         .from("cargo_movement_history")
//         .insert({
//         movement_id: insertedMovement?.id, // ✅ take id from inserted row
//         ake_no: datas.ake_no,
//         area_id: datas.area_id,
//         action: "CREATE DATA",
//         remark: datas.remark,
//         flight_no: datas.flight_no,
//         created_at: datas.created_at,
//         created_by: datas.created_by,
//         modified_at: today, // Use the today date for modified date
//         modified_by: userDet.display_name, // Use the display name for modified by
//         });

//     if (errorHistory) {
//         console.error("Error inserting record:", errorHistory);
//         throw new Error(errorHistory.message);
//     }

//     return FlightDataModel.fromApiArray(cargo_movement ?? []);
//     }
// }
// export async function deleteArea(id) {
//     const supabase = createClient();
//     const { data } = await supabase.auth.getSession();
//      const user_id = data?.session?.user.id;
//     const userDet = await getUserDetail(user_id);
//     const today = new Date().toISOString();
    
//     if (data.session?.user) {
//         const {data: flight_data} = await supabase
//          .from("cargo_movement")
//          .select("*")

//         const {error: errorHistory} = await supabase
//         .from("cargo_movement_history")
//         .insert({
//             ake_no: flight_data?.ake_no,
//             area_id: flight_data?.area_id,
//             action: 'DELETE DATA',
//             created_at: flight_data?.created_at,
//             created_by: flight_data?.created_by,
//             modified_at: today, // Use the today date for modified date
//             modified_by: userDet.display_name // Use the display name for modified by
//         })   

//         // Update the profile with the provided data
//         const { data: cargo_movement, error } = await supabase
//             .from("cargo_movement")
//             .delete()
//             .eq('id', id)
//             .select();
        
            
//         if (error || errorHistory) {
//             console.error("Error inserting record:", error);
//             throw new Error(error.message);
//         }  
//         return FlightDataModel.fromApiArray(cargo_movement ?? []);

//     }  
// }
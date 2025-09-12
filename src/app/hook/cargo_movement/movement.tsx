import createClient from '@/utils/supabase/client';
import { useQuery } from '@tanstack/react-query';
import { getUserDetail } from '../useUser';
import MovementDataModel from '@/app/model/movement_model';

export default function getCargoMovement() {
    return useQuery({
        queryKey: ["cargo_movement"],
        queryFn: async () => {
            const supabase = createClient();
            const { data, error } = await supabase.auth.getSession();

            if (data.session?.user) {
                const { data: cargo_movement_data } = await supabase
                    .from("cargo_movement")
                    .select("id, ake_no, area_id, master_area (area_name, area_code), created_by, created_at, modified_by, modified_at");


                if (error) {
                    console.error("Error get data:", error);
                    throw new Error(error.message);
                }    
                return MovementDataModel.fromApiArray(cargo_movement_data ?? []);
            }
            // Ensure data is mapped correctly according to your types
            
            // return data.map(item => ({
            //     id: item.id,
            //     ake_no: item.ake_no,
            //     area_id: item.area_id,
            //     area_master: {
            //         area_name: item.area_master?.area_name ?? null,
            //         area_code: item.area_master?.area_code ?? null,
            //     },
            //     created_by: item.created_by,
            //     created_at: item.created_at,
            //     modified_by: item.modified_by,
            //     modified_at: item.modified_at,
            // }));
        }
    });
}

export async function editMovement(datas: any) {
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();
    const user_id = data?.session?.user.id;
    const userDet = await getUserDetail(user_id);
    const today = new Date().toISOString();
    
    if (data.session?.user) {
        // Update the profile with the provided data
        const { data: cargo_movement, error } = await supabase
            .from("cargo_movement")
            .update({
                ake_no: datas.ake_no,
                area_id: datas.area_id,
                remark: datas.remark,
                flight_no: datas.flight_no,
                modified_at: today, // Use the today date for modified date
                modified_by: userDet.display_name // Use the display name for modified by
            })
            .eq('id', datas.id)
            .select();

        const {error: errorHistory} = await supabase
            .from("cargo_movement_history")
            .insert({
                ake_no: datas.ake_no,
                area_id: datas.area_id,
                action: 'UPDATE DATA',
                remark: datas.remark,
                flight_no: datas.flight_no,
                created_at: datas.created_at,
                created_by: datas.created_by,
                modified_at: today, // Use the today date for modified date
                modified_by: userDet.display_name // Use the display name for modified by
            })

        if (error) {
            console.error("Error inserting record:", error);
            throw new Error(error.message);
        }
        
        if (errorHistory) {
            console.error("Error inserting record:", errorHistory);
            throw new Error(errorHistory.message);
        }

        return MovementDataModel.fromApiArray(cargo_movement ?? []);
    }
}

export async function createMovement(datas: any) {
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();
     const user_id = data?.session?.user.id;
    const userDet = await getUserDetail(user_id);
    const today = new Date().toISOString();
    
    if (data.session?.user) {
    // Insert into cargo_movement
    const { data: cargo_movement, error } = await supabase
        .from("cargo_movement")
        .insert({
        ake_no: datas.ake_no,
        area_id: datas.area_id,
        remark: datas.remark,
        flight_no: datas.flight_no,
        created_by: userDet.display_name
        })
        .select();

    if (error) {
        console.error("Error inserting record:", error);
        throw new Error(error.message);
    }

    // Get the inserted row
    const insertedMovement = cargo_movement?.[0];

    // Insert into cargo_movement_history
    const { error: errorHistory } = await supabase
        .from("cargo_movement_history")
        .insert({
        movement_id: insertedMovement?.id, // ✅ take id from inserted row
        ake_no: datas.ake_no,
        area_id: datas.area_id,
        action: "CREATE DATA",
        remark: datas.remark,
        flight_no: datas.flight_no,
        created_at: datas.created_at,
        created_by: datas.created_by,
        modified_at: today, // Use the today date for modified date
        modified_by: userDet.display_name, // Use the display name for modified by
        });

    if (errorHistory) {
        console.error("Error inserting record:", errorHistory);
        throw new Error(errorHistory.message);
    }

    return MovementDataModel.fromApiArray(cargo_movement ?? []);
    }
}
export async function deleteArea(id: number) {
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();
     const user_id = data?.session?.user.id;
    const userDet = await getUserDetail(user_id);
    const today = new Date().toISOString();
    
    if (data.session?.user) {
        const {data: cargo_movement_data} = await supabase
         .from("cargo_movement")
         .select("*")

        const {error: errorHistory} = await supabase
        .from("cargo_movement_history")
        .insert({
            ake_no: cargo_movement_data?.ake_no,
            area_id: cargo_movement_data?.area_id,
            action: 'DELETE DATA',
            created_at: cargo_movement_data?.created_at,
            created_by: cargo_movement_data?.created_by,
            modified_at: today, // Use the today date for modified date
            modified_by: userDet.display_name // Use the display name for modified by
        })   

        // Update the profile with the provided data
        const { data: cargo_movement, error } = await supabase
            .from("cargo_movement")
            .delete()
            .eq('id', id)
            .select();
        
            
        if (error) {
            console.error("Error inserting record:", error);
            throw new Error(error.message);
        }  

        if (errorHistory) {
            console.error("Error inserting record:", errorHistory);
            throw new Error(errorHistory.message);
        }  
        return MovementDataModel.fromApiArray(cargo_movement ?? []);

    }  
}
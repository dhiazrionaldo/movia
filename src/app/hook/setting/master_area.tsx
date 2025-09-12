import createClient from '@/utils/supabase/client';
import { useQuery } from '@tanstack/react-query';
import { getUserDetail } from '../useUser';
import AreaMasterModel from '@/app/model/area_master'

export default function areaMaster() {
    return useQuery({
        queryKey: ["master_area"],
        queryFn: async () => {
            const supabase = createClient();
            const { data } = await supabase.auth.getSession();

            if (data.session?.user) {
                const { data: area } = await supabase
                    .from("master_area")
                    .select("*");
                
             return AreaMasterModel.fromApiArray(area ?? []);
            }
            return [];
        }
    });
}

export async function editArea(datas: any) {
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();
    const user_id = data?.session?.user.id;
    const userDet = await getUserDetail(user_id);
    const today = new Date().toISOString();
    
    if (data.session?.user) {
        // Update the profile with the provided data
        const { data: area, error } = await supabase
            .from("master_area")
            .update({
                area_name: datas.area_name,
                area_code: datas.area_code,
                flight_type: datas.flight_type,
                modified_at: today, // Use the today date for modified date
                modified_by: userDet.display_name // Use the display name for modified by
            })
            .eq('id', datas.id)
            .select();

        if (error) {
            console.error("Error inserting record:", error);
            throw new Error(error.message);
        }    

         return AreaMasterModel.fromApiArray(area ?? []);
    }
    return [];
    
}

export async function createArea(datas: any) {
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();
     const user_id = data?.session?.user.id;
    const userDet = await getUserDetail(user_id);
    const today = new Date().toISOString();
    
    if (data.session?.user) {
        // Update the profile with the provided data
        const { data: area, error } = await supabase
            .from("master_area")
            .insert({
                area_name: datas.area_name, // Use the vendor_id from the profiles data
                area_code: datas.area_code, // Use the vendor_id from the profiles data
                flight_type: datas.flight_type, // Use the vendor_id from the profiles data
                created_by: userDet.display_name
            })
            .select()

        if (error) {
            console.error("Error inserting record:", error);
            throw new Error(error.message);
        }    
         return AreaMasterModel.fromApiArray(area ?? []);
    }
    return [];
}
export async function deleteArea(id: number) {
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();
    
    if (data.session?.user) {
        // Update the profile with the provided data
        const {data: area_master, error } = await supabase
            .from("master_area")
            .delete()
            .eq('id', id)
            .select();

     return AreaMasterModel.fromApiArray(area_master ?? []);
    }
    return [];
}
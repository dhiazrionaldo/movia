import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import toast from 'react-hot-toast';
import useUser from '@/app/hook/useUser';
import { editArea } from '@/app/hook/setting/master_area';
import { useQueryClient } from '@tanstack/react-query';

export const maxDuration = 60;

type Props = { 
  areaMaster: any; 
  isOpen: boolean; 
  onOpenChange: (open: boolean) => void;
};



export function EditAreaMaster({ areaMaster, isOpen, onOpenChange }: Props) {
  const [areaName, setAreaName] = useState('');
  const [areaCode, setAreaCode] = useState('');
  const {data} = useUser();    
  const queryClient = useQueryClient();
  const [isLoading, setLoading] = useState(false);
  
  

  useEffect(() => {
    if (areaMaster) {
      setAreaName(areaMaster.area_name);
      setAreaCode(areaMaster.area_code);
    }
  }, [areaMaster]);
  
  async function editAreaMaster(data: { id: number; areaName: string; areaCode: string; modified_by: string;}) {
    setLoading(true);
    
    try {
      const updatedArea = await editArea(data); // Call editProfiles with the row data
      queryClient.invalidateQueries({queryKey: ["master_area"]}); 

      if(updatedArea){
        toast.success('Success')
        setLoading(false)
      }
    } catch (error) {
      setLoading(false);
      console.error('Error editing:', error);
      toast.error(`Failed to edit item: ${error}`);
    }
  }

  const handleSave = async () => {

    const datas = {
      area_name: areaName,
      area_code: areaCode,
      id: areaMaster.id,
      modified_by: data?.display_name || '',
    };
    await editAreaMaster(datas);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit Cargo Area Data</SheetTitle>
          <SheetDescription>
            Make changes to your cargo area data settings here. Click save when you are done.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="area_name" className="text-right">
              Area Name
            </Label>
            <Input id="area_name" 
                   value={areaName}
                   onChange={(e) => setAreaName(e.target.value)} 
                   className="col-span-3" 
            />
          </div>
          </div>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="area_code" className="text-right">
                Area Code
              </Label>
              <Input id="area_code" 
                    value={areaCode}
                    onChange={(e) => setAreaCode(e.target.value)} 
                    className="col-span-3" 
              />
            </div>
          </div>
        <SheetFooter>
          {isLoading ? (
            <Button disabled><Loader2 className="h-4 w-4 animate-spin" /></Button>
          ) : (
            <Button className="text-white" type="button" onClick={handleSave}>Save changes</Button>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { Check, ChevronsUpDown, CirclePlus, Loader2, QrCode } from "lucide-react"
import areaMaster from "@/app/hook/setting/master_area"
import AreaMasterModel from "@/app/model/area_master"
import FlightDataModel from "@/app/model/flight_model"
import { createMovement } from "@/app/hook/cargo_movement/movement"
import createClient from '@/utils/supabase/client'
import useUser from '@/app/hook/useUser'
import { useQueryClient } from '@tanstack/react-query'
import MovementDataModel from "@/app/model/movement_model"
import { QrScanner } from "@/app/(root)/admin/movement/qr_scanner/page"
import toast from "react-hot-toast"
import React from "react"
import getAllFlight, { getAllFlightbyType } from "@/app/hook/flights/flights"
import { ScrollArea } from "@/components/ui/scroll-area"

export function CreateMovement() {
  const { isFetching: area_fetch, data: area_master } = areaMaster()
  const [selectedAreaId, setSelectedAreaId] = useState<number | null>(null)
  const [flight_type, setFlightType] = useState("");
  const { data: flights } = getAllFlightbyType(flight_type);
  const [ake_no, setAke_No] = useState("")
  const [remark, setRemark] = useState("")
  const [flight_no, setFlightNo] = useState("")
  const [openScanner, setOpenScanner] = useState(false);
  const [open, setOpen] = useState(false);
  const [value, setValue] = React.useState("");
  const [loading, setLoading] = useState(false);
  const supabase = createClient()
  const {isFetching, data} = useUser();      
  const queryClient = useQueryClient();
  
  async function createMovementData(body) {
    setLoading(true);
    
    try {
      const movements = await createMovement(body); // Call editProfiles with the row data
      queryClient.invalidateQueries({queryKey: ["cargo_movement"]}); 

      toast.success('Success')
      setLoading(false)
      
    } catch (error) {
      setLoading(false);
      console.error('Error add data:', error);
      toast.error(`Failed to add data: ${error}`);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    setLoading(true);

    e.preventDefault() // ⛔ prevent page reload
    const payload = {
      ake_no: ake_no,
      area_id: selectedAreaId, // ✅ pass the selected area id
      created_by: data?.display_name || '', 
      remark: remark,
      flight_no: flight_no
    }
    console.table(payload);
    await  createMovementData(payload);
  }

  return (
    <Dialog>
      <form onSubmit={handleSubmit}>
        <DialogTrigger asChild>
          <Button className="text-white">
            <CirclePlus className="mr-2 h-6 w-6" />
            Add Data
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Record</DialogTitle>
            <DialogDescription>
              Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4">
            {/* Example input field */}
            <div className="grid gap-3">
              <Label htmlFor="ake_no">AKE No</Label>
              <div className="flex gap-2">
                <Input
                  id="ake_no"
                  value={ake_no}
                  onChange={(e) => setAke_No(e.target.value)}
                  placeholder="Scan or type AKE No"
                />
                <Button variant="outline" type="button" onClick={() => {
                  setOpenScanner((o) => !o)}}>
                  <QrCode className="w-5 h-5" />
                </Button>
              </div>

              {openScanner && (
                <div className="mt-2">
                  <QrScanner
                    open={openScanner}
                    onScan={(text) => {
                      setAke_No(text);
                      setOpenScanner(false); // close after success
                    }}
                    onError={(err) => console.warn("QR Scan error:", err) }
                  />
                </div>
              )}
            </div>
            
            {/* Select from areaMaster */}
            <div className="flex flex-row">
              <div className="col-span-2 grid gap-3">
                <Label htmlFor="area">Area</Label>
                <Select 
                  onValueChange={(value) => {
                    const area = (area_master ?? []).find(
                      (a: AreaMasterModel) => a.area_name === value
                    )
                    if (area) {
                      setSelectedAreaId(area.id);
                      setFlightType(area.flight_type ?? "");
                      setValue("");
                      setFlightNo("");
                    }
                    
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select an area" />
                  </SelectTrigger>
                  <SelectContent>
                    {(area_master ?? []).map((area: AreaMasterModel) => (
                      <SelectItem key={area.id} value={area.area_name}>
                        {area.area_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                </div>
                <div className="col-span-2 grid gap-3 ml-3">
                <Label htmlFor="area">Flight No.</Label>
                <Popover open={open} onOpenChange={setOpen} modal={true}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="justify-between"
                  >
                    {value
                      ? (flights ?? []).find(
                          (flight: FlightDataModel) => flight.flight_no === value
                        )?.flight_no
                      : "Select a flight"}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-fit p-0" side="right">
                  <Command>
                    <CommandInput placeholder="Search Flights..." />
                    {/* <ScrollArea className="h-fit w-fill overflow-auto"> */}
                    <CommandList>
                      <CommandEmpty>No flight found.</CommandEmpty>
                      <CommandGroup>
                        {(flights ?? []).map((flight: FlightDataModel) => (
                          <CommandItem
                            key={flight.id}
                            value={flight.flight_no}
                            onSelect={(currentValue) => {
                              setValue(currentValue)
                              setFlightNo(flight.flight_no)
                              setOpen(false)
                            }}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                value === flight.flight_no ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {flight.flight_no}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                    {/* </ScrollArea> */}
                  </Command>
                </PopoverContent>
              </Popover>
              </div>
            </div>

            <div className="grid gap-3">
              <Label htmlFor="remark">Remark</Label>
              <div className="flex gap-2">
                <Input
                  id="remark_no"
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  placeholder="Input the remark here"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
             <>
                {loading ? (
                    <Button disabled><Loader2 className="h-4 w-4 animate-spin" /></Button>
                ):(
                    <Button type="submit" onClick={handleSubmit}>Save changes</Button>
                )}
            </>            
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

import type { ICustomerListResponse } from "@/models/customer";
import { Check, ChevronsUpDown } from "lucide-react"
import { useState } from "react"

interface CustomerComboboxProps {
    customers: ICustomerListResponse[]
    onSelect:(customer:ICustomerListResponse)=> void
}
export function CustomerCombobox({ customers, onSelect }:CustomerComboboxProps) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [search, setSearch] = useState("");

  const filteredCustomers = customers.filter(customer => {
    const searchLower = search.toLowerCase();
    return (
      customer.firstName.toLowerCase().includes(searchLower) ||
      customer.lastName.toLowerCase().includes(searchLower) ||
      customer.finCode?.toLowerCase().includes(searchLower) ||
      customer.phone?.includes(searchLower)
    );
  });

  const selectedCustomer = customers.find(c => c.id.toString() === value);

  const handleSelect = (customerId:string) => {
    const customer = customers.find(c => c.id.toString() === customerId);
    if (!customer) return;

    setValue(customerId);
    setOpen(false);
    setSearch("");
    onSelect(customer);
  };

  return (
    <div className="relative w-full  mb-3">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2 text-sm border border-gray-300 rounded-md bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <span className={selectedCustomer ? "text-gray-900" : "text-gray-500"}>
          {selectedCustomer
            ? `${selectedCustomer.firstName} ${selectedCustomer.lastName}${selectedCustomer.finCode ? ` - ${selectedCustomer.finCode}` : ""}`
            : "Select a customer"}
        </span>
        <ChevronsUpDown className="h-4 w-4 opacity-50" />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg">
            <div className="p-2 border-b border-gray-200">
              <input
                type="text"
                placeholder="Search customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            </div>
            
            <div className="max-h-64 overflow-y-auto p-1">
              {filteredCustomers.length === 0 ? (
                <div className="px-3 py-6 text-sm text-center text-gray-500">
                  No customer found.
                </div>
              ) : (
                filteredCustomers.map(customer => (
                  <button
                    key={customer.id}
                    type="button"
                    onClick={() => handleSelect(customer.id.toString())}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-left hover:bg-gray-100 rounded-sm cursor-pointer"
                  >
                    <Check
                      className={`h-4 w-4 ${
                        value === customer.id.toString() ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span>
                      {customer.firstName} {customer.lastName}
                      {customer.finCode ? ` - ${customer.finCode}` : ""}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

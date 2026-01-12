
import React from 'react';
import { CloudService, SelectionItem, ServiceCategory } from '../types';

interface ServiceSelectorProps {
  services: CloudService[];
  selections: SelectionItem[];
  onUpdate: (serviceId: string, quantity: number, months: number) => void;
  onRemove: (serviceId: string) => void;
  onAdd: (serviceId: string) => void;
}

export const ServiceSelector: React.FC<ServiceSelectorProps> = ({ 
  services, selections, onUpdate, onRemove, onAdd 
}) => {
  const categories = Object.values(ServiceCategory);

  const getSubtotal = (cat: ServiceCategory) => {
    return selections.reduce((acc, sel) => {
      const srv = services.find(s => s.id === sel.serviceId);
      if (srv?.category === cat) {
        return acc + (srv.unitPrice * sel.quantity * sel.months);
      }
      return acc;
    }, 0);
  };

  const grandTotal = selections.reduce((acc, sel) => {
    const srv = services.find(s => s.id === sel.serviceId);
    return acc + (srv ? srv.unitPrice * sel.quantity * sel.months : 0);
  }, 0);

  return (
    <div className="space-y-12">
      {categories.map((cat) => {
        const catServices = services.filter(s => s.category === cat);
        const subtotal = getSubtotal(cat);

        return (
          <div key={cat} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 uppercase tracking-wide text-sm">{cat}</h3>
              <div className="text-sm font-semibold text-blue-700">
                Subtotal: ${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-400 text-xs uppercase">
                    <th className="py-3 px-6 font-semibold">Service Name & Description</th>
                    <th className="py-3 px-4 font-semibold w-24">Quantity</th>
                    <th className="py-3 px-4 font-semibold w-24">Months</th>
                    <th className="py-3 px-4 font-semibold text-right">Unit Price</th>
                    <th className="py-3 px-6 font-semibold text-right">Total</th>
                    <th className="py-3 px-4 font-semibold"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {catServices.map(service => {
                    const selection = selections.find(sel => sel.serviceId === service.id);
                    const isSelected = !!selection;
                    const rowTotal = selection ? (service.unitPrice * selection.quantity * selection.months) : 0;

                    return (
                      <tr key={service.id} className={`hover:bg-slate-50 transition-colors ${!isSelected ? 'opacity-50' : ''}`}>
                        <td className="py-4 px-6">
                          <div className="font-semibold text-slate-800">{service.name}</div>
                          <div className="text-xs text-slate-500">{service.description}</div>
                        </td>
                        <td className="py-4 px-4">
                          <input 
                            type="number" 
                            min="0"
                            value={selection?.quantity || 0}
                            onChange={(e) => {
                              const qty = parseInt(e.target.value) || 0;
                              if (!isSelected && qty > 0) onAdd(service.id);
                              onUpdate(service.id, qty, selection?.months || 1);
                            }}
                            className="w-full px-2 py-1 border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                          />
                        </td>
                        <td className="py-4 px-4">
                          <input 
                            type="number" 
                            min="1"
                            disabled={!isSelected}
                            value={selection?.months || 1}
                            onChange={(e) => onUpdate(service.id, selection?.quantity || 0, parseInt(e.target.value) || 1)}
                            className="w-full px-2 py-1 border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:bg-slate-100"
                          />
                        </td>
                        <td className="py-4 px-4 text-right font-medium text-slate-600">
                          ${service.unitPrice.toFixed(2)}
                        </td>
                        <td className="py-4 px-6 text-right font-bold text-slate-900">
                          ${rowTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {!isSelected ? (
                             <button 
                               onClick={() => onAdd(service.id)}
                               className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50"
                             >
                               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                 <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                               </svg>
                             </button>
                          ) : (
                             <button 
                               onClick={() => onRemove(service.id)}
                               className="text-slate-300 hover:text-red-500 p-1"
                             >
                               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                 <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                               </svg>
                             </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}

      <div className="bg-slate-900 rounded-xl p-8 text-white flex flex-col md:flex-row items-center justify-between shadow-xl">
        <div className="mb-4 md:mb-0">
          <h2 className="text-3xl font-bold">Grand Total Estimate</h2>
          <p className="text-slate-400 mt-1">Based on all selected services and durations.</p>
        </div>
        <div className="text-right">
          <div className="text-5xl font-extrabold text-blue-400">
            ${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <p className="text-sm text-slate-500 mt-2 uppercase tracking-widest font-semibold">USD Monthly Equivalent</p>
        </div>
      </div>
    </div>
  );
};

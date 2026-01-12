
import React, { useState } from 'react';
import { CloudService, ServiceCategory } from '../types';

interface PricingConfigProps {
  services: CloudService[];
  onUpdateService: (updated: CloudService) => void;
}

export const PricingConfig: React.FC<PricingConfigProps> = ({ services, onUpdateService }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<number>(0);
  const categories = Object.values(ServiceCategory);

  const handleEdit = (service: CloudService) => {
    setEditingId(service.id);
    setTempPrice(service.unitPrice);
  };

  const handleSave = (service: CloudService) => {
    onUpdateService({ ...service, unitPrice: tempPrice });
    setEditingId(null);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Backend Price Configuration</h2>
            <p className="text-slate-500 mt-1">Set the baseline monthly unit prices for all Huawei Cloud flavors.</p>
          </div>
          <div className="bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm font-bold flex items-center border border-red-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            System Administrator View
          </div>
        </div>

        <div className="space-y-10">
          {categories.map(cat => (
            <div key={cat} className="space-y-4">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest border-l-4 border-blue-600 pl-3">
                {cat}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.filter(s => s.category === cat).map(service => (
                  <div key={service.id} className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between group hover:border-blue-300 transition-all">
                    <div className="flex-1">
                      <div className="font-bold text-slate-800">{service.name}</div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-tighter">ID: {service.id}</div>
                    </div>

                    <div className="flex items-center space-x-3">
                      {editingId === service.id ? (
                        <div className="flex items-center space-x-2 animate-in zoom-in duration-150">
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                            <input 
                              type="number" 
                              step="0.01"
                              value={tempPrice}
                              onChange={(e) => setTempPrice(parseFloat(e.target.value) || 0)}
                              className="w-32 pl-7 pr-3 py-2 border border-blue-400 rounded-lg focus:ring-4 focus:ring-blue-100 outline-none font-bold text-blue-600"
                              autoFocus
                            />
                          </div>
                          <button 
                            onClick={() => handleSave(service)}
                            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition-all"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </button>
                          <button 
                            onClick={() => setEditingId(null)}
                            className="p-2 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300 transition-all"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </div>
                      ) : (
                        <div 
                          onClick={() => handleEdit(service)}
                          className="flex items-center space-x-4 cursor-pointer hover:bg-white p-2 rounded-lg transition-all"
                        >
                          <div className="text-right">
                            <div className="text-lg font-black text-slate-900">${service.unitPrice.toFixed(2)}</div>
                            <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Monthly</div>
                          </div>
                          <div className="text-slate-300 group-hover:text-blue-500">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                             </svg>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


import React from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend
} from 'recharts';
import { CloudService, SelectionItem, ServiceCategory } from '../types';

interface DashboardProps {
  services: CloudService[];
  selections: SelectionItem[];
}

const COLORS = [
  '#3B82F6', '#10B981', '#F59E0B', '#EF4444', 
  '#8B5CF6', '#EC4899', '#06B6D4', '#6366F1'
];

export const Dashboard: React.FC<DashboardProps> = ({ services, selections }) => {
  const dataByCategory = Object.values(ServiceCategory).map(cat => {
    const total = selections.reduce((acc, sel) => {
      const service = services.find(s => s.id === sel.serviceId);
      if (service?.category === cat) {
        return acc + (service.unitPrice * sel.quantity * sel.months);
      }
      return acc;
    }, 0);
    return { name: cat, value: parseFloat(total.toFixed(2)) };
  }).filter(d => d.value > 0);

  const totalMonthlyCost = dataByCategory.reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
      <div className="lg:col-span-7 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Cost Distribution</h3>
        <div className="h-72">
          {dataByCategory.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {dataByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                <Legend layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-300">
              No data to display. Start adding services below.
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-5 bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-center bg-gradient-to-br from-white to-slate-50">
        <div className="text-center">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full">Total Estimation</span>
          <div className="text-6xl font-black text-slate-900 mt-4">
            ${totalMonthlyCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 text-left">
            {dataByCategory.map((d, idx) => (
              <div key={d.name} className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                <div className="flex items-center text-[10px] font-bold text-slate-400 uppercase mb-1 truncate">
                   <div className="w-2 h-2 rounded-full mr-2 flex-shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                   {d.name}
                </div>
                <div className="text-sm font-bold text-slate-800">${d.value.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

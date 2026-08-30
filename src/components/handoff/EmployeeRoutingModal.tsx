import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Employee } from '../../types';
import { getEmployees } from '../../services/employeeService';
import { Check, Send, Globe, Users } from 'lucide-react';

interface EmployeeRoutingModalProps {
  isOpen: boolean;
  onClose: () => void;
  detectedLanguage: string;
  onAssign: (employee: Employee) => void;
}

export const EmployeeRoutingModal: React.FC<EmployeeRoutingModalProps> = ({
  isOpen,
  onClose,
  detectedLanguage,
  onAssign,
}) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');

  useEffect(() => {
    getEmployees().then((data) => {
      // Sort priority: matching language first, available status first
      const sorted = [...data].sort((a, b) => {
        const aMatchesLang = a.languages.includes(detectedLanguage);
        const bMatchesLang = b.languages.includes(detectedLanguage);
        if (aMatchesLang && !bMatchesLang) return -1;
        if (!aMatchesLang && bMatchesLang) return 1;
        if (a.status === 'Available' && b.status !== 'Available') return -1;
        if (a.status !== 'Available' && b.status === 'Available') return 1;
        return 0;
      });
      setEmployees(sorted);
      if (sorted.length > 0) {
        setSelectedId(sorted[0].id);
      }
    });
  }, [detectedLanguage]);

  const selectedEmployee = employees.find((e) => e.id === selectedId);

  const handleConfirm = () => {
    if (selectedEmployee) {
      onAssign(selectedEmployee);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Who should handle this?"
      subtitle="Route low-confidence conversation to a regional language specialist"
      maxWidth="md"
    >
      <div className="space-y-4">
        {/* Language Badge indicator */}
        <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-neutral-500" />
            <span className="text-xs font-semibold text-neutral-600">Detected Language:</span>
          </div>
          <span className="text-xs font-bold text-neutral-900 bg-white px-2.5 py-1 rounded-md border border-neutral-200 shadow-2xs">
            {detectedLanguage}
          </span>
        </div>

        {/* Employee List */}
        <div className="space-y-2 max-h-72 overflow-y-auto">
          {employees.map((emp) => {
            const isLangMatch = emp.languages.includes(detectedLanguage);
            const isSelected = emp.id === selectedId;
            const isAvailable = emp.status === 'Available';

            return (
              <div
                key={emp.id}
                onClick={() => setSelectedId(emp.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'border-black bg-neutral-50/90 shadow-2xs'
                    : 'border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={emp.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                      alt={emp.name}
                      className="w-10 h-10 rounded-full object-cover ring-1 ring-black/5"
                    />
                    <span
                      className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                        isAvailable ? 'bg-emerald-500' : emp.status === 'Busy' ? 'bg-amber-500' : 'bg-neutral-400'
                      }`}
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#1D1D1F]">{emp.name}</span>
                      {isLangMatch && (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                          Native match
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-500">
                      {emp.languages.join(' · ')} · {emp.department}
                    </p>
                    <span
                      className={`text-[11px] font-medium ${
                        isAvailable ? 'text-emerald-600' : emp.status === 'Busy' ? 'text-amber-600' : 'text-neutral-400'
                      }`}
                    >
                      ● {emp.status}
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'border-black bg-black text-white'
                        : 'border-neutral-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
          <Button variant="outline" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            icon={<Send className="w-3.5 h-3.5 text-white" />}
            onClick={handleConfirm}
          >
            Forward to {selectedEmployee?.name.split(' ')[0] || 'Employee'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

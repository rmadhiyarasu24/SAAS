import React, { useState, useEffect } from 'react';
import { Employee } from '../types';
import { getEmployees, addEmployee, updateEmployee } from '../services/employeeService';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { Building, Globe, Users, Plus, Check, Save, UserCheck, Shield } from 'lucide-react';

export const Settings: React.FC = () => {
  // Company state
  const [companyName, setCompanyName] = useState('SmartZone Solutions & Retail');
  const [industry, setIndustry] = useState('Electronics Retail & Enterprise Solutions');
  const [description, setDescription] = useState('Universal sales operations workspace leveraging speech intelligence and rapid follow-ups.');
  const [products, setProducts] = useState('iPhone 15 Series, Enterprise SaaS Cloud, Commercial EV Fleet, Group Health Cover');
  const [targetCustomers, setTargetCustomers] = useState('Retail consumers, Corporate procurement leads, Small business owners');
  const [assistantName, setAssistantName] = useState('SAAS');

  // Supported languages state
  const [supportedLanguages, setSupportedLanguages] = useState<string[]>([
    'English',
    'Tamil',
    'Hindi',
    'Telugu',
    'Malayalam',
    'Kannada',
  ]);

  // Employee Directory state
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isAddEmployeeModalOpen, setIsAddEmployeeModalOpen] = useState(false);
  const [newEmpName, setNewEmpName] = useState('');
  const [newEmpLanguages, setNewEmpLanguages] = useState<string[]>(['English', 'Tamil']);
  const [newEmpDept, setNewEmpDept] = useState('Sales');
  const [newEmpStatus, setNewEmpStatus] = useState<'Available' | 'Busy' | 'Offline'>('Available');
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    getEmployees().then(setEmployees);
  }, []);

  const toggleLanguage = (lang: string) => {
    if (supportedLanguages.includes(lang)) {
      setSupportedLanguages((prev) => prev.filter((l) => l !== lang));
    } else {
      setSupportedLanguages((prev) => [...prev, lang]);
    }
  };

  const handleSaveCompanySettings = () => {
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleCreateEmployee = () => {
    if (!newEmpName.trim()) return;
    const newEmp: Employee = {
      id: `emp_${Date.now()}`,
      name: newEmpName,
      role: 'Sales Representative',
      department: newEmpDept,
      languages: newEmpLanguages,
      status: newEmpStatus,
      avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
      activeHandoffsCount: 0,
    };
    addEmployee(newEmp);
    setEmployees((prev) => [...prev, newEmp]);
    setIsAddEmployeeModalOpen(false);
    setNewEmpName('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200 max-w-4xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
            Settings & Workspace Configuration
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Manage company profile, regional language routing, and employee assignments.
          </p>
        </div>

        {savedBanner && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold animate-in fade-in">
            <Check className="w-3.5 h-3.5 text-emerald-600" />
            <span>Settings saved successfully</span>
          </div>
        )}
      </div>

      {/* 1. Company Configuration */}
      <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-neutral-100">
          <Building className="w-5 h-5 text-neutral-600" />
          <h3 className="text-base font-bold text-[#1D1D1F]">Company Profile</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
              Company Name
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black bg-neutral-50/50 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
              Industry Vertical
            </label>
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black bg-neutral-50/50 focus:bg-white"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
              Company Description & Value Proposition
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black bg-neutral-50/50 focus:bg-white font-sans"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
              Products & Services Portfolio
            </label>
            <input
              type="text"
              value={products}
              onChange={(e) => setProducts(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black bg-neutral-50/50 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
              AI Assistant Agent Name
            </label>
            <input
              type="text"
              value={assistantName}
              onChange={(e) => setAssistantName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black bg-neutral-50/50 focus:bg-white"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button
            size="md"
            variant="primary"
            icon={<Save className="w-3.5 h-3.5" />}
            onClick={handleSaveCompanySettings}
          >
            Save Company Profile
          </Button>
        </div>
      </div>

      {/* 2. Supported Regional Languages */}
      <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-neutral-100">
          <Globe className="w-5 h-5 text-neutral-600" />
          <div>
            <h3 className="text-base font-bold text-[#1D1D1F]">Supported Regional Languages</h3>
            <p className="text-xs text-neutral-400">
              Languages recognized for automated voice and text transcription
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { id: 'English', native: 'English' },
            { id: 'Tamil', native: 'தமிழ்' },
            { id: 'Hindi', native: 'हिन्दी' },
            { id: 'Telugu', native: 'తెలుగు' },
            { id: 'Malayalam', native: 'മലയാളം' },
            { id: 'Kannada', native: 'ಕನ್ನಡ' },
          ].map((lang) => {
            const isChecked = supportedLanguages.includes(lang.id);
            return (
              <div
                key={lang.id}
                onClick={() => toggleLanguage(lang.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isChecked
                    ? 'border-black bg-neutral-50/80 shadow-2xs'
                    : 'border-neutral-200 bg-white hover:bg-neutral-50'
                }`}
              >
                <div>
                  <span className="text-xs font-bold text-[#1D1D1F] block">{lang.id}</span>
                  <span className="text-[11px] text-neutral-400">{lang.native}</span>
                </div>
                <div
                  className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                    isChecked ? 'border-black bg-black text-white' : 'border-neutral-300'
                  }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Regional Employee Directory for Human Handoffs */}
      <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-neutral-600" />
            <div>
              <h3 className="text-base font-bold text-[#1D1D1F]">Employee Directory</h3>
              <p className="text-xs text-neutral-400">
                Staff members designated for regional language handoffs
              </p>
            </div>
          </div>

          <Button
            size="sm"
            variant="outline"
            icon={<Plus className="w-3.5 h-3.5" />}
            onClick={() => setIsAddEmployeeModalOpen(true)}
          >
            Add Team Member
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {employees.map((emp) => (
            <div
              key={emp.id}
              className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={emp.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                  alt={emp.name}
                  className="w-10 h-10 rounded-full object-cover ring-1 ring-black/5"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#1D1D1F]">{emp.name}</h4>
                  <p className="text-[11px] text-neutral-500 font-medium">
                    {emp.languages.join(' · ')}
                  </p>
                  <span className="text-[10px] text-neutral-400 block">{emp.department}</span>
                </div>
              </div>

              <span
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                  emp.status === 'Available'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}
              >
                ● {emp.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Employee Modal */}
      {isAddEmployeeModalOpen && (
        <Modal
          isOpen={isAddEmployeeModalOpen}
          onClose={() => setIsAddEmployeeModalOpen(false)}
          title="Add Sales Team Member"
          subtitle="Configure regional language proficiencies"
          maxWidth="md"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={newEmpName}
                onChange={(e) => setNewEmpName(e.target.value)}
                placeholder="e.g. Sangeetha Krishnan"
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                Department
              </label>
              <input
                type="text"
                value={newEmpDept}
                onChange={(e) => setNewEmpDept(e.target.value)}
                placeholder="e.g. Enterprise Sales"
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                Languages Spoken
              </label>
              <div className="flex flex-wrap gap-2 pt-1">
                {['English', 'Tamil', 'Hindi', 'Telugu', 'Malayalam', 'Kannada'].map((l) => {
                  const isSelected = newEmpLanguages.includes(l);
                  return (
                    <button
                      key={l}
                      type="button"
                      onClick={() => {
                        if (isSelected) {
                          setNewEmpLanguages((prev) => prev.filter((x) => x !== l));
                        } else {
                          setNewEmpLanguages((prev) => [...prev, l]);
                        }
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                        isSelected
                          ? 'bg-black text-white'
                          : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                      }`}
                    >
                      {l}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
              <Button variant="outline" size="md" onClick={() => setIsAddEmployeeModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="md" onClick={handleCreateEmployee}>
                Add Member
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { Users, FileText, Shield, Plus, Edit, Eye } from 'lucide-react';
import { UserProfile } from '../App';

interface SuccessionProps {
  userProfile: UserProfile;
}

interface Nominee {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email: string;
  sharePercentage: number;
  accessCode: string;
}

const Succession: React.FC<SuccessionProps> = ({ userProfile }) => {
  const [showNomineeForm, setShowNomineeForm] = useState(false);
  const [showWillForm, setShowWillForm] = useState(false);
  const [nominees, setNominees] = useState<Nominee[]>([
    {
      id: '1',
      name: userProfile.nomineeName,
      relationship: 'Spouse',
      phone: userProfile.nomineePhone,
      email: 'nominee@example.com',
      sharePercentage: 100,
      accessCode: 'TJ-' + Math.random().toString(36).substr(2, 6).toUpperCase()
    }
  ]);

  const [willDocument, setWillDocument] = useState({
    isUploaded: false,
    fileName: '',
    lastUpdated: ''
  });

  const categories = [
    { name: 'Stocks', count: 12 },
    { name: 'Mutual Funds', count: 8 },
    { name: 'Insurance', count: 3 },
    { name: 'Gold/Bonds', count: 2 },
    { name: 'Others', count: 1 }
  ];

  const legalChecklist = [
    { item: 'Valid Will Document', completed: willDocument.isUploaded },
    { item: 'Nominee Details Updated', completed: nominees.length > 0 },
    { item: 'Insurance Beneficiaries', completed: false },
    { item: 'Bank Account Nominees', completed: false },
    { item: 'Demat Account Nominees', completed: true },
    { item: 'Legal Consultation', completed: false }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setWillDocument({
        isUploaded: true,
        fileName: file.name,
        lastUpdated: new Date().toLocaleDateString()
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-4xl font-bold text-black mb-2">Succession & Will Management</h1>
        <p className="text-gray-600">Secure your family's financial future</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Nominee Management */}
        <div className="space-y-6">
          <div className="bg-white border-2 border-gray-200 p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
              <h2 className="text-lg sm:text-2xl font-semibold flex items-center">
                <Users className="mr-3" size={24} />
                Nominee Management
              </h2>
              <button
                onClick={() => setShowNomineeForm(true)}
                className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 transition-colors flex items-center space-x-2 text-sm sm:text-base"
              >
                <Plus size={16} />
                <span>Add Nominee</span>
              </button>
            </div>

            <div className="space-y-4">
              {nominees.map((nominee) => (
                <div key={nominee.id} className="border border-gray-200 p-4 hover:border-gray-400 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-base sm:text-lg">{nominee.name}</h3>
                      <p className="text-gray-600">{nominee.relationship}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-gray-600 hover:text-black">
                        <Edit size={16} />
                      </button>
                      <button className="text-gray-600 hover:text-black">
                        <Eye size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Phone:</span>
                      <p className="font-medium">{nominee.phone}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Share:</span>
                      <p className="font-medium">{nominee.sharePercentage}%</p>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-gray-600">Access Code:</span>
                      <p className="font-mono text-xs bg-gray-100 px-2 py-1 inline-block">{nominee.accessCode}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Will Document */}
          <div className="bg-white border-2 border-gray-200 p-4 sm:p-6">
            <h2 className="text-lg sm:text-2xl font-semibold mb-6 flex items-center">
              <FileText className="mr-3" size={24} />
              Will Document
            </h2>

            {willDocument.isUploaded ? (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 p-4">
                  <div className="flex items-center space-x-3">
                    <Shield size={20} className="text-green-600" />
                    <div>
                      <p className="font-medium">Will Document Uploaded</p>
                      <p className="text-sm text-gray-600">{willDocument.fileName}</p>
                      <p className="text-sm text-gray-500">Last updated: {willDocument.lastUpdated}</p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowWillForm(true)}
                  className="w-full border-2 border-blue-600 text-blue-600 py-3 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  Update Will Document
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 p-6 sm:p-8 text-center hover:border-black transition-colors">
                  <FileText size={48} className="mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 mb-4">Upload your will document or create a new one</p>
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    id="will-upload"
                  />
                  <label
                    htmlFor="will-upload"
                    className="bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 cursor-pointer hover:bg-blue-700 transition-colors inline-block text-sm sm:text-base"
                  >
                    Upload Will
                  </label>
                </div>
                <button
                  onClick={() => setShowWillForm(true)}
                  className="w-full border-2 border-blue-600 text-blue-600 py-3 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  Draft New Will
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Asset-Nominee Mapping */}
          <div className="bg-white border-2 border-gray-200 p-4 sm:p-6">
            <h2 className="text-lg sm:text-2xl font-semibold mb-6">Asset-Nominee Mapping</h2>
            <div className="space-y-4">
              {categories.map((category, index) => (
                <div key={index} className="border border-gray-200 p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium">{category.name}</h3>
                    <span className="text-sm text-gray-500">{category.count} assets</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
                    <span className="text-sm text-gray-600">Mapped to:</span>
                    <select className="w-full sm:w-auto border border-gray-300 px-3 py-1 text-sm focus:border-black focus:outline-none">
                      <option>Select Nominee</option>
                      {nominees.map(nominee => (
                        <option key={nominee.id} value={nominee.id}>{nominee.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legal Checklist */}
          <div className="bg-white border-2 border-gray-200 p-4 sm:p-6">
            <h2 className="text-lg sm:text-2xl font-semibold mb-6">Legal Documentation Checklist</h2>
            <div className="space-y-3">
              {legalChecklist.map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-5 h-5 border-2 flex items-center justify-center ${
                    item.completed ? 'bg-black border-black' : 'border-gray-300'
                  }`}>
                    {item.completed && <div className="w-2 h-2 bg-white"></div>}
                  </div>
                  <span className={`${item.completed ? 'text-black line-through' : 'text-gray-700'}`}>
                    {item.item}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-3">
                Completion: {legalChecklist.filter(item => item.completed).length}/{legalChecklist.length} items
              </p>
              <div className="w-full bg-gray-200 h-2">
                <div 
                  className="bg-black h-2 transition-all duration-300"
                  style={{ 
                    width: `${(legalChecklist.filter(item => item.completed).length / legalChecklist.length) * 100}%` 
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Succession;
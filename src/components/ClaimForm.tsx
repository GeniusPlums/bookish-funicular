import React from 'react';
import { useForm } from 'react-hook-form';
import { X, Upload, AlertTriangle } from 'lucide-react';

interface ClaimFormProps {
  onClose: () => void;
}

interface ClaimData {
  policyId: string;
  investmentType: string;
  claimReason: string;
  claimAmount: number;
  description: string;
  nomineeName: string;
  nomineePhone: string;
  nomineeEmail: string;
}

const ClaimForm: React.FC<ClaimFormProps> = ({ onClose }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<ClaimData>();

  const onSubmit = (data: ClaimData) => {
    console.log('Claim submitted:', data);
    alert('Claim submitted successfully! We will contact you within 24 hours.');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
      <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b-2 border-gray-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold flex items-center">
            <AlertTriangle className="mr-3 text-red-600" size={24} />
            Report Insurance/Investment Claim
          </h2>
          <button onClick={onClose} className="text-gray-600 hover:text-black">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Policy/Investment Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Policy/Investment ID</label>
              <input
                {...register('policyId', { required: 'Policy ID is required' })}
                className="w-full p-3 border-2 border-gray-300 focus:border-black focus:outline-none transition-colors"
                placeholder="Enter policy or investment ID"
              />
              {errors.policyId && <p className="text-red-600 text-sm mt-1">{errors.policyId.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Investment Type</label>
              <select
                {...register('investmentType', { required: 'Investment type is required' })}
                className="w-full p-3 border-2 border-gray-300 focus:border-black focus:outline-none transition-colors"
              >
                <option value="">Select type</option>
                <option value="life-insurance">Life Insurance</option>
                <option value="health-insurance">Health Insurance</option>
                <option value="mutual-fund">Mutual Fund</option>
                <option value="stocks">Stocks</option>
                <option value="bonds">Bonds/Gold</option>
                <option value="other">Other</option>
              </select>
              {errors.investmentType && <p className="text-red-600 text-sm mt-1">{errors.investmentType.message}</p>}
            </div>
          </div>

          {/* Claim Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Claim Reason</label>
              <select
                {...register('claimReason', { required: 'Claim reason is required' })}
                className="w-full p-3 border-2 border-gray-300 focus:border-black focus:outline-none transition-colors"
              >
                <option value="">Select reason</option>
                <option value="death">Death Claim</option>
                <option value="maturity">Policy Maturity</option>
                <option value="medical">Medical Emergency</option>
                <option value="accident">Accident</option>
                <option value="disability">Disability</option>
                <option value="surrender">Policy Surrender</option>
                <option value="other">Other</option>
              </select>
              {errors.claimReason && <p className="text-red-600 text-sm mt-1">{errors.claimReason.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Claim Amount (₹)</label>
              <input
                {...register('claimAmount', { 
                  required: 'Claim amount is required',
                  min: { value: 1, message: 'Amount must be greater than 0' }
                })}
                type="number"
                className="w-full p-3 border-2 border-gray-300 focus:border-black focus:outline-none transition-colors"
                placeholder="Enter claim amount"
              />
              {errors.claimAmount && <p className="text-red-600 text-sm mt-1">{errors.claimAmount.message}</p>}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              {...register('description', { required: 'Description is required' })}
              rows={4}
              className="w-full p-3 border-2 border-gray-300 focus:border-black focus:outline-none transition-colors"
              placeholder="Provide detailed information about the claim..."
            />
            {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description.message}</p>}
          </div>

          {/* Nominee Details */}
          <div className="bg-gray-50 p-6 border-2 border-gray-200">
            <h3 className="text-lg font-semibold mb-4">Nominee Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nominee Name</label>
                <input
                  {...register('nomineeName', { required: 'Nominee name is required' })}
                  className="w-full p-3 border-2 border-gray-300 focus:border-black focus:outline-none transition-colors"
                  placeholder="Enter nominee name"
                />
                {errors.nomineeName && <p className="text-red-600 text-sm mt-1">{errors.nomineeName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nominee Phone</label>
                <input
                  {...register('nomineePhone', { required: 'Nominee phone is required' })}
                  className="w-full p-3 border-2 border-gray-300 focus:border-black focus:outline-none transition-colors"
                  placeholder="Enter nominee phone"
                />
                {errors.nomineePhone && <p className="text-red-600 text-sm mt-1">{errors.nomineePhone.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nominee Email</label>
                <input
                  {...register('nomineeEmail', { required: 'Nominee email is required' })}
                  type="email"
                  className="w-full p-3 border-2 border-gray-300 focus:border-black focus:outline-none transition-colors"
                  placeholder="Enter nominee email"
                />
                {errors.nomineeEmail && <p className="text-red-600 text-sm mt-1">{errors.nomineeEmail.message}</p>}
              </div>
            </div>
          </div>

          {/* Document Upload */}
          <div className="border-2 border-dashed border-gray-300 p-8 text-center hover:border-black transition-colors">
            <Upload size={48} className="mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 mb-4">Upload supporting documents</p>
            <input
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              className="hidden"
              id="claim-docs"
            />
            <label
              htmlFor="claim-docs"
              className="bg-black text-white px-6 py-3 cursor-pointer hover:bg-gray-800 transition-colors inline-block"
            >
              Choose Files
            </label>
          </div>

          {/* Submit Button */}
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border-2 border-gray-300 text-gray-700 py-3 hover:border-gray-400 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-red-600 text-white py-3 hover:bg-red-700 transition-colors font-semibold"
            >
              Submit Claim
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClaimForm;
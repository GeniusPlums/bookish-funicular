import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Upload, CheckCircle, User, Mail, Phone, CreditCard, Calendar, Users } from 'lucide-react';
import { UserProfile } from '../App';

interface WelcomeProps {
  onKycComplete: (profile: UserProfile) => void;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  pan: string;
  aadhaar: string;
  dateOfBirth: string;
  nomineeName: string;
  nomineePhone: string;
}

const Welcome: React.FC<WelcomeProps> = ({ onKycComplete }) => {
  const [step, setStep] = useState<'welcome' | 'kyc'>('welcome');
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    onKycComplete({
      ...data,
      isKycComplete: true
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const fileNames = files.map(file => file.name);
    setUploadedFiles(prev => [...prev, ...fileNames]);
  };

  if (step === 'welcome') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center">
          <h1 className="text-6xl font-bold text-white mb-8 tracking-tight">Tejori</h1>
          <p className="text-gray-300 text-lg mb-12 leading-relaxed">
            Your comprehensive wealth management platform. Track, grow, and secure your financial future.
          </p>
          <button
            onClick={() => setStep('kyc')}
            className="w-full bg-blue-600 text-white py-4 px-8 text-lg font-semibold hover:bg-blue-700 transition-colors duration-200 border-2 border-blue-600"
          >
            Start Your Journey
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-2xl sm:text-4xl font-bold text-black mb-4">Welcome to Tejori</h1>
          <p className="text-gray-600 text-base sm:text-lg">Complete your KYC to unlock your wealth dashboard</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Personal Information */}
          <div className="bg-gray-50 p-4 sm:p-8 border-2 border-gray-200">
            <h2 className="text-lg sm:text-2xl font-semibold mb-6 flex items-center">
              <User className="mr-3" size={24} />
              Personal Information
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  {...register('name', { required: 'Name is required' })}
                  className="w-full p-3 border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="Enter your full name"
                />
                {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                  })}
                  type="email"
                  className="w-full p-3 border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="Enter your email"
                />
                {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  {...register('phone', { required: 'Phone is required' })}
                  className="w-full p-3 border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="Enter your phone number"
                />
                {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                <input
                  {...register('dateOfBirth', { required: 'Date of birth is required' })}
                  type="date"
                  className="w-full p-3 border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                />
                {errors.dateOfBirth && <p className="text-red-600 text-sm mt-1">{errors.dateOfBirth.message}</p>}
              </div>
            </div>
          </div>

          {/* Government IDs */}
          <div className="bg-gray-50 p-4 sm:p-8 border-2 border-gray-200">
            <h2 className="text-lg sm:text-2xl font-semibold mb-6 flex items-center">
              <CreditCard className="mr-3" size={24} />
              Identity Verification
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">PAN Number</label>
                <input
                  {...register('pan', { 
                    required: 'PAN is required',
                    pattern: { value: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, message: 'Invalid PAN format' }
                  })}
                  className="w-full p-3 border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors uppercase"
                  placeholder="ABCDE1234F"
                />
                {errors.pan && <p className="text-red-600 text-sm mt-1">{errors.pan.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Aadhaar Number</label>
                <input
                  {...register('aadhaar', { 
                    required: 'Aadhaar is required',
                    pattern: { value: /^[0-9]{12}$/, message: 'Invalid Aadhaar format' }
                  })}
                  className="w-full p-3 border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="123456789012"
                />
                {errors.aadhaar && <p className="text-red-600 text-sm mt-1">{errors.aadhaar.message}</p>}
              </div>
            </div>
          </div>

          {/* Nominee Details */}
          <div className="bg-gray-50 p-4 sm:p-8 border-2 border-gray-200">
            <h2 className="text-lg sm:text-2xl font-semibold mb-6 flex items-center">
              <Users className="mr-3" size={24} />
              Nominee Information
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nominee Name</label>
                <input
                  {...register('nomineeName', { required: 'Nominee name is required' })}
                  className="w-full p-3 border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="Enter nominee full name"
                />
                {errors.nomineeName && <p className="text-red-600 text-sm mt-1">{errors.nomineeName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nominee Phone</label>
                <input
                  {...register('nomineePhone', { required: 'Nominee phone is required' })}
                  className="w-full p-3 border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  placeholder="Enter nominee phone number"
                />
                {errors.nomineePhone && <p className="text-red-600 text-sm mt-1">{errors.nomineePhone.message}</p>}
              </div>
            </div>
          </div>

          {/* Document Upload */}
          <div className="bg-gray-50 p-4 sm:p-8 border-2 border-gray-200">
            <h2 className="text-lg sm:text-2xl font-semibold mb-6 flex items-center">
              <Upload className="mr-3" size={24} />
              Upload Documents
            </h2>
            
            <div className="border-2 border-dashed border-gray-300 p-6 sm:p-8 text-center hover:border-black transition-colors">
              <Upload size={48} className="mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 mb-4">Upload ID Proof (PAN, Aadhaar, Passport)</p>
              <input
                type="file"
                onChange={handleFileUpload}
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 cursor-pointer hover:bg-blue-700 transition-colors inline-block text-sm sm:text-base"
              >
                Choose Files
              </label>
            </div>

            {uploadedFiles.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold mb-3">Uploaded Files:</h3>
                <ul className="space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <li key={index} className="flex items-center text-sm">
                      <CheckCircle size={16} className="text-green-600 mr-2" />
                      {file}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 sm:py-4 text-base sm:text-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
          >
            Complete KYC & Access Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default Welcome;
import React, { useState } from 'react';

interface CreateCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
  // We added targetAmount (a number) to this function!
  onCreate: (name: string, targetAmount: number, details: string) => void;
}

export default function CreateCampaignModal({ isOpen, onClose, onCreate }: CreateCampaignModalProps) {
  const [campaignName, setCampaignName] = useState('');
  const [targetAmount, setTargetAmount] = useState(''); // New state for target amount
  const [beneficiaryDetails, setBeneficiaryDetails] = useState('');

  if (!isOpen) return null;

  const handleSubmit = () => {
    // Stop if any fields are empty
    if (!campaignName.trim() || !targetAmount.trim() || !beneficiaryDetails.trim()) return;
    
    // Convert the target amount from a string to a real number
    const amount = parseFloat(targetAmount);
    if (isNaN(amount)) return; 

    onCreate(campaignName, amount, beneficiaryDetails);
    
    // Reset the form for the next time
    setCampaignName('');
    setTargetAmount('');
    setBeneficiaryDetails('');
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-[#E7D6D3] rounded-3xl p-10 w-full max-w-2xl shadow-xl relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-600 hover:text-black">✖</button>
        <h2 className="text-[#62312A] text-3xl font-bold text-center mb-10">Create New Campaign</h2>
        <div className="space-y-6">
          
          <div>
            <label className="block text-[#62312A] font-semibold mb-2">Campaign Name</label>
            <input type="text" placeholder="Enter campaign name" value={campaignName} onChange={(e) => setCampaignName(e.target.value)} className="w-full bg-white text-[#62312A] text-lg p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A7413E]" />
          </div>

          {/*  NEW TARGET AMOUNT FIELD  */}
          <div>
            <label className="block text-[#62312A] font-semibold mb-2">Target Amount</label>
            <input type="number" min="0" placeholder="Enter target amount" value={targetAmount} onChange={(e) => setTargetAmount(e.target.value)} className="w-full bg-white text-[#62312A] text-lg p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A7413E]" />
          </div>

          <div>
            <label className="block text-[#62312A] font-semibold mb-2">Beneficiary Details</label>
            <textarea placeholder="Enter beneficiary details" rows={4} value={beneficiaryDetails} onChange={(e) => setBeneficiaryDetails(e.target.value)} className="w-full bg-white text-[#62312A] text-lg p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A7413E] resize-none" />
          </div>
          
        </div>
        <div className="flex justify-center gap-6 mt-12">
          <button onClick={onClose} className="bg-[#DDE2E7] text-[#62312A] text-lg font-bold px-12 py-3.5 rounded-2xl">Cancel</button>
          <button onClick={handleSubmit} className="bg-[#A7413E] text-white text-lg font-bold px-12 py-3.5 rounded-2xl">Create Campaign</button>
        </div>
      </div>
    </div>
  );
}
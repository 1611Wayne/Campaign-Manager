'use client';

import { useState } from 'react';
import { Campaign } from '../../types/campaign';
import CampaignCard from '../../components/CampaignCard';
import CreateCampaignModal from '../../components/CreateCampaignModal';
import AdminApprovalModal from '../../components/AdminApprovalModal';

export default function Dashboard() {
  // 👇 WE ADDED MOCK DATA HERE IN THE INITIAL STATE 👇
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: 1,
      title: "Children's Education Fund",
      beneficiary: "Local Orphanage",
      raised: 7500,
      goal: 10000,
      donors: 142,
      endDate: "Oct 15, 2026",
      status: "Active",
    },
    {
      id: 2,
      title: "Typhoon Emergency Relief",
      beneficiary: "Red Cross Philippines",
      raised: 12000,
      goal: 12000,
      donors: 350,
      endDate: "Sept 30, 2026",
      status: "Completed",
    },
    {
      id: 3,
      title: "Community Clean Water Project",
      beneficiary: "San Miguel Barangay",
      raised: 0,
      goal: 5000,
      donors: 0,
      endDate: "Nov 01, 2026",
      status: "Pending",
    }
  ]);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const handleCreate = (name: string, details: string) => {
    const newCampaign: Campaign = {
      id: Date.now(),
      title: name,
      beneficiary: details,
      raised: 0,
      goal: 10000, 
      donors: 0,
      endDate: 'TBD',
      status: 'Pending',
    };
    setCampaigns((prev) => [newCampaign, ...prev]);
    setIsCreateOpen(false);
    setIsAdminOpen(true); 
  };

  return (
    <div 
      className="min-h-screen bg-[#F2EBED] bg-cover bg-center bg-fixed" 
      style={{ backgroundImage: "url('/images/background.jpg')" }}
    >
      <header className="bg-[#F2EBED]/90 border-b border-[#E7D6D3] p-6 flex justify-between items-center">
        <img src="/images/logo_h.png" alt="Logo" className="h-10 w-10 object-contain" />
        <button onClick={() => setIsCreateOpen(true)} className="bg-[#A7413E] text-white text-sm font-semibold px-6 py-3 rounded-2xl hover:opacity-90">
          + Create New Campaign
        </button>
      </header>

      <main className="p-10 max-w-7xl mx-auto">
        <div className="bg-[#E7D6D3] rounded-2xl p-10 mb-10 shadow-sm">
          <h1 className="text-[#62312A] text-4xl font-extrabold mb-1">My Campaigns</h1>
          <p className="text-[#62312A]">Manage and track all your campaigns</p>
        </div>

        {campaigns.length === 0 ? (
          <div className="text-center py-20 text-[#62312A] font-medium text-xl">You don't have any campaigns yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {campaigns.map((camp) => <CampaignCard key={camp.id} campaign={camp} />)}
          </div>
        )}
      </main>

      <CreateCampaignModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} onCreate={handleCreate} />
      <AdminApprovalModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </div>
  );
}
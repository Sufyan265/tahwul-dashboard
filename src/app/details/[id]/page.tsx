'use client';

import { useState } from 'react';
import { Header } from '@/components/layout';
import detailsData from '@/data/details.json';

export default function DetailsPage() {
  const [activeTab, setActiveTab] = useState<'evidences' | 'table'>('evidences');

  return (
    <>
      <Header />
      <div className="flex-1 overflow-auto bg-[#F8FAFC]">
        {/* Breadcrumb */}
        <div className="px-5 py-3 bg-white border-b border-[#E5E9EF]">
          <div className="flex items-center gap-2 text-xs">
            {detailsData.breadcrumb.map((item, idx) => (
              <span key={idx} className="flex items-center gap-2">
                {idx > 0 && <span className="text-[#9CA3AF]">&gt;</span>}
                <span className={idx === detailsData.breadcrumb.length - 1 ? 'text-[#1F2937] font-medium' : 'text-[#6B7280]'}>
                  {item}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="p-5">
          {/* Title Section */}
          <div className="bg-white rounded-lg border border-[#E5E9EF] p-5 mb-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <p className="text-[10px] text-[#6B7280] mb-1">{detailsData.subtitle}</p>
                <h1 className="text-base font-semibold text-[#1F2937] mb-2">{detailsData.title}</h1>
                <p className="text-xs text-[#6B7280] max-w-2xl">{detailsData.description}</p>
              </div>
              <button className="w-8 h-8 rounded-full bg-[#22C55E] flex items-center justify-center text-white">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Status Counters */}
            <div className="flex items-center gap-6">
              {detailsData.counters.map((counter, idx) => (
                <CounterItem key={idx} counter={counter} />
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setActiveTab('evidences')}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeTab === 'evidences' 
                  ? 'bg-[#1A3A5C] text-white' 
                  : 'bg-white text-[#6B7280] border border-[#E5E9EF]'
              }`}
            >
              Evidences
            </button>
            <button
              onClick={() => setActiveTab('table')}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeTab === 'table' 
                  ? 'bg-[#1A3A5C] text-white' 
                  : 'bg-white text-[#6B7280] border border-[#E5E9EF]'
              }`}
            >
              Table
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'evidences' ? <EvidencesTab /> : <TableTab />}
        </div>
      </div>
    </>
  );
}

function CounterItem({ counter }: { counter: { value: number; label: string; color?: string; icon?: string } }) {
  const colorClasses = {
    red: 'text-[#EF4444]',
    orange: 'text-[#F59E0B]',
    green: 'text-[#22C55E]',
  };
  
  return (
    <div className="flex items-center gap-2">
      <span className={`text-lg font-bold ${colorClasses[counter.color as keyof typeof colorClasses] || 'text-[#3B82F6]'}`}>
        {counter.value}
      </span>
      <span className="text-[10px] text-[#6B7280]">{counter.label}</span>
    </div>
  );
}

function EvidencesTab() {
  return (
    <div className="space-y-4">
      {/* Evidence Details Card */}
      <div className="bg-white rounded-lg border border-[#E5E9EF] overflow-hidden">
        <table className="w-full text-xs">
          <tbody>
            <TableRow label="Objective" value={detailsData.evidences.objective} />
            <TableRow label="Weightage" value={detailsData.evidences.weightage} />
            <TableRow label="Criteria" value={detailsData.evidences.criteria} />
            <TableRow label="Government Criteria" value={detailsData.evidences.governmentCriteria} />
            <TableRow label="Compliance Level" value={detailsData.evidences.complianceLevel} />
            <TableRow label="Evidence Description" value={detailsData.evidences.evidenceDescription} />
            <TableRow label="Assessment Method" value={detailsData.evidences.assessmentMethod} />
            <TableRow label="Target Weight" value={detailsData.evidences.targetWeight} />
            <TableRow label="Status" value={detailsData.evidences.status} isStatus />
          </tbody>
        </table>
      </div>

      {/* Leaders Section */}
      <div className="bg-white rounded-lg border border-[#E5E9EF] p-4">
        <h3 className="text-xs font-semibold text-[#1F2937] mb-3">Leaders</h3>
        <div className="flex gap-4">
          {detailsData.leaders.map((leader, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#1A3A5C] flex items-center justify-center text-white text-xs">
                {leader.name.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-medium text-[#1F2937]">{leader.name}</p>
                <p className="text-[10px] text-[#6B7280]">{leader.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TableRow({ label, value, isStatus }: { label: string; value: string; isStatus?: boolean }) {
  return (
    <tr className="border-b border-[#E5E9EF] last:border-0">
      <td className="py-3 px-4 text-[#6B7280] font-medium w-40 align-top bg-[#F8FAFC]">{label}</td>
      <td className="py-3 px-4 text-[#1F2937]">
        {isStatus ? (
          <span className="px-2 py-1 bg-[#3B82F6]/10 text-[#3B82F6] rounded text-[10px] font-medium">{value}</span>
        ) : value}
      </td>
    </tr>
  );
}

function TableTab() {
  return (
    <div className="space-y-4">
      {/* Data Table */}
      <div className="bg-white rounded-lg border border-[#E5E9EF] overflow-hidden">
        <table className="w-full text-xs">
          <thead className="bg-[#F8FAFC]">
            <tr>
              <th className="py-2.5 px-4 text-left font-medium text-[#6B7280]">Criteria/Evidence</th>
              <th className="py-2.5 px-4 text-left font-medium text-[#6B7280]">Upload Date</th>
              <th className="py-2.5 px-4 text-left font-medium text-[#6B7280]">Doc Type</th>
              <th className="py-2.5 px-4 text-left font-medium text-[#6B7280]">File Type</th>
              <th className="py-2.5 px-4 text-left font-medium text-[#6B7280]">Link</th>
              <th className="py-2.5 px-4 text-left font-medium text-[#6B7280]">Review</th>
              <th className="py-2.5 px-4 text-left font-medium text-[#6B7280]">Status</th>
            </tr>
          </thead>
          <tbody>
            {detailsData.table.map((row) => (
              <tr key={row.id} className="border-t border-[#E5E9EF]">
                <td className="py-2.5 px-4 text-[#1F2937]">{row.criteriaEvidence}</td>
                <td className="py-2.5 px-4 text-[#6B7280]">{row.uploadDate}</td>
                <td className="py-2.5 px-4 text-[#6B7280]">{row.docType}</td>
                <td className="py-2.5 px-4 text-[#6B7280]">{row.fileType}</td>
                <td className="py-2.5 px-4">
                  <a href="#" className="text-[#3B82F6] hover:underline">{row.link}</a>
                </td>
                <td className="py-2.5 px-4">
                  <StatusBadge status={row.review} />
                </td>
                <td className="py-2.5 px-4">
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-2 gap-4">
        {/* Results */}
        <div className="bg-white rounded-lg border border-[#E5E9EF] p-4">
          <h3 className="text-xs font-semibold text-[#1F2937] mb-3">Results</h3>
          <div className="space-y-3">
            {detailsData.results.map((result, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="w-6 h-6 rounded-full bg-[#1A3A5C] flex items-center justify-center text-white text-[8px] flex-shrink-0">
                  {result.user.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-medium text-[#1F2937]">{result.user}</span>
                    <span className="text-[9px] text-[#9CA3AF]">{result.date}</span>
                  </div>
                  <p className="text-[10px] text-[#6B7280]">{result.comment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Provided Evidences */}
        <div className="bg-white rounded-lg border border-[#E5E9EF] p-4">
          <h3 className="text-xs font-semibold text-[#1F2937] mb-3">Provided Evidences</h3>
          <div className="space-y-2">
            {detailsData.providedEvidences.map((evidence, idx) => (
              <div key={idx} className="flex items-center gap-2 p-2 bg-[#F8FAFC] rounded">
                <div className={`w-1.5 h-1.5 rounded-full ${
                  evidence.status === 'new' ? 'bg-[#22C55E]' :
                  evidence.status === 'reviewed' ? 'bg-[#F59E0B]' : 'bg-[#3B82F6]'
                }`} />
                <div className="flex-1">
                  <p className="text-[10px] text-[#1F2937]">{evidence.title}</p>
                  <p className="text-[9px] text-[#9CA3AF]">{evidence.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Evidence Button */}
      <button className="px-4 py-2 bg-[#1A3A5C] text-white text-xs rounded-lg hover:bg-[#1A3A5C]/90">
        + Add Evidence
      </button>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const statusStyles: Record<string, string> = {
    'Pending': 'bg-[#F59E0B]/10 text-[#F59E0B]',
    'pending': 'bg-[#F59E0B]/10 text-[#F59E0B]',
    'Approved': 'bg-[#22C55E]/10 text-[#22C55E]',
    'approved': 'bg-[#22C55E]/10 text-[#22C55E]',
    'uploaded': 'bg-[#3B82F6]/10 text-[#3B82F6]',
  };
  
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${statusStyles[status] || 'bg-[#9CA3AF]/10 text-[#9CA3AF]'}`}>
      {status}
    </span>
  );
}

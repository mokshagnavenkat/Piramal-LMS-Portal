import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { AdminTabId } from '../../data/adminData';

interface AdminSubHeaderProps {
  title: string;
  subtitle?: string;
  tabId: AdminTabId;
  tabLabel: string;
  actions?: React.ReactNode;
}

export const AdminSubHeader: React.FC<AdminSubHeaderProps> = ({
  title,
  subtitle,
  tabId,
  tabLabel,
  actions,
}) => (
  <div className="lxp-card px-5 py-4 flex flex-wrap items-center justify-between gap-3">
    <div>
      <div className="flex items-center gap-2 text-xs text-[#6c757d] dark:text-gray-400 mb-1">
        <Link
          to={`/admin?tab=${tabId}`}
          className="inline-flex items-center gap-1 font-semibold text-[#1a5799] dark:text-[#3ea6ff] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Administration
        </Link>
        <span>/</span>
        <span>{tabLabel}</span>
      </div>
      <h1 className="text-[20px] font-bold text-[#333] dark:text-white leading-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="text-xs text-[#6c757d] dark:text-gray-400 mt-0.5">{subtitle}</p>
      )}
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
  </div>
);

export function downloadCsv(filename: string, headers: string[], rows: Array<Array<string | number | boolean>>) {
  const esc = (v: string | number | boolean) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import {
  TrendingUp, Download, Search, Filter, Music, Disc, User, Tag,
  Database, DollarSign, Activity, FileText, Globe, Layers, MoreVertical,
  ArrowUpDown, ChevronUp, ChevronDown, ArrowUp, ArrowDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Helper for tailwind classes
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Mock Data
const PIE_DATA = [
  { name: 'Spotify', value: 45, color: '#1DB954' },
  { name: 'Apple Music', value: 25, color: '#FC3C44' },
  { name: 'Amazon Music', value: 15, color: '#00A8E1' },
  { name: 'YouTube Music', value: 10, color: '#FF0000' },
  { name: 'Other', value: 5, color: '#6B7280' },
];

const AREA_DATA = [
  { name: 'July', royalty: 45000 },
  { name: 'Aug', royalty: 52000 },
  { name: 'Sep', royalty: 48000 },
  { name: 'Oct', royalty: 61000 },
  { name: 'Nov', royalty: 55000 },
  { name: 'Dec', royalty: 990662 }, // Based on example
];

const SALES_REPORT = [
  {
    month: 'December 2025',
    platform: 'Spotify',
    product: 'Spotify-Product001',
    isrc: 'IND832410001',
    track: 'Aashiqui Mera',
    album: 'Aashiqui',
    artist: 'Dizi Records', // Note: User said Label name Dizi Records, Artist name in example? Let's check.
    label: 'Dizi Records',
    plays: 2373883,
    royalty: 990.662,
    reportId: 'REPID55TY'
  },
  {
    month: 'December 2025',
    platform: 'Apple Music',
    product: 'Apple-Premium',
    isrc: 'IND832410002',
    track: 'Dil Se',
    album: 'Classic Hits',
    artist: 'A.R. Rahman',
    label: 'T-Series',
    plays: 1250000,
    royalty: 450.25,
    reportId: 'REPID55TZ'
  },
  {
    month: 'December 2025',
    platform: 'Amazon Music',
    product: 'Amazon-Unlimited',
    isrc: 'IND832410003',
    track: 'Tum Hi Ho',
    album: 'Aashiqui 2',
    artist: 'Arijit Singh',
    label: 'T-Series',
    plays: 890000,
    royalty: 320.15,
    reportId: 'REPID55TA'
  },
  {
    month: 'November 2025',
    platform: 'Spotify',
    product: 'Spotify-Standard',
    isrc: 'IND832410004',
    track: 'Kesariya',
    album: 'Brahmastra',
    artist: 'Pritam',
    label: 'Sony Music',
    plays: 3500000,
    royalty: 1250.75,
    reportId: 'REPID54XY'
  }
];

const STATS = [
  { label: 'Total Royalty', value: '₹14,25,662', sub: '+12.5% from last month', icon: DollarSign, color: 'text-emerald-400' },
  { label: 'Total Plays', value: '8.2M', sub: '+8.1% from last month', icon: Activity, color: 'text-blue-400' },
  { label: 'Active Reports', value: '42', sub: 'Across 12 platforms', icon: FileText, color: 'text-amber-400' },
  { label: 'Top Platform', value: 'Spotify', sub: '45% of total revenue', icon: Globe, color: 'text-purple-400' },
];

const Card = ({ children, className }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={cn("bg-white border border-slate-200 rounded-2xl p-6 shadow-sm overflow-hidden", className)}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'plays', direction: 'desc' });

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <ArrowUpDown size={14} className="text-slate-300" />;
    return sortConfig.direction === 'asc' ?
      <ArrowUp size={14} className="text-blue-600" /> :
      <ArrowDown size={14} className="text-blue-600" />;
  };

  const sortedData = [...SALES_REPORT].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (typeof aValue === 'string') {
      return sortConfig.direction === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
  });

  const filteredData = sortedData.filter(row =>
    row.track.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.isrc.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.album.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 p-4 md:p-8 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Background Glows (Subtle) */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/50 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-100/50 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Music Distribution Analytics
            </h1>
            <p className="text-slate-500 mt-2">Comprehensive sales and performance insights</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 px-4 py-2 rounded-lg transition-all border border-slate-200">
              <Download size={18} />
              <span>Export CSV</span>
            </button>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all shadow-lg shadow-blue-600/20">
              <TrendingUp size={18} />
              <span>Insights</span>
            </button>
          </div>
        </header>

        {/* Detailed Report Table */}
        <Card className="px-0 py-4 border-slate-200">
          <div className="px-6 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">Sales Report Data</h3>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-full md:w-64 text-slate-900"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-all text-slate-500">
                <Filter size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-500 text-sm uppercase tracking-wider">
                  {[
                    { label: 'Month', key: 'month' },
                    { label: 'Track', key: 'track' },
                    { label: 'Album', key: 'album' },
                    { label: 'ISRC', key: 'isrc' },
                    { label: 'Platform', key: 'platform' },
                    { label: 'Product', key: 'product' },
                    { label: 'Artist', key: 'artist' },
                    { label: 'Label', key: 'label' },
                    { label: 'Plays', key: 'plays' },
                    { label: 'Royalty', key: 'royalty' },
                    { label: 'Report ID', key: 'reportId' }
                  ].map((col) => (
                    <th key={col.key} className="px-6 py-4 font-semibold group cursor-pointer" onClick={() => requestSort(col.key)}>
                      <div className="flex items-center gap-2 hover:text-slate-900 transition-colors">
                        <span>{col.label}</span>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {getSortIcon(col.key)}
                          <Filter size={12} className="text-slate-300 hover:text-blue-500 transition-colors" />
                        </div>
                        {sortConfig.key === col.key && (
                          <div className="opacity-100">{getSortIcon(col.key)}</div>
                        )}
                      </div>
                    </th>
                  ))}
                  <th className="px-6 py-4 font-semibold"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <AnimatePresence>
                  {filteredData.map((row, i) => (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="hover:bg-slate-50 transition-colors group"
                    >
                      <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">
                        {row.month}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                            <Music size={16} />
                          </div>
                          <span className="font-semibold text-slate-900">{row.track}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {row.album}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-xs bg-slate-50 px-2 py-1 rounded border border-slate-200 text-slate-500 group-hover:text-blue-600 transition-colors">
                          {row.isrc}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-800">
                        {row.platform}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {row.product}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-700">
                        {row.artist}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-400 italic">
                        {row.label}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 font-semibold text-blue-600">
                          <Activity size={14} />
                          {row.plays.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col items-end md:items-start gap-1">
                          <span className="font-bold text-emerald-600">₹{row.royalty.toFixed(3)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs font-mono text-slate-400">
                        {row.reportId}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                          <MoreVertical size={20} />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
            <p>Showing 1 to {filteredData.length} of {filteredData.length} reports</p>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-md disabled:opacity-50">Prev</button>
              <button className="px-3 py-1 bg-blue-50 border border-blue-200 text-blue-600 rounded-md">1</button>
              <button className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-md">Next</button>
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <Card key={i} className="flex items-start justify-between border-slate-200">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-400">{stat.sub}</p>
              </div>
              <div className={cn("p-3 rounded-xl bg-slate-50 border border-slate-100", stat.color)}>
                <stat.icon size={24} />
              </div>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Trend */}
          <Card className="lg:col-span-2 border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-900">
                <TrendingUp size={20} className="text-blue-600" />
                Revenue Trend
              </h3>
              <select className="bg-transparent border-none text-sm text-slate-500 focus:ring-0 cursor-pointer">
                <option>Last 6 Months</option>
                <option>Yearly</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={AREA_DATA}>
                  <defs>
                    <linearGradient id="colorRoyalty" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value / 1000}k`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', shadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', borderRadius: '12px', fontSize: '13px' }}
                    itemStyle={{ color: '#1e293b' }}
                  />
                  <Area type="monotone" dataKey="royalty" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorRoyalty)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Platform Distribution */}
          <Card className="border-slate-200">
            <h3 className="text-lg font-semibold mb-8 flex items-center gap-2 text-slate-900">
              <Layers size={20} className="text-purple-600" />
              Platform Share
            </h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={PIE_DATA}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {PIE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', fontSize: '13px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {PIE_DATA.map((platform, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: platform.color }} />
                    <span className="text-slate-500">{platform.name}</span>
                  </div>
                  <span className="font-medium text-slate-700">{platform.value}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Access Control Footer */}
      <footer className="mt-12 text-center text-slate-400 text-xs border-t border-slate-100 pt-8 max-w-7xl mx-auto pb-8">
        <p className="flex items-center justify-center gap-2">
          <Database size={12} /> Secure Analytics Public View • Accessible via Secure Link
        </p>
      </footer>
    </div>
  );
}

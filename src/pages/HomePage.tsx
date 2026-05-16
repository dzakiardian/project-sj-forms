import React, { useState, useMemo } from 'react';
import { 
  Plus, Search, Calendar, Trash2, X, 
  FileText, Briefcase, Users, ArrowUpRight, 
  Clock, CheckCircle2, AlertCircle 
} from 'lucide-react';

// --- Interface untuk Formulir Lowongan ---
interface JobForm {
  id: string;
  position: string;
  department: string;
  status: 'Open' | 'Closed';
  deadline: string;
  applicants: number;
}

const HomePage: React.FC = () => {
  // --- State List Lowongan ---
  const [forms, setForms] = useState<JobForm[]>([
    { id: '1', position: 'Frontend Developer', department: 'Technology', status: 'Open', deadline: '20 Mei 2026', applicants: 12 },
    { id: '2', position: 'UI/UX Designer', department: 'Creative', status: 'Open', deadline: '25 Mei 2026', applicants: 8 },
    { id: '3', position: 'HR Generalist', department: 'HRD', status: 'Closed', deadline: '10 Mei 2026', applicants: 45 },
  ]);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ position: '', department: 'Technology', deadline: '' });

  // --- Filter Search ---
  const filteredForms = useMemo(() => {
    return forms.filter((f) =>
      f.position.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [forms, searchQuery]);

  // --- Handlers ---
  const handleCreateForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.position) return;

    const newForm: JobForm = {
      id: Math.random().toString(36).substr(2, 9),
      position: formData.position,
      department: formData.department,
      status: 'Open',
      deadline: formData.deadline || 'Tanpa Batas',
      applicants: 0,
    };

    setForms([newForm, ...forms]);
    setFormData({ position: '', department: 'Technology', deadline: '' });
    setIsModalOpen(false);
  };

  const deleteForm = (id: string) => {
    setForms(forms.filter(f => f.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* --- HERO HEADER: JUDUL PORTAL --- */}
        <div className="bg-white rounded-[2.5rem] p-10 sm:p-14 shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-50 text-yellow-600 rounded-full text-xs font-bold tracking-widest uppercase">
              <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
              Recruitment Live
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Membantumu dalam meraih <br /> <span className="text-yellow-600">Masa Depan.</span>
            </h1>
            <p className="text-slate-500 text-lg font-medium leading-relaxed">
              Selamat datang di pusat pendataan pelatihan <span className='font-bold text-yellow-600'><span className='text-black'>SJ</span> Carrer</span>. Di sini Anda bisa memantau semua formulir pendaftaran pelatihan yang sedang dibuka secara online dan valid.
            </p>
          </div>
          <div className="hidden lg:block opacity-20">
            <FileText size={120} className="text-slate-900 rotate-12" />
          </div>
        </div>

        {/* --- MAIN SECTION: DAFTAR FORMULIR --- */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          
          {/* Header Internal */}
          <div className="p-8 sm:p-10 pb-0">
            <div className="flex flex-col sm:flex-row items-end justify-between gap-6 mb-8">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-slate-900">Formulir Tersedia</h2>
                <p className="text-slate-400 text-sm font-medium">Kumpulan formulir pendaftaran pelatihan SJ Carrer.</p>
              </div>
              
              <div className="flex items-center gap-3 w-full sm:w-auto">
                {/* Search Bar */}
                <div className="relative flex-1 sm:w-72">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text"
                    placeholder="Cari formulir pendaftaran..."
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-2xl text-sm focus:ring-2 focus:ring-yellow-500/20 transition-all font-medium"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                {/* Action Button */}
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-slate-900 hover:bg-slate-800 text-white p-3.5 rounded-2xl transition-all active:scale-95 shadow-xl shadow-slate-200"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Table Data Lowongan */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-10 py-5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-slate-50">Posisi & Dep.</th>
                  <th className="px-10 py-5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-slate-50">Status</th>
                  <th className="px-10 py-5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-slate-50 text-center">Batas Akhir</th>
                  <th className="px-10 py-5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-slate-50 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredForms.length > 0 ? (
                  filteredForms.map((job) => (
                    <tr key={job.id} className="hover:bg-yellow-50/20 transition-colors group">
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-xl ${job.status === 'Open' ? 'bg-yellow-50 text-yellow-600' : 'bg-slate-100 text-slate-400'}`}>
                            <Briefcase size={20} />
                          </div>
                          <div>
                            <span className="font-bold text-slate-800 block text-lg leading-tight">{job.position}</span>
                            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{job.department}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-6">
                        {job.status === 'Open' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest">
                            <CheckCircle2 size={12} /> Open
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                            <AlertCircle size={12} /> Closed
                          </span>
                        )}
                      </td>
                      <td className="px-10 py-6 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-sm font-bold text-slate-600">{job.deadline}</span>
                          <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                            <Clock size={10} /> Sisa 5 Hari
                          </span>
                        </div>
                      </td>
                      <td className="px-10 py-6 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            className="p-2.5 text-slate-400 hover:text-yellow-600 hover:bg-yellow-50 rounded-xl transition-all"
                            title="Lihat Detail"
                          >
                            <ArrowUpRight size={20} />
                          </button>
                          <button 
                            onClick={() => deleteForm(job.id)}
                            className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                            title="Hapus Lowongan"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-10 py-24 text-center">
                      <div className="flex flex-col items-center justify-center opacity-30">
                        <Users size={48} className="mb-4" />
                        <p className="text-lg font-bold">Belum Ada Lowongan</p>
                        <p className="text-sm">Silahkan tambah lowongan baru untuk memulai.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Summary Footer */}
          <div className="p-6 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            <span>Menampilkan {filteredForms.length} Formulir Aktif</span>
            <span>Update Terakhir: 15 Mei 2026</span>
          </div>
        </div>
      </div>

      {/* --- MODAL BUAT FORMULIR BARU --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative bg-white rounded-[3rem] w-full max-w-lg p-10 shadow-2xl animate-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Buka Lowongan</h2>
                <p className="text-slate-400 font-medium">Isi detail posisi yang ingin Anda buka.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-300 hover:text-slate-900 transition-colors">
                <X size={28} />
              </button>
            </div>
            
            <form onSubmit={handleCreateForm} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3 ml-1">Posisi Pekerjaan</label>
                <input 
                  autoFocus
                  type="text" 
                  required
                  className="w-full px-6 py-4 bg-slate-50 border-none rounded-[1.5rem] focus:ring-4 focus:ring-yellow-500/10 transition-all text-sm font-semibold"
                  placeholder="Contoh: Senior Backend Engineer"
                  value={formData.position}
                  onChange={(e) => setFormData({...formData, position: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3 ml-1">Departemen</label>
                  <select 
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-[1.5rem] focus:ring-4 focus:ring-yellow-500/10 transition-all text-sm font-semibold appearance-none cursor-pointer"
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                  >
                    <option value="Technology">Technology</option>
                    <option value="Creative">Creative</option>
                    <option value="HRD">HRD</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3 ml-1">Deadline</label>
                  <input 
                    type="date" 
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-[1.5rem] focus:ring-4 focus:ring-yellow-500/10 transition-all text-sm font-semibold"
                    value={formData.deadline}
                    onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                  />
                </div>
              </div>
              
              <button 
                type="submit"
                className="w-full py-5 mt-4 bg-yellow-600 hover:bg-yellow-700 text-white font-black rounded-[1.5rem] transition-all shadow-xl shadow-yellow-100 active:scale-[0.98] tracking-widest uppercase text-xs"
              >
                Publikasikan Formulir
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="mt-20 py-10 text-center border-t border-slate-50">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">SJ Carrer &bull; All Rights Reserved 2026</p>
      </footer>
    </div>
  );
};

export default HomePage;
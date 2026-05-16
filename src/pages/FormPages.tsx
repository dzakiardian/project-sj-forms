import React, { useState, useMemo } from 'react';
import { 
  Plus, Search, Calendar, Trash2, X, 
  User, Phone, GraduationCap, ArrowLeft, 
  MoreHorizontal, Download, Filter
} from 'lucide-react';
import { Link } from 'react-router';

// --- Interface untuk Data Pelamar ---
interface Applicant {
  id: string;
  name: string;
  phone: string;
  age: string;
  education: string;
  submittedAt: string;
}

const FormPage: React.FC = () => {
  // --- State List Pelamar ---
  const [applicants, setApplicants] = useState<Applicant[]>([
    { 
      id: '1', 
      name: 'Budi Santoso', 
      phone: '628123456789', 
      age: '24', 
      education: 'S1 Informatika', 
      submittedAt: '15 Mei 2026' 
    },
    { 
      id: '2', 
      name: 'Siti Aminah', 
      phone: '628987654321', 
      age: '22', 
      education: 'D3 Desain Grafis', 
      submittedAt: '14 Mei 2026' 
    },
  ]);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    name: '', 
    phone: '', 
    age: '', 
    education: 'S1 Informatika' 
  });

  // --- Logic Filter Search by Name ---
  const filteredApplicants = useMemo(() => {
    return applicants.filter((a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [applicants, searchQuery]);

  // --- Handlers ---
  const handleAddApplicant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    let formattedPhone = formData.phone.replace(/[^0-9]/g, '');
    if (formattedPhone.startsWith('0')) {
      formattedPhone = '62' + formattedPhone.slice(1);
    }

    const newApplicant: Applicant = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      phone: formattedPhone,
      age: formData.age,
      education: formData.education,
      submittedAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    };

    setItems([newApplicant, ...applicants]);
    setFormData({ name: '', phone: '', age: '', education: 'S1 Informatika' });
    setIsModalOpen(false);
  };

  const deleteApplicant = (id: string) => {
    setApplicants(applicants.filter(a => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Tombol Back (Opsional untuk navigasi antar page) */}
        <Link to={"/"} className="flex items-center mb-5 gap-2 text-slate-400 hover:text-slate-900 transition-colors text-sm font-bold uppercase tracking-widest">
          <ArrowLeft size={16} /> Kembali
        </Link>

        {/* --- SECTION ATAS: JUDUL & DESKRIPSI (Layout Gambar) --- */}
        <header className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-200/60">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Kelola Data Pelamar</h1>
              <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">
                Halaman manajemen untuk posisi <strong>Frontend Developer</strong>. Di sini Anda dapat melihat, memfilter, dan menghubungi kandidat secara langsung.
              </p>
            </div>
            <div className="flex gap-2">
               <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-100 transition-all border border-slate-100">
                  <Download size={20} />
               </button>
               <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-100 transition-all border border-slate-100">
                  <Filter size={20} />
               </button>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center text-sm text-slate-400 font-bold uppercase tracking-widest">
              <Calendar size={16} className="mr-2" />
              <span>Dibuat: 15 Mei 2026</span>
            </div>
            <div className="text-xs font-black text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full uppercase tracking-tighter">
              {applicants.length} Responden
            </div>
          </div>
        </header>

        {/* --- SECTION BAWAH: TABEL RESULT (Unified Card) --- */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/60 overflow-hidden">
          
          {/* Action Header */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-2">
              <h2 className="text-xl font-bold text-slate-800">Data yang sudah masuk</h2>
              
              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64 group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-yellow-500 transition-colors" size={18} />
                  <input 
                    type="text"
                    placeholder="Cari nama pelamar..."
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-yellow-500/5 focus:border-yellow-400 transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-slate-200"
                >
                  <Plus size={18} /> Tambah
                </button>
              </div>
            </div>
          </div>

          <div className="h-[1px] w-full bg-slate-100"></div>

          {/* Table Area */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100">Nama Lengkap</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100">Kontak WhatsApp</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 text-center">Profil</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredApplicants.length > 0 ? (
                  filteredApplicants.map((app) => (
                    <tr key={app.id} className="hover:bg-yellow-50/20 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div>
                            <span className="font-bold text-slate-800 block text-base">{app.name}</span>
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{app.submittedAt}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <a 
                          href={`https://wa.me/${app.phone}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-black hover:bg-emerald-600 hover:text-white transition-all border border-emerald-100 uppercase tracking-wider"
                        >
                          <Phone size={14} />
                          {app.phone}
                        </a>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-sm font-bold text-slate-700">{app.age} Thn</span>
                          <span className="text-[10px] text-slate-400 font-black flex items-center gap-1 uppercase tracking-tighter">
                            <GraduationCap size={12} /> {app.education}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button 
                            onClick={() => deleteApplicant(app.id)}
                            className="p-2 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                          <button className="p-2 text-slate-200 hover:text-slate-900 transition-all">
                            <MoreHorizontal size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-8 py-24 text-center">
                      <div className="flex flex-col items-center justify-center opacity-20">
                        <Search size={48} className="mb-4" />
                        <p className="font-black text-lg uppercase tracking-widest">Tidak ada data</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer Detail */}
          <div className="p-6 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            <span>Menampilkan {filteredApplicants.length} dari {applicants.length} Entri</span>
            <div className="flex gap-4">
               <span className="cursor-pointer hover:text-slate-900">Prev</span>
               <span className="cursor-pointer hover:text-slate-900">Next</span>
            </div>
          </div>
        </div>
      </div>

      {/* --- MODAL TAMBAH PELAMAR --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative bg-white rounded-[2.5rem] w-full max-w-lg p-10 shadow-2xl animate-in zoom-in duration-200 border border-slate-100">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Manual Entry</h2>
                <p className="text-slate-400 font-medium">Input data pelamar secara manual ke tabel.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-300 hover:text-slate-900 transition-colors">
                <X size={28} />
              </button>
            </div>
            
            <form onSubmit={handleAddApplicant} className="space-y-5">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2.5 ml-1">Nama Lengkap</label>
                <input 
                  autoFocus
                  type="text" 
                  required
                  className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-yellow-500/10 transition-all text-sm font-bold text-slate-700 placeholder:text-slate-300"
                  placeholder="Nama Kandidat..."
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2.5 ml-1">No. WhatsApp</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-yellow-500/10 transition-all text-sm font-bold text-slate-700 placeholder:text-slate-300"
                    placeholder="62812..."
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2.5 ml-1">Umur (Tahun)</label>
                  <input 
                    type="number" 
                    required
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-yellow-500/10 transition-all text-sm font-bold text-slate-700 placeholder:text-slate-300"
                    placeholder="24"
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2.5 ml-1">Pendidikan Terakhir</label>
                <select 
                  className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-yellow-500/10 transition-all text-sm font-bold text-slate-700 cursor-pointer"
                  value={formData.education}
                  onChange={(e) => setFormData({...formData, education: e.target.value})}
                >
                  <option value="S1 Informatika">S1 Informatika</option>
                  <option value="S1 Manajemen">S1 Manajemen</option>
                  <option value="D3 Desain Grafis">D3 Desain Grafis</option>
                  <option value="SMA/SMK Sederajat">SMA/SMK Sederajat</option>
                </select>
              </div>
              
              <button 
                type="submit"
                className="w-full py-5 mt-4 bg-slate-900 hover:bg-black text-white font-black rounded-2xl transition-all shadow-xl shadow-slate-100 active:scale-[0.98] tracking-[0.2em] uppercase text-xs"
              >
                Konfirmasi Simpan
              </button>
            </form>
          </div>
        </div>
      )}

      <footer className="py-10 text-center">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Administrator Control Panel &bull; 2026</p>
      </footer>
    </div>
  );
};

export default FormPage;
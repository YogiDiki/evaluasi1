"use client";

import { useEffect, useMemo, useState } from 'react';

type Evaluation = {
  id: number;
  supervisorName: string;
  employeeName: string;
  department: string;
  score: number;
  comments?: string;
  firstName: string;
  lastName: string;
  yearsWithCompany: number;
  mgmtCapable?: string;
  mgmtExplains?: string;
  mgmtMotivates?: string;
  mgmtCommunicates?: string;
  mgmtSupports?: string;
  mgmtListens?: string;
  mgmtDecisions?: string;
  mgmtResources?: string;
  mgmtRecognition?: string;
  mgmtWorklife?: string;
  mgmtConflict?: string;
  mgmtVision?: string;
  mgmtTrust?: string;
  mgmtFairness?: string;
  createdAt: string;
};

const likert = [
  'Sangat Setuju',
  'Setuju',
  'Netral',
  'Tidak Setuju',
  'Sangat Tidak Setuju',
];

const TITLE = 'Evaluasi Supervisor';

export default function Home() {
  const [form, setForm] = useState({
    supervisorName: '',
    employeeName: '',
    department: '',
    score: 3,
    comments: '',
    firstName: '',
    lastName: '',
    yearsWithCompany: 0,
    mgmtCapable: '',
    mgmtExplains: '',
    mgmtMotivates: '',
  });

  const [items, setItems] = useState<Evaluation[]>([]);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [step, setStep] = useState(1);
  const totalSteps = 3;
  const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

  const likertKeys = [
    'mgmtCapable',
    'mgmtExplains',
    'mgmtMotivates',
    'mgmtCommunicates',
    'mgmtSupports',
    'mgmtListens',
    'mgmtDecisions',
    'mgmtResources',
    'mgmtRecognition',
    'mgmtWorklife',
    'mgmtConflict',
    'mgmtVision',
    'mgmtTrust',
    'mgmtFairness',
  ] as const;

  const countLikertAnswered = (e: Partial<Evaluation>) => {
    return likertKeys.reduce((acc, key) => acc + ((e as any)[key] ? 1 : 0), 0);
  };

  // Map Indonesian Likert labels to backend ENUM values
  const mapLikertLabelToEnumValue = (label: string | undefined) => {
    if (!label) return label;
    const mapping: Record<string, string> = {
      'Sangat Setuju': 'Strongly Agree',
      'Setuju': 'Agree',
      'Netral': 'Neutral',
      'Tidak Setuju': 'Disagree',
      'Sangat Tidak Setuju': 'Strongly Disagree',
    };
    return mapping[label] ?? label;
  };

  const fetchItems = async () => {
    const res = await fetch(`${apiBase}/api/evaluations`);
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Convert Likert fields to backend ENUM values before sending
      const payload = { ...form } as any;
      likertKeys.forEach((key) => {
        if (payload[key]) {
          payload[key] = mapLikertLabelToEnumValue(payload[key]);
        }
      });

      const res = await fetch(`${apiBase}/api/evaluations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed');
      const created = await res.json();
      setItems([created, ...items]);
      setForm({
        supervisorName: '',
        employeeName: '',
        department: '',
        score: 3,
        comments: '',
        firstName: '',
        lastName: '',
        yearsWithCompany: 0,
        mgmtCapable: '',
        mgmtExplains: '',
        mgmtMotivates: '',
      });
    } finally {
      setLoading(false);
    }
  };

  const isInvalid = useMemo(() => {
    return {
      firstName: !form.firstName,
      lastName: !form.lastName,
      department: !form.department,
      yearsWithCompany: form.yearsWithCompany === null || form.yearsWithCompany === undefined,
    };
  }, [form]);

  const markTouched = (k: string) => setTouched(prev => ({ ...prev, [k]: true }));

  return (
    <main className="max-w-5xl mx-auto p-6">
      <div className="card mb-6 p-4">
        <h1 className="text-3xl font-semibold text-black" suppressHydrationWarning>{TITLE}</h1>
        <p className="text-sm text-gray-700" suppressHydrationWarning>Silakan isi form penilaian berikut.</p>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {Array.from({ length: totalSteps }).map((_, i) => {
          const n = i + 1;
          return (
            <div key={n} className={`h-2 rounded-full ${n <= step ? 'bg-lime-400' : 'bg-red-300'}`}></div>
          )
        })}
      </div>

      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6 bg-white p-6 rounded-xl shadow border">
        <h2 className="text-lg font-semibold text-gray-900" suppressHydrationWarning>Identitas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-gray-900" suppressHydrationWarning>Nama Pengawas</span>
            <input className="border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 bg-white" value={form.supervisorName} onChange={e=>setForm({...form, supervisorName:e.target.value})} />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-gray-900" suppressHydrationWarning>Nama Karyawan</span>
            <input className="border rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 bg-white" value={form.employeeName} onChange={e=>{
              const v = e.target.value; 
              const [fn='', ...rest] = v.trim().split(/\s+/); 
              const ln = rest.join(' '); 
              setForm({...form, employeeName: v, firstName: fn, lastName: ln});
            }} />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-gray-900" suppressHydrationWarning>Departemen</span>
            <input className={`border rounded-md p-2 focus:ring-2 outline-none text-gray-900 bg-white ${touched.department && isInvalid.department ? 'ring-2 ring-red-500' : 'focus:ring-blue-500'}`} required value={form.department} onChange={e=>setForm({...form, department:e.target.value})} onBlur={()=>markTouched('department')} />
            {touched.department && isInvalid.department && (
              <span className="text-xs text-red-600">Departemen wajib diisi.</span>
            )}
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-gray-900" suppressHydrationWarning>Lama bekerja di perusahaan</span>
            <select className={`border rounded-md p-2 focus:ring-2 outline-none text-gray-900 bg-white ${touched.yearsWithCompany && isInvalid.yearsWithCompany ? 'ring-2 ring-red-500' : 'focus:ring-blue-500'}`} required value={form.yearsWithCompany} onChange={e=>setForm({...form, yearsWithCompany:Number(e.target.value)})} onBlur={()=>markTouched('yearsWithCompany')}>
              {Array.from({length: 41}).map((_,i)=> <option key={i} value={i}>{i}</option>)}
            </select>
            {touched.yearsWithCompany && isInvalid.yearsWithCompany && (
              <span className="text-xs text-red-600">Harap pilih lama bekerja.</span>
            )}
          </label>
        </div>

        <h2 className="text-lg font-semibold mt-2 text-gray-900" suppressHydrationWarning>Evaluasi (Likert 1–5)</h2>

        <h2 className="text-lg font-semibold mt-2 text-gray-900" suppressHydrationWarning>Bagaimana perasaan Anda tentang manajemen?</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border rounded-md">
            <thead>
              <tr className="bg-gray-100">
                <th className="text-left p-3 text-gray-900" suppressHydrationWarning>Pernyataan</th>
                {likert.map(opt => (
                  <th key={opt} className="p-3 text-xs font-semibold text-gray-900 whitespace-nowrap">{opt}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { key: 'mgmtCapable', label: 'Manajemen yang mampu dan kompeten' },
                { key: 'mgmtExplains', label: 'Manajemen menjelaskan strategi dan tujuan dengan jelas' },
                { key: 'mgmtMotivates', label: 'Manajemen memotivasi karyawan secara positif untuk mencapai tujuan' },
                { key: 'mgmtCommunicates', label: 'Manajemen berkomunikasi secara transparan dan tepat waktu' },
                { key: 'mgmtSupports', label: 'Manajemen mendukung pengembangan karier karyawan' },
                { key: 'mgmtListens', label: 'Manajemen mendengarkan masukan dan umpan balik' },
                { key: 'mgmtDecisions', label: 'Keputusan manajemen adil dan konsisten' },
                { key: 'mgmtResources', label: 'Manajemen menyediakan sumber daya yang dibutuhkan' },
                { key: 'mgmtRecognition', label: 'Manajemen mengapresiasi kinerja yang baik' },
                { key: 'mgmtWorklife', label: 'Manajemen mendukung keseimbangan kerja dan kehidupan' },
                { key: 'mgmtConflict', label: 'Manajemen menangani konflik dengan efektif' },
                { key: 'mgmtVision', label: 'Manajemen memiliki visi yang jelas untuk organisasi' },
                { key: 'mgmtTrust', label: 'Saya percaya pada kepemimpinan manajemen' },
                { key: 'mgmtFairness', label: 'Kebijakan manajemen diterapkan secara adil' },
              ].map(row => (
                <tr key={row.key} className="border-t">
                  <td className="p-3 text-sm text-gray-900">{row.label}</td>
                  {likert.map(opt => (
                    <td key={opt} className="p-3 text-center">
                      <input
                        type="radio"
                        name={row.key}
                        value={opt}
                        checked={(form as any)[row.key] === opt}
                        onChange={e => setForm({ ...form, [row.key]: e.target.value } as any)}
                        className="h-4 w-4 accent-blue-600"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={loading} className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-50 shadow" onClick={()=>setStep(Math.min(step+1, totalSteps))}>
            {loading? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-2">Recent Submissions</h2>
        <ul className="space-y-2">
          {items.map(item => (
            <li key={item.id} className="bg-white p-4 rounded shadow text-gray-900">
              <div className="flex justify-between">
                <span className="font-semibold">Supervisor: {item.supervisorName}</span>
                <span>Skor evaluasi: {item.score}/5</span>
              </div>
              <div className="text-sm mt-1">Karyawan: {item.employeeName} • Dept: {item.department}</div>
              <div className="text-sm mt-1">Jawaban Likert terisi: {countLikertAnswered(item)} / {likertKeys.length}</div>
              {item.comments && <p className="mt-1 text-sm">Komentar: {item.comments}</p>}
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}



"use client";
import { useState, useRef } from "react";

const G = {
  green50: "#E1F5EE", green100: "#9FE1CB", green400: "#1D9E75",
  green600: "#0F6E56", green800: "#085041", green900: "#04342C",
  amber50: "#FAEEDA", amber400: "#BA7517", amber600: "#854F0B",
  red50: "#FCEBEB", red600: "#A32D2D",
  bg: "#F7FAF9", bgCard: "#FFFFFF", bgInput: "#F0F5F3",
  border: "rgba(15,110,86,0.12)", borderMd: "rgba(15,110,86,0.22)",
  textPrimary: "#0D1F1A", textSecondary: "#4A6B5F", textMuted: "#8BA89F",
};

const QUALITY_OPTS = ["Tumpul","Tajam","Menusuk","Seperti terbakar","Berdenyut","Kram/kejang","Tertekan/diremas","Menjalar","Kolik","Seperti ditarik","Mati rasa","Panas"];
const ASSOC_OPTS   = ["Demam","Menggigil","Mual","Muntah","Pusing/vertigo","Lemas/fatigue","Batuk","Sesak napas","Nyeri kepala","Jantung berdebar","Diare","Konstipasi","Nyeri saat BAK","Hematuria","Edema kaki","Ikterus","Berkeringat malam","Penurunan BB","Nafsu makan turun","Perdarahan","Ruam kulit","Nyeri sendi"];
const RPD_OPTS     = ["Hipertensi","DM Tipe 2","PJK","Gagal Jantung","Asma","PPOK","TBC Paru","Stroke","Gagal Ginjal","Hepatitis","Tiroid","Kanker","Alergi obat","Pernah operasi"];
const RPK_OPTS     = ["Hipertensi","DM","Penyakit Jantung","Kanker","Stroke","Asma","TBC","Thalasemia","Ginjal Polikistik"];
const SOSIAL_OPTS  = ["Merokok aktif","Mantan perokok","Konsumsi alkohol","Paparan debu/kimia","Kontak penderita TB","Hewan peliharaan","Baru perjalanan luar kota","Seks berisiko","Kurang olahraga","Makanan tidak sehat","Stres tinggi","Konsumsi jamu rutin"];
const LOADING_MSGS = ["Memproses data anamnesis...","Menganalisis pola gejala...","Mencocokkan kriteria diagnostik...","Mengevaluasi faktor risiko...","Menyusun diferensial diagnosis..."];

function TagGroup({ opts, selected, onChange }) {
  return (
    <div style={{ display:"flex", flexWrap:"wrap", gap:7, marginTop:4 }}>
      {opts.map(o => {
        const on = selected.includes(o);
        return (
          <span key={o} onClick={() => onChange(on ? selected.filter(x=>x!==o) : [...selected,o])}
            style={{ padding:"5px 13px", borderRadius:20, fontSize:13, cursor:"pointer",
              border:`1px solid ${on ? G.green400 : G.border}`,
              background: on ? G.green50 : G.bgInput,
              color: on ? G.green600 : G.textSecondary,
              fontWeight: on ? 500 : 400, userSelect:"none", transition:"all 0.15s" }}>
            {o}
          </span>
        );
      })}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
      <label style={{ fontSize:13, fontWeight:500, color:G.textSecondary }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = {
  fontFamily:"inherit", fontSize:14, padding:"10px 12px",
  background:G.bgInput, border:`1px solid ${G.border}`, borderRadius:8,
  color:G.textPrimary, width:"100%", boxSizing:"border-box", outline:"none"
};

const Input = (props) => <input style={inputStyle} {...props} />;
const Textarea = (props) => <textarea style={{...inputStyle, resize:"vertical", minHeight:72, lineHeight:1.6}} {...props} />;
const Sel = ({ children, ...props }) => <select style={{...inputStyle, cursor:"pointer"}} {...props}>{children}</select>;

function SubLabel({ num, children }) {
  return (
    <div style={{ fontSize:13, fontWeight:600, color:G.textSecondary, margin:"14px 0 8px", display:"flex", alignItems:"center", gap:6 }}>
      <span style={{ background:G.green50, color:G.green600, padding:"1px 8px", borderRadius:4, fontSize:12 }}>{num}</span>
      {children}
      <span style={{ flex:1, height:1, background:G.border }} />
    </div>
  );
}

function Card({ children, style }) {
  return (
    <div style={{ background:G.bgCard, border:`1px solid ${G.border}`, borderRadius:12, padding:"1.5rem", marginBottom:"1.25rem", boxShadow:"0 2px 12px rgba(15,110,86,0.06)", ...style }}>
      {children}
    </div>
  );
}

function CardHeader({ icon, title, sub }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:"1.25rem", paddingBottom:"0.85rem", borderBottom:`1px solid ${G.border}` }}>
      <div style={{ width:34, height:34, borderRadius:8, background:G.green50, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
        <span style={{ color:G.green600, fontSize:16 }}>{icon}</span>
      </div>
      <div>
        <div style={{ fontSize:15, fontWeight:600 }}>{title}</div>
        <div style={{ fontSize:12, color:G.textMuted, marginTop:1 }}>{sub}</div>
      </div>
    </div>
  );
}

const grid2 = { display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 };

function Step1({ d, setD }) {
  const calc = (tgl) => {
    if (!tgl) return;
    const today = new Date(), born = new Date(tgl);
    let age = today.getFullYear() - born.getFullYear();
    const m = today.getMonth() - born.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < born.getDate())) age--;
    setD(p => ({...p, usia: age}));
  };
  return (
    <Card>
      <CardHeader icon="👤" title="Identitas Pasien" sub="Data demografis dan informasi dasar pasien" />
      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        <Field label="Nama Lengkap *">
          <Input placeholder="Masukkan nama lengkap pasien" value={d.nama} onChange={e=>setD(p=>({...p,nama:e.target.value}))} />
        </Field>
        <div style={grid2}>
          <Field label="Tanggal Lahir">
            <Input type="date" value={d.tgl_lahir} onChange={e=>{setD(p=>({...p,tgl_lahir:e.target.value}));calc(e.target.value);}} />
          </Field>
          <Field label="Usia (tahun) *">
            <Input type="number" placeholder="e.g. 42" min="0" max="120" value={d.usia} onChange={e=>setD(p=>({...p,usia:e.target.value}))} />
          </Field>
          <Field label="Jenis Kelamin *">
            <Sel value={d.jk} onChange={e=>setD(p=>({...p,jk:e.target.value}))}>
              <option value="">Pilih jenis kelamin</option>
              <option>Laki-laki</option><option>Perempuan</option>
            </Sel>
          </Field>
          <Field label="Status Pernikahan">
            <Sel value={d.status} onChange={e=>setD(p=>({...p,status:e.target.value}))}>
              <option value="">Pilih status</option>
              <option>Belum menikah</option><option>Menikah</option><option>Janda/Duda</option><option>Cerai</option>
            </Sel>
          </Field>
          <Field label="Pekerjaan">
            <Input placeholder="e.g. Petani, PNS, IRT" value={d.pekerjaan} onChange={e=>setD(p=>({...p,pekerjaan:e.target.value}))} />
          </Field>
          <Field label="Pendidikan">
            <Sel value={d.pendidikan} onChange={e=>setD(p=>({...p,pendidikan:e.target.value}))}>
              <option value="">Pilih pendidikan</option>
              <option>Tidak sekolah</option><option>SD / Sederajat</option><option>SMP / Sederajat</option>
              <option>SMA / Sederajat</option><option>Diploma</option><option>S1 / S2 / S3</option>
            </Sel>
          </Field>
          <Field label="Agama">
            <Sel value={d.agama} onChange={e=>setD(p=>({...p,agama:e.target.value}))}>
              <option value="">Pilih agama</option>
              <option>Islam</option><option>Kristen</option><option>Katolik</option>
              <option>Hindu</option><option>Buddha</option><option>Konghucu</option>
            </Sel>
          </Field>
          <Field label="No. Rekam Medis">
            <Input placeholder="Opsional" value={d.rm} onChange={e=>setD(p=>({...p,rm:e.target.value}))} />
          </Field>
        </div>
        <Field label="Alamat">
          <Input placeholder="Kecamatan / Kota" value={d.alamat} onChange={e=>setD(p=>({...p,alamat:e.target.value}))} />
        </Field>
      </div>
    </Card>
  );
}

function Step2({ d, setD }) {
  return (
    <Card>
      <CardHeader icon="📋" title="Sacred Seven — Anamnesis Keluhan Utama" sub="Tujuh dimensi keluhan yang sistematis" />
      <Field label={<><span style={{background:G.green50,color:G.green600,padding:"1px 8px",borderRadius:4,fontSize:12,marginRight:6}}>1</span>Keluhan Utama (Chief Complaint) *</>}>
        <Textarea placeholder="Apa keluhan utama yang dirasakan pasien?" value={d.cc} onChange={e=>setD(p=>({...p,cc:e.target.value}))} />
      </Field>
      <SubLabel num="2">Onset & Kronologi</SubLabel>
      <div style={grid2}>
        <Field label="Sejak kapan?"><Input placeholder="e.g. 3 hari yang lalu" value={d.onset} onChange={e=>setD(p=>({...p,onset:e.target.value}))} /></Field>
        <Field label="Sifat awitan">
          <Sel value={d.onset_type} onChange={e=>setD(p=>({...p,onset_type:e.target.value}))}>
            <option value="">Pilih sifat awitan</option>
            <option>Mendadak / tiba-tiba</option><option>Perlahan-lahan</option>
            <option>Bertahap memberat</option><option>Hilang timbul</option><option>Menetap</option>
          </Sel>
        </Field>
      </div>
      <div style={{marginTop:8}}>
        <Field label="Kronologi kejadian">
          <Textarea placeholder="Ceritakan bagaimana gejala ini dimulai dan berkembang..." style={{minHeight:55}} value={d.kronologi} onChange={e=>setD(p=>({...p,kronologi:e.target.value}))} />
        </Field>
      </div>
      <SubLabel num="3">Lokasi & Radiasi</SubLabel>
      <div style={grid2}>
        <Field label="Lokasi"><Input placeholder="e.g. dada kiri, perut kanan atas" value={d.lokasi} onChange={e=>setD(p=>({...p,lokasi:e.target.value}))} /></Field>
        <Field label="Menjalar ke"><Input placeholder="e.g. lengan kiri, punggung" value={d.radiasi} onChange={e=>setD(p=>({...p,radiasi:e.target.value}))} /></Field>
      </div>
      <SubLabel num="4">Kualitas / Karakteristik</SubLabel>
      <TagGroup opts={QUALITY_OPTS} selected={d.quality} onChange={v=>setD(p=>({...p,quality:v}))} />
      <div style={{marginTop:8}}><Input placeholder="Deskripsi kualitas lain..." value={d.kualitas_lain} onChange={e=>setD(p=>({...p,kualitas_lain:e.target.value}))} /></div>
      <SubLabel num="5">Kuantitas / Skala Nyeri (0–10)</SubLabel>
      <div style={{display:"flex", gap:6}}>
        {Array.from({length:10},(_,i)=>i+1).map(n=>(
          <button key={n} onClick={()=>setD(p=>({...p,pain:n}))}
            style={{ flex:1, padding:"9px 4px", fontSize:13, fontWeight:600,
              border:`1px solid ${d.pain===n ? G.green600 : G.border}`,
              borderRadius:8, background: d.pain===n ? G.green600 : G.bgInput,
              color: d.pain===n ? "white" : G.textMuted, cursor:"pointer", fontFamily:"inherit" }}>{n}</button>
        ))}
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
        <span style={{fontSize:11,color:G.textMuted}}>Tidak nyeri</span>
        <span style={{fontSize:11,color:G.textMuted}}>Nyeri tak tertahankan</span>
      </div>
      <SubLabel num="6">Faktor yang Mempengaruhi</SubLabel>
      <div style={grid2}>
        <Field label="Memperberat"><Textarea placeholder="e.g. saat bergerak, makan berlemak..." style={{minHeight:60}} value={d.aggravating} onChange={e=>setD(p=>({...p,aggravating:e.target.value}))} /></Field>
        <Field label="Memperingan"><Textarea placeholder="e.g. istirahat, minum obat..." style={{minHeight:60}} value={d.relieving} onChange={e=>setD(p=>({...p,relieving:e.target.value}))} /></Field>
      </div>
      <SubLabel num="7">Gejala Penyerta</SubLabel>
      <TagGroup opts={ASSOC_OPTS} selected={d.assoc} onChange={v=>setD(p=>({...p,assoc:v}))} />
      <div style={{marginTop:8}}>
        <Textarea placeholder="Gejala penyerta lainnya..." style={{minHeight:55}} value={d.gejala_lain} onChange={e=>setD(p=>({...p,gejala_lain:e.target.value}))} />
      </div>
    </Card>
  );
}

function Step3({ d, setD }) {
  return (
    <>
      <Card>
        <CardHeader icon="📄" title="Fundamental Four" sub="Empat komponen riwayat penyakit komprehensif" />
        <Field label={<><span style={{background:G.green50,color:G.green600,padding:"1px 8px",borderRadius:4,fontSize:12,marginRight:6}}>1</span>Riwayat Penyakit Sekarang (RPS) *</>}>
          <Textarea placeholder="Ceritakan perjalanan penyakit sekarang secara lengkap..." style={{minHeight:90}} value={d.rps} onChange={e=>setD(p=>({...p,rps:e.target.value}))} />
        </Field>
        <SubLabel num="2">Riwayat Penyakit Dahulu (RPD)</SubLabel>
        <TagGroup opts={RPD_OPTS} selected={d.rpd} onChange={v=>setD(p=>({...p,rpd:v}))} />
        <div style={{marginTop:8}}><Textarea placeholder="Riwayat operasi, alergi, obat rutin..." style={{minHeight:55}} value={d.rpd_lain} onChange={e=>setD(p=>({...p,rpd_lain:e.target.value}))} /></div>
        <SubLabel num="3">Riwayat Penyakit Keluarga (RPK)</SubLabel>
        <TagGroup opts={RPK_OPTS} selected={d.rpk} onChange={v=>setD(p=>({...p,rpk:v}))} />
        <div style={{marginTop:8}}><Textarea placeholder="Penyakit lain pada anggota keluarga..." style={{minHeight:55}} value={d.rpk_lain} onChange={e=>setD(p=>({...p,rpk_lain:e.target.value}))} /></div>
        <SubLabel num="4">Riwayat Pribadi & Sosial</SubLabel>
        <TagGroup opts={SOSIAL_OPTS} selected={d.sosial} onChange={v=>setD(p=>({...p,sosial:v}))} />
        <div style={{marginTop:8}}><Textarea placeholder="Pola makan, aktivitas fisik, lingkungan..." style={{minHeight:55}} value={d.sosial_lain} onChange={e=>setD(p=>({...p,sosial_lain:e.target.value}))} /></div>
      </Card>
      <Card>
        <CardHeader icon="💓" title="Tanda Vital" sub="Opsional — isi jika tersedia" />
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
          {[["Tekanan Darah","td","120/80","mmHg"],["Nadi","nadi","80","x/menit"],
            ["Suhu Tubuh","suhu","36.5","°C"],["Laju Napas","rr","18","x/menit"],
            ["SpO2","spo2","98","%"],["Berat / Tinggi","bbtb","60kg / 165cm","BB / TB"]
          ].map(([lbl,key,ph,unit])=>(
            <div key={key} style={{background:G.bgInput,border:`1px solid ${G.border}`,borderRadius:8,padding:12}}>
              <label style={{fontSize:12,color:G.textMuted,display:"block",marginBottom:4}}>{lbl}</label>
              <input placeholder={ph} value={d[key]} onChange={e=>setD(p=>({...p,[key]:e.target.value}))}
                style={{width:"100%",fontSize:18,fontWeight:600,background:"transparent",border:"none",color:G.textPrimary,outline:"none",fontFamily:"inherit"}} />
              <div style={{fontSize:11,color:G.textMuted,marginTop:2}}>{unit}</div>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

function DxCard({ dx, idx }) {
  const [barW, setBarW] = useState(0);
  const pct = Math.round(dx.probability);
  const rankColor = idx === 0 ? G.green400 : idx === 1 ? G.amber400 : "#888";
  const rankLabel = idx === 0 ? "Diagnosis Utama" : `Diferensial ${idx}`;
  const badgeBg = pct >= 60 ? G.green50 : pct >= 35 ? G.amber50 : G.red50;
  const badgeColor = pct >= 60 ? G.green600 : pct >= 35 ? G.amber600 : G.red600;

  useState(() => { setTimeout(() => setBarW(pct), 200 + idx * 180); });

  return (
    <div style={{background:"white",border:`1px solid ${G.border}`,borderLeft:`3px solid ${rankColor}`,borderRadius:12,padding:"1.25rem",marginBottom:12,boxShadow:"0 2px 12px rgba(15,110,86,0.06)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
        <div style={{flex:1}}>
          <div style={{fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.5px",color:rankColor,marginBottom:3}}>{rankLabel}</div>
          <div style={{fontSize:16,fontWeight:600,color:G.textPrimary}}>{dx.name}</div>
          <div style={{fontSize:12,color:G.textMuted,marginTop:2,fontStyle:"italic"}}>ICD-10: {dx.icd}</div>
        </div>
        <div style={{flexShrink:0,padding:"6px 14px",borderRadius:20,fontSize:14,fontWeight:700,marginLeft:12,background:badgeBg,color:badgeColor,border:`1px solid ${badgeColor}33`}}>{pct}%</div>
      </div>
      <div style={{height:5,background:G.bgInput,borderRadius:3,margin:"10px 0"}}>
        <div style={{height:5,background:rankColor,borderRadius:3,width:barW+"%",transition:"width 1s cubic-bezier(0.4,0,0.2,1)"}} />
      </div>
      <div style={{fontSize:13,color:G.textSecondary,lineHeight:1.65,marginBottom:10}}>{dx.reasoning}</div>
      {dx.supporting?.length > 0 && (
        <div style={{marginTop:8}}>
          <div style={{fontSize:12,color:G.textMuted,fontWeight:600,marginBottom:5}}>GEJALA PENDUKUNG</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
            {dx.supporting.map(s=><span key={s} style={{padding:"3px 10px",borderRadius:5,fontSize:12,background:G.bgInput,color:G.textMuted,border:`1px solid ${G.border}`}}>{s}</span>)}
          </div>
        </div>
      )}
      {dx.workup?.length > 0 && (
        <div style={{marginTop:10}}>
          <div style={{fontSize:12,color:G.textMuted,fontWeight:600,marginBottom:5}}>PEMERIKSAAN PENUNJANG</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
            {dx.workup.map(w=><span key={w} style={{padding:"3px 10px",borderRadius:5,fontSize:12,background:G.bgInput,color:G.textMuted,border:`1px solid ${G.border}`}}>🧪 {w}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}

const emptyData = () => ({
  nama:"",tgl_lahir:"",usia:"",jk:"",status:"",pekerjaan:"",pendidikan:"",agama:"",alamat:"",rm:"",
  cc:"",onset:"",onset_type:"",kronologi:"",lokasi:"",radiasi:"",
  quality:[],kualitas_lain:"",pain:0,aggravating:"",relieving:"",assoc:[],gejala_lain:"",
  rps:"",rpd:[],rpd_lain:"",rpk:[],rpk_lain:"",sosial:[],sosial_lain:"",
  td:"",nadi:"",suhu:"",rr:"",spo2:"",bbtb:""
});

export default function ASTER() {
  const [step, setStep] = useState(1);
  const [d, setD] = useState(emptyData());
  const [loading, setLoading] = useState(false);
  const [loadMsg, setLoadMsg] = useState(LOADING_MSGS[0]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const timerRef = useRef(null);

  const goTo = (n) => { if (n < step) setStep(n); };
  const next = (from) => {
    if (from === 1) {
      if (!d.nama.trim()) return alert("Mohon isi nama pasien.");
      if (!d.usia) return alert("Mohon isi usia pasien.");
      if (!d.jk) return alert("Mohon pilih jenis kelamin.");
    }
    if (from === 2 && !d.cc.trim()) return alert("Mohon isi keluhan utama.");
    setStep(from + 1);
    window.scrollTo({top:0,behavior:"smooth"});
  };
  const prev = (from) => { setStep(from - 1); window.scrollTo({top:0,behavior:"smooth"}); };

  const doAnalysis = async () => {
    if (!d.rps.trim()) return alert("Mohon isi Riwayat Penyakit Sekarang (RPS).");
    setStep(4); setLoading(true); setResult(null); setError(null);
    window.scrollTo({top:0,behavior:"smooth"});

    let mi = 0;
    timerRef.current = setInterval(() => setLoadMsg(LOADING_MSGS[mi++ % LOADING_MSGS.length]), 2000);

    const assocStr  = [...d.assoc, d.gejala_lain].filter(Boolean).join(", ") || "-";
    const rpdStr    = [...d.rpd, d.rpd_lain].filter(Boolean).join(", ") || "-";
    const rpkStr    = [...d.rpk, d.rpk_lain].filter(Boolean).join(", ") || "-";
    const sosialStr = [...d.sosial, d.sosial_lain].filter(Boolean).join(", ") || "-";
    const qualStr   = [...d.quality, d.kualitas_lain].filter(Boolean).join(", ") || "-";

    const prompt = `Kamu adalah sistem AI klinis yang membantu dokter menyusun diferensial diagnosis berdasarkan data anamnesis.

=== DATA PASIEN ===
Nama: ${d.nama}
Usia: ${d.usia} tahun | Jenis Kelamin: ${d.jk} | Status: ${d.status}
Pekerjaan: ${d.pekerjaan} | Alamat: ${d.alamat}

=== SACRED SEVEN ===
1. Keluhan Utama: ${d.cc}
2. Onset: ${d.onset} — Sifat: ${d.onset_type}
   Kronologi: ${d.kronologi || "-"}
3. Lokasi: ${d.lokasi || "-"} | Radiasi: ${d.radiasi || "-"}
4. Kualitas: ${qualStr}
5. Skala Nyeri: ${d.pain}/10
6. Memperberat: ${d.aggravating || "-"} | Memperingan: ${d.relieving || "-"}
7. Gejala Penyerta: ${assocStr}

=== FUNDAMENTAL FOUR ===
RPS: ${d.rps}
RPD: ${rpdStr}
RPK: ${rpkStr}
Riwayat Sosial: ${sosialStr}

=== TANDA VITAL ===
TD: ${d.td || "N/A"} mmHg | Nadi: ${d.nadi || "N/A"} x/mnt | Suhu: ${d.suhu || "N/A"} °C
RR: ${d.rr || "N/A"} x/mnt | SpO2: ${d.spo2 || "N/A"}% | BB/TB: ${d.bbtb || "N/A"}

=== INSTRUKSI ===
Berikan 4-5 diferensial diagnosis yang paling relevan secara klinis.
Jawab HANYA dengan JSON valid berikut (tanpa teks lain, tanpa markdown):
{"diagnoses":[{"name":"nama penyakit","icd":"kode ICD-10","probability":85,"reasoning":"Penjelasan klinis 2-3 kalimat.","supporting":["gejala1","gejala2"],"workup":["pemeriksaan1","pemeriksaan2"]}]}`;

    try {
      // ⬇️ Memanggil backend API kita sendiri, bukan Anthropic langsung
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      clearInterval(timerRef.current);
      if (data.error) throw new Error(data.error);
      const jsonMatch = data.text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Format respons tidak valid.");
      const parsed = JSON.parse(jsonMatch[0]);
      setResult({ d, diagnoses: parsed.diagnoses });
    } catch (err) {
      clearInterval(timerRef.current);
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const resetAll = () => { setD(emptyData()); setStep(1); setResult(null); setError(null); };

  const STEPS = ["Identitas","Sacred Seven","Fundamental Four","Diagnosis"];
  const pcts = ["25%","50%","75%","100%"];
  const btn = { padding:"11px 24px", fontSize:14, fontWeight:600, fontFamily:"inherit", borderRadius:8, cursor:"pointer", display:"inline-flex", alignItems:"center", gap:8, border:"none" };

  return (
    <div style={{ fontFamily:"'DM Sans','Segoe UI',sans-serif", background:G.bg, minHeight:"100vh", fontSize:15, lineHeight:1.6, color:G.textPrimary }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} button:hover{opacity:0.9}`}</style>

      {/* TOPBAR */}
      <div style={{ position:"sticky", top:0, zIndex:100, background:"rgba(247,250,249,0.95)", backdropFilter:"blur(12px)", borderBottom:`1px solid ${G.border}`, padding:"0 2rem", display:"flex", alignItems:"center", justifyContent:"space-between", height:60 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:38, height:38, borderRadius:10, background:G.green600, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🩺</div>
          <div>
            <div style={{ fontFamily:"Georgia,serif", fontSize:22, color:G.green800, letterSpacing:"0.5px" }}>ASTER</div>
            <div style={{ fontSize:11, color:G.textMuted, marginTop:-2 }}>Asisten Dokter</div>
          </div>
        </div>
        <span style={{ padding:"5px 12px", borderRadius:20, fontSize:12, background:G.green50, color:G.green600, fontWeight:500, border:`1px solid rgba(29,158,117,0.2)` }}>🟢 AI Aktif</span>
      </div>

      <div style={{ maxWidth:780, margin:"0 auto", padding:"2rem 1.5rem 4rem" }}>
        {/* PROGRESS */}
        <div style={{ marginBottom:"1.5rem" }}>
          <div style={{ display:"flex", border:`1px solid ${G.border}`, borderRadius:12, overflow:"hidden", background:G.bgCard, boxShadow:"0 2px 12px rgba(15,110,86,0.06)" }}>
            {STEPS.map((s,i) => {
              const n=i+1, active=n===step, done=n<step;
              return (
                <button key={s} onClick={()=>goTo(n)} style={{ flex:1, padding:"12px 8px", fontSize:13, fontWeight:done?500:400, color:active?"white":done?G.green600:G.textMuted, background:active?G.green600:done?G.green50:"transparent", border:"none", borderRight:i<3?`1px solid ${G.border}`:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:4, fontFamily:"inherit" }}>
                  <span style={{ width:22, height:22, borderRadius:"50%", fontSize:12, fontWeight:600, display:"flex", alignItems:"center", justifyContent:"center", background:active?"rgba(255,255,255,0.25)":done?G.green400:G.bgInput, color:done?"white":"inherit" }}>{n}</span>
                  <span style={{fontSize:12}}>{s}</span>
                </button>
              );
            })}
          </div>
          <div style={{ height:3, background:G.bgInput, borderRadius:2, marginTop:10 }}>
            <div style={{ height:3, background:G.green400, borderRadius:2, width:pcts[step-1], transition:"width 0.4s cubic-bezier(0.4,0,0.2,1)" }} />
          </div>
        </div>

        {step===1 && (<><Step1 d={d} setD={setD}/><div style={{display:"flex",justifyContent:"flex-end",marginTop:"1.5rem"}}><button style={{...btn,background:G.green600,color:"white",boxShadow:"0 2px 8px rgba(15,110,86,0.25)"}} onClick={()=>next(1)}>Lanjut →</button></div></>)}
        {step===2 && (<><Step2 d={d} setD={setD}/><div style={{display:"flex",justifyContent:"space-between",marginTop:"1.5rem"}}><button style={{...btn,background:"white",border:`1px solid ${G.borderMd}`,color:G.textSecondary}} onClick={()=>prev(2)}>← Kembali</button><button style={{...btn,background:G.green600,color:"white",boxShadow:"0 2px 8px rgba(15,110,86,0.25)"}} onClick={()=>next(2)}>Lanjut →</button></div></>)}
        {step===3 && (<><Step3 d={d} setD={setD}/><div style={{display:"flex",justifyContent:"space-between",marginTop:"1.5rem"}}><button style={{...btn,background:"white",border:`1px solid ${G.borderMd}`,color:G.textSecondary}} onClick={()=>prev(3)}>← Kembali</button><button style={{...btn,background:G.green600,color:"white",boxShadow:"0 2px 8px rgba(15,110,86,0.25)"}} onClick={doAnalysis}>🧠 Analisis Diagnosis AI</button></div></>)}

        {step===4 && (
          <>
            {loading && (
              <Card style={{textAlign:"center",padding:"4rem 1rem"}}>
                <div style={{width:60,height:60,borderRadius:"50%",border:`3px solid ${G.green50}`,borderTopColor:G.green400,animation:"spin 1s linear infinite",margin:"0 auto 1.5rem"}} />
                <div style={{fontSize:17,fontWeight:600,marginBottom:6}}>ASTER sedang menganalisis...</div>
                <div style={{fontSize:14,color:G.textMuted}}>{loadMsg}</div>
              </Card>
            )}
            {error && !loading && (
              <Card style={{textAlign:"center",padding:"2rem 1.5rem"}}>
                <div style={{fontSize:32,marginBottom:14}}>⚠️</div>
                <div style={{fontSize:15,fontWeight:600,marginBottom:8}}>Gagal Terhubung</div>
                <div style={{fontSize:13,color:G.textSecondary,marginBottom:16,lineHeight:1.6}}>
                  Periksa koneksi internet, lalu coba lagi.<br/><small style={{color:G.textMuted}}>Detail: {error}</small>
                </div>
                <button style={{...btn,background:G.green600,color:"white"}} onClick={doAnalysis}>↺ Coba Lagi</button>
              </Card>
            )}
            {result && !loading && (
              <>
                <div style={{display:"flex",alignItems:"center",gap:14,background:G.green50,border:`1px solid rgba(29,158,117,0.2)`,borderRadius:12,padding:"1rem 1.25rem",marginBottom:"1.25rem"}}>
                  <div style={{width:46,height:46,borderRadius:"50%",background:G.green400,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:20}}>👤</div>
                  <div>
                    <div style={{fontSize:17,fontWeight:600}}>{result.d.nama}</div>
                    <div style={{fontSize:13,color:G.textSecondary,marginTop:2}}>{result.d.usia} tahun · {result.d.jk} · {result.d.cc}</div>
                  </div>
                  <div style={{marginLeft:"auto",fontSize:12,color:G.textMuted,textAlign:"right"}}>
                    {new Date().toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})}
                  </div>
                </div>
                <div style={{fontSize:13,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.6px",color:G.textMuted,marginBottom:12}}>📋 Diferensial Diagnosis</div>
                {result.diagnoses.map((dx,i)=><DxCard key={i} dx={dx} idx={i}/>)}
                <div style={{marginTop:"1rem",padding:"12px 16px",background:"#FFFBF2",borderRadius:8,border:`1px solid rgba(186,117,23,0.2)`,borderLeft:`3px solid ${G.amber400}`,fontSize:13,color:"#6B4A10",lineHeight:1.65}}>
                  <strong>⚠️ Perhatian Klinis:</strong> Hasil analisis ini adalah <em>alat bantu</em> AI. Diagnosis akhir sepenuhnya menjadi wewenang dokter berdasarkan pemeriksaan fisik, pemeriksaan penunjang, dan pertimbangan klinis yang komprehensif.
                </div>
                <div style={{display:"flex",gap:10,marginTop:"1.5rem",flexWrap:"wrap"}}>
                  <button style={{...btn,background:"white",border:`1px solid ${G.borderMd}`,color:G.textSecondary}} onClick={()=>window.print()}>🖨️ Cetak Hasil</button>
                  <button style={{...btn,background:G.green600,color:"white",boxShadow:"0 2px 8px rgba(15,110,86,0.25)"}} onClick={resetAll}>＋ Pasien Baru</button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

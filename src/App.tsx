import React, { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { Download, RefreshCw, Smartphone, Copy, Check, ShieldAlert, Wifi, Battery, FileText, ArrowLeft, MoreHorizontal } from 'lucide-react';

export default function App() {
  const [rawText, setRawText] = useState('');
  const [copied, setCopied] = useState(false);
  const [copiedSMS, setCopiedSMS] = useState(false);
  const invoiceRef = useRef<HTMLDivElement>(null);
  const [invoiceNo, setInvoiceNo] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  const [formData, setFormData] = useState({
    name: 'Mahinur Jannat',
    email: 'mahinur322@gmail.com',
    phone: '018042789605',
    uid: '8876620',
    teamCode: '302712',
    cashBack: '300',
    transactionId: 'UN1251151',
    paidAmount: '599',
    paymentMethod: 'Bkash',
    status: 'Active',
  });

  useEffect(() => {
    // Generate a default invoice number on mount
    setInvoiceNo(`IN-${Math.floor(100000 + Math.random() * 900000)}`);
    
    // Set current date formatted as e.g. "28 Jun 2026"
    const date = new Date();
    setCurrentDate(
      date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    );
  }, []);

  const handleRawText = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setRawText(text);

    const nameMatch = text.match(/Name\s*:\s*(.*)/i);
    const emailMatch = text.match(/Email\s*:\s*(.*)/i);
    const phoneMatch = text.match(/Phone\s*:\s*(.*)/i);
    const uidMatch = text.match(/Referral Code\s*:\s*(.*)/i);

    setFormData((prev) => ({
      ...prev,
      name: nameMatch ? nameMatch[1].trim() : prev.name,
      email: emailMatch ? emailMatch[1].trim() : prev.email,
      phone: phoneMatch ? phoneMatch[1].trim() : prev.phone,
      uid: uidMatch ? uidMatch[1].trim() : prev.uid,
    }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const copyToClipboard = () => {
    const textToCopy = `=== UNITY EARNING ID ACTIVATION ===
Invoice No : ${invoiceNo}
Date       : ${currentDate}
Status     : ${formData.status.toUpperCase()}
----------------------------------
ID Holder  : ${formData.name}
E-mail ID  : ${formData.email}
Phone      : ${formData.phone}
UID / Ref  : ${formData.uid}
Team Code  : ${formData.teamCode}
----------------------------------
Method     : ${formData.paymentMethod}
Trans ID   : ${formData.transactionId || 'N/A'}
Cash Back  : ৳ ${formData.cashBack}
Paid Amount: ৳ ${formData.paidAmount}
----------------------------------
আপনার একাউন্টের পাসওয়ার্ড সুরক্ষিত রাখুন। পাসওয়ার্ড কাউকে শেয়ার করবেন না।
Thank you for joining Unity Earning!`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copySMSVersion = () => {
    const textToCopy = `=== UNITY EARNING ===
ID Activation Success 🎉
----------------------------------
Date     : ${currentDate}
Name     : ${formData.name}
UID      : ${formData.uid}
Number   : ${formData.phone}
Email    : ${formData.email}
Amount   : ৳ ${formData.paidAmount}
Method   : ${formData.paymentMethod}
Cash Back: ৳ ${formData.cashBack}
----------------------------------
আপনার একাউন্টের পাসওয়ার্ড সুরক্ষিত রাখুন। পাসওয়ার্ড কাউকে শেয়ার করবেন না।
Thank you for joining Unity Earning!`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedSMS(true);
    setTimeout(() => setCopiedSMS(false), 2000);
  };

  const downloadInvoice = async () => {
    if (invoiceRef.current) {
      try {
        // Temporarily prepare styles for crisp rendering
        const canvas = await html2canvas(invoiceRef.current, {
          scale: 3, // Very high resolution for printing/sharing
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff', // Clean white background for print look
        });
        const image = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = image;
        link.download = `Receipt-${formData.name.replace(/\s+/g, '_') || 'Unity_Earning'}.png`;
        link.click();
      } catch (error) {
        console.error('Error generating receipt image', error);
      }
    }
  };

  const resetForm = () => {
    setRawText('');
    setFormData({
      name: '',
      email: '',
      phone: '',
      uid: '',
      teamCode: '302712',
      cashBack: '300',
      transactionId: '',
      paidAmount: '599',
      paymentMethod: 'Bkash',
      status: 'Active',
    });
    setInvoiceNo(`IN-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  // Generate mock barcode lines based on UID
  const renderBarcode = () => {
    const rawVal = formData.uid || '8876620';
    return (
      <div className="flex justify-center items-stretch h-10 w-full px-4 mt-2 mb-1 overflow-hidden opacity-90 select-none">
        {rawVal.split('').concat(['0', '1', '2']).map((char, idx) => {
          const widthClass = (parseInt(char, 10) || 2) % 3 === 0 ? 'w-[4px]' : (parseInt(char, 10) || 2) % 2 === 0 ? 'w-[2px]' : 'w-[1px]';
          const marginClass = idx % 3 === 0 ? 'mr-[2px]' : 'mr-[1px]';
          return (
            <div
              key={idx}
              className={`${widthClass} ${marginClass} h-full`}
              style={{ backgroundColor: '#000000' }}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 relative flex flex-col p-4 md:p-8 overflow-hidden">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col lg:flex-row gap-8 items-stretch flex-grow">
        
        {/* Left Side: Control & Form Generator Panel */}
        <div className="w-full lg:w-5/12 bg-slate-950/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-2xl">
          <div className="space-y-6">
            <header className="border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-blue-600 flex items-center justify-center font-black text-xl text-white shadow-lg">
                  U
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-white leading-tight">
                    Unity Earning
                  </h1>
                  <p className="text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                    E-learning Platform
                  </p>
                </div>
              </div>
              <p className="text-slate-400 text-xs mt-2.5">
                Paste user details or input manually to print a retail-style black-and-white POS thermal activation receipt.
              </p>
            </header>

            {/* Quick Input Parser Box */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider font-bold text-slate-400">
                Paste Raw WhatsApp/Telegram Data (Auto-Fill)
              </label>
              <textarea
                className="w-full h-28 p-3 bg-slate-900/80 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none placeholder-slate-600 text-xs font-mono"
                placeholder="Name : Mahinur Jannat&#10;Email : mahinur322@gmail.com&#10;Phone : 018042789605&#10;Referral Code : 8876620&#10;Balance : 0"
                value={rawText}
                onChange={handleRawText}
              />
              <p className="text-[11px] text-slate-500 italic">
                💡 Paste directly to parse Name, Email, Phone, and Referral Code automatically.
              </p>
            </div>

            {/* Individual Form Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-semibold">
                  ID Holder Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                  placeholder="Enter Name"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-semibold">
                  E-mail ID
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                  placeholder="name@email.com"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-semibold">
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                  placeholder="Phone No"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-semibold">
                  UID (Referral Code)
                </label>
                <input
                  type="text"
                  name="uid"
                  value={formData.uid}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-mono"
                  placeholder="Referral Code"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-semibold">
                  Team Code
                </label>
                <input
                  type="text"
                  name="teamCode"
                  value={formData.teamCode}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-semibold">
                  Cash Back (৳)
                </label>
                <input
                  type="text"
                  name="cashBack"
                  value={formData.cashBack}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-semibold">
                  Transaction ID
                </label>
                <input
                  type="text"
                  name="transactionId"
                  value={formData.transactionId}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-mono"
                  placeholder="e.g. UN1251151"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-semibold">
                  Paid Amount (৳)
                </label>
                <input
                  type="text"
                  name="paidAmount"
                  value={formData.paidAmount}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-emerald-400"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-semibold">
                  Payment Method
                </label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                >
                  <option value="Bkash">Bkash</option>
                  <option value="Nagad">Nagad</option>
                  <option value="Rocket">Rocket</option>
                  <option value="Upay">Upay</option>
                  <option value="Upi">Upi</option>
                  <option value="Google Pay">Google Pay</option>
                  <option value="Bank">Bank</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1 font-semibold">
                  Account Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full p-2.5 bg-slate-900 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-6 border-t border-white/10 mt-6">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={resetForm}
                className="flex items-center justify-center px-3 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl transition-all font-medium text-xs sm:text-sm"
              >
                <RefreshCw className="w-4 h-4 mr-1.5" />
                Reset
              </button>
              
              <button
                onClick={downloadInvoice}
                className="flex items-center justify-center px-3 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-lg shadow-emerald-900/35 transition-all font-bold text-xs sm:text-sm"
              >
                <Download className="w-4 h-4 mr-1.5" />
                Download PNG
              </button>

              <button
                onClick={copyToClipboard}
                className="flex items-center justify-center px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-white border border-white/5 rounded-xl transition-all font-semibold text-xs sm:text-sm"
                title="Copy full receipt text"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-1.5 text-emerald-400" />
                    কপি ১ (Full)
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1.5" />
                    কপি ১ (Full)
                  </>
                )}
              </button>

              <button
                onClick={copySMSVersion}
                className="flex items-center justify-center px-3 py-2.5 bg-blue-900/30 hover:bg-blue-900/50 text-blue-200 border border-blue-500/30 rounded-xl transition-all font-semibold text-xs sm:text-sm"
                title="Copy short version for SMS"
              >
                {copiedSMS ? (
                  <>
                    <Check className="w-4 h-4 mr-1.5 text-blue-400" />
                    কপি ২ (SMS)
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1.5" />
                    কপি ২ (SMS)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Virtual Mobile Frame with Stark B&W POS Receipt */}
        <div className="w-full lg:w-7/12 flex flex-col items-center justify-center">
          
          {/* Beautiful Outer Mobile Mockup Wrapper */}
          <div className="relative w-full max-w-[390px] bg-slate-950 p-4 pt-12 pb-12 rounded-[50px] border-[10px] border-slate-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] flex flex-col items-center">
            
            {/* Speaker Notch */}
            <div className="absolute top-4 w-32 h-6 bg-slate-900 rounded-full flex items-center justify-center z-20">
              <div className="w-12 h-1.5 bg-slate-700 rounded-full mr-2"></div>
              <div className="w-2.5 h-2.5 bg-blue-900/50 rounded-full"></div>
            </div>

            {/* Inner Phone Screen Content */}
            <div className="w-full bg-slate-950 rounded-[32px] overflow-hidden flex flex-col relative h-[680px]">
              
              {/* Phone Status Bar */}
              <div className="px-5 pt-2 pb-1 bg-white text-black flex justify-between items-center text-xs font-mono select-none z-10 font-bold border-b border-gray-100">
                <div>02:04</div>
                <div className="flex items-center gap-1.5">
                  <Wifi className="w-3.5 h-3.5" />
                  <span>4G</span>
                  <div className="flex items-center gap-0.5">
                    <span className="text-[10px]">100%</span>
                    <Battery className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>

              {/* Phone App Navigation Header */}
              <div className="bg-white text-slate-800 px-4 py-3 flex items-center justify-between border-b border-gray-200 shadow-xs">
                <div className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4 text-slate-600" />
                  <span className="text-sm font-bold text-slate-800">Activation Invoice</span>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    onClick={copyToClipboard}
                    className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[10px] font-extrabold transition-all flex items-center gap-1 border border-emerald-200 active:scale-95"
                    title="Copy Full Receipt Text"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span>কপি ১</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>কপি ১</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={copySMSVersion}
                    className="px-2 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-[10px] font-extrabold transition-all flex items-center gap-1 border border-blue-200 active:scale-95"
                    title="Copy SMS Version Text"
                  >
                    {copiedSMS ? (
                      <>
                        <Check className="w-3 h-3 text-blue-600" />
                        <span>কপি ২</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>কপি ২</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Main Phone Viewport (Scrollable with Receipt) */}
              <div className="flex-1 bg-slate-100 p-4 overflow-y-auto custom-scrollbar flex flex-col items-center justify-start space-y-4">
                
                {/* The Genuine Stark Black-and-White POS Receipt Card */}
                <div
                  ref={invoiceRef}
                  id="thermal-receipt"
                  className="w-full max-w-[320px] p-5 relative select-none"
                  style={{
                    fontFamily: "'Courier New', Courier, monospace",
                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    backgroundColor: '#ffffff',
                    color: '#000000'
                  }}
                >
                  {/* Jagged Thermal Paper Edge Top Mockup */}
                  <div className="absolute top-0 left-0 right-0 h-[6px] flex overflow-hidden">
                    {Array.from({ length: 32 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-[10px] h-[10px] rotate-45 transform -translate-y-[5px]"
                        style={{ flexShrink: 0, backgroundColor: '#f1f5f9' }}
                      />
                    ))}
                  </div>

                  {/* Top Spacing under Teeth */}
                  <div className="pt-2"></div>

                  {/* Thermal Header */}
                  <div className="text-center mb-4">
                    <h2 className="text-[15px] font-black uppercase tracking-tight leading-tight font-sans">
                      UNITY EARNING
                    </h2>
                    <h3 className="text-[13px] font-extrabold uppercase tracking-tight leading-none font-sans mt-0.5" style={{ color: '#111827' }}>
                      E-LEARNING PLATFORM
                    </h3>
                    <p className="text-[10px] mt-1 font-sans" style={{ color: '#4b5563' }}>
                      Dhaka, Bangladesh
                    </p>
                    
                    <div className="my-3 py-1.5 font-bold text-[12px] uppercase" style={{ borderTop: '1px dashed #000000', borderBottom: '1px dashed #000000' }}>
                      ID ACTIVATION INVOICE
                    </div>
                  </div>

                  {/* Receipt Meta */}
                  <div className="text-[11px] space-y-1 mb-4">
                    <div className="flex justify-between">
                      <span className="font-bold">INVOICE NO:</span>
                      <span>{invoiceNo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold">DATE:</span>
                      <span>{currentDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold">TRANS ID:</span>
                      <span className="break-all font-mono">{formData.transactionId || '---'}</span>
                    </div>
                  </div>

                  {/* Billed To / Account details section */}
                  <div className="pt-3 mb-4" style={{ borderTop: '1px dashed #000000' }}>
                    <div className="text-[11px] uppercase font-bold mb-2">
                      --- CUSTOMER INFO ---
                    </div>
                    
                    <div className="text-[11px] space-y-1.5">
                      <div className="flex justify-between items-start gap-2">
                        <span className="font-bold shrink-0">NAME:</span>
                        <span className="font-medium text-right uppercase break-words">
                          {formData.name || '---'}
                        </span>
                      </div>
                      <div className="flex justify-between items-start gap-2">
                        <span className="font-bold shrink-0">EMAIL:</span>
                        <span className="text-right break-all">
                          {formData.email || '---'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-bold">PHONE:</span>
                        <span>{formData.phone || '---'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-bold">UID / REF:</span>
                        <span className="font-mono">{formData.uid || '---'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-bold">TEAM CODE:</span>
                        <span>{formData.teamCode || '---'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Cash itemization like super shop receipt */}
                  <div className="pt-3 mb-3" style={{ borderTop: '1px dashed #000000' }}>
                    <div className="text-[11px] uppercase font-bold mb-2">
                      --- FEES & SERVICES ---
                    </div>

                    <div className="text-[11px] space-y-1.5">
                      {/* Item Row 1 */}
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold">ID ACTIVATION CHARGE</p>
                          <p className="text-[10px]" style={{ color: '#4b5563' }}>QTY: 1 @ ৳{formData.paidAmount}</p>
                        </div>
                        <span>৳ {formData.paidAmount}.00</span>
                      </div>

                      {/* Item Row 2 (Cash Back if applicable) */}
                      {parseFloat(formData.cashBack) > 0 && (
                        <div className="flex justify-between items-start" style={{ color: '#374151' }}>
                          <div>
                            <p className="font-bold">PROMOTIONAL CASHBACK</p>
                            <p className="text-[10px]" style={{ color: '#4b5563' }}>AUTO-APPLIED CREDIT</p>
                          </div>
                          <span>- ৳ {formData.cashBack}.00</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Totals Section */}
                  <div className="pt-3 mb-3" style={{ borderTop: '1px dashed #000000' }}>
                    <div className="flex justify-between text-[11px]">
                      <span className="font-bold">SUBTOTAL:</span>
                      <span>৳ {formData.paidAmount}.00</span>
                    </div>
                    {parseFloat(formData.cashBack) > 0 && (
                      <div className="flex justify-between text-[11px]" style={{ color: '#374151' }}>
                        <span className="font-bold">CASH BACK REBATE:</span>
                        <span>৳ {formData.cashBack}.00</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[11px]">
                      <span className="font-bold">PAYMENT METHOD:</span>
                      <span className="uppercase">{formData.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="font-bold">STATUS:</span>
                      <span className="font-bold uppercase tracking-widest px-1.5 py-0.5 text-[9px]" style={{ backgroundColor: '#000000', color: '#ffffff' }}>
                        {formData.status}
                      </span>
                    </div>

                    <div className="flex justify-between text-[14px] font-extrabold mt-3 pt-2" style={{ borderTop: '1px solid #000000' }}>
                      <span>PAID TOTAL:</span>
                      <span>৳ {formData.paidAmount}.00</span>
                    </div>
                  </div>

                  {/* Real thermal receipt Barcode */}
                  <div className="pt-3 pb-2 text-center" style={{ borderTop: '1px dashed #000000' }}>
                    <div className="text-[9px] uppercase tracking-wider font-bold mb-1">
                      SCAN TO VERIFY ACTIVATION
                    </div>
                    {renderBarcode()}
                    <div className="text-[10px] font-mono tracking-widest mt-1">
                      *{formData.uid || '8876620'}*
                    </div>
                  </div>

                  {/* Bengali Caution Message */}
                  <div className="pt-3 pb-1 text-center font-sans" style={{ borderTop: '1px dashed #000000' }}>
                    <div className="p-2 text-[10px] font-bold leading-relaxed rounded uppercase tracking-tight" style={{ backgroundColor: '#000000', color: '#ffffff' }}>
                      আপনার একাউন্টের পাসওয়ার্ড সুরক্ষিত রাখুন। পাসওয়ার্ড কাউকে শেয়ার করবেন না।
                    </div>
                    <p className="text-[10px] font-bold uppercase mt-3 tracking-widest" style={{ color: '#374151' }}>
                      THANK YOU FOR USING UNITY!
                    </p>
                  </div>

                  {/* Jagged Thermal Paper Edge Bottom Mockup */}
                  <div className="absolute bottom-0 left-0 right-0 h-[6px] flex overflow-hidden">
                    {Array.from({ length: 32 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-[10px] h-[10px] rotate-45 transform translate-y-[1px]"
                        style={{ flexShrink: 0, backgroundColor: '#f1f5f9' }}
                      />
                    ))}
                  </div>

                  {/* Extra bottom spacing inside receipt */}
                  <div className="pb-2"></div>
                </div>

                {/* Simulated Download Guide Banner */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 w-full max-w-[320px] text-center text-xs text-slate-300">
                  <p className="font-bold flex items-center justify-center gap-1 text-emerald-400">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    B&W Thermal Print Look
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Press "Download Image" to save the high-resolution crop of this receipt paper.
                  </p>
                </div>
              </div>

              {/* Phone Home Indicator Bar */}
              <div className="bg-slate-100 py-2.5 flex justify-center items-center">
                <div className="w-28 h-1 bg-slate-800 rounded-full"></div>
              </div>

            </div>
          </div>

          {/* Frame Info Labels */}
          <div className="mt-4 text-center">
            <span className="text-[11px] uppercase tracking-[0.25em] text-slate-500 font-bold">
              Unity POS Print Simulation v3.0
            </span>
          </div>

        </div>

      </div>

      {/* Styled custom scrollbars directly */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}} />
    </div>
  );
}


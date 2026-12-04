// footer with the store name and contact info
const Footer = () => {
  return (
    <footer className="bg-white border-b border-slate-400">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* store name on the left, phone and email on the right */}
        <p className="text-sm font-semibold text-slate-700 bg-slate-100 px-3 py-1 rounded-full ">
          Internet Movies Rental
        </p>
        <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1 rounded-full ">
          Phone: 999-333-4444
        </span>
        <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
          Email: IMR@mail.com
        </span>
      </div>
    </footer>
  );
};

export default Footer;

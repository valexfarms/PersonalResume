export default function SlowMovingMockup() {
  const filters = ["Facility", "Operations Hierarchy", "Product Hierarchy", "Material"];
  const filters2 = ["Item Type", "Inventory Status", "Base UOM", "Planning Group"];

  const hierarchyBars = [
    { label: "Specialty Ingredients", qty: "9,200", val: "28,400", qWidth: "92%", vWidth: "94%" },
    { label: "Ingredients", qty: "4,100", val: "11,800", qWidth: "41%", vWidth: "39%" },
    { label: "Animal Nutrition", qty: "1,600", val: "6,200", qWidth: "16%", vWidth: "21%" },
  ];

  const itemTypeBars = [
    { label: "Feed Ingredient – Bulk", pct: "88%" },
    { label: "Feed Ingredient – Pkg", pct: "72%" },
    { label: "Finished Goods", pct: "54%" },
    { label: "Packaging Item", pct: "31%" },
    { label: "Drug / Additive", pct: "18%" },
  ];

  return (
    <div className="bg-slate-800 text-white text-[10px] font-sans select-none rounded overflow-hidden border border-slate-700">
      {/* Header */}
      <div className="bg-slate-900 px-3 py-2 flex items-center justify-between border-b border-slate-700">
        <div>
          <p className="font-bold text-xs text-white">Supply Chain KPIs | Slow Moving Inventory</p>
          <p className="text-slate-400" style={{ fontSize: "9px" }}>Powered by Enterprise Data Analytics</p>
        </div>
        <div className="flex items-start gap-3">
          <div className="bg-slate-700 border border-slate-600 px-2 py-1 rounded-sm text-center">
            <p className="text-slate-400" style={{ fontSize: "8px" }}>Slow Moving Threshold</p>
            <p className="text-white font-bold text-sm">6</p>
            <p className="text-slate-400" style={{ fontSize: "7px" }}>months</p>
          </div>
          <div className="text-right">
            <p className="text-slate-400" style={{ fontSize: "9px" }}>Last Refresh</p>
            <p className="text-white font-semibold">Nightly</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-3 py-1.5 bg-slate-800 border-b border-slate-700">
        <div className="grid grid-cols-4 gap-1 mb-1">
          {filters.map((f) => (
            <div key={f} className="bg-slate-700 border border-slate-600 px-1.5 py-1 rounded-sm">
              <p className="text-slate-300" style={{ fontSize: "8px" }}>{f}</p>
              <p className="text-white font-medium">All ▾</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-1">
          {filters2.map((f, i) => (
            <div key={f} className="bg-slate-700 border border-slate-600 px-1.5 py-1 rounded-sm">
              <p className="text-slate-300" style={{ fontSize: "8px" }}>{f}</p>
              <p className="text-white font-medium">{i === 1 ? "Inventory At Risk ▾" : "All ▾"}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="px-3 py-2 grid grid-cols-2 gap-3 bg-slate-800">
        {/* By Product Hierarchy */}
        <div className="bg-slate-700 rounded-sm p-2">
          <p className="font-semibold text-white mb-2" style={{ fontSize: "9px" }}>Slow Moving Volume by Product Hierarchy</p>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center gap-1"><div className="w-2 h-2 bg-teal-500 rounded-sm" /><span className="text-slate-300" style={{ fontSize: "8px" }}>Base Quantity</span></div>
            <div className="flex items-center gap-1"><div className="w-2 h-2 bg-emerald-400 rounded-sm" /><span className="text-slate-300" style={{ fontSize: "8px" }}>Inventory Value</span></div>
          </div>
          <div className="space-y-2.5">
            {hierarchyBars.map((b) => (
              <div key={b.label}>
                <p className="text-slate-400 mb-0.5" style={{ fontSize: "8px" }}>{b.label}</p>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1">
                    <div className="flex-1 bg-slate-600 rounded-sm h-2">
                      <div className="h-2 rounded-sm bg-teal-600" style={{ width: b.qWidth }} />
                    </div>
                    <span className="text-slate-300 w-10 text-right" style={{ fontSize: "7px" }}>{b.qty}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="flex-1 bg-slate-600 rounded-sm h-2">
                      <div className="h-2 rounded-sm bg-emerald-500" style={{ width: b.vWidth }} />
                    </div>
                    <span className="text-slate-300 w-10 text-right" style={{ fontSize: "7px" }}>{b.val}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-slate-500 border-t border-slate-600 pt-1" style={{ fontSize: "7px" }}>
            <span>0K</span><span>5K</span><span>10K</span>
          </div>
        </div>

        {/* By Item Type */}
        <div className="bg-slate-700 rounded-sm p-2">
          <p className="font-semibold text-white mb-2" style={{ fontSize: "9px" }}>Slow Moving Volume by Item Type</p>
          <div className="space-y-1.5 mt-4">
            {itemTypeBars.map((b) => (
              <div key={b.label} className="flex items-center gap-1.5">
                <span className="text-slate-400 w-24 text-right leading-tight" style={{ fontSize: "7px" }}>{b.label}</span>
                <div className="flex-1 bg-slate-600 rounded-sm h-3">
                  <div className="h-3 rounded-sm bg-teal-600" style={{ width: b.pct }} />
                </div>
                <span className="text-slate-300 w-6" style={{ fontSize: "7px" }}>{b.pct}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="px-3 pb-2 bg-slate-800">
        <p className="font-bold text-white mb-1" style={{ fontSize: "9px" }}>Slow Moving Item Details</p>
        <div className="bg-slate-900 rounded-sm">
          <div className="grid text-slate-300 border-b border-slate-700 px-2 py-1" style={{ gridTemplateColumns: "repeat(7, 1fr)", fontSize: "7px" }}>
            {["Facility", "Item Num", "Description", "Item Type", "Batch Num", "Base Qty", "Last Movement"].map(h => (
              <span key={h} className="font-semibold truncate">{h}</span>
            ))}
          </div>
          {[
            ["Site A", "2041", "Choline Chloride", "Feed Ingr – Bulk", "B2024-03", "19,000", "6.2 mo ago"],
            ["Site B", "1088", "Zinc Oxide", "Specialty Ingr", "B2023-11", "8,400", "9.1 mo ago"],
            ["Site C", "3022", "Methionine", "Feed Ingr – Pkg", "B2024-06", "5,000", "7.4 mo ago"],
          ].map((row, i) => (
            <div key={i} className="grid px-2 py-0.5 border-b border-slate-700/50" style={{ gridTemplateColumns: "repeat(7, 1fr)", fontSize: "7px" }}>
              {row.map((cell, j) => (
                <span key={j} className={`truncate ${j === 6 ? "text-amber-400 font-medium" : "text-slate-300"}`}>{cell}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

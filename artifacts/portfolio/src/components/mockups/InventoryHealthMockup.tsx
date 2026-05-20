export default function InventoryHealthMockup() {
  const filters = ["Facility", "Operations Hierarchy", "Product Hierarchy", "Material", "Planning Group"];
  const filters2 = ["Item Type", "Inventory Status", "Batch Number", "Expiration Date", "Base UOM"];

  const kpis = [
    { label: "Items Expired", value: "142", color: "bg-red-500" },
    { label: "Qty Expired", value: "38,400", color: "bg-red-400" },
    { label: "Items at Risk", value: "317", color: "bg-amber-500" },
    { label: "Qty at Risk", value: "91,200", color: "bg-amber-400" },
    { label: "No Risk", value: "2,841", color: "bg-emerald-500" },
  ];

  const statusBars = [
    { label: "No Risk", width: "78%", color: "bg-emerald-600" },
    { label: "At Risk", width: "14%", color: "bg-amber-500" },
    { label: "Expired", width: "8%", color: "bg-red-500" },
    { label: "Missing Data", width: "3%", color: "bg-slate-400" },
  ];

  const itemTypes = [
    "Finished Goods",
    "Feed Ingredient – Bulk",
    "Feed Ingredient – Pkg",
    "Packaging Item",
    "Drug / Additive",
  ];

  return (
    <div className="bg-slate-800 text-white text-[10px] font-sans select-none rounded overflow-hidden border border-slate-700">
      {/* Header */}
      <div className="bg-slate-900 px-3 py-2 flex items-center justify-between border-b border-slate-700">
        <div>
          <p className="font-bold text-xs text-white">Supply Chain KPIs | Inventory Health</p>
          <p className="text-slate-400" style={{ fontSize: "9px" }}>Powered by Enterprise Data Analytics</p>
        </div>
        <div className="text-right">
          <p className="text-slate-400" style={{ fontSize: "9px" }}>Last Refresh</p>
          <p className="text-white font-semibold">Nightly</p>
        </div>
      </div>

      {/* Filters row 1 */}
      <div className="px-3 py-1.5 bg-slate-800 border-b border-slate-700">
        <div className="grid grid-cols-5 gap-1">
          {filters.map((f) => (
            <div key={f} className="bg-slate-700 border border-slate-600 px-1.5 py-1 rounded-sm">
              <p className="text-slate-300" style={{ fontSize: "8px" }}>{f}</p>
              <p className="text-white font-medium">All ▾</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filters row 2 */}
      <div className="px-3 py-1 bg-slate-800 border-b border-slate-700">
        <div className="grid grid-cols-5 gap-1">
          {filters2.map((f) => (
            <div key={f} className="bg-slate-700 border border-slate-600 px-1.5 py-1 rounded-sm">
              <p className="text-slate-300" style={{ fontSize: "8px" }}>{f}</p>
              <p className="text-white font-medium">All ▾</p>
            </div>
          ))}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="px-3 py-1.5 bg-slate-800 border-b border-slate-700">
        <div className="grid grid-cols-5 gap-1.5">
          {kpis.map((k) => (
            <div key={k.label} className="bg-slate-700 border border-slate-600 rounded-sm px-2 py-1.5 text-center">
              <p className="text-slate-300 mb-0.5" style={{ fontSize: "8px" }}>{k.label}</p>
              <p className={`text-white font-bold text-sm`}>{k.value}</p>
              <div className={`h-0.5 w-full mt-1 rounded ${k.color}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Charts row */}
      <div className="px-3 py-2 grid grid-cols-3 gap-3 bg-slate-800">
        {/* Status Bar Chart */}
        <div className="bg-slate-700 rounded-sm p-2">
          <p className="font-semibold text-white mb-2" style={{ fontSize: "9px" }}>Inventory Status Analysis</p>
          <div className="space-y-1.5">
            {statusBars.map((b) => (
              <div key={b.label} className="flex items-center gap-1.5">
                <span className="text-slate-400 w-16 text-right" style={{ fontSize: "8px" }}>{b.label}</span>
                <div className="flex-1 bg-slate-600 rounded-sm h-3">
                  <div className={`h-3 rounded-sm ${b.color}`} style={{ width: b.width }} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-slate-400 mt-1 text-center" style={{ fontSize: "8px" }}>Inventory Value</p>
        </div>

        {/* At Risk by Qty */}
        <div className="bg-slate-700 rounded-sm p-2">
          <p className="font-semibold text-white mb-1" style={{ fontSize: "9px" }}>At Risk / Expired — By Quantity</p>
          <div className="flex items-center gap-1 mb-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-slate-300" style={{ fontSize: "8px" }}>Expired</span>
          </div>
          <div className="space-y-1">
            {itemTypes.map((t) => (
              <div key={t} className="flex items-center gap-1">
                <span className="text-slate-400 w-20 truncate" style={{ fontSize: "7px" }}>{t}</span>
                <div className="flex-1 bg-slate-600 rounded-sm h-2.5">
                  <div className="h-2.5 rounded-sm bg-red-500" style={{ width: `${Math.random() * 60 + 30}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* At Risk by Value */}
        <div className="bg-slate-700 rounded-sm p-2">
          <p className="font-semibold text-white mb-1" style={{ fontSize: "9px" }}>At Risk / Expired — By Value</p>
          <div className="flex items-center gap-1 mb-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-slate-300" style={{ fontSize: "8px" }}>Expired</span>
          </div>
          <div className="space-y-1">
            {itemTypes.map((t, i) => (
              <div key={t} className="flex items-center gap-1">
                <span className="text-slate-400 w-20 truncate" style={{ fontSize: "7px" }}>{t}</span>
                <div className="flex-1 bg-slate-600 rounded-sm h-2.5">
                  <div className="h-2.5 rounded-sm bg-red-500" style={{ width: `${[85, 70, 95, 60, 50][i]}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Table Header */}
      <div className="px-3 pb-2 bg-slate-800">
        <p className="font-bold text-white mb-1" style={{ fontSize: "9px" }}>Shelf Life Details</p>
        <div className="bg-slate-900 rounded-sm">
          <div className="grid text-slate-300 border-b border-slate-700 px-2 py-1" style={{ gridTemplateColumns: "repeat(8, 1fr)", fontSize: "7px" }}>
            {["Facility", "Item Num", "Description", "Batch Num", "Base Qty", "Expiration Date", "Days to Exp", "Status"].map(h => (
              <span key={h} className="font-semibold truncate">{h}</span>
            ))}
          </div>
          {[["Site A", "1042", "Lysine HCL", "B2024-01", "19,000", "Mar 15, 2025", "–32", "EXPIRED"],
            ["Site B", "2081", "Vitamin E", "B2024-08", "8,400", "Apr 22, 2025", "6", "AT RISK"],
            ["Site C", "3015", "Threonine", "B2025-01", "12,000", "Aug 01, 2025", "76", "NO RISK"]].map((row, i) => (
            <div key={i} className="grid px-2 py-0.5 border-b border-slate-700/50" style={{ gridTemplateColumns: "repeat(8, 1fr)", fontSize: "7px" }}>
              {row.map((cell, j) => (
                <span key={j} className={`truncate ${j === 7 ? (cell === "EXPIRED" ? "text-red-400 font-bold" : cell === "AT RISK" ? "text-amber-400 font-bold" : "text-emerald-400 font-bold") : "text-slate-300"}`}>{cell}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

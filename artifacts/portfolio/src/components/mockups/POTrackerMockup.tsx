const statusConfig: Record<string, string> = {
  "CO Confirmed": "bg-slate-500 text-white",
  "Released for Shipment": "bg-blue-500 text-white",
  "In Production": "bg-violet-500 text-white",
  "Vessel Sailed": "bg-cyan-600 text-white",
  "On Rail": "bg-teal-500 text-white",
  "Container Loaded": "bg-orange-500 text-white",
};

const orders = [
  { warehouse: "USA – Midwest", do_: "DO-4421", status: "CO Confirmed",           ref: "REF-0091", fms: "FMS-3310", hotLoad: false, itemCode: "LYSHCL-50", m3: "M3-8812", product: "Lysine HCL 98%",    kg: "19,000" },
  { warehouse: "USA – Southeast", do_: "DO-4388", status: "Released for Shipment", ref: "REF-0084", fms: "FMS-3281", hotLoad: true,  itemCode: "VITD3-5K", m3: "M3-8801", product: "Vitamin D3 5000",   kg: "19,000" },
  { warehouse: "USA – Midwest", do_: "DO-4350", status: "Vessel Sailed",           ref: "REF-0077", fms: "FMS-3244", hotLoad: false, itemCode: "THREO-99", m3: "M3-8790", product: "Threonine 99%",      kg: "18,125" },
  { warehouse: "USA – Gulf",    do_: "DO-4312", status: "Vessel Sailed",           ref: "REF-0071", fms: "FMS-3201", hotLoad: false, itemCode: "ZINCOX-72", m3: "M3-8780", product: "Zinc Oxide 72%",    kg: "12,000" },
  { warehouse: "USA – Midwest", do_: "DO-4290", status: "CO Confirmed",           ref: "REF-0068", fms: "FMS-3188", hotLoad: false, itemCode: "METH-99",  m3: "M3-8771", product: "DL-Methionine 99%",  kg: "8,400" },
  { warehouse: "USA – Pacific", do_: "DO-4255", status: "In Production",           ref: "REF-0061", fms: "FMS-3155", hotLoad: false, itemCode: "CHOCL-60", m3: "M3-8762", product: "Choline Chloride 60%",kg: "19,000" },
  { warehouse: "USA – Midwest", do_: "DO-4211", status: "On Rail",                ref: "REF-0055", fms: "FMS-3122", hotLoad: true,  itemCode: "VITB2-80", m3: "M3-8750", product: "Riboflavin 80%",      kg: "19,000" },
  { warehouse: "USA – Southeast",do_: "DO-4188", status: "On Rail",               ref: "REF-0049", fms: "FMS-3099", hotLoad: false, itemCode: "MANOX-32", m3: "M3-8741", product: "Manganese Oxide 32%",  kg: "19,000" },
  { warehouse: "USA – Gulf",    do_: "DO-4144", status: "Container Loaded",        ref: "REF-0042", fms: "FMS-3071", hotLoad: false, itemCode: "FOLIC-98", m3: "M3-8732", product: "Folic Acid 98%",      kg: "16,000" },
];

const cols = ["Warehouse", "DO #", "Order Status", "Oracle PO", "Reference #", "FMS Ref #", "Hot Load", "Item Code", "M3 Item #", "Product Name", "KG"];

export default function POTrackerMockup() {
  return (
    <div className="bg-white text-slate-800 text-[10px] font-sans select-none rounded overflow-hidden border border-slate-300">
      {/* Top bar */}
      <div className="bg-slate-700 text-white px-3 py-1.5 flex items-center gap-2 border-b border-slate-600">
        <div className="w-4 h-4 rounded bg-teal-500 flex items-center justify-center text-white font-bold" style={{ fontSize: "8px" }}>L</div>
        <span className="font-semibold text-xs">Global Order Tracker</span>
        <div className="ml-auto flex items-center gap-1.5 text-slate-300" style={{ fontSize: "8px" }}>
          <span className="hover:text-white cursor-pointer">+ New</span>
          <span className="hover:text-white cursor-pointer">Edit in grid view</span>
          <span className="hover:text-white cursor-pointer">Share</span>
          <span className="hover:text-white cursor-pointer">Export ▾</span>
          <span className="hover:text-white cursor-pointer">Automate ▾</span>
        </div>
      </div>

      {/* View tabs + filter */}
      <div className="bg-slate-50 px-3 py-1 border-b border-slate-200 flex items-center gap-3">
        <div className="flex items-center gap-1">
          <span className="bg-teal-600 text-white px-2 py-0.5 rounded-sm font-semibold" style={{ fontSize: "8px" }}>Active Orders</span>
          <span className="text-slate-500 px-2 py-0.5" style={{ fontSize: "8px" }}>Customer Services</span>
          <span className="text-teal-600 px-2 py-0.5 border border-dashed border-teal-400 rounded-sm" style={{ fontSize: "8px" }}>+ Add view</span>
        </div>
        <div className="ml-auto flex items-center gap-2 text-slate-400" style={{ fontSize: "8px" }}>
          <span>▼ Filter</span>
          <span>⇅ Sort</span>
          <span>⊞ Group</span>
        </div>
      </div>

      {/* Column headers */}
      <div className="bg-slate-100 border-b border-slate-200 overflow-hidden">
        <div className="flex text-slate-600 font-semibold" style={{ fontSize: "8px" }}>
          {cols.map((c, i) => (
            <div
              key={c}
              className="px-2 py-1 border-r border-slate-200 truncate shrink-0"
              style={{ width: i === 0 ? 88 : i === 2 ? 100 : i === 9 ? 90 : 68 }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>

      {/* Rows */}
      <div className="overflow-hidden">
        {orders.map((o, i) => (
          <div
            key={i}
            className={`flex items-center border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"} hover:bg-teal-50 transition-colors`}
            style={{ fontSize: "8px" }}
          >
            <div className="px-2 py-1.5 border-r border-slate-100 truncate text-slate-700 shrink-0" style={{ width: 88 }}>{o.warehouse}</div>
            <div className="px-2 py-1.5 border-r border-slate-100 truncate text-slate-500 shrink-0" style={{ width: 68 }}>{o.do_}</div>
            <div className="px-2 py-1.5 border-r border-slate-100 shrink-0" style={{ width: 100 }}>
              <span className={`px-1.5 py-0.5 rounded-full text-white font-medium ${statusConfig[o.status]}`} style={{ fontSize: "7px" }}>
                {o.status}
              </span>
            </div>
            <div className="px-2 py-1.5 border-r border-slate-100 truncate text-slate-400 shrink-0" style={{ width: 68 }}></div>
            <div className="px-2 py-1.5 border-r border-slate-100 truncate text-slate-500 shrink-0" style={{ width: 68 }}>{o.ref}</div>
            <div className="px-2 py-1.5 border-r border-slate-100 truncate text-slate-500 shrink-0" style={{ width: 68 }}>{o.fms}</div>
            <div className="px-2 py-1.5 border-r border-slate-100 text-center shrink-0" style={{ width: 68 }}>
              {o.hotLoad && <span className="text-red-500 font-bold">✓</span>}
            </div>
            <div className="px-2 py-1.5 border-r border-slate-100 truncate text-slate-500 shrink-0" style={{ width: 68 }}>{o.itemCode}</div>
            <div className="px-2 py-1.5 border-r border-slate-100 truncate text-slate-400 shrink-0" style={{ width: 68 }}>{o.m3}</div>
            <div className="px-2 py-1.5 border-r border-slate-100 truncate text-slate-700 font-medium shrink-0" style={{ width: 90 }}>{o.product}</div>
            <div className="px-2 py-1.5 truncate text-slate-600 font-medium shrink-0" style={{ width: 68 }}>{o.kg}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

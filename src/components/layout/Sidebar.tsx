import DosthLogo from "../common/DosthLogo";

export default function Sidebar() {
  return (
    <aside className="w-64 border-r p-4">
      <div className="flex items-center gap-2.5">
        <DosthLogo className="h-8 w-8 shrink-0" />
        <span className="font-semibold text-slate-900">Dosth</span>
      </div>
    </aside>
  );
}

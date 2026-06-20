import { ChefHat } from 'lucide-react';

export function Header() {
  return (
    <header className="pt-8 pb-4 px-4 text-center">
      <div className="inline-flex items-center gap-3 mb-2">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shadow-lg">
          <ChefHat className="w-7 h-7 text-white" strokeWidth={2.2} />
        </div>
        <h1 className="text-3xl font-bold text-stone-800 tracking-tight">我的厨房</h1>
      </div>
      <p className="text-stone-500 text-sm">让食材不再被遗忘 🍳</p>
    </header>
  );
}

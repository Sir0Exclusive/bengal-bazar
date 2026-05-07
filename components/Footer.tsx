export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-6 sm:py-8 mt-8 sm:mt-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:gap-4 px-3 text-xs sm:text-sm text-slate-500 sm:px-6 lg:px-8">
        <p>Bengal Bazar is a halal food marketplace serving customers across Japan.</p>
        <p>Inventory is loaded from a local SQLite database and displayed through the service layer.</p>
      </div>
    </footer>
  );
}

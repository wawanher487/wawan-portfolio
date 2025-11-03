export default function Footer() {
  return (
    <footer className="border-t mt-12 py-6">
      <div className="max-w-4xl mx-auto px-6 text-sm text-gray-600">
        © {new Date().getFullYear()} Wawan Hermawan — Built with React &
        Tailwind
      </div>
    </footer>
  );
}

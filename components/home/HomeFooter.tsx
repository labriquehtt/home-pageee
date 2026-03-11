export default function HomeFooter() {
  return (
    <footer className="py-12 px-6 border-t border-gray-100 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 uppercase tracking-widest gap-4">
        <p>© 2025 HTT//. Tous droits réservés.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-black transition-colors duration-200">Instagram</a>
          <a href="#" className="hover:text-black transition-colors duration-200">LinkedIn</a>
          <a href="#" className="hover:text-black transition-colors duration-200">Twitter</a>
        </div>
      </div>
    </footer>
  )
}

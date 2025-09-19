export default function Footer(){
  return (
    <footer className="mt-16 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-slate-400">
        <p>© <span>{new Date().getFullYear()}</span> Aryan Rao Neelagiri. All rights reserved.</p>
      </div>
    </footer>
  )
}

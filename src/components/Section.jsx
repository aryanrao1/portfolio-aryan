import { motion } from 'framer-motion'

export default function Section({title, subtitle, children}){
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>
        {subtitle && <p className="text-slate-400 mt-1 max-w-prose">{subtitle}</p>}
      </div>
      <motion.div
        initial={{opacity:0, y:10}}
        whileInView={{opacity:1, y:0}}
        viewport={{ once: true, amount: 0.2 }}
        transition={{duration:.5}}
        className="grid gap-6"
      >
        {children}
      </motion.div>
    </section>
  )
}

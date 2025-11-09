"use client"

import { motion, useInView, useMotionValue, animate } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { Plus, Percent } from "lucide-react"

type CounterProps = {
  from: number
  to: number
  duration?: number
}

function Counter({ from, to, duration = 2 }: CounterProps) {
  const [count, setCount] = useState(from)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const motionValue = useMotionValue(from)

  useEffect(() => {
    if (inView) {
      animate(motionValue, to, { duration, ease: "easeOut" })
    }
  }, [inView, motionValue, to, duration])

  useEffect(() => {
    const unsubscribe = motionValue.on("change", (latest: number) => {
      setCount(Math.floor(latest))
    })
    return () => unsubscribe()
  }, [motionValue])

  return (
    <motion.div ref={ref}>
      <span>{count.toLocaleString()}</span>
    </motion.div>
  )
}

export default function StatsSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <div className="relative z-10 mx-auto max-w-xl space-y-6 text-center">
          <h2 className="text-4xl font-medium lg:text-5xl">Performance dentro e fora do campo digital</h2>
          <p>
            Do visual à conversão, entregamos resultados que colocam sua marca no topo do jogo.
          </p>
        </div>

        <div className="grid gap-12 divide-y *:text-center md:grid-cols-3 md:gap-2 md:divide-x md:divide-y-0">
          <div className="space-y-4">
            <div className="flex items-center justify-center text-5xl font-bold text-primary">
                <span className="flex"><Plus size={28} strokeWidth={3} /></span>
              <Counter from={0} to={30} duration={2.5} />
            </div>
            <p>Lojas criadas com excelência</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-center text-5xl font-bold text-primary">
                <span className="flex"><Plus size={28} strokeWidth={3} /></span>
              <Counter from={0} to={2_000} duration={3.5} />
            </div>
            <p>Clientes satisfeitos e ativos</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-center text-5xl font-bold text-primary">
                <span className="flex"><Percent size={28} strokeWidth={3} /></span>
              <Counter from={0} to={100} duration={2} />
            </div>
            <p>Em resultados que vendem</p>
          </div>
        </div>
      </div>
    </section>
  )
}

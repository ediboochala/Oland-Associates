'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const RINGS = [0, 1, 2]

export default function Preloader() {
  const [phase, setPhase] = useState<'enter' | 'exit' | 'done'>('enter')

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const exitTimer = setTimeout(() => setPhase('exit'), 3000)
    const doneTimer = setTimeout(() => {
      setPhase('done')
      document.body.style.overflow = ''
    }, 4300)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
      document.body.style.overflow = ''
    }
  }, [])

  if (phase === 'done') return null

  const exiting = phase === 'exit'

  return (
    <>
      {/* ── Top curtain ─────────────────────────────────────────────── */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          height: '50.5vh',
          background: '#080610',
          zIndex: 9998,
        }}
        animate={exiting ? { y: '-101%' } : { y: 0 }}
        transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1], delay: 0.08 }}
      />

      {/* ── Bottom curtain ──────────────────────────────────────────── */}
      <motion.div
        style={{
          position: 'fixed',
          bottom: 0, left: 0, right: 0,
          height: '50.5vh',
          background: '#080610',
          zIndex: 9998,
        }}
        animate={exiting ? { y: '101%' } : { y: 0 }}
        transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1], delay: 0.08 }}
      />

      {/* ── Center stage ────────────────────────────────────────────── */}
      <motion.div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
        animate={exiting ? { opacity: 0, scale: 1.07 } : {}}
        transition={{ duration: 0.38, ease: 'easeIn' }}
      >
        {/* Deep background glow */}
        <motion.div
          style={{
            position: 'absolute',
            top: '50%', left: '50%',
            width: 760, height: 380,
            transform: 'translate(-50%, -50%)',
            background:
              'radial-gradient(ellipse at center, rgba(58,36,128,0.45) 0%, rgba(232,99,10,0.12) 42%, transparent 70%)',
            filter: 'blur(55px)',
            pointerEvents: 'none',
          }}
          animate={{ opacity: [0.5, 0.95, 0.5], scale: [0.87, 1.05, 0.87] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Ember pulse rings */}
        {RINGS.map(i => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              width: 290,
              height: 120,
              borderRadius: 90,
              border: '1px solid rgba(232,99,10,0.38)',
              pointerEvents: 'none',
            }}
            animate={{ scale: [1, 2.9], opacity: [0.55, 0] }}
            transition={{
              duration: 3.0,
              repeat: Infinity,
              delay: i * 1.0,
              ease: 'easeOut',
            }}
          />
        ))}

        {/* ── Logo block ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ y: -110, opacity: 0, scale: 0.72 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.34, 1.56, 0.64, 1], delay: 0.12 }}
          style={{ position: 'relative', zIndex: 2, overflow: 'hidden' }}
        >
          {/* Breathing ember glow behind logo */}
          <motion.div
            style={{
              position: 'absolute',
              inset: '-28px -55px',
              background:
                'radial-gradient(ellipse, rgba(232,99,10,0.24) 0%, rgba(249,115,22,0.08) 52%, transparent 75%)',
              filter: 'blur(22px)',
              zIndex: 0,
              pointerEvents: 'none',
            }}
            animate={{ opacity: [0.35, 1.0, 0.35] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <Image
            src="/Oland logo wh.png"
            alt="Oland Associates Enterprises"
            width={300}
            height={81}
            style={{
              width: 'clamp(200px, 26vw, 330px)',
              height: 'auto',
              filter: 'brightness(0) invert(1)',
              position: 'relative',
              zIndex: 1,
              display: 'block',
            }}
            priority
          />

          {/* One-shot shimmer sweep */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(108deg, transparent 22%, rgba(255,255,255,0.16) 47%, rgba(255,255,255,0.22) 53%, transparent 78%)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
            initial={{ x: '-120%' }}
            animate={{ x: '220%' }}
            transition={{ duration: 1.25, delay: 1.4, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* ── Horizontal scan line ────────────────────────────────────── */}
        <motion.div
          style={{
            position: 'absolute',
            top: '50%',
            left: 0, right: 0,
            height: 1.5,
            background:
              'linear-gradient(90deg, transparent 0%, rgba(232,99,10,0) 8%, rgba(232,99,10,0.85) 28%, rgba(249,115,22,1) 50%, rgba(232,99,10,0.85) 72%, rgba(232,99,10,0) 92%, transparent 100%)',
            boxShadow: '0 0 12px rgba(249,115,22,0.5)',
            zIndex: 3,
            pointerEvents: 'none',
          }}
          initial={{ scaleX: 0, opacity: 0, y: -52 }}
          animate={{
            scaleX: [0, 1, 1, 0],
            opacity: [0, 1, 1, 0],
            y: [-52, 0, 0, 52],
          }}
          transition={{
            duration: 1.9,
            delay: 0.82,
            times: [0, 0.28, 0.72, 1],
            ease: 'easeInOut',
          }}
        />

        {/* ── Tagline ─────────────────────────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 22, letterSpacing: '0.52em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.3em' }}
          transition={{ duration: 0.95, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          style={{
            marginTop: '2rem',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 600,
            fontSize: 'clamp(0.5rem, 1.1vw, 0.66rem)',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(196,190,223,0.6)',
            position: 'relative',
            zIndex: 2,
          }}
        >
          Infrastructure · Energy · Excellence
        </motion.p>

        {/* ── Progress bar ─────────────────────────────────────────────── */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: '2.75rem',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'min(300px, 30vw)',
            zIndex: 2,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
        >
          <div
            style={{
              width: '100%',
              height: 1.5,
              background: 'rgba(255,255,255,0.06)',
              borderRadius: 2,
              overflow: 'hidden',
            }}
          >
            <motion.div
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #E8630A, #F97316, #FB923C)',
                originX: 0,
                boxShadow: '0 0 9px rgba(249,115,22,0.65)',
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.8, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </div>
        </motion.div>
      </motion.div>
    </>
  )
}

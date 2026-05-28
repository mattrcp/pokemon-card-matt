'use client'
import { useEffect } from 'react'
import { useMotionValue, MotionValue } from 'framer-motion'

export interface GyroValues {
  beta: MotionValue<number>
  gamma: MotionValue<number>
}

export function useGyroscope(): GyroValues {
  const beta = useMotionValue(0)
  const gamma = useMotionValue(0)

  useEffect(() => {
    const handle = (e: DeviceOrientationEvent) => {
      beta.set(e.beta ?? 0)
      gamma.set(e.gamma ?? 0)
    }

    const start = async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const res = await (DeviceOrientationEvent as any).requestPermission()
          if (res === 'granted') window.addEventListener('deviceorientation', handle)
        } catch {
          // permission denied or unavailable — fallback to 0
        }
      } else {
        window.addEventListener('deviceorientation', handle)
      }
    }

    start()
    return () => window.removeEventListener('deviceorientation', handle)
  }, [beta, gamma])

  return { beta, gamma }
}

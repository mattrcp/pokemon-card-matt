import { PackExperience } from '@/components/PackExperience'
import { PACK_CONFIG } from '@/app/data/cards'

export default function Home() {
  return (
    <main className="w-full h-full">
      <PackExperience config={PACK_CONFIG} />
    </main>
  )
}

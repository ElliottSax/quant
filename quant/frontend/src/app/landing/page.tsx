import { permanentRedirect } from 'next/navigation'

// The old /landing page carried invented usage stats and pricing tiers that do not exist.
// The real home page is /.
export default function LandingPage() {
  permanentRedirect('/')
}

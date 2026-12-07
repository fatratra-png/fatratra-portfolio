import { useState } from 'react'
import { isMuted, play, setMuted } from '../lib/sound'

// Four equaliser bars that dance while the music plays and lie flat when muted.
export default function SoundToggle() {
  const [muted, setState] = useState(isMuted)

  const toggle = () => {
    setMuted(!muted)
    setState(!muted)
    play('toggle')
  }

  return (
    <button
      type="button"
      className={`sound${muted ? ' is-muted' : ''}`}
      data-sound="none"
      data-cursor={muted ? 'play' : 'mute'}
      aria-pressed={!muted}
      aria-label="Music and sounds"
      onClick={toggle}
    >
      <span />
      <span />
      <span />
      <span />
    </button>
  )
}

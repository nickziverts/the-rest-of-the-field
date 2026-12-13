// Keep the controls off the paper, especially during the last two seconds.
const byId = id => document.getElementById(id)
const film = byId('film'), screenBox = byId('screen'), play = byId('play')
const seek = byId('seek'), audio = byId('audio'), cc = byId('cc'), expand = byId('expand')
const captions = film.textTracks[0]
let frame
function label(el, text) {
  el.title = text
  el.setAttribute('aria-label', text)
}
function progress() {
  const pos = film.currentTime
  seek.value = pos
  seek.style.setProperty('--progress', (pos * 100 / 14) + '%')
  seek.setAttribute('aria-valuetext', pos.toFixed(1) + ' seconds of 14')
  const remaining = Math.max(0, Math.ceil(14 - pos))
  byId('time').textContent = '0:' + String(remaining).padStart(2, '0')
  byId('time').dateTime = 'PT' + remaining + 'S'
}
function move() {
  progress()
  if (!film.paused && !film.ended) frame = requestAnimationFrame(move)
}
function update() {
  const state = film.ended ? 'Replay' : film.paused ? 'Play' : 'Pause'
  play.classList.toggle('playing', state === 'Pause')
  play.classList.toggle('ended', state === 'Replay')
  play.querySelector('span').textContent = state
  label(play, state)
  cancelAnimationFrame(frame)
  move()
}
function fallback() {
  screenBox.classList.remove('custom')
  byId('controls').hidden = true
  byId('error').hidden = false
  film.controls = true
  film.removeEventListener('click', toggle)
}
async function toggle() {
  if (!film.paused && !film.ended) return film.pause()
  if (film.ended) film.currentTime = 0
  try { await film.play() }
  catch (error) { if (error.name !== 'AbortError') fallback() }
}
function muteState() {
  const muted = film.muted || film.volume === 0
  audio.classList.toggle('muted', muted)
  label(audio, muted ? 'Unmute' : 'Mute')
}
function fullState() {
  expand.classList.toggle('full', Boolean(document.fullscreenElement))
  label(expand, document.fullscreenElement ? 'Exit full screen' : 'Full screen')
}
play.addEventListener('click', toggle)
film.addEventListener('click', toggle)
for (const event of ['play', 'pause', 'ended', 'seeked']) film.addEventListener(event, update)
film.addEventListener('volumechange', muteState)
film.addEventListener('error', fallback)
film.querySelector('source').addEventListener('error', fallback)
seek.addEventListener('input', () => {
  film.currentTime = Number(seek.value)
  progress()
})
audio.addEventListener('click', () => {
  if (film.volume === 0) { film.volume = 1; film.muted = false }
  else film.muted = !film.muted
})
if (captions) {
  const captionState = () => cc.setAttribute('aria-pressed', String(captions.mode === 'showing'))
  film.textTracks.addEventListener('change', captionState)
  cc.addEventListener('click', () => {
    captions.mode = captions.mode === 'showing' ? 'disabled' : 'showing'
    captionState()
  })
  film.querySelector('track').addEventListener('error', () => { cc.hidden = true })
  captionState()
} else cc.hidden = true
if (document.fullscreenEnabled && screenBox.requestFullscreen) {
  expand.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await screenBox.requestFullscreen()
    } catch { expand.hidden = true }
  })
  document.addEventListener('fullscreenchange', fullState)
} else if (film.webkitEnterFullscreen) {
  expand.addEventListener('click', () => film.webkitEnterFullscreen())
} else expand.hidden = true
document.querySelector('details').addEventListener('toggle', e => {
  if (e.target.open) document.querySelector('section').scrollIntoView({block:'nearest'})
})
if (film.error || film.networkState === 3) fallback()
else {
  update()
  muteState()
  film.controls = false
  screenBox.classList.add('custom')
  byId('controls').hidden = false
}

const files = {
  ember: 'https://v3b.fal.media/files/b/0ab74907/9MZOBt_KQIoK9rjSJKaOl_The-Last-Light.mp4',
  flint: 'https://v3b.fal.media/files/b/0ab74907/GR1-ocV71TgXhlc03Si9T_A-Road-Made-of-Memory.mp4',
}
const $ = (q) => document.querySelector(q)
const screenDialog = $('#screen'),
  movie = $('#movie'),
  notes = $('#notes')
const preview = [...document.querySelectorAll('.plate video')]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let showing
const stopPreviews = document.createElement('button')
stopPreviews.id = 'stop'
stopPreviews.setAttribute('aria-label', 'Pause previews')
stopPreviews.title = 'Pause previews'
stopPreviews.innerHTML =
  '<svg viewBox="0 0 16 16"><path fill="currentColor" d="M3 1h3v14H3zm7 0h3v14h-3z"/></svg>'
document.querySelector('nav').prepend(stopPreviews)
let stopped = false
stopPreviews.onclick = () => {
  stopped = !stopped
  const label = stopped ? 'Resume previews' : 'Pause previews'
  stopPreviews.innerHTML = stopped
    ? '<svg><use href="#go"/></svg>'
    : '<svg viewBox="0 0 16 16"><path fill="currentColor" d="M3 1h3v14H3zm7 0h3v14h-3z"/></svg>'
  stopPreviews.title = label
  stopPreviews.setAttribute('aria-label', label)
  motion()
}
function motion() {
  for (const v of preview) {
    if (
      stopped ||
      document.hidden ||
      screenDialog.open ||
      notes.open ||
      reduced.matches ||
      !v.isVisible
    ) {
      v.pause()
      continue
    }
    if (!v.getAttribute('src')) v.src = v.dataset.src
    v.muted = true
    v.play().catch(() => {})
  }
}
const observer = new IntersectionObserver((entries) => {
  for (const e of entries) e.target.isVisible = e.isIntersecting
  motion()
})
for (const v of preview) {
  observer.observe(v)
  v.addEventListener('timeupdate', () => {
    if (v.duration && !v.paused && v.duration - v.currentTime < 0.56) {
      v.style.opacity = Math.min(1, Math.max(0, (v.duration - v.currentTime - 0.08) / 0.46))
    } else if (v.currentTime < 0.62) v.style.opacity = Math.min(1, v.currentTime / 0.57 + 0.12)
    else v.style.opacity = 1
  })
  v.addEventListener('ended', () => {
    v.currentTime = 0
    motion()
  })
}
document.addEventListener('visibilitychange', motion)
reduced.addEventListener('change', motion)
function project(id) {
  showing = id
  const card = document.getElementById(id)
  $('#film-title').textContent = card.querySelector('h1').textContent
  $('#direct').href = files[id]
  $('#alternate').href = card.querySelector('.live').href
  $('#warning').hidden = true
  if (!screenDialog.open) screenDialog.showModal()
  motion()
  movie.pause()
  const captions = document.createElement('track')
  Object.assign(captions, {
    kind: 'captions',
    label: 'English',
    srclang: 'en',
    src: 'assets/' + id + '.vtt',
  })
  movie.replaceChildren(captions)
  movie.poster = 'assets/' + id + '.jpg'
  movie.src = files[id]
  movie.onended = () => {
    $('#next').focus()
  }
  movie.onerror = () => {
    $('#warning').hidden = false
  }
  movie.play().catch((e) => {
    if (e.name === 'NotSupportedError') $('#warning').hidden = false
  })
}
document.querySelectorAll('article').forEach((card) => {
  card.addEventListener('click', (e) => {
    if (!e.target.closest('a') && !window.getSelection().toString()) project(card.id)
  })
})
$('#about').onclick = () => {
  notes.showModal()
  motion()
}
$('#next').onclick = () => project(showing === 'ember' ? 'flint' : 'ember')
screenDialog.addEventListener('close', () => {
  movie.onerror = null
  movie.pause()
  movie.removeAttribute('src')
  movie.replaceChildren()
  movie.load()
})
for (const d of [screenDialog, notes]) {
  d.querySelector('.close').onclick = () => d.close()
  d.addEventListener('close', motion)
  d.addEventListener('click', (e) => {
    if (e.target === d) d.close()
  })
}
document.addEventListener('keydown', (e) => {
  if (!screenDialog.open || e.target === movie) return
  if (e.code === 'Space' && e.target !== $('#next')) {
    e.preventDefault()
    movie.paused ? movie.play() : movie.pause()
  }
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault()
    movie.currentTime += e.key === 'ArrowRight' ? 5 : -5
  }
})

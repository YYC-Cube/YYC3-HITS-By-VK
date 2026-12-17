import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>,
  film: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16m10-16v16M3 9h4m-4 6h4m10-6h4m-4 6h4"/></>,
  music: <><path d="M9 18V5l12-2v13M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="16" rx="3" ry="2"/></>,
  text: <path d="M4 6V4h16v2M12 4v16m-4 0h8"/>,
  transition: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m8 5 8 14m-1-14L7 19"/></>,
  effects: <><path d="m4 20 12-12 3 3L7 23m6-12 3 3M5 2v6M2 5h6m12-3v4m-2-2h4"/></>,
  spark: <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Zm7 0v4m-2-2h4"/>,
  upload: <path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  chevron: <path d="m8 10 4 4 4-4"/>,
  undo: <path d="M9 5 4 10l5 5m-5-5h10a5 5 0 0 1 0 10"/>,
  redo: <path d="m15 5 5 5-5 5m5-5H10a5 5 0 0 0 0 10"/>,
  export: <path d="M13 4h7v7m0-7-9 9m7 0v7H4V6h7"/>,
  play: <path fill="currentColor" stroke="none" d="m8 4 13 8-13 8z"/>,
  pause: <path d="M9 5v14m6-14v14" strokeWidth="3"/>,
  prev: <path d="M5 5v14m14-14L8 12l11 7z"/>,
  next: <path d="M19 5v14M5 5l11 7-11 7z"/>,
  volume: <path d="M3 9v6h4l5 4V5L7 9H3Zm12-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>,
  mute: <path d="M3 9v6h4l5 4V5L7 9H3Zm13 0 6 6m0-6-6 6"/>,
  expand: <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>,
  aspect: <rect x="3" y="6" width="18" height="12" rx="2"/>,
  sliders: <path d="M4 7h16M4 17h16M8 4v6m8 4v6"/>,
  move: <path d="M12 3v18M3 12h18m-12-6 3-3 3 3m-6 12 3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3"/>,
  crop: <path d="M6 2v16h16M2 6h16v16"/>,
  split: <><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8 8 12 12M8 16 20 4"/></>,
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13m-8 4v5m4-5v5"/>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H4v12"/></>,
  minus: <path d="M5 12h14"/>,
  check: <path d="m5 12 5 5L20 7"/>,
  eye: <><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2"/></>,
  hidden: <path d="m3 3 18 18M9 6a11 11 0 0 1 3 0c6 0 10 6 10 6a18 18 0 0 1-3 3m-3 2a12 12 0 0 1-4 1c-6 0-10-6-10-6a17 17 0 0 1 4-4"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  waveform: <path d="M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4"/>,
}
function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">{paths[name]}</svg>
}
const btn = 'inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors hover:bg-white/10'
const field = 'min-h-11 min-w-0 rounded-md border border-line bg-studio px-2.5 text-sm text-[#f4f5f1]'
function IconButton({ name, label, onClick, disabled, pressed }: { name: string; label: string; onClick: () => void; disabled?: boolean; pressed?: boolean }) {
  return <button type="button" title={label} aria-label={label} aria-pressed={pressed} disabled={disabled} onClick={onClick} className={`${btn} ${pressed ? 'text-acid' : 'text-muted'}`}><Icon name={name} size={17}/></button>
}

type Track = 'visual' | 'text' | 'audio'
type Asset = { id: string; name: string; kind: 'image' | 'video' | 'audio'; src: string; length: number }
type Clip = { id: string; asset?: string; name: string; track: Track; start: number; duration: number; offset: number; scale: number; rotation: number; x: number; y: number; opacity: number; grade: string; fade: boolean; volume: number }
type Project = { clips: Clip[]; ratio: string; name: string }
const base = import.meta.env.BASE_URL
const sample: Asset[] = [
  { id: 'beach', name: 'Black Sand', kind: 'image', src: `${base}black-sand.webp`, length: 10 },
  { id: 'tidal', name: 'Tidal Sweep', kind: 'image', src: `${base}tidal-sweep.webp`, length: 8 },
  { id: 'wind', name: 'Northwind', kind: 'audio', src: `${base}northwind.mp3`, length: 24 },
]
const makeClip = (id: string, track: Track, name: string, start: number, duration: number, asset?: string): Clip =>
  ({ id, track, name, start, duration, asset, offset: 0, scale: 100, rotation: 0, x: 0, y: 0, opacity: 100, grade: 'Original', fade: false, volume: 70 })
const initial: Project = { name: 'The Quiet North', ratio: '16:9', clips: [
  makeClip('black', 'visual', 'Black Sand', 0, 10, 'beach'), makeClip('tide', 'visual', 'Tidal Sweep', 10, 8, 'tidal'),
  makeClip('outro', 'visual', 'Black Sand', 18, 6, 'beach'), makeClip('title', 'text', 'THE QUIET NORTH', 0, 7),
  makeClip('music', 'audio', 'Northwind', 0, 24, 'wind'),
] }
const grades: Record<string, string> = { Original: 'none', 'Cold Film': 'saturate(.72) contrast(1.15) hue-rotate(9deg)', 'Warm Glow': 'sepia(.32) saturate(1.3) brightness(1.08)', Monochrome: 'grayscale(1) contrast(1.16)' }
const tracks: {id: Track; title: string; icon: string}[] = [{id:'visual',title:'Video',icon:'film'}, {id:'text',title:'Text',icon:'text'}, {id:'audio',title:'Audio',icon:'music'}]
const tools = [{id:'Media',icon:'film'}, {id:'Audio',icon:'music'}, {id:'Text',icon:'text'}, {id:'Transitions',icon:'transition'}, {id:'Effects',icon:'effects'}, {id:'AI Tools',icon:'spark'}]
const ratioNum = (ratio: string) => { const [w,h] = ratio.split(':').map(Number); return w/h }
const stamp = (t: number) => {const cs = Math.floor(Math.max(0,t)*100+0.00001); return [Math.floor(cs/6000),Math.floor(cs/100)%60,cs%100].map(n=>String(n).padStart(2,'0')).join(':')}
const finish = (clip: Clip) => clip.start + clip.duration
const activeAt = (clips: Clip[], track: Track, at: number) => [...clips].reverse().find(c=>c.track===track && at>=c.start && at<finish(c))
const alpha = (c: Clip, t: number) => c.opacity/100 * (c.fade ? Math.max(0,Math.min(1,(t-c.start)/.6,(finish(c)-t)/.6)) : 1)
const uid = () => crypto.randomUUID()

function Wave({ className = '' }: {className?: string}) {
  return <svg className={className} width="240" height="30" viewBox="0 0 240 30" preserveAspectRatio="none" aria-hidden="true">{Array.from({length:80},(_,i)=>{const h=3+21*Math.abs(Math.sin(i*1.73)*Math.cos(i*.29)); return <path key={i} d={`M${i*3+1} ${15-h/2}v${h}`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>})}</svg>
}
function Picture({ asset, className }: { asset: Asset; className: string }) {
  const [failed, fail] = useState(false)
  useEffect(()=>{fail(false)},[asset.src])
  if (failed) return <span className={`${className} grid place-items-center bg-[#22282b] text-muted`}><Icon name="film"/><span className="sr-only">Preview unavailable</span></span>
  return asset.kind==='video' ? <video src={asset.src} preload="metadata" muted className={className} onError={()=>fail(true)}/> : <img src={asset.src} alt="" className={className} draggable={false} onError={()=>fail(true)}/>
}
function SyncedMedia({ asset, at, playing, style, volume }: { asset: Asset; at: number; playing: boolean; style?: CSSProperties; volume: number }) {
  const ref = useRef<HTMLMediaElement|null>(null)
  const [failed, fail] = useState(false)
  useEffect(()=>{ fail(false) },[asset.src])
  useEffect(()=>{
    const el=ref.current
    if (!el) return
    const sync=()=>{ if(el.readyState && (!Number.isFinite(el.duration) || at < el.duration) && Math.abs(el.currentTime-at)>(playing?.24:.035)) el.currentTime=at }
    sync()
    el.addEventListener('loadedmetadata',sync)
    el.volume=volume
    if (playing && el.paused) void el.play().catch(()=>{})
    if (!playing && !el.paused) el.pause()
    return ()=>el.removeEventListener('loadedmetadata',sync)
  },[at,playing,volume,asset.src])
  if(failed) return <span className={asset.kind==='video'?'absolute inset-0 grid place-items-center text-muted':'sr-only'}>Media unavailable</span>
  return asset.kind==='video' ? <video ref={el=>{ref.current=el}} src={asset.src} playsInline className="absolute inset-0 h-full w-full object-cover" style={style} onError={()=>fail(true)}/> : <audio ref={el=>{ref.current=el}} src={asset.src} onError={()=>fail(true)}/>
}

async function renderVideo(project: Project, assets: Asset[], hidden: Record<Track,boolean>, duration: number, height: number, muted: boolean, progress: (n:number)=>void) {
  if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) throw Error('Video export is not supported by this browser. Try desktop Chrome or Firefox.')
  const ratio=ratioNum(project.ratio)
  const canvas=document.createElement('canvas')
  canvas.width=Math.round(height*(ratio<1?ratio:1)/2)*2
  canvas.height=Math.round(height*(ratio>1?1/ratio:1)/2)*2
  const ctx=canvas.getContext('2d')
  if(!ctx) throw Error('Could not start the video renderer.')
  const stream=canvas.captureStream(30)
  const audio=new AudioContext()
  const destination=audio.createMediaStreamDestination()
  const nodes=new Map<string,{media: HTMLMediaElement; gain: GainNode}>()
  const images=new Map<string,HTMLImageElement>()
  let recorder: MediaRecorder|undefined
  let raf=0
  try {
    if (!muted) { await audio.resume(); destination.stream.getAudioTracks().forEach(t=>stream.addTrack(t)) }
    await Promise.all(project.clips.map(async c=>{
      const asset=assets.find(a=>a.id===c.asset)
      if (!asset || hidden[c.track]) return
      if (asset.kind==='image') {
        const image=new Image(); image.src=asset.src; await image.decode(); images.set(c.id,image); return
      }
      const media=document.createElement(asset.kind)
      media.preload='auto'; media.muted=muted
      const gain=audio.createGain()
      if(!muted) audio.createMediaElementSource(media).connect(gain).connect(destination)
      gain.gain.value=c.volume/100
      nodes.set(c.id,{media,gain})
      await new Promise<void>((resolve,reject)=>{
        const timer=window.setTimeout(()=>reject(Error(`Could not load ${asset.name}.`)),8000)
        media.onloadeddata=()=>{window.clearTimeout(timer); media.currentTime=c.offset; resolve()}
        media.onerror=()=>{window.clearTimeout(timer); reject(Error(`Could not load ${asset.name}.`))}
        media.src=asset.src
      })
    }))
    const mimeType=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(s=>MediaRecorder.isTypeSupported(s))
    if (!mimeType) throw Error('This browser cannot encode a video file.')
    const encoding=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:height>=1920?6500000:3500000})
    recorder=encoding
    const chunks: BlobPart[]=[]
    const done=new Promise<Blob>((resolve,reject)=>{
      encoding.ondataavailable=e=>{if(e.data.size) chunks.push(e.data)}
      encoding.onstop=()=>resolve(new Blob(chunks,{type:mimeType}))
      encoding.onerror=()=>reject(Error('The browser stopped recording.'))
    })
    const w=canvas.width,h=canvas.height
    const draw=(at: number)=>{
      const visual=hidden.visual?undefined:activeAt(project.clips,'visual',at)
      const title=hidden.text?undefined:activeAt(project.clips,'text',at)
      const sound=hidden.audio?undefined:activeAt(project.clips,'audio',at)
      for(const [id,{media}] of nodes) {
        if(id===visual?.id || id===sound?.id) {
          const c=id===visual?.id?visual:sound
          if (c && media.paused && !media.ended) { media.currentTime=c.offset+at-c.start; void media.play().catch(()=>{}) }
        } else if(!media.paused) media.pause()
      }
      ctx.fillStyle='#0d1011'; ctx.fillRect(0,0,w,h)
      if(visual) {
        const image=images.get(visual.id)
        const video=nodes.get(visual.id)?.media as HTMLVideoElement|undefined
        const source=image??video
        const sw=image?.naturalWidth??video?.videoWidth??0, sh=image?.naturalHeight??video?.videoHeight??0
        if(source && sw && sh) {
          const scale=Math.max(w/sw,h/sh)*visual.scale/100
          ctx.save(); ctx.translate(w*(.5+visual.x/100),h*(.5+visual.y/100)); ctx.rotate(visual.rotation*Math.PI/180); ctx.globalAlpha=alpha(visual,at); ctx.filter=grades[visual.grade]
          ctx.drawImage(source,-sw*scale/2,-sh*scale/2,sw*scale,sh*scale); ctx.restore()
        }
      }
      if(title) {
        ctx.save(); ctx.globalAlpha=alpha(title,at); ctx.translate(w*(.5+title.x/100),h*(.5+title.y/100)); ctx.rotate(title.rotation*Math.PI/180)
        ctx.font=`700 ${Math.round(w*.071*title.scale/100)}px "Space Grotesk", sans-serif`
        ctx.letterSpacing=`${w*.006}px`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle='#f6f5ef'; ctx.shadowColor='#000b'; ctx.shadowBlur=w*.018
        ctx.fillText(title.name,0,0,w*.92); ctx.restore()
      }
    }
    await document.fonts.ready
    draw(0)
    encoding.start()
    const begun=performance.now()
    const frame=(now:number)=>{
      if(encoding.state!=='recording') return
      const at=(now-begun)/1000
      if(at>=duration) { progress(100); encoding.stop(); return }
      progress(Math.floor(at/duration*100)); draw(at); raf=requestAnimationFrame(frame)
    }
    raf=requestAnimationFrame(frame)
    return {blob:await done, extension:mimeType.includes('mp4')?'mp4':'webm'}
  } finally {
    cancelAnimationFrame(raf)
    if(recorder?.state==='recording') recorder.stop()
    for(const {media} of nodes.values()) {media.pause(); media.removeAttribute('src'); media.load()}
    stream.getTracks().forEach(t=>t.stop()); destination.stream.getTracks().forEach(t=>t.stop()); void audio.close()
  }
}

export default function App() {
  const [project,setProject]=useState<Project>(initial)
  const [assets,setAssets]=useState(sample)
  const [selected,select]=useState('black')
  const [past,setPast]=useState<Project[]>([])
  const [future,setFuture]=useState<Project[]>([])
  const [tool,setTool]=useState('Media')
  const [tab,setTab]=useState('All')
  const [inspect,setInspect]=useState('Video')
  const [at,setAt]=useState(3.12)
  const [playing,play]=useState(false)
  const [muted,mute]=useState(false)
  const [zoom,setZoom]=useState(1)
  const [hidden,setHidden]=useState<Record<Track,boolean>>({visual:false,text:false,audio:false})
  const [note,setNote]=useState('')
  const [exporting,setExporting]=useState(false)
  const [progress,setProgress]=useState<number|null>(null)
  const [exportError,setExportError]=useState('')
  const [resolution,setResolution]=useState(1280)
  const [dragOver,setDragOver]=useState(false)
  const [aiBusy,setAiBusy]=useState(false)
  const upload=useRef<HTMLInputElement>(null)
  const stage=useRef<HTMLDivElement>(null)
  const dialog=useRef<HTMLDialogElement>(null)
  const dragId=useRef('')
  const current=project.clips.find(c=>c.id===selected)
  const total=Math.max(0,...project.clips.map(finish))
  const viewSpan=Math.max(30,Math.ceil(total/5)*5)
  const cursor=Math.min(at,total)
  const frameAt=Math.min(cursor,Math.max(0,total-.001))
  const visual=hidden.visual?undefined:activeAt(project.clips,'visual',frameAt)
  const title=hidden.text?undefined:activeAt(project.clips,'text',frameAt)
  const sound=hidden.audio?undefined:activeAt(project.clips,'audio',frameAt)
  const findAsset=(clip?:Clip)=>assets.find(a=>a.id===clip?.asset)
  const activeAsset=findAsset(visual)
  const audioAsset=findAsset(sound)

  function update(next:Project) {
    setPast(items=>[...items.slice(-59),project]); setFuture([]); setProject(next)
  }
  function change(changes:Partial<Clip>, clip=current) { if(clip) update({...project,clips:project.clips.map(c=>c.id===clip.id?{...c,...changes}:c)}) }
  function undo() { const prev=past.at(-1); if(prev){setFuture(list=>[project,...list]);setPast(past.slice(0,-1));setProject(prev)} }
  function redo() { const next=future[0]; if(next){setPast(list=>[...list,project]);setFuture(future.slice(1));setProject(next)} }
  function seek(value:number) {setAt(Math.max(0,Math.min(total,value)))}
  function togglePlay() { if(!total)return; if(!playing && cursor>=total)setAt(0); play(!playing) }
  function focusClip(clip:Clip) { select(clip.id);setInspect(clip.track==='visual'?'Video':clip.track==='audio'?'Audio':'Text') }
  function addClip(track:Track, asset?:Asset, label?:string) {
    const start=track==='text'?cursor:Math.max(0,...project.clips.filter(c=>c.track===track).map(finish))
    const clip=makeClip(uid(),track,label??asset?.name??'YOUR TITLE',start,asset?.length??4,asset?.id)
    update({...project,clips:[...project.clips,clip]});setAt(start);focusClip(clip);setNote(`${clip.name} added to the timeline.`)
  }
  function removeClip() {
    if(!current)return
    update({...project,clips:project.clips.filter(c=>c.id!==current.id)});select('');setNote(`${current.name} removed.`)
  }
  function splitClip() {
    const clip=current
    if(!clip || cursor<=clip.start+.05 || cursor>=finish(clip)-.05){setNote('Place the playhead inside the selected clip to split it.');return}
    const left=cursor-clip.start
    const right={...clip,id:uid(),start:cursor,duration:clip.duration-left,offset:clip.offset+left}
    update({...project,clips:project.clips.flatMap(c=>c.id===clip.id?[{...clip,duration:left},right]:[c])});focusClip(right);setNote('Clip split at the playhead.')
  }
  function duplicate() {
    if(!current)return
    const start=Math.max(...project.clips.filter(c=>c.track===current.track).map(finish))
    const clip={...current,id:uid(),start}
    update({...project,clips:[...project.clips,clip]});focusClip(clip);setAt(start);setNote('Clip duplicated.')
  }
  async function importFiles(files:FileList|File[]) {
    const candidates=Array.from(files).filter(f=>/^(image|video|audio)\//.test(f.type))
    const added=await Promise.all(candidates.map(async (f):Promise<Asset>=>{
      const kind=f.type.split('/')[0] as Asset['kind'], src=URL.createObjectURL(f)
      let length=5
      if(kind!=='image') length=await new Promise<number>(resolve=>{
        const el=document.createElement(kind)
        const timer=window.setTimeout(()=>resolve(5),4000)
        el.preload='metadata'
        el.onloadedmetadata=()=>{window.clearTimeout(timer);resolve(Number.isFinite(el.duration)&&el.duration>0?el.duration:5)}
        el.onerror=()=>{window.clearTimeout(timer);resolve(5)}
        el.src=src
      })
      return {id:uid(),name:f.name.replace(/\.[^.]+$/,''),kind,src,length}
    }))
    if(!added.length){setNote('Choose an image, video, or audio file.');return}
    setAssets(list=>[...list,...added]);setTool('Media');setTab('All');setNote(`${added.length} ${added.length===1?'file':'files'} imported. Select a thumbnail to add it to the timeline.`)
  }
  async function suggestTitle() {
    setAiBusy(true)
    type Model = { availability:()=>Promise<string>; create:()=>Promise<{prompt:(s:string)=>Promise<string>;destroy?:()=>void}> }
    const model=(globalThis as typeof globalThis & {LanguageModel?:Model}).LanguageModel
    let result=''
    if(model) try {
      if(await model.availability()==='available') {
        const session=await model.create()
        try {result=(await session.prompt(`Suggest one cinematic title of up to five words for a film project named ${JSON.stringify(project.name)} with clips named ${JSON.stringify(project.clips.filter(c=>c.track==='visual').map(c=>c.name).slice(0,12))}. Only output the title, no punctuation.`)).trim().split('\n')[0].slice(0,70)} finally {session.destroy?.()}
      }
    } catch { /* use local preview presets below */ }
    const generated=Boolean(result)
    const fallback=project.name==='The Quiet North'?'WHERE THE TIDE TURNS':`${project.name}: IN MOTION`
    addClip('text',undefined,(result||fallback).toUpperCase())
    setNote(generated?'On-device AI title added.':'Local title suggestion added. On-device AI is unavailable in this browser.')
    setAiBusy(false)
  }
  async function exportProject() {
    setExportError('');setProgress(0);play(false)
    try {
      const {blob,extension}=await renderVideo(project,assets,hidden,total,resolution,muted,n=>setProgress(n))
      const url=URL.createObjectURL(blob), a=document.createElement('a')
      a.href=url;a.download=`${project.name.trim().replace(/[^\p{L}\p{N}]+/gu,'-').toLowerCase()||'hits-different'}.${extension}`;a.click()
      window.setTimeout(()=>URL.revokeObjectURL(url),30000)
      setNote('Your video was exported.');setExporting(false)
    } catch(err) {setExportError(err instanceof Error?err.message:'Export failed.')}
    finally {setProgress(null)}
  }

  useEffect(()=>{
    if(!playing)return
    let raf=0,last=performance.now()
    const tick=(now:number)=>{const delta=(now-last)/1000;last=now;setAt(t=>Math.min(total,t+delta));raf=requestAnimationFrame(tick)}
    raf=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(raf)
  },[playing,total])
  useEffect(()=>{if(playing&&cursor>=total)play(false)},[cursor,playing,total])
  useEffect(()=>{if(!note)return;const id=window.setTimeout(()=>setNote(''),4000);return ()=>window.clearTimeout(id)},[note])
  useEffect(()=>{
    if(exporting&&!dialog.current?.open)dialog.current?.showModal()
    if(!exporting&&dialog.current?.open)dialog.current.close()
  },[exporting])
  useEffect(()=>{
    function keys(e:KeyboardEvent) {
      if(e.target instanceof HTMLElement && e.target.closest('input,textarea,select,button,[contenteditable]') || exporting)return
      if(e.code==='Space'){e.preventDefault();togglePlay()}
      else if(e.key==='ArrowLeft'){e.preventDefault();seek(cursor-.25)}
      else if(e.key==='ArrowRight'){e.preventDefault();seek(cursor+.25)}
      else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();removeClip()}
      else if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();if(e.shiftKey)redo();else undo()}
      else if(e.key.toLowerCase()==='s')splitClip()
    }
    window.addEventListener('keydown',keys)
    return ()=>window.removeEventListener('keydown',keys)
  })

  const visibleAssets=assets.filter(a=>tool==='Audio'?a.kind==='audio':tab==='All'||tab==='Visuals'&&a.kind!=='audio'||tab==='Audio'&&a.kind==='audio')
  const visualTarget=current?.track==='visual'?current:visual??project.clips.find(c=>c.track==='visual')
  const transform=visual?{opacity:alpha(visual,frameAt),filter:grades[visual.grade],transform:`translate(${visual.x}%,${visual.y}%) rotate(${visual.rotation}deg) scale(${visual.scale/100})`}:undefined
  const previewRatio=ratioNum(project.ratio)

  return <div className="mx-auto flex min-h-screen max-w-[2000px] flex-col">
    <header className="flex min-h-[69px] flex-wrap items-center gap-x-5 gap-y-2 border-b border-line bg-[#151719] px-4 py-2 sm:px-6">
      <div className="flex items-center gap-2.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-acid text-[#161c09]"><Icon name="bolt" size={22}/></span>
        <div className="whitespace-nowrap font-display text-[20px] leading-none font-bold tracking-[-.075em]">HITS <span className="text-acid">DIFFERENT</span></div>
      </div>
      <div className="hidden h-7 w-px bg-line sm:block"/>
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <input aria-label="Project name" key={project.name} defaultValue={project.name} onBlur={e=>{const name=e.target.value.trim()||project.name;if(name!==project.name)update({...project,name});else e.target.value=name}} onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur()}} className="min-h-11 w-full max-w-44 min-w-24 rounded px-2 text-sm font-semibold hover:bg-white/5 sm:max-w-40" />
        <span className="hidden items-center gap-1.5 whitespace-nowrap text-sm text-muted lg:inline-flex"><span className="size-1.5 rounded-full bg-acid"/> Local session</span>
      </div>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <IconButton name="undo" label="Undo" disabled={!past.length} onClick={undo}/>
        <IconButton name="redo" label="Redo" disabled={!future.length} onClick={redo}/>
        <span className="mx-1 hidden h-6 w-px bg-line sm:block"/>
        <button onClick={()=>{setExportError('');setExporting(true)}} className={`${btn} bg-acid px-3 text-[#151a09] hover:bg-[#ecff9b] sm:px-4`}><Icon name="export" size={17}/> Export</button>
      </div>
    </header>

    <main className="flex flex-1 flex-col">
      <div className="grid min-w-0 lg:grid-cols-[70px_240px_minmax(0,1fr)_270px] xl:grid-cols-[76px_264px_minmax(0,1fr)_286px]">
        <nav aria-label="Editor tools" className="flex flex-wrap justify-center gap-1 border-b border-line bg-[#151719] p-2 lg:flex-col lg:justify-start lg:gap-1.5 lg:border-r lg:border-b-0 lg:px-1.5 lg:py-3">
          {tools.map(t=><button key={t.id} aria-pressed={tool===t.id} onClick={()=>{setTool(t.id);setTab('All')}} className={`flex min-h-[58px] min-w-14 flex-col items-center justify-center gap-1 rounded-lg px-1 text-sm font-medium tracking-[-.055em] transition-colors ${tool===t.id?'bg-acid/10 text-acid':'text-muted hover:bg-white/7 hover:text-white'}`}><Icon name={t.icon} size={20}/><span>{t.id}</span></button>)}
        </nav>

        <aside className="min-w-0 border-b border-line bg-panel lg:border-r lg:border-b-0" aria-label={`${tool} panel`}>
          <div className="flex h-14 items-center justify-between border-b border-line px-4">
            <h2 className="font-display text-[17px] font-bold tracking-tight">{tool==='Media'?'Project Media':tool}</h2>
            {(tool==='Media'||tool==='Audio')&&<IconButton name="plus" label="Import files" onClick={()=>upload.current?.click()}/>}
            {tool==='AI Tools'&&<span className="rounded bg-acid/10 px-2 py-1 text-xs font-bold text-acid">BETA</span>}
          </div>
          {(tool==='Media'||tool==='Audio')&&<div className="p-4">
            <button onClick={()=>upload.current?.click()} onDragOver={e=>{e.preventDefault();setDragOver(true)}} onDragLeave={()=>setDragOver(false)} onDrop={e=>{e.preventDefault();setDragOver(false);void importFiles(e.dataTransfer.files)}} className={`group flex min-h-24 w-full flex-col items-center justify-center gap-1 rounded-lg border border-dashed p-2 text-sm ${dragOver?'border-acid bg-acid/10':'border-[#4a4e53] bg-studio/55 hover:border-acid'}`}>
              <span className="mb-0.5 text-acid"><Icon name="upload" size={18}/></span><span className="font-semibold">Import media</span><span className="text-muted">or drag &amp; drop files</span>
            </button>
            {tool==='Media'&&<div className="mt-3 flex gap-1" aria-label="Filter media">
              {['All','Visuals','Audio'].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)} className={`min-h-11 rounded-md px-2.5 text-sm font-medium ${tab===t?'bg-white/10 text-white':'text-muted hover:bg-white/7'}`}>{t}</button>)}
            </div>}
            <div className="mt-3 grid max-h-60 grid-cols-2 gap-x-2.5 gap-y-3 overflow-auto lg:max-h-[260px]">
              {visibleAssets.map(a=><button key={a.id} onClick={()=>addClip(a.kind==='audio'?'audio':'visual',a)} title={`Add ${a.name} to timeline`} className="group min-w-0 rounded-md text-left">
                <span className={`relative block aspect-[1.57] overflow-hidden rounded-md border ${current?.asset===a.id?'border-acid/70':'border-line group-hover:border-acid/70'} ${a.kind==='audio'?'bg-[#172a25]':'bg-[#253033]'}`}>
                  {a.kind==='audio'?<Wave className="absolute inset-0 my-auto h-8 w-full px-2 text-[#83dbac]"/>:<Picture asset={a} className="absolute inset-0 h-full w-full object-cover"/>}
                  <span className="absolute bottom-1 left-1 rounded bg-black/80 px-1.5 py-0.5 font-mono text-xs text-white">{a.kind==='image'?'STILL':`${Math.round(a.length)}s`}</span>
                  <span className="absolute top-1 right-1 rounded bg-black/75 p-0.5 text-white"><Icon name={a.kind==='audio'?'music':'film'} size={13}/></span>
                </span>
                <span className="mt-1.5 block truncate text-sm font-medium text-[#e4e6e8]">{a.name}</span>
              </button>)}
              {!visibleAssets.length&&<p className="col-span-2 py-3 text-sm text-muted">No media matches this filter.</p>}
            </div>
            <p className="mt-5 text-sm text-muted">{visibleAssets.length} {visibleAssets.length===1?'asset':'assets'}</p>
          </div>}
          {tool==='Text'&&<div className="space-y-3 p-4">
            <p className="text-sm text-muted">Add editable text at the playhead.</p>
            {['YOUR TITLE','A NEW CHAPTER','Made with HITS DIFFERENT'].map(t=><button key={t} className={`${btn} w-full justify-start border border-line px-3 text-left`} onClick={()=>addClip('text',undefined,t)}><Icon name="text"/>{t}</button>)}
          </div>}
          {tool==='Transitions'&&<div className="space-y-3 p-4"><p className="text-sm text-muted">Apply a fade at the start and end of the selected clip.</p><button disabled={!current||current.track==='audio'} className={`${btn} w-full border border-line`} aria-pressed={!!current?.fade} onClick={()=>change({fade:!current?.fade})}><Icon name="transition"/>{current?.fade?'Remove fade':'Apply fade'}</button></div>}
          {tool==='Effects'&&<div className="space-y-2 p-4"><p className="mb-3 text-sm text-muted">Color presets for your visual clip.</p>{Object.keys(grades).map(g=><button key={g} disabled={!visualTarget} aria-pressed={visualTarget?.grade===g} className={`${btn} w-full justify-start border border-line px-3 ${visualTarget?.grade===g?'text-acid':''}`} onClick={()=>change({grade:g},visualTarget)}><Icon name="effects"/>{g}</button>)}</div>}
          {tool==='AI Tools'&&<div className="space-y-2 p-4">
            <p className="mb-3 text-sm text-muted">On-device title ideas when supported, with local shortcuts for quick edits.</p>
            {[
              {name:aiBusy?'Thinking…':'Suggest a title',desc:'On-device AI or local suggestion',icon:'spark',action:()=>void suggestTitle(),disabled:aiBusy},
              {name:'Cinematic grade',desc:'Apply a cool, high-contrast preset',icon:'effects',action:()=>{change({grade:'Cold Film'},visualTarget);setNote('Cold Film grade applied.')},disabled:!visualTarget},
              {name:'Reframe for social',desc:'Switch the project to vertical 9:16',icon:'crop',action:()=>{update({...project,ratio:'9:16'});setNote('Vertical canvas applied.')},disabled:project.ratio==='9:16'},
            ].map(a=><button key={a.icon} disabled={a.disabled} onClick={a.action} className="flex min-h-14 w-full items-center gap-2 rounded-lg border border-line bg-studio/50 p-2 text-left text-sm hover:border-acid"><span className="text-acid"><Icon name={a.icon}/></span><span><strong className="block">{a.name}</strong><span className="text-muted">{a.desc}</span></span></button>)}
          </div>}
          <input ref={upload} type="file" multiple accept="image/*,video/*,audio/*" className="hidden" onChange={e=>{if(e.target.files) void importFiles(e.target.files);e.target.value=''}}/>
        </aside>

        <section className="order-first flex min-w-0 flex-col border-b border-line bg-[#101214] lg:order-none lg:min-h-[520px] lg:border-r lg:border-b-0" aria-label="Video preview">
          <div className="flex h-14 items-center justify-between border-b border-line bg-panel px-4">
            <h2 className="flex items-center gap-2 font-display text-[17px] font-bold"><span className="size-1.5 rounded-full bg-acid"/> Preview</h2>
            <label className="flex items-center gap-1.5 text-muted"><Icon name="aspect" size={17}/><span className="sr-only">Canvas aspect ratio</span><select aria-label="Canvas aspect ratio" value={project.ratio} onChange={e=>update({...project,ratio:e.target.value})} className="min-h-11 rounded bg-panel px-1 text-sm text-[#e1e3e5]"><option>16:9</option><option>9:16</option><option>1:1</option><option>4:3</option></select></label>
          </div>
          <div className="flex flex-1 items-center justify-center p-3 sm:p-6">
            <div ref={stage} className="relative w-full overflow-hidden rounded-sm border border-white/10 bg-[#0d1011] shadow-[0_12px_36px_#0007] [container-type:inline-size]" style={{aspectRatio:previewRatio,maxWidth:`min(100%, ${400*previewRatio}px)`}}>
              {visual&&activeAsset?.kind==='image'&&<div className="absolute inset-0" style={transform}><Picture asset={activeAsset} className="absolute inset-0 h-full w-full object-cover"/></div>}
              {visual&&activeAsset?.kind==='video'&&<SyncedMedia key={visual.id} asset={activeAsset} at={visual.offset+frameAt-visual.start} playing={playing} volume={muted?0:visual.volume/100} style={transform}/>}
              {!visual&&!title&&<span className="absolute inset-0 grid place-items-center text-sm text-muted">No visual at the playhead</span>}
              {title&&<div className="pointer-events-none absolute inset-0 flex items-center justify-center px-[4%] text-center font-display text-[7.1cqw] leading-none font-bold tracking-[.085em] text-[#f6f5ef] [text-shadow:0_2px_14px_#000a]" style={{opacity:alpha(title,frameAt),transform:`translate(${title.x}%,${title.y}%) rotate(${title.rotation}deg) scale(${title.scale/100})`}}>{title.name}</div>}
            </div>
            {sound&&audioAsset&&<SyncedMedia key={sound.id} asset={audioAsset} at={sound.offset+frameAt-sound.start} playing={playing} volume={muted?0:sound.volume/100}/>}
          </div>
          <div className="flex min-h-[61px] flex-wrap items-center justify-between gap-x-1 border-t border-line bg-panel px-2 sm:px-3">
            <div className="whitespace-nowrap font-mono text-sm"><strong className="font-medium text-acid">{stamp(cursor)}</strong><span className="text-muted"> / {stamp(total)}</span></div>
            <div className="flex items-center">
              <IconButton name="prev" label="Go to start" onClick={()=>seek(0)}/>
              <button onClick={togglePlay} aria-label={playing?'Pause':'Play'} title={playing?'Pause (Space)':'Play (Space)'} className={`${btn} rounded-full bg-acid text-[#151a09] hover:bg-[#ecff9b]`}><Icon name={playing?'pause':'play'} size={19}/></button>
              <IconButton name="next" label="Go to end" onClick={()=>{play(false);seek(total)}}/>
            </div>
            <div className="flex items-center">
              <IconButton name={muted?'mute':'volume'} label={muted?'Unmute playback':'Mute playback'} pressed={muted} onClick={()=>mute(!muted)}/>
              <IconButton name="expand" label="Fullscreen preview" onClick={()=>{if(document.fullscreenElement){void document.exitFullscreen().catch(()=>setNote('Fullscreen is unavailable.'))}else if(stage.current?.requestFullscreen){void stage.current.requestFullscreen().catch(()=>setNote('Fullscreen is unavailable.'))}else setNote('Fullscreen is unavailable.')}}/>
            </div>
          </div>
        </section>

        <aside className="min-w-0 bg-panel" aria-label="Inspector">
          <div className="flex h-14 items-center gap-2 border-b border-line px-4"><Icon name="sliders" size={18}/><h2 className="font-display text-[17px] font-bold">Inspector</h2></div>
          {current?<><div className="flex border-b border-line px-3">
            {(current.track==='visual'?['Video','Audio','Adjust']:current.track==='audio'?['Audio','Timing']:['Text','Timing']).map(t=><button key={t} aria-pressed={inspect===t} onClick={()=>setInspect(t)} className={`min-h-11 flex-1 border-b-2 px-1 text-sm font-semibold ${inspect===t?'border-acid text-acid':'border-transparent text-muted hover:text-white'}`}>{t}</button>)}
          </div>
          <div className="px-4 pt-3.5 pb-4">
            <div className="mb-4 flex items-center gap-2.5 rounded-md border border-line bg-studio/60 p-2">
              <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded bg-white/8 text-acid">{current.track==='visual'&&findAsset(current)?<Picture asset={findAsset(current)!} className="h-full w-full object-cover"/>:<Icon name={current.track==='audio'?'music':'text'} size={17}/>}</span>
              <div className="min-w-0"><p className="truncate text-sm font-semibold">{current.name}</p><p className="text-sm text-muted">{current.duration.toFixed(2)}s · {current.track==='visual'?'Visual':current.track==='audio'?'Audio':'Text'} clip</p></div>
            </div>
            {(inspect==='Video'||inspect==='Text')&&<>
              {inspect==='Text'&&<label className="mb-3 block text-sm text-muted">Title text<input className={`${field} mt-1 w-full`} key={current.id+current.name} defaultValue={current.name} onBlur={e=>{if(e.target.value.trim()&&e.target.value!==current.name)change({name:e.target.value.trim()});else e.target.value=current.name}} onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur()}}/></label>}
              <div className="mb-1 flex items-center justify-between"><h3 className="flex items-center gap-2 text-sm font-bold"><Icon name="move" size={15}/> Transform</h3><button className={`${btn} px-2 text-muted`} onClick={()=>change({scale:100,x:0,y:0,rotation:0})}>Reset</button></div>
              <Range label="Scale" suffix="%" value={current.scale} min={25} max={200} onChange={v=>change({scale:v})}/>
              <div className="my-2 grid grid-cols-2 gap-2">
                <NumberField label="Position X" value={current.x} min={-100} max={100} onChange={x=>change({x})}/>
                <NumberField label="Position Y" value={current.y} min={-100} max={100} onChange={y=>change({y})}/>
              </div>
              <NumberField label="Rotation" value={current.rotation} min={-360} max={360} onChange={rotation=>change({rotation})}/>
              <div className="mt-4 border-t border-line pt-3"><h3 className="mb-1 text-sm font-bold">Compositing</h3><Range label="Opacity" suffix="%" value={current.opacity} onChange={opacity=>change({opacity})}/></div>
            </>}
            {inspect==='Audio'&&(findAsset(current)?.kind==='image'?<p className="text-sm text-muted">This still image has no audio.</p>:<Range label="Volume" suffix="%" value={current.volume} onChange={volume=>change({volume})}/>)}
            {inspect==='Adjust'&&<label className="mb-4 block text-sm text-muted">Color preset<select className={`${field} mt-1 w-full`} value={current.grade} onChange={e=>change({grade:e.target.value})}>{Object.keys(grades).map(g=><option key={g}>{g}</option>)}</select></label>}
            <div className={`${inspect==='Timing'||inspect==='Adjust'?'':'mt-4'} grid grid-cols-2 gap-2`}>
              {(inspect==='Timing'||inspect==='Adjust')&&<>
                <NumberField label="Start (s)" value={current.start} min={0} max={viewSpan} step={.1} onChange={start=>change({start})}/>
                <NumberField label="Length (s)" value={current.duration} min={.1} max={findAsset(current)?.kind==='image'||!findAsset(current)?Math.max(120,current.duration):Math.max(.1,findAsset(current)!.length-current.offset)} step={.1} onChange={duration=>change({duration})}/>
              </>}
            </div>
          </div></>:<p className="p-4 text-sm text-muted">Select a timeline clip to edit its properties.</p>}
        </aside>
      </div>

      <section className="min-w-0 flex-1 border-t border-line bg-[#151719]" aria-label="Timeline">
        <div className="flex min-h-[57px] flex-wrap items-center justify-between gap-x-2 border-b border-line bg-panel px-3 sm:px-5">
          <div className="flex flex-wrap items-center gap-0.5 sm:gap-1">
            <h2 className="mr-3 flex items-center gap-2 font-display text-[17px] font-bold"><Icon name="film" size={17}/> Timeline</h2>
            <span className="mr-1 hidden h-5 w-px bg-line sm:block"/>
            <IconButton name="split" label="Split clip (S)" onClick={splitClip} disabled={!current}/>
            <IconButton name="copy" label="Duplicate clip" onClick={duplicate} disabled={!current}/>
            <IconButton name="trash" label="Delete clip" onClick={removeClip} disabled={!current}/>
          </div>
          <div className="flex items-center gap-1">
            <span className="hidden text-sm text-muted sm:inline">Zoom</span>
            <IconButton name="minus" label="Zoom out" disabled={zoom<=1} onClick={()=>setZoom(z=>Math.max(1,z-.25))}/>
            <input type="range" aria-label="Timeline zoom" className="h-11 w-20 accent-acid sm:w-24" min="1" max="3" step=".25" value={zoom} onChange={e=>setZoom(Number(e.target.value))}/>
            <IconButton name="plus" label="Zoom in" disabled={zoom>=3} onClick={()=>setZoom(z=>Math.min(3,z+.25))}/>
          </div>
        </div>
        <div className="flex min-w-0">
          <div className="w-[100px] shrink-0 border-r border-line bg-panel sm:w-[137px]">
            <div className="flex h-[35px] items-center border-b border-line pl-3 font-mono text-xs text-muted sm:pl-5">TRACKS</div>
            {tracks.map(t=><div key={t.id} className="flex h-[56px] items-center justify-between border-b border-line pl-2 sm:pl-4"><span className="flex items-center gap-1.5 text-sm font-medium"><span className="hidden text-muted sm:inline"><Icon name={t.icon} size={15}/></span>{t.title}</span><IconButton name={hidden[t.id]?'hidden':'eye'} label={`${hidden[t.id]?'Show':'Hide'} ${t.title.toLowerCase()} track`} pressed={hidden[t.id]} onClick={()=>setHidden({...hidden,[t.id]:!hidden[t.id]})}/></div>)}
          </div>
          <div className="min-w-0 flex-1 overflow-x-auto">
            <div className="relative min-w-[530px]" style={{width:`${zoom*100}%`}}>
              <div className="relative h-[35px] border-b border-line">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex justify-between">{Array.from({length:7},(_,i)=><div key={i} className={`relative h-full ${i===6?'mr-2':''}`}><span className={`absolute top-1.5 whitespace-nowrap font-mono text-xs text-muted ${i===6?'-translate-x-full':'left-2'}`}>{Math.round(i*viewSpan/6)}s</span><span className="absolute bottom-0 h-2 w-px bg-line"/></div>)}</div>
                <input aria-label="Timeline playhead in seconds" type="range" min="0" max={viewSpan} step=".01" value={cursor} onChange={e=>seek(Number(e.target.value))} className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none rounded focus-visible:outline-acid [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent"/>
              </div>
              {tracks.map(t=><div key={t.id} className="relative h-[56px] border-b border-line bg-[#121416] [background-image:linear-gradient(to_right,#292b30_1px,transparent_1px)] [background-size:16.6667%_100%]" onDragOver={e=>{if(dragId.current)e.preventDefault()}} onDrop={e=>{e.preventDefault();const clip=project.clips.find(c=>c.id===dragId.current);dragId.current='';if(clip?.track!==t.id)return;const box=e.currentTarget.getBoundingClientRect();const start=Math.max(0,Math.min(viewSpan,(e.clientX-box.left)/box.width*viewSpan));change({start:Math.round(start*10)/10},clip);setAt(start)}}>
                {project.clips.filter(c=>c.track===t.id).map(c=>{
                  const asset=findAsset(c), isSelected=c.id===selected
                  const color=t.id==='visual'?'bg-[#243941] text-[#f3faf9] border-[#425962]':t.id==='text'?'bg-[#34284a] text-[#efdcff] border-[#6d518a]':'bg-[#1b352c] text-[#c1f2d5] border-[#376752]'
                  return <button key={c.id} draggable onDragStart={e=>{dragId.current=c.id;e.dataTransfer.setData('text/plain',c.id);e.dataTransfer.effectAllowed='move'}} onDragEnd={()=>{dragId.current=''}} onClick={()=>{focusClip(c);if(cursor<c.start||cursor>=finish(c))seek(c.start)}} aria-pressed={isSelected} title={`${c.name} · ${c.duration.toFixed(2)}s`} style={{left:`${c.start/viewSpan*100}%`,width:`${c.duration/viewSpan*100}%`}} className={`absolute top-[5px] h-[45px] min-w-[44px] overflow-hidden rounded border text-left ${color} ${isSelected?'z-10 ring-2 ring-inset ring-acid':''} ${hidden[t.id]?'grayscale':''}`}>
                    {t.id==='visual'&&asset&&<span className="absolute inset-0 flex">{Array.from({length:Math.max(1,Math.min(8,Math.ceil(c.duration/2)))},(_,i)=><Picture key={i} asset={asset} className="h-full min-w-0 flex-1 object-cover"/>)}</span>}
                    {t.id==='visual'&&<span className="absolute inset-0 bg-linear-to-b from-black/85 via-black/30 to-black/15"/>}
                    {t.id==='audio'&&<Wave className="absolute inset-x-0 bottom-0 h-6 w-full text-[#75cba2]"/>}
                    <span className={`absolute inset-x-0 flex items-center gap-1.5 px-2 text-sm font-semibold ${t.id==='text'?'top-1/2 -translate-y-1/2':'top-0.5'}`}><Icon name={t.icon} size={13}/><span className="truncate">{c.name}</span></span>
                  </button>
                })}
              </div>)}
              <div className="pointer-events-none absolute inset-y-0 z-20 w-px bg-acid" style={{left:`${cursor/viewSpan*100}%`}}><span className="absolute top-0 -left-[5px] h-3.5 w-[11px] bg-acid [clip-path:polygon(0_0,100%_0,100%_55%,50%_100%,0_55%)]"/></div>
            </div>
          </div>
        </div>
        <footer className="flex min-h-[42px] flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line px-3 py-1 text-sm text-muted sm:px-5"><span><span className="mr-2 inline-block size-1.5 rounded-full bg-acid"/>{project.clips.length} clips · {project.ratio} canvas</span><span className="hidden sm:inline"><kbd className="mr-1 rounded border border-line px-1.5 py-0.5 font-sans text-[#e0e1e3]">Space</kbd> Play / Pause <span className="mx-2 text-muted">·</span><kbd className="mr-1 rounded border border-line px-1.5 py-0.5 font-sans text-[#e0e1e3]">S</kbd> Split</span></footer>
      </section>
    </main>
    <div role="status" className={note?'fixed right-4 bottom-4 left-4 z-30 rounded-lg border border-line bg-[#24272b] p-3 text-sm shadow-lg sm:left-auto sm:max-w-sm':'sr-only'}>{note}</div>
    <dialog ref={dialog} onCancel={e=>{e.preventDefault();if(progress===null)setExporting(false)}} onClose={()=>setExporting(false)} aria-labelledby="export-title" className="fixed inset-0 m-auto w-[min(92vw,420px)] rounded-xl border border-line bg-panel p-5 text-white shadow-2xl backdrop:bg-black/70">
      <div className="flex items-center justify-between"><h2 id="export-title" className="font-display text-xl font-bold">Export video</h2><IconButton name="close" label="Close export" disabled={progress!==null} onClick={()=>setExporting(false)}/></div>
      <p className="mb-4 text-sm text-muted">Render a video locally. Keep this tab visible until the download starts.</p>
      <label className="block text-sm font-semibold">Resolution<select value={resolution} disabled={progress!==null} onChange={e=>setResolution(Number(e.target.value))} className={`${field} mt-1 w-full`}><option value={854}>Standard (854 px long edge)</option><option value={1280}>HD (1280 px long edge)</option><option value={1920}>Full HD (1920 px long edge)</option></select></label>
      <p className="mt-3 text-sm text-muted">{project.ratio} · 30 fps · {stamp(total)} · WebM where supported</p>
      {progress!==null&&<div className="mt-3 text-sm"><progress aria-label="Export progress" className="w-full accent-acid" value={progress} max={100}/><p>Rendering… {progress}%</p></div>}
      {exportError&&<p role="alert" className="mt-3 text-sm text-[#ffb5ac]">{exportError}</p>}
      <button disabled={progress!==null||total<=0} className={`${btn} mt-5 w-full bg-acid text-[#151a09] hover:bg-[#ecff9b]`} onClick={()=>void exportProject()}><Icon name="export"/> {progress!==null?'Exporting…':'Download video'}</button>
    </dialog>
  </div>
}

function NumberField({ label,value,min,max,step=1,onChange }: {label:string;value:number;min:number;max:number;step?:number;onChange:(n:number)=>void}) {
  return <label className="flex min-w-0 flex-col gap-0.5 text-sm text-muted">{label}<input key={value} className={`${field} w-full`} type="number" min={min} max={max} step={step} defaultValue={Number(value.toFixed(2))} onBlur={e=>{const n=Number(e.target.value);const next=e.target.value&&Number.isFinite(n)?Math.max(min,Math.min(max,n)):value;if(next!==value)onChange(next);else e.target.value=String(Number(value.toFixed(2)))}} onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur()}}/></label>
}
function Range({ label,value,min=0,max=100,suffix,onChange }: {label:string;value:number;min?:number;max?:number;suffix:string;onChange:(n:number)=>void}) {
  const [draft,setDraft]=useState(value)
  useEffect(()=>{setDraft(value)},[value,label])
  const commit=()=>{if(draft!==value)onChange(draft)}
  return <label className="flex min-h-11 items-center gap-2 text-sm text-muted"><span className="min-w-[52px]">{label}</span><input aria-label={label} type="range" className="h-11 min-w-0 flex-1 accent-acid" min={min} max={max} value={draft} onChange={e=>setDraft(Number(e.target.value))} onPointerUp={commit} onKeyUp={commit} onBlur={commit}/><span className="min-w-12 rounded border border-line bg-studio px-1.5 py-1 text-center text-sm text-white">{draft}{suffix}</span></label>
}

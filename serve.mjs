import {createServer} from 'node:http'
import {stat,readFile} from 'node:fs/promises'
import {createReadStream} from 'node:fs'
import {resolve,extname,sep} from 'node:path'
import {fileURLToPath} from 'node:url'
import {hasReactModule,loadReactModule} from './react-modules.mjs'
const root=fileURLToPath(new URL('./public',import.meta.url)).replace(/\/$/,'')
const canonical='/editions/winter2026'
const kinds={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.wasm':'application/wasm','.woff2':'font/woff2','.ttf':'font/ttf','.riv':'application/octet-stream','.ktx2':'image/ktx2','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.mp4':'video/mp4','.webm':'video/webm','.data':'text/x-script; charset=utf-8','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.mp3':'audio/mpeg','.ogg':'audio/ogg'}
const index=JSON.parse(await readFile(new URL('./search-index.json',import.meta.url),'utf8'))
function search(q,max){
 const words=q.toLowerCase().match(/[a-z0-9]+/g)?.slice(0,12)||[]
 if(!words.length)return []
 return index.filter(({title,handle,body})=>words.every(w=>`${title} ${handle} ${body}`.toLowerCase().includes(w)))
   .sort((a,b)=>Number(b.title.toLowerCase().includes(q.toLowerCase()))-Number(a.title.toLowerCase().includes(q.toLowerCase())))
   .slice(0,max).map(({handle,title})=>({id:handle,handle,title,href:'#'+handle,vendor:'winter2026',isCurrent:true}))
}
const sendJSON=(res,data)=>res.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}).end(JSON.stringify(data))
// Three.js fetches textures embedded in GLB models through object URLs.
const csp=["default-src 'self'","script-src 'self' 'unsafe-inline' 'unsafe-eval'","style-src 'self' 'unsafe-inline' https://cdn.shopify.com","img-src 'self' data: blob: https://cdn.shopify.com https://editions-winter-2026.myshopify.com https://*.shopifycdn.com","font-src 'self' data: https://cdn.shopify.com","media-src 'self' blob: https://cdn.shopify.com https://editions-winter-2026.myshopify.com","connect-src 'self' blob: https://cdn.shopify.com https://editions-winter-2026.myshopify.com https://unpkg.com https://cdn.jsdelivr.net https://www.gstatic.com","worker-src 'self' blob:","frame-src https://www.youtube-nocookie.com","object-src 'none'","base-uri 'self'","form-action 'self'"].join('; ')
const server=createServer(async (req,res)=>{
 let u,p
 try{u=new URL(req.url,'http://127.0.0.1');p=decodeURIComponent(u.pathname)}catch{res.writeHead(400).end();return}
 if(p==='/services/auth/session'&&req.method==='GET'){sendJSON(res,{isShopifyMerchant:false});return}
 if(req.method==='POST'&&(p==='/local-search' || p==='/local-predictive-search')){
  let body=''
  for await(const chunk of req){body+=chunk;if(body.length>4096){res.writeHead(413).end();return}}
  const q=(new URLSearchParams(body).get('q')||'').trim().slice(0,140)
  const items=search(q,p==='/local-search'?32:5)
  sendJSON(res,p==='/local-search'?{search:{winter2026:items}}:{predictiveSearch:{products:items,queries:[]}})
  return
 }
 if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405,{Allow:'GET, HEAD'}).end();return}
 if(p==='/'){res.writeHead(302,{Location:canonical+u.search}).end();return}
 if(p===canonical||p===canonical+'/') p='/index.html'
 if(p===canonical+'/key') p='/key.html'
 if(p.startsWith(canonical+'/video/')){
  const handle=p.slice((canonical+'/video/').length)
  if(/^[a-z0-9-]+$/.test(handle))p='/video-'+handle+'.html'
 }
 if(p===canonical+'.data') p='/winter2026.data'
 if(p==='/assets/edition-react/jsx-runtime')p+='.js'
 if(!/^\/(?:assets\/|media\/|runtime\/|index\.html$|key\.html$|video-[a-z0-9-]+\.html$|winter2026\.data$)/.test(p)){res.writeHead(404).end();return}
 const f=resolve(root,'.'+p)
 if(!f.startsWith(root+sep)||p.includes('\0')){res.writeHead(404).end();return}
 let info,compiledModule
 if(hasReactModule(p)){
  try{
   compiledModule=await loadReactModule(p)
   info={size:compiledModule.length}
  }catch(error){
   console.error(error)
   res.writeHead(500,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}).end(String(error))
   return
  }
 }else{
  try{info=await stat(f);if(!info.isFile())throw Error()}catch{res.writeHead(404).end();return}
 }
 const x=extname(f)
 const headers={'Content-Type':kinds[x]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}
 if(x==='.html')headers['Content-Security-Policy']=csp
 let from=0,to=info.size-1,status=200
 if(req.headers.range){
  const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range)
  if(m&&(m[1]||m[2])){
   if(m[1]){from=Number(m[1]);if(m[2])to=Math.min(to,Number(m[2]))}else from=Math.max(0,info.size-Number(m[2]))
   if(from<=to&&Number.isSafeInteger(from)&&Number.isSafeInteger(to)){status=206;headers['Content-Range']=`bytes ${from}-${to}/${info.size}`}
  }
  if(status!==206){res.writeHead(416,{'Content-Range':`bytes */${info.size}`}).end();return}
 }
 headers['Content-Length']=Math.max(0,to-from+1)
 res.writeHead(status,headers)
 if(req.method==='HEAD'||!info.size){res.end();return}
 if(compiledModule){res.end(compiledModule.subarray(from,to+1));return}
 const stream=createReadStream(f,{start:from,end:to})
 stream.on('error',()=>res.destroy())
 res.on('close',()=>stream.destroy())
 stream.pipe(res)
})
const start=Number(process.env.PORT||5173)
if(!Number.isInteger(start)||start<1||start>65535)throw Error('Invalid PORT')
let port=start
const listen=()=>server.listen(port,'127.0.0.1',()=>console.log(`Shopify Winter ’26: http://127.0.0.1:${port}${canonical}`))
server.on('error',e=>{if(e.code==='EADDRINUSE'&&port<Math.min(start+10,65535)){port++;listen()}else{console.error(e.message);process.exitCode=1}})
listen()

const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-Chq-AmjO.js","./editor-BJSQDGUr.css","./scan-Bjkdzcc0.js","./scan-DrPONqNR.css","./console-D-IXklIa.js","./console-keppEKOa.css","./island-C6cDEbes.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const im="modulepreload",sm=function(n,t){return new URL(n,t).href},eh={},Jr=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),d=l?.nonce||l?.getAttribute("nonce");s=r(e.map(c=>{if(c=sm(c,i),c in eh)return;eh[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const p=a[_];if(p.href===c&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":im,h||(g.as="script"),g.crossOrigin="",g.href=c,d&&g.setAttribute("nonce",d),document.head.appendChild(g),h)return new Promise((_,p)=>{g.addEventListener("load",_),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},du="homeassistant";function Be(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Za=(n,t,e)=>Math.min(e,Math.max(t,n)),om=(n,t,e)=>"#"+[n,t,e].map(i=>Math.round(Za(i,0,255)).toString(16).padStart(2,"0")).join(""),rm=n=>{const t=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!t)return null;const e=parseInt(t[1],16);return[e>>16&255,e>>8&255,e&255]},Sl=n=>!n||n.state==="unavailable"||n.state==="unknown";function Ap(n=[]){const t={};for(const[e,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(t[e]=s)}return t}const am=["auto","low","medium","high","turbo"],lm={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Cp(n=[]){const t={};for(const[e,i]of Object.entries(lm)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(t[e]=s)}return t}function cm(n){if(Sl(n))return null;const t=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(t.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:Za(s,.05,1)}:{on:!1}}if(n.entity_id?.startsWith("valve."))return{on:["open","opening"].includes(n.state)};if(n.entity_id?.startsWith("sensor.")){const i=Number(n.state);return Number.isFinite(i)?{on:i>=1200,value:i}:null}const e={on:n.state==="on"};return n.state==="on"&&Number.isFinite(t.brightness)&&(e.brightness=Za(t.brightness/255,.05,1)),t.color_mode==="color_temp"&&Number.isFinite(t.color_temp_kelvin)?(e.temp=Za(t.color_temp_kelvin,2200,6500),e.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(t.color_mode)&&Array.isArray(t.rgb_color)&&(e.color=om(...t.rgb_color)),e}function dm(n){if(Sl(n))return null;const t=n.attributes||{},e=Ap(t.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(t.hvac_action==="idle"||t.hvac_action==="off");const s=Object.entries(e).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(t.temperature)?i.target=t.temperature:Number.isFinite(t.target_temp_low)&&Number.isFinite(t.target_temp_high)&&(i.target=Math.round((t.target_temp_low+t.target_temp_high)/2)),Number.isFinite(t.current_temperature)&&(i.roomTemp=t.current_temperature);const o=Cp(t.fan_modes),r=Object.entries(o).find(([,c])=>c===t.fan_mode)?.[0];r&&(i.fan=r);const a=t.swing_modes||[];t.swing_mode&&a.length&&(i.swing=t.swing_mode==="off"?"off":"swing");const l=t.preset_modes||[];l.includes("sleep")&&(i.sleep=t.preset_mode==="sleep"),l.includes("eco")&&(i.eco=t.preset_mode==="eco");const d={modes:["cool","heat","dry","fan","auto"].filter(c=>e[c]),fans:am.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:d}}function um(n){if(Sl(n))return null;const t=Number(n.state);return Number.isFinite(t)?n.attributes?.unit_of_measurement==="°F"?(t-32)*5/9:t:null}const nh="script.light_soft_fade",hm=.6;function fm([n,t,e]){const i=Math.max(n,t,e)/255,s=Math.min(n,t,e)/255,o=i-s,[r,a,l]=[n/255,t/255,e/255];let d=0;return o>0&&(d=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(d*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function pm(n,t,e,i){const s=t?.attributes||{},o={};if(e)o.hs=fm(e);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(t?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(t?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:t?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function mm(n,t,e,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(u,f={},g=o)=>[g,u,{...r,...f}];if(o==="valve")return typeof t.on!="boolean"?[]:[a(t.on?"open_valve":"close_valve")];if(o==="binary_sensor"||o==="sensor")return[];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player"||o==="siren")return typeof t.on!="boolean"?[]:[a(t.on?"turn_on":"turn_off")];if(o==="cover")return t.on===!1?[a("close_cover")]:Number.isFinite(t.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(t.brightness*100)})]:t.on===!0||Number.isFinite(t.brightness)?[a("open_cover")]:[];if(o==="light"){if(t.on===!1)return[a("turn_off")];const u={};Number.isFinite(t.brightness)&&(u.brightness_pct=Math.round(t.brightness*100)),Number.isFinite(t.temp)&&(u.color_temp_kelvin=Math.round(t.temp));const f=rm(t.color);if(f&&(u.rgb_color=f),!Object.keys(u).length&&t.on!==!0)return[];const g=Object.keys(u).length&&s?.[nh]?pm(t,i,f,e):null;return g?[["script","turn_on",{entity_id:nh,variables:{lights:n,to:g,seconds:hm}}]]:[a("turn_on",u)]}if(o!=="climate")return[];const l=i?.attributes||{},d=Ap(l.hvac_modes),c=Cp(l.fan_modes),h=[];if(t.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(t.on===!0||t.mode){const u=!i||i.state==="off",f=Number.isFinite(e?.roomTemp)&&Number.isFinite(e?.target)&&e.roomTemp<e.target?"heat":"cool",g=t.mode||(u?f:e?.mode)||f,_=d[g]||Object.values(d)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(t.target)&&h.push(a("set_temperature",{temperature:t.target})),t.fan&&c[t.fan]&&h.push(a("set_fan_mode",{fan_mode:c[t.fan]})),t.swing&&h.push(a("set_swing_mode",{swing_mode:t.swing==="off"?"off":"on"}));for(const u of["sleep","eco"])typeof t[u]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:t[u]?u:"none"}));return h}const Sr=new Map;function gm(n){Sr.clear();const t=e=>e?.service===du&&e.id?e.id:null;for(const e of n.lights)t(e.link)&&Sr.set(e.id,{kind:"light",entity:e.link.id});for(const e of n.acs)(t(e.link)||t(e.sensor))&&Sr.set(e.id,{kind:"ac",entity:t(e.link),sensor:t(e.sensor)})}async function vm({id:n,patch:t,state:e}){const i=Sr.get(n),s=Be();if(!i?.entity||!s)return;const o=mm(i.entity,t,e,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:d,...c}=l;await s.callService(r,a,c,{entity_id:d})}}const Rp=new Set,_m=n=>{Rp.add(n)};function xm(n,{interval:t=250}={}){const e=new Map;let i=!0;const s=()=>{const r=Be();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[d,c]of Sr){const h=c.entity?r.states[c.entity]:null,u=c.sensor?r.states[c.sensor]:null,f=e.get(d);if(Rp.delete(d)||i||!f||f.s!==h||f.t!==u)if(e.set(d,{s:h,t:u}),c.kind==="light"){const p=cm(h);p&&(a.lights[d]=p,l=!0)}else{const p=h?dm(h):null,m=p?{...p.ac}:{},b=um(u);b!=null&&(m.roomTemp=b),Object.keys(m).length&&(a.acs[d]=m,l=!0),p&&(a.features[d]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,t);return()=>clearInterval(o)}function ym(){const n=Be();if(!n)return[];const t=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},e=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:du,id:i,name:a.friendly_name||i,room:t(i),online:!Sl(s)};if(r==="light"){const d=a.supported_color_modes||[],c=[];d.some(h=>h!=="onoff")&&c.push("brightness"),d.includes("color_temp")&&c.push("temp"),d.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&c.push("color"),e.push({...l,kind:"light",capabilities:c,detail:`light · ${d.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))e.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const d=a.supported_features&4?["brightness"]:[];e.push({...l,kind:"light",capabilities:d,detail:`cover · ${a.device_class||"cover"}${d.length?" · position":""}`})}else r==="media_player"?e.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="valve"||r==="siren"?e.push({...l,kind:"light",capabilities:[],detail:r==="valve"?`valve · ${a.device_class||"open/close"}`:"siren"}):r==="binary_sensor"&&["moisture","gas","smoke","carbon_monoxide","safety","problem"].includes(a.device_class)?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class} sensor`}):r==="sensor"&&(a.device_class==="carbon_dioxide"||/ppm/i.test(a.unit_of_measurement||""))?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class||"air"} sensor · ${a.unit_of_measurement||""}`}):r==="climate"?e.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&e.push({...l,kind:"sensor",detail:"temperature sensor"})}return e.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const Kc="house3d-data";async function Lp(){const n=Be();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:Kc}))?.house3d_plan||null}catch{return null}}async function Zc(n){const t=Be();if(!t?.callWS)throw new Error("Open this page from Home Assistant to save");if(!t.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let e=null;try{e=(await t.callWS({type:"lovelace/config",url_path:Kc}))?.house3d_plan||null}catch{}await t.callWS({type:"lovelace/config/save",url_path:Kc,config:{views:[],house3d_plan:n,house3d_plan_prev:e,saved:new Date().toISOString(),by:t.user?.name||null}})}function Mm(n){const t=Be();if(!t)return[];const e=new Map;for(const o of n.lights)o.link?.service===du&&o.link.id&&e.set(o.link.id,[...e.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=t.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(t.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>e.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function bm(n,t){const e=Be();if(!e)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await e.callService(i,t?"turn_on":"turn_off",{},{entity_id:n})}function wm(n,{interval:t=5e3}={}){let e=null;const i=()=>{const o=Be()?.states?.["sun.sun"];!o||o===e||(e=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,t);return()=>clearInterval(s)}function ih(){const n=Be()?.config||{},t=(n.location_name||"").trim();if(t&&!/^(home|my home|house)$/i.test(t))return t;const e=n.time_zone||"";return e.includes("/")?e.split("/").pop().replace(/_/g," "):""}function Sm(n,{entity:t=null,interval:e=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const u=Be()?.states||{};return t&&u[t]?t:Object.keys(u).find(f=>f.startsWith("weather."))||null},l=()=>{const u=r&&Be()?.states?.[r];if(!u){n(null);return}if(u.state==="unavailable"||u.state==="unknown"){let _=null;try{_=JSON.parse(localStorage.getItem("house3d.lastWeather")||"null")}catch{}n(_&&Date.now()-_.at<12*36e5?{..._,stale:!0,city:ih()}:null);return}const f=u.attributes||{},g={entity:r,condition:u.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:ih()};try{localStorage.setItem("house3d.lastWeather",JSON.stringify({...g,at:Date.now()}))}catch{}n(g)},d=async()=>{const u=Be()?.connection;if(!(!u||!r||o))try{o=await u.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},c=()=>{const u=a();if(u!==r){r=u;try{o?.()}catch{}o=null,s=null,d()}const f=r&&Be()?.states?.[r];f!==i&&(i=f,l())};c();const h=setInterval(c,e);return()=>{clearInterval(h);try{o?.()}catch{}}}const sn=n=>Be()?.states?.[n]||null;function sh(n){const t=Be();return t?.devices?.[t?.entities?.[n]?.device_id]?.model||""}async function Qr(n,t,e={}){const i=Be();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",t,e,{entity_id:n})}async function Ms(n,t,e={},i=null){const s=Be();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,t,e,i?{entity_id:i}:void 0)}function Em(n,t,{interval:e=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=Be()?.states;if(l)for(const d of i){const c=l[d.distance];let h=c?Number(c.state):NaN;const u=c?.attributes?.unit_of_measurement;u==="cm"?h/=100:u==="mm"?h/=1e3:u==="ft"&&(h*=.3048);const f={present:o(l[d.presence]),moving:o(l[d.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[d.inBed])},g=JSON.stringify(f);s.get(d.id)!==g&&(s.set(d.id,g),t(d.id,f))}};r();const a=setInterval(r,e);return()=>clearInterval(a)}const jc=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","leak","gas","co2","valve","siren"],Tm=["switch","outlet"],Am=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],lT=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],Cm=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter","gas","co2","valve","siren"],Rm=["curtain","shutter"],Lm=n=>Am.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(t=>t==="color"||t==="temp"),Pm=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},oh=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter","leak","gas","co2","valve","siren"],Pp=["leak","gas","co2"],Dm=[...Pp,"valve","siren"],Im={switch:1.2,outlet:.3},ta={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},Nm={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},Um={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},rh={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function Om([n,t],e=[],i=null){let s=null;for(const o of e){if(!(o.type in ta)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??Um[o.type])+.04,a=Nm[o.type]+.04,l=(o.rot||0)*Math.PI/180,d=n-o.pos[0],c=t-o.pos[1],h=d*Math.cos(l)-c*Math.sin(l),u=d*Math.sin(l)+c*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(u)>a/2)continue;const f=typeof ta[o.type]=="function"?ta[o.type](o):ta[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function ah([n,t],e,i=[]){const s=(l,d)=>e.some(c=>l>c.x&&l<c.x+c.w&&d>c.z&&d<c.z+c.d),o=(l,d)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&d>=Math.min(c.from[1],c.to[1])-.01&&d<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of e){const d=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,h,u,f,[g,_],p]of d)for(let m=c+.1;m<=h-.1+1e-6;m+=a){const[b,A]=f==="x"?[m,u]:[u,m];if(s(b+g*.06,A+_*.06)||o(b,A))continue;const M=Math.hypot(n-b,t-A);(!r||M<r.d)&&(r={d:M,pos:[Math.round(b*1e3)/1e3,Math.round(A*1e3)/1e3],rot:p})}}return r}const lh=["north","south","east","west"];class Jc extends Error{}const Qc=jc,Nr=["tuya","link","sensor"];function Fm(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const On=n=>!!Fm(n),cT={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},yr=["oak","walnut","tile","stone","marble","carpet","paving","grass"],rl=.3;function uu(n){const t=Array.isArray(n?.levels)?n.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:"Ground floor"}]}async function hu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await Lp();if(i)return i}const t=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",e=await fetch(`./plans/${t}.json`,{cache:"no-cache"});if(!e.ok)throw new Jc(`Plan "${t}" not found (HTTP ${e.status})`);try{return await e.json()}catch(i){throw new Jc(`Plan "${t}" is not valid JSON: ${i.message}`)}}async function dT(){return fu(await hu())}function un(n,t){if(!n)throw new Jc(t)}const ea=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function fu(n){un(n&&typeof n=="object","Plan must be a JSON object"),un(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const t=new Set,e=(x,S)=>{un(typeof x=="string"&&x,`${S} is missing an "id"`),un(!t.has(x),`Duplicate id "${x}"`),t.add(x)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=uu(n).map(x=>{un(!s.has(x.id),`Duplicate floor id "${x.id}"`),s.add(x.id);const S=Number.isFinite(x.wallHeight)&&x.wallHeight>0?x.wallHeight:i,B={id:x.id,name:x.name||x.id,wallHeight:S,elevation:o,wallColor:[x.wallColor,n.wallColor].find(F=>typeof F=="string"&&/^#[0-9a-f]{6}$/i.test(F))||null};return o+=S+rl,B}),a=r[0].id,l=(x,S)=>x.level==null?a:(un(s.has(x.level),`${S} is on unknown floor "${x.level}"`),x.level),d=[],c=n.rooms.map(x=>{e(x.id,"A room"),un(Array.isArray(x.rect)&&x.rect.length===4&&x.rect.every(Number.isFinite),`Room "${x.id}" needs "rect": [x, z, width, depth]`);const[S,B,F,V]=x.rect;return un(F>0&&V>0,`Room "${x.id}" has an empty rect`),{id:x.id,partOf:x.partOf||null,name:x.name||x.id,x:S,z:B,w:F,d:V,floor:x.floor||"oak",level:l(x,`Room "${x.id}"`),hidden:x.hidden===!0,active:x.active!==!1,showHuman:x.showHuman!==!1,outdoor:x.outdoor===!0}}),h=new Map(c.filter(x=>!x.partOf).map(x=>[x.id,x]));for(const x of c){const S=x.partOf?h.get(x.partOf):x;un(S,`Room "${x.id}" is part of unknown room "${x.partOf}"`),d.push({id:S.id,part:x.id,name:S.name,x:x.x,z:x.z,w:x.w,d:x.d,floor:x.partOf?S.floor:x.floor,level:S.level,active:S.active,outdoor:S.outdoor})}const u=[...h.values()].map(x=>{const S=d.filter(U=>U.id===x.id),B=Math.min(...S.map(U=>U.x)),F=Math.min(...S.map(U=>U.z)),V=Math.max(...S.map(U=>U.x+U.w)),G=Math.max(...S.map(U=>U.z+U.d));return{id:x.id,name:x.name,x:B,z:F,w:V-B,d:G-F,floor:x.floor,level:x.level,hidden:x.hidden,active:x.active,showHuman:x.showHuman}}),f=new Set(u.map(x=>x.id)),g=new Map(c.map(x=>[x.id,x.partOf||x.id])),_=new Map(u.map(x=>[x.id,x.level])),p=(n.openings||[]).map((x,S)=>(un(ea(x.from)&&ea(x.to),`Opening #${S+1} needs "from" and "to" points`),un(x.from[0]===x.to[0]||x.from[1]===x.to[1],`Opening #${S+1} must be axis-aligned`),{type:x.type||"door",from:x.from,to:x.to,sill:x.sill??.85,head:x.head??2.1,level:l(x,`Opening #${S+1}`)})),m=(n.lights||[]).map(x=>{const S={...x,room:g.get(x.room)??x.room};return e(S.id,"A light"),un(f.has(S.room),`Light "${S.id}" refers to unknown room "${S.room}"`),un(jc.includes(S.type),`Light "${S.id}" has unknown type "${S.type}" (use ${jc.join(", ")})`),un(ea(S.pos),`Light "${S.id}" needs "pos": [x, z]`),{...S,name:S.name||S.id,rot:S.rot||0,capabilities:S.capabilities||[],level:_.get(S.room),...A(S)}}),b=new Set(m.map(x=>x.id));for(const x of m)un(!x.poweredBy||b.has(x.poweredBy),`"${x.id}" is powered by unknown "${x.poweredBy}"`),un(x.poweredBy!==x.id,`"${x.id}" cannot power itself`);function A(x){const S=Tm.includes(x.type),B=!!(x.link?.id||x.tuya?.deviceId),F=Rm.includes(x.type),V={plate:S,dumb:!S&&!F&&!B&&(!!x.poweredBy||oh.includes(x.type)),device:oh.includes(x.type),poweredBy:x.poweredBy||null};if(S){V.capabilities=[];const G=ah(x.pos,d.filter(U=>U.id===x.room),p);G&&G.d<.6&&(V.pos=G.pos,V.rot=G.rot),V.y=x.y??Im[x.type]}if(Cm.includes(x.type)){const G=ah(x.pos,d.filter(U=>U.id===x.room),p);G&&G.d<.6&&(V.pos=G.pos,V.rot=G.rot)}if((V.dumb||V.device)&&!F&&(V.capabilities=[]),F&&(V.cover=!0),x.type==="tv"&&(V.color=x.color||"#7fb0ff"),x.type==="washer"&&(V.color=x.color||"#9cc8ff"),x.type==="dryer"&&(V.color=x.color||"#ffb27a"),x.type==="bike"&&(V.color=x.color||"#5dff9a"),(x.type==="car"||x.type==="evCharger")&&(V.color=x.color||"#4dff9a"),x.type==="leak"&&(V.color="#3fa0ff"),x.type==="gas"&&(V.color="#ff3b2f"),x.type==="valve"&&(V.color=x.medium==="gas"?"#ffd24a":"#4dd2ff"),x.type==="siren"&&(V.color="#ff2020"),Dm.includes(x.type)&&(V.safety=x.type),rh[x.type]&&x.ySnap!==!1){const G=Om(x.pos,n.furniture||[],x.level);G&&(V.surface=G,V.y=Math.round((G.top+rh[x.type](x))*1e3)/1e3)}return V}const M=(n.acs||[]).map(x=>{const S={...x,room:g.get(x.room)??x.room};e(S.id,"An AC"),un(f.has(S.room),`AC "${S.id}" refers to unknown room "${S.room}"`),un(ea(S.pos),`AC "${S.id}" needs "pos": [x, z]`),un(lh.includes(S.wall),`AC "${S.id}" needs "wall": one of ${lh.join(", ")}`);const B=["thermostat","cassette","ducted","floor"].includes(S.type)?S.type:"ac",F=n.wallHeight??2.6,V={thermostat:1.5,cassette:F,ducted:F,floor:0,ac:2.2}[B];return{...S,name:S.name||S.id,type:B,y:S.y??V,min:S.min??16,max:S.max??30,level:_.get(S.room)}}),w=(n.scenes||[]).map(x=>(un(typeof x.id=="string"&&x.id,'A scene is missing an "id"'),{id:x.id,name:x.name||x.id,icon:x.icon||"sun",lights:x.lights||{},acs:x.acs||{},toggle:x.toggle===!0,allOff:x.allOff===!0,routine:x.routine||null})),L=(n.furniture||[]).map((x,S)=>{const B=l(x,`Furniture #${S+1}`),F=r.find(V=>V.id===B).wallHeight;return x.type==="stairs"&&x.height==null?{...x,level:B,height:F+rl}:{...x,level:B}}),H=x=>({minX:Math.min(...x.map(S=>S.x)),minZ:Math.min(...x.map(S=>S.z)),maxX:Math.max(...x.map(S=>S.x+S.w)),maxZ:Math.max(...x.map(S=>S.z+S.d))}),T=H(u);for(const x of r){const S=u.filter(B=>B.level===x.id);x.bounds=S.length?H(S):T}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,theme:typeof n.theme=="string"?n.theme:null,showWeather:n.showWeather!==!1,weatherFx:n.weatherFx!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:u,roomParts:d,openings:p,furniture:L,lights:m,acs:M,scenes:w,bounds:T,network:Bm(n.network)}}const km=["isp","router","switch","ap","camera","nvr","server","device"];function Bm(n){if(!n||!Array.isArray(n.nodes)||!n.nodes.length)return null;const t=new Set,e=n.nodes.filter(s=>s&&s.id&&!t.has(s.id)&&t.add(s.id)).map(s=>({id:String(s.id),name:s.name||s.id,type:km.includes(s.type)?s.type:"device",parent:s.parent||"internet",ip:s.ip||"",entity:s.entity||null,model:s.model||""}));for(const s of e)s.parent!=="internet"&&!t.has(s.parent)&&(s.parent="internet");const i=s=>typeof s=="string"&&s.includes(".")?s:null;return{provider:n.provider||"",internet:i(n.internet),download:i(n.download),upload:i(n.upload),nodes:e}}const uT=!1,ch=new URLSearchParams(location.search),zm=ch.get("platform")||(ch.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),Kn=zm==="ios",Dp=()=>!!Be();function hT(){}function fT(){}const fi=window.house=window.house||{};async function Hm(n,t={}){if(n==="command")return vm(t);if(n==="services.info")return{homeassistant:{connected:Dp(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:ym(),errors:{}};if(n==="savePlan")return await Zc(t.config),{ok:!0};throw new Error("Not available in Home Assistant")}const dh="house-control:state:v1",Ip=["cool","heat","dry","fan","auto"],Np=["auto","low","medium","high","turbo"],Gm=["swing","l1","l2","l3","l4","l5","off"],zl=(n,t,e)=>Math.min(e,Math.max(t,n));function Vm(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Up=n=>!n.plate&&!n.dumb&&!n.device,Hl=n=>Up(n)&&!n.critical;function $m(n,t){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(t-2,27),idle:!1}}function Wm(n){const t=new Set,e=new Map(n.lights.map(U=>[U.id,U])),i=new Map(n.acs.map(U=>[U.id,U])),s={lights:{},acs:{},scene:null};for(const U of n.lights)s.lights[U.id]=Vm(U);for(const U of n.acs)s.acs[U.id]=$m(U,n.outdoorTemp);const o={};let r=!1;try{const U=JSON.parse(localStorage.getItem(dh)||"null");for(const z of n.lights)z.type==="valve"&&!(U?.lights||{})[z.id]&&(s.lights[z.id].on=!0);for(const z of n.lights)z.type==="shutter"&&!(U?.lights||{})[z.id]&&Object.assign(s.lights[z.id],{on:!0,brightness:1});if(U&&U.home===n.name){for(const[z,C]of Object.entries(U.lights||{}))s.lights[z]&&Object.assign(s.lights[z],C);for(const[z,C]of Object.entries(U.acs||{}))s.acs[z]&&Object.assign(s.acs[z],C);for(const[z,C]of Object.entries(U.features||{}))s.acs[z]&&(o[z]=C);s.scene=U.scene||null,r=!0}}catch{}for(const U of n.lights)Lm(U)&&Object.assign(s.lights[U.id],Pm(U));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(dh,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const d=n.lights.filter(U=>U.dumb&&U.poweredBy);function c(){for(const U of d)s.lights[U.id].on=!!s.lights[U.poweredBy]?.on}function h(U){c();for(const z of t)z(U);U.type!=="tick"&&(l(),V(),U.adopted||(s.lights,s.acs,s.scene,U.source??G.source,void 0))}const u={light:300,ac:900},f=new Map,g={light:2500,ac:6e3},_=new Map,p=U=>typeof U=="string"&&/^#[0-9a-f]{6}$/i.test(U)?[1,3,5].map(z=>parseInt(U.slice(z,z+2),16)):null,m=(U,z,C)=>{if(U===z)return!0;if(typeof U=="number"&&typeof z=="number")return Math.abs(U-z)<(C==="temp"?60:C==="target"?.5:.015);const k=p(U),y=p(z);return!!(k&&y&&k.every((D,P)=>Math.abs(D-y[P])<=8))};function b(U,z){const C=_.get(U)||{want:{},timer:0};Object.assign(C.want,z),clearTimeout(C.timer),C.timer=0,_.set(U,C)}function A(U,z){const C=_.get(z);C&&(clearTimeout(C.timer),C.timer=setTimeout(()=>{_.get(z)===C&&_.delete(z),G.onSettled?.(z)},g[U]))}function M(U,z){const C=_.get(U);if(!C)return z;const k={};for(const[y,D]of Object.entries(z))y in C.want?m(D,C.want[y],y)&&(delete C.want[y],k[y]=D):k[y]=D;return k}function w(U,z,C){if(!Dp())return Promise.resolve();const k=U==="light"?s.lights[z]:s.acs[z],y=Hm("command",{id:z,patch:C,state:{...k}});return Promise.race([y,new Promise(D=>setTimeout(D,2e4))])}function L(U,z,C,k){const y=f.get(z);if(y){y.pending={...y.pending,...C},y.before={...k,...y.before};return}const D={pending:null,before:null};f.set(z,D),H(U,z,C,k,D)}function H(U,z,C,k,y){const D=performance.now();w(U,z,C).catch(P=>T(U,z,C,k,y,P)).then(()=>setTimeout(()=>{if(!y.pending){f.delete(z),A(U,z);return}const[P,Y]=[y.pending,y.before];y.pending=y.before=null,H(U,z,P,Y,y)},Math.max(0,u[U]-(performance.now()-D))))}function T(U,z,C,k,y,D){const P=U==="light"?s.lights[z]:s.acs[z];let Y=!1;for(const tt of D.detail?.failed||Object.keys(C))if(tt in C){if(y.pending&&tt in y.pending){y.before[tt]=k[tt];continue}P[tt]===C[tt]&&(P[tt]=k[tt],Y=!0)}Y&&h({type:U,id:z,reverted:!0}),G.onDeviceError?.(z,D.message)}function x(U,z){const C=e.get(U).capabilities,k={};return"on"in z&&(k.on=!!z.on),"brightness"in z&&C.includes("brightness")&&(k.brightness=zl(z.brightness,.05,1)),"temp"in z&&C.includes("temp")&&(k.temp=zl(z.temp,2200,6500),k.color=null),"color"in z&&C.includes("color")&&(k.color=z.color),"value"in z&&(k.value=Number.isFinite(z.value)?z.value:null),k}function S(U,z,{remote:C=!1}={}){const k=s.lights[U];if(!k)return!1;const y=x(U,z),D=Object.fromEntries(Object.entries(y).filter(([Y,tt])=>k[Y]!==tt));if(!C&&e.get(U).tuya?.sceneSwitch&&"on"in y&&(D.on=y.on),!Object.keys(D).length)return!1;const P=Object.fromEntries(Object.keys(D).map(Y=>[Y,k[Y]]));return Object.assign(k,y),C||(b(U,D),L("light",U,D,P)),!0}function B(U,z,{remote:C=!1}={}){const k=s.acs[U],y=i.get(U);if(!k)return!1;const D={...z};"target"in D&&(D.target=zl(Math.round(D.target),y.min,y.max)),!C&&D.on===!0&&!k.on&&(D.idle=!1);const P=Object.fromEntries(Object.entries(D).filter(([Lt,X])=>k[Lt]!==X));if(!Object.keys(P).length)return!1;const Y=Object.fromEntries(Object.keys(P).map(Lt=>[Lt,k[Lt]]));Object.assign(k,D);const{roomTemp:tt,idle:lt,...Mt}=P;return!C&&Object.keys(Mt).length&&(b(U,Mt),L("ac",U,Mt,Y)),!0}function F(U,z="lights"){const C=U[z]||{},k=Object.keys(z==="lights"?s.lights:s.acs),y=D=>z==="lights"?Hl(e.get(D))?C["*"]?.on:void 0:i.get(D)?.critical?void 0:C["*"]?.on;return k.filter(D=>(C[D]?.on??y(D))===!0)}function V(){const U=Object.entries(s.lights).filter(([C])=>Up(e.get(C))).map(([,C])=>C),z=Object.entries(s.acs).filter(([,C])=>C.on);return{lightsOn:U.filter(C=>C.on).length,lightsTotal:U.length,acOn:z.length,acTarget:z.length?z[0][1].target:null,acMode:z.length?z[0][1].mode:null}}const G={state:s,config:n,restored:r,lightCfg:e,acCfg:i,summary:V,onDeviceError:null,source:null,acFeatures(U){return o[U]||{modes:Ip,fans:Np,sleep:!0,eco:!0,swing:!0}},on(U){return t.add(U),()=>t.delete(U)},setLight(U,z){const C=e.get(U);if(C?.dumb&&C.poweredBy){"on"in z&&G.setLight(C.poweredBy,{on:z.on});return}if(C?.circuit&&!z.solo){let k=!1;const y={};for(const D of["on","brightness"])D in z&&(y[D]=z[D]);for(const D of e.values())D.circuit!==C.circuit||D.dumb||(k=S(D.id,D.id===U?z:y)||k);k&&(s.scene=null,h({type:"bulk"}));return}S(U,z)&&(s.scene=null,h({type:"light",id:U}))},toggleLight(U){G.setLight(U,{on:!s.lights[U].on})},setAllLights(U){let z=!1;for(const C of Object.keys(s.lights))Hl(e.get(C))&&(z=S(C,{on:U})||z);z&&(s.scene=null,h({type:"bulk"}))},setAC(U,z){B(U,z)&&h({type:"ac",id:U})},sceneActive(U){const z=n.scenes.find(C=>C.id===U);return z?.toggle?F(z).some(C=>s.lights[C]?.on):s.scene===U},applyScene(U){const z=n.scenes.find(y=>y.id===U);if(!z)return;if(z.toggle&&G.sceneActive(U)){for(const y of F(z))S(y,{on:!1});for(const y of F(z,"acs"))B(y,{on:!1});s.scene===U&&(s.scene=null),h({type:"bulk"});return}const C=["valve","leak","gas","co2","siren","presence"],k=y=>z.allOff&&!y.critical&&!C.includes(y.type);for(const y of Object.keys(s.lights)){const D=e.get(y);if(k(D)&&!D.dumb&&!(y in z.lights)){S(y,{on:!1});continue}if(k(D)&&D.dumb&&!D.poweredBy){S(y,{on:!1});continue}if(e.get(y).dumb)continue;const P={...Hl(e.get(y))?z.lights["*"]||{}:{},...z.lights[y]||{}};!("color"in P)&&"temp"in P&&(P.color=null),S(y,P)}for(const y of Object.keys(s.acs)){if(z.allOff&&!i.get(y).critical){B(y,{on:!1});continue}const D={...i.get(y).critical?{}:z.acs["*"]||{},...z.acs[y]||{}};Object.keys(D).length&&B(y,D)}s.scene=U,h({type:"bulk",scene:U})},share(){s.lights,s.acs,s.scene},adopt(U){let z=!1;for(const[k,y]of Object.entries(U.lights||{}))z=S(k,y,{remote:!0})||z;for(const[k,y]of Object.entries(U.acs||{}))z=B(k,y,{remote:!0})||z;const C=U.scene??null;C!==s.scene&&(s.scene=C,z=!0),z&&h({type:"bulk",remote:!0,adopted:!0,source:U.source||null})},applyRemote(U){let z=!1;for(const[C,k]of Object.entries(U.lights||{}))z=S(C,M(C,k),{remote:!0})||z;for(const[C,k]of Object.entries(U.acs||{}))z=B(C,M(C,k),{remote:!0})||z;for(const[C,k]of Object.entries(U.features||{}))!s.acs[C]||JSON.stringify(o[C])===JSON.stringify(k)||(o[C]=k,z=!0);z&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let U=!1;for(const[z,C]of Object.entries(s.acs)){const k=i.get(z);if(k.tuya?.sensorId||k.sensor?.id||k.link?.id)continue;const y=Math.min(n.outdoorTemp-2,27),D=C.on&&C.mode!=="fan"?C.target:y,P=C.on?.2:.1,Y=Math.abs(D-C.roomTemp)<=P?D:C.roomTemp+Math.sign(D-C.roomTemp)*P;Y!==C.roomTemp&&(C.roomTemp=Math.round(Y*10)/10,U=!0)}if(U){for(const z of t)z({type:"tick"});l()}},3e3),G}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pu="186",Xm=0,uh=1,qm=2,Er=1,Ym=2,Mr=3,Qs=0,Jn=1,gi=2,qi=0,Tr=1,al=2,hh=3,fh=4,Km=5,Uo=100,Zm=101,jm=102,Jm=103,Qm=104,tg=200,eg=201,ng=202,ig=203,Op=204,Fp=205,sg=206,og=207,rg=208,ag=209,lg=210,cg=211,dg=212,ug=213,hg=214,td=0,ed=1,nd=2,Ur=3,id=4,sd=5,od=6,rd=7,kp=0,fg=1,pg=2,Yi=0,mu=1,gu=2,vu=3,El=4,_u=5,xu=6,yu=7,Bp=300,to=301,Go=302,Gl=303,Vl=304,Tl=306,Or=1e3,us=1001,ad=1002,Cn=1003,mg=1004,na=1005,Mn=1006,$l=1007,Ks=1008,li=1009,zp=1010,Hp=1011,Fr=1012,Mu=1013,Ki=1014,$i=1015,kn=1016,bu=1017,wu=1018,kr=1020,Gp=35902,Vp=35899,$p=1021,Wp=1022,Ti=1023,gs=1026,Zs=1027,Xp=1028,Su=1029,eo=1030,Eu=1031,Tu=1033,ja=33776,Ja=33777,Qa=33778,tl=33779,ld=35840,cd=35841,dd=35842,ud=35843,hd=36196,fd=37492,pd=37496,md=37488,gd=37489,ll=37490,vd=37491,_d=37808,xd=37809,yd=37810,Md=37811,bd=37812,wd=37813,Sd=37814,Ed=37815,Td=37816,Ad=37817,Cd=37818,Rd=37819,Ld=37820,Pd=37821,Dd=36492,Id=36494,Nd=36495,Ud=36283,Od=36284,cl=36285,Fd=36286,gg=3200,kd=0,vg=1,Rs="",dn="srgb",dl="srgb-linear",ul="linear",We="srgb",Wl=7680,_g=519,xg=512,yg=513,Mg=514,Au=515,bg=516,wg=517,Cu=518,Sg=519,qp=35044,hl=35048,ph="300 es",Wi=2e3,Br=2001;function Eg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tg(){const n=zr("canvas");return n.style.display="block",n}const mh={};function fl(...n){const t="THREE."+n.shift();console.log(t,...n)}function Yp(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ge(...n){n=Yp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function He(...n){n=Yp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Bo(...n){const t=n.join(" ");t in mh||(mh[t]=!0,ge(...n))}function Ag(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Cg={[td]:ed,[nd]:od,[id]:rd,[Ur]:sd,[ed]:td,[od]:nd,[rd]:id,[sd]:Ur};class oo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gh=1234567;const Ar=Math.PI/180,Vo=180/Math.PI;function hs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function Ru(n,t){return(n%t+t)%t}function Rg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lg(n,t,e){return n!==t?(e-n)/(t-n):0}function Cr(n,t,e){return(1-e)*n+e*t}function Pg(n,t,e,i){return Cr(n,t,1-Math.exp(-e*i))}function Dg(n,t=1){return t-Math.abs(Ru(n,t*2)-t)}function Ig(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ng(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ug(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Og(n,t){return n+Math.random()*(t-n)}function Fg(n){return n*(.5-Math.random())}function kg(n){n!==void 0&&(gh=n);let t=gh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bg(n){return n*Ar}function zg(n){return n*Vo}function Hg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Gg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $g(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),d=o((t+i)/2),c=r((t+i)/2),h=o((t-i)/2),u=r((t-i)/2),f=o((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":n.set(a*c,l*h,l*u,a*d);break;case"YZY":n.set(l*u,a*c,l*h,a*d);break;case"ZXZ":n.set(l*h,l*u,a*c,a*d);break;case"XZX":n.set(a*c,l*g,l*f,a*d);break;case"YXY":n.set(l*f,a*c,l*g,a*d);break;case"ZYZ":n.set(l*g,l*f,a*c,a*d);break;default:ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ei(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const vs={DEG2RAD:Ar,RAD2DEG:Vo,generateUUID:hs,clamp:Ce,euclideanModulo:Ru,mapLinear:Rg,inverseLerp:Lg,lerp:Cr,damp:Pg,pingpong:Dg,smoothstep:Ig,smootherstep:Ng,randInt:Ug,randFloat:Og,randFloatSpread:Fg,seededRandom:kg,degToRad:Bg,radToDeg:zg,isPowerOfTwo:Hg,ceilPowerOfTwo:Gg,floorPowerOfTwo:Vg,setQuaternionFromProperEuler:$g,normalize:Ye,denormalize:Ei};class se{static{se.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],d=i[s+1],c=i[s+2],h=i[s+3],u=o[r+0],f=o[r+1],g=o[r+2],_=o[r+3];if(h!==_||l!==u||d!==f||c!==g){let p=l*u+d*f+c*g+h*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){const b=Math.acos(p),A=Math.sin(b);m=Math.sin(m*b)/A,a=Math.sin(a*b)/A,l=l*m+u*a,d=d*m+f*a,c=c*m+g*a,h=h*m+_*a}else{l=l*m+u*a,d=d*m+f*a,c=c*m+g*a,h=h*m+_*a;const b=1/Math.sqrt(l*l+d*d+c*c+h*h);l*=b,d*=b,c*=b,h*=b}}t[e]=l,t[e+1]=d,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],d=i[s+2],c=i[s+3],h=o[r],u=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+c*h+l*f-d*u,t[e+1]=l*g+c*u+d*h-a*f,t[e+2]=d*g+c*f+a*u-l*h,t[e+3]=c*g-a*h-l*u-d*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,d=a(i/2),c=a(s/2),h=a(o/2),u=l(i/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*c*h+d*f*g,this._y=d*f*h-u*c*g,this._z=d*c*g+u*f*h,this._w=d*c*h-u*f*g;break;case"YXZ":this._x=u*c*h+d*f*g,this._y=d*f*h-u*c*g,this._z=d*c*g-u*f*h,this._w=d*c*h+u*f*g;break;case"ZXY":this._x=u*c*h-d*f*g,this._y=d*f*h+u*c*g,this._z=d*c*g+u*f*h,this._w=d*c*h-u*f*g;break;case"ZYX":this._x=u*c*h-d*f*g,this._y=d*f*h+u*c*g,this._z=d*c*g-u*f*h,this._w=d*c*h+u*f*g;break;case"YZX":this._x=u*c*h+d*f*g,this._y=d*f*h+u*c*g,this._z=d*c*g-u*f*h,this._w=d*c*h-u*f*g;break;case"XZY":this._x=u*c*h-d*f*g,this._y=d*f*h-u*c*g,this._z=d*c*g+u*f*h,this._w=d*c*h+u*f*g;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],d=e[2],c=e[6],h=e[10],u=i+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-d)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+d)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-d)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+d)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,d=e._z,c=e._w;return this._x=i*c+r*a+s*d-o*l,this._y=s*c+r*l+o*a-i*d,this._z=o*c+r*d+i*l-s*a,this._w=r*c-i*a-s*l-o*d,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const d=Math.acos(a),c=Math.sin(d);l=Math.sin(l*d)/c,e=Math.sin(e*d)/c,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{static{q.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,d=2*(r*s-a*i),c=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*d+r*h-a*c,this.y=i+l*c+a*d-o*h,this.z=s+l*h+o*c-r*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xl=new q,vh=new qo;class we{static{we.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,d)}set(t,e,i,s,o,r,a,l,d){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],d=i[1],c=i[4],h=i[7],u=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],b=s[1],A=s[4],M=s[7],w=s[2],L=s[5],H=s[8];return o[0]=r*_+a*b+l*w,o[3]=r*p+a*A+l*L,o[6]=r*m+a*M+l*H,o[1]=d*_+c*b+h*w,o[4]=d*p+c*A+h*L,o[7]=d*m+c*M+h*H,o[2]=u*_+f*b+g*w,o[5]=u*p+f*A+g*L,o[8]=u*m+f*M+g*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],d=t[7],c=t[8];return e*r*c-e*a*d-i*o*c+i*a*l+s*o*d-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],d=t[7],c=t[8],h=c*r-a*d,u=a*l-c*o,f=d*o-r*l,g=e*h+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*d-c*i)*_,t[2]=(a*i-s*r)*_,t[3]=u*_,t[4]=(c*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-d*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),d=Math.sin(o);return this.set(i*l,i*d,-i*(l*r+d*a)+r+t,-s*d,s*l,-s*(-d*r+l*a)+a+e,0,0,1),this}scale(t,e){return Bo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(t,e)),this}rotate(t){return Bo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return Bo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ql=new we,_h=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wg(){const n={enabled:!0,workingColorSpace:dl,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===We&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===We&&(s.r=zo(s.r),s.g=zo(s.g),s.b=zo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?ul:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Bo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Bo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dl]:{primaries:t,whitePoint:i,transfer:ul,toXYZ:_h,fromXYZ:xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:i,transfer:We,toXYZ:_h,fromXYZ:xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}const ke=Wg();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let uo;class Xg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{uo===void 0&&(uo=zr("canvas")),uo.width=t.width,uo.height=t.height;const s=uo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=uo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=fs(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fs(e[i]/255)*255):e[i]=fs(e[i]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qg=0;class Lu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Yl(s[r].image)):o.push(Yl(s[r]))}else o=Yl(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}let Yg=0;const Kl=new q;class Rn extends oo{constructor(t=Rn.DEFAULT_IMAGE,e=Rn.DEFAULT_MAPPING,i=us,s=us,o=Mn,r=Ks,a=Ti,l=li,d=Rn.DEFAULT_ANISOTROPY,c=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=hs(),this.name="",this.source=new Lu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Or:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case ad:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Or:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case ad:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Bp;Rn.DEFAULT_ANISOTROPY=1;class Je{static{Je.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,d=l[0],c=l[4],h=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(d+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(d+1)/2,M=(f+1)/2,w=(m+1)/2,L=(c+u)/4,H=(h+_)/4,T=(g+p)/4;return A>M&&A>w?A<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(A),s=L/i,o=H/i):M>w?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=L/s,o=T/s):w<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(w),i=H/o,s=T/o),this.set(i,s,o,e),this}let b=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(u-c)*(u-c));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(h-_)/b,this.z=(u-c)/b,this.w=Math.acos((d+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kg extends oo{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:i.depth},o=new Rn(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lu(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Kg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Kp extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zg extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ze{static{Ze.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,d,c,h,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,d,c,h,u,f,g,_,p)}set(t,e,i,s,o,r,a,l,d,c,h,u,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=d,m[6]=c,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/ho.setFromMatrixColumn(t,0).length(),o=1/ho.setFromMatrixColumn(t,1).length(),r=1/ho.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),d=Math.sin(s),c=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*c,f=r*h,g=a*c,_=a*h;e[0]=l*c,e[4]=-l*h,e[8]=d,e[1]=f+g*d,e[5]=u-_*d,e[9]=-a*l,e[2]=_-u*d,e[6]=g+f*d,e[10]=r*l}else if(t.order==="YXZ"){const u=l*c,f=l*h,g=d*c,_=d*h;e[0]=u+_*a,e[4]=g*a-f,e[8]=r*d,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*c,f=l*h,g=d*c,_=d*h;e[0]=u-_*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*c,e[9]=_-u*a,e[2]=-r*d,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*c,f=r*h,g=a*c,_=a*h;e[0]=l*c,e[4]=g*d-f,e[8]=u*d+_,e[1]=l*h,e[5]=_*d+u,e[9]=f*d-g,e[2]=-d,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*d,g=a*l,_=a*d;e[0]=l*c,e[4]=_-u*h,e[8]=g*h+f,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-d*c,e[6]=f*h+g,e[10]=u-_*h}else if(t.order==="XZY"){const u=r*l,f=r*d,g=a*l,_=a*d;e[0]=l*c,e[4]=-h,e[8]=d*c,e[1]=u*h+_,e[5]=r*c,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*c,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jg,t,Jg)}lookAt(t,e,i){const s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),bs.crossVectors(i,si),bs.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),bs.crossVectors(i,si)),bs.normalize(),ia.crossVectors(si,bs),s[0]=bs.x,s[4]=ia.x,s[8]=si.x,s[1]=bs.y,s[5]=ia.y,s[9]=si.y,s[2]=bs.z,s[6]=ia.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],d=i[12],c=i[1],h=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],b=i[3],A=i[7],M=i[11],w=i[15],L=s[0],H=s[4],T=s[8],x=s[12],S=s[1],B=s[5],F=s[9],V=s[13],G=s[2],U=s[6],z=s[10],C=s[14],k=s[3],y=s[7],D=s[11],P=s[15];return o[0]=r*L+a*S+l*G+d*k,o[4]=r*H+a*B+l*U+d*y,o[8]=r*T+a*F+l*z+d*D,o[12]=r*x+a*V+l*C+d*P,o[1]=c*L+h*S+u*G+f*k,o[5]=c*H+h*B+u*U+f*y,o[9]=c*T+h*F+u*z+f*D,o[13]=c*x+h*V+u*C+f*P,o[2]=g*L+_*S+p*G+m*k,o[6]=g*H+_*B+p*U+m*y,o[10]=g*T+_*F+p*z+m*D,o[14]=g*x+_*V+p*C+m*P,o[3]=b*L+A*S+M*G+w*k,o[7]=b*H+A*B+M*U+w*y,o[11]=b*T+A*F+M*z+w*D,o[15]=b*x+A*V+M*C+w*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],d=t[13],c=t[2],h=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],b=l*f-d*u,A=a*f-d*h,M=a*u-l*h,w=r*f-d*c,L=r*u-l*c,H=r*h-a*c;return e*(_*b-p*A+m*M)-i*(g*b-p*w+m*L)+s*(g*A-_*w+m*H)-o*(g*M-_*L+p*H)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],d=t[6],c=t[10];return e*(r*c-a*d)-i*(o*c-a*l)+s*(o*d-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],d=t[7],c=t[8],h=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],b=e*a-i*r,A=e*l-s*r,M=e*d-o*r,w=i*l-s*a,L=i*d-o*a,H=s*d-o*l,T=c*_-h*g,x=c*p-u*g,S=c*m-f*g,B=h*p-u*_,F=h*m-f*_,V=u*m-f*p,G=b*V-A*F+M*B+w*S-L*x+H*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/G;return t[0]=(a*V-l*F+d*B)*U,t[1]=(s*F-i*V-o*B)*U,t[2]=(_*H-p*L+m*w)*U,t[3]=(u*L-h*H-f*w)*U,t[4]=(l*S-r*V-d*x)*U,t[5]=(e*V-s*S+o*x)*U,t[6]=(p*M-g*H-m*A)*U,t[7]=(c*H-u*M+f*A)*U,t[8]=(r*F-a*S+d*T)*U,t[9]=(i*S-e*F-o*T)*U,t[10]=(g*L-_*M+m*b)*U,t[11]=(h*M-c*L-f*b)*U,t[12]=(a*x-r*B-l*T)*U,t[13]=(e*B-i*x+s*T)*U,t[14]=(_*A-g*w-p*b)*U,t[15]=(c*w-h*A+u*b)*U,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,d=o*r,c=o*a;return this.set(d*r+i,d*a-s*l,d*l+s*a,0,d*a+s*l,c*a+i,c*l-s*r,0,d*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,d=o+o,c=r+r,h=a+a,u=o*d,f=o*c,g=o*h,_=r*c,p=r*h,m=a*h,b=l*d,A=l*c,M=l*h,w=i.x,L=i.y,H=i.z;return s[0]=(1-(_+m))*w,s[1]=(f+M)*w,s[2]=(g-A)*w,s[3]=0,s[4]=(f-M)*L,s[5]=(1-(u+m))*L,s[6]=(p+b)*L,s[7]=0,s[8]=(g+A)*H,s[9]=(p-b)*H,s[10]=(1-(u+_))*H,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=ho.set(s[0],s[1],s[2]).length();const a=ho.set(s[4],s[5],s[6]).length(),l=ho.set(s[8],s[9],s[10]).length();o<0&&(r=-r),yi.copy(this);const d=1/r,c=1/a,h=1/l;return yi.elements[0]*=d,yi.elements[1]*=d,yi.elements[2]*=d,yi.elements[4]*=c,yi.elements[5]*=c,yi.elements[6]*=c,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,e.setFromRotationMatrix(yi),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=Wi,l=!1){const d=this.elements,c=2*o/(e-t),h=2*o/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let g,_;if(l)g=o/(r-o),_=r*o/(r-o);else if(a===Wi)g=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===Br)g=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return d[0]=c,d[4]=0,d[8]=u,d[12]=0,d[1]=0,d[5]=h,d[9]=f,d[13]=0,d[2]=0,d[6]=0,d[10]=g,d[14]=_,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Wi,l=!1){const d=this.elements,c=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,_;if(l)g=1/(r-o),_=r/(r-o);else if(a===Wi)g=-2/(r-o),_=-(r+o)/(r-o);else if(a===Br)g=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return d[0]=c,d[4]=0,d[8]=0,d[12]=u,d[1]=0,d[5]=h,d[9]=0,d[13]=f,d[2]=0,d[6]=0,d[10]=g,d[14]=_,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ho=new q,yi=new Ze,jg=new q(0,0,0),Jg=new q(1,1,1),bs=new q,ia=new q,si=new q,yh=new Ze,Mh=new qo;class Ls{constructor(t=0,e=0,i=0,s=Ls.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],d=s[5],c=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,d)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,d));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,d),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,d),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ls.DEFAULT_ORDER="XYZ";let Pu=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qg=0;const bh=new q,fo=new qo,es=new Ze,sa=new q,er=new q,t1=new q,e1=new qo,wh=new q(1,0,0),Sh=new q(0,1,0),Eh=new q(0,0,1),Th={type:"added"},n1={type:"removed"},po={type:"childadded",child:null},Zl={type:"childremoved",child:null};class an extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=an.DEFAULT_UP.clone();const t=new q,e=new Ls,i=new qo,s=new q(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new we}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=an.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.multiply(fo),this}rotateOnWorldAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.premultiply(fo),this}rotateX(t){return this.rotateOnAxis(wh,t)}rotateY(t){return this.rotateOnAxis(Sh,t)}rotateZ(t){return this.rotateOnAxis(Eh,t)}translateOnAxis(t,e){return bh.copy(t).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wh,t)}translateY(t){return this.translateOnAxis(Sh,t)}translateZ(t){return this.translateOnAxis(Eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sa.copy(t):sa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(er,sa,this.up):es.lookAt(sa,er,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),fo.setFromRotationMatrix(es),this.quaternion.premultiply(fo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(He("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Th),po.child=t,this.dispatchEvent(po),po.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n1),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Th),po.child=t,this.dispatchEvent(po),po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,t1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let d=0,c=l.length;d<c;d++){const h=l[d];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,d=this.material.length;l<d;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),d=r(t.textures),c=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),d.length>0&&(i.textures=d),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const d in a){const c=a[d];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}an.DEFAULT_UP=new q(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Le extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}}const i1={type:"move"};class jl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),m=this._getHandJoint(d,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const c=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],u=c.position.distanceTo(h.position),f=.02,g=.005;d.inputState.pinching&&u>f+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&u<=f-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),d!==null&&(d.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Jl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=i,ke.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ke.workingColorSpace){if(t=Ru(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Jl(r,o,t+1/3),this.g=Jl(r,o,t),this.b=Jl(r,o,t-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function i(o){o!==void 0&&parseFloat(o)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const i=Zp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=zo(t.r),this.g=zo(t.g),this.b=zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ke.workingToColorSpace(Dn.copy(this),t),Math.round(Ce(Dn.r*255,0,255))*65536+Math.round(Ce(Dn.g*255,0,255))*256+Math.round(Ce(Dn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(Dn.copy(this),e);const i=Dn.r,s=Dn.g,o=Dn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,d;const c=(a+r)/2;if(a===r)l=0,d=0;else{const h=r-a;switch(d=c<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=d,t.l=c,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=dn){ke.workingToColorSpace(Dn.copy(this),t);const e=Dn.r,i=Dn.g,s=Dn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(oa);const i=Cr(ws.h,oa.h,e),s=Cr(ws.s,oa.s,e),o=Cr(ws.l,oa.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new Xt;Xt.NAMES=Zp;class s1 extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ls,this.environmentIntensity=1,this.environmentRotation=new Ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Mi=new q,ns=new q,Ql=new q,is=new q,mo=new q,go=new q,Ah=new q,tc=new q,ec=new q,nc=new q,ic=new Je,sc=new Je,oc=new Je;class vi{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mi.subVectors(t,e),s.cross(Mi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Mi.subVectors(s,e),ns.subVectors(i,e),Ql.subVectors(t,e);const r=Mi.dot(Mi),a=Mi.dot(ns),l=Mi.dot(Ql),d=ns.dot(ns),c=ns.dot(Ql),h=r*d-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(d*l-a*c)*u,g=(r*c-a*l)*u;return o.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,is.x),l.addScaledVector(r,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return ic.setScalar(0),sc.setScalar(0),oc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,i),oc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ic,o.x),r.addScaledVector(sc,o.y),r.addScaledVector(oc,o.z),r}static isFrontFacing(t,e,i,s){return Mi.subVectors(i,e),ns.subVectors(t,e),Mi.cross(ns).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Mi.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return vi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return vi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;mo.subVectors(s,i),go.subVectors(o,i),tc.subVectors(t,i);const l=mo.dot(tc),d=go.dot(tc);if(l<=0&&d<=0)return e.copy(i);ec.subVectors(t,s);const c=mo.dot(ec),h=go.dot(ec);if(c>=0&&h<=c)return e.copy(s);const u=l*h-c*d;if(u<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(mo,r);nc.subVectors(t,o);const f=mo.dot(nc),g=go.dot(nc);if(g>=0&&f<=g)return e.copy(o);const _=f*d-l*g;if(_<=0&&d>=0&&g<=0)return a=d/(d-g),e.copy(i).addScaledVector(go,a);const p=c*g-f*h;if(p<=0&&h-c>=0&&f-g>=0)return Ah.subVectors(o,s),a=(h-c)/(h-c+(f-g)),e.copy(s).addScaledVector(Ah,a);const m=1/(p+_+u);return r=_*m,a=u*m,e.copy(i).addScaledVector(mo,r).addScaledVector(go,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ci{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,bi):bi.fromBufferAttribute(o,r),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ra.copy(i.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),aa.subVectors(this.max,nr),vo.subVectors(t.a,nr),_o.subVectors(t.b,nr),xo.subVectors(t.c,nr),Ss.subVectors(_o,vo),Es.subVectors(xo,_o),Os.subVectors(vo,xo);let e=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-Os.z,Os.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,Os.z,0,-Os.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-Os.y,Os.x,0];return!rc(e,vo,_o,xo,aa)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,vo,_o,xo,aa))?!1:(la.crossVectors(Ss,Es),e=[la.x,la.y,la.z],rc(e,vo,_o,xo,aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ss=[new q,new q,new q,new q,new q,new q,new q,new q],bi=new q,ra=new Ci,vo=new q,_o=new q,xo=new q,Ss=new q,Es=new q,Os=new q,nr=new q,aa=new q,la=new q,Fs=new q;function rc(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Fs.fromArray(n,o);const a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),d=e.dot(Fs),c=i.dot(Fs);if(Math.max(-Math.max(l,d,c),Math.min(l,d,c))>a)return!1}return!0}const hn=new q,ca=new se;let o1=0;class Fn extends oo{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qp,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class jp extends Fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Jp extends Fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Oe extends Fn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const r1=new Ci,ir=new q,ac=new q;class ro{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):r1.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);const e=ir.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(ac)),this.expandByPoint(ir.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let a1=0;const pi=new Ze,lc=new an,yo=new q,oi=new Ci,sr=new Ci,yn=new q;class nn extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eg(t)?Jp:jp)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new we().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,i){return pi.makeTranslation(t,e,i),this.applyMatrix4(pi),this}scale(t,e,i){return pi.makeScale(t,e,i),this.applyMatrix4(pi),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Oe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];oi.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(oi.min,sr.min),oi.expandByPoint(yn),yn.addVectors(oi.max,sr.max),oi.expandByPoint(yn)):(oi.expandByPoint(sr.min),oi.expandByPoint(sr.max))}oi.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)yn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(yn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let d=0,c=a.count;d<c;d++)yn.fromBufferAttribute(a,d),l&&(yo.fromBufferAttribute(t,d),yn.add(yo)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new q,l[T]=new q;const d=new q,c=new q,h=new q,u=new se,f=new se,g=new se,_=new q,p=new q;function m(T,x,S){d.fromBufferAttribute(i,T),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,S),u.fromBufferAttribute(o,T),f.fromBufferAttribute(o,x),g.fromBufferAttribute(o,S),c.sub(d),h.sub(d),f.sub(u),g.sub(u);const B=1/(f.x*g.y-g.x*f.y);isFinite(B)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(B),p.copy(h).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(B),a[T].add(_),a[x].add(_),a[S].add(_),l[T].add(p),l[x].add(p),l[S].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,x=b.length;T<x;++T){const S=b[T],B=S.start,F=S.count;for(let V=B,G=B+F;V<G;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const A=new q,M=new q,w=new q,L=new q;function H(T){w.fromBufferAttribute(s,T),L.copy(w);const x=a[T];A.copy(x),A.sub(w.multiplyScalar(w.dot(x))).normalize(),M.crossVectors(L,x);const B=M.dot(l[T])<0?-1:1;r.setXYZW(T,A.x,A.y,A.z,B)}for(let T=0,x=b.length;T<x;++T){const S=b[T],B=S.start,F=S.count;for(let V=B,G=B+F;V<G;V+=3)H(t.getX(V+0)),H(t.getX(V+1)),H(t.getX(V+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new q,o=new q,r=new q,a=new q,l=new q,d=new q,c=new q,h=new q;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),d.fromBufferAttribute(i,p),a.add(c),l.add(c),d.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,d.x,d.y,d.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){const d=a.array,c=a.itemSize,h=a.normalized,u=new d.constructor(l.length*c);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let m=0;m<c;m++)u[g++]=d[f++]}return new Fn(u,c,h)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],d=t(l,i);e.setAttribute(a,d)}const o=this.morphAttributes;for(const a in o){const l=[],d=o[a];for(let c=0,h=d.length;c<h;c++){const u=d[c],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const d=r[a];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(t[d]=l[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const d=i[l];t.data.attributes[l]=d.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],c=[];for(let h=0,u=d.length;h<u;h++){const f=d[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const d in s){const c=s[d];this.setAttribute(d,c.clone(e))}const o=t.morphAttributes;for(const d in o){const c=[],h=o[d];for(let u=0,f=h.length;u<f;u++)c.push(h[u].clone(e));this.morphAttributes[d]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let d=0,c=r.length;d<c;d++){const h=r[d];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qp,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const Gn=new q;class Xi{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ei(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){fl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xi(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){fl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const cc=new q,l1=new q,c1=new we;class Cs{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=cc.subVectors(i,e).cross(l1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(cc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||c1.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let d1=0;class Ds extends oo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Tr,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Op,this.blendDst=Fp,this.blendEquation=Uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_g,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Cs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $o extends Ds{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Mo;const or=new q,bo=new q,wo=new q,So=new se,rr=new se,t0=new Ze,da=new q,ar=new q,ua=new q,Ch=new se,dc=new se,Rh=new se;class Hr extends an{constructor(t=new $o){if(super(),this.isSprite=!0,this.type="Sprite",Mo===void 0){Mo=new nn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Qp(e,5);Mo.setIndex([0,1,2,0,2,3]),Mo.setAttribute("position",new Xi(i,3,0,!1)),Mo.setAttribute("uv",new Xi(i,2,3,!1))}this.geometry=Mo,this.material=t,this.center=new se(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bo.setFromMatrixScale(this.matrixWorld),t0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bo.multiplyScalar(-wo.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;ha(da.set(-.5,-.5,0),wo,r,bo,s,o),ha(ar.set(.5,-.5,0),wo,r,bo,s,o),ha(ua.set(.5,.5,0),wo,r,bo,s,o),Ch.set(0,0),dc.set(1,0),Rh.set(1,1);let a=t.ray.intersectTriangle(da,ar,ua,!1,or);if(a===null&&(ha(ar.set(-.5,.5,0),wo,r,bo,s,o),dc.set(0,1),a=t.ray.intersectTriangle(da,ua,ar,!1,or),a===null))return;const l=t.ray.origin.distanceTo(or);l<t.near||l>t.far||e.push({distance:l,point:or.clone(),uv:vi.getInterpolation(or,da,ar,ua,Ch,dc,Rh,new se),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ha(n,t,e,i,s,o){So.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(rr.x=o*So.x-s*So.y,rr.y=s*So.x+o*So.y):rr.copy(So),n.copy(t),n.x+=rr.x,n.y+=rr.y,n.applyMatrix4(t0)}const os=new q,uc=new q,fa=new q,pa=new q;class Al{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){uc.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(uc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(fa),a=pa.dot(this.direction),l=-pa.dot(fa),d=pa.lengthSq(),c=Math.abs(1-r*r);let h,u,f,g;if(c>0)if(h=r*l-a,u=r*a-l,g=o*c,h>=0)if(u>=-g)if(u<=g){const _=1/c;h*=_,u*=_,f=h*(h+r*u+2*a)+u*(r*h+u+2*l)+d}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+d;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+d;else u<=-g?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+d):u<=g?(h=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+d):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+d);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(uc).addScaledVector(fa,u),f}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);const i=os.dot(this.direction),s=os.dot(os)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const d=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return d>=0?(i=(t.min.x-u.x)*d,s=(t.max.x-u.x)*d):(i=(t.max.x-u.x)*d,s=(t.min.x-u.x)*d),c>=0?(o=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c):(o=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,d=a.y,c=a.z,h=t.x-r.x,u=t.y-r.y,f=t.z-r.z,g=e.x-r.x,_=e.y-r.y,p=e.z-r.z,m=i.x-r.x,b=i.y-r.y,A=i.z-r.z,M=Math.abs(l),w=Math.abs(d),L=Math.abs(c);let H,T,x,S,B,F,V,G,U,z,C,k;if(M>=w&&M>=L?(x=l,F=h,U=g,k=m,l>=0?(H=d,T=c,S=u,B=f,V=_,G=p,z=b,C=A):(H=c,T=d,S=f,B=u,V=p,G=_,z=A,C=b)):w>=L?(x=d,F=u,U=_,k=b,d>=0?(H=c,T=l,S=f,B=h,V=p,G=g,z=A,C=m):(H=l,T=c,S=h,B=f,V=g,G=p,z=m,C=A)):(x=c,F=f,U=p,k=A,c>=0?(H=l,T=d,S=h,B=u,V=g,G=_,z=m,C=b):(H=d,T=l,S=u,B=h,V=_,G=g,z=b,C=m)),x===0)return null;const y=H/x,D=T/x,P=1/x,Y=S-y*F,tt=B-D*F,lt=V-y*U,Mt=G-D*U,Lt=z-y*k,X=C-D*k,Q=Lt*Mt-X*lt,At=Y*X-tt*Lt,Wt=lt*tt-Mt*Y;if(s){if(Q<0||At<0||Wt<0)return null}else if((Q<0||At<0||Wt<0)&&(Q>0||At>0||Wt>0))return null;const dt=Q+At+Wt;if(dt===0)return null;const Zt=P*(Q*F+At*U+Wt*k);return(dt>0?Zt<0:Zt>0)?null:this.at(Zt/dt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ci extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=kp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Lh=new Ze,ks=new Al,ma=new ro,Ph=new q,ga=new q,va=new q,_a=new q,hc=new q,xa=new q,Dh=new q,ya=new q;class re extends an{constructor(t=new nn,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){xa.set(0,0,0);for(let l=0,d=o.length;l<d;l++){const c=a[l],h=o[l];c!==0&&(hc.fromBufferAttribute(h,t),r?xa.addScaledVector(hc,c):xa.addScaledVector(hc.sub(e),c))}e.add(xa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(o),ks.copy(t.ray).recast(t.near),!(ma.containsPoint(ks.origin)===!1&&(ks.intersectSphere(ma,Ph)===null||ks.origin.distanceToSquared(Ph)>(t.far-t.near)**2))&&(Lh.copy(o).invert(),ks.copy(t.ray).applyMatrix4(Lh),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,d=o.attributes.uv,c=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=r[p.materialIndex],b=Math.max(p.start,f.start),A=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,w=A;M<w;M+=3){const L=a.getX(M),H=a.getX(M+1),T=a.getX(M+2);s=Ma(this,m,t,i,d,c,h,L,H,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const b=a.getX(p),A=a.getX(p+1),M=a.getX(p+2);s=Ma(this,r,t,i,d,c,h,b,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=r[p.materialIndex],b=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,w=A;M<w;M+=3){const L=M,H=M+1,T=M+2;s=Ma(this,m,t,i,d,c,h,L,H,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const b=p,A=p+1,M=p+2;s=Ma(this,r,t,i,d,c,h,b,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function u1(n,t,e,i,s,o,r,a){let l;if(t.side===Jn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===Qs,a),l===null)return null;ya.copy(a),ya.applyMatrix4(n.matrixWorld);const d=e.ray.origin.distanceTo(ya);return d<e.near||d>e.far?null:{distance:d,point:ya.clone(),object:n}}function Ma(n,t,e,i,s,o,r,a,l,d){n.getVertexPosition(a,ga),n.getVertexPosition(l,va),n.getVertexPosition(d,_a);const c=u1(n,t,e,i,ga,va,_a,Dh);if(c){const h=new q;vi.getBarycoord(Dh,ga,va,_a,h),s&&(c.uv=vi.getInterpolatedAttribute(s,a,l,d,h,new se)),o&&(c.uv1=vi.getInterpolatedAttribute(o,a,l,d,h,new se)),r&&(c.normal=vi.getInterpolatedAttribute(r,a,l,d,h,new q),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const u={a,b:l,c:d,normal:new q,materialIndex:0};vi.getNormal(ga,va,_a,u.normal),c.face=u,c.barycoord=h}return c}class h1 extends Rn{constructor(t=null,e=1,i=1,s,o,r,a,l,d=Cn,c=Cn,h,u){super(null,r,a,l,d,c,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bs=new ro,f1=new se(.5,.5),ba=new q;class Du{constructor(t=new Cs,e=new Cs,i=new Cs,s=new Cs,o=new Cs,r=new Cs){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],d=o[3],c=o[4],h=o[5],u=o[6],f=o[7],g=o[8],_=o[9],p=o[10],m=o[11],b=o[12],A=o[13],M=o[14],w=o[15];if(s[0].setComponents(d-r,f-c,m-g,w-b).normalize(),s[1].setComponents(d+r,f+c,m+g,w+b).normalize(),s[2].setComponents(d+a,f+h,m+_,w+A).normalize(),s[3].setComponents(d-a,f-h,m-_,w-A).normalize(),i)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(d-l,f-u,m-p,w-M).normalize();else if(s[4].setComponents(d-l,f-u,m-p,w-M).normalize(),e===Wi)s[5].setComponents(d+l,f+u,m+p,w+M).normalize();else if(e===Br)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);const e=f1.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class e0 extends Ds{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const pl=new q,ml=new q,Ih=new Ze,lr=new Al,wa=new ro,fc=new q,Nh=new q;class p1 extends an{constructor(t=new nn,e=new e0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)pl.fromBufferAttribute(e,s-1),ml.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=pl.distanceTo(ml);t.setAttribute("lineDistance",new Oe(i,1))}else ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=o,t.ray.intersectsSphere(wa)===!1)return;Ih.copy(s).invert(),lr.copy(t.ray).applyMatrix4(Ih);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,d=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=d){const m=c.getX(_),b=c.getX(_+1),A=Sa(this,t,lr,l,m,b,_);A&&e.push(A)}if(this.isLineLoop){const _=c.getX(g-1),p=c.getX(f),m=Sa(this,t,lr,l,_,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=d){const m=Sa(this,t,lr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=Sa(this,t,lr,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Sa(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(pl.fromBufferAttribute(a,s),ml.fromBufferAttribute(a,o),e.distanceSqToSegment(pl,ml,fc,Nh)>i)return;fc.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(fc);if(!(d<t.near||d>t.far))return{distance:d,point:Nh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Uh=new q,Oh=new q;class m1 extends p1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)Uh.fromBufferAttribute(e,s),Oh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Uh.distanceTo(Oh);t.setAttribute("lineDistance",new Oe(i,1))}else ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class n0 extends Ds{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fh=new Ze,Bd=new Al,Ea=new ro,Ta=new q;class g1 extends an{constructor(t=new nn,e=new n0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=o,t.ray.intersectsSphere(Ea)===!1)return;Fh.copy(s).invert(),Bd.copy(t.ray).applyMatrix4(Fh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,d=i.index,h=i.attributes.position;if(d!==null){const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let g=u,_=f;g<_;g++){const p=d.getX(g);Ta.fromBufferAttribute(h,p),kh(Ta,p,l,s,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=u,_=f;g<_;g++)Ta.fromBufferAttribute(h,g),kh(Ta,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function kh(n,t,e,i,s,o,r){const a=Bd.distanceSqToPoint(n);if(a<e){const l=new q;Bd.closestPointToPoint(n,l),l.applyMatrix4(i);const d=s.ray.origin.distanceTo(l);if(d<s.near||d>s.far)return;o.push({distance:d,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class i0 extends Rn{constructor(t=[],e=to,i,s,o,r,a,l,d,c){super(t,e,i,s,o,r,a,l,d,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zi extends Rn{constructor(t,e,i,s,o,r,a,l,d){super(t,e,i,s,o,r,a,l,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gr extends Rn{constructor(t,e,i=Ki,s,o,r,a=Cn,l=Cn,d,c=gs,h=1){if(c!==gs&&c!==Zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,o,r,a,l,c,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class v1 extends Gr{constructor(t,e=Ki,i=to,s,o,r=Cn,a=Cn,l,d=gs){const c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,s,o,r,a,l,d),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class s0 extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class qn extends nn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],d=[],c=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2));function g(_,p,m,b,A,M,w,L,H,T,x){const S=M/H,B=w/T,F=M/2,V=w/2,G=L/2,U=H+1,z=T+1;let C=0,k=0;const y=new q;for(let D=0;D<z;D++){const P=D*B-V;for(let Y=0;Y<U;Y++){const tt=Y*S-F;y[_]=tt*b,y[p]=P*A,y[m]=G,d.push(y.x,y.y,y.z),y[_]=0,y[p]=0,y[m]=L>0?1:-1,c.push(y.x,y.y,y.z),h.push(Y/H),h.push(1-D/T),C+=1}}for(let D=0;D<T;D++)for(let P=0;P<H;P++){const Y=u+P+U*D,tt=u+P+U*(D+1),lt=u+(P+1)+U*(D+1),Mt=u+(P+1)+U*D;l.push(Y,tt,Mt),l.push(tt,lt,Mt),k+=6}a.addGroup(f,k,x),f+=k,u+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Iu extends nn{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],d=[],c=e/2,h=Math.PI/2*t,u=e,f=2*h+u,g=i*2+o,_=s+1,p=new q,m=new q;for(let b=0;b<=g;b++){let A=0,M=0,w=0,L=0;if(b<=i){const x=b/i,S=x*Math.PI/2;M=-c-t*Math.cos(S),w=t*Math.sin(S),L=-t*Math.cos(S),A=x*h}else if(b<=i+o){const x=(b-i)/o;M=-c+x*e,w=t,L=0,A=h+x*u}else{const x=(b-i-o)/i,S=x*Math.PI/2;M=c+t*Math.sin(S),w=t*Math.cos(S),L=t*Math.sin(S),A=h+u+x*h}const H=Math.max(0,Math.min(1,A/f));let T=0;b===0?T=.5/s:b===g&&(T=-.5/s);for(let x=0;x<=s;x++){const S=x/s,B=S*Math.PI*2,F=Math.sin(B),V=Math.cos(B);m.x=-w*V,m.y=M,m.z=w*F,a.push(m.x,m.y,m.z),p.set(-w*V,L,w*F),p.normalize(),l.push(p.x,p.y,p.z),d.push(S+T,H)}if(b>0){const x=(b-1)*_;for(let S=0;S<s;S++){const B=x+S,F=x+S+1,V=b*_+S,G=b*_+S+1;r.push(B,F,V),r.push(F,G,V)}}}this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Iu(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Cl extends nn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],d=new q,c=new se;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=i+h/e*s;d.x=t*Math.cos(f),d.y=t*Math.sin(f),r.push(d.x,d.y,d.z),a.push(0,0,1),c.x=(r[u]/t+1)/2,c.y=(r[u+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Tn extends nn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const d=this;s=Math.floor(s),o=Math.floor(o);const c=[],h=[],u=[],f=[];let g=0;const _=[],p=i/2;let m=0;b(),r===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(c),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(f,2));function b(){const M=new q,w=new q;let L=0;const H=(e-t)/i;for(let T=0;T<=o;T++){const x=[],S=T/o,B=S*(e-t)+t;for(let F=0;F<=s;F++){const V=F/s,G=V*l+a,U=Math.sin(G),z=Math.cos(G);w.x=B*U,w.y=-S*i+p,w.z=B*z,h.push(w.x,w.y,w.z),M.set(U,H,z).normalize(),u.push(M.x,M.y,M.z),f.push(V,1-S),x.push(g++)}_.push(x)}for(let T=0;T<s;T++)for(let x=0;x<o;x++){const S=_[x][T],B=_[x+1][T],F=_[x+1][T+1],V=_[x][T+1];(t>0||x!==0)&&(c.push(S,B,V),L+=3),(e>0||x!==o-1)&&(c.push(B,F,V),L+=3)}d.addGroup(m,L,0),m+=L}function A(M){const w=g,L=new se,H=new q;let T=0;const x=M===!0?t:e,S=M===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*S,0),u.push(0,S,0),f.push(.5,.5),g++;const B=g;for(let F=0;F<=s;F++){const G=F/s*l+a,U=Math.cos(G),z=Math.sin(G);H.x=x*z,H.y=p*S,H.z=x*U,h.push(H.x,H.y,H.z),u.push(0,S,0),L.x=U*.5+.5,L.y=z*.5*S+.5,f.push(L.x,L.y),g++}for(let F=0;F<s;F++){const V=w+F,G=B+F;M===!0?c.push(G,G+1,V):c.push(G+1,G,V),T+=3}d.addGroup(m,T,M===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rl extends nn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),d(i),c(),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(o.slice(),3)),this.setAttribute("uv",new Oe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const A=new q,M=new q,w=new q;for(let L=0;L<e.length;L+=3)f(e[L+0],A),f(e[L+1],M),f(e[L+2],w),l(A,M,w,b)}function l(b,A,M,w){const L=w+1,H=[];for(let T=0;T<=L;T++){H[T]=[];const x=b.clone().lerp(M,T/L),S=A.clone().lerp(M,T/L),B=L-T;for(let F=0;F<=B;F++)F===0&&T===L?H[T][F]=x:H[T][F]=x.clone().lerp(S,F/B)}for(let T=0;T<L;T++)for(let x=0;x<2*(L-T)-1;x++){const S=Math.floor(x/2);x%2===0?(u(H[T][S+1]),u(H[T+1][S]),u(H[T][S])):(u(H[T][S+1]),u(H[T+1][S+1]),u(H[T+1][S]))}}function d(b){const A=new q;for(let M=0;M<o.length;M+=3)A.x=o[M+0],A.y=o[M+1],A.z=o[M+2],A.normalize().multiplyScalar(b),o[M+0]=A.x,o[M+1]=A.y,o[M+2]=A.z}function c(){const b=new q;for(let A=0;A<o.length;A+=3){b.x=o[A+0],b.y=o[A+1],b.z=o[A+2];const M=p(b)/2/Math.PI+.5,w=m(b)/Math.PI+.5;r.push(M,1-w)}g(),h()}function h(){for(let b=0;b<r.length;b+=6){const A=r[b+0],M=r[b+2],w=r[b+4],L=Math.max(A,M,w),H=Math.min(A,M,w);L>.9&&H<.1&&(A<.2&&(r[b+0]+=1),M<.2&&(r[b+2]+=1),w<.2&&(r[b+4]+=1))}}function u(b){o.push(b.x,b.y,b.z)}function f(b,A){const M=b*3;A.x=t[M+0],A.y=t[M+1],A.z=t[M+2]}function g(){const b=new q,A=new q,M=new q,w=new q,L=new se,H=new se,T=new se;for(let x=0,S=0;x<o.length;x+=9,S+=6){b.set(o[x+0],o[x+1],o[x+2]),A.set(o[x+3],o[x+4],o[x+5]),M.set(o[x+6],o[x+7],o[x+8]),L.set(r[S+0],r[S+1]),H.set(r[S+2],r[S+3]),T.set(r[S+4],r[S+5]),w.copy(b).add(A).add(M).divideScalar(3);const B=p(w);_(L,S+0,b,B),_(H,S+2,A,B),_(T,S+4,M,B)}}function _(b,A,M,w){w<0&&b.x===1&&(r[A]=b.x-1),M.x===0&&M.z===0&&(r[A]=w/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.vertices,t.indices,t.radius,t.detail)}}class Nu extends Rl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Nu(t.radius,t.detail)}}class Uu extends Rl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Uu(t.radius,t.detail)}}class Ri extends nn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),d=a+1,c=l+1,h=t/a,u=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<c;m++){const b=m*u-r;for(let A=0;A<d;A++){const M=A*h-o;g.push(M,-b,0),_.push(0,0,1),p.push(A/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){const A=b+d*m,M=b+d*(m+1),w=b+1+d*(m+1),L=b+1+d*m;f.push(A,M,L),f.push(M,w,L)}this.setIndex(f),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ou extends nn{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],d=[],c=[];let h=t;const u=(e-t)/s,f=new q,g=new se;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const m=o+p/i*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),d.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}h+=u}for(let _=0;_<s;_++){const p=_*(i+1);for(let m=0;m<i;m++){const b=m+p,A=b,M=b+i+1,w=b+i+2,L=b+1;a.push(A,M,L),a.push(M,w,L)}}this.setIndex(a),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Gi extends nn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let d=0;const c=[],h=new q,u=new q,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const b=[],A=m/i,M=r+A*a,w=t*Math.cos(M),L=Math.sqrt(t*t-w*w);let H=0;m===0&&r===0?H=.5/e:m===i&&l===Math.PI&&(H=-.5/e);for(let T=0;T<=e;T++){const x=T/e,S=s+x*o;h.x=-L*Math.cos(S),h.y=w,h.z=L*Math.sin(S),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),p.push(x+H,1-A),b.push(d++)}c.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){const A=c[m][b+1],M=c[m][b],w=c[m+1][b],L=c[m+1][b+1];(m!==0||r>0)&&f.push(A,M,L),(m!==i-1||l<Math.PI)&&f.push(M,w,L)}this.setIndex(f),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wi extends nn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],d=[],c=[],h=[],u=new q,f=new q,g=new q;for(let _=0;_<=i;_++){const p=r+_/i*a;for(let m=0;m<=s;m++){const b=m/s*o;f.x=(t+e*Math.cos(p))*Math.cos(b),f.y=(t+e*Math.cos(p))*Math.sin(b),f.z=e*Math.sin(p),d.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),g.subVectors(f,u).normalize(),c.push(g.x,g.y,g.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const m=(s+1)*_+p-1,b=(s+1)*(_-1)+p-1,A=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(m,b,M),l.push(b,A,M)}this.setIndex(l),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class _1 extends nn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new q,o=new q;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let d=0,c=l.length;d<c;++d){const h=l[d],u=h.start,f=h.count;for(let g=u,_=u+f;g<_;g+=3)for(let p=0;p<3;p++){const m=a.getX(g+p),b=a.getX(g+(p+1)%3);s.fromBufferAttribute(r,m),o.fromBufferAttribute(r,b),Bh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let d=0;d<3;d++){const c=3*a+d,h=3*a+(d+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,h),Bh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new Oe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Bh(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Wo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(zh(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(zh(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function $n(n){const t={};for(let e=0;e<n.length;e++){const i=Wo(n[e]);for(const s in i)t[s]=i[s]}return t}function zh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function x1(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function o0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}const no={clone:Wo,merge:$n};var y1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y1,this.fragmentShader=M1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wo(t.uniforms),this.uniformsGroups=x1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[i].value=new we().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class r0 extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _i extends Ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kd,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class b1 extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class w1 extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const pc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Hh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Hh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Hh(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class S1{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,l;const d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,o===!1&&s.onStart!==void 0&&s.onStart(c,r,a),o=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return d.push(c,h),this},this.removeHandler=function(c){const h=d.indexOf(c);return h!==-1&&d.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=d.length;h<u;h+=2){const f=d[h],g=d[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const E1=new S1;class Fu{constructor(t){this.manager=t!==void 0?t:E1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Fu.DEFAULT_MATERIAL_NAME="__DEFAULT";const Eo=new WeakMap;class T1 extends Fu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=pc.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let h=Eo.get(r);h===void 0&&(h=[],Eo.set(r,h)),h.push({onLoad:e,onError:s})}return r}const a=zr("img");function l(){c(),e&&e(this);const h=Eo.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}Eo.delete(this),o.manager.itemEnd(t)}function d(h){c(),s&&s(h),pc.remove(`image:${t}`);const u=Eo.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(h)}Eo.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",d,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",d,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pc.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class A1 extends Fu{constructor(t){super(t)}load(t,e,i,s){const o=new Rn,r=new T1(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class Ll extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class C1 extends Ll{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const mc=new Ze,Gh=new q,Vh=new q;class ku{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Du,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gh),Vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(mc,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,d=s?s.y/o.y:0;t.coordinateSystem===Br||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+d,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+d,0,0,.5,.5,0,0,0,1),e.multiply(mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Aa=new q,Ca=new qo,Oi=new q;let a0=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ca,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ca,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Aa,Ca,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ca,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Ts=new q,$h=new se,Wh=new se;class Zn extends a0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Wh),e.subVectors(Wh,$h)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ar*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,d=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/d,s*=r.width/l,i*=r.height/d}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class R1 extends ku{constructor(){super(new Zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Vo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class l0 extends Ll{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new R1}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class L1 extends ku{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}}class Pl extends Ll{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new L1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Dl extends a0{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,r=o+d*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class P1 extends ku{constructor(){super(new Dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xh extends Ll{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new P1}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class D1 extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const To=-90,Ao=1;class I1 extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zn(To,Ao,t,e);s.layers=this.layers,this.add(s);const o=new Zn(To,Ao,t,e);o.layers=this.layers,this.add(o);const r=new Zn(To,Ao,t,e);r.layers=this.layers,this.add(r);const a=new Zn(To,Ao,t,e);a.layers=this.layers,this.add(a);const l=new Zn(To,Ao,t,e);l.layers=this.layers,this.add(l);const d=new Zn(To,Ao,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const d of e)this.remove(d);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,d,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class N1 extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class U1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=O1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function O1(){this._document.hidden===!1&&this.reset()}class zd extends Qp{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const qh=new Ze;class F1{constructor(t,e,i=0,s=1/0){this.ray=new Al(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Pu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):He("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qh),this}intersectObject(t,e=!0,i=[]){return Hd(t,this,i,e),i.sort(Yh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Hd(t[s],this,i,e);return i.sort(Yh),i}}function Yh(n,t){return n.distance-t.distance}function Hd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Hd(o[r],t,e,!0)}}class c0{static{c0.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}}const Kh=new q,Ra=new q,Co=new q,Ro=new q,gc=new q,k1=new q,B1=new q;class z1{constructor(t=new q,e=new q){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Kh.subVectors(t,this.start),Ra.subVectors(this.end,this.start);const i=Ra.dot(Ra);if(i===0)return 0;let o=Ra.dot(Kh)/i;return e&&(o=Ce(o,0,1)),o}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=k1,i=B1){const s=10000000000000001e-32;let o,r;const a=this.start,l=t.start,d=this.end,c=t.end;Co.subVectors(d,a),Ro.subVectors(c,l),gc.subVectors(a,l);const h=Co.dot(Co),u=Ro.dot(Ro),f=Ro.dot(gc);if(h<=s&&u<=s)return e.copy(a),i.copy(l),e.sub(i),e.dot(e);if(h<=s)o=0,r=f/u,r=Ce(r,0,1);else{const g=Co.dot(gc);if(u<=s)r=0,o=Ce(-g/h,0,1);else{const _=Co.dot(Ro),p=h*u-_*_;p!==0?o=Ce((_*f-g*u)/p,0,1):o=0,r=(_*o+f)/u,r<0?(r=0,o=Ce(-g/h,0,1)):r>1&&(r=1,o=Ce((_-g)/h,0,1))}}return e.copy(a).addScaledVector(Co,o),i.copy(l).addScaledVector(Ro,r),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Zh(n,t,e,i){const s=H1(i);switch(e){case $p:return n*t;case Xp:return n*t/s.components*s.byteLength;case Su:return n*t/s.components*s.byteLength;case eo:return n*t*2/s.components*s.byteLength;case Eu:return n*t*2/s.components*s.byteLength;case Wp:return n*t*3/s.components*s.byteLength;case Ti:return n*t*4/s.components*s.byteLength;case Tu:return n*t*4/s.components*s.byteLength;case ja:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qa:case tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cd:case ud:return Math.max(n,16)*Math.max(t,8)/4;case ld:case dd:return Math.max(n,8)*Math.max(t,8)/2;case hd:case fd:case md:case gd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case pd:case ll:case vd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _d:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xd:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yd:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Md:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bd:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wd:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sd:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ed:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Td:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ad:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Cd:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Rd:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ld:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Pd:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Dd:case Id:case Nd:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ud:case Od:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cl:case Fd:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H1(n){switch(n){case li:case zp:return{byteLength:1,components:1};case Fr:case Hp:case kn:return{byteLength:2,components:1};case bu:case wu:return{byteLength:2,components:4};case Ki:case Mu:case $i:return{byteLength:4,components:1};case Gp:case Vp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pu}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function d0(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function G1(n){const t=new WeakMap;function e(a,l){const d=a.array,c=a.usage,h=d.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,d,c),a.onUploadCallback();let f;if(d instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=n.HALF_FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=n.SHORT;else if(d instanceof Uint32Array)f=n.UNSIGNED_INT;else if(d instanceof Int32Array)f=n.INT;else if(d instanceof Int8Array)f=n.BYTE;else if(d instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,d){const c=l.array,h=l.updateRanges;if(n.bindBuffer(d,a),h.length===0)n.bufferSubData(d,0,c);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];n.bufferSubData(d,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const d=t.get(a);if(d===void 0)t.set(a,e(a,l));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,a,l),d.version=a.version}}return{get:s,remove:o,update:r}}var V1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,W1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Z1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,J1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ev=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,iv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xv="gl_FragColor = linearToOutputTexel( gl_FragColor );",yv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Uv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ov=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$v=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wv=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,x_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,A_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,C_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,R_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,P_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,I_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const V_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Z_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,J_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ix=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ax=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ux=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,px=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Re={alphahash_fragment:V1,alphahash_pars_fragment:$1,alphamap_fragment:W1,alphamap_pars_fragment:X1,alphatest_fragment:q1,alphatest_pars_fragment:Y1,aomap_fragment:K1,aomap_pars_fragment:Z1,batching_pars_vertex:j1,batching_vertex:J1,begin_vertex:Q1,beginnormal_vertex:tv,bsdfs:ev,iridescence_fragment:nv,bumpmap_pars_fragment:iv,clipping_planes_fragment:sv,clipping_planes_pars_fragment:ov,clipping_planes_pars_vertex:rv,clipping_planes_vertex:av,color_fragment:lv,color_pars_fragment:cv,color_pars_vertex:dv,color_vertex:uv,common:hv,cube_uv_reflection_fragment:fv,defaultnormal_vertex:pv,displacementmap_pars_vertex:mv,displacementmap_vertex:gv,emissivemap_fragment:vv,emissivemap_pars_fragment:_v,colorspace_fragment:xv,colorspace_pars_fragment:yv,envmap_fragment:Mv,envmap_common_pars_fragment:bv,envmap_pars_fragment:wv,envmap_pars_vertex:Sv,envmap_physical_pars_fragment:Uv,envmap_vertex:Ev,fog_vertex:Tv,fog_pars_vertex:Av,fog_fragment:Cv,fog_pars_fragment:Rv,gradientmap_pars_fragment:Lv,lightmap_pars_fragment:Pv,lights_lambert_fragment:Dv,lights_lambert_pars_fragment:Iv,lights_pars_begin:Nv,lights_toon_fragment:Ov,lights_toon_pars_fragment:Fv,lights_phong_fragment:kv,lights_phong_pars_fragment:Bv,lights_physical_fragment:zv,lights_physical_pars_fragment:Hv,lights_fragment_begin:Gv,lights_fragment_maps:Vv,lights_fragment_end:$v,lightprobes_pars_fragment:Wv,logdepthbuf_fragment:Xv,logdepthbuf_pars_fragment:qv,logdepthbuf_pars_vertex:Yv,logdepthbuf_vertex:Kv,map_fragment:Zv,map_pars_fragment:jv,map_particle_fragment:Jv,map_particle_pars_fragment:Qv,metalnessmap_fragment:t_,metalnessmap_pars_fragment:e_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:o_,morphtarget_vertex:r_,normal_fragment_begin:a_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:d_,normal_vertex:u_,normalmap_pars_fragment:h_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:v_,packing:__,premultiplied_alpha_fragment:x_,project_vertex:y_,dithering_fragment:M_,dithering_pars_fragment:b_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:S_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:T_,shadowmap_vertex:A_,shadowmask_pars_fragment:C_,skinbase_vertex:R_,skinning_pars_vertex:L_,skinning_vertex:P_,skinnormal_vertex:D_,specularmap_fragment:I_,specularmap_pars_fragment:N_,tonemapping_fragment:U_,tonemapping_pars_fragment:O_,transmission_fragment:F_,transmission_pars_fragment:k_,uv_pars_fragment:B_,uv_pars_vertex:z_,uv_vertex:H_,worldpos_vertex:G_,background_vert:V_,background_frag:$_,backgroundCube_vert:W_,backgroundCube_frag:X_,cube_vert:q_,cube_frag:Y_,depth_vert:K_,depth_frag:Z_,distance_vert:j_,distance_frag:J_,equirect_vert:Q_,equirect_frag:tx,linedashed_vert:ex,linedashed_frag:nx,meshbasic_vert:ix,meshbasic_frag:sx,meshlambert_vert:ox,meshlambert_frag:rx,meshmatcap_vert:ax,meshmatcap_frag:lx,meshnormal_vert:cx,meshnormal_frag:dx,meshphong_vert:ux,meshphong_frag:hx,meshphysical_vert:fx,meshphysical_frag:px,meshtoon_vert:mx,meshtoon_frag:gx,points_vert:vx,points_frag:_x,shadow_vert:xx,shadow_frag:yx,sprite_vert:Mx,sprite_frag:bx},$t={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new q},probesMax:{value:new q},probesResolution:{value:new q}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},jn={basic:{uniforms:$n([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:$n([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:$n([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:$n([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:$n([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:$n([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:$n([$t.points,$t.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:$n([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:$n([$t.common,$t.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:$n([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:$n([$t.sprite,$t.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:$n([$t.common,$t.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:$n([$t.lights,$t.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};jn.physical={uniforms:$n([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};const La={r:0,b:0,g:0},wx=new Ze,u0=new we;u0.set(-1,0,0,0,1,0,0,0,1);function Sx(n,t,e,i,s,o){const r=new Xt(0);let a=s===!0?0:1,l,d,c=null,h=0,u=null;function f(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){const M=b.backgroundBlurriness>0;A=t.get(A,M)}return A}function g(b){let A=!1;const M=f(b);M===null?p(r,a):M&&M.isColor&&(p(M,1),A=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,A){const M=f(A);M&&(M.isCubeTexture||M.mapping===Tl)?(d===void 0&&(d=new re(new qn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Wo(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,L,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=M,d.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(u0),d.material.toneMapped=ke.getTransfer(M.colorSpace)!==We,(c!==M||h!==M.version||u!==n.toneMapping)&&(d.material.needsUpdate=!0,c=M,h=M.version,u=n.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new re(new Ri(2,2),new fn({name:"BackgroundMaterial",uniforms:Wo(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ke.getTransfer(M.colorSpace)!==We,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,A){b.getRGB(La,o0(n)),e.buffers.color.setClear(La.r,La.g,La.b,A,o)}function m(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,A=1){r.set(b),a=A,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(r,a)},render:g,addToRenderList:_,dispose:m}}function Ex(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function a(B,F,V,G,U){let z=!1;const C=h(B,G,V,F);o!==C&&(o=C,d(o.object)),z=f(B,G,V,U),z&&g(B,G,V,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,M(B,F,V,G),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function d(B){return n.bindVertexArray(B)}function c(B){return n.deleteVertexArray(B)}function h(B,F,V,G){const U=G.wireframe===!0;let z=i[F.id];z===void 0&&(z={},i[F.id]=z);const C=B.isInstancedMesh===!0?B.id:0;let k=z[C];k===void 0&&(k={},z[C]=k);let y=k[V.id];y===void 0&&(y={},k[V.id]=y);let D=y[U];return D===void 0&&(D=u(l()),y[U]=D),D}function u(B){const F=[],V=[],G=[];for(let U=0;U<e;U++)F[U]=0,V[U]=0,G[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:G,object:B,attributes:{},index:null}}function f(B,F,V,G){const U=o.attributes,z=F.attributes;let C=0;const k=V.getAttributes();for(const y in k)if(k[y].location>=0){const P=U[y];let Y=z[y];if(Y===void 0&&(y==="instanceMatrix"&&B.instanceMatrix&&(Y=B.instanceMatrix),y==="instanceColor"&&B.instanceColor&&(Y=B.instanceColor)),P===void 0||P.attribute!==Y||Y&&P.data!==Y.data)return!0;C++}return o.attributesNum!==C||o.index!==G}function g(B,F,V,G){const U={},z=F.attributes;let C=0;const k=V.getAttributes();for(const y in k)if(k[y].location>=0){let P=z[y];P===void 0&&(y==="instanceMatrix"&&B.instanceMatrix&&(P=B.instanceMatrix),y==="instanceColor"&&B.instanceColor&&(P=B.instanceColor));const Y={};Y.attribute=P,P&&P.data&&(Y.data=P.data),U[y]=Y,C++}o.attributes=U,o.attributesNum=C,o.index=G}function _(){const B=o.newAttributes;for(let F=0,V=B.length;F<V;F++)B[F]=0}function p(B){m(B,0)}function m(B,F){const V=o.newAttributes,G=o.enabledAttributes,U=o.attributeDivisors;V[B]=1,G[B]===0&&(n.enableVertexAttribArray(B),G[B]=1),U[B]!==F&&(n.vertexAttribDivisor(B,F),U[B]=F)}function b(){const B=o.newAttributes,F=o.enabledAttributes;for(let V=0,G=F.length;V<G;V++)F[V]!==B[V]&&(n.disableVertexAttribArray(V),F[V]=0)}function A(B,F,V,G,U,z,C){C===!0?n.vertexAttribIPointer(B,F,V,U,z):n.vertexAttribPointer(B,F,V,G,U,z)}function M(B,F,V,G){_();const U=G.attributes,z=V.getAttributes(),C=F.defaultAttributeValues;for(const k in z){const y=z[k];if(y.location>=0){let D=U[k];if(D===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&(D=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&(D=B.instanceColor)),D!==void 0){const P=D.normalized,Y=D.itemSize,tt=t.get(D);if(tt===void 0)continue;const lt=tt.buffer,Mt=tt.type,Lt=tt.bytesPerElement,X=Mt===n.INT||Mt===n.UNSIGNED_INT||D.gpuType===Mu;if(D.isInterleavedBufferAttribute){const Q=D.data,At=Q.stride,Wt=D.offset;if(Q.isInstancedInterleavedBuffer){for(let dt=0;dt<y.locationSize;dt++)m(y.location+dt,Q.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let dt=0;dt<y.locationSize;dt++)p(y.location+dt);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let dt=0;dt<y.locationSize;dt++)A(y.location+dt,Y/y.locationSize,Mt,P,At*Lt,(Wt+Y/y.locationSize*dt)*Lt,X)}else{if(D.isInstancedBufferAttribute){for(let Q=0;Q<y.locationSize;Q++)m(y.location+Q,D.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Q=0;Q<y.locationSize;Q++)p(y.location+Q);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Q=0;Q<y.locationSize;Q++)A(y.location+Q,Y/y.locationSize,Mt,P,Y*Lt,Y/y.locationSize*Q*Lt,X)}}else if(C!==void 0){const P=C[k];if(P!==void 0)switch(P.length){case 2:n.vertexAttrib2fv(y.location,P);break;case 3:n.vertexAttrib3fv(y.location,P);break;case 4:n.vertexAttrib4fv(y.location,P);break;default:n.vertexAttrib1fv(y.location,P)}}}}b()}function w(){x();for(const B in i){const F=i[B];for(const V in F){const G=F[V];for(const U in G){const z=G[U];for(const C in z)c(z[C].object),delete z[C];delete G[U]}}delete i[B]}}function L(B){if(i[B.id]===void 0)return;const F=i[B.id];for(const V in F){const G=F[V];for(const U in G){const z=G[U];for(const C in z)c(z[C].object),delete z[C];delete G[U]}}delete i[B.id]}function H(B){for(const F in i){const V=i[F];for(const G in V){const U=V[G];if(U[B.id]===void 0)continue;const z=U[B.id];for(const C in z)c(z[C].object),delete z[C];delete U[B.id]}}}function T(B){for(const F in i){const V=i[F],G=B.isInstancedMesh===!0?B.id:0,U=V[G];if(U!==void 0){for(const z in U){const C=U[z];for(const k in C)c(C[k].object),delete C[k];delete U[z]}delete V[G],Object.keys(V).length===0&&delete i[F]}}}function x(){S(),r=!0,o!==s&&(o=s,d(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:x,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:L,releaseStatesOfObject:T,releaseStatesOfProgram:H,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function Tx(n,t,e){let i;function s(l){i=l}function o(l,d){n.drawArrays(i,l,d),e.update(d,i,1)}function r(l,d,c){c!==0&&(n.drawArraysInstanced(i,l,d,c),e.update(d,i,c))}function a(l,d,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,c);let u=0;for(let f=0;f<c;f++)u+=d[f];e.update(u,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Ax(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const H=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(H){return!(H!==Ti&&i.convert(H)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(H){const T=H===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(H!==li&&H!==$i&&!T&&i.convert(H)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(H){if(H==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";H="mediump"}return H==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const c=l(d);c!==d&&(ge("WebGLRenderer:",d,"not supported, using",c,"instead."),d=c);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:M,maxSamples:w,samples:L}}function Cx(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new Cs,a=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||o&&!p)o?c(null):d();else{const b=o?0:i,A=b*4;let M=m.clippingState||null;l.value=M,M=c(g,u,A,f);for(let w=0;w!==A;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function d(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,u,f,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,M=f;A!==_;++A,M+=4)r.copy(h[A]).applyMatrix4(b,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const Fo=4,Rx=6,Lx=20,Px=256,cr=new Dl,jh=new Xt;let vc=null,_c=0,xc=0,yc=!1;const Dx=new q,zs=new q;class Jh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=Dx}=o;vc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(vc,_c,xc),this._renderer.xr.enabled=yc,t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===to||t.mapping===Go?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:kn,format:Ti,colorSpace:dl,depthBuffer:!1},s=Qh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qh(t,e,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ix(o)),this._blurMaterial=Ux(o,t,e),this._ggxMaterial=Nx(o,t,e)}return s}_compileMaterial(t){const e=new re(new nn,t);this._renderer.compile(e,cr)}_sceneToCubeUV(t,e,i,s,o){const l=new Zn(90,1,e,i),d=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(jh),h.toneMapping=Yi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new re(new qn,new ci({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let m=!1;const b=t.background;b?b.isColor&&(p.color.copy(b),t.background=null,m=!0):(p.color.copy(jh),m=!0);for(let A=0;A<6;A++){const M=A%3;M===0?(l.up.set(0,d[A],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[A],o.y,o.z)):M===1?(l.up.set(0,0,d[A]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[A],o.z)):(l.up.set(0,d[A],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[A]));const w=this._cubeSize;Lo(s,M*w,A>2?w:0,w,w),h.setRenderTarget(s),m&&h.render(_,l),h.render(t,l)}h.toneMapping=f,h.autoClear=u,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===to||t.mapping===Go;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tf());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Lo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,cr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,d=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),h=Math.sqrt(d*d-c*c),u=d*1.25,f=h*u,{_lodMax:g}=this,_=this._sizeLods[i],p=3*_*(i>g-Fo?i-g+Fo:0),m=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Lo(o,p,m,3*_,2*_),s.setRenderTarget(o),s.render(a,cr),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=g-i,Lo(t,p,m,3*_,2*_),s.setRenderTarget(t),s.render(a,cr)}_blur(t,e,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,r),this._blurPass(o,t,i,i,r)}_blurPass(t,e,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const d=a.uniforms;d.envMap.value=t.texture,d.sigma.value=o,d.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],h=3*c*(s>this._lodMax-Fo?s-this._lodMax+Fo:0),u=4*(this._cubeSize-c);Lo(e,h,u,3*c,2*c),r.setRenderTarget(e),r.render(l,cr)}}function Ix(n){const t=[],e=[];let i=n;const s=n-Fo+1+Rx;for(let o=0;o<s;o++){const r=Math.pow(2,i);t.push(r);const a=1/(r-2),l=-a,d=1+a,c=[l,l,d,l,d,d,l,l,d,d,l,d],h=6,u=6,f=3,g=new Float32Array(f*u*h),_=new Float32Array(f*u*h);for(let m=0;m<h;m++){const b=m%3*2/3-1,A=m>2?0:-1,M=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];g.set(M,f*u*m);for(let w=0;w<u;w++){const L=c[w*2]*2-1,H=c[w*2+1]*2-1;m===0?zs.set(1,H,L):m===1?zs.set(-L,1,-H):m===2?zs.set(-L,H,1):m===3?zs.set(-1,H,-L):m===4?zs.set(-L,-1,H):zs.set(L,H,-1),zs.toArray(_,(m*u+w)*f)}}const p=new nn;p.setAttribute("position",new Fn(g,f)),p.setAttribute("outputDirection",new Fn(_,f)),e.push(new re(p,null)),i>Fo&&i--}return{lodMeshes:e,sizeLods:t}}function Qh(n,t,e){const i=new Ln(n,t,e);return i.texture.mapping=Tl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Nx(n,t,e){return new fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Px,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Il(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ux(n,t,e){return new fn({name:"SphericalGaussianBlur",defines:{SAMPLES:Lx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Il(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function tf(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function ef(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Il(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class h0 extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new i0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new qn(5,5,5),o=new fn({name:"CubemapFromEquirect",uniforms:Wo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:qi});o.uniforms.tEquirect.value=e;const r=new re(s,o),a=e.minFilter;return e.minFilter===Ks&&(e.minFilter=Mn),new I1(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}function Ox(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?r(u):o(u)}function o(u){if(u&&u.isTexture){const f=u.mapping;if(f===Gl||f===Vl)if(t.has(u)){const g=t.get(u).texture;return a(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new h0(g.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",d),a(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){const f=u.mapping,g=f===Gl||f===Vl,_=f===to||f===Go;if(g||_){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Jh(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const b=u.image;return g&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new Jh(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function a(u,f){return f===Gl?u.mapping=to:f===Vl&&(u.mapping=Go),u}function l(u){let f=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function d(u){const f=u.target;f.removeEventListener("dispose",d);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Fx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Bo("WebGLRenderer: "+i+" extension not supported."),s}}}function kx(n,t,e,i){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)t.update(u[f],n.ARRAY_BUFFER)}function d(h){const u=[],f=h.index,g=h.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const b=f.array;_=f.version;for(let A=0,M=b.length;A<M;A+=3){const w=b[A+0],L=b[A+1],H=b[A+2];u.push(w,L,L,H,H,w)}}else{const b=g.array;_=g.version;for(let A=0,M=b.length/3-1;A<M;A+=3){const w=A+0,L=A+1,H=A+2;u.push(w,L,L,H,H,w)}}const p=new(g.count>=65535?Jp:jp)(u,1);p.version=_;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function c(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&d(h)}else d(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function Bx(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,u){n.drawElements(i,u,o,h*r),e.update(u,i,1)}function d(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,o,h*r,f),e.update(u,i,f))}function c(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,h,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=d,this.renderMultiDraw=c}function zx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:He("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Hx(n,t,e){const i=new WeakMap,s=new Je;function o(r,a,l){const d=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let x=function(){H.dispose(),i.delete(a),a.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let A=0;f===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let M=a.attributes.position.count*A,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const L=new Float32Array(M*w*4*h),H=new Kp(L,M,w,h);H.type=$i,H.needsUpdate=!0;const T=A*4;for(let S=0;S<h;S++){const B=p[S],F=m[S],V=b[S],G=M*w*4*S;for(let U=0;U<B.count;U++){const z=U*T;f===!0&&(s.fromBufferAttribute(B,U),L[G+z+0]=s.x,L[G+z+1]=s.y,L[G+z+2]=s.z,L[G+z+3]=0),g===!0&&(s.fromBufferAttribute(F,U),L[G+z+4]=s.x,L[G+z+5]=s.y,L[G+z+6]=s.z,L[G+z+7]=0),_===!0&&(s.fromBufferAttribute(V,U),L[G+z+8]=s.x,L[G+z+9]=s.y,L[G+z+10]=s.z,L[G+z+11]=V.itemSize===4?s.w:1)}}u={count:h,texture:H,size:new se(M,w)},i.set(a,u),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<d.length;_++)f+=d[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",d)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function Gx(n,t,e,i,s){let o=new WeakMap;function r(d){const c=s.render.frame,h=d.geometry,u=t.get(d,h);if(o.get(u)!==c&&(t.update(u),o.set(u,c)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),o.get(d)!==c&&(e.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,n.ARRAY_BUFFER),o.set(d,c))),d.isSkinnedMesh){const f=d.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return u}function a(){o=new WeakMap}function l(d){const c=d.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Vx={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[El]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[yu]:"NEUTRAL_TONE_MAPPING",[_u]:"CUSTOM_TONE_MAPPING"};function $x(n,t,e,i,s,o){const r=new Ln(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const d=new nn;d.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Oe([0,2,0,0,2,0],2));const c=new r0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new re(d,c),u=new Dl(-1,1,1,-1,0,1);let f=null,g=null,_=!1,p,m=null,b=[],A=!1;this.setSize=function(M,w){r.setSize(M,w),a!==null&&a.setSize(M,w),l!==null&&l.setSize(M,w);for(let L=0;L<b.length;L++){const H=b[L];H.setSize&&H.setSize(M,w)}},this.setEffects=function(M){b=M,A=b.length>0&&b[0].isRenderPass===!0;const w=r.width,L=r.height;b.length>0&&a===null&&(a=new Ln(w,L,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(w,L,{type:kn,depthBuffer:!1,stencilBuffer:!1}));for(let H=0;H<b.length;H++){const T=b[H];T.setSize&&T.setSize(w,L)}},this.begin=function(M,w){if(_||M.toneMapping===Yi&&b.length===0)return!1;if(m=w,w!==null){const L=w.width,H=w.height;(r.width!==L||r.height!==H)&&this.setSize(L,H)}return A===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=Yi,!0},this.hasRenderPass=function(){return A},this.end=function(M,w){M.toneMapping=p,_=!0;let L=r,H=a;for(let T=0;T<b.length;T++){const x=b[T];x.enabled!==!1&&(x.render(M,H,L,w),x.needsSwap!==!1&&(L=H,H=H===a?l:a))}if(f!==M.outputColorSpace||g!==M.toneMapping){f=M.outputColorSpace,g=M.toneMapping,c.defines={},ke.getTransfer(f)===We&&(c.defines.SRGB_TRANSFER="");const T=Vx[g];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(m),M.render(h,u),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),d.dispose(),c.dispose()}}const f0=new Rn,Gd=new Gr(1,1),p0=new Kp,m0=new Zg,g0=new i0,nf=[],sf=[],of=new Float32Array(16),rf=new Float32Array(9),af=new Float32Array(4);function Yo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=nf[s];if(o===void 0&&(o=new Float32Array(s),nf[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Nl(n,t){let e=sf[t];e===void 0&&(e=new Int32Array(t),sf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Wx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function qx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function Kx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;af.set(i),n.uniformMatrix2fv(this.addr,!1,af),_n(e,i)}}function Zx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;rf.set(i),n.uniformMatrix3fv(this.addr,!1,rf),_n(e,i)}}function jx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;of.set(i),n.uniformMatrix4fv(this.addr,!1,of),_n(e,i)}}function Jx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Qx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function ty(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function ey(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function ny(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function iy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function sy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function oy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function ry(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Gd.compareFunction=e.isReversedDepthBuffer()?Cu:Au,o=Gd):o=f0,e.setTexture2D(t||o,s)}function ay(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||m0,s)}function ly(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||g0,s)}function cy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||p0,s)}function dy(n){switch(n){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Kx;case 35675:return Zx;case 35676:return jx;case 5124:case 35670:return Jx;case 35667:case 35671:return Qx;case 35668:case 35672:return ty;case 35669:case 35673:return ey;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}function uy(n,t){n.uniform1fv(this.addr,t)}function hy(n,t){const e=Yo(t,this.size,2);n.uniform2fv(this.addr,e)}function fy(n,t){const e=Yo(t,this.size,3);n.uniform3fv(this.addr,e)}function py(n,t){const e=Yo(t,this.size,4);n.uniform4fv(this.addr,e)}function my(n,t){const e=Yo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function gy(n,t){const e=Yo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vy(n,t){const e=Yo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _y(n,t){n.uniform1iv(this.addr,t)}function xy(n,t){n.uniform2iv(this.addr,t)}function yy(n,t){n.uniform3iv(this.addr,t)}function My(n,t){n.uniform4iv(this.addr,t)}function by(n,t){n.uniform1uiv(this.addr,t)}function wy(n,t){n.uniform2uiv(this.addr,t)}function Sy(n,t){n.uniform3uiv(this.addr,t)}function Ey(n,t){n.uniform4uiv(this.addr,t)}function Ty(n,t,e){const i=this.cache,s=t.length,o=Nl(e,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Gd:r=f0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function Ay(n,t,e){const i=this.cache,s=t.length,o=Nl(e,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||m0,o[r])}function Cy(n,t,e){const i=this.cache,s=t.length,o=Nl(e,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||g0,o[r])}function Ry(n,t,e){const i=this.cache,s=t.length,o=Nl(e,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||p0,o[r])}function Ly(n){switch(n){case 5126:return uy;case 35664:return hy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return vy;case 5124:case 35670:return _y;case 35667:case 35671:return xy;case 35668:case 35672:return yy;case 35669:case 35673:return My;case 5125:return by;case 36294:return wy;case 36295:return Sy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Ry}}class Py{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dy(e.type)}}class Dy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ly(e.type)}}class Iy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Mc=/(\w+)(\])?(\[|\.)?/g;function lf(n,t){n.seq.push(t),n.map[t.id]=t}function Ny(n,t,e){const i=n.name,s=i.length;for(Mc.lastIndex=0;;){const o=Mc.exec(i),r=Mc.lastIndex;let a=o[1];const l=o[2]==="]",d=o[3];if(l&&(a=a|0),d===void 0||d==="["&&r+2===s){lf(e,d===void 0?new Py(a,n,t):new Dy(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Iy(a),lf(e,h)),e=h}}}class el{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Ny(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function cf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Uy=37297;let Oy=0;function Fy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const df=new we;function ky(n){ke._getMatrix(df,ke.workingColorSpace,n);const t=`mat3( ${df.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(n)){case ul:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function uf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Fy(n.getShaderSource(t),a)}else return o}function By(n,t){const e=ky(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const zy={[mu]:"Linear",[gu]:"Reinhard",[vu]:"Cineon",[El]:"ACESFilmic",[xu]:"AgX",[yu]:"Neutral",[_u]:"Custom"};function Hy(n,t){const e=zy[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Pa=new q;function Gy(){ke.getLuminanceCoefficients(Pa);const n=Pa.x.toFixed(4),t=Pa.y.toFixed(4),e=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function $y(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function br(n){return n!==""}function hf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ff(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vd(n){return n.replace(Xy,Yy)}const qy=new Map;function Yy(n,t){let e=Re[t];if(e===void 0){const i=qy.get(t);if(i!==void 0)e=Re[i],ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Vd(e)}const Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(n){return n.replace(Ky,Zy)}function Zy(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function mf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const jy={[Er]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Jy(n){return jy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Qy={[to]:"ENVMAP_TYPE_CUBE",[Go]:"ENVMAP_TYPE_CUBE",[Tl]:"ENVMAP_TYPE_CUBE_UV"};function tM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Qy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const eM={[Go]:"ENVMAP_MODE_REFRACTION"};function nM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":eM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iM={[kp]:"ENVMAP_BLENDING_MULTIPLY",[fg]:"ENVMAP_BLENDING_MIX",[pg]:"ENVMAP_BLENDING_ADD"};function sM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iM[n.combine]||"ENVMAP_BLENDING_NONE"}function oM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function rM(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Jy(e),d=tM(e),c=nM(e),h=sM(e),u=oM(e),f=Vy(e),g=$y(o),_=s.createProgram();let p,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`)):(p=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),m=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?Re.tonemapping_pars_fragment:"",e.toneMapping!==Yi?Hy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,By("linearToOutputTexel",e.outputColorSpace),Gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),r=Vd(r),r=hf(r,e),r=ff(r,e),a=Vd(a),a=hf(a,e),a=ff(a,e),r=pf(r),a=pf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const A=b+p+r,M=b+m+a,w=cf(s,s.VERTEX_SHADER,A),L=cf(s,s.FRAGMENT_SHADER,M);s.attachShader(_,w),s.attachShader(_,L),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function H(B){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(w)||"",G=s.getShaderInfoLog(L)||"",U=F.trim(),z=V.trim(),C=G.trim();let k=!0,y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,L);else{const D=uf(s,w,"vertex"),P=uf(s,L,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+U+`
`+D+`
`+P)}else U!==""?ge("WebGLProgram: Program Info Log:",U):(z===""||C==="")&&(y=!1);y&&(B.diagnostics={runnable:k,programLog:U,vertexShader:{log:z,prefix:p},fragmentShader:{log:C,prefix:m}})}s.deleteShader(w),s.deleteShader(L),T=new el(s,_),x=Wy(s,_)}let T;this.getUniforms=function(){return T===void 0&&H(this),T};let x;this.getAttributes=function(){return x===void 0&&H(this),x};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Uy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Oy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=L,this}let aM=0;class lM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new cM(t),e.set(t,i)),i}}class cM{constructor(t){this.id=aM++,this.code=t,this.usedTimes=0}}function dM(n){return n===eo||n===ll||n===cl}function uM(n,t,e,i,s,o){const r=new Pu,a=new lM,l=new Set,d=[],c=new Map,h=i.logarithmicDepthBuffer;let u=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return l.add(T),T===0?"uv":`uv${T}`}function _(T,x,S,B,F,V){const G=B.fog,U=F.geometry,z=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,C=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,k=t.get(T.envMap||z,C),y=k&&k.mapping===Tl?k.image.height:null,D=f[T.type];T.precision!==null&&(u=i.getMaxPrecision(T.precision),u!==T.precision&&ge("WebGLProgram.getParameters:",T.precision,"not supported, using",u,"instead."));const P=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Y=P!==void 0?P.length:0;let tt=0;U.morphAttributes.position!==void 0&&(tt=1),U.morphAttributes.normal!==void 0&&(tt=2),U.morphAttributes.color!==void 0&&(tt=3);let lt,Mt,Lt,X;if(D){const $e=jn[D];lt=$e.vertexShader,Mt=$e.fragmentShader}else{lt=T.vertexShader,Mt=T.fragmentShader;const $e=a.getVertexShaderStage(T),Pe=a.getFragmentShaderStage(T);a.update(T,$e,Pe),Lt=$e.id,X=Pe.id}const Q=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Wt=F.isInstancedMesh===!0,dt=F.isBatchedMesh===!0,Zt=!!T.map,ue=!!T.matcap,ae=!!k,_e=!!T.aoMap,Ie=!!T.lightMap,Se=!!T.bumpMap&&T.wireframe===!1,Ne=!!T.normalMap,Xe=!!T.displacementMap,Qe=!!T.emissiveMap,le=!!T.metalnessMap,Ve=!!T.roughnessMap,et=T.anisotropy>0,rn=T.clearcoat>0,Fe=T.dispersion>0,W=T.retroreflectivity>0,R=T.iridescence>0,ot=T.sheen>0,ft=T.transmission>0,vt=et&&!!T.anisotropyMap,Ct=rn&&!!T.clearcoatMap,Nt=rn&&!!T.clearcoatNormalMap,_t=rn&&!!T.clearcoatRoughnessMap,yt=R&&!!T.iridescenceMap,Bt=R&&!!T.iridescenceThicknessMap,jt=ot&&!!T.sheenColorMap,Ut=ot&&!!T.sheenRoughnessMap,Pt=!!T.specularMap,ee=!!T.specularColorMap,oe=!!T.specularIntensityMap,pe=ft&&!!T.transmissionMap,nt=ft&&!!T.thicknessMap,Ot=!!T.gradientMap,mt=!!T.alphaMap,Ft=T.alphaTest>0,qt=!!T.alphaHash,bt=!!T.extensions;let Qt=Yi;T.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Qt=n.toneMapping);const te={shaderID:D,shaderType:T.type,shaderName:T.name,vertexShader:lt,fragmentShader:Mt,defines:T.defines,customVertexShaderID:Lt,customFragmentShaderID:X,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:u,batching:dt,batchingColor:dt&&F._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&F.instanceColor!==null,instancingMorph:Wt&&F.morphTexture!==null,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:Zt,matcap:ue,envMap:ae,envMapMode:ae&&k.mapping,envMapCubeUVHeight:y,aoMap:_e,lightMap:Ie,bumpMap:Se,normalMap:Ne,displacementMap:Xe,emissiveMap:Qe,normalMapObjectSpace:Ne&&T.normalMapType===vg,normalMapTangentSpace:Ne&&T.normalMapType===kd,packedNormalMap:Ne&&T.normalMapType===kd&&dM(T.normalMap.format),metalnessMap:le,roughnessMap:Ve,anisotropy:et,anisotropyMap:vt,clearcoat:rn,clearcoatMap:Ct,clearcoatNormalMap:Nt,clearcoatRoughnessMap:_t,dispersion:Fe,retroreflection:W,iridescence:R,iridescenceMap:yt,iridescenceThicknessMap:Bt,sheen:ot,sheenColorMap:jt,sheenRoughnessMap:Ut,specularMap:Pt,specularColorMap:ee,specularIntensityMap:oe,transmission:ft,transmissionMap:pe,thicknessMap:nt,gradientMap:Ot,opaque:T.transparent===!1&&T.blending===Tr&&T.alphaToCoverage===!1,alphaMap:mt,alphaTest:Ft,alphaHash:qt,combine:T.combine,mapUv:Zt&&g(T.map.channel),aoMapUv:_e&&g(T.aoMap.channel),lightMapUv:Ie&&g(T.lightMap.channel),bumpMapUv:Se&&g(T.bumpMap.channel),normalMapUv:Ne&&g(T.normalMap.channel),displacementMapUv:Xe&&g(T.displacementMap.channel),emissiveMapUv:Qe&&g(T.emissiveMap.channel),metalnessMapUv:le&&g(T.metalnessMap.channel),roughnessMapUv:Ve&&g(T.roughnessMap.channel),anisotropyMapUv:vt&&g(T.anisotropyMap.channel),clearcoatMapUv:Ct&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&g(T.sheenRoughnessMap.channel),specularMapUv:Pt&&g(T.specularMap.channel),specularColorMapUv:ee&&g(T.specularColorMap.channel),specularIntensityMapUv:oe&&g(T.specularIntensityMap.channel),transmissionMapUv:pe&&g(T.transmissionMap.channel),thicknessMapUv:nt&&g(T.thicknessMap.channel),alphaMapUv:mt&&g(T.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ne||et),vertexNormals:!!U.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Zt||mt),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||U.attributes.normal===void 0&&Ne===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:At,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:tt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Zt&&T.map.isVideoTexture===!0&&ke.getTransfer(T.map.colorSpace)===We,decodeVideoTextureEmissive:Qe&&T.emissiveMap.isVideoTexture===!0&&ke.getTransfer(T.emissiveMap.colorSpace)===We,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===gi,flipSided:T.side===Jn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:bt&&T.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&T.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function p(T){const x=[];if(T.shaderID?x.push(T.shaderID):(x.push(T.customVertexShaderID),x.push(T.customFragmentShaderID)),T.defines!==void 0)for(const S in T.defines)x.push(S),x.push(T.defines[S]);return T.isRawShaderMaterial===!1&&(m(x,T),b(x,T),x.push(n.outputColorSpace)),x.push(T.customProgramCacheKey),x.join()}function m(T,x){T.push(x.precision),T.push(x.outputColorSpace),T.push(x.envMapMode),T.push(x.envMapCubeUVHeight),T.push(x.mapUv),T.push(x.alphaMapUv),T.push(x.lightMapUv),T.push(x.aoMapUv),T.push(x.bumpMapUv),T.push(x.normalMapUv),T.push(x.displacementMapUv),T.push(x.emissiveMapUv),T.push(x.metalnessMapUv),T.push(x.roughnessMapUv),T.push(x.anisotropyMapUv),T.push(x.clearcoatMapUv),T.push(x.clearcoatNormalMapUv),T.push(x.clearcoatRoughnessMapUv),T.push(x.iridescenceMapUv),T.push(x.iridescenceThicknessMapUv),T.push(x.sheenColorMapUv),T.push(x.sheenRoughnessMapUv),T.push(x.specularMapUv),T.push(x.specularColorMapUv),T.push(x.specularIntensityMapUv),T.push(x.transmissionMapUv),T.push(x.thicknessMapUv),T.push(x.combine),T.push(x.fogExp2),T.push(x.sizeAttenuation),T.push(x.morphTargetsCount),T.push(x.morphAttributeCount),T.push(x.numSunLights),T.push(x.numDirLights),T.push(x.numPointLights),T.push(x.numSpotLights),T.push(x.numSpotLightMaps),T.push(x.numHemiLights),T.push(x.numRectAreaLights),T.push(x.numSunLightShadows),T.push(x.numDirLightShadows),T.push(x.numPointLightShadows),T.push(x.numSpotLightShadows),T.push(x.numSpotLightShadowsWithMaps),T.push(x.numLightProbes),T.push(x.shadowMapType),T.push(x.toneMapping),T.push(x.numClippingPlanes),T.push(x.numClipIntersection),T.push(x.depthPacking)}function b(T,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),T.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),T.push(r.mask)}function A(T){const x=f[T.type];let S;if(x){const B=jn[x];S=no.clone(B.uniforms)}else S=T.uniforms;return S}function M(T,x){let S=c.get(x);return S!==void 0?++S.usedTimes:(S=new rM(n,x,T,s),d.push(S),c.set(x,S)),S}function w(T){if(--T.usedTimes===0){const x=d.indexOf(T);d[x]=d[d.length-1],d.pop(),c.delete(T.cacheKey),T.destroy()}}function L(T){a.remove(T)}function H(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:A,acquireProgram:M,releaseProgram:w,releaseShaderCache:L,programs:d,dispose:H}}function hM(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function fM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function gf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vf(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,_,p,m){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},n[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=r(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=p,b.group=m),t++,b}function l(u,f,g,_,p,m,b){b.reversedDepth===!0&&(p=-p);const A=a(u,f,g,_,p,m);g.transmission>0?i.push(A):g.transparent===!0?s.push(A):e.push(A)}function d(u,f,g,_,p,m){const b=a(u,f,g,_,p,m);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function c(u,f){e.length>1&&e.sort(u||fM),i.length>1&&i.sort(f||gf),s.length>1&&s.sort(f||gf)}function h(){for(let u=t,f=n.length;u<f;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:d,finish:h,sort:c}}function pM(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new vf,n.set(i,[r])):s>=o.length?(r=new vf,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function mM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Xt};break;case"SpotLight":e={position:new q,direction:new q,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function gM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let vM=0;function _M(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function xM(n){const t=new mM,e=gM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new q);const s=new q,o=new Ze,r=new Ze;function a(d){let c=0,h=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,b=0,A=0,M=0,w=0,L=0,H=0,T=0,x=0,S=0;d.sort(_M);for(let F=0,V=d.length;F<V;F++){const G=d[F],U=G.color,z=G.intensity,C=G.distance;let k=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===eo?k=G.shadow.map.texture:k=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)c+=U.r*z,h+=U.g*z,u+=U.b*z;else if(G.isLightProbe){for(let y=0;y<9;y++)i.probe[y].addScaledVector(G.sh.coefficients[y],z);S++}else if(G.isSunLight){const y=t.get(G);if(y.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const D=G.shadow,P=e.get(G);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[g]=P,i.sunShadowMap[g]=k;const Y=D.getViewportCount();for(let tt=0;tt<Y;tt++)i.sunShadowMatrix[_+tt]=D.getMatrix(tt),i.sunShadowCascade[_+tt]=D._cascadeData[tt];_+=Y,g++}i.sun[f]=y,f++}else if(G.isDirectionalLight){const y=t.get(G);if(y.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const D=G.shadow,P=e.get(G);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,i.directionalShadow[p]=P,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=G.shadow.matrix,w++}i.directional[p]=y,p++}else if(G.isSpotLight){const y=t.get(G);y.position.setFromMatrixPosition(G.matrixWorld),y.color.copy(U).multiplyScalar(z),y.distance=C,y.coneCos=Math.cos(G.angle),y.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),y.decay=G.decay,i.spot[b]=y;const D=G.shadow;if(G.map&&(i.spotLightMap[T]=G.map,T++,D.updateMatrices(G),G.castShadow&&x++),i.spotLightMatrix[b]=D.matrix,G.castShadow){const P=e.get(G);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,i.spotShadow[b]=P,i.spotShadowMap[b]=k,H++}b++}else if(G.isRectAreaLight){const y=t.get(G);y.color.copy(U).multiplyScalar(z),y.halfWidth.set(G.width*.5,0,0),y.halfHeight.set(0,G.height*.5,0),i.rectArea[A]=y,A++}else if(G.isPointLight){const y=t.get(G);if(y.color.copy(G.color).multiplyScalar(G.intensity),y.distance=G.distance,y.decay=G.decay,G.castShadow){const D=G.shadow,P=e.get(G);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,P.shadowCameraNear=D.camera.near,P.shadowCameraFar=D.camera.far,i.pointShadow[m]=P,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=G.shadow.matrix,L++}i.point[m]=y,m++}else if(G.isHemisphereLight){const y=t.get(G);y.skyColor.copy(G.color).multiplyScalar(z),y.groundColor.copy(G.groundColor).multiplyScalar(z),i.hemi[M]=y,M++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$t.LTC_FLOAT_1,i.rectAreaLTC2=$t.LTC_FLOAT_2):(i.rectAreaLTC1=$t.LTC_HALF_1,i.rectAreaLTC2=$t.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=u;const B=i.hash;(B.sunLength!==f||B.directionalLength!==p||B.pointLength!==m||B.spotLength!==b||B.rectAreaLength!==A||B.hemiLength!==M||B.numSunShadows!==g||B.numDirectionalShadows!==w||B.numPointShadows!==L||B.numSpotShadows!==H||B.numSpotMaps!==T||B.numLightProbes!==S)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=A,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=H,i.spotShadowMap.length=H,i.spotLightMatrix.length=H+T-x,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=S,B.sunLength=f,B.directionalLength=p,B.pointLength=m,B.spotLength=b,B.rectAreaLength=A,B.hemiLength=M,B.numSunShadows=g,B.numDirectionalShadows=w,B.numPointShadows=L,B.numSpotShadows=H,B.numSpotMaps=T,B.numLightProbes=S,i.version=vM++)}function l(d,c){let h=0,u=0,f=0,g=0,_=0,p=0;const m=c.matrixWorldInverse;for(let b=0,A=d.length;b<A;b++){const M=d[b];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(M.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const w=i.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function _f(n){const t=new xM(n),e=[],i=[],s=[];function o(u){h.camera=u,e.length=0,i.length=0,s.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function d(){t.setup(e)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:d,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function yM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new _f(n),t.set(s,[a])):o>=r.length?(a=new _f(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wM=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],SM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],xf=new Ze,dr=new q,bc=new q;function EM(n,t,e){let i=new Du;const s=new se,o=new se,r=new Je,a=new b1,l=new w1,d={},c=e.maxTextureSize,h={[Qs]:Jn,[Jn]:Qs,[gi]:gi},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:MM,fragmentShader:bM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new nn;g.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new re(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let m=this.type;this.render=function(L,H,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;this.type===Ym&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);const x=n.getRenderTarget(),S=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),F=n.state;F.setBlending(qi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const V=m!==this.type;V&&H.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(U=>U.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,U=L.length;G<U;G++){const z=L[G],C=z.shadow;if(C===void 0){ge("WebGLShadowMap:",z,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);const k=C.getFrameExtents();s.multiply(k),o.copy(C.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/k.x),s.x=o.x*k.x,C.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/k.y),s.y=o.y*k.y,C.mapSize.y=o.y));const y=n.state.buffers.depth.getReversed();if(C.camera._reversedDepth=y,C.map===null||V===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Mr){if(z.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Ln(s.x,s.y,{format:eo,type:kn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),C.map.texture.name=z.name+".shadowMap",C.map.depthTexture=new Gr(s.x,s.y,$i),C.map.depthTexture.name=z.name+".shadowMapDepth",C.map.depthTexture.format=gs,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Cn,C.map.depthTexture.magFilter=Cn}else z.isPointLight?(C.map=new h0(s.x),C.map.depthTexture=new v1(s.x,Ki)):(C.map=new Ln(s.x,s.y),C.map.depthTexture=new Gr(s.x,s.y,Ki)),C.map.depthTexture.name=z.name+".shadowMap",C.map.depthTexture.format=gs,this.type===Er?(C.map.depthTexture.compareFunction=y?Cu:Au,C.map.depthTexture.minFilter=Mn,C.map.depthTexture.magFilter=Mn):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Cn,C.map.depthTexture.magFilter=Cn);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);const D=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();z.isPointLight!==!0&&C.updateMatrices(z,T);for(let P=0;P<D;P++){const Y=C.getCamera(P);if(z.isPointLight){const tt=C.camera,lt=C.matrix,Mt=z.distance||tt.far;Mt!==tt.far&&(tt.far=Mt,tt.updateProjectionMatrix()),dr.setFromMatrixPosition(z.matrixWorld),tt.position.copy(dr),bc.copy(tt.position),bc.add(wM[P]),tt.up.copy(SM[P]),tt.lookAt(bc),tt.updateMatrixWorld(),lt.makeTranslation(-dr.x,-dr.y,-dr.z),xf.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),C._frustum.setFromProjectionMatrix(xf,tt.coordinateSystem,tt.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)n.setRenderTarget(C.map,P),n.clear();else{P===0&&(n.setRenderTarget(C.map),n.clear());const tt=C.getViewport(P);r.set(o.x*tt.x,o.y*tt.y,o.x*tt.z,o.y*tt.w),F.viewport(r)}i=C.getFrustum(P),M(H,T,Y,z,this.type)}C.isPointLightShadow!==!0&&this.type===Mr&&b(C,T),C.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(x,S,B)};function b(L,H){const T=t.update(_);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null?L.mapPass=new Ln(s.x,s.y,{format:eo,type:kn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),u.uniforms.shadow_pass.value=L.map.depthTexture,u.uniforms.resolution.value.set(L.map.width,L.map.height),u.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(H,null,T,u,_,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(H,null,T,f,_,null)}function A(L,H,T,x){let S=null;const B=T.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)S=B;else if(S=T.isPointLight===!0?l:a,n.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0||H.alphaToCoverage===!0){const F=S.uuid,V=H.uuid;let G=d[F];G===void 0&&(G={},d[F]=G);let U=G[V];U===void 0&&(U=S.clone(),G[V]=U,H.addEventListener("dispose",w)),S=U}if(S.visible=H.visible,S.wireframe=H.wireframe,x===Mr?S.side=H.shadowSide!==null?H.shadowSide:H.side:S.side=H.shadowSide!==null?H.shadowSide:h[H.side],S.alphaMap=H.alphaMap,S.alphaTest=H.alphaToCoverage===!0?.5:H.alphaTest,S.map=H.map,S.clipShadows=H.clipShadows,S.clippingPlanes=H.clippingPlanes,S.clipIntersection=H.clipIntersection,S.displacementMap=H.displacementMap,S.displacementScale=H.displacementScale,S.displacementBias=H.displacementBias,S.wireframeLinewidth=H.wireframeLinewidth,S.linewidth=H.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=n.properties.get(S);F.light=T}return S}function M(L,H,T,x,S){if(L.visible===!1)return;if(L.layers.test(H.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&S===Mr)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,L.matrixWorld);const V=t.update(L),G=L.material;if(Array.isArray(G)){const U=V.groups;for(let z=0,C=U.length;z<C;z++){const k=U[z],y=G[k.materialIndex];if(y&&y.visible){const D=A(L,y,x,S);L.onBeforeShadow(n,L,H,T,V,D,k),n.renderBufferDirect(T,null,V,D,L,k),L.onAfterShadow(n,L,H,T,V,D,k)}}}else if(G.visible){const U=A(L,G,x,S);L.onBeforeShadow(n,L,H,T,V,U,null),n.renderBufferDirect(T,null,V,U,L,null),L.onAfterShadow(n,L,H,T,V,U,null)}}const F=L.children;for(let V=0,G=F.length;V<G;V++)M(F[V],H,T,x,S)}function w(L){L.target.removeEventListener("dispose",w);for(const T in d){const x=d[T],S=L.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function TM(n,t){function e(){let nt=!1;const Ot=new Je;let mt=null;const Ft=new Je(0,0,0,0);return{setMask:function(qt){mt!==qt&&!nt&&(n.colorMask(qt,qt,qt,qt),mt=qt)},setLocked:function(qt){nt=qt},setClear:function(qt,bt,Qt,te,$e){$e===!0&&(qt*=te,bt*=te,Qt*=te),Ot.set(qt,bt,Qt,te),Ft.equals(Ot)===!1&&(n.clearColor(qt,bt,Qt,te),Ft.copy(Ot))},reset:function(){nt=!1,mt=null,Ft.set(-1,0,0,0)}}}function i(){let nt=!1,Ot=!1,mt=null,Ft=null,qt=null;return{setReversed:function(bt){if(Ot!==bt){const Qt=t.get("EXT_clip_control");bt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),Ot=bt;const te=qt;qt=null,this.setClear(te)}},getReversed:function(){return Ot},setTest:function(bt){bt?Q(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(bt){mt!==bt&&!nt&&(n.depthMask(bt),mt=bt)},setFunc:function(bt){if(Ot&&(bt=Cg[bt]),Ft!==bt){switch(bt){case td:n.depthFunc(n.NEVER);break;case ed:n.depthFunc(n.ALWAYS);break;case nd:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case id:n.depthFunc(n.EQUAL);break;case sd:n.depthFunc(n.GEQUAL);break;case od:n.depthFunc(n.GREATER);break;case rd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ft=bt}},setLocked:function(bt){nt=bt},setClear:function(bt){qt!==bt&&(qt=bt,Ot&&(bt=1-bt),n.clearDepth(bt))},reset:function(){nt=!1,mt=null,Ft=null,qt=null,Ot=!1}}}function s(){let nt=!1,Ot=null,mt=null,Ft=null,qt=null,bt=null,Qt=null,te=null,$e=null;return{setTest:function(Pe){nt||(Pe?Q(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(Pe){Ot!==Pe&&!nt&&(n.stencilMask(Pe),Ot=Pe)},setFunc:function(Pe,Bn,xn){(mt!==Pe||Ft!==Bn||qt!==xn)&&(n.stencilFunc(Pe,Bn,xn),mt=Pe,Ft=Bn,qt=xn)},setOp:function(Pe,Bn,xn){(bt!==Pe||Qt!==Bn||te!==xn)&&(n.stencilOp(Pe,Bn,xn),bt=Pe,Qt=Bn,te=xn)},setLocked:function(Pe){nt=Pe},setClear:function(Pe){$e!==Pe&&(n.clearStencil(Pe),$e=Pe)},reset:function(){nt=!1,Ot=null,mt=null,Ft=null,qt=null,bt=null,Qt=null,te=null,$e=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,d=new WeakMap;let c={},h={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,b=null,A=null,M=null,w=null,L=null,H=null,T=new Xt(0,0,0),x=0,S=!1,B=null,F=null,V=null,G=null,U=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,k=0;const y=n.getParameter(n.VERSION);y.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(y)[1]),C=k>=1):y.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(y)[1]),C=k>=2);let D=null,P={};const Y=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),lt=new Je().fromArray(Y),Mt=new Je().fromArray(tt);function Lt(nt,Ot,mt,Ft){const qt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(nt,bt),n.texParameteri(nt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(nt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<mt;Qt++)nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?n.texImage3D(Ot,0,n.RGBA,1,1,Ft,0,n.RGBA,n.UNSIGNED_BYTE,qt):n.texImage2D(Ot+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,qt);return bt}const X={};X[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),r.setFunc(Ur),Se(!1),Ne(uh),Q(n.CULL_FACE),_e(qi);function Q(nt){c[nt]!==!0&&(n.enable(nt),c[nt]=!0)}function At(nt){c[nt]!==!1&&(n.disable(nt),c[nt]=!1)}function Wt(nt,Ot){return u[nt]!==Ot?(n.bindFramebuffer(nt,Ot),u[nt]=Ot,nt===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ot),nt===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ot),!0):!1}function dt(nt,Ot){let mt=g,Ft=!1;if(nt){mt=f.get(Ot),mt===void 0&&(mt=[],f.set(Ot,mt));const qt=nt.textures;if(mt.length!==qt.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Qt=qt.length;bt<Qt;bt++)mt[bt]=n.COLOR_ATTACHMENT0+bt;mt.length=qt.length,Ft=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,Ft=!0);Ft&&n.drawBuffers(mt)}function Zt(nt){return _!==nt?(n.useProgram(nt),_=nt,!0):!1}const ue={[Uo]:n.FUNC_ADD,[Zm]:n.FUNC_SUBTRACT,[jm]:n.FUNC_REVERSE_SUBTRACT};ue[Jm]=n.MIN,ue[Qm]=n.MAX;const ae={[tg]:n.ZERO,[eg]:n.ONE,[ng]:n.SRC_COLOR,[Op]:n.SRC_ALPHA,[lg]:n.SRC_ALPHA_SATURATE,[rg]:n.DST_COLOR,[sg]:n.DST_ALPHA,[ig]:n.ONE_MINUS_SRC_COLOR,[Fp]:n.ONE_MINUS_SRC_ALPHA,[ag]:n.ONE_MINUS_DST_COLOR,[og]:n.ONE_MINUS_DST_ALPHA,[cg]:n.CONSTANT_COLOR,[dg]:n.ONE_MINUS_CONSTANT_COLOR,[ug]:n.CONSTANT_ALPHA,[hg]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(nt,Ot,mt,Ft,qt,bt,Qt,te,$e,Pe){if(nt===qi){p===!0&&(At(n.BLEND),p=!1);return}if(p===!1&&(Q(n.BLEND),p=!0),nt!==Km){if(nt!==m||Pe!==S){if((b!==Uo||w!==Uo)&&(n.blendEquation(n.FUNC_ADD),b=Uo,w=Uo),Pe)switch(nt){case Tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case al:n.blendFunc(n.ONE,n.ONE);break;case hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:He("WebGLState: Invalid blending: ",nt);break}else switch(nt){case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case al:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hh:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",nt);break}A=null,M=null,L=null,H=null,T.set(0,0,0),x=0,m=nt,S=Pe}return}qt=qt||Ot,bt=bt||mt,Qt=Qt||Ft,(Ot!==b||qt!==w)&&(n.blendEquationSeparate(ue[Ot],ue[qt]),b=Ot,w=qt),(mt!==A||Ft!==M||bt!==L||Qt!==H)&&(n.blendFuncSeparate(ae[mt],ae[Ft],ae[bt],ae[Qt]),A=mt,M=Ft,L=bt,H=Qt),(te.equals(T)===!1||$e!==x)&&(n.blendColor(te.r,te.g,te.b,$e),T.copy(te),x=$e),m=nt,S=!1}function Ie(nt,Ot){nt.side===gi?At(n.CULL_FACE):Q(n.CULL_FACE);let mt=nt.side===Jn;Ot&&(mt=!mt),Se(mt),nt.blending===Tr&&nt.transparent===!1?_e(qi):_e(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),r.setFunc(nt.depthFunc),r.setTest(nt.depthTest),r.setMask(nt.depthWrite),o.setMask(nt.colorWrite);const Ft=nt.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),Qe(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(nt){B!==nt&&(nt?n.frontFace(n.CW):n.frontFace(n.CCW),B=nt)}function Ne(nt){nt!==Xm?(Q(n.CULL_FACE),nt!==F&&(nt===uh?n.cullFace(n.BACK):nt===qm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),F=nt}function Xe(nt){nt!==V&&(C&&n.lineWidth(nt),V=nt)}function Qe(nt,Ot,mt){nt?(Q(n.POLYGON_OFFSET_FILL),(G!==Ot||U!==mt)&&(G=Ot,U=mt,r.getReversed()&&(Ot=-Ot),n.polygonOffset(Ot,mt))):At(n.POLYGON_OFFSET_FILL)}function le(nt){nt?Q(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function Ve(nt){nt===void 0&&(nt=n.TEXTURE0+z-1),D!==nt&&(n.activeTexture(nt),D=nt)}function et(nt,Ot,mt){mt===void 0&&(D===null?mt=n.TEXTURE0+z-1:mt=D);let Ft=P[mt];Ft===void 0&&(Ft={type:void 0,texture:void 0},P[mt]=Ft),(Ft.type!==nt||Ft.texture!==Ot)&&(D!==mt&&(n.activeTexture(mt),D=mt),n.bindTexture(nt,Ot||X[nt]),Ft.type=nt,Ft.texture=Ot)}function rn(){const nt=P[D];nt!==void 0&&nt.type!==void 0&&(n.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Fe(){try{n.compressedTexImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function R(){try{n.texSubImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function ot(){try{n.texSubImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function ft(){try{n.compressedTexSubImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function vt(){try{n.compressedTexSubImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function Ct(){try{n.texStorage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function Nt(){try{n.texStorage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function _t(){try{n.texImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function yt(){try{n.texImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function Bt(nt){return h[nt]!==void 0?h[nt]:n.getParameter(nt)}function jt(nt,Ot){h[nt]!==Ot&&(n.pixelStorei(nt,Ot),h[nt]=Ot)}function Ut(nt){lt.equals(nt)===!1&&(n.scissor(nt.x,nt.y,nt.z,nt.w),lt.copy(nt))}function Pt(nt){Mt.equals(nt)===!1&&(n.viewport(nt.x,nt.y,nt.z,nt.w),Mt.copy(nt))}function ee(nt,Ot){let mt=d.get(Ot);mt===void 0&&(mt=new WeakMap,d.set(Ot,mt));let Ft=mt.get(nt);Ft===void 0&&(Ft=n.getUniformBlockIndex(Ot,nt.name),mt.set(nt,Ft))}function oe(nt,Ot){const Ft=d.get(Ot).get(nt);l.get(Ot)!==Ft&&(n.uniformBlockBinding(Ot,Ft,nt.__bindingPointIndex),l.set(Ot,Ft))}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},D=null,P={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,b=null,A=null,M=null,w=null,L=null,H=null,T=new Xt(0,0,0),x=0,S=!1,B=null,F=null,V=null,G=null,U=null,lt.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Q,disable:At,bindFramebuffer:Wt,drawBuffers:dt,useProgram:Zt,setBlending:_e,setMaterial:Ie,setFlipSided:Se,setCullFace:Ne,setLineWidth:Xe,setPolygonOffset:Qe,setScissorTest:le,activeTexture:Ve,bindTexture:et,unbindTexture:rn,compressedTexImage2D:Fe,compressedTexImage3D:W,texImage2D:_t,texImage3D:yt,pixelStorei:jt,getParameter:Bt,updateUBOMapping:ee,uniformBlockBinding:oe,texStorage2D:Ct,texStorage3D:Nt,texSubImage2D:R,texSubImage3D:ot,compressedTexSubImage2D:ft,compressedTexSubImage3D:vt,scissor:Ut,viewport:Pt,reset:pe}}function AM(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new se,c=new WeakMap,h=new Set;let u;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(W,R){return g?new OffscreenCanvas(W,R):zr("canvas")}function p(W,R,ot){let ft=1;const vt=Fe(W);if((vt.width>ot||vt.height>ot)&&(ft=ot/Math.max(vt.width,vt.height)),ft<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){const Ct=Math.floor(ft*vt.width),Nt=Math.floor(ft*vt.height);u===void 0&&(u=_(Ct,Nt));const _t=R?_(Ct,Nt):u;return _t.width=Ct,_t.height=Nt,_t.getContext("2d").drawImage(W,0,0,Ct,Nt),ge("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Ct+"x"+Nt+")."),_t}else return"data"in W&&ge("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),W;return W}function m(W){return W.generateMipmaps}function b(W){n.generateMipmap(W)}function A(W){return W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?n.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(W,R,ot,ft,vt,Ct=!1){if(W!==null){if(n[W]!==void 0)return n[W];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let Nt;ft&&(Nt=t.get("EXT_texture_norm16"),Nt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=R;if(R===n.RED&&(ot===n.FLOAT&&(_t=n.R32F),ot===n.HALF_FLOAT&&(_t=n.R16F),ot===n.UNSIGNED_BYTE&&(_t=n.R8),ot===n.UNSIGNED_SHORT&&Nt&&(_t=Nt.R16_EXT),ot===n.SHORT&&Nt&&(_t=Nt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.R8UI),ot===n.UNSIGNED_SHORT&&(_t=n.R16UI),ot===n.UNSIGNED_INT&&(_t=n.R32UI),ot===n.BYTE&&(_t=n.R8I),ot===n.SHORT&&(_t=n.R16I),ot===n.INT&&(_t=n.R32I)),R===n.RG&&(ot===n.FLOAT&&(_t=n.RG32F),ot===n.HALF_FLOAT&&(_t=n.RG16F),ot===n.UNSIGNED_BYTE&&(_t=n.RG8),ot===n.UNSIGNED_SHORT&&Nt&&(_t=Nt.RG16_EXT),ot===n.SHORT&&Nt&&(_t=Nt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.RG8UI),ot===n.UNSIGNED_SHORT&&(_t=n.RG16UI),ot===n.UNSIGNED_INT&&(_t=n.RG32UI),ot===n.BYTE&&(_t=n.RG8I),ot===n.SHORT&&(_t=n.RG16I),ot===n.INT&&(_t=n.RG32I)),R===n.RGB_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.RGB8UI),ot===n.UNSIGNED_SHORT&&(_t=n.RGB16UI),ot===n.UNSIGNED_INT&&(_t=n.RGB32UI),ot===n.BYTE&&(_t=n.RGB8I),ot===n.SHORT&&(_t=n.RGB16I),ot===n.INT&&(_t=n.RGB32I)),R===n.RGBA_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.RGBA8UI),ot===n.UNSIGNED_SHORT&&(_t=n.RGBA16UI),ot===n.UNSIGNED_INT&&(_t=n.RGBA32UI),ot===n.BYTE&&(_t=n.RGBA8I),ot===n.SHORT&&(_t=n.RGBA16I),ot===n.INT&&(_t=n.RGBA32I)),R===n.RGB&&(ot===n.UNSIGNED_SHORT&&Nt&&(_t=Nt.RGB16_EXT),ot===n.SHORT&&Nt&&(_t=Nt.RGB16_SNORM_EXT),ot===n.UNSIGNED_INT_5_9_9_9_REV&&(_t=n.RGB9_E5),ot===n.UNSIGNED_INT_10F_11F_11F_REV&&(_t=n.R11F_G11F_B10F)),R===n.RGBA){const yt=Ct?ul:ke.getTransfer(vt);ot===n.FLOAT&&(_t=n.RGBA32F),ot===n.HALF_FLOAT&&(_t=n.RGBA16F),ot===n.UNSIGNED_BYTE&&(_t=yt===We?n.SRGB8_ALPHA8:n.RGBA8),ot===n.UNSIGNED_SHORT&&Nt&&(_t=Nt.RGBA16_EXT),ot===n.SHORT&&Nt&&(_t=Nt.RGBA16_SNORM_EXT),ot===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),ot===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function w(W,R){let ot;return W?R===null||R===Ki||R===kr?ot=n.DEPTH24_STENCIL8:R===$i?ot=n.DEPTH32F_STENCIL8:R===Fr&&(ot=n.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ki||R===kr?ot=n.DEPTH_COMPONENT24:R===$i?ot=n.DEPTH_COMPONENT32F:R===Fr&&(ot=n.DEPTH_COMPONENT16),ot}function L(W,R){return m(W)===!0||W.isFramebufferTexture&&W.minFilter!==Cn&&W.minFilter!==Mn?Math.log2(Math.max(R.width,R.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?R.mipmaps.length:1}function H(W){const R=W.target;R.removeEventListener("dispose",H),x(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&h.delete(R)}function T(W){const R=W.target;R.removeEventListener("dispose",T),B(R)}function x(W){const R=i.get(W);if(R.__webglInit===void 0)return;const ot=W.source,ft=f.get(ot);if(ft){const vt=ft[R.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&S(W),Object.keys(ft).length===0&&f.delete(ot)}i.remove(W)}function S(W){const R=i.get(W);n.deleteTexture(R.__webglTexture);const ot=W.source,ft=f.get(ot);delete ft[R.__cacheKey],r.memory.textures--}function B(W){const R=i.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),i.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(R.__webglFramebuffer[ft]))for(let vt=0;vt<R.__webglFramebuffer[ft].length;vt++)n.deleteFramebuffer(R.__webglFramebuffer[ft][vt]);else n.deleteFramebuffer(R.__webglFramebuffer[ft]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ft])}else{if(Array.isArray(R.__webglFramebuffer))for(let ft=0;ft<R.__webglFramebuffer.length;ft++)n.deleteFramebuffer(R.__webglFramebuffer[ft]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ft=0;ft<R.__webglColorRenderbuffer.length;ft++)R.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ft]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ot=W.textures;for(let ft=0,vt=ot.length;ft<vt;ft++){const Ct=i.get(ot[ft]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),r.memory.textures--),i.remove(ot[ft])}i.remove(W)}let F=0;function V(){F=0}function G(){return F}function U(W){F=W}function z(){const W=F;return W>=s.maxTextures&&ge("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,W}function C(W){const R=[];return R.push(W.wrapS),R.push(W.wrapT),R.push(W.wrapR||0),R.push(W.magFilter),R.push(W.minFilter),R.push(W.anisotropy),R.push(W.internalFormat),R.push(W.format),R.push(W.type),R.push(W.generateMipmaps),R.push(W.premultiplyAlpha),R.push(W.flipY),R.push(W.unpackAlignment),R.push(W.colorSpace),R.join()}function k(W,R){const ot=i.get(W);if(W.isVideoTexture&&et(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&ot.__version!==W.version){const ft=W.image;if(ft===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{At(ot,W,R);return}}else W.isExternalTexture&&(ot.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture,n.TEXTURE0+R)}function y(W,R){const ot=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ot.__version!==W.version){At(ot,W,R);return}else W.isExternalTexture&&(ot.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ot.__webglTexture,n.TEXTURE0+R)}function D(W,R){const ot=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ot.__version!==W.version){At(ot,W,R);return}e.bindTexture(n.TEXTURE_3D,ot.__webglTexture,n.TEXTURE0+R)}function P(W,R){const ot=i.get(W);if(W.isCubeDepthTexture!==!0&&W.version>0&&ot.__version!==W.version){Wt(ot,W,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture,n.TEXTURE0+R)}const Y={[Or]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[ad]:n.MIRRORED_REPEAT},tt={[Cn]:n.NEAREST,[mg]:n.NEAREST_MIPMAP_NEAREST,[na]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[$l]:n.LINEAR_MIPMAP_NEAREST,[Ks]:n.LINEAR_MIPMAP_LINEAR},lt={[xg]:n.NEVER,[Sg]:n.ALWAYS,[yg]:n.LESS,[Au]:n.LEQUAL,[Mg]:n.EQUAL,[Cu]:n.GEQUAL,[bg]:n.GREATER,[wg]:n.NOTEQUAL};function Mt(W,R){if(R.type===$i&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Mn||R.magFilter===$l||R.magFilter===na||R.magFilter===Ks||R.minFilter===Mn||R.minFilter===$l||R.minFilter===na||R.minFilter===Ks)&&ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(W,n.TEXTURE_WRAP_S,Y[R.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,Y[R.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,Y[R.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,tt[R.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,tt[R.minFilter]),R.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,lt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Cn||R.minFilter!==na&&R.minFilter!==Ks||R.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf(W,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Lt(W,R){let ot=!1;W.__webglInit===void 0&&(W.__webglInit=!0,R.addEventListener("dispose",H));const ft=R.source;let vt=f.get(ft);vt===void 0&&(vt={},f.set(ft,vt));const Ct=C(R);if(Ct!==W.__cacheKey){vt[Ct]===void 0&&(vt[Ct]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ot=!0),vt[Ct].usedTimes++;const Nt=vt[W.__cacheKey];Nt!==void 0&&(vt[W.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(R)),W.__cacheKey=Ct,W.__webglTexture=vt[Ct].texture}return ot}function X(W,R,ot){return Math.floor(Math.floor(W/ot)/R)}function Q(W,R,ot,ft){const Ct=W.updateRanges;if(Ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,ot,ft,R.data);else{Ct.sort((jt,Ut)=>jt.start-Ut.start);let Nt=0;for(let jt=1;jt<Ct.length;jt++){const Ut=Ct[Nt],Pt=Ct[jt],ee=Ut.start+Ut.count,oe=X(Pt.start,R.width,4),pe=X(Ut.start,R.width,4);Pt.start<=ee+1&&oe===pe&&X(Pt.start+Pt.count-1,R.width,4)===oe?Ut.count=Math.max(Ut.count,Pt.start+Pt.count-Ut.start):(++Nt,Ct[Nt]=Pt)}Ct.length=Nt+1;const _t=e.getParameter(n.UNPACK_ROW_LENGTH),yt=e.getParameter(n.UNPACK_SKIP_PIXELS),Bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let jt=0,Ut=Ct.length;jt<Ut;jt++){const Pt=Ct[jt],ee=Math.floor(Pt.start/4),oe=Math.ceil(Pt.count/4),pe=ee%R.width,nt=Math.floor(ee/R.width),Ot=oe,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),e.pixelStorei(n.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(n.TEXTURE_2D,0,pe,nt,Ot,mt,ot,ft,R.data)}W.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,_t),e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Bt)}}function At(W,R,ot){let ft=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ft=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ft=n.TEXTURE_3D);const vt=Lt(W,R),Ct=R.source;e.bindTexture(ft,W.__webglTexture,n.TEXTURE0+ot);const Nt=i.get(Ct);if(Ct.version!==Nt.__version||vt===!0){if(e.activeTexture(n.TEXTURE0+ot),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const mt=ke.getPrimaries(ke.workingColorSpace),Ft=R.colorSpace===Rs?null:ke.getPrimaries(R.colorSpace),qt=R.colorSpace===Rs||mt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let yt=p(R.image,!1,s.maxTextureSize);yt=rn(R,yt);const Bt=o.convert(R.format,R.colorSpace),jt=o.convert(R.type);let Ut=M(R.internalFormat,Bt,jt,R.normalized,R.colorSpace,R.isVideoTexture);Mt(ft,R);let Pt;const ee=R.mipmaps,oe=R.isVideoTexture!==!0,pe=Nt.__version===void 0||vt===!0,nt=Ct.dataReady,Ot=L(R,yt);if(R.isDepthTexture)Ut=w(R.format===Zs,R.type),pe&&(oe?e.texStorage2D(n.TEXTURE_2D,1,Ut,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,yt.width,yt.height,0,Bt,jt,null));else if(R.isDataTexture)if(ee.length>0){oe&&pe&&e.texStorage2D(n.TEXTURE_2D,Ot,Ut,ee[0].width,ee[0].height);for(let mt=0,Ft=ee.length;mt<Ft;mt++)Pt=ee[mt],oe?nt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Pt.width,Pt.height,Bt,jt,Pt.data):e.texImage2D(n.TEXTURE_2D,mt,Ut,Pt.width,Pt.height,0,Bt,jt,Pt.data);R.generateMipmaps=!1}else oe?(pe&&e.texStorage2D(n.TEXTURE_2D,Ot,Ut,yt.width,yt.height),nt&&Q(R,yt,Bt,jt)):e.texImage2D(n.TEXTURE_2D,0,Ut,yt.width,yt.height,0,Bt,jt,yt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){oe&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Ut,ee[0].width,ee[0].height,yt.depth);for(let mt=0,Ft=ee.length;mt<Ft;mt++)if(Pt=ee[mt],R.format!==Ti)if(Bt!==null)if(oe){if(nt)if(R.layerUpdates.size>0){const qt=Zh(Pt.width,Pt.height,R.format,R.type);for(const bt of R.layerUpdates){const Qt=Pt.data.subarray(bt*qt/Pt.data.BYTES_PER_ELEMENT,(bt+1)*qt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,bt,Pt.width,Pt.height,1,Bt,Qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Pt.width,Pt.height,yt.depth,Bt,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,Ut,Pt.width,Pt.height,yt.depth,0,Pt.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Pt.width,Pt.height,yt.depth,Bt,jt,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,Ut,Pt.width,Pt.height,yt.depth,0,Bt,jt,Pt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{oe&&pe&&e.texStorage2D(n.TEXTURE_2D,Ot,Ut,ee[0].width,ee[0].height);for(let mt=0,Ft=ee.length;mt<Ft;mt++)Pt=ee[mt],R.format!==Ti?Bt!==null?oe?nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,Pt.width,Pt.height,Bt,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,Ut,Pt.width,Pt.height,0,Pt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?nt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Pt.width,Pt.height,Bt,jt,Pt.data):e.texImage2D(n.TEXTURE_2D,mt,Ut,Pt.width,Pt.height,0,Bt,jt,Pt.data)}else if(R.isDataArrayTexture)if(oe){if(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Ut,yt.width,yt.height,yt.depth),nt)if(R.layerUpdates.size>0){const mt=Zh(yt.width,yt.height,R.format,R.type);for(const Ft of R.layerUpdates){const qt=yt.data.subarray(Ft*mt/yt.data.BYTES_PER_ELEMENT,(Ft+1)*mt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,yt.width,yt.height,1,Bt,jt,qt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Bt,jt,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,yt.width,yt.height,yt.depth,0,Bt,jt,yt.data);else if(R.isData3DTexture)oe?(pe&&e.texStorage3D(n.TEXTURE_3D,Ot,Ut,yt.width,yt.height,yt.depth),nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Bt,jt,yt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,yt.width,yt.height,yt.depth,0,Bt,jt,yt.data);else if(R.isFramebufferTexture){if(pe)if(oe)e.texStorage2D(n.TEXTURE_2D,Ot,Ut,yt.width,yt.height);else{let mt=yt.width,Ft=yt.height;for(let qt=0;qt<Ot;qt++)e.texImage2D(n.TEXTURE_2D,qt,Ut,mt,Ft,0,Bt,jt,null),mt>>=1,Ft>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){const mt=n.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),yt.parentNode!==mt){mt.appendChild(yt),h.add(R),mt.onpaint=Ft=>{const qt=Ft.changedElements;for(const bt of h)qt.includes(bt.image)&&(bt.needsUpdate=!0)},mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,yt);else{const qt=n.RGBA,bt=n.RGBA,Qt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qt,bt,Qt,yt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ee.length>0){if(oe&&pe){const mt=Fe(ee[0]);e.texStorage2D(n.TEXTURE_2D,Ot,Ut,mt.width,mt.height)}for(let mt=0,Ft=ee.length;mt<Ft;mt++)Pt=ee[mt],oe?nt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Bt,jt,Pt):e.texImage2D(n.TEXTURE_2D,mt,Ut,Bt,jt,Pt);R.generateMipmaps=!1}else if(oe){if(pe){const mt=Fe(yt);e.texStorage2D(n.TEXTURE_2D,Ot,Ut,mt.width,mt.height)}nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Bt,jt,yt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,Bt,jt,yt);m(R)&&b(ft),Nt.__version=Ct.version,R.onUpdate&&R.onUpdate(R)}W.__version=R.version}function Wt(W,R,ot){if(R.image.length!==6)return;const ft=Lt(W,R),vt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+ot);const Ct=i.get(vt);if(vt.version!==Ct.__version||ft===!0){e.activeTexture(n.TEXTURE0+ot);const Nt=ke.getPrimaries(ke.workingColorSpace),_t=R.colorSpace===Rs?null:ke.getPrimaries(R.colorSpace),yt=R.colorSpace===Rs||Nt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Bt=R.isCompressedTexture||R.image[0].isCompressedTexture,jt=R.image[0]&&R.image[0].isDataTexture,Ut=[];for(let bt=0;bt<6;bt++)!Bt&&!jt?Ut[bt]=p(R.image[bt],!0,s.maxCubemapSize):Ut[bt]=jt?R.image[bt].image:R.image[bt],Ut[bt]=rn(R,Ut[bt]);const Pt=Ut[0],ee=o.convert(R.format,R.colorSpace),oe=o.convert(R.type),pe=M(R.internalFormat,ee,oe,R.normalized,R.colorSpace),nt=R.isVideoTexture!==!0,Ot=Ct.__version===void 0||ft===!0,mt=vt.dataReady;let Ft=L(R,Pt);Mt(n.TEXTURE_CUBE_MAP,R);let qt;if(Bt){nt&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,pe,Pt.width,Pt.height);for(let bt=0;bt<6;bt++){qt=Ut[bt].mipmaps;for(let Qt=0;Qt<qt.length;Qt++){const te=qt[Qt];R.format!==Ti?ee!==null?nt?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,0,0,te.width,te.height,ee,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,pe,te.width,te.height,0,te.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,0,0,te.width,te.height,ee,oe,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,pe,te.width,te.height,0,ee,oe,te.data)}}}else{if(qt=R.mipmaps,nt&&Ot){qt.length>0&&Ft++;const bt=Fe(Ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,pe,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(jt){nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Ut[bt].width,Ut[bt].height,ee,oe,Ut[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,pe,Ut[bt].width,Ut[bt].height,0,ee,oe,Ut[bt].data);for(let Qt=0;Qt<qt.length;Qt++){const $e=qt[Qt].image[bt].image;nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,0,0,$e.width,$e.height,ee,oe,$e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,pe,$e.width,$e.height,0,ee,oe,$e.data)}}else{nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ee,oe,Ut[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,pe,ee,oe,Ut[bt]);for(let Qt=0;Qt<qt.length;Qt++){const te=qt[Qt];nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,0,0,ee,oe,te.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,pe,ee,oe,te.image[bt])}}}m(R)&&b(n.TEXTURE_CUBE_MAP),Ct.__version=vt.version,R.onUpdate&&R.onUpdate(R)}W.__version=R.version}function dt(W,R,ot,ft,vt,Ct){const Nt=o.convert(ot.format,ot.colorSpace),_t=o.convert(ot.type),yt=M(ot.internalFormat,Nt,_t,ot.normalized,ot.colorSpace),Bt=i.get(R),jt=i.get(ot);if(jt.__renderTarget=R,!Bt.__hasExternalTextures){const Ut=Math.max(1,R.width>>Ct),Pt=Math.max(1,R.height>>Ct);vt===n.TEXTURE_3D||vt===n.TEXTURE_2D_ARRAY?e.texImage3D(vt,Ct,yt,Ut,Pt,R.depth,0,Nt,_t,null):e.texImage2D(vt,Ct,yt,Ut,Pt,0,Nt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,W),Ve(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,vt,jt.__webglTexture,0,le(R)):(vt===n.TEXTURE_2D||vt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ft,vt,jt.__webglTexture,Ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(W,R,ot){if(n.bindRenderbuffer(n.RENDERBUFFER,W),R.depthBuffer){const ft=R.depthTexture,vt=ft&&ft.isDepthTexture?ft.type:null,Ct=w(R.stencilBuffer,vt),Nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ve(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le(R),Ct,R.width,R.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,le(R),Ct,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,W)}else{const ft=R.textures;for(let vt=0;vt<ft.length;vt++){const Ct=ft[vt],Nt=o.convert(Ct.format,Ct.colorSpace),_t=o.convert(Ct.type),yt=M(Ct.internalFormat,Nt,_t,Ct.normalized,Ct.colorSpace);Ve(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le(R),yt,R.width,R.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,le(R),yt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,yt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(W,R,ot){const ft=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,W),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const vt=i.get(R.depthTexture);if(vt.__renderTarget=R,(!vt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ft){if(vt.__webglInit===void 0&&(vt.__webglInit=!0,R.depthTexture.addEventListener("dispose",H)),vt.__webglTexture===void 0){vt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,R.depthTexture);const Bt=o.convert(R.depthTexture.format),jt=o.convert(R.depthTexture.type);let Ut;R.depthTexture.format===gs?Ut=n.DEPTH_COMPONENT24:R.depthTexture.format===Zs&&(Ut=n.DEPTH24_STENCIL8);for(let Pt=0;Pt<6;Pt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ut,R.width,R.height,0,Bt,jt,null)}}else k(R.depthTexture,0);const Ct=vt.__webglTexture,Nt=le(R),_t=ft?n.TEXTURE_CUBE_MAP_POSITIVE_X+ot:n.TEXTURE_2D,yt=R.depthTexture.format===Zs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===gs)Ve(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,_t,Ct,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,_t,Ct,0);else if(R.depthTexture.format===Zs)Ve(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,_t,Ct,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,_t,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(W){const R=i.get(W),ot=W.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==W.depthTexture){const ft=W.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ft){const vt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ft.removeEventListener("dispose",vt)};ft.addEventListener("dispose",vt),R.__depthDisposeCallback=vt}R.__boundDepthTexture=ft}if(W.depthTexture&&!R.__autoAllocateDepthBuffer)if(ot)for(let ft=0;ft<6;ft++)ue(R.__webglFramebuffer[ft],W,ft);else{const ft=W.texture.mipmaps;ft&&ft.length>0?ue(R.__webglFramebuffer[0],W,0):ue(R.__webglFramebuffer,W,0)}else if(ot){R.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ft]),R.__webglDepthbuffer[ft]===void 0)R.__webglDepthbuffer[ft]=n.createRenderbuffer(),Zt(R.__webglDepthbuffer[ft],W,!1);else{const vt=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=R.__webglDepthbuffer[ft];n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Ct)}}else{const ft=W.texture.mipmaps;if(ft&&ft.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Zt(R.__webglDepthbuffer,W,!1);else{const vt=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(W,R,ot){const ft=i.get(W);R!==void 0&&dt(ft.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ot!==void 0&&ae(W)}function Ie(W){const R=W.texture,ot=i.get(W),ft=i.get(R);W.addEventListener("dispose",T);const vt=W.textures,Ct=W.isWebGLCubeRenderTarget===!0,Nt=vt.length>1;if(Nt||(ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture()),ft.__version=R.version,r.memory.textures++),Ct){ot.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer[_t]=[];for(let yt=0;yt<R.mipmaps.length;yt++)ot.__webglFramebuffer[_t][yt]=n.createFramebuffer()}else ot.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer=[];for(let _t=0;_t<R.mipmaps.length;_t++)ot.__webglFramebuffer[_t]=n.createFramebuffer()}else ot.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let _t=0,yt=vt.length;_t<yt;_t++){const Bt=i.get(vt[_t]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),r.memory.textures++)}if(W.samples>0&&Ve(W)===!1){ot.__webglMultisampledFramebuffer=n.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let _t=0;_t<vt.length;_t++){const yt=vt[_t];ot.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ot.__webglColorRenderbuffer[_t]);const Bt=o.convert(yt.format,yt.colorSpace),jt=o.convert(yt.type),Ut=M(yt.internalFormat,Bt,jt,yt.normalized,yt.colorSpace,W.isXRRenderTarget===!0),Pt=le(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,Ut,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,ot.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(ot.__webglDepthRenderbuffer=n.createRenderbuffer(),Zt(ot.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,R);for(let _t=0;_t<6;_t++)if(R.mipmaps&&R.mipmaps.length>0)for(let yt=0;yt<R.mipmaps.length;yt++)dt(ot.__webglFramebuffer[_t][yt],W,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,yt);else dt(ot.__webglFramebuffer[_t],W,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(R)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let _t=0,yt=vt.length;_t<yt;_t++){const Bt=vt[_t],jt=i.get(Bt);let Ut=n.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(Ut=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ut,jt.__webglTexture),Mt(Ut,Bt),dt(ot.__webglFramebuffer,W,Bt,n.COLOR_ATTACHMENT0+_t,Ut,0),m(Bt)&&b(Ut)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(_t=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,ft.__webglTexture),Mt(_t,R),R.mipmaps&&R.mipmaps.length>0)for(let yt=0;yt<R.mipmaps.length;yt++)dt(ot.__webglFramebuffer[yt],W,R,n.COLOR_ATTACHMENT0,_t,yt);else dt(ot.__webglFramebuffer,W,R,n.COLOR_ATTACHMENT0,_t,0);m(R)&&b(_t),e.unbindTexture()}W.depthBuffer&&ae(W)}function Se(W){const R=W.textures;for(let ot=0,ft=R.length;ot<ft;ot++){const vt=R[ot];if(m(vt)){const Ct=A(W),Nt=i.get(vt).__webglTexture;e.bindTexture(Ct,Nt),b(Ct),e.unbindTexture()}}}const Ne=[],Xe=[];function Qe(W){if(W.samples>0){if(Ve(W)===!1){const R=W.textures,ot=W.width,ft=W.height;let vt=n.COLOR_BUFFER_BIT;const Ct=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(W),_t=R.length>1;if(_t)for(let Bt=0;Bt<R.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const yt=W.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Bt=0;Bt<R.length;Bt++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(vt|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(vt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);const jt=i.get(R[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,jt,0)}n.blitFramebuffer(0,0,ot,ft,0,0,ot,ft,vt,n.NEAREST),l===!0&&(Ne.length=0,Xe.length=0,Ne.push(n.COLOR_ATTACHMENT0+Bt),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&(Ne.push(Ct),Xe.push(Ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Xe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Bt=0;Bt<R.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);const jt=i.get(R[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){const R=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function le(W){return Math.min(s.maxSamples,W.samples)}function Ve(W){const R=i.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function et(W){const R=r.render.frame;c.get(W)!==R&&(c.set(W,R),W.update())}function rn(W,R){const ot=W.colorSpace,ft=W.format,vt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||ot!==dl&&ot!==Rs&&(ke.getTransfer(ot)===We?(ft!==Ti||vt!==li)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",ot)),R}function Fe(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(d.width=W.naturalWidth||W.width,d.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(d.width=W.displayWidth,d.height=W.displayHeight):(d.width=W.width,d.height=W.height),d}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.getTextureUnits=G,this.setTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=y,this.setTexture3D=D,this.setTextureCube=P,this.rebindTextures=_e,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function CM(n,t){function e(i,s=Rs){let o;const r=ke.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zp)return n.BYTE;if(i===Hp)return n.SHORT;if(i===Fr)return n.UNSIGNED_SHORT;if(i===Mu)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===$p)return n.ALPHA;if(i===Wp)return n.RGB;if(i===Ti)return n.RGBA;if(i===gs)return n.DEPTH_COMPONENT;if(i===Zs)return n.DEPTH_STENCIL;if(i===Xp)return n.RED;if(i===Su)return n.RED_INTEGER;if(i===eo)return n.RG;if(i===Eu)return n.RG_INTEGER;if(i===Tu)return n.RGBA_INTEGER;if(i===ja||i===Ja||i===Qa||i===tl)if(r===We)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===ja)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===ja)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ld||i===cd||i===dd||i===ud)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===ld)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ud)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hd||i===fd||i===pd||i===md||i===gd||i===ll||i===vd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===hd||i===fd)return r===We?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===pd)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===md)return o.COMPRESSED_R11_EAC;if(i===gd)return o.COMPRESSED_SIGNED_R11_EAC;if(i===ll)return o.COMPRESSED_RG11_EAC;if(i===vd)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_d||i===xd||i===yd||i===Md||i===bd||i===wd||i===Sd||i===Ed||i===Td||i===Ad||i===Cd||i===Rd||i===Ld||i===Pd)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===_d)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xd)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yd)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Md)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bd)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wd)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sd)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ed)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Td)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ad)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cd)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rd)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ld)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pd)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dd||i===Id||i===Nd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Dd)return r===We?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Id)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ud||i===Od||i===cl||i===Fd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Ud)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Od)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const RM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class PM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new s0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new fn({vertexShader:RM,fragmentShader:LM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class DM extends oo{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,d=null,c=null,h=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new PM,m={},b=e.getContextAttributes();let A=null,M=null;const w=[],L=[],H=new se;let T=null,x=null;const S=new Zn;S.viewport=new Je;const B=new Zn;B.viewport=new Je;const F=[S,B],V=new N1;let G=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=w[X];return Q===void 0&&(Q=new jl,w[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=w[X];return Q===void 0&&(Q=new jl,w[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=w[X];return Q===void 0&&(Q=new jl,w[X]=Q),Q.getHandSpace()};function z(X){const Q=L.indexOf(X.inputSource);if(Q===-1)return;const At=w[Q];At!==void 0&&(At.update(X.inputSource,X.frame,d||r),At.dispatchEvent({type:X.type,data:X.inputSource}))}function C(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",k);for(let X=0;X<w.length;X++){const Q=L[X];Q!==null&&(L[X]=null,w[X].disconnect(Q))}G=null,U=null,p.reset();for(const X in m)delete m[X];if(t.setRenderTarget(A),f=null,u=null,h=null,s=null,M=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(H.width,H.height,!1),x!==null){const X=x.camera;X.fov=x.fov,X.zoom=x.zoom,X.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,i.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||r},this.setReferenceSpace=function(X){d=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",C),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(H),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Wt=null,dt=null;b.depth&&(dt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=b.stencil?Zs:gs,Wt=b.stencil?kr:Ki);const Zt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:o};h=this.getBinding(),u=h.createProjectionLayer(Zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ln(u.textureWidth,u.textureHeight,{format:Ti,type:li,depthTexture:new Gr(u.textureWidth,u.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const At={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ln(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:li,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),d=null,r=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(X){for(let Q=0;Q<X.removed.length;Q++){const At=X.removed[Q],Wt=L.indexOf(At);Wt>=0&&(L[Wt]=null,w[Wt].disconnect(At))}for(let Q=0;Q<X.added.length;Q++){const At=X.added[Q];let Wt=L.indexOf(At);if(Wt===-1){for(let Zt=0;Zt<w.length;Zt++)if(Zt>=L.length){L.push(At),Wt=Zt;break}else if(L[Zt]===null){L[Zt]=At,Wt=Zt;break}if(Wt===-1)break}const dt=w[Wt];dt&&dt.connect(At)}}const y=new q,D=new q;function P(X,Q,At){y.setFromMatrixPosition(Q.matrixWorld),D.setFromMatrixPosition(At.matrixWorld);const Wt=y.distanceTo(D),dt=Q.projectionMatrix.elements,Zt=At.projectionMatrix.elements,ue=dt[14]/(dt[10]-1),ae=dt[14]/(dt[10]+1),_e=(dt[9]+1)/dt[5],Ie=(dt[9]-1)/dt[5],Se=(dt[8]-1)/dt[0],Ne=(Zt[8]+1)/Zt[0],Xe=ue*Se,Qe=ue*Ne,le=Wt/(-Se+Ne),Ve=le*-Se;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ve),X.translateZ(le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),dt[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const et=ue+le,rn=ae+le,Fe=Xe-Ve,W=Qe+(Wt-Ve),R=_e*ae/rn*et,ot=Ie*ae/rn*et;X.projectionMatrix.makePerspective(Fe,W,R,ot,et,rn),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Y(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,At=X.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(At=p.depthFar)),V.near=B.near=S.near=Q,V.far=B.far=S.far=At,(G!==V.near||U!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),G=V.near,U=V.far),V.layers.mask=X.layers.mask|6,S.layers.mask=V.layers.mask&-5,B.layers.mask=V.layers.mask&-3;const Wt=X.parent,dt=V.cameras;Y(V,Wt);for(let Zt=0;Zt<dt.length;Zt++)Y(dt[Zt],Wt);dt.length===2?P(V,S,B):V.projectionMatrix.copy(S.projectionMatrix),x===null&&X.isPerspectiveCamera&&(x={camera:X,fov:X.fov,zoom:X.zoom}),tt(X,V,Wt)};function tt(X,Q,At){At===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(At.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Vo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(X){return m[X]};let lt=null;function Mt(X,Q){if(c=Q.getViewerPose(d||r),g=Q,c!==null){const At=c.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Wt=!1;At.length!==V.cameras.length&&(V.cameras.length=0,Wt=!0);for(let ae=0;ae<At.length;ae++){const _e=At[ae];let Ie=null;if(f!==null)Ie=f.getViewport(_e);else{const Ne=h.getViewSubImage(u,_e);Ie=Ne.viewport,ae===0&&(t.setRenderTargetTextures(M,Ne.colorTexture,Ne.depthStencilTexture),t.setRenderTarget(M))}let Se=F[ae];Se===void 0&&(Se=new Zn,Se.layers.enable(ae),Se.viewport=new Je,F[ae]=Se),Se.matrix.fromArray(_e.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(_e.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),ae===0&&(V.matrix.copy(Se.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Wt===!0&&V.cameras.push(Se)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const ae=h.getDepthInformation(At[0]);ae&&ae.isValid&&ae.texture&&p.init(ae,s.renderState)}if(dt&&dt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let ae=0;ae<At.length;ae++){const _e=At[ae].camera;if(_e){let Ie=m[_e];Ie||(Ie=new s0,m[_e]=Ie);const Se=h.getCameraImage(_e);Ie.sourceTexture=Se}}}}for(let At=0;At<w.length;At++){const Wt=L[At],dt=w[At];Wt!==null&&dt!==void 0&&dt.update(Wt,Q,d||r)}lt&&lt(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Lt=new d0;Lt.setAnimationLoop(Mt),this.setAnimationLoop=function(X){lt=X},this.dispose=function(){}}}const IM=new Ze,v0=new we;v0.set(-1,0,0,0,1,0,0,0,1);function NM(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,o0(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(p,m):m.isMeshLambertMaterial?(o(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),_(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,A):m.isSpriteMaterial?d(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const b=t.get(m),A=b.envMap,M=b.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(IM.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(v0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function UM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,w){const L=w.program;i.uniformBlockBinding(M,L)}function d(M,w){let L=s[M.id];L===void 0&&(p(M),L=c(M),s[M.id]=L,M.addEventListener("dispose",b));const H=w.program;i.updateUBOMapping(M,H);const T=t.render.frame;o[M.id]!==T&&(u(M),o[M.id]=T)}function c(M){const w=h();M.__bindingPointIndex=w;const L=n.createBuffer(),H=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,L),n.bufferData(n.UNIFORM_BUFFER,H,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,L),L}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return He("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const w=s[M.id],L=M.uniforms,H=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,x=L.length;T<x;T++){const S=L[T];if(Array.isArray(S))for(let B=0,F=S.length;B<F;B++)f(S[B],T,B,H);else f(S,T,0,H)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,w,L,H){if(_(M,w,L,H)===!0){const T=M.__offset,x=M.value;if(Array.isArray(x)){let S=0;for(let B=0;B<x.length;B++){const F=x[B],V=m(F);g(F,M.__data,S),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(S+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function g(M,w,L){typeof M=="number"||typeof M=="boolean"?w[0]=M:M.isMatrix3?(w[0]=M.elements[0],w[1]=M.elements[1],w[2]=M.elements[2],w[3]=0,w[4]=M.elements[3],w[5]=M.elements[4],w[6]=M.elements[5],w[7]=0,w[8]=M.elements[6],w[9]=M.elements[7],w[10]=M.elements[8],w[11]=0):ArrayBuffer.isView(M)?w.set(new M.constructor(M.buffer,M.byteOffset,w.length)):M.toArray(w,L)}function _(M,w,L,H){const T=M.value,x=w+"_"+L;if(H[x]===void 0)return typeof T=="number"||typeof T=="boolean"?H[x]=T:ArrayBuffer.isView(T)?H[x]=T.slice():H[x]=T.clone(),!0;{const S=H[x];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return H[x]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(S.equals(T)===!1)return S.copy(T),!0}}return!1}function p(M){const w=M.uniforms;let L=0;const H=16;for(let x=0,S=w.length;x<S;x++){const B=Array.isArray(w[x])?w[x]:[w[x]];for(let F=0,V=B.length;F<V;F++){const G=B[F],U=Array.isArray(G.value)?G.value:[G.value];for(let z=0,C=U.length;z<C;z++){const k=U[z],y=m(k),D=L%H,P=D%y.boundary,Y=D+P;L+=P,Y!==0&&H-Y<y.storage&&(L+=H-Y),G.__data=new Float32Array(y.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=L,L+=y.storage}}}const T=L%H;return T>0&&(L+=H-T),M.__size=L,M.__cache={},this}function m(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",M),w}function b(M){const w=M.target;w.removeEventListener("dispose",b);const L=r.indexOf(w.__bindingPointIndex);r.splice(L,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function A(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:d,dispose:A}}const OM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function FM(){return Fi===null&&(Fi=new h1(OM,16,16,eo,kn),Fi.name="DFG_LUT",Fi.minFilter=Mn,Fi.magFilter=Mn,Fi.wrapS=us,Fi.wrapT=us,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class kM{constructor(t={}){const{canvas:e=Tg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=li}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const _=f,p=new Set([Tu,Eu,Su]),m=new Set([li,Ki,Fr,kr,bu,wu]),b=new Uint32Array(4),A=new Int32Array(4),M=new q;let w=null,L=null;const H=[],T=[];let x=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let B=!1,F=null,V=null,G=null,U=null;this._outputColorSpace=dn;let z=0,C=0,k=null,y=-1,D=null;const P=new Je,Y=new Je;let tt=null;const lt=new Xt(0);let Mt=0,Lt=e.width,X=e.height,Q=1,At=null,Wt=null;const dt=new Je(0,0,Lt,X),Zt=new Je(0,0,Lt,X);let ue=!1;const ae=new Du;let _e=!1,Ie=!1;const Se=new Ze,Ne=new q,Xe=new Je,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Ve(){return k===null?Q:1}let et=i;function rn(I,Z){return e.getContext(I,Z)}let Fe,W,R,ot,ft,vt,Ct,Nt,_t,yt,Bt,jt,Ut,Pt,ee,oe,pe,nt,Ot,mt,Ft,qt,bt;try{const I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pu}`),e.addEventListener("webglcontextlost",$e,!1),e.addEventListener("webglcontextrestored",Pe,!1),e.addEventListener("webglcontextcreationerror",Bn,!1),et===null){const Z="webgl2";if(et=rn(Z,I),et===null)throw rn(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(I){throw e.removeEventListener("webglcontextlost",$e,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",Bn,!1),He("WebGLRenderer: "+I.message),I}function Qt(){Fe=new Fx(et),Fe.init(),Ft=new CM(et,Fe),W=new Ax(et,Fe,t,Ft),R=new TM(et,Fe),W.reversedDepthBuffer&&u&&R.buffers.depth.setReversed(!0),V=et.createFramebuffer(),G=et.createFramebuffer(),U=et.createFramebuffer(),ot=new zx(et),ft=new hM,vt=new AM(et,Fe,R,ft,W,Ft,ot),Ct=new Ox(S),Nt=new G1(et),qt=new Ex(et,Nt),_t=new kx(et,Nt,ot,qt),yt=new Gx(et,_t,Nt,qt,ot),nt=new Hx(et,W,vt),ee=new Cx(ft),Bt=new uM(S,Ct,Fe,W,qt,ee),jt=new NM(S,ft),Ut=new pM,Pt=new yM(Fe),pe=new Sx(S,Ct,R,yt,g,l),oe=new EM(S,yt,W),bt=new UM(et,ot,W,R),Ot=new Tx(et,Fe,ot),mt=new Bx(et,Fe,ot),ot.programs=Bt.programs,S.capabilities=W,S.extensions=Fe,S.properties=ft,S.renderLists=Ut,S.shadowMap=oe,S.state=R,S.info=ot}_!==li&&(x=new $x(_,e.width,e.height,a,s,o));const te=new DM(S,et);this.xr=te,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){const I=Fe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Fe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(I){I!==void 0&&(Q=I,this.setSize(Lt,X,!1))},this.getSize=function(I){return I.set(Lt,X)},this.setSize=function(I,Z,ht=!0){if(te.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=I,X=Z,e.width=Math.floor(I*Q),e.height=Math.floor(Z*Q),ht===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),x!==null&&x.setSize(e.width,e.height),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(Lt*Q,X*Q).floor()},this.setDrawingBufferSize=function(I,Z,ht){Lt=I,X=Z,Q=ht,e.width=Math.floor(I*ht),e.height=Math.floor(Z*ht),this.setViewport(0,0,I,Z)},this.setEffects=function(I){if(_===li){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Z=0;Z<I.length;Z++)if(I[Z].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(dt)},this.setViewport=function(I,Z,ht,E){I.isVector4?dt.set(I.x,I.y,I.z,I.w):dt.set(I,Z,ht,E),R.viewport(P.copy(dt).multiplyScalar(Q).round())},this.getScissor=function(I){return I.copy(Zt)},this.setScissor=function(I,Z,ht,E){I.isVector4?Zt.set(I.x,I.y,I.z,I.w):Zt.set(I,Z,ht,E),R.scissor(Y.copy(Zt).multiplyScalar(Q).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(I){R.setScissorTest(ue=I)},this.setOpaqueSort=function(I){At=I},this.setTransparentSort=function(I){Wt=I},this.getClearColor=function(I){return I.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,ht=!0){let E=0;if(I){let O=!1;if(k!==null){const j=k.texture.format;O=p.has(j)}if(O){const j=k.texture.type,it=m.has(j),at=pe.getClearColor(),ct=pe.getClearAlpha(),ut=at.r,xt=at.g,gt=at.b;it?(b[0]=ut,b[1]=xt,b[2]=gt,b[3]=ct,et.clearBufferuiv(et.COLOR,0,b)):(A[0]=ut,A[1]=xt,A[2]=gt,A[3]=ct,et.clearBufferiv(et.COLOR,0,A))}else E|=et.COLOR_BUFFER_BIT}Z&&(E|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(E|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E!==0&&et.clear(E)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),F=I},this.dispose=function(){e.removeEventListener("webglcontextlost",$e,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",Bn,!1),pe.dispose(),Ut.dispose(),Pt.dispose(),ft.dispose(),Ct.dispose(),yt.dispose(),qt.dispose(),bt.dispose(),Bt.dispose(),te.dispose(),te.removeEventListener("sessionstart",Pi),te.removeEventListener("sessionend",zn),ti.stop()};function $e(I){I.preventDefault(),fl("WebGLRenderer: Context Lost."),B=!0}function Pe(){fl("WebGLRenderer: Context Restored."),B=!1;const I=ot.autoReset,Z=oe.enabled,ht=oe.autoUpdate,E=oe.needsUpdate,O=oe.type;Qt(),ot.autoReset=I,oe.enabled=Z,oe.autoUpdate=ht,oe.needsUpdate=E,oe.type=O}function Bn(I){He("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function xn(I){const Z=I.target;Z.removeEventListener("dispose",xn),ji(Z)}function ji(I){Qn(I),ft.remove(I)}function Qn(I){const Z=ft.get(I).programs;Z!==void 0&&(Z.forEach(function(ht){Bt.releaseProgram(ht)}),I.isShaderMaterial&&Bt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,ht,E,O,j){Z===null&&(Z=Qe);const it=O.isMesh&&O.matrixWorld.determinantAffine()<0,at=lo(I,Z,ht,E,O);R.setMaterial(E,it);let ct=ht.index,ut=1;if(E.wireframe===!0){if(ct=_t.getWireframeAttribute(ht),ct===void 0)return;ut=2}const xt=ht.drawRange,gt=ht.attributes.position;let wt=xt.start*ut,It=(xt.start+xt.count)*ut;j!==null&&(wt=Math.max(wt,j.start*ut),It=Math.min(It,(j.start+j.count)*ut)),ct!==null?(wt=Math.max(wt,0),It=Math.min(It,ct.count)):gt!=null&&(wt=Math.max(wt,0),It=Math.min(It,gt.count));const Gt=It-wt;if(Gt<0||Gt===1/0)return;qt.setup(O,E,at,ht,ct);let ne,ie=Ot;if(ct!==null&&(ne=Nt.get(ct),ie=mt,ie.setIndex(ne)),O.isMesh)E.wireframe===!0?(R.setLineWidth(E.wireframeLinewidth*Ve()),ie.setMode(et.LINES)):ie.setMode(et.TRIANGLES);else if(O.isLine){let be=E.linewidth;be===void 0&&(be=1),R.setLineWidth(be*Ve()),O.isLineSegments?ie.setMode(et.LINES):O.isLineLoop?ie.setMode(et.LINE_LOOP):ie.setMode(et.LINE_STRIP)}else O.isPoints?ie.setMode(et.POINTS):O.isSprite&&ie.setMode(et.TRIANGLES);if(O.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))ie.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const be=O._multiDrawStarts,Dt=O._multiDrawCounts,Ue=O._multiDrawCount,de=ct?Nt.get(ct).bytesPerElement:1,zt=ft.get(E).currentProgram.getUniforms();for(let xe=0;xe<Ue;xe++)zt.setValue(et,"_gl_DrawID",xe),ie.render(be[xe]/de,Dt[xe])}else if(O.isInstancedMesh)ie.renderInstances(wt,Gt,O.count);else if(ht.isInstancedBufferGeometry){const be=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Dt=Math.min(ht.instanceCount,be);ie.renderInstances(wt,Gt,Dt)}else ie.render(wt,Gt)};function Yn(I,Z,ht,E){F!==null&&I.isNodeMaterial&&F.setObject(E,I),_e===!0&&ee.setState(I,ht,!1),I.transparent===!0&&I.side===gi&&I.forceSinglePass===!1?(I.side=Jn,I.needsUpdate=!0,Ji(I,Z,E),I.side=Qs,I.needsUpdate=!0,Ji(I,Z,E),I.side=gi):Ji(I,Z,E)}this.compile=function(I,Z,ht=null){ht===null&&(ht=I),F!==null&&F.renderStart(I,Z,ht),L=Pt.get(ht),L.init(Z),T.push(L),ht.traverseVisible(function(O){O.isLight&&O.layers.test(Z.layers)&&(L.pushLight(O),O.castShadow&&L.pushShadow(O))}),I!==ht&&I.traverseVisible(function(O){O.isLight&&O.layers.test(Z.layers)&&(L.pushLight(O),O.castShadow&&L.pushShadow(O))}),L.setupLights(),F!==null&&F.updateLights(L.state.lightsArray),Ie=this.localClippingEnabled,_e=ee.init(this.clippingPlanes,Ie),_e===!0&&ee.setGlobalState(this.clippingPlanes,Z),F!==null&&oe.render(L.state.shadowsArray,ht,Z);const E=new Set;return I.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const j=O.material;if(j)if(Array.isArray(j))for(let it=0;it<j.length;it++){const at=j[it];Yn(at,ht,Z,O),E.add(at)}else Yn(j,ht,Z,O),E.add(j)}),L=T.pop(),F!==null&&F.renderEnd(),E},this.compileAsync=function(I,Z,ht=null){const E=this.compile(I,Z,ht);return new Promise(O=>{function j(){if(E.forEach(function(it){const ct=ft.get(it).currentProgram;(ct===void 0||ct.isReady())&&E.delete(it)}),E.size===0){O(I);return}setTimeout(j,10)}Fe.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let bn=null;function Li(I){bn&&bn(I)}function Pi(){ti.stop()}function zn(){ti.start()}const ti=new d0;ti.setAnimationLoop(Li),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(I){bn=I,te.setAnimationLoop(I),I===null?ti.stop():ti.start()},te.addEventListener("sessionstart",Pi),te.addEventListener("sessionend",zn),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;F!==null&&F.renderStart(I,Z);const ht=te.enabled===!0&&te.isPresenting===!0,E=x!==null&&(k===null||ht)&&x.begin(S,k);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(Z),Z=te.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,Z,k),L=Pt.get(I,T.length),L.init(Z),L.state.textureUnits=vt.getTextureUnits(),T.push(L),Se.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ae.setFromProjectionMatrix(Se,Wi,Z.reversedDepth),Ie=this.localClippingEnabled,_e=ee.init(this.clippingPlanes,Ie),w=Ut.get(I,H.length),w.init(),H.push(w),te.enabled===!0&&te.isPresenting===!0){const it=S.xr.getDepthSensingMesh();it!==null&&Di(it,Z,-1/0,S.sortObjects)}Di(I,Z,0,S.sortObjects),w.finish(),F!==null&&F.updateLights(L.state.lightsArray),S.sortObjects===!0&&w.sort(At,Wt),le=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,le&&pe.addToRenderList(w,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),_e===!0&&ee.beginShadows();const O=L.state.shadowsArray;if(oe.render(O,I,Z),_e===!0&&ee.endShadows(),(E&&x.hasRenderPass())===!1){const it=w.opaque,at=w.transmissive;if(L.setupLights(),Z.isArrayCamera){const ct=Z.cameras;if(at.length>0)for(let ut=0,xt=ct.length;ut<xt;ut++){const gt=ct[ut];_s(it,at,I,gt)}le&&pe.render(I);for(let ut=0,xt=ct.length;ut<xt;ut++){const gt=ct[ut];Ii(w,I,gt,gt.viewport)}}else at.length>0&&_s(it,at,I,Z),le&&pe.render(I),Ii(w,I,Z)}k!==null&&C===0&&(vt.updateMultisampleRenderTarget(k),vt.updateRenderTargetMipmap(k)),E&&x.end(S),I.isScene===!0&&I.onAfterRender(S,I,Z),qt.resetDefaultState(),y=-1,D=null,T.pop(),T.length>0?(L=T[T.length-1],vt.setTextureUnits(L.state.textureUnits),_e===!0&&ee.setGlobalState(S.clippingPlanes,L.state.camera)):L=null,H.pop(),H.length>0?w=H[H.length-1]:w=null,F!==null&&F.renderEnd()};function Di(I,Z,ht,E){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)ht=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLightProbeGrid)L.pushLightProbeGrid(I);else if(I.isLight)L.pushLight(I),I.castShadow&&L.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(ae)){E&&Xe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Se);const it=yt.update(I),at=I.material;at.visible&&w.push(I,it,at,ht,Xe.z,null,Z)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(ae))){const it=yt.update(I),at=I.material;if(E&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Xe.copy(I.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),Xe.copy(it.boundingSphere.center)),Xe.applyMatrix4(I.matrixWorld).applyMatrix4(Se)),Array.isArray(at)){const ct=it.groups;for(let ut=0,xt=ct.length;ut<xt;ut++){const gt=ct[ut],wt=at[gt.materialIndex];wt&&wt.visible&&w.push(I,it,wt,ht,Xe.z,gt,Z)}}else at.visible&&w.push(I,it,at,ht,Xe.z,null,Z)}}const j=I.children;for(let it=0,at=j.length;it<at;it++)Di(j[it],Z,ht,E)}function Ii(I,Z,ht,E){const{opaque:O,transmissive:j,transparent:it}=I;L.setupLightsView(ht),_e===!0&&ee.setGlobalState(S.clippingPlanes,ht),E&&R.viewport(P.copy(E)),O.length>0&&di(O,Z,ht),j.length>0&&di(j,Z,ht),it.length>0&&di(it,Z,ht),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function _s(I,Z,ht,E){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[E.id]===void 0){const wt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[E.id]=new Ln(1,1,{generateMipmaps:!0,type:wt?kn:li,minFilter:Ks,samples:Math.max(4,W.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}const j=L.state.transmissionRenderTarget[E.id],it=E.viewport||P;j.setSize(it.z*S.transmissionResolutionScale,it.w*S.transmissionResolutionScale);const at=S.getRenderTarget(),ct=S.getActiveCubeFace(),ut=S.getActiveMipmapLevel();S.setRenderTarget(j),S.getClearColor(lt),Mt=S.getClearAlpha(),Mt<1&&S.setClearColor(16777215,.5),S.clear(),le&&pe.render(ht);const xt=S.toneMapping;S.toneMapping=Yi;const gt=E.viewport;if(E.viewport!==void 0&&(E.viewport=void 0),L.setupLightsView(E),_e===!0&&ee.setGlobalState(S.clippingPlanes,E),di(I,ht,E),vt.updateMultisampleRenderTarget(j),vt.updateRenderTargetMipmap(j),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let It=0,Gt=Z.length;It<Gt;It++){const ne=Z[It],{object:ie,geometry:be,material:Dt,group:Ue}=ne;if(Dt.side===gi&&ie.layers.test(E.layers)){const de=Dt.side;Dt.side=Jn,Dt.needsUpdate=!0,xs(ie,ht,E,be,Dt,Ue),Dt.side=de,Dt.needsUpdate=!0,wt=!0}}wt===!0&&(vt.updateMultisampleRenderTarget(j),vt.updateRenderTargetMipmap(j))}S.setRenderTarget(at,ct,ut),S.setClearColor(lt,Mt),gt!==void 0&&(E.viewport=gt),S.toneMapping=xt}function di(I,Z,ht){const E=Z.isScene===!0?Z.overrideMaterial:null;for(let O=0,j=I.length;O<j;O++){const it=I[O],{object:at,geometry:ct,group:ut}=it;let xt=it.material;xt.allowOverride===!0&&E!==null&&(xt=E),at.layers.test(ht.layers)&&xs(at,Z,ht,ct,xt,ut)}}function xs(I,Z,ht,E,O,j){F!==null&&O.isNodeMaterial&&F.setObject(I,O),I.onBeforeRender(S,Z,ht,E,O,j),I.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),O.onBeforeRender(S,Z,ht,E,I,j),O.transparent===!0&&O.side===gi&&O.forceSinglePass===!1?(O.side=Jn,O.needsUpdate=!0,S.renderBufferDirect(ht,Z,E,O,I,j),O.side=Qs,O.needsUpdate=!0,S.renderBufferDirect(ht,Z,E,O,I,j),O.side=gi):S.renderBufferDirect(ht,Z,E,O,I,j),I.onAfterRender(S,Z,ht,E,O,j)}function Ji(I,Z,ht){Z.isScene!==!0&&(Z=Qe);const E=ft.get(I),O=L.state.lights,j=L.state.shadowsArray,it=O.state.version,at=Bt.getParameters(I,O.state,j,Z,ht,L.state.lightProbeGridArray),ct=Bt.getProgramCacheKey(at);let ut=E.programs;E.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Z.environment:null,E.fog=Z.fog;const xt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;E.envMap=Ct.get(I.envMap||E.environment,xt),E.envMapRotation=E.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,ut===void 0&&(I.addEventListener("dispose",xn),ut=new Map,E.programs=ut);let gt=ut.get(ct);if(gt!==void 0){if(E.currentProgram===gt&&E.lightsStateVersion===it)return Is(I,at),gt}else at.uniforms=Bt.getUniforms(I),F!==null&&I.isNodeMaterial&&F.build(I,ht,at),I.onBeforeCompile(at,S),gt=Bt.acquireProgram(at,ct),ut.set(ct,gt),E.uniforms=at.uniforms;const wt=E.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(wt.clippingPlanes=ee.uniform),Is(I,at),E.needsLights=wn(I),E.lightsStateVersion=it,E.needsLights&&(wt.ambientLightColor.value=O.state.ambient,wt.lightProbe.value=O.state.probe,wt.sunLights.value=O.state.sun,wt.sunLightShadows.value=O.state.sunShadow,wt.directionalLights.value=O.state.directional,wt.directionalLightShadows.value=O.state.directionalShadow,wt.spotLights.value=O.state.spot,wt.spotLightShadows.value=O.state.spotShadow,wt.rectAreaLights.value=O.state.rectArea,wt.ltc_1.value=O.state.rectAreaLTC1,wt.ltc_2.value=O.state.rectAreaLTC2,wt.pointLights.value=O.state.point,wt.pointLightShadows.value=O.state.pointShadow,wt.hemisphereLights.value=O.state.hemi,wt.sunShadowMatrix.value=O.state.sunShadowMatrix,wt.sunShadowCascade.value=O.state.sunShadowCascade,wt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,wt.spotLightMatrix.value=O.state.spotLightMatrix,wt.spotLightMap.value=O.state.spotLightMap,wt.pointShadowMatrix.value=O.state.pointShadowMatrix),E.lightProbeGrid=L.state.lightProbeGridArray.length>0,E.currentProgram=gt,E.uniformsList=null,gt}function ao(I){if(I.uniformsList===null){const Z=I.currentProgram.getUniforms();I.uniformsList=el.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function Is(I,Z){const ht=ft.get(I);ht.outputColorSpace=Z.outputColorSpace,ht.batching=Z.batching,ht.batchingColor=Z.batchingColor,ht.instancing=Z.instancing,ht.instancingColor=Z.instancingColor,ht.instancingMorph=Z.instancingMorph,ht.skinning=Z.skinning,ht.morphTargets=Z.morphTargets,ht.morphNormals=Z.morphNormals,ht.morphColors=Z.morphColors,ht.morphTargetsCount=Z.morphTargetsCount,ht.numClippingPlanes=Z.numClippingPlanes,ht.numIntersection=Z.numClipIntersection,ht.vertexAlphas=Z.vertexAlphas,ht.vertexTangents=Z.vertexTangents,ht.toneMapping=Z.toneMapping}function jo(I,Z){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;M.setFromMatrixPosition(Z.matrixWorld);for(let ht=0,E=I.length;ht<E;ht++){const O=I[ht];if(O.texture!==null&&O.boundingBox.containsPoint(M))return O}return null}function lo(I,Z,ht,E,O){Z.isScene!==!0&&(Z=Qe),vt.resetTextureUnits();const j=Z.fog,it=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Z.environment:null,at=k===null?S.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ke.workingColorSpace,ct=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,ut=Ct.get(E.envMap||it,ct),xt=E.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,gt=!!ht.attributes.tangent&&(!!E.normalMap||E.anisotropy>0),wt=!!ht.morphAttributes.position,It=!!ht.morphAttributes.normal,Gt=!!ht.morphAttributes.color;let ne=Yi;E.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ne=S.toneMapping);const ie=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,be=ie!==void 0?ie.length:0,Dt=ft.get(E),Ue=L.state.lights;if(_e===!0&&(Ie===!0||I!==D)){const Rt=I===D&&E.id===y;ee.setState(E,I,Rt)}let de=!1;E.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ue.state.version||Dt.outputColorSpace!==at||O.isBatchedMesh&&Dt.batching===!1||!O.isBatchedMesh&&Dt.batching===!0||O.isBatchedMesh&&Dt.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Dt.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Dt.instancing===!1||!O.isInstancedMesh&&Dt.instancing===!0||O.isSkinnedMesh&&Dt.skinning===!1||!O.isSkinnedMesh&&Dt.skinning===!0||O.isInstancedMesh&&Dt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Dt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Dt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Dt.instancingMorph===!1&&O.morphTexture!==null||Dt.envMap!==ut||E.fog===!0&&Dt.fog!==j||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ee.numPlanes||Dt.numIntersection!==ee.numIntersection)||Dt.vertexAlphas!==xt||Dt.vertexTangents!==gt||Dt.morphTargets!==wt||Dt.morphNormals!==It||Dt.morphColors!==Gt||Dt.toneMapping!==ne||Dt.morphTargetsCount!==be||!!Dt.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(de=!0):(de=!0,Dt.__version=E.version);let zt=Dt.currentProgram;de===!0&&(zt=Ji(E,Z,O),F&&E.isNodeMaterial&&F.onUpdateProgram(E,zt,Dt));let xe=!1,he=!1,tn=!1;const Vt=zt.getUniforms(),fe=Dt.uniforms;if(R.useProgram(zt.program)&&(xe=!0,he=!0,tn=!0),E.id!==y&&(y=E.id,he=!0),Dt.needsLights){const Rt=jo(L.state.lightProbeGridArray,O);Dt.lightProbeGrid!==Rt&&(Dt.lightProbeGrid=Rt,he=!0)}if(xe||D!==I){R.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Vt.setValue(et,"projectionMatrix",I.projectionMatrix),Vt.setValue(et,"viewMatrix",I.matrixWorldInverse);const me=Vt.map.cameraPosition;me!==void 0&&me.setValue(et,Ne.setFromMatrixPosition(I.matrixWorld)),W.logarithmicDepthBuffer&&Vt.setValue(et,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(E.isMeshPhongMaterial||E.isMeshToonMaterial||E.isMeshLambertMaterial||E.isMeshBasicMaterial||E.isMeshStandardMaterial||E.isShaderMaterial)&&Vt.setValue(et,"isOrthographic",I.isOrthographicCamera===!0),D!==I&&(D=I,he=!0,tn=!0)}if(Dt.needsLights&&(Ue.state.sunShadowMap.length>0&&Vt.setValue(et,"sunShadowMap",Ue.state.sunShadowMap,vt),Ue.state.directionalShadowMap.length>0&&Vt.setValue(et,"directionalShadowMap",Ue.state.directionalShadowMap,vt),Ue.state.spotShadowMap.length>0&&Vt.setValue(et,"spotShadowMap",Ue.state.spotShadowMap,vt),Ue.state.pointShadowMap.length>0&&Vt.setValue(et,"pointShadowMap",Ue.state.pointShadowMap,vt)),O.isSkinnedMesh){Vt.setOptional(et,O,"bindMatrix"),Vt.setOptional(et,O,"bindMatrixInverse");const Rt=O.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),Vt.setValue(et,"boneTexture",Rt.boneTexture,vt))}O.isBatchedMesh&&(Vt.setOptional(et,O,"batchingTexture"),Vt.setValue(et,"batchingTexture",O._matricesTexture,vt),Vt.setOptional(et,O,"batchingIdTexture"),Vt.setValue(et,"batchingIdTexture",O._indirectTexture,vt),Vt.setOptional(et,O,"batchingColorTexture"),O._colorsTexture!==null&&Vt.setValue(et,"batchingColorTexture",O._colorsTexture,vt));const ve=ht.morphAttributes;if((ve.position!==void 0||ve.normal!==void 0||ve.color!==void 0)&&nt.update(O,ht,zt),(he||Dt.receiveShadow!==O.receiveShadow)&&(Dt.receiveShadow=O.receiveShadow,Vt.setValue(et,"receiveShadow",O.receiveShadow)),(E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial)&&E.envMap===null&&Z.environment!==null&&(fe.envMapIntensity.value=Z.environmentIntensity),fe.dfgLUT!==void 0&&(fe.dfgLUT.value=FM()),he){if(Vt.setValue(et,"toneMappingExposure",S.toneMappingExposure),Dt.needsLights&&Et(fe,tn),j&&E.fog===!0&&jt.refreshFogUniforms(fe,j),jt.refreshMaterialUniforms(fe,E,Q,X,L.state.transmissionRenderTarget[I.id]),Dt.needsLights&&Dt.lightProbeGrid){const Rt=Dt.lightProbeGrid;fe.probesSH.value=Rt.texture,fe.probesMin.value.copy(Rt.boundingBox.min),fe.probesMax.value.copy(Rt.boundingBox.max),fe.probesResolution.value.copy(Rt.resolution)}el.upload(et,ao(Dt),fe,vt)}if(E.isShaderMaterial&&E.uniformsNeedUpdate===!0&&(el.upload(et,ao(Dt),fe,vt),E.uniformsNeedUpdate=!1),E.isSpriteMaterial&&Vt.setValue(et,"center",O.center),Vt.setValue(et,"modelViewMatrix",O.modelViewMatrix),Vt.setValue(et,"normalMatrix",O.normalMatrix),Vt.setValue(et,"modelMatrix",O.matrixWorld),E.uniformsGroups!==void 0){const Rt=E.uniformsGroups;for(let me=0,ce=Rt.length;me<ce;me++){const Ee=Rt[me];bt.update(Ee,zt),bt.bind(Ee,zt)}}return zt}function Et(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.sunLights.needsUpdate=Z,I.sunLightShadows.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function wn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(I,Z,ht){const E=ft.get(I);E.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,E.__autoAllocateDepthBuffer===!1&&(E.__useRenderToTexture=!1),ft.get(I.texture).__webglTexture=Z,ft.get(I.depthTexture).__webglTexture=E.__autoAllocateDepthBuffer?void 0:ht,E.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){const ht=ft.get(I);ht.__webglFramebuffer=Z,ht.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,ht=0){k=I,z=Z,C=ht;let E=null,O=!1,j=!1;if(I){const at=ft.get(I);if(at.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(et.FRAMEBUFFER,at.__webglFramebuffer),P.copy(I.viewport),Y.copy(I.scissor),tt=I.scissorTest,R.viewport(P),R.scissor(Y),R.setScissorTest(tt),y=-1;return}else if(at.__webglFramebuffer===void 0)vt.setupRenderTarget(I);else if(at.__hasExternalTextures)vt.rebindTextures(I,ft.get(I.texture).__webglTexture,ft.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const xt=I.depthTexture;if(at.__boundDepthTexture!==xt){if(xt!==null&&ft.has(xt)&&(I.width!==xt.image.width||I.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(I)}}const ct=I.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(j=!0);const ut=ft.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ut[Z])?E=ut[Z][ht]:E=ut[Z],O=!0):I.samples>0&&vt.useMultisampledRTT(I)===!1?E=ft.get(I).__webglMultisampledFramebuffer:Array.isArray(ut)?E=ut[ht]:E=ut,P.copy(I.viewport),Y.copy(I.scissor),tt=I.scissorTest}else P.copy(dt).multiplyScalar(Q).floor(),Y.copy(Zt).multiplyScalar(Q).floor(),tt=ue;if(ht!==0&&(E=V),R.bindFramebuffer(et.FRAMEBUFFER,E)&&R.drawBuffers(I,E),R.viewport(P),R.scissor(Y),R.setScissorTest(tt),O){const at=ft.get(I.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+Z,at.__webglTexture,ht)}else if(j){const at=Z;for(let ct=0;ct<I.textures.length;ct++){const ut=ft.get(I.textures[ct]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+ct,ut.__webglTexture,ht,at)}}else if(I!==null&&ht!==0){const at=ft.get(I.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,at.__webglTexture,ht)}y=-1};function Ni(I){const Z=ft.get(I);return(Z.__readFormat!==I.format||Z.__readType!==I.type)&&(Z.__readFormat=I.format,Z.__readType=I.type,Z.__formatReadable=W.textureFormatReadable(I.format),Z.__typeReadable=W.textureTypeReadable(I.type)),Z}this.readRenderTargetPixels=function(I,Z,ht,E,O,j,it,at=0){if(!(I&&I.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=ft.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&it!==void 0&&(ct=ct[it]),ct){R.bindFramebuffer(et.FRAMEBUFFER,ct);try{const ut=I.textures[at],xt=ut.format,gt=ut.type;I.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+at);const wt=Ni(ut);if(wt.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-E&&ht>=0&&ht<=I.height-O&&et.readPixels(Z,ht,E,O,Ft.convert(xt),Ft.convert(gt),j)}finally{const ut=k!==null?ft.get(k).__webglFramebuffer:null;R.bindFramebuffer(et.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(I,Z,ht,E,O,j,it,at=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=ft.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&it!==void 0&&(ct=ct[it]),ct)if(Z>=0&&Z<=I.width-E&&ht>=0&&ht<=I.height-O){R.bindFramebuffer(et.FRAMEBUFFER,ct);const ut=I.textures[at],xt=ut.format,gt=ut.type;I.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+at);const wt=Ni(ut);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const It=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,It),et.bufferData(et.PIXEL_PACK_BUFFER,j.byteLength,et.STREAM_READ),et.readPixels(Z,ht,E,O,Ft.convert(xt),Ft.convert(gt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);const Gt=k!==null?ft.get(k).__webglFramebuffer:null;R.bindFramebuffer(et.FRAMEBUFFER,Gt);const ne=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Ag(et,ne,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,It),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,j),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(It),et.deleteSync(ne),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,ht=0){const E=Math.pow(2,-ht),O=Math.floor(I.image.width*E),j=Math.floor(I.image.height*E),it=Z!==null?Z.x:0,at=Z!==null?Z.y:0;vt.setTexture2D(I,0),et.copyTexSubImage2D(et.TEXTURE_2D,ht,0,0,it,at,O,j),R.unbindTexture()},this.copyTextureToTexture=function(I,Z,ht=null,E=null,O=0,j=0){let it,at,ct,ut,xt,gt,wt,It,Gt;const ne=I.isCompressedTexture?I.mipmaps[j]:I.image;if(ht!==null)it=ht.max.x-ht.min.x,at=ht.max.y-ht.min.y,ct=ht.isBox3?ht.max.z-ht.min.z:1,ut=ht.min.x,xt=ht.min.y,gt=ht.isBox3?ht.min.z:0;else{const fe=Math.pow(2,-O);it=Math.floor(ne.width*fe),at=Math.floor(ne.height*fe),I.isDataArrayTexture?ct=ne.depth:I.isData3DTexture?ct=Math.floor(ne.depth*fe):ct=1,ut=0,xt=0,gt=0}E!==null?(wt=E.x,It=E.y,Gt=E.z):(wt=0,It=0,Gt=0);const ie=Ft.convert(Z.format),be=Ft.convert(Z.type);let Dt;Z.isData3DTexture?(vt.setTexture3D(Z,0),Dt=et.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(vt.setTexture2DArray(Z,0),Dt=et.TEXTURE_2D_ARRAY):(vt.setTexture2D(Z,0),Dt=et.TEXTURE_2D),R.activeTexture(et.TEXTURE0),R.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,Z.flipY),R.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),R.pixelStorei(et.UNPACK_ALIGNMENT,Z.unpackAlignment);const Ue=R.getParameter(et.UNPACK_ROW_LENGTH),de=R.getParameter(et.UNPACK_IMAGE_HEIGHT),zt=R.getParameter(et.UNPACK_SKIP_PIXELS),xe=R.getParameter(et.UNPACK_SKIP_ROWS),he=R.getParameter(et.UNPACK_SKIP_IMAGES);R.pixelStorei(et.UNPACK_ROW_LENGTH,ne.width),R.pixelStorei(et.UNPACK_IMAGE_HEIGHT,ne.height),R.pixelStorei(et.UNPACK_SKIP_PIXELS,ut),R.pixelStorei(et.UNPACK_SKIP_ROWS,xt),R.pixelStorei(et.UNPACK_SKIP_IMAGES,gt);const tn=I.isDataArrayTexture||I.isData3DTexture,Vt=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){const fe=ft.get(I),ve=ft.get(Z),Rt=ft.get(fe.__renderTarget),me=ft.get(ve.__renderTarget);R.bindFramebuffer(et.READ_FRAMEBUFFER,Rt.__webglFramebuffer),R.bindFramebuffer(et.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ce=0;ce<ct;ce++)tn&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ft.get(I).__webglTexture,O,gt+ce),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ft.get(Z).__webglTexture,j,Gt+ce)),et.blitFramebuffer(ut,xt,it,at,wt,It,it,at,et.DEPTH_BUFFER_BIT,et.NEAREST);R.bindFramebuffer(et.READ_FRAMEBUFFER,null),R.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(O!==0||I.isRenderTargetTexture||ft.has(I)){const fe=ft.get(I),ve=ft.get(Z);R.bindFramebuffer(et.READ_FRAMEBUFFER,G),R.bindFramebuffer(et.DRAW_FRAMEBUFFER,U);for(let Rt=0;Rt<ct;Rt++)tn?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,fe.__webglTexture,O,gt+Rt):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,fe.__webglTexture,O),Vt?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ve.__webglTexture,j,Gt+Rt):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,ve.__webglTexture,j),O!==0?et.blitFramebuffer(ut,xt,it,at,wt,It,it,at,et.COLOR_BUFFER_BIT,et.NEAREST):Vt?et.copyTexSubImage3D(Dt,j,wt,It,Gt+Rt,ut,xt,it,at):et.copyTexSubImage2D(Dt,j,wt,It,ut,xt,it,at);R.bindFramebuffer(et.READ_FRAMEBUFFER,null),R.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Vt?I.isDataTexture||I.isData3DTexture?et.texSubImage3D(Dt,j,wt,It,Gt,it,at,ct,ie,be,ne.data):Z.isCompressedArrayTexture?et.compressedTexSubImage3D(Dt,j,wt,It,Gt,it,at,ct,ie,ne.data):et.texSubImage3D(Dt,j,wt,It,Gt,it,at,ct,ie,be,ne):I.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,j,wt,It,it,at,ie,be,ne.data):I.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,j,wt,It,ne.width,ne.height,ie,ne.data):et.texSubImage2D(et.TEXTURE_2D,j,wt,It,it,at,ie,be,ne);R.pixelStorei(et.UNPACK_ROW_LENGTH,Ue),R.pixelStorei(et.UNPACK_IMAGE_HEIGHT,de),R.pixelStorei(et.UNPACK_SKIP_PIXELS,zt),R.pixelStorei(et.UNPACK_SKIP_ROWS,xe),R.pixelStorei(et.UNPACK_SKIP_IMAGES,he),j===0&&Z.generateMipmaps&&et.generateMipmap(Dt),R.unbindTexture()},this.initRenderTarget=function(I){ft.get(I).__webglFramebuffer===void 0&&vt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?vt.setTextureCube(I,0):I.isData3DTexture?vt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?vt.setTexture2DArray(I,0):vt.setTexture2D(I,0),R.unbindTexture()},this.resetState=function(){z=0,C=0,k=null,R.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}}const BM=30,zM={"clear-night":{clouds:0},sunny:{clouds:0},exceptional:{clouds:.5},partlycloudy:{clouds:.45},cloudy:{clouds:1},fog:{clouds:1},windy:{clouds:.6},"windy-variant":{clouds:.8},rainy:{clouds:1,rain:.55},pouring:{clouds:1,rain:1},hail:{clouds:1,rain:.8},lightning:{clouds:1,storm:!0},"lightning-rainy":{clouds:1,rain:.8,storm:!0},snowy:{clouds:1,snow:.7},"snowy-rainy":{clouds:1,rain:.4,snow:.4}};function HM(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=[[70,82,44],[118,64,56],[170,78,46],[205,90,32],[42,96,28],[140,92,44]];for(const[s,o,r]of e){const a=t.createRadialGradient(s,o,r*.15,s,o,r);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.6,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const i=new Zi(n);return i.colorSpace=dn,i}function GM(n,{center:t,span:e,bounds:i,low:s=()=>!1,host:o=null}){const r=new Le;r.name="weather",n.add(r);const a=()=>{},l=HM(),d=[],c=7;for(let y=0;y<c;y++){const D=new $o({map:l,transparent:!0,depthWrite:!1,opacity:0,fog:!1}),P=new Hr(D);P.raycast=a,P.renderOrder=2;const Y=e*(.26+.14*(y*37%10)/10);P.scale.set(Y,Y*.5,1),P.userData={a:y/c*Math.PI*2+y%2*.3,r:e*(.62+.12*(y%3)),h:4.6+y%3*.9,rank:y*3%c},P.visible=!1,r.add(P),d.push(P)}const h=900,u=new Float32Array(h*6),f=new Float32Array(h*3);for(let y=0;y<h;y++)f[y*3]=Math.random(),f[y*3+1]=Math.random(),f[y*3+2]=Math.random();const g=new nn;g.setAttribute("position",new Fn(u,3).setUsage(hl));const _=new e0({color:11454719,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),p=new m1(g,_);p.frustumCulled=!1,p.raycast=a,p.visible=!1,p.renderOrder=3,r.add(p);let m=null;function b(){if(m||!o)return;const y=document.createElement("canvas");y.className="rain-flat",o.insertBefore(y,o.firstChild?.nextSibling||null),m={cvs:y,ctx:y.getContext("2d"),raf:0,last:0,drops:[]};for(let P=0;P<140;P++)m.drops.push({x:Math.random(),y:Math.random(),s:.7+Math.random()*.6});const D=P=>{if(m.raf=requestAnimationFrame(D),P-m.last<1e3/24)return;const Y=Math.min(.1,(P-(m.last||P))/1e3);m.last=P;const{cvs:tt,ctx:lt}=m,Mt=Math.min(1.5,window.devicePixelRatio||1),Lt=tt.clientWidth,X=tt.clientHeight;(tt.width!==Math.round(Lt*Mt)||tt.height!==Math.round(X*Mt))&&(tt.width=Math.round(Lt*Mt),tt.height=Math.round(X*Mt)),lt.setTransform(Mt,0,0,Mt,0,0),lt.clearRect(0,0,Lt,X);const Q=(M.snow||0)>(M.rain||0),At=Math.min(1,Math.max(M.rain||0,M.snow||0)),Wt=Math.round(m.drops.length*At),dt=S*.25;lt.strokeStyle=Q?"rgba(255,255,255,0.8)":`rgba(174,200,255,${.22+.18*L})`,lt.fillStyle="rgba(255,255,255,0.85)",lt.lineWidth=1,lt.beginPath();for(let Zt=0;Zt<Wt;Zt++){const ue=m.drops[Zt];ue.y+=Y*(Q?.08:1.1)*ue.s,ue.x+=Y*dt*(Q?.3:1),ue.y>1&&(ue.y-=1,ue.x=Math.random()),ue.x>1?ue.x-=1:ue.x<0&&(ue.x+=1);const ae=ue.x*Lt+(Q?Math.sin(P/700+Zt)*6:0),_e=ue.y*X;Q?(lt.moveTo(ae+1.6,_e),lt.arc(ae,_e,1.6*ue.s,0,Math.PI*2)):(lt.moveTo(ae,_e),lt.lineTo(ae-dt*14,_e-16*ue.s))}Q?lt.fill():lt.stroke()};m.raf=requestAnimationFrame(D)}function A(){m&&(cancelAnimationFrame(m.raf),m.cvs.remove(),m=null)}let M={clouds:0},w=0,L=1,H=0,T=6,x=3,S=.15,B=0,F=0,V=0,G=3;const U=e*.62;function z(y){const D=M.rain||0,P=M.snow||0,Y=Math.round(h*Math.min(1,Math.max(D,P)));g.setDrawRange(0,Y*2);const tt=P>D?1.4:9,lt=P>D?.06:.32;for(let Mt=0;Mt<Y;Mt++){const Lt=Mt*3,X=t.x-U+f[Lt]*U*2,Q=t.z-U+f[Lt+2]*U*2,At=X>i.minX&&X<i.maxX&&Q>i.minZ&&Q<i.maxZ,Wt=T-(At?x:H);f[Lt+1]=(f[Lt+1]+y*tt/Wt)%1;const dt=f[Lt+1],Zt=P>D?Math.sin(F*1.3+Mt)*.12:0,ue=X+S*dt*.6+Zt,ae=Q+B*dt*.6,_e=T-dt*Wt,Ie=Mt*6;u[Ie]=ue,u[Ie+1]=_e,u[Ie+2]=ae,u[Ie+3]=ue-S*lt*.6,u[Ie+4]=_e+lt,u[Ie+5]=ae-B*lt*.6}g.attributes.position.needsUpdate=!0,_.color.set(P>D?16777215:11454719),_.opacity=(P>D?.85:.38)*(.6+.4*L)}function C(){const y=new Xt("#5d6679").lerp(new Xt(M.rain||M.storm?"#c9ced8":"#ffffff"),L);d.forEach(D=>{const P=D.userData.rank<Math.round(w*c)?1:0;D.material.opacity=P*(.42+.3*L)*Math.min(1,w*1.6),D.material.color.copy(y),V>0&&D.material.color.lerp(new Xt("#ffffff"),V),D.visible=D.material.opacity>.01})}function k(){for(const y of d){const{a:D,r:P,h:Y}=y.userData;y.position.set(t.x+Math.cos(D)*P,H+Y,t.z+Math.sin(D)*P)}}return{root:r,set(y){M={clouds:0,...y?zM[y.condition]||{}:{}};const D=Number(y?.windBearing),P=Math.min(1.2,(Number(y?.windSpeed)||10)/30);if(Number.isFinite(D)){const Y=(D+180)*Math.PI/180;S=Math.sin(Y)*P,B=-Math.cos(Y)*P}this.refresh(),k(),C()},refresh(){const y=!!(M.rain||M.snow);p.visible=y&&!s(),p.visible&&z(0),y&&s()?b():A()},place(y,D){H=y.elevation,x=H+(y.wallHeight||3)+.05,T=x+3.5,L=D,k(),C(),p.visible&&z(0)},get overcast(){return M.clouds||0},get flash(){return V},get animating(){return p.visible||!!M.storm||Math.abs(w-(M.clouds||0))>.01||V>0},update(y){F+=y;let D=!1;const P=M.clouds||0;if(Math.abs(w-P)>.01?(w+=(P-w)*(1-Math.exp(-y*1.5)),D=!0):w!==P&&(w=P,D=!0),w>0)for(const Y of d)Y.userData.a+=y*.012;return M.storm&&(G-=y,G<=0&&(V=1,G=4+Math.random()*8)),V>0&&(V=Math.max(0,V-y*3.2),D=!0),w>0&&(k(),C()),p.visible&&(z(y),D=!0),D},dispose(){A(),l.dispose(),g.dispose(),_.dispose(),d.forEach(y=>y.material.dispose()),r.parent?.remove(r)}}}const VM=new URL("media/acs-tv.jpg",document.baseURI).href;class Ul{constructor(){this.color=new Xt("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new A1().load(VM,t=>{try{const e=document.createElement("canvas");e.width=e.height=8;const i=e.getContext("2d");i.drawImage(t.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let d=0;d<s.length;d+=4)o+=s[d],r+=s[d+1],a+=s[d+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,dn).multiplyScalar(2.2)}catch{}this.pending=!0,Ul.onReady?.()}),this.texture.colorSpace=dn}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const nl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ko{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $M=new Dl(-1,1,1,-1,0,1);class WM extends nn{constructor(){super(),this.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Oe([0,2,0,0,2,0],2))}}const XM=new WM;class Ol{constructor(t){this._mesh=new re(XM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$M)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class qM extends Ko{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof fn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=no.clone(t.uniforms),this.material=new fn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ol(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class yf extends Ko{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class YM extends Ko{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class KM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new se);this._width=i.width,this._height=i.height,e=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qM(nl),this.copyPass.material.blending=qi,this.timer=new U1}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}yf!==void 0&&(r instanceof yf?i=!0:r instanceof YM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ZM extends Ko{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const jM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Xo extends Ko{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new se(t.x,t.y):new se(256,256),this.clearColor=new Xt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(o,r,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Ln(o,r,{type:kn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new Ln(o,r,{type:kn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),r=Math.round(r/2)}const a=jM;this.highPassUniforms=no.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new se(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=no.clone(nl.uniforms),this.blendMaterial=new fn({uniforms:this.copyUniforms,vertexShader:nl.vertexShader,fragmentShader:nl.fragmentShader,premultipliedAlpha:!0,blending:al,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xt,this._oldClearAlpha=1,this._basic=new ci,this._fsQuad=new Ol(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new se(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Xo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Xo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],l=r+1<t?e[r+1]:0,d=a+l;s.push((r*a+(r+1)*l)/d),o.push(d)}return new fn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new fn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Xo.BlurDirectionX=new se(1,0);Xo.BlurDirectionY=new se(0,1);const Da={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class JM extends Ko{constructor(){super(),this.isOutputPass=!0,this.uniforms=no.clone(Da.uniforms),this.material=new r0({name:Da.name,uniforms:this.uniforms,vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader}),this._fsQuad=new Ol(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ke.getTransfer(this._outputColorSpace)===We&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===El?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_u&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ur=new q;function mi(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;ur.copy(t),ur[i]=0,ur.normalize();const d=.5*r/(r+a),c=1-ur.angleTo(n)/l;return Math.sign(ur[e])===1?c*d:a/(r+a)+d+d*(1-c)}class Bu extends qn{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new q,d=new q,c=new q(t,e,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new q,p=.5/r;for(let m=0,b=0;m<h.length;m+=3,b+=2)switch(l.fromArray(h,m),d.copy(l),d.x-=Math.sign(d.x)*p,d.y-=Math.sign(d.y)*p,d.z-=Math.sign(d.z)*p,d.normalize(),h[m+0]=c.x*Math.sign(l.x)+d.x*o,h[m+1]=c.y*Math.sign(l.y)+d.y*o,h[m+2]=c.z*Math.sign(l.z)+d.z*o,u[m+0]=d.x,u[m+1]=d.y,u[m+2]=d.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[b+0]=mi(_,d,"z","y",o,i),f[b+1]=1-mi(_,d,"y","z",o,e);break;case 1:_.set(-1,0,0),f[b+0]=1-mi(_,d,"z","y",o,i),f[b+1]=1-mi(_,d,"y","z",o,e);break;case 2:_.set(0,1,0),f[b+0]=1-mi(_,d,"x","z",o,t),f[b+1]=mi(_,d,"z","x",o,i);break;case 3:_.set(0,-1,0),f[b+0]=1-mi(_,d,"x","z",o,t),f[b+1]=1-mi(_,d,"z","x",o,i);break;case 4:_.set(0,0,1),f[b+0]=1-mi(_,d,"x","y",o,t),f[b+1]=1-mi(_,d,"y","x",o,e);break;case 5:_.set(0,0,-1),f[b+0]=mi(_,d,"x","y",o,t),f[b+1]=1-mi(_,d,"y","x",o,e);break}}static fromJSON(t){return new Bu(t.width,t.height,t.depth,t.segments,t.radius)}}const Mf=new Map,zu=new WeakSet,QM=n=>zu.has(n);function st(n,{rough:t=.85,metal:e=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,t,e,i,s,o].join("|");let a=Mf.get(r);return a||(a=new _i({color:n,roughness:t,metalness:e}),i&&(a.emissive=new Xt(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),zu.add(a),Mf.set(r,a)),a}function J(n,t,e,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,t,e)/2-.001)),r=o>.002?new Bu(n,t,e,2,o):new qn(n,t,e);return r.translate(0,t/2,0),new re(r,i)}function Jt(n,t,e,i,s=28){const o=new Tn(n,t,e,s);return o.translate(0,e/2,0),new re(o,i)}function $(n,t=0,e=0,i=0){return n.position.set(t,e,i),n}function Ps(n){let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const bf=2.4;function Zo(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new Zi(e);return i.wrapS=i.wrapT=Or,i.colorSpace=dn,i.anisotropy=8,i}function io(n,t){const e=new Xt(n),i={};return e.getHSL(i),e.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+t))),`#${e.getHexString()}`}function wf(n){return Zo(1024,(t,e)=>{const i=Ps(n.length*97+n.charCodeAt(3)),s=16,o=e/s;for(let r=0;r<s;r++){let a=-i()*e*.5;for(;a<e;){const l=e*(.35+i()*.35);t.fillStyle=io(n,(i()-.5)*.09),t.fillRect(a,r*o,l,o),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*o,1.5,o),t.strokeStyle="rgba(0,0,0,0.05)";for(let d=0;d<3;d++){const c=r*o+i()*o;t.beginPath(),t.moveTo(a,c),t.lineTo(a+l,c+(i()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*o,e,1.5)}})}function Sf(n,t,e){return Zo(512,(i,s)=>{const o=Ps(t*31+n.charCodeAt(2)),r=s/t;i.fillStyle=e,i.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)i.fillStyle=io(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function t2(){return Zo(512,(n,t)=>{const e=Ps(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,t,t);const i=12,s=t/6,o=t/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<t+s;l+=s)n.fillStyle=io("#9b958c",(e()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function e2(){return Zo(512,(n,t)=>{const e=Ps(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,t,t);for(let i=0;i<9e3;i++)n.fillStyle=io("#5d8a44",(e()-.5)*.18),n.fillRect(e()*t,e()*t,1.5,3)})}function n2(){return Zo(512,(n,t)=>{const e=Ps(9091),i=2,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=io("#ecebe7",(e()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+e()*.18})`,n.lineWidth=.6+e()*1.6;let l=o*s+e()*s,d=r*s;for(n.beginPath(),n.moveTo(l,d);d<(r+1)*s;)l+=(e()-.5)*34,d+=10+e()*18,n.lineTo(l,d);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,t),n.fillRect(0,o*s-.75,t,1.5)})}function i2(){return Zo(512,(n,t)=>{const e=Ps(5150),i=4,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=io("#6b7079",(e()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=io("#6b7079",(e()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+e()*s,r*s+e()*s,l?3:1,l?1:3)}}})}const Ef={marble:n2,carpet:i2,paving:t2,grass:e2,oak:()=>wf("#c7a47c"),walnut:()=>wf("#94705a"),tile:()=>Sf("#d5dade",4,"#aab0b8"),stone:()=>Sf("#a2a7ae",3,"#7c828b")},Ia=new Map;function s2(n){const t=Ef[n]?n:"oak";return Ia.has(t)||(Ia.set(t,new _i({map:Ef[t](),roughness:t==="marble"?.28:t==="tile"||t==="stone"?.55:t==="grass"||t==="paving"||t==="carpet"?.95:.75})),zu.add(Ia.get(t))),Ia.get(t)}function o2(n,t){const e=new Ri(n.w,n.d);e.rotateX(-Math.PI/2),e.translate(n.x+n.w/2,0,n.z+n.d/2);const i=e.attributes.position,s=e.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/bf,i.getZ(r)/bf);const o=new re(e,s2(t));return o.receiveShadow=!0,o}const Oo=.2,_0=.1,Tf=.14,Po=1e-4,Af=.15,Cf=.05,r2=.28,hr=n=>Math.round(n*1e3);function a2(n){const t=new Map,e=(a,l)=>{const d=`${a}:${hr(l)}`;return t.has(d)||t.set(d,{axis:a,c:l,edges:[],openings:[]}),t.get(d)};for(const a of n.roomParts)e("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),e("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),e("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),e("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],d=l?`x:${hr(a.from[1])}`:`z:${hr(a.from[0])}`,c=t.get(d);if(!c)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of t.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[hr(c.a),hr(c.b)]))].sort((c,h)=>c-h).map(c=>c/1e3),d=[];for(let c=0;c<l.length-1;c++){const h=(l[c]+l[c+1])/2,u=a.edges.filter(_=>_.a<h&&h<_.b);if(!u.length||u.length>1&&u.every(_=>_.room===u[0].room))continue;const f={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:u.length>1?"interior":"exterior",inside:u[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},g=d[d.length-1];g&&Math.abs(g.b-f.a)<Po&&g.kind===f.kind&&g.inside===f.inside&&g.opening===f.opening?g.b=f.b:d.push(f)}d.forEach((c,h)=>{c.freeA=!(d[h-1]&&Math.abs(d[h-1].b-c.a)<Po),c.freeB=!(d[h+1]&&Math.abs(d[h+1].a-c.b)<Po)}),i.push(...d)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?Oo:_0)/2,r=(a,l)=>i.filter(d=>d.axis!==a.axis&&s(d)&&Math.abs(d.c-l)<Po&&d.a-Po<=a.c&&a.c<=d.b+Po);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function l2(n){const t=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,d,c,h,u,f]of a){const g=u==="h"?d:l;let _=[[u==="h"?l:d,u==="h"?c:h]];for(const p of n){if(!(u==="h"?f<0?Math.abs(p.z+p.d-g)<1e-6:Math.abs(p.z-g)<1e-6:f<0?Math.abs(p.x+p.w-g)<1e-6:Math.abs(p.x-g)<1e-6))continue;const[b,A]=u==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];_=_.flatMap(([M,w])=>[[M,Math.min(w,b)],[Math.max(M,A),w]].filter(([L,H])=>H-L>1e-6))}for(const[p,m]of _)t.push(u==="h"?[p,g,m,g]:[g,p,g,m])}}return t}function c2(n,t=n.levels[0]){const e=new Le,i=[],s=t.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(S=>S.level===t.id),a=n.openings.filter(S=>S.level===t.id),{minX:l,minZ:d,maxX:c,maxZ:h}=t.bounds;if(t.elevation===0){const S=J(c-l+.7,.3,h-d+.7,st("#141927",{rough:.9}),{r:.12});$(S,(l+c)/2,-.305,(d+h)/2),S.receiveShadow=!0,e.add(S)}else{const S=st("#1d2232",{rough:.9});for(const B of r){const F=J(B.w+Oo,rl-.01,B.d+Oo,S,{r:0});$(F,B.x+B.w/2,-rl,B.z+B.d/2),F.receiveShadow=!0,e.add(F)}}for(const S of r){const B=o2(S,S.floor);B.userData={kind:"room",id:S.id},i.push(B),e.add(B)}const u=new ci({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:gi}),f=o+.06;for(const S of new Set(r.filter(B=>B.active===!1).map(B=>B.id))){const B=r.filter(F=>F.id===S);for(const F of B){const V=new re(new Ri(F.w,F.d),u);V.rotation.x=-Math.PI/2,V.position.set(F.x+F.w/2,f+.002,F.z+F.d/2),V.renderOrder=5,e.add(V)}for(const[F,V,G,U]of l2(B)){const z=Math.hypot(G-F,U-V),C=new re(new Ri(z,f),u);C.position.set((F+G)/2,f/2+.002,(V+U)/2),V===U?C.rotation.y=0:C.rotation.y=Math.PI/2,C.renderOrder=5,e.add(C)}}const g=st(t.wallColor||"#e7e3db",{rough:.95}),_=st("#262b3a",{rough:.8}),p=[g,g,_,g,g,g],m=new ci({colorWrite:!1,depthWrite:!1}),b=new _i({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),A=st("#2c3142",{rough:.6}),M=(S,B,F,V,G,U,z=p,C=e)=>{const k=F-B,y=S.axis==="x"?new qn(k,G-V,U):new qn(U,G-V,k),D=new re(y,z),P=(B+F)/2;return D.position.set(S.axis==="x"?P:S.c,(V+G)/2,S.axis==="x"?S.c:P),D.castShadow=D.receiveShadow=!0,C.add(D),D},w=new Map,L=(S,B)=>{const F=`${S},${B}`;if(!w.has(F)){const V={nx:S,nz:B,tall:new Le,curb:new Le,near:null,up:1};e.add(V.tall,V.curb),w.set(F,V)}return w.get(F)},H=r.filter(S=>!S.outdoor);for(const S of a2({roomParts:H,openings:a})){const B=S.kind==="exterior",F=B?Oo:_0,V=S.a-S.extA,G=S.b+S.extB,U=S.opening?.type;let z=e;if(B&&U!=="open"){const k=(y,D)=>{const P=M(S,V,G,y,D,F+.02,m,e);P.receiveShadow=!1};U==="window"?(k(0,S.opening.sill),k(Math.min(S.opening.head,s),s+.05)):k(0,s+.05)}if(B){const k=L(S.axis==="z"?-S.inside:0,S.axis==="x"?-S.inside:0);U!=="door"&&M(S,V,G,0,Tf,F,p,k.curb),z=k.tall}if(U==="door"||U==="open")continue;const C=B?s:o;if(U==="window"&&B){const{sill:k,head:y}=S.opening;M(S,V,G,0,k,F,p,z),M(S,V,G,Math.min(y,s),s,F,p,z);const D=M(S,V,G,k,y,.03,b,z);D.castShadow=!1;const P=.05,Y=[[V,V+P,k,y],[G-P,G,k,y],[V,G,k,k+P],[V,G,y-P,y]];G-V>1.2&&Y.push([(V+G)/2-P/2,(V+G)/2+P/2,k,y]);for(const[tt,lt,Mt,Lt]of Y)M(S,tt,lt,Mt,Lt,.07,A,z);continue}U!=="window"&&(M(S,V,G,0,C,F,p,z),!B&&o<s&&(M(S,V,G,o,s,.04,m).receiveShadow=!1))}for(const S of H){const B=new re(new qn(S.w+Oo,.06,S.d+Oo),m);B.position.set(S.x+S.w/2,s+.03,S.z+S.d/2),B.castShadow=!0,e.add(B)}const T=Tf/s,x=S=>{const B=S.up===0;S.curb.visible=B,S.tall.visible=!B,S.tall.scale.y=T+(1-T)*S.up*S.up*(3-2*S.up)};return{group:e,floors:i,glass:b,view(S,B){for(const F of w.values()){const V=F.nx*S+F.nz*B;F.near===null?(F.near=V>Af,F.up=F.near?0:1,x(F)):F.near=V>Af+(F.near?-Cf:Cf)}},update(S){let B=!1,F=!1;for(const V of w.values()){const G=V.near?0:1;if(V.up===G)continue;const U=S/r2;V.up=G>V.up?Math.min(G,V.up+U):Math.max(G,V.up-U),x(V),V.up===G?F=!0:B=!0}return B?"moving":F?"stopped":null}}}const As="#a98459",Do="#5a4334",rs="#eceae5",gn="#1b1c21",Io="#9a9fa8",en=(...n)=>{const t=new Le;return t.add(...n.flat().filter(Boolean)),t};function il(n,t=.75){return`#${new Xt(n).multiplyScalar(t).getHexString()}`}function zi(n,t,e,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push($(Jt(o,o*.8,e,i,10),a*(n/2-s),0,l*(t/2-s)));return r}function Rf(n,t,e,i){const s=st(e,{rough:1}),o=st(il(e,.82),{rough:1}),r=.2,a=n-r*2,l=[...zi(n,t,.1,st(gn,{rough:.5}),.08),$(J(n,.2,t,o,{r:.05}),0,.1,0),$(J(a,.52,.24,o,{r:.09}),0,.3,-t/2+.12)];for(const c of[-1,1])l.push($(J(r,.36,t,o,{r:.08}),c*(n/2-r/2),.3,0));const d=a/i;for(let c=0;c<i;c++){const h=-a/2+d*(c+.5);l.push($(J(d-.02,.17,t-.3,s,{r:.06}),h,.3,.1));const u=$(J(d-.04,.36,.16,s,{r:.07}),h,.46,-t/2+.3);u.rotation.x=-.14,l.push(u)}return en(l)}function Na(n=gn){const t=st(n,{rough:.7}),e=$(J(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,en(...zi(.42,.42,.44,t,.04,.015),$(J(.44,.05,.44,t,{r:.02}),0,.42,0),e)}const Lf=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],Pf=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],Df=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function Ua({pose:n="stand",look:t=0,shirt:e,pants:i="#232a3a"}={}){const s=st(e||Lf[t%Lf.length],{rough:.85}),o=st(i,{rough:.85}),r=st(Pf[t%Pf.length],{rough:.7}),a=st(Df[t%Df.length],{rough:.9}),l=st("#141414",{rough:.6}),d=new re(new Gi(.105,18,14),r),c=new re(new Gi(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new Le;return n==="sit"?(h.add($(J(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),$(J(.3,.47,.12,o,{r:.04}),0,.02,.36),$(J(.3,.05,.22,l,{r:.02}),0,0,.42),$(J(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),$(J(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),$(J(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),$(J(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),$(J(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),$(J(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),d.position.set(0,.49+.8,-.05)):(h.add($(J(.13,.82,.15,o,{r:.05}),-.085,.03,0),$(J(.13,.82,.15,o,{r:.05}),.085,.03,0),$(J(.14,.05,.26,l,{r:.02}),-.085,0,.04),$(J(.14,.05,.26,l,{r:.02}),.085,0,.04),$(J(.4,.6,.23,s,{r:.08}),0,.82,0),$(J(.085,.58,.1,s,{r:.04}),-.245,.84,0),$(J(.085,.58,.1,s,{r:.04}),.245,.84,0),$(J(.08,.08,.08,r,{r:.03}),0,1.4,0)),d.position.set(0,1.56,0)),c.position.copy(d.position).add(new q(0,.012,-.012)),h.add(d,c),h}function d2(n){return[$(J(n,.04,.65,st(As,{rough:.55}),{r:.012}),0,.72,0),...zi(n,.65,.72,st(gn),.06,.02),$(J(.56,.34,.025,st(gn,{rough:.3}),{r:.008}),0,.86,-.18),$(J(.2,.1,.12,st(gn),{r:.008}),0,.76,-.18)]}function Hs(n,t,e,i,s,o){const r=[];for(let a=1;a<s;a++)r.push($(J(.008,t,.006,o,{r:0}),-n/2+n/s*a,e,i));return r}const x0={rug({size:n=[2,1.4],color:t="#3b4a66"}){const e=en($(J(n[0],.016,n[1],st(t,{rough:1}),{r:.006}),0,0,0),$(J(n[0]-.24,.018,n[1]-.24,st(il(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:n=2.2,color:t="#8b93a7"}){const e=Rf(n,.95,t,n>2?3:2),i=$(J(.36,.36,.12,st("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),e.add(i),e},armchair({color:n="#c28a5a"}){return Rf(.92,.88,n,1)},coffeeTable({width:n=1.1}){const t=st(As,{rough:.6});return en($(J(n,.04,.58,t,{r:.015}),0,.36,0),$(J(n-.16,.02,.44,st(gn,{rough:.5}),{r:.008}),0,.14,0),...zi(n,.58,.36,st(gn,{rough:.5}),.07,.015),$(J(.24,.035,.17,st("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),$(Jt(.05,.04,.09,st(rs,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const t=n*.84,e=t*.5625,i=new _i({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return en($(J(n,.36,.4,st(Do,{rough:.6}),{r:.015}),0,.1,0),...zi(n,.4,.1,st(gn),.08,.015),...Hs(n,.3,.13,.2,3,st(gn)),$(J(t+.03,e+.03,.035,st(gn,{rough:.4}),{r:.008}),0,.72,-.15),$(J(t-.02,e-.02,.01,i,{r:0}),0,.745,-.129),$(J(.5,.07,.09,st("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return en($(J(n,.36,.4,st(Do,{rough:.6}),{r:.015}),0,.1,0),...zi(n,.4,.1,st(gn),.08,.015),...Hs(n,.3,.13,.2,3,st(gn)))},sideboard({width:n=1.6}){return en(...zi(n,.42,.16,st(gn),.07,.015),$(J(n,.6,.42,st(As,{rough:.6}),{r:.015}),0,.16,0),...Hs(n,.54,.19,.21,4,st(Do)),$(Jt(.07,.05,.26,st("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),$(J(.3,.05,.2,st("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:t=6}){const i=st("#b48d63",{rough:.55}),s=en($(J(n,.05,.95,i,{r:.02}),0,.71,0),...zi(n,.95,.71,st(gn,{rough:.5}),.1,.028),$(Jt(.16,.1,.07,st(rs,{rough:.4})),0,.76,0)),o=Math.ceil(t/2);for(let r=0;r<t;r++){const a=r<o?1:-1,l=r<o?r:r-o,d=r<o?o:t-o,c=Na("#2b2e37");c.position.set(-n/2+n/d*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:t=3}){const e=en($(J(n-.12,.88,.62,st("#39424f",{rough:.7}),{r:.015}),0,0,-.04),$(J(n,.05,.86,st("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<t;i++){const s=-n/2+n/t*(i+.5);e.add(en($(Jt(.16,.16,.012,st(gn,{rough:.4})),s,0,.62),$(Jt(.015,.015,.64,st(Io,{rough:.3,metal:.8}),10),s,0,.62),$(Jt(.17,.15,.05,st("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:n=3,upper:t=!0}){const e=st("#e4e1da",{rough:.6}),i=st("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=en($(J(n,.86,.6,e,{r:.008}),0,0,0),...Hs(n,.78,.06,.3,s,i),$(J(n+.02,.04,.63,st("#33363d",{rough:.35}),{r:.008}),0,.86,.005),$(J(.58,.012,.5,st("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),$(J(.5,.012,.38,st(Io,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),$(Jt(.015,.015,.24,st(Io,{rough:.25,metal:.9}),10),n/4,.9,-.22));return t&&o.add($(J(n,.72,.35,e,{r:.008}),0,1.48,-.125),...Hs(n,.66,1.51,.05,s,i),$(J(.7,.1,.42,st("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=st("#c5c9d0",{rough:.35,metal:.5});return en($(J(.7,1.92,.68,n,{r:.025}),0,0,0),$(J(.66,.008,.005,st("#7c8088"),{r:0}),0,1.25,.34),$(J(.02,.5,.03,st("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),$(J(.02,.4,.03,st("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:t="#7f8fb5"}){const i=st("#f1efea",{rough:1}),s=en($(J(n+.1,.26,2.1+.04,st(Do,{rough:.7}),{r:.03}),0,.04,0),$(J(n+.16,1.02,.1,st(il(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),$(J(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),$(J(n+.05,.13,2.1*.63,st(t,{rough:1}),{r:.06}),0,.4,2.1*.17),$(J(n+.06,.05,.3,st(il(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=$(J(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return en($(J(.46,.44,.4,st(As,{rough:.6}),{r:.015}),0,.06,0),...zi(.46,.4,.06,st(gn),.06,.014),$(J(.4,.006,.005,st(Do),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const t=en(...zi(n,.45,.1,st(gn),.06,.015),$(J(n,.74,.45,st(rs,{rough:.6}),{r:.015}),0,.1,0),$(Jt(.09,.07,.18,st("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let e=1;e<3;e++)t.add($(J(n-.06,.006,.005,st("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:n=1.2}){const t=Ps(Math.round(n*1e3)),e=[st("#3f7d52",{rough:.9}),st("#4f9462",{rough:.9}),st("#35694a",{rough:.9})],i=en($(Jt(.17,.12,.3,st("#d7d0c4",{rough:.8})),0,0,0),$(Jt(.15,.15,.02,st("#3a2c22",{rough:1})),0,.285,0),$(Jt(.015,.02,n*.55,st("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),d=t()*Math.PI*2,c=new re(new Nu(.13+t()*.1,1),e[o%3]);c.position.set(Math.cos(d)*l*t(),a,Math.sin(d)*l*t()),c.scale.y=.75+t()*.3,i.add(c)}return i},vanity({width:n=1}){const t=new _i({color:"#b9c7dc",roughness:.12,metalness:.9});return en($(J(n,.62,.48,st(As,{rough:.6}),{r:.012}),0,.2,0),...Hs(n,.56,.23,.24,2,st(Do)),$(J(n+.03,.04,.5,st(rs,{rough:.25}),{r:.012}),0,.82,0),$(Jt(.19,.15,.1,st(rs,{rough:.2})),0,.86,.02),$(Jt(.012,.012,.2,st(Io,{rough:.2,metal:.9}),10),0,.86,-.18),$(J(n*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return en($(J(1.7,.56,.78,st(rs,{rough:.25}),{r:.1}),0,0,0),$(J(1.5,.02,.58,st("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),$(Jt(.014,.014,.2,st(Io,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=st(rs,{rough:.25}),t=$(Jt(.19,.13,.4,n),0,0,.1);t.scale.z=1.25;const e=$(Jt(.2,.2,.03,n),0,.4,.1);return e.scale.z=1.25,en($(J(.38,.78,.17,n,{r:.03}),0,0,-.24),t,e)},desk({width:n=1.4,staff:t=!1,look:e=0}){const i=Na("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...d2(n),i];if(t){const o=Ua({pose:"sit",look:e});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return en(...s)},person({pose:n="stand",look:t=0,shirt:e,pants:i}){return n!=="sit"?Ua({pose:n,look:t,shirt:e,pants:i}):en(Na("#2b2e37"),Ua({pose:n,look:t,shirt:e,pants:i}))},wardrobe({width:n=1.6,height:t=2.1}){return en($(J(n,t,.6,st(rs,{rough:.6}),{r:.015}),0,0,0),...Hs(n,t-.08,.04,.3,Math.max(2,Math.round(n/.55)),st("#b9b6ae")))},bookshelf({width:n=1,height:t=1.8}){const e=Ps(Math.round(n*100+t*7)),i=st(As,{rough:.6}),s=en($(J(n,t,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add($(J(.03,t,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(t-.03)*(a/o);if(s.add($(J(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let d=-n/2+.06;for(;d<n/2-.12;){const c=.03+e()*.04,h=.2+e()*.1;s.add($(J(c,h,.2,st(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),d+c/2,l+.03,0)),d+=c+.004,e()<.12&&(d+=.12)}}return s},counter({width:n=2.4,depth:t=1.6,staff:e=!1,look:i=1}){const s=st(rs,{rough:.45}),o=st(As,{rough:.5}),r=t/2,a=Na("#2b2e37");return a.position.z=r-1,en($(J(n,1.08,.1,s,{r:.02}),0,0,r-.05),$(J(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),$(J(.1,1.08,t,s,{r:.02}),-n/2+.05,0,0),$(J(.1,1.08,t,s,{r:.02}),n/2-.05,0,0),$(J(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),$(J(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),$(J(.5,.32,.025,st(gn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...e?[$(Ua({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:t=.9,height:e=1.78}){const i=t/2,s=st("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return en($(J(n,e-.09,t,st("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),$(J(n*.62,e*.17,.02,s,{r:.005}),0,e*.58,i+.012),$(J(n*.7,.04,.16,st(Io,{rough:.35,metal:.6}),{r:.01}),0,e*.47,i+.07),$(J(n+.016,.09,t+.016,st("#1f4e9c",{rough:.4}),{r:.02}),0,e-.09,0))},stairs({width:n=1,depth:t=2.8,height:e=2.9}){const i=Math.max(3,Math.round(e/.18)),s=e/i,o=t/i,r=st("#d9d4cb",{rough:.9}),a=st(As,{rough:.6}),l=new Le;for(let f=0;f<i;f++){const g=t/2-o*(f+.5);l.add($(J(n,s*f+s-.03,o,r,{r:0}),0,0,g)),l.add($(J(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,g))}const d=st(gn,{rough:.5}),c=Math.atan2(e,t),h=Math.hypot(e,t),u=$(J(.04,.04,h,d,{r:.015}),n/2-.03,e/2+.9,0);u.rotation.x=c,l.add(u);for(const f of[.1,.5,.9])l.add($(J(.025,.9,.025,d,{r:0}),n/2-.03,e*f,t/2-t*f));return l}},gl=Object.keys(x0);function u2(n){const t=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"tvStand":return[t||1.5,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,n.depth||2.8];case"counter":return[t||2.4,n.depth||1.6];case"atm":return[t||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function h2(n){const t=new Le;for(const e of n){const i=x0[e.type];if(!i||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}const s=i(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=vs.degToRad(e.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),t.add(s)}return t}const wc=n=>n==null?[]:Array.isArray(n)?n:[n],Sc=n=>n.split(".")[1]||"",f2=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),p2={s:1,sec:1,min:60,h:3600};function If(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const t=n.split(":").map(Number);return t.some(e=>!Number.isFinite(e))?null:t.length===3?t[0]*3600+t[1]*60+t[2]:t.length===2?t[0]*3600+t[1]*60:t[0]}if(typeof n=="object"){const t=e=>Number(n[e])||0;return t("days")*86400+t("hours")*3600+t("minutes")*60+t("seconds")+t("milliseconds")/1e3}return null}async function m2(n){const t=Be(),e=new Map;if(!t?.states)return e;const i=t.states,s=t.entities||{},o=new Map;for(const[p,m]of Object.entries(s))m?.device_id&&o.set(m.device_id,[...o.get(m.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,d=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(d.map(p=>t.callWS?.({type:"automation/config",entity_id:p}).then(m=>[p,m?.config],()=>[p,null])));let h=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await t.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,g=p=>wc(p).map(f).filter(Boolean),_=(p,m)=>{const b=p.action??p.service;return typeof b=="string"&&/\.turn_off$/.test(b)?[...g(p.target?.entity_id),...g(p.entity_id),...g(p.data?.entity_id)].includes(m):p.type==="turn_off"&&f(p.entity_id)===m};for(const[p,m]of c){if(!m)continue;const b=wc(m.actions??m.action).filter(A=>A&&A.enabled!==!1);for(const A of wc(m.triggers??m.trigger)){if(!A||A.enabled===!1)continue;const M=A.trigger??A.platform;if(M==="state"&&String(A.to)==="on"||M==="device"&&A.type==="turned_on")for(const L of g(A.entity_id)){const H=b.findIndex(S=>_(S,L));if(H<0)continue;const T=If(A.for);let x=null;if(T)x={mode:"for",delay:T};else{const S=b.slice(0,H).filter(B=>B.delay!=null).reduce((B,F)=>B+(If(F.delay)??NaN),0);S>0&&(x={mode:"delay",delay:S})}x&&l.set(L,[...l.get(L)||[],{...x,automation:p,name:i[p]?.attributes?.friendly_name||m.alias||p}])}}}for(const p of n.lights){const m=p.link?.service==="homeassistant"?p.link.id:null;if(!m)continue;const b=r(m),A=Sc(m),M=(S,B)=>b.find(F=>a(F)===S)||(i[B]?B:null),w={entity:m,autos:l.get(m)||[]},L=M("auto_off_at",`sensor.${A}_auto_off_at`);L&&(w.tplink={at:L,enabled:M("auto_off_enabled",`switch.${A}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${A}_turn_off_in`)});const H=b.filter(S=>S.startsWith("number.")&&/timer|countdown/i.test(`${S} ${s[S]?.name||""}`)),T=(S,B)=>{let F=0;for(;F<S.length&&S[F]===B[F];)F++;return F},x=H.sort((S,B)=>T(Sc(B),A)-T(Sc(S),A))[0];x&&(w.countdown=x),(w.tplink||w.countdown||w.autos.length)&&e.set(p.id,w)}return e}function g2(n,t,e=Date.now(),i=new Map){const s=t[n.entity];if(!f2(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||t[n.tplink.enabled]?.state==="on")){const l=Date.parse(t[n.tplink.at]?.state),d=Number(t[n.tplink.minutes]?.state);l>e&&o.push({ends:l,total:Number.isFinite(d)&&d>0?d*60:0,how:"Auto-off"})}if(n.countdown){const l=t[n.countdown],d=Number(l?.state)*(p2[l?.attributes?.unit_of_measurement]||1);if(d>0){const c=Date.parse(l.last_updated)+d*1e3,h=i.get(n.countdown),u=h&&h.since===s.last_changed?Math.max(h.total,d):d;i.set(n.countdown,{since:s.last_changed,total:u}),c>e&&o.push({ends:c,total:u,how:"Timer"})}}for(const l of n.autos){const d=t[l.automation];if(!d||d.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(d.attributes?.current>0){const h=Date.parse(d.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(c=h+l.delay*1e3)}c>e&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,d)=>l.ends-d.ends)[0],a=(r.ends-e)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function y0(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function v2(n){n=Math.max(0,Math.ceil(n));const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return t?`${t}:${s(e)}:${s(i)}`:`${e}:${s(i)}`}function Ec(n){const t=Math.floor(n/3600),e=Math.round(n%3600/60);return[t?`${t} h`:"",e?`${e} min`:""].filter(Boolean).join(" ")||"0 min"}function _2(n,{sources:t,tick:e},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await m2(n)}catch{s=new Map}r||t?.(s)};a();const l=setInterval(a,600*1e3),d=setInterval(()=>{const c=Be()?.states;if(!c||!s.size)return;const h=new Map;for(const[u,f]of s){const g=g2(f,c,Date.now(),o);g&&h.set(u,g)}e?.(h)},i);return()=>{r=!0,clearInterval(d),clearInterval(l)}}const Oa=128,x2=.024;function y2(){const n=document.createElement("canvas");n.width=n.height=Oa;const t=n.getContext("2d"),e=new Zi(n);e.colorSpace=dn;const i=new Hr(new $o({map:e,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(x2),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=y0(r.left),d=r.left<60,c=`${l}|${Math.round(a*240)}|${d}`;if(c===s)return!1;s=c;const h=Oa/2;return t.clearRect(0,0,Oa,Oa),t.beginPath(),t.arc(h,h,60,0,Math.PI*2),t.fillStyle="rgba(12, 16, 24, 0.82)",t.fill(),t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(h,h,50,0,Math.PI*2),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke(),t.beginPath(),t.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),t.strokeStyle=d?"#ff8a5c":"#ffc24d",t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,t.fillText(l,h,h-6),t.font="600 17px system-ui, sans-serif",t.globalAlpha=.7,t.fillText("off in",h,h+24),t.globalAlpha=1,e.needsUpdate=!0,!0}return{sprite:i,set:o}}const M0=1200,Vr=n=>n==null?"none":n<800?"good":n<1200?"fair":n<2e3?"poor":"bad",Nf={none:"#8d96a8",good:"#3ccf7a",fair:"#f3c13a",poor:"#ff8a2a",bad:"#ff3b3b"},fr=[[2200,new Xt("#ff9438")],[3e3,new Xt("#ffbd7a")],[4200,new Xt("#ffe2c2")],[6500,new Xt("#dfe9ff")]];function M2(n,t=new Xt){const e=Math.min(6500,Math.max(2200,n));for(let i=0;i<fr.length-1;i++){const[s,o]=fr[i],[r,a]=fr[i+1];if(e<=r)return t.copy(o).lerp(a,(e-s)/(r-s))}return t.copy(fr[fr.length-1][1])}function sl(n,t=new Xt){return n.color?t.set(n.color):M2(n.temp,t)}const as="#23262e";function Ae(){return new _i({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function No(n,t){const e=new l0(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=n,e.userData.canShadow=!0,e}function cn(n,t,{shadow:e=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new Pl(16777215,0,i,2);return r.position.set(s,t,o),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const b2={ceiling(n,t){const e=n.y??t-.14;return{parts:[$(Jt(.012,.012,t-e-.05,st(as),8),0,e+.05,0)],glow:[$(Jt(.27,.27,.055,Ae(),40),0,e,0)],lights:[No(n.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(n,t){const e=n.y??1.8,i=new re(new Gi(.17,32,20),Ae());return i.position.set(0,e,0),{parts:[$(Jt(.006,.006,t-e-.15,st(as),6),0,e+.15,0),$(Jt(.04,.05,.05,st(as,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[i],lights:[No(n.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(n,t){const e=n.y??t-.16,i=[-.32,0,.32].map(s=>$(Jt(.055,.045,.1,Ae(),20),s,e-.05,0));return{parts:[$(J(.95,.03,.05,st(as,{rough:.5}),{r:.01}),0,e+.05,0)],glow:i,lights:[No(n.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(n){const t=Jt(.14,.19,.3,Ae(),32);return{parts:[$(Jt(.15,.16,.025,st(as,{rough:.4,metal:.5})),0,0,0),$(Jt(.011,.011,1.3,st(as,{rough:.4,metal:.5}),8),0,.02,0)],glow:[$(t,0,1.28,0)],lights:[cn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const t=n.y??.5;return{parts:[$(Jt(.065,.075,.02,st(as,{rough:.4,metal:.5})),0,t,0),$(Jt(.01,.01,.18,st(as,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[$(Jt(.085,.125,.17,Ae(),28),0,t+.18,0)],lights:[cn(n.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},strip(n){const t=n.y??1,e=n.length??1,i=Math.max(1,Math.round(e/1)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(cn((n.intensity??1.6)/i,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[$(J(e,.022,.022,Ae(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}},chandelier(n,t){const e=n.y??t-.75,i=st("#c9a25a",{rough:.28,metal:.85}),s=Ae(),o=[$(Jt(.008,.008,t-e-.12,i,8),0,e+.12,0),$(Jt(.07,.03,.06,i,20),0,t-.06,0),$(new re(new Gi(.075,24,16),i),0,e+.05,0),$(Jt(.02,.05,.12,i,16),0,e-.1,0)],r=new re(new wi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push($(r,0,e-.02,0));const a=[],l=6;for(let d=0;d<l;d++){const c=d/l*Math.PI*2,h=Math.cos(c)*.4,u=Math.sin(c)*.4,f=J(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-c,o.push($(f,0,e+.03,0)),o.push($(Jt(.028,.02,.05,i,14),h,e+.03,u));const g=new re(new Gi(.038,16,12),s);g.scale.y=1.35,a.push($(g,h,e+.12,u))}for(let d=0;d<12;d++){const c=(d+.5)/12*Math.PI*2,h=new re(new Uu(.022),s);h.scale.y=1.8,a.push($(h,Math.cos(c)*.4,e-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[cn(n.intensity??9,e+.05)],hit:[1,.9,1,e]}},sconce(n){const t=n.y??1.8,e=st("#b8925a",{rough:.35,metal:.75});return{parts:[$(J(.07,.16,.02,e,{r:.006}),0,t-.08,.11),$(J(.03,.025,.07,e,{r:.004}),0,t-.012,.14)],glow:[$(Jt(.05,.05,.2,Ae(),24),0,t-.1,.2)],lights:[cn(n.intensity??1.6,t+.14,{shadow:!1,distance:2.6,z:.2}),cn(n.intensity??1.6,t-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,t]}},mirror(n){const t=n.y??1.95,e=n.length??.8,i=Math.max(1,Math.round(e/.8)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(cn((n.intensity??2.2)/i,t-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[$(J(e,.045,.04,st("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,t-.0225,.12)],glow:[$(J(e-.02,.014,.012,Ae(),{r:.004}),0,t-.04,.142)],lights:s,hit:[e+.2,.3,.4,t]}},track(n,t){const e=n.y??t-.03,i=n.length??2,s=st("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[$(J(i,.035,.045,s,{r:.006}),0,e-.035,0)],a=[];for(let c=0;c<o;c++){const h=-i/2+i/o*(c+.5);r.push($(Jt(.008,.008,.05,s,8),h,e-.085,0)),r.push($(Jt(.035,.04,.12,s,18),h,e-.2,0)),a.push($(Jt(.03,.03,.006,Ae(),18),h,e-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),d=[];for(let c=0;c<l;c++){const h=-i/2+i/l*(c+.5),u=No((n.intensity??18)/l,e-.22);u.position.x=h,u.target.position.x=h,c>0&&(u.castShadow=!1,u.userData.canShadow=!1),d.push(u)}return{parts:r,glow:a,lights:d,hit:[i+.2,.4,.4,e-.15]}},linear(n,t){const e=n.y??t-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(cn((n.intensity??4)/s,e-.18,{shadow:!1,distance:4,x:a}))}return{parts:[$(J(i,.02,.07,st("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,e-.02,0)],glow:[$(J(i-.02,.008,.05,Ae(),{r:.002}),0,e-.026,0)],lights:o,hit:[i+.2,.35,.4,e-.1]}},cove(n,t){const e=n.y??t-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(cn((n.intensity??2)/s,e+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[$(J(i,.1,.035,st("#ece9e2",{rough:.9}),{r:.004}),0,e,.05),$(J(i,.02,.16,st("#ece9e2",{rough:.9}),{r:.004}),0,e,-.03)],glow:[$(J(i-.04,.012,.012,Ae(),{r:.003}),0,e+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,e]}},garden(n){const t=n.y??0,e=st("#2b2e33",{rough:.55,metal:.35});return{parts:[$(Jt(.05,.06,.5,e,20),0,t,0),$(Jt(.075,.075,.025,e,24),0,t+.58,0)],glow:[$(Jt(.052,.052,.08,Ae(),20),0,t+.5,0)],lights:[cn(n.intensity??1.4,t+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,t+.3]}},downlight(n,t){const e=n.y??t-.01;return{parts:[$(Jt(.065,.065,.012,st("#e9e9ea",{rough:.4}),28),0,e-.012,0)],glow:[$(Jt(.047,.047,.006,Ae(),24),0,e-.017,0)],lights:[No(n.intensity??8,e-.03)],hit:[.35,.3,.35,e-.08]}},pictureLight(n){const t=n.y??2,e=n.length??.6,i=st("#b8925a",{rough:.3,metal:.8}),s=J(.02,.02,.14,i,{r:.006});return{parts:[$(J(.06,.08,.015,i,{r:.006}),0,t-.04,.11),$(s,0,t-.01,.18),$(J(e,.03,.06,i,{r:.012}),0,t-.015,.26)],glow:[$(J(e-.04,.006,.03,Ae(),{r:.002}),0,t-.021,.255)],lights:[cn(n.intensity??1.1,t-.15,{shadow:!1,distance:1.8,z:.2})],hit:[e+.2,.3,.4,t]}},stepLight(n){const t=n.y??.3;return{parts:[$(J(.12,.07,.015,st("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,t-.035,.11)],glow:[$(J(.09,.012,.01,Ae(),{r:.003}),0,t-.026,.118)],lights:[cn(n.intensity??.6,t-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,t]}},uplight(n){const t=n.y??0;return{parts:[$(Jt(.075,.075,.012,st("#8d9299",{rough:.35,metal:.8}),28),0,t,0)],glow:[$(Jt(.055,.055,.014,Ae(),24),0,t+.001,0)],lights:[cn(n.intensity??1.4,t+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,t+.1]}},lantern(n){const t=n.y??2.1,e=st("#1f2125",{rough:.5,metal:.4}),i=Jt(.01,.13,.08,e,4);return i.rotation.y=Math.PI/4,{parts:[$(J(.06,.16,.02,e,{r:.006}),0,t-.08,.11),$(J(.03,.03,.1,e,{r:.006}),0,t+.02,.16),$(J(.17,.02,.17,e,{r:.004}),0,t-.3,.27),$(i,0,t-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>$(J(.015,.26,.015,e,{r:0}),s*.078,t-.28,.27+o*.078))],glow:[$(J(.13,.22,.13,Ae(),{r:.01}),0,t-.27,.27)],lights:[cn(n.intensity??1.8,t-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,t-.15]}},cluster(n,t){const e=n.y??t-.9,i=st("#1d1f24",{rough:.5}),s=[$(Jt(.12,.12,.025,i,28),0,t-.025,0)],o=[],r=Ae(),a=[0,.18,.08,.26,.12];return a.forEach((l,d)=>{const c=d/a.length*Math.PI*2,h=d===0?0:.17,u=Math.cos(c)*h,f=Math.sin(c)*h,g=e+.15-l;s.push($(Jt(.004,.004,t-g-.07,i,6),u,g+.07,f)),o.push($(new re(new Gi(.075,24,16),r),u,g,f))}),{parts:s,glow:o,lights:[cn(n.intensity??7,e)],hit:[.7,.8,.7,e]}},ring(n,t){const e=n.y??t-.8,i=(n.length??.8)/2,s=new re(new wi(i,.022,12,96),Ae());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push($(Jt(.003,.003,t-e,st("#1d1f24"),6),Math.cos(a)*i,e,Math.sin(a)*i))}return{parts:o,glow:[$(s,0,e,0)],lights:[cn(n.intensity??7,e-.05)],hit:[i*2+.2,.4,i*2+.2,e]}},flood(n){const t=n.y??2.6,e=st("#2a2c30",{rough:.45,metal:.5}),i=new Le;i.add($(J(.24,.17,.07,e,{r:.012}),0,-.085,0)),i.add($(J(.2,.13,.01,Ae(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,t-.05,.24);const s=i.children[1],o=No(n.intensity??14,t-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[$(J(.05,.05,.14,e,{r:.008}),0,t-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,t-.1]}},evCharger(n){const t=n.y??1.2,e=st("#eceef0",{rough:.35}),i=st("#18191d",{rough:.6}),s=new re(new wi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new re(new wi(.045,.008,8,40),Ae());return{parts:[$(J(.24,.36,.1,e,{r:.03}),0,t-.18,.16),$(J(.19,.3,.004,i,{r:.02}),0,t-.15,.211),$(s,.17,t-.06,.16),$(J(.05,.09,.05,i,{r:.012}),.17,t-.24,.17)],glow:[$(o,0,t+.02,.215)],lights:[cn(.25,t,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,t-.05]}},car(n){if(n.body==="suv")return E2(n);const t=st(n.paint||"#d6d9dc",{rough:.25,metal:.55}),e=st("#1b2633",{rough:.08,metal:.4}),i=st("#141518",{rough:.8}),s=st("#b9bdc3",{rough:.3,metal:.85}),o=[$(J(1.86,.5,4.6,t,{r:.16}),0,.2,0),$(J(1.62,.5,2.5,e,{r:.22}),0,.64,-.25),$(J(1.5,.06,2,t,{r:.03}),0,1.11,-.3),$(J(1.7,.05,1.2,t,{r:.03}),0,.68,1.55),$(J(1.66,.12,.04,st("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),$(J(1.66,.06,.04,st("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const d of[-1,1]){const c=Jt(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push($(c,l*.82,.34,d*1.45));const h=Jt(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push($(h,l*.95,.34,d*1.45))}o.push($(J(.08,.06,.2,t,{r:.02}),l*.95,.78,.55))}const r=J(.02,.09,.14,Ae(),{r:.01}),a=J(1.2,.015,.02,Ae(),{r:.006});return{parts:o,glow:[$(r,-.935,.66,-1.5),$(a,0,.74,.7)],lights:[cn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,t){const e=n.length??2.4,i=n.y??t-.08,s=st(n.color||"#d8cbb8",{rough:.95}),o=Jt(.014,.014,e+.2,st("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(e+.2)/2,0),o.rotation.z=Math.PI/2;const r=d=>{const c=new Le,h=8,u=e/2/h;for(let f=0;f<h;f++){const g=(f+.5)*u*-d;c.add($(J(u*1.08,i-.04,.025,s,{r:.008}),g,.02,.2+(f%2?.025:-.005)))}return c.position.x=d*e/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[$(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:d=>{const c=1-.82*d;a.scale.x=c,l.scale.x=c},hit:[e,i,.5,i/2]}},shutter(n){const t=n.length??1.4,e=n.y??2.25,i=n.drop??1.4,s=st("#e6e4df",{rough:.5}),o=st("#d9d7d1",{rough:.55}),r=.06,a=n.outside===!1?.2:-.2,l=n.outside===!1?.21:-.21,d=Math.max(1,Math.round(i/r)),c=new Le;c.position.set(0,e-.18,a),c.userData.anim=!0;for(let f=0;f<d;f++)c.add($(J(t,r-.008,.02,o,{r:.006}),0,-(f+1)*r,0));const h=new Le;h.add($(J(t,.035,.03,s,{r:.008}),0,0,0)),h.position.set(0,e-.18-i-.035,a),h.userData.anim=!0;const u=new Le;return u.add(c,h),{parts:[$(J(t+.08,.18,.22,s,{r:.02}),0,e-.18,l),$(J(.03,i,.04,s,{r:.006}),-t/2-.015,e-.18-i,a),$(J(.03,i,.04,s,{r:.006}),t/2+.015,e-.18-i,a),u],glow:[],lights:[],cover:f=>{const g=Math.max(1e-4,1-f);c.scale.y=g,h.position.y=e-.18-d*r*g-.035},hit:[t+.2,i+.2,.9,e-i/2]}},switch(n){const t=n.y??1.2;return{parts:[$(J(.085,.125,.012,st("#ecebe6",{rough:.5}),{r:.006}),0,t-.0625,.11)],glow:[$(J(.032,.062,.014,Ae(),{r:.004}),0,t-.031,.12)],lights:[],hit:[.32,.34,.32,t]}},outlet(n){const t=n.y??.3,e=st("#3a3d44",{rough:.6});return{parts:[$(J(.075,.12,.012,st("#ecebe6",{rough:.5}),{r:.006}),0,t-.06,.11),$(J(.03,.028,.004,e,{r:.003}),0,t+.014,.118),$(J(.03,.028,.004,e,{r:.003}),0,t-.042,.118)],glow:[$(J(.012,.012,.006,Ae(),{r:.002}),.026,t+.042,.12)],lights:[],hit:[.3,.32,.3,t]}},ceilingFan(n,t){const e=n.y??t-.42,i=st("#9aa0a8",{rough:.35,metal:.7}),s=new Le;for(let o=0;o<4;o++){const r=$(J(.62,.012,.13,st("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Le;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=e+.08,{parts:[$(Jt(.012,.012,t-e-.12,i,8),0,e+.12,0),$(Jt(.11,.13,.1,i,24),0,e+.04,0),s],glow:n.hasLight===!1?[]:[$(new re(new Gi(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Ae()),0,e+.04,0)],lights:n.hasLight===!1?[]:[cn(n.intensity??6,e-.1)],spin:s,hit:[1.2,.5,1.2,e+.05]}},floorFan(n){const t=n.y??0,e=t+.2,i=.16,s=st("#1c1e22",{rough:.55}),o=st("#2c3036",{rough:.45,metal:.3}),r=(_,p,m,b,A)=>{const M=new re(_,p);return M.position.set(m,b,A),M},a=(_,p,m,b=o)=>r(new wi(_,p,6,48),b,0,e,m),l=r(new Tn(i,i,.11,48,1,!0),s,0,e,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=gi;const d=_=>Array.from({length:8},(p,m)=>{const b=r(new Tn(.0025,.0025,i*2-.01,4),o,0,e,_);return b.rotation.z=m*Math.PI/8,b}),c=r(new Tn(.065,.075,.07,28),s,0,e,-.085);c.rotation.x=Math.PI/2;const h=r(new Tn(.035,.035,.008,24),st("#3a3e46",{rough:.4,metal:.4}),0,e,.06);h.rotation.x=Math.PI/2;const u=new Le;for(let _=0;_<3;_++){const p=new Le;p.add($(J(.12,.075,.006,st("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=_*Math.PI*2/3,u.add(p)}u.position.set(0,e,.012);const f=_=>$(J(.022,e-t+.01,.035,s,{r:.008}),_,t+.02,0),g=_=>{const p=r(new Tn(.026,.026,.02,20),o,_,e,0);return p.rotation.z=Math.PI/2,p};return{parts:[$(J(.38,.035,.2,s,{r:.016}),0,t,-.01),$(Jt(.022,.022,.014,o,20),.12,t+.035,.05),f(-i-.014),f(i+.014),g(-i-.03),g(i+.03),l,c,h,u,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...d(.055),a(i,.008,-.055),a(.11,.003,-.055),...d(-.055)],glow:[],lights:[],spin:u,spinAxis:"z",hit:[.45,.45,.35,e]}},fan(n){const t=st(as,{rough:.5,metal:.3}),e=new Le;for(let i=0;i<3;i++){const s=new Le;s.add($(J(.16,.06,.01,st("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,e.add(s)}return e.position.set(0,1.05,.08),{parts:[$(Jt(.16,.18,.03,t,24),0,0,0),$(Jt(.015,.015,.97,t,8),0,.03,0),$(Jt(.07,.07,.12,t,20),0,1,0),$(new re(new wi(.2,.008,6,40),t),0,1.05,.09),e],glow:[$(J(.02,.02,.01,Ae()),0,.98,.07)],lights:[],spin:e,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const t=n.y??.95,e=n.length??1.25,i=new _i({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new Ul;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[$(J(e+.03,e*.58,.04,st("#15171c",{rough:.4}),{r:.01}),0,t-e*.29,0),...n.surface?[$(J(.3,.02,.18,st("#15171c",{rough:.4}),{r:.006}),0,t-e*.29-.03,.02),$(J(.06,.03,.03,st("#15171c",{rough:.4})),0,t-e*.29-.03,0)]:[]],glow:[$(J(e,e*.55,.01,i,{r:.004}),0,t-e*.275,.022)],glowScale:s?.42:.3,lights:[cn(n.intensity??1.2,t,{shadow:!1,distance:3,z:.4})],hit:[e+.2,e*.65,.4,t]}},soundbar(n){const t=n.y??.55,e=n.length??1.2;return{parts:[$(J(e,.065,.12,st("#16181d",{rough:.55}),{r:.025}),0,t-.0325,0),$(J(e-.04,.045,.004,st("#23262d",{rough:.9}),{r:.01}),0,t-.022,.061)],glow:[$(J(.05,.008,.004,Ae(),{r:.002}),e*.3,t-.014,.064)],lights:[],hit:[e+.2,.35,.4,t+.03]}},speaker(n){const t=n.y??.9,e=st("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[$(Jt(.11,.12,.02,e,20),0,0,0),$(Jt(.012,.012,t-.1,e,8),0,.02,0)],$(J(.14,.2,.13,e,{r:.015}),0,t-.1,0),$(Jt(.045,.045,.006,st("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,t-.03,.066),$(Jt(.018,.018,.006,st("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,t+.045,.066)],glow:[$(J(.012,.012,.004,Ae()),.045,t+.08,.066)],lights:[],hit:[.4,t+.3,.4,(t+.3)/2]}},washer(n){return Uf(n,"#9cc8ff")},fridge(){const n=st("#c5c9d0",{rough:.35,metal:.5}),t=st("#70747c",{metal:.7,rough:.3});return{parts:[$(J(.7,1.92,.68,n,{r:.025}),0,0,0),$(J(.66,.008,.005,st("#7c8088"),{r:0}),0,1.25,.34),$(J(.02,.5,.03,t,{r:.008}),-.26,1.34,.35),$(J(.02,.4,.03,t,{r:.008}),-.26,.76,.35)],glow:[$(J(.06,.02,.006,Ae(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Uf(n,"#ffc48a")},presence(n){const t=n.y??1;return{parts:[$(J(.07,.05,.025,st("#e9ebee",{rough:.5}),{r:.008}),0,t-.025,0)],glow:[$(J(.012,.012,.004,Ae(),{r:.002}),.02,t+.008,.014)],lights:[],hit:[.35,.35,.35,t]}},leak(){const n=st("#eef0f2",{rough:.45}),t=new re(new Cl(.5,40),new _i({color:"#2f8fff",emissive:"#0a3a8a",roughness:.05,metalness:.2,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.rotation.x=-Math.PI/2,t.position.y=.03,t.visible=!1,t.userData.anim=!0,t.material.userData.live=!0,{parts:[$(Jt(.045,.05,.024,n),0,0,0),t],glow:[$(Jt(.012,.012,.004,Ae(),16),0,.024,0)],lights:[],hit:[.35,.25,.35,.05],fx:e=>{t.visible=e>.01,t.material.opacity=.55*Math.min(1,e*1.5),t.scale.setScalar(.25+.75*e)}}},gas(n){const t=n.y??2.1,e=st("#eceef0",{rough:.4}),i=st("#b9bec6",{rough:.6});return{parts:[$(J(.1,.13,.045,e,{r:.012}),0,t-.065,.13),$(J(.06,.05,.004,i,{r:.004}),0,t-.045,.153)],glow:[$(J(.016,.016,.006,Ae(),{r:.003}),0,t+.03,.153)],lights:[],hit:[.35,.38,.35,t]}},co2(n){const t=n.y??1.5;return{parts:[$(J(.11,.11,.03,st("#f1f2f4",{rough:.4}),{r:.014}),0,t-.055,.12),$(J(.075,.045,.003,st("#1b1e24",{rough:.3}),{r:.004}),0,t-.005,.136)],glow:[$(J(.06,.012,.004,Ae(),{r:.002}),0,t-.04,.136)],lights:[],hit:[.35,.35,.35,t],readout:!0}},valve(n){const t=n.y??.5,e=n.medium==="gas",i=.18,s=st(e?"#c9a227":"#a7b0ba",{rough:.3,metal:.85}),o=st("#c8a050",{rough:.28,metal:.9}),r=st(e?"#f2c230":"#2f7fd8",{rough:.4}),a=(m,b,A,M=20)=>{const w=new re(new Tn(m,m,b,M),A);return w.rotation.z=Math.PI/2,w},l=a(.03,.9,s);l.position.set(0,t,i);const d=a(.07,.16,o,24);d.position.set(0,t,i);const c=a(.05,.04,o,6);c.position.set(-.1,t,i);const h=a(.05,.04,o,6);h.position.set(.1,t,i);const u=new re(new Tn(.018,.018,.07,12),o);u.position.set(0,t+.1,i);const f=new Le;f.position.set(0,t+.14,i);const g=new re(new Tn(.036,.036,.035,20),r),_=J(.34,.03,.06,r,{r:.012});_.position.set(.15,-.015,0);const p=J(.12,.045,.075,st("#1d2026",{rough:.8}),{r:.018});return p.position.set(.27,-.022,0),f.add(g,_,p),f.userData.anim=!0,{parts:[l,c,h,d,u,f],glow:[$(Jt(.014,.014,.006,Ae(),16),0,t+.158,i)],lights:[],hit:[.6,.45,.5,t+.05],fx:m=>{f.rotation.y=-(1-m)*Math.PI/2},slow:!0}},siren(n){const t=n.y??2.5,e=st("#e9ebee",{rough:.45}),i=Ae();return{parts:[$(J(.22,.26,.08,e,{r:.03}),0,t-.13,.14),$(J(.16,.1,.01,st("#2b2e35",{rough:.7}),{r:.01}),0,t-.1,.183)],glow:[$(J(.18,.06,.05,i,{r:.02}),0,t+.06,.15)],lights:[],hit:[.5,.5,.45,t],strobe:!0}},bike(){const n=st("#2b3038",{rough:.35,metal:.6}),t=st("#15171b",{rough:.8}),e=st("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(L,H,T=.022,x=n)=>{const S=new q(0,L[0],L[1]),B=new q(0,H[0],H[1]),F=new re(new Tn(T,T,S.distanceTo(B),12),x);return F.position.copy(S).add(B).multiplyScalar(.5),F.quaternion.setFromUnitVectors(new q(0,1,0),B.clone().sub(S).normalize()),F},a=L=>{const H=[],T=new re(new wi(i,.03,10,48),t),x=new re(new wi(i-.035,.011,8,48),e);for(const B of[T,x])B.rotation.y=Math.PI/2,B.position.set(0,s,L),H.push(B);for(let B=0;B<8;B++){const F=new re(new Tn(.003,.003,(i-.04)*2,4),e);F.rotation.x=B*Math.PI/8,F.position.set(0,s,L),H.push(F)}const S=new re(new Tn(.03,.03,.1,16),e);return S.rotation.z=Math.PI/2,S.position.set(0,s,L),H.push(S),H},l=[.3,-.05],d=[.8,-.2],c=[.9,.4],h=[.7,.46],u=new re(new Tn(.075,.075,.07,24),st("#3a3f48",{rough:.5,metal:.4}));u.rotation.z=Math.PI/2,u.position.set(0,s,-o);const f=new re(new Tn(.09,.09,.008,28),e);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const g=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,e);g.position.x=.07;const _=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],m=[Math.sin(_)*.06,-Math.cos(_)*.06],b=new re(new qn(.09,.4,.085),st("#1d2026",{rough:.45}));b.rotation.x=_,b.position.set(0,p[0]+m[0]*.9,p[1]+m[1]*.9);const A=new re(new qn(.094,.16,.012),Ae());A.rotation.x=_,A.position.set(0,p[0]+m[0]*1.55,p[1]+m[1]*1.55);const M=$(J(.15,.05,.26,t,{r:.02}),0,.93,-.28),w=new re(new Tn(.014,.014,.62,12),t);return w.rotation.z=Math.PI/2,w.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),u,f,g,b,M,w,r(l,h,.03),r(l,d,.024),r(d,c,.022),r(h,c,.03),r(l,[s,-o],.015),r([d[0]-.03,d[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(d,[.93,-.25],.014,e),r(c,[1.02,.34],.016)],glow:[A],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const t=n.length??.4,e=n.y??0;return{parts:[$(J(t,t,t,st("#c9ccd2",{rough:.6}),{r:.03}),0,e,0)],glow:[$(J(.03,.03,.006,Ae()),t*.3,e+t*.8,t/2+.003)],lights:[],hit:[t+.2,t+.2,t+.2,e+t/2]}}};function Uf(n,t){const o=st("#eef0f2",{rough:.45}),r=st("#b9bec7",{rough:.25,metal:.8}),a=st("#2a2e36",{rough:.5}),l=new Le,d=new _i({color:"#1b2230",roughness:.15,emissive:t,emissiveIntensity:0}),c=$(new re(new Cl(.14,32),d),0,.4,.6/2+.01);for(let u=0;u<3;u++){const f=$(J(.025,.1,.01,st("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),g=new Le;g.add(f),g.rotation.z=u*Math.PI*2/3,l.add(g)}l.position.set(0,.4,.6/2+.012);const h=new re(new wi(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[$(J(.6,.85,.6,o,{r:.03}),0,0,0),$(J(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),$(Jt(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[c,$(J(.03,.012,.006,Ae(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let pr=null;function w2(){if(pr)return pr;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.strokeStyle="#ffffff",t.lineWidth=10,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),t.globalAlpha=.35,t.lineWidth=22,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),pr=new Zi(n),pr.userData.shared=!0,pr}const Of=new Xt,Fa={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class S2{constructor(t,e){this.cfg=t,this.id=t.id;const i=b2[t.type](t,e);this.group=new Le,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=vs.degToRad(t.rot||0),this.model=new Le,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.fx=i.fx||null,this.slow=!!i.slow,this.strobe=!!i.strobe,this.alarm=["leak","gas","co2","siren"].includes(t.type),this.alarmClock=0,this.spinOn=t.fanString!=="off",this.lightOn=!(t.type==="ceilingFan"&&t.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Hr(new $o({map:w2(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Fa[t.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Fa[t.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring),this.readout=null,this.isCo2=!!i.readout,this.co2Value=null,this.readout&&(this.readout.sprite.position.set(0,i.hit[3]+.5,Fa[t.type]??.12),this.group.add(this.readout.sprite)),this.tag=null,this.tag&&(this.tag.sprite.position.set(0,i.hit[3]+.3,Fa[t.type]??.12),this.group.add(this.tag.sprite));for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new re(new qn(s,o,r),new ci),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Xt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:i=0}={}){if(this.isCo2){const o=Number.isFinite(t.value)?t.value:this.cfg.link?.id?null:t.on?1480:620;this.co2Value=o,this.readout?.set(o),this.co2Alarm=(o??0)>=M0,t={...t,value:o,on:o!=null,color:Nf[Vr(o)]}}this.tag&&this.paintTag(t);const s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,sl(t,this.goalColor),this.delay=i,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}paintTag(t){const e=this.cfg.type,i={leak:"#1f6fd1",gas:"#d9480f",co2:"#2b2f38",valve:this.cfg.medium==="gas"?"#c79a00":"#1f7fd1",siren:"#b3261e"}[e];let s;e==="valve"?s=t.on?"#3ccf7a":"#ff3b3b":e==="siren"?s=t.on?"#ff3b3b":"rgba(255,255,255,0.55)":e==="co2"?s=Nf[Vr(Number.isFinite(t.value)?t.value:t.on?1500:null)]:s=t.on?"#ff3b3b":"#3ccf7a",this.tag.set(s,e==="valve"&&!t.on?"#4a4f58":i),this.readout&&Number.isFinite(t.value)?this.tag.sprite.visible=!1:this.tag.sprite.visible=!0}bump(){this.pulse=1}setTimer(t){if(!t)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=y2(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=t.left;const e=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(t)||e}highlight(t=4){this.flash=t,this.ring.visible=!0}update(t){let e=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-t);const s=this.flash,o=Math.min(1,s/.4);this.ring.material.opacity=o*(.55+.45*Math.sin(s*9)),this.ring.scale.setScalar(.55+.12*Math.sin(s*9)),s===0&&(this.ring.visible=!1),e=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+t,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),e=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.alarm&&this.goal>.5&&(this.cfg.type!=="co2"||this.co2Alarm)){this.alarmClock+=t;const s=this.alarmClock;if(this.flash||(this.ring.visible=!0,this.ring.material.color.set("#ff3030"),this.ring.material.opacity=.45+.45*Math.abs(Math.sin(s*4)),this.ring.scale.setScalar(.7+.35*(s*1.3%1))),this.strobe){const o=s*2.5%1<.35;for(const r of this.glow)r.emissive.set(o?"#ff1a1a":"#330000"),r.emissiveIntensity=o?4:.3}e=!0}else this.alarmClock&&(this.alarmClock=0,this.flash||(this.ring.visible=!1,this.ring.material.color.set("#59a8ff")),this.write(),e=!0);if(this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=t*9*this.level,e=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const s of this.lights)s.color.copy(this.movie.color);e=!0}return this.step(t)||e}step(t){if(this.delay>0)return this.delay-=t,!0;const e=1-Math.exp(-t*(this.coverFx||this.slow?1.4:this.fx?2:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const t=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);const e=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=e+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(Of.set("#5b6b93")),s.color.copy(Of.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level),this.fx&&this.fx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function E2(n){const t=st(n.paint||"#4a4f57",{rough:.22,metal:.6}),e=st("#141c26",{rough:.06,metal:.45}),i=st("#121316",{rough:.85}),s=st("#2a2c31",{rough:.6}),o=st("#c3c7cd",{rough:.28,metal:.85}),r=[$(J(1.96,.2,4.7,s,{r:.06}),0,.26,0),$(J(1.94,.62,4.74,t,{r:.12}),0,.42,0),$(J(1.8,.6,2.9,e,{r:.08}),0,1.02,-.32),$(J(1.84,.08,2.95,t,{r:.04}),0,1.6,-.32),$(J(1.86,.05,1.55,t,{r:.03}),0,1,1.55),$(J(1.86,.08,.05,st("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),$(J(1.3,.22,.04,i,{r:.03}),0,.6,2.37),$(J(1.8,.07,.04,st("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const d of[-1,1]){r.push($(J(.04,.04,2.4,o,{r:.015}),d*.78,1.66,-.32)),r.push($(J(.1,.08,.22,t,{r:.02}),d*1.02,1.08,.95));for(const c of[-1,1]){const h=Jt(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push($(h,d*.86,.4,c*1.5));const u=Jt(.27,.27,.02,o,22);u.geometry.translate(0,-.01,0),u.rotation.z=Math.PI/2,r.push($(u,d*1.01,.4,c*1.5)),r.push($(J(.06,.12,1.02,s,{r:.03}),d*.99,.78,c*1.5))}}const a=J(.02,.09,.14,Ae(),{r:.01}),l=J(1.4,.015,.02,Ae(),{r:.006});return{parts:r,glow:[$(a,-.985,.9,-1.6),$(l,0,1.04,.85)],lights:[cn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const Ff=new Ci,ka=new q;class b0 extends D1{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Oe(t,3)),this.setAttribute("uv",new Oe(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new zd(e,6,1);return this.setAttribute("instanceStart",new Xi(i,3,0)),this.setAttribute("instanceEnd",new Xi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new zd(e,6,1);return this.setAttribute("instanceColorStart",new Xi(i,3,0)),this.setAttribute("instanceColorEnd",new Xi(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new _1(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Ff.setFromBufferAttribute(e),this.boundingBox.union(Ff))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)ka.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(ka)),ka.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(ka));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}$t.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new se},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};jn.line={uniforms:no.merge([$t.common,$t.fog,$t.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class w0 extends fn{constructor(t){super({type:"LineMaterial",uniforms:no.clone(jn.line.uniforms),vertexShader:jn.line.vertexShader,fragmentShader:jn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Tc=new Je,kf=new q,Bf=new q,Sn=new Je,En=new Je,ki=new Je,Ac=new q,Cc=new Ze,An=new z1,zf=new q,Ba=new Ci,za=new ro,Bi=new Je;let Vi,js;function Hf(n,t,e){return Bi.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Bi.multiplyScalar(1/Bi.w),Bi.x=js/e.width,Bi.y=js/e.height,Bi.applyMatrix4(n.projectionMatrixInverse),Bi.multiplyScalar(1/Bi.w),Math.abs(Math.max(Bi.x,Bi.y))}function T2(n,t){const e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){An.start.fromBufferAttribute(s,a),An.end.fromBufferAttribute(o,a),An.applyMatrix4(e);const d=new q,c=new q;Vi.distanceSqToSegment(An.start,An.end,c,d),c.distanceTo(d)<js*.5&&t.push({point:c,pointOnLine:d,distance:Vi.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function A2(n,t,e){const i=t.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,d=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),h=-t.near;Vi.at(1,ki),ki.w=1,ki.applyMatrix4(t.matrixWorldInverse),ki.applyMatrix4(i),ki.multiplyScalar(1/ki.w),ki.x*=o.x/2,ki.y*=o.y/2,ki.z=0,Ac.copy(ki),Cc.multiplyMatrices(t.matrixWorldInverse,r);for(let u=0,f=c;u<f;u++){if(Sn.fromBufferAttribute(l,u),En.fromBufferAttribute(d,u),Sn.w=1,En.w=1,Sn.applyMatrix4(Cc),En.applyMatrix4(Cc),Sn.z>h&&En.z>h)continue;if(Sn.z>h){const A=Sn.z-En.z,M=(Sn.z-h)/A;Sn.lerp(En,M)}else if(En.z>h){const A=En.z-Sn.z,M=(En.z-h)/A;En.lerp(Sn,M)}Sn.applyMatrix4(i),En.applyMatrix4(i),Sn.multiplyScalar(1/Sn.w),En.multiplyScalar(1/En.w),Sn.x*=o.x/2,Sn.y*=o.y/2,En.x*=o.x/2,En.y*=o.y/2,An.start.copy(Sn),An.start.z=0,An.end.copy(En),An.end.z=0;const _=An.closestPointToPointParameter(Ac,!0);An.at(_,zf);const p=vs.lerp(Sn.z,En.z,_),m=p>=-1&&p<=1,b=Ac.distanceTo(zf)<js*.5;if(m&&b){An.start.fromBufferAttribute(l,u),An.end.fromBufferAttribute(d,u),An.start.applyMatrix4(r),An.end.applyMatrix4(r);const A=new q,M=new q;Vi.distanceSqToSegment(An.start,An.end,M,A),e.push({point:M,pointOnLine:A,distance:Vi.origin.distanceTo(M),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class Gf extends re{constructor(t=new b0,e=new w0({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let r=0,a=0,l=e.count;r<l;r++,a+=2)kf.fromBufferAttribute(e,r),Bf.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+kf.distanceTo(Bf);const o=new zd(s,2,1);return t.setAttribute("instanceDistanceStart",new Xi(o,1,0)),t.setAttribute("instanceDistanceEnd",new Xi(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Vi=t.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;js=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),za.copy(a.boundingSphere).applyMatrix4(r);let d;if(i)d=js*.5;else{const h=Math.max(s.near,za.distanceToPoint(Vi.origin));d=Hf(s,h,l.resolution)}if(za.radius+=d,Vi.intersectsSphere(za)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Ba.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=js*.5;else{const h=Math.max(s.near,Ba.distanceToPoint(Vi.origin));c=Hf(s,h,l.resolution)}Ba.expandByScalar(c),Vi.intersectsBox(Ba)!==!1&&(i?T2(this,e):A2(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Tc),this.material.uniforms.resolution.value.set(Tc.z,Tc.w))}}const Wn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Rc={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},C2={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},S0={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Ha=72,R2=2.5,Vf=.02;class L2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Le,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=S0[t.wall];const e=new Le;e.position.z=.1+.105;const i=st("#f3f4f6",{rough:.35});this.led=new _i({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=J(.8,.012,.075,st("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Le,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Zi(this.canvas),this.tex.colorSpace=dn;const s=st("#fbfbfc",{rough:.18}),o=st("#d9dce1",{rough:.5}),r=[];for(let d=0;d<7;d++)r.push($(J(.84,.004,.008,o,{r:0}),0,.145,-.075+d*.022));this.screen=new re(new Ri(.1,.0375),new ci({map:this.tex,toneMapped:!1}));const a=t.type||"ac";a==="ac"?e.add($(J(.94,.29,.21,i,{r:.05}),0,-.145,0),$(J(.9,.2,.012,s,{r:.006}),0,-.075,.104),$(J(.82,.03,.09,st("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),$(J(.94,.006,.012,st("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,$(J(.115,.05,.004,st("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),$(this.screen,.3,.005,.1135),$(J(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,e,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),e.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),this.group.add(e),this.body=e,e.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new Pl(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new b0;if(l.setPositions(new Float32Array(Ha*6)),l.setColors(new Float32Array(Ha*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(hl),this.flowCol.setUsage(hl),this.flow=new Gf(l,new w0({linewidth:2.4,vertexColors:!0,blending:al,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Vf-(t.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let d=1;d<4;d++){const c=new Le;c.rotation.y=d*Math.PI/2;const h=new Gf(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,c.add(h),this.group.add(c),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=Vf-(t.y+this.flow.position.y),this.seeds=Array.from({length:Ha},(d,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new re(new qn(1.2,.6,.6),new ci),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Xt(Wn.cool),this.goalColor=this.color.clone(),this.speed=Rc.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(t,e,{shell:i,fascia:s,grille:o}){const r=st("#2b2e34",{rough:.6});if(t==="cassette"){e.position.z=0,e.add($(J(.64,.035,.64,s,{r:.012}),0,-.035,0),$(J(.38,.004,.38,o,{r:.004}),0,-.038,0),$(this.screen,.2,-.039,.2),$(J(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=J(.46,.006,.05,r,{r:.004}),d=new Le;d.rotation.y=a*Math.PI/2,d.add($(l,0,-.04,.25)),e.add(d)}this.flapPivot.visible=!1}else if(t==="ducted"){e.position.z=.5,e.add($(J(1.2,.02,.16,s,{r:.006}),0,-.02,0),$(J(1.12,.004,.1,r,{r:.002}),0,-.022,0),$(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)e.add($(J(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else t==="floor"&&(e.position.z=.1+.16,e.add($(J(.52,1.76,.3,i,{r:.05}),0,0,0),$(J(.48,1.3,.012,s,{r:.01}),0,.08,.15),$(J(.42,.2,.012,r,{r:.01}),0,1.42,.152),$(this.screen,0,1.2,.158),$(J(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),e.add(this.flapPivot))}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(t){const e=`${t.on}|${t.mode}|${Math.round(t.target??0)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),t.on&&Number.isFinite(t.target)&&(i.fillStyle=`#${new Xt(Wn[t.mode]||Wn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(t.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.drawScreen(t),this.goal=t.on&&!t.idle?1:0,this.goalColor.set(Wn[t.mode]||Wn.cool),this.speed=Rc[t.fan]??Rc.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;const e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:C2[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=vs.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const t=this.flowPos,e=this.flowCol,i=vs.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,d=(c,h,u,f)=>{const g=R2*h,_=.36+.5*h,p=Math.sin(this.clock*1.6+c.wobble+h*5)*.035*h,m=-s*g-.35*h*h,b=Math.max(0,this.floorY-m);u[f]=c.u*(_+b*.5)+p,u[f+1]=m+b,u[f+2]=o*g+b*.6};for(let c=0;c<Ha;c++){const h=this.seeds[c],u=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,u-.085);d(h,u,t.array,c*6),d(h,f,t.array,c*6+3);const g=Math.pow(Math.sin(Math.PI*u),.7)*this.power*1.25;e.array[c*6]=r*g,e.array[c*6+1]=a*g,e.array[c*6+2]=l*g,e.array[c*6+3]=r*g*.1,e.array[c*6+4]=a*g*.1,e.array[c*6+5]=l*g*.1}t.needsUpdate=!0,e.needsUpdate=!0}}class P2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Le,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=S0[t.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Zi(this.canvas),this.tex.colorSpace=dn;const e=new Le;e.position.z=.11,this.led=new _i({color:"#30343c",emissive:"#000000",roughness:.4}),e.add($(J(.11,.14,.022,st("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),$(new re(new Ri(.084,.105),new ci({map:this.tex,toneMapped:!1})),0,.008,.0125),$(J(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(e),this.body=e,e.userData.anim=!0,this.led.userData.live=!0,e.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new Pl(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new re(new qn(.45,.45,.4),new ci),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Xt(Wn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(t){return t.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(t){const e=`${t.on}|${t.idle}|${t.mode}|${Math.round(t.target??0)}|${t.roomTemp==null?"":Math.round(t.roomTemp)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d"),s=`#${new Xt(Wn[t.mode]||Wn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=t.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(t.on?`${Math.round(t.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=t.on?s:"#5d6472",i.fillText(t.on?t.idle?`${t.mode} · idle`:t.mode:"",64,118),t.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(t.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.color.set(Wn[t.mode]||Wn.heat),this.draw(t),e&&(this.power=this.goal)}update(t){return this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const D2=n=>n.type==="thermostat"?new P2(n):new L2(n),vl=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],In=.04,I2=1/0,N2=.45,$f=.6;function Wf(n,t,e,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(t*e);for(let a=0;a<3;a++){for(let l=0;l<e;l++){const d=l*t;let c=0;for(let h=0;h<=i&&h<t;h++)c+=o[d+h];for(let h=0;h<t;h++)r[d+h]=c/s,h+i+1<t&&(c+=o[d+h+i+1]),h-i>=0&&(c-=o[d+h-i])}for(let l=0;l<t;l++){let d=0;for(let c=0;c<=i&&c<e;c++)d+=r[c*t+l];for(let c=0;c<e;c++)o[c*t+l]=d/s,c+i+1<e&&(d+=r[(c+i+1)*t+l]),c-i>=0&&(d-=r[(c-i)*t+l])}}return o}const Xf=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function U2(n,t,e){const i=new Le,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=e.bounds,d=Math.max(1,Math.ceil((a-o)/In)),c=Math.max(1,Math.ceil((l-r)/In)),h=n.roomParts.filter(w=>w.level===e.id),u=[...new Set(h.map(w=>w.id))],f=new Int16Array(d*c).fill(-1);for(const w of h){const L=u.indexOf(w.id),H=Math.max(0,Math.floor((w.x-o)/In)),T=Math.min(d,Math.ceil((w.x+w.w-o)/In)),x=Math.max(0,Math.floor((w.z-r)/In)),S=Math.min(c,Math.ceil((w.z+w.d-r)/In));for(let B=x;B<S;B++)f.fill(L,B*d+H,B*d+T)}const g=new Set(t.flatMap(w=>w.members)),_=n.lights.filter(w=>w.level===e.id&&!w.plate&&(g.has(w.id)||!w.dumb&&!w.device));if(!_.length)return{group:i,meshes:s};const p=_.map(w=>u.indexOf(w.room)),m=u.map((w,L)=>_.map((H,T)=>T).filter(H=>p[H]===L)),b=new Int16Array(d*c).fill(-1),A=new Float32Array(d*c).fill(1/0);for(let w=0;w<c;w++){const L=r+(w+.5)*In;for(let H=0;H<d;H++){const T=f[w*d+H];if(T<0)continue;const x=o+(H+.5)*In;let S=1/0,B=-1;for(const F of m[T]){const V=x-_[F].pos[0],G=L-_[F].pos[1],U=V*V+G*G;U<S&&(S=U,B=F)}b[w*d+H]=B,A[w*d+H]=Math.sqrt(S)}}const M=Math.max(1,Math.round(N2/In));return t.forEach((w,L)=>{const H=new Set(_.map((X,Q)=>w.members.includes(X.id)?Q:-1).filter(X=>X>=0));if(!H.size)return;const T=new Set([...H].map(X=>u.indexOf(_[X].room)));let x=0;const S=[...H];for(let X=0;X<S.length;X++)for(let Q=X+1;Q<S.length;Q++)x=Math.max(x,Math.hypot(_[S[X]].pos[0]-_[S[Q]].pos[0],_[S[X]].pos[1]-_[S[Q]].pos[1]));const B=Math.max($f+.3,Math.min(I2,1.05*x/2)),F=new Float32Array(d*c);for(let X=0;X<d*c;X++)H.has(b[X])&&A[X]<B&&T.has(f[X])&&(F[X]=1);for(const X of H){const[Q,At]=_[X].pos,Wt=Math.ceil($f/In),dt=Math.round((Q-o)/In),Zt=Math.round((At-r)/In);for(let ue=Math.max(0,Zt-Wt);ue<Math.min(c,Zt+Wt+1);ue++)for(let ae=Math.max(0,dt-Wt);ae<Math.min(d,dt+Wt+1);ae++)(ae-dt)**2+(ue-Zt)**2<=Wt*Wt&&T.has(f[ue*d+ae])&&(F[ue*d+ae]=1)}const V=new Float32Array(d*c);for(let X=0;X<d*c;X++)T.has(f[X])&&(V[X]=1);const G=Wf(F,d,c,M),U=Wf(V,d,c,M),z=new Float32Array(d*c);for(let X=0;X<d*c;X++)z[X]=V[X]&&U[X]>.001?G[X]/U[X]:0;const C=document.createElement("canvas");C.width=d,C.height=c;const k=C.getContext("2d"),y=k.createImageData(d,c),D=new Xt(w.color||vl[L%vl.length]),[P,Y,tt]=[D.r*255,D.g*255,D.b*255];for(let X=0;X<d*c;X++){const Q=z[X],At=Xf(.4,.5,Q),Wt=At*(1-Xf(.5,.62,Q)),dt=At*.32+Wt*.68;y.data[X*4]=P,y.data[X*4+1]=Y,y.data[X*4+2]=tt,y.data[X*4+3]=Math.round(dt*255)}k.putImageData(y,0,0);const lt=new Zi(C);lt.colorSpace=dn;const Mt=new re(new Ri(d*In,c*In),new ci({map:lt,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Mt.rotation.x=-Math.PI/2,Mt.position.set(o+d*In/2,.008+(t.length-L)*.002,r+c*In/2),Mt.renderOrder=2+t.length-L;const Lt=new Uint8Array(d*c);for(let X=0;X<d*c;X++)Lt[X]=z[X]>.45?1:0;Mt.userData={kind:"zone",id:w.id,level:0,goal:0,mask:Lt,W:d,H:c},i.add(Mt),s.set(w.id,Mt)}),{group:i,meshes:s}}const O2=4;function F2(){const n=new _i({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),t=new re(new Iu(.16,.78,6,16),n);t.position.y=.16+.39+.04;const e=new re(new Gi(.12,20,14),n);e.position.y=1.08+.12;const i=new Le;i.add(t,e);const s=new re(new Ou(.22,.3,40),new ci({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:gi}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Le;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function k2(n,t){const e=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(d=>d.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,d,c)=>l.find(h=>d>=h.x&&d<=h.x+h.w&&c>=h.z&&c<=h.z+h.d);for(const l of n.lights.filter(d=>d.type==="presence")){const d=F2();t(l.level)?.add(d.g),e.set(l.id,{cfg:l,...d,state:null,level:0,goal:0,clock:0,target:new q,lying:!1})}function a(l,d){const{cfg:c}=l,h=s(c.room);if(d.inBed){const p=i.filter(m=>r(h,m.pos[0],m.pos[1])).sort((m,b)=>Math.hypot(m.pos[0]-c.pos[0],m.pos[1]-c.pos[1])-Math.hypot(b.pos[0]-c.pos[0],b.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=vs.degToRad(p.rot||0),!0}l.lying=!1;const u=vs.degToRad(c.rot||0);let f,g;if(Number.isFinite(d.distance)&&d.distance>0)f=c.pos[0]+Math.sin(u)*d.distance,g=c.pos[1]+Math.cos(u)*d.distance;else{const p=h[0];f=p?p.x+p.w/2:c.pos[0],g=p?p.z+p.d/2:c.pos[1]}let _=null;for(const p of h){const m=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),b=Math.min(Math.max(g,p.z+.3),p.z+p.d-.3),A=Math.hypot(m-f,b-g);(!_||A<_.d)&&(_={d:A,cx:m,cz:b})}return _&&(f=_.cx,g=_.cz),l.target.set(f,0,g),l.yaw=Math.atan2(c.pos[0]-f,c.pos[1]-g),!0}return{figures:e,set(l,d){const c=e.get(l);if(!c)return;c.state=d;const h=!o.has(c.cfg.room)&&!!(d&&(d.present||d.inBed))&&a(c,d);c.goal=h?1:0,h&&c.level<.01&&c.g.position.copy(c.target)},update(l){let d=!1;for(const c of e.values()){const h=1-Math.exp(-l*O2);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*h,d=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const u=c.target.clone().sub(c.g.position);u.length()>.005&&(c.g.position.addScaledVector(u,1-Math.exp(-l*3)),d=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,d=!0):c.person.rotation.z=0}return d}}}const B2=24,z2=n=>Number.isFinite(n)?Math.min(1,Math.max(0,(n-650)/1350)):0,ls=[[0,"#d7e7a0"],[.3,"#f0d070"],[.6,"#ff9a48"],[1,"#d9553a"]].map(([n,t])=>[n,new Xt(t)]);function H2(n,t){for(let e=1;e<ls.length;e++)if(n<=ls[e][0])return t.copy(ls[e-1][1]).lerp(ls[e][1],(n-ls[e-1][0])/(ls[e][0]-ls[e-1][0]));return t.copy(ls[ls.length-1][1])}let Gs=null;function G2(){if(Gs)return Gs;const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();for(let i=0;i<70;i++){const s=e()*256,o=e()*256,r=18+e()*46,a=.05+e()*.12;for(const l of[-256,0,256])for(const d of[-256,0,256]){const c=t.createRadialGradient(s+l,o+d,0,s+l,o+d,r);c.addColorStop(0,`rgba(255,255,255,${a})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(s+l-r,o+d-r,r*2,r*2)}}return Gs=new Zi(n),Gs.wrapS=Gs.wrapT=Or,Gs.userData.shared=!0,Gs}let mr=null;function V2(){if(mr)return mr;const n=document.createElement("canvas");n.width=n.height=32;const t=n.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),mr=new Zi(n),mr.userData.shared=!0,mr}const $2=[.55,1.2,1.85],qf=()=>{};function W2(n,t,{low:e=()=>!1}={}){const i=new Map,s=new Xt;for(const r of n.lights.filter(a=>a.type==="co2")){const a=n.roomParts.filter(b=>b.id===r.room);if(!a.length)continue;const l=n.levels.find(b=>b.id===r.level)?.wallHeight??2.6,d=new Le;d.name=`air:${r.id}`,d.visible=!1;const c=[];for(const b of a)$2.forEach((A,M)=>{const w=G2().clone();w.repeat.set(b.w/2.2,b.d/2.2),w.userData.shared=!1;const L=new re(new Ri(b.w-.1,b.d-.1),new ci({map:w,color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1,fog:!1}));L.rotation.x=-Math.PI/2,L.position.set(b.x+b.w/2,A*(l/2.6),b.z+b.d/2),L.raycast=qf,L.renderOrder=4,d.add(L),c.push({m:L,tex:w,vx:(M%2?-1:1)*(.012+.006*M),vz:M%2?.008:-.01})});const h=a.reduce((b,A)=>b+A.w*A.d,0),u=Math.min(260,Math.round(h*10)),f=new Float32Array(u*3),g=[];for(let b=0;b<u;b++){const A=a[Math.floor(Math.random()*a.length)],M={x:A.x+.1+Math.random()*(A.w-.2),z:A.z+.1+Math.random()*(A.d-.2),y:Math.random()*l*.9,ph:Math.random()*6.28,sp:.05+Math.random()*.08};g.push(M),f.set([M.x,M.y,M.z],b*3)}const _=new nn;_.setAttribute("position",new Fn(f,3).setUsage(hl));const p=new n0({map:V2(),color:"#ffffff",size:.07,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),m=new g1(_,p);m.raycast=qf,m.frustumCulled=!1,m.renderOrder=4,d.add(m),t(r.level)?.add(d),i.set(r.id,{g:d,layers:c,motes:m,geo:_,pos:f,seeds:g,N:u,H:l,shown:0,goal:0,t:0})}function o(r){const a=r.shown;H2(a,s);for(const{m:l}of r.layers)l.material.color.copy(s),l.material.opacity=.55*a;r.motes.material.color.copy(s),r.motes.material.opacity=.25+.6*a,r.geo.setDrawRange(0,Math.round(r.N*a)),r.g.visible=a>.01}return{set(r,a){const l=i.get(r);l&&(l.goal=z2(a))},get animating(){for(const r of i.values())if(Math.abs(r.shown-r.goal)>.005||r.shown>.01&&!e())return!0;return!1},update(r){let a=!1;for(const l of i.values()){const d=Math.abs(l.shown-l.goal)>.005;if(d&&(l.shown+=(l.goal-l.shown)*(1-Math.exp(-r*1.2)),Math.abs(l.shown-l.goal)<=.005&&(l.shown=l.goal)),d&&(o(l),a=!0),!(l.shown<=.01||e())){l.t+=r;for(const c of l.layers)c.tex.offset.x+=c.vx*r,c.tex.offset.y+=c.vz*r;for(let c=0;c<l.N;c++){const h=l.seeds[c];h.y+=h.sp*r,h.y>l.H*.92&&(h.y=.05),l.pos[c*3]=h.x+Math.sin(l.t*.6+h.ph)*.12,l.pos[c*3+1]=h.y,l.pos[c*3+2]=h.z+Math.cos(l.t*.5+h.ph)*.12}l.geo.attributes.position.needsUpdate=!0,a=!0}}return a}}}const E0=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],X2=n=>E0.some(t=>n[t]),q2=n=>n.userData?.live===!0;function T0(n){return!q2(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function Y2(n){return T0(n)?["bake",n.type,...E0.map(t=>n[t]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function Lc(n,{isScope:t=()=>!1,skip:e=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=u=>{for(let f=u.parent;f;f=f.parent)if(f===n||t(f))return f;return n},s=(u,f)=>{for(let g=u;g&&g!==f;g=g.parent)if(!g.visible)return!1;return!0},o=[];n.traverse(u=>{u.isMesh&&!u.isInstancedMesh&&!u.isSkinnedMesh&&!u.isBatchedMesh&&!u.morphTargetInfluences&&o.push(u)});const r=new Map,a=[],l=[],d=new Ze;for(const u of o){if(t(u)||e(u)||u.userData.batched)continue;const f=i(u);if(!s(u,f))continue;const g=u.geometry;if(!g?.attributes?.position||g.attributes.position.itemSize!==3||g.isInstancedBufferGeometry)continue;const _=g.index?g.toNonIndexed():g.clone();l.push(_),_.attributes.normal||_.computeVertexNormals(),d.copy(f.matrixWorld).invert().multiply(u.matrixWorld),_.applyMatrix4(d);const p=d.determinant()<0,m=_.attributes.position.count,b=[].concat(u.material),A=Array.isArray(u.material)&&_.groups.length?_.groups:[{start:0,count:m,materialIndex:0}];let M=!1;for(const w of A){const L=b[w.materialIndex];if(!L)continue;const H=Math.min(w.count,m-w.start);if(H<=0)continue;const T=`${Y2(L)}|${u.castShadow}|${u.receiveShadow}|${u.renderOrder}|${u.layers.mask}`;r.has(f)||r.set(f,new Map);const x=r.get(f);x.has(T)||x.set(T,{mat:L,bake:T0(L),cast:u.castShadow,recv:u.receiveShadow,order:u.renderOrder,layers:u.layers.mask,parts:[]}),x.get(T).parts.push({g:_,start:w.start,count:H,color:L.color,vc:L.vertexColors,flip:p}),M=!0}M&&a.push(u)}const c=[],h=[];for(const[u,f]of r)for(const g of f.values()){const _=g.parts.reduce((x,S)=>x+S.count,0),p=X2(g.mat),m=new Float32Array(_*3),b=new Float32Array(_*3),A=p?new Float32Array(_*2):null,M=g.bake?new Float32Array(_*3):null;let w=0;for(const x of g.parts){const S=x.g.attributes.position,B=x.g.attributes.normal,F=x.g.attributes.uv,V=x.g.attributes.color;for(let G=0;G<x.count;G++){let U=x.start+G;if(x.flip){const C=G%3;C&&(U+=C===1?1:-1)}const z=w+G;if(m[z*3]=S.getX(U),m[z*3+1]=S.getY(U),m[z*3+2]=S.getZ(U),b[z*3]=B.getX(U),b[z*3+1]=B.getY(U),b[z*3+2]=B.getZ(U),A&&(A[z*2]=F?F.getX(U):0,A[z*2+1]=F?F.getY(U):0),M){let C=x.color.r,k=x.color.g,y=x.color.b;x.vc&&V&&(C*=V.getX(U),k*=V.getY(U),y*=V.getZ(U)),M[z*3]=C,M[z*3+1]=k,M[z*3+2]=y}}w+=x.count}const L=new nn;L.setAttribute("position",new Fn(m,3)),L.setAttribute("normal",new Fn(b,3)),A&&L.setAttribute("uv",new Fn(A,2)),M&&L.setAttribute("color",new Fn(M,3)),L.computeBoundingSphere(),L.computeBoundingBox(),h.push(L);let H=g.mat;g.bake&&(H=g.mat.clone(),H.vertexColors=!0,H.color.setRGB(1,1,1),h.push(H));const T=new re(L,H);T.castShadow=g.cast,T.receiveShadow=g.recv,T.renderOrder=g.order,T.layers.mask=g.layers,T.userData.batched=!0,g.mat.colorWrite===!1&&(T.userData.blocker=!0),T.matrixAutoUpdate=!1,u.add(T),c.push(T)}for(const u of l)u.dispose();for(const u of a)u.visible=!1,u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const u of c)u.removeFromParent();for(const u of a)u.visible=!0,u.matrixAutoUpdate=!0,u.matrixWorldAutoUpdate=!0;for(const u of h)u.dispose();c.length=0}}}const Pc=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,K2=`
uniform sampler2D tex;
uniform vec2 texel;
uniform float threshold;
uniform float knee;
varying vec2 vUv;
void main() {
  vec3 c = 0.25 * (texture2D(tex, vUv + texel * vec2(-1.0, -1.0)).rgb + texture2D(tex, vUv + texel * vec2(1.0, -1.0)).rgb
                 + texture2D(tex, vUv + texel * vec2(-1.0, 1.0)).rgb + texture2D(tex, vUv + texel * vec2(1.0, 1.0)).rgb);
  if (threshold > 0.0) {
    float l = max(c.r, max(c.g, c.b));
    float s = clamp(l - threshold + knee, 0.0, 2.0 * knee);
    s = s * s / (4.0 * knee + 1e-4);
    c *= max(s, l - threshold) / max(l, 1e-4);
  }
  gl_FragColor = vec4(c, 1.0);
}`,Z2=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,j2=`
uniform sampler2D tScene;
uniform sampler2D tPrev;  // house3d: the last soft (moving) frame, faded out after a sharp redraw
uniform float mixAmt;     // 0 = tPrev, 1 = tScene
uniform sampler2D tGlow0;
uniform sampler2D tGlow1;
uniform sampler2D tGlow2;
uniform float strength;
varying vec2 vUv;
void main() {
  vec3 glow = texture2D(tGlow0, vUv).rgb + texture2D(tGlow1, vUv).rgb + texture2D(tGlow2, vUv).rgb;
  vec3 base = mix(texture2D(tPrev, vUv).rgb, texture2D(tScene, vUv).rgb, mixAmt);
  gl_FragColor = vec4(base + strength * glow, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ga=(n,t,e={})=>new Ln(Math.max(1,n),Math.max(1,t),{type:kn,minFilter:Mn,magFilter:Mn,depthBuffer:!1,...e});class J2{constructor(t,{strength:e=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=t,this.samples=o,this.sceneA=Ga(4,4,{depthBuffer:!0,samples:o}),this.sceneB=Ga(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:Ga(4,4),b:Ga(4,4)})),this.down=new fn({uniforms:{tex:{value:null},texel:{value:new se},threshold:{value:i},knee:{value:s}},vertexShader:Pc,fragmentShader:K2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new fn({uniforms:{tex:{value:null},dir:{value:new se}},vertexShader:Pc,fragmentShader:Z2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new fn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:e},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:Pc,fragmentShader:j2,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Ol(null)}setSize(t,e,i=!1){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(t,e),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(t/4),o=Math.ceil(e/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.quad.render(this.renderer)}startFade(t){if(!this.prev||!(t>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=t}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(t,e){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(t,e);const o=this.down.uniforms,r=this.blur.uniforms;for(let d=0;d<this.levels.length;d++){const c=this.levels[d],h=d===0?this.scene:this.levels[d-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=d===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const d=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);d>=1?this.prev=null:l=d*d*(3-2*d)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const t of this.levels)t.a.dispose(),t.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let $d=null;const Wd={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Yf="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function Q2(n,t,e,i){const s=n.indexOf(t);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(e,s),a=n.indexOf(Yf,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+e.length,d=a+Yf.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,d)}
		} /* house3d */${n.slice(d)}`}function tb({lightCull:n=!1,oneTapLampShadows:t=!1}={}){if($d)return;$d={lightCull:n,oneTapLampShadows:t};const e=Re;if(n){let i=e.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const d=Q2(i,r,a,l);d?(i=d,Wd[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}e.lights_fragment_begin=i}if(t){const i=e.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(e.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Wd.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const eb=()=>$d,Xd="house3d.quality",nb=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function ib(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}}function sb(){try{const n=localStorage.getItem(Xd);return n==="low"||n==="high"?n:null}catch{return null}}function ob(n){try{n==="low"||n==="high"?localStorage.setItem(Xd,n):localStorage.removeItem(Xd)}catch{}}function rb(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&ob(n==="auto"?null:n);const t=ib(),e=sb();if(e)return{low:e==="low",source:"pinned",gpu:t};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:nb.test(t)||i,source:"auto",gpu:t}}const ps=rb();console.info(`[house3d] quality: ${ps.low?"low":"high"} (${ps.source}; GPU: ${ps.gpu||"unknown"})`);const A0="house3d:layout",Hu="house3d.gfx",C0=n=>{try{return localStorage.getItem(n)}catch{return null}},Gu=(n,t)=>{try{t==null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{}};function R0(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const t=C0(A0);return t==="split"||t==="stack"?t:null}function ab(n){Gu(A0,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const L0={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},P0={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},lb=ps.low?{...L0}:{...P0},qd={low:{...L0},full:{...P0}};function Vu(){try{return JSON.parse(C0(Hu)||"{}")||{}}catch{return{}}}const ri=()=>({...lb,...Vu()});function Yd(n){return Gu(Hu,JSON.stringify({...Vu(),...n})),ri()}function cb(){return Gu(Hu,null),ri()}const D0=()=>Object.keys(Vu()).length>0;function _l(){document.documentElement.classList.toggle("lowpower",!!ri().flatUI)}const db="#0a0e1a",Vn=vs.degToRad,Va=vs.clamp,ub=6,hb=89,fb=.3,pb=1.2,$a=1,mb=.35;function I0(n,t,e,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:d=null,level:c,background:h=db,renderer:u=null,graphics:f=null}){const g={...ri(),...f};tb({lightCull:!!g.lightCull,oneTapLampShadows:!!g.fastShaders});const _=eb(),p=u||new kM({canvas:n,antialias:g.antialias,alpha:!1,powerPreference:"high-performance"}),m=new AbortController,b=(N,K,rt={})=>n.addEventListener(N,K,{...rt,signal:m.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,g.pixelRatio)),p.toneMapping=El,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=Er,p.shadowMap.autoUpdate=!1;const A=new s1;A.background=new Xt(h);const M=new Zn(24,1,.5,120),{minX:w,minZ:L,maxX:H,maxZ:T}=t.bounds,x=new q((w+H)/2,0,(L+T)/2),S=Math.max(H-w,T-L),B=new Map(t.levels.map(N=>[N.id,N]));let F=B.get(c)||t.levels[0];const V=t.camera.azimuth,G=t.camera.elevation,U=[];let z=null,C=3,k=!1;const y=new Map,D=new Map;let P=null;const Y=.15;for(const N of t.levels){const K=new Le;K.position.y=N.elevation;const rt=c2(t,N),pt=h2(t.furniture.filter(Tt=>Tt.level===N.id));K.add(rt.group,pt),A.add(K),y.set(N.id,{group:K,house:rt}),g.batch&&(U.push(Lc(rt.group,{isScope:Tt=>Tt.parent===rt.group&&Tt.isGroup})),U.push(Lc(pt)))}const tt=U.flatMap(N=>N.made.filter(K=>K.userData.blocker));for(const N of tt)N.visible=!1;const lt=new Map,Mt=k2(t,N=>y.get(N)?.group),Lt=W2(t,N=>y.get(N)?.group,{low:()=>!!g.batch});let X=0;const Q=N=>{N?.isCo2&&Lt.set(N.id,N.co2Value)},At=[],Wt=[];for(const N of t.lights){const K=new S2(N,B.get(N.level).wallHeight);lt.set(N.id,K),y.get(N.level).group.add(K.group);for(const rt of K.lights)rt.userData.canShadow&&(rt.shadow.autoUpdate=!1,At.push(rt.shadow),Wt.push(rt))}const dt=[...lt.values()].filter(N=>N.movie);Ul.onReady=()=>qe(2);const Zt={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},ue=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),ae=()=>g.lampShadows?Math.max(0,Math.min(ue,g.lampShadowCap??ue)):0,_e=N=>N.lights.some(K=>K.intensity>0);function Ie(N){if(g.shadowMix!==!1)return null;if(z?.castShadow)return"SpotLight";for(const K of N){const rt=K.lights.find(pt=>pt.userData.canShadow);if(rt)return rt.type}return null}const Se=(N,K)=>N.lights.some(rt=>rt.userData.canShadow&&(!K||rt.type===K));let Ne=null;const Xe=(N,K)=>N.lights.find(rt=>rt.userData.canShadow&&(!K||rt.type===K))?.type;function Qe(N=!1){const K=[...lt.values()].filter(Ht=>Ht.cfg.level===F.id).sort((Ht,kt)=>(g.lightBudget?_e(kt)-_e(Ht):0)||(Zt[Ht.cfg.type]??9)-(Zt[kt.cfg.type]??9)),rt=Ie(K);if(N&&Ne&&Ne.level===F.id&&Ne.only===rt){const Ht={...Ne.counts},kt=new Set,Yt=new Set,Me=Te=>{const ii=Xe(Te,rt);ii&&Ht[ii]>0&&!kt.has(Te)&&(kt.add(Te),Ht[ii]--,Yt.add(Te.cfg.room))};for(const Te of K)Yt.has(Te.cfg.room)||Me(Te);for(const Te of K)Me(Te);for(const Te of lt.values()){const ii=kt.has(Te);for(const tr of Te.lights)tr.userData.canShadow&&(tr.castShadow=ii&&(!rt||tr.type===rt))}return}const pt=[],Tt=new Set;for(const Ht of K){if(pt.length>=ae())break;Se(Ht,rt)&&!Tt.has(Ht.cfg.room)&&(pt.push(Ht),Tt.add(Ht.cfg.room))}for(const Ht of K){if(pt.length>=ae())break;Se(Ht,rt)&&!pt.includes(Ht)&&pt.push(Ht)}for(const Ht of lt.values()){const kt=pt.includes(Ht);for(const Yt of Ht.lights)Yt.userData.canShadow&&(Yt.castShadow=kt&&(!rt||Yt.type===rt))}const Kt={PointLight:0,SpotLight:0};for(const Ht of pt){const kt=Xe(Ht,rt);kt in Kt&&Kt[kt]++}Ne={level:F.id,only:rt,counts:Kt}}const le=new Map;for(const N of t.acs){const K=D2(N);le.set(N.id,K),y.get(N.level).group.add(K.group)}if(g.batch){const N=K=>K.userData?.anim===!0;for(const K of[...lt.values(),...le.values()])U.push(Lc(K.group,{isScope:N}))}let Ve=[];function et(){for(const[N,{group:K}]of y)K.visible=B.get(N).elevation<=F.elevation;for(const N of[...lt.values(),...le.values()])N.group.visible=N.cfg.level===F.id;Ve=[...[...lt.values()].filter(N=>N.group.visible).map(N=>N.hit),...[...le.values()].filter(N=>N.group.visible).map(N=>N.hit),...y.get(F.id).house.floors],Qe(),W.target.position.set(x.x,F.elevation,x.z),P?.(),C=3}function rn(N){const K=Vn(V),rt=Math.sin(K)*3.2+1.5,pt=Math.cos(K)*3.2-1.5,Tt=Vn(N-V),Kt=Math.cos(Tt),Ht=Math.sin(Tt);W.position.set(x.x+rt*Kt+pt*Ht,F.elevation+10,x.z+pt*Kt-rt*Ht)}const Fe=new C1(9348863,724503,.42);A.add(Fe);const W=new Xh(11124991,.6);W.castShadow=!1,W.shadow.mapSize.set(2048,2048);const R=W.shadow.camera;R.left=R.bottom=-S*.85,R.right=R.top=S*.85,R.near=1,R.far=30,et(),W.shadow.bias=-8e-4,W.shadow.normalBias=.04,W.shadow.radius=4,A.add(W,W.target);const ot=Vn(t.north||0),ft=new q(Math.sin(ot),0,-Math.cos(ot)),vt=new q(Math.cos(ot),0,Math.sin(ot)),Ct=new Xh(16771010,0);Ct.castShadow=!0,z=Ct,Ct.shadow.mapSize.setScalar(g.sunDetail),Object.assign(Ct.shadow.camera,{left:-S*.85,bottom:-S*.85,right:S*.85,top:S*.85,near:1,far:40}),Ct.shadow.bias=-8e-4,Ct.shadow.normalBias=.04,Ct.shadow.radius=3,A.add(Ct,Ct.target);const Nt=new Map;for(const N of t.openings){if(N.type!=="window")continue;const K=N.from[1]===N.to[1],rt=Math.abs(K?N.to[0]-N.from[0]:N.to[1]-N.from[1]),pt=[(N.from[0]+N.to[0])/2,(N.from[1]+N.to[1])/2],Tt=(Kt,Ht)=>t.roomParts.find(kt=>kt.level===N.level&&Kt>kt.x&&Kt<kt.x+kt.w&&Ht>kt.z&&Ht<kt.z+kt.d);for(const Kt of[1,-1]){const Ht=K?0:Kt,kt=K?Kt:0,Yt=Tt(pt[0]-Ht*.15,pt[1]-kt*.15);!Yt||Tt(pt[0]+Ht*.15,pt[1]+kt*.15)||(Nt.has(Yt.id)||Nt.set(Yt.id,[]),Nt.get(Yt.id).push({nx:Ht,nz:kt,area:rt*Math.max(.3,(N.head??2.1)-(N.sill??.85)),level:N.level,mid:pt,len:rt,sill:N.sill??.85,head:N.head??2.1}))}}const _t=[];for(const[N,K]of Nt){const rt=t.roomParts.filter(Me=>Me.id===N),pt=Math.min(...rt.map(Me=>Me.x)),Tt=Math.max(...rt.map(Me=>Me.x+Me.w)),Kt=Math.min(...rt.map(Me=>Me.z)),Ht=Math.max(...rt.map(Me=>Me.z+Me.d)),kt=B.get(rt[0].level),Yt=new Pl(16773596,0,Math.max(Tt-pt,Ht-Kt)*1.3,1.4);Yt.position.set((pt+Tt)/2,kt.elevation+kt.wallHeight*.75,(Kt+Ht)/2),A.add(Yt),_t.push({light:Yt,wins:K,level:kt.id})}const yt=[];for(const N of Nt.values())for(const K of N){const rt=B.get(K.level),pt=rt.elevation+(K.sill+K.head)/2,Tt=new l0(14674687,0,7,1.05,1,1.6);Tt.position.set(K.mid[0]+K.nx*.25,pt,K.mid[1]+K.nz*.25),Tt.target.position.set(K.mid[0]-K.nx*2.4,rt.elevation,K.mid[1]-K.nz*2.4),Tt.castShadow=!1,Tt.visible=g.windowLight,A.add(Tt,Tt.target),yt.push({beam:Tt,w:K,level:rt.id})}const Bt=(N,K=null)=>{const rt=document.createElement("canvas");rt.width=rt.height=128;const pt=rt.getContext("2d");if(K)pt.fillStyle="rgba(10,14,24,.75)",pt.beginPath(),pt.arc(64,64,46,0,Math.PI*2),pt.fill(),pt.fillStyle=N,pt.font="bold 64px system-ui, sans-serif",pt.textAlign="center",pt.textBaseline="middle",pt.fillText(K,64,68);else{const Kt=pt.createRadialGradient(64,64,0,64,64,64);Kt.addColorStop(0,N),Kt.addColorStop(.25,N),Kt.addColorStop(1,"rgba(255,200,120,0)"),pt.fillStyle=Kt,pt.fillRect(0,0,128,128)}const Tt=new Zi(rt);return Tt.colorSpace=dn,Tt},jt=new Hr(new $o({map:Bt("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));jt.scale.setScalar(S*.16),jt.visible=!1,A.add(jt);const Ut=new Hr(new $o({map:Bt("#ff6b5a","N"),transparent:!0,depthWrite:!1}));Ut.scale.setScalar(.9),A.add(Ut);const Pt=GM(A,{center:x,span:S,bounds:t.bounds,low:()=>!!g.batch,host:n.parentElement});let ee=.42,oe=0,pe=null;function nt(){const N=new q(x.x,F.elevation,x.z);Ut.position.copy(N).addScaledVector(ft,S*.5+.45).setY(F.elevation+.35);const K=pe?Vn(pe.elevation):-1,rt=Math.max(0,Math.sin(K)),pt=Math.min(1,Math.max(0,pe?pe.elevation/25:0)),Tt=pe?Vn(pe.azimuth):0,Kt=ft.clone().multiplyScalar(Math.cos(Tt)).addScaledVector(vt,Math.sin(Tt)).multiplyScalar(Math.cos(K)).setY(Math.sin(K)).normalize();Ct.position.copy(N).addScaledVector(Kt,18),Ct.target.position.copy(N);const Ht=Pt.overcast;Ct.intensity=(rt>0?.6+2.6*pt:0)*(1-.7*Ht);for(const kt of _t){let Yt=0,Me=0;for(const Te of kt.wins)Yt+=Te.area,Me+=Te.area*Math.max(0,Te.nx*Kt.x+Te.nz*Kt.z);kt.light.intensity=rt>0&&kt.level===F.id?pt*(.2*Yt+.8*Me*(1-.8*Ht)):0,kt.light.color.set("#dfe9ff").lerp(new Xt("#ffe2b8"),Math.min(1,Me/Math.max(Yt,.01)))}Ct.color.set("#ff9a52").lerp(new Xt("#fff3dc"),pt),W.intensity=.6*(1-pt),ee=.42+.3*pt-.08*Ht*pt,Fe.intensity=ee;for(const{beam:kt,w:Yt,level:Me}of yt){const Te=Math.max(0,Yt.nx*Kt.x+Yt.nz*Kt.z)*Math.cos(K);kt.intensity=rt>0&&Me===F.id?pt*Yt.area*(2.2+9*Te*(1-.85*Ht)):0,kt.color.set("#dfeaff").lerp(new Xt("#ffd7a0"),Math.min(1,Te*1.5))}for(const kt of y.values()){const Yt=kt.house.glass;Yt&&(Yt.emissive.set("#3d5fae").lerp(new Xt("#e6f0ff"),pt),Yt.emissiveIntensity=.5+1.1*pt,Yt.opacity=.22+.25*pt)}Fe.color.set("#8ea6ff").lerp(new Xt("#bcd4ff"),pt).lerp(new Xt("#b9bfca"),.6*Ht*pt),jt.visible=rt>0&&Ht<.7,Pt.place(F,pt),jt.position.copy(N).addScaledVector(Kt,S*1.15),jt.material.color.set("#ffb36b").lerp(new Xt("#ffffff"),pt)}nt(),P=nt;let Ot=null,mt=null;function Ft(){if(mt){for(const N of mt.passes)N.dispose?.();mt.dispose(),Ot?.dispose(),mt=null,Ot=null}}function qt(){mt||(Ot=new Ln(4,4,{type:kn,samples:4}),mt=new KM(p,Ot),mt.addPass(new ZM(A,M)),mt.addPass(new Xo(new se(4,4),.34,.5,1)),mt.addPass(new JM),mt.setPixelRatio(p.getPixelRatio()),I&&Z&&mt.setSize(I,Z))}let bt=null;const Qt=new se;function te(){bt||(bt=new J2(p,{samples:g.glowSamples??0}),p.getDrawingBufferSize(Qt),bt.setSize(Qt.x,Qt.y))}const $e={PointLight:3,SpotLight:2},Pe=4,Bn=8,xn={PointLight:0,SpotLight:0},ji=new Set(yt.map(N=>N.beam));let Qn=null,Yn=!1,bn="";const Li=N=>{for(let K=N.parent;K;K=K.parent)if(!K.visible)return!1;return!0};function Pi(){if(Qn||(Qn=[],A.traverse(N=>{(N.isPointLight||N.isSpotLight)&&Qn.push(N)})),!g.lightBudget){if(Yn){for(const N of Qn)N.visible=ji.has(N)?g.windowLight:!0;Yn=!1}return}if(Yn=!0,g.shadowMix===!1&&z){const N=!!g.sunShadows&&z.intensity>0;z.castShadow!==N&&(z.castShadow=N,p.shadowMap.needsUpdate=!0)}if(g.lampShadows){const N=[...lt.values()].filter(K=>K.cfg.level===F.id&&_e(K)).map(K=>K.cfg.id).join(",")+`|sun:${!!z?.castShadow}`;if(N!==bn){bn=N;const K=new Map(Wt.map(pt=>[pt,pt.castShadow]));Qe(!0);let rt=!1;for(const[pt,Tt]of K)pt.castShadow!==Tt&&(pt.shadow.needsUpdate=!0,rt=!0);rt&&(p.shadowMap.needsUpdate=!0)}}for(const N of["PointLight","SpotLight"]){const K=[],rt=[];for(const Tt of Qn)if(Tt.type===N){if(ji.has(Tt)&&!g.windowLight){Tt.visible=!1;continue}Li(Tt)&&(Tt.intensity>0||Tt.castShadow?K:rt).push(Tt)}K.length>xn[N]&&(xn[N]=Math.min(Bn,Math.max($e[N],Math.ceil(K.length/Pe)*Pe))),xn[N]=Math.max(xn[N],$e[N]),K.sort((Tt,Kt)=>Kt.castShadow-Tt.castShadow||Kt.intensity-Tt.intensity);let pt=xn[N];for(const Tt of K)Tt.visible=pt>0,pt--;for(const Tt of rt)Tt.visible=pt>0,pt--}}let zn=null,ti=[];const Di={calls:0,tris:0},Ii=p.getContext();let _s=0,di=0,xs=null;function Ji(){A.traverse(N=>{N.isLight&&N.shadow?.map&&(N.shadow.map.dispose(),N.shadow.map=null,N.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,C=3}function ao(N){if(N<_s)return;_s=N+2e3;const K=Ii.getError();for(let rt=0;rt<8&&Ii.getError()!==Ii.NO_ERROR;rt++);if(K!==Ii.INVALID_OPERATION&&K!==Ii.OUT_OF_MEMORY){di=0;return}di++,di===2?(console.warn(`[house3d] GL error ${K} on every frame: freeing and rebuilding the shadow maps`),g.glowLite&&mt&&Ft(),Ji()):di===4&&g.lampShadows&&(xs=`lamp shadows off for this session (GL error ${K})`,console.warn(`[house3d] ${xs}`),g.lampShadows=!1,bn="",Qe(),Ji())}const Is=N=>{const K=zn?performance.now():0;zn&&ti.push(K),zn&&p.info.reset(),jo(N),ao(performance.now()),zn&&(zn.push(performance.now()-K),Di.calls=p.info.render.calls,Di.tris=p.info.render.triangles)},jo=N=>{Pi();const K=tt.length>0&&p.shadowMap.needsUpdate;if(K)for(const rt of tt)rt.visible=!0;if(g.glow?g.glowLite?(te(),bt.render(A,M)):(qt(),mt.render(N)):p.render(A,M),K)for(const rt of tt)rt.visible=!1};let lo=0;const Et={az:V,el:G,dist:30,target:x.clone(),goal:{az:V,el:G,dist:30,target:x.clone()},zoom:1,focus:null,pan:new q,framed:x.clone()},wn={az:V,el:G,zoom:1,pan:new q},Ni=(N,K)=>K+((N-K)%360+540)%360-180;let I=1,Z=1,ht=0,E=0,O=0;const j=new q,it=new q,at=new q,ct=new q;function ut(N,K){const rt=Vn(N),pt=Vn(K);ct.set(-Math.sin(rt)*Math.cos(pt),-Math.sin(pt),-Math.cos(rt)*Math.cos(pt)),it.set(Math.cos(rt),0,-Math.sin(rt)),at.crossVectors(it,ct)}function xt(N,K,rt,pt){ut(K,rt);const Tt=N.getCenter(new q),Kt=Math.max(.3,(Z-ht-E)/Z),Ht=Math.tan(Vn(M.fov/2))*pt*Kt,kt=Math.max(.4,(I-O)/I),Yt=Math.tan(Vn(M.fov/2))*M.aspect*pt*kt;let Me=0;for(let Te=0;Te<8;Te++){j.set(Te&1?N.max.x:N.min.x,Te&2?N.max.y:N.min.y,Te&4?N.max.z:N.min.z).sub(Tt);const ii=j.dot(ct);Me=Math.max(Me,Math.abs(j.dot(it))/Yt-ii,Math.abs(j.dot(at))/Ht-ii)}return{dist:Me,center:Tt}}function gt(){const N=Et.focus;let K,rt=.96;const pt=F.elevation,Tt=F.wallHeight;if(N?.kind==="room"){const Yt=t.rooms.find(Me=>Me.id===N.id);K=new Ci(new q(Yt.x,pt,Yt.z),new q(Yt.x+Yt.w,pt+Tt*.75,Yt.z+Yt.d)),rt=.84}else if(N?.kind==="ac"){const Yt=le.get(N.id),Me=Yt.group.getWorldPosition(new q),Te=new q(0,0,1).applyQuaternion(Yt.group.quaternion);K=new Ci().setFromCenterAndSize(new q(Me.x+Te.x*1.3,pt+1.25,Me.z+Te.z*1.3),new q(3.6,2.6,3.6)),rt=.92}else{const Yt=F.bounds;K=new Ci(new q(Yt.minX,pt,Yt.minZ),new q(Yt.maxX,pt+Tt*.8,Yt.maxZ))}const{dist:Kt,center:Ht}=xt(K,Et.goal.az,Et.goal.el,rt);Et.goal.dist=Kt*Et.zoom,Et.framed.copy(Ht);const kt=F.bounds;Et.goal.target.copy(Ht).add(Et.pan),Et.goal.target.x=Va(Et.goal.target.x,kt.minX-$a,kt.maxX+$a),Et.goal.target.z=Va(Et.goal.target.z,kt.minZ-$a,kt.maxZ+$a),Et.pan.subVectors(Et.goal.target,Ht)}function wt(N,K,rt){const pt=Vn(Et.goal.az),Tt=2*rt*Math.tan(Vn(M.fov/2))/Z,Kt=-K*Tt/Math.max(mb,Math.sin(Vn(Et.goal.el)));return{x:Math.cos(pt)*N*Tt-Math.sin(pt)*Kt,z:-Math.sin(pt)*N*Tt-Math.cos(pt)*Kt}}let It=!1;function Gt(){const N=Math.abs(Ni(Et.goal.az,V)-V)>1||Math.abs(Et.goal.el-G)>1||Math.abs(Et.zoom-1)>.01||Et.pan.lengthSq()>.01;N!==It&&(It=N,l(N))}function ne(){Et.focus?.kind!=="ac"&&(wn.az=Et.goal.az,wn.el=Et.goal.el),Et.focus||(wn.zoom=Et.zoom,wn.pan.copy(Et.pan)),Gt()}function ie(N,K=!1){const rt=pn||De||performance.now()<ei,pt=K?1:1-Math.exp(-N*(rt?28:5.5)),Tt=Et.goal,Kt=Math.abs(Tt.az-Et.az)+Math.abs(Tt.el-Et.el)+Math.abs(Tt.dist-Et.dist)*2+Et.target.distanceTo(Tt.target)*4,Ht=Z/(2*Math.tan(Vn(M.fov)/2)),kt=S*.5;lo=(Vn(Math.abs(Tt.az-Et.az)+Math.abs(Tt.el-Et.el))*pt*kt/Et.dist+Math.abs(Tt.dist-Et.dist)*pt/Et.dist*(kt/Et.dist)+Et.target.distanceTo(Tt.target)*pt/Et.dist)*Ht,Et.az+=(Tt.az-Et.az)*pt,Et.el+=(Tt.el-Et.el)*pt,Et.dist+=(Tt.dist-Et.dist)*pt,Et.target.lerp(Tt.target,pt),ut(Et.az,Et.el),M.position.copy(Et.target).addScaledVector(ct,-Et.dist),M.up.set(0,1,0),M.lookAt(Et.target);const Yt=S*1.2+8,Me=Et.dist+Yt,Te=Math.max(.3,Math.min(Et.dist-Yt,Et.dist*.5));(Math.abs(M.far-Me)>Me*.02||Math.abs(M.near-Te)>Te*.1)&&(M.far=Me,M.near=Te,M.updateProjectionMatrix());const ii=Vn(Et.az);for(const{house:tr}of y.values())tr.view(Math.sin(ii),Math.cos(ii));return rn(Et.az),Kt>.002}function be(N){let K=!1;for(const{house:rt}of y.values()){const pt=rt.update(N);pt&&(K=!0),pt==="stopped"&&(k=!0)}return K}function Dt(N={}){let K=0;for(const[rt,pt]of lt)pt.apply(e.state.lights[rt],{...N,delay:N.stagger?.25+K++*.06:0}),Q(pt);for(const[rt,pt]of le)pt.apply(e.state.acs[rt],N);qe()}const Ue=e.on(N=>{N.type!=="tick"&&(N.type==="light"?(lt.get(N.id).apply(e.state.lights[N.id]),Q(lt.get(N.id))):N.type==="ac"?le.get(N.id).apply(e.state.acs[N.id]):Dt(),qe())}),de=new F1,zt=new se;let xe=null,he=null;function tn(N,{zones:K=!1}={}){const rt=n.getBoundingClientRect();zt.set((N.clientX-rt.left)/rt.width*2-1,-((N.clientY-rt.top)/rt.height)*2+1),de.setFromCamera(zt,M);const pt=de.intersectObjects(Ve,!1),Tt=pt.find(Kt=>Kt.object.userData.kind!=="room");if(Tt)return Tt.object.userData;if(K){const Kt=[...D].filter(([kt])=>kt.startsWith(`${F.id}|`)).map(([,kt])=>kt);let Ht=null;for(const kt of de.intersectObjects(Kt,!1)){const Yt=kt.object.userData;if(!Yt.mask||!kt.uv)continue;const Me=Math.min(Yt.W-1,Math.floor(kt.uv.x*Yt.W)),Te=Math.min(Yt.H-1,Math.floor((1-kt.uv.y)*Yt.H));Yt.mask[Me+Te*Yt.W]&&(!Ht||kt.object.renderOrder>Ht.renderOrder)&&(Ht=kt.object)}if(Ht)return{kind:"group",id:Ht.userData.id,x:N.clientX-rt.left,y:N.clientY-rt.top}}return pt.length?pt[0].object.userData:null}const Vt=36;function fe(N){const K=n.getBoundingClientRect(),rt=N.clientX-K.left,pt=N.clientY-K.top;zt.set(rt/K.width*2-1,-(pt/K.height)*2+1),de.setFromCamera(zt,M);const Tt=new Map;for(const Kt of de.intersectObjects(Ve,!1)){const Ht=Kt.object.userData;Ht.kind!=="room"&&Tt.set(`${Ht.kind}|${Ht.id}`,{kind:Ht.kind,id:Ht.id,d:0})}for(const Kt of[...lt.values(),...le.values()]){if(!Kt.group.visible||(Kt.anchor(j).project(M),j.z>1))continue;const Ht=Math.hypot((j.x*.5+.5)*I-rt,(-j.y*.5+.5)*Z-pt),kt=Kt.hit.userData,Yt=`${kt.kind}|${kt.id}`;Ht<Vt&&(!Tt.has(Yt)||Tt.get(Yt).d>Ht)&&Tt.set(Yt,{kind:kt.kind,id:kt.id,d:Ht})}return[...Tt.values()].sort((Kt,Ht)=>Kt.d-Ht.d)}function ve(N){return N?.kind==="light"?lt.get(N.id):N?.kind==="ac"?le.get(N.id):null}function Rt(N){const K=ve(N);return K?(K.anchor(j).project(M),{x:(j.x*.5+.5)*I,y:(-j.y*.5+.5)*Z}):null}function me(N,K){for(const[rt,pt]of D)rt.endsWith(`|${N}`)&&(pt.userData.goal=K?1:Y)}function ce(N){if(xe?.kind===N?.kind&&xe?.id===N?.id)return;const rt=ve(xe);rt&&(rt.hoverGoal=0),xe?.kind==="group"&&me(xe.id,!1),xe=N&&N.kind!=="room"?N:null;const pt=ve(xe);pt&&(pt.hoverGoal=1),xe?.kind==="group"&&me(xe.id,!0),n.style.cursor=xe?"pointer":he?.moved?"grabbing":"grab",i(xe?{...xe,...Rt(xe)}:null),qe()}const Ee=new Map;let pn=null,De=null,Ge=null,ln=0,ei=0;const ni=()=>{const[N,K=N]=Ee.values();return[N,K]},ui=()=>{const[N,K]=ni();return Math.max(1,Math.hypot(N.x-K.x,N.y-K.y))},Ui=(N,K)=>{const rt=n.getBoundingClientRect();return{x:N-rt.left-I/2+O/2,y:K-rt.top-Z/2-(ht-E)/2}},ys=()=>{const[N,K]=ni();return Ui((N.x+K.x)/2,(N.y+K.y)/2)},hi=N=>{const K=wt(N.x,N.y,Et.goal.dist);return{x:Et.goal.target.x+K.x,z:Et.goal.target.z+K.z}};function Ns(N,K){const rt=wt(K.x,K.y,Et.goal.dist);Et.pan.set(N.x-rt.x-Et.framed.x,0,N.z-rt.z-Et.framed.z),gt(),ne(),qe()}function Jo(N,K,rt){Et.zoom=Va(N,fb,pb),gt(),Ns(K,rt)}function ze(){pn={fingers:Math.min(2,Ee.size),spread:ui(),zoom:Et.zoom,spot:hi(ys())}}const mn=()=>Jo(pn.zoom*pn.spread/ui(),pn.spot,ys());b("pointerdown",N=>{n.setPointerCapture(N.pointerId),Ee.set(N.pointerId,{x:N.clientX,y:N.clientY});const K=N.pointerType==="mouse"&&(N.button===1||N.button===2||N.shiftKey);if(Ee.size===2||K){ze(),he=null,ce(null),K&&(n.style.cursor="grabbing");return}if(Ee.size>2)return;he={x:N.clientX,y:N.clientY,az:Et.goal.az,el:Et.goal.el,moved:!1};const rt=o?tn(N,{zones:!0}):null,pt=r?fe(N):[];if(rt&&rt.kind!=="room"||pt.length>1){const Tt=he,Kt={x:N.clientX,y:N.clientY};Tt.hold=setTimeout(()=>{he!==Tt||Tt.moved||(Tt.held=!0,pt.length>1?r(pt,Kt,"hold"):(ve(rt)?.bump?.(),o(rt)),qe())},450)}}),b("pointermove",N=>{if(Ee.has(N.pointerId)&&Ee.set(N.pointerId,{x:N.clientX,y:N.clientY}),pn){Ee.size>=pn.fingers&&mn();return}if(he){const K=N.clientX-he.x,rt=N.clientY-he.y;!he.moved&&Math.hypot(K,rt)>5&&(he.moved=!0,clearTimeout(he.hold),ce(null),n.style.cursor="grabbing"),he.moved&&(Et.goal.az=he.az-K*.35,Et.goal.el=Va(he.el+rt*.3,ub,hb),gt(),ne(),qe());return}ce(tn(N,{zones:!0}))}),b("pointerup",N=>{if(Ee.delete(N.pointerId),pn){Ee.size?Ee.size>=2&&ze():(pn=null,n.style.cursor="grab");return}if(!he)return;const K=he.moved||he.held;if(clearTimeout(he.hold),he=null,n.style.cursor="grab",K)return;if(r){const pt=fe(N);if(pt.length>1){r(pt,{x:N.clientX,y:N.clientY},"tap"),qe();return}}const rt=tn(N);if(!rt){s(null);return}rt.kind==="light"&&lt.get(rt.id).bump(),s(rt),qe()}),b("pointercancel",N=>{Ee.delete(N.pointerId),Ee.size?pn&&Ee.size>=2&&ze():(pn=null,n.style.cursor="grab"),he&&clearTimeout(he.hold),he=null}),b("contextmenu",N=>N.preventDefault()),b("pointerleave",()=>{he||ce(null)}),b("wheel",N=>{N.preventDefault();const K=N.ctrlKey||N.metaKey,rt=N.deltaMode===1||N.deltaX===0&&N.wheelDeltaY!==0&&N.wheelDeltaY%120===0;N.timeStamp-ln>160&&(Ge=rt?"zoom":"pan"),ln=N.timeStamp,ei=performance.now()+200;const pt=N.deltaMode===1?16:1;if(K||Ge==="zoom"){const Kt=Ui(N.clientX,N.clientY);Jo(Et.zoom*Math.exp(N.deltaY*pt*(K?.0075:.0015)),hi(Kt),Kt);return}const Tt=wt(N.deltaX*pt,N.deltaY*pt,Et.goal.dist);Et.pan.x+=Tt.x,Et.pan.z+=Tt.z,gt(),ne(),qe()},{passive:!1}),b("gesturestart",N=>{if(Ee.size)return;N.preventDefault();const K=Ui(N.clientX,N.clientY);De={zoom:Et.zoom,spot:hi(K),m:K}}),b("gesturechange",N=>{De&&(N.preventDefault(),Jo(De.zoom/N.scale,De.spot,De.m))}),b("gestureend",()=>{De=null}),n.style.cursor="grab";let Hn=0,Us=0,xi=0,ts=!1,Yu=V;function qe(N=2){xi=Math.max(xi,N),ts&&!Hn&&(Us=performance.now(),Yr=0,Hn=requestAnimationFrame(kl))}let qr=0,Yr=0;function tm(N){if(!(g.maxFps>0))return!1;const K=1e3/g.maxFps;return qr+=Yr?N-Yr:K,Yr=N,qr<K-1.5?!0:(qr=Math.min(qr-K,K),!1)}const Fl=.08,em=.5,Qo=()=>Math.min(window.devicePixelRatio||1,g.pixelRatio),Ku=()=>g.motionPixelRatio>0?Math.min(Qo(),g.motionPixelRatio):Qo();let Kr=Fl,co=0;function Zu(N,K=!1,rt=!1){return!K&&N===co?!1:(co=N,p.setPixelRatio(N),p.setSize(I,Z,!1),mt?.setPixelRatio(N),mt?.setSize(I,Z),bt&&(p.getDrawingBufferSize(Qt),bt.setSize(Qt.x,Qt.y,rt)),!0)}function kl(N){if(Hn=0,tm(N)){ts&&(Hn=requestAnimationFrame(kl));return}const K=Math.min(.05,(N-Us)/1e3);Us=N;let rt=ie(K);Kr=rt&&lo>=em||he?0:Kr+K;const pt=dt.some(kt=>kt.movie.playing),Tt=Pt.animating;Tt&&(oe+=K,oe>=1/BM-.004&&(Pt.update(oe)&&(rt=!0),Fe.intensity=ee+Pt.flash*1.8,oe=0)),Lt.animating&&(X+=K,X>=1/B2-.004&&(Lt.update(X)&&(rt=!0),X=0));const Kt=Kr<Fl||pt||Tt&&g.batch?Ku():Qo(),Ht=Kt>co&&co>0&&g.sharpFade>0&&!!bt&&g.glow&&g.glowLite;Zu(Kt,!1,Ht)&&(rt=!0,Ht&&bt.startFade(g.sharpFade)),bt?.fading&&(rt=!0),rt=be(K)||rt;for(const kt of lt.values())rt=kt.update(K)||rt;for(const kt of le.values())rt=kt.update(K)||rt;rt=Mt.update(K)||rt;for(const kt of D.values()){const Yt=kt.material.opacity,Me=kt.userData.goal;Math.abs(Yt-Me)>.005?(kt.material.opacity=Yt+(Me-Yt)*(1-Math.exp(-K*8)),rt=!0):Yt!==Me&&(kt.material.opacity=Me,rt=!0)}if(C>0||!rt&&(k||Math.abs(Et.az-Yu)>1)){if(C>0||k)for(const kt of At)kt.needsUpdate=!0;p.shadowMap.needsUpdate=!0,C=Math.max(0,C-1),k=!1,Yu=Et.az,rt=!0}(rt||xi>0)&&(Is(K),nm(N),xi=Math.max(0,xi-1),xe&&rt&&i({...xe,...Rt(xe)})),ts&&(rt||xi>0||Pt.animating||Lt.animating||co!==Qo()&&!dt.some(kt=>kt.movie.playing))&&(Hn=requestAnimationFrame(kl))}let ju=0,Ju=!d;const Bl=[];function nm(N){if(Ju)return;const K=N-ju;if(ju=N,K>0&&K<1e3&&Bl.push(K),Bl.length<60)return;Ju=!0;const rt=[...Bl].sort((pt,Tt)=>pt-Tt)[30];rt>50&&d(Math.round(1e3/rt))}function Zr(){const N=n.getBoundingClientRect();!N.width||!N.height||(I=N.width,Z=N.height,Zu(Kr<Fl?Ku():Qo(),!0),M.aspect=I/Z,M.setViewOffset(I,Z,O/2,-(ht-E)/2,I,Z),M.updateProjectionMatrix(),gt(),qe(3))}const jr={lights:lt,acs:le,zoneMeshes:D,get camera(){return M},setInsets(N,K,rt=0){ht=N,E=K,O=rt,Zr()},resize:Zr,get level(){return F.id},setLevel(N){const K=B.get(N);!K||K===F||(F=K,et(),Et.focus&&th(Et.focus)!==F.id&&(Et.focus=null),rn(Et.az),gt(),ne(),qe(4),a(F.id))},focus(N){const K=N&&th(N);K&&K!==F.id&&jr.setLevel(K),Et.focus=N,Et.zoom=N?1:wn.zoom,N?Et.pan.set(0,0,0):Et.pan.copy(wn.pan),Et.goal.az=Ni(N?.kind==="ac"?Qu(le.get(N.id).cfg):wn.az,Et.goal.az),Et.goal.el=N?.kind==="ac"?30:wn.el,gt(),Gt(),qe()},setTimers(N){let K=!1;for(const[rt,pt]of lt)K=pt.setTimer(N.get(rt)||null)||K;K&&qe(2)},setPresence(N,K){Mt.set(N,K),lt.get(N)?.apply({on:!!(K?.present||K?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),qe(3)},setGraphics(N){const K=g.batch;if(Object.assign(g,N),g.batch!==K&&Pt.refresh(),("pixelRatio"in N||"motionPixelRatio"in N)&&Zr(),("glow"in N||"glowLite"in N)&&g.glow&&(g.glowLite?te():qt()),"glowSamples"in N&&bt&&(bt.dispose(),bt=null),g.glowLite&&mt&&Ft(),"shadowMix"in N&&g.shadowMix!==!1&&(Ct.castShadow=g.sunShadows),"lampShadows"in N||"lampShadowCap"in N||"lightBudget"in N||"shadowMix"in N){bn="",Qe();for(const rt of At)rt.needsUpdate=!0}if("sunShadows"in N&&(Ct.castShadow=g.sunShadows),"sunDetail"in N&&(Ct.shadow.mapSize.setScalar(g.sunDetail),Ct.shadow.map?.dispose(),Ct.shadow.map=null),"windowLight"in N)for(const{beam:rt}of yt)rt.visible=g.windowLight;return C=3,p.shadowMap.needsUpdate=!0,qe(4),"antialias"in N&&N.antialias!==p.getContextAttributes()?.antialias||"batch"in N&&!!N.batch!=!!K||"fastShaders"in N&&!!N.fastShaders!==_.oneTapLampShadows||"lightCull"in N&&!!N.lightCull!==_.lightCull},get graphics(){return{...g,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(I),Math.round(Z)],fault:xs}},measure(N=3){return new Promise(K=>{const rt=Et.goal.az;let pt=0;const Tt=performance.now(),Kt=Ht=>{pt++,Et.goal.az=rt+(Ht-Tt)/1e3*40,gt(),qe(2),Ht-Tt<N*1e3?requestAnimationFrame(Kt):(Et.goal.az=rt,gt(),qe(3),K(Math.round(pt/(Ht-Tt)*1e4)/10))};requestAnimationFrame(Kt)})},bench(N=4){return new Promise(K=>{const rt=Et.goal.az;zn=[],ti=[],p.info.autoReset=!1;const pt=performance.now(),Tt=(Ht,kt)=>{const Yt=[...Ht].sort((Me,Te)=>Me-Te);return Yt.length?Math.round(Yt[Math.min(Yt.length-1,Math.floor(Yt.length*kt))]*10)/10:null},Kt=Ht=>{if(Et.goal.az=rt+(Ht-pt)/1e3*40,gt(),qe(2),Ht-pt<N*1e3){requestAnimationFrame(Kt);return}const kt=zn,Yt=ti,Me=Yt.slice(1).map((Te,ii)=>Te-Yt[ii]);zn=null,p.info.autoReset=!0,Et.goal.az=rt,gt(),qe(3),K({fps:Math.round(Yt.length/((Ht-pt)/1e3)*10)/10,frameMed:Tt(Me,.5),frameP90:Tt(Me,.9),frameP99:Tt(Me,.99),maxFps:g.maxFps||0,cpuMed:Tt(kt,.5),cpuP90:Tt(kt,.9),calls:Di.calls,tris:Di.tris,programs:p.info.programs?.length,lights:Qn?.filter(Te=>Te.visible&&Li(Te)).length??null,fastShaders:{...Wd},renderPixelRatio:co,graphics:jr.graphics})};requestAnimationFrame(Kt)})},setBackground(N){A.background?.isColor?A.background.set(N):A.background=new Xt(N),qe(2)},setWeather(N){Pt.set(N),nt(),qe(3)},setSun(N){pe=N&&Number.isFinite(N.azimuth)&&Number.isFinite(N.elevation)?N:null,nt(),C=2,qe(3)},setGroups(N){for(const K of D.values())K.parent?.remove(K),K.material.map?.dispose(),K.material.dispose(),K.geometry.dispose();D.clear();for(const K of t.levels){const{group:rt,meshes:pt}=U2(t,N,K);y.get(K.id).group.add(rt);for(const[Tt,Kt]of pt)Kt.userData.goal=Y,Kt.material.opacity=Y,D.set(`${K.id}|${Tt}`,Kt)}qe(3)},showGroup(N,K){for(const[rt,pt]of D)rt.endsWith(`|${N}`)&&(pt.userData.goal=K?1:Y);qe()},highlight(N,K){const rt=lt.get(N);return rt?(rt.cfg.level!==F.id&&jr.setLevel(rt.cfg.level),rt.highlight(K),qe(),!0):!1},resetView(){wn.az=V,wn.el=G,wn.zoom=1,wn.pan.set(0,0,0),Et.zoom=1,Et.pan.set(0,0,0),Et.goal.az=Ni(Et.focus?.kind==="ac"?Qu(le.get(Et.focus.id).cfg):V,Et.goal.az),Et.goal.el=Et.focus?.kind==="ac"?30:G,gt(),Gt(),qe()},intro(){Dt({instant:!0});for(const N of lt.values())N.level=0,N.write();for(const N of le.values())N.power=0;Dt({stagger:!0}),gt(),Et.az=Et.goal.az-16,Et.el=Et.goal.el+9,Et.dist=Et.goal.dist*1.28,Et.target.copy(Et.goal.target),qe(4)},setRunning(N){ts=N,N?qe(4):Hn&&(cancelAnimationFrame(Hn),Hn=0)},renderer:p,dispose({keepRenderer:N=!1}={}){Ue(),m.abort(),ts=!1,Hn&&cancelAnimationFrame(Hn),Hn=0,Pt.dispose(),Ft(),Ot?.dispose(),bt?.dispose();for(const pt of U)pt.dispose();if(!N){p.dispose(),p.forceContextLoss();return}const K=new Set,rt=pt=>{pt&&!K.has(pt)&&(K.add(pt),pt.dispose())};A.traverse(pt=>{rt(pt.geometry);for(const Tt of[].concat(pt.material||[]))if(!QM(Tt)){for(const Kt of Object.values(Tt))Kt?.isTexture&&!Kt.userData.shared&&rt(Kt);rt(Tt)}pt.isLight&&pt.shadow?.map&&pt.shadow.dispose()}),A.environment?.isTexture&&rt(A.environment),A.background?.isTexture&&rt(A.background)},settle(N=6){for(let K=0;K<N;K+=.05){ie(.05),be(.05);for(const rt of lt.values())rt.update(.05);for(const rt of le.values())rt.update(.05)}for(const K of At)K.needsUpdate=!0;p.shadowMap.needsUpdate=!0,Is(0)}},Qu=N=>V+(gb[N.wall]??0);function th(N){return N.kind==="room"?t.rooms.find(K=>K.id===N.id)?.level:(N.kind==="ac"?le:lt).get(N.id)?.cfg.level}return Dt({instant:!0}),Zr(),ie(0,!0),jr}const gb={north:-14,west:14,south:0,east:0};function v(n,t,...e){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),t&&(t instanceof Node||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(const[r,a]of Object.entries(t||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,d]of Object.entries(a))o.style.setProperty(l,d);else o.setAttribute(r,a===!0?"":a);for(const r of e.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const Xn=(n,t,e)=>Math.min(e,Math.max(t,n));function wr({min:n,max:t,step:e=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=e}){const d=v("div.slider-fill"),c=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},d,c),u=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const g=b=>{f=b,_(),a(f)},_=()=>{u.style.setProperty("--p",String(Xn((f-n)/(t-n),0,1)))};new ResizeObserver(()=>u.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=b=>{const A=h.getBoundingClientRect(),M=A.height,w=Xn((b.clientX-A.left-M/2)/(A.width-M),0,1),L=n+w*(t-n);return Xn(Math.round(L/e)*e,n,t)};h.addEventListener("pointerdown",b=>{h.setPointerCapture(b.pointerId),u.classList.add("dragging");const A=p(b);A!==f&&g(A)}),h.addEventListener("pointermove",b=>{if(!u.classList.contains("dragging"))return;const A=p(b);A!==f&&g(A)});const m=()=>u.classList.remove("dragging");return h.addEventListener("pointerup",m),h.addEventListener("pointercancel",m),_(),{el:u,set(b){b!==f&&!u.classList.contains("dragging")&&(f=b,_())}}}function vb(n,t,e,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(t.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of e){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const d=n.getBoundingClientRect(),c=t.getBoundingClientRect(),h=s.offsetWidth,u=s.offsetHeight,f=c.top-d.top<u+16,g=Xn(c.right-d.left-h,10,d.width-h-10);s.style.left=`${g}px`,s.style.top=f?`${c.bottom-d.top+8}px`:`${c.top-d.top-u-8}px`;const _=Xn((c.left+c.width/2-d.left-g)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function _b(n){const t=parseInt(String(n).replace("#",""),16);if(Number.isNaN(t))return null;const e=(t>>16&255)/255,i=(t>>8&255)/255,s=(t&255)/255,o=Math.max(e,i,s),r=o-Math.min(e,i,s);let a=0;return r>0&&(o===e?a=(i-s)/r%6:o===i?a=(s-e)/r+2:a=(e-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function Dc(n,t,e=1){const i=s=>{const o=(s+n/60)%6;return Math.round((e-e*t*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Ic=.12;function xb({value:n,onInput:t}){const e=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},e);let s=!1;const o=(d,c,h)=>{i.classList.remove("empty"),e.style.left=`${d*100}%`,e.style.top=`${c*100}%`,e.style.background=h},r=d=>{const c=d&&_b(d);if(!c){i.classList.add("empty");return}o(c.h/360,Xn((1-c.s)/(1-Ic),0,1),Dc(c.h,c.s,1))},a=d=>{const c=i.getBoundingClientRect(),h=Xn((d.clientX-c.left)/c.width,0,1),u=Xn((d.clientY-c.top)/c.height,0,1),f=Dc(Math.min(359.9,h*360),1-u*(1-Ic),1);o(h,u,f),t(f)};i.addEventListener("pointerdown",d=>{try{i.setPointerCapture(d.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(d)}),i.addEventListener("pointermove",d=>{s&&a(d)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",d=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[d.key];if(!c)return;d.preventDefault();const h=Xn((parseFloat(e.style.left)||0)/100+c[0],0,1),u=Xn((parseFloat(e.style.top)||0)/100+c[1],0,1),f=Dc(Math.min(359.9,h*360),1-u*(1-Ic),1);o(h,u,f),t(f)}),r(n),{el:i,set(d){s||r(d)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N0=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=N0(s);i.appendChild(o)}),i},Mb=(n,t={})=>{const i={...yb,...t};return N0(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kf=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nc=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97"}],["path",{d:"M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"}],["path",{d:"M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"}],["path",{d:"M2 21v-4"}],["path",{d:"M7 9h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sw=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aw=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lw=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uw=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uc=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hw=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zf=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pw=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gw=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _w=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yw=[["line",{x1:"22",x2:"2",y1:"12",y2:"12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mw=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bw=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aw=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cw=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rw=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lw=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pw=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dw=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jf=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iw=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nw=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fw=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hw=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jf=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vw=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xw=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qw=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qf=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ep=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sp=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],op={wxCloud:iw,wxCloudSun:nw,wxCloudMoon:Qb,wxRain:tw,wxDrizzle:Kb,wxStorm:Jb,wxSnow:ew,wxFog:Zb,wxHail:jb,wxArrow:Vw,wxGauge:vw,wxWind:TS,pin:Fw,power:Jw,sun:ip,sofa:pS,film:hw,moon:Gw,door:aw,ceiling:Sw,pendant:Rw,spots:jf,floor:Tw,table:Ew,strip:np,chandelier:_w,sconce:Cw,track:gS,linear:Jf,cove:qw,mirror:Qw,garden:fw,downlight:qb,pictureLight:gw,stepLight:mw,uplight:bS,lantern:Aw,cluster:wb,ring:AS,flood:ip,utensils:IS,pencil:Kw,wand:OS,car:Ub,evCharger:uw,curtain:Xw,shutter:Db,cool:fS,heat:Zf,dry:dw,fan:Uc,auto:eS,wind:BS,leaf:Dw,down:zb,back:Hb,plus:jw,minus:Jf,thermo:SS,sliders:uS,check:Bb,home:Mw,settings:rS,ac:Kf,folder:pw,plug:Qf,dim:MS,bright:yS,tv:LS,bed:Lb,palette:Ww,sparkles:np,close:zS,shield:aS,link:Iw,copy:ow,chat:zw,book:Ib,terminal:wS,rotate:nS,globe:xw,laptop:Lw,clock:Yb,box:Nc,download:lw,undo:PS,activity:bb,key:ww,external:Ab,camera:Nb,stop:xS,homeassistant:bw,phone:hS,radar:tp,ok:Xb,alert:Wb,next:Gb,unlink:DS,spinner:Uw,bridge:ep,bulb:jf,list:Nw,trash:CS,fit:sS,redo:tS,map:kw,opening:rw,furniture:Eb,layers:Pw,stairs:$b,rotateCw:iS,zoomIn:VS,zoomOut:$S,split:_S,duplicate:sw,window:Sb,room:vS,switch:ES,outlet:Qf,ceilingFan:Uc,speaker:mS,soundbar:Rb,appliance:Nc,washer:sp,dryer:sp,fridge:Nc,maximize:Bw,minimize:Hw,lock:Ow,presence:tp,bike:Pb,floorFan:Uc,zap:GS,chart:Fb,pie:kb,arrowDown:Tb,arrowUp:Cb,router:ep,network:$w,wifi:kS,wifiOff:FS,cctv:Ob,hdd:yw,server:oS,leak:cw,gas:Zf,co2:Kf,valve:HS,siren:lS,warning:RS,volume:NS,muted:US,play:Zw,pause:Yw,skipBack:cS,skipFwd:dS,up:Vb};function St(n,t=18,e=1.8){const i=Mb(op[n]||op.sparkles);return i.setAttribute("width",t),i.setAttribute("height",t),i.setAttribute("stroke-width",e),i.classList.add("icon"),i}const Kd="house3d.theme",so={acs:{name:"ACS",swatch:["#F47B2A","#C52551","#FBB31A"],accent:"#F47B2A",accentRgb:"244, 123, 42",accentHi:"#FFA56B",accent2:"#C52551",accent3:"#FBB31A",bg:"#0e0b0a",panelRgb:"26, 19, 16",mood:"#2c1509",body:["#7a4a2c","#5c2234","#1b1513"],muted:"rgba(246, 236, 228, 0.6)",faint:"rgba(246, 236, 228, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},crimson:{name:"ACS Crimson",swatch:["#E0446E","#F47B2A","#2b0d17"],accent:"#D93A64",accentRgb:"217, 58, 100",accentHi:"#FF86A6",accent2:"#F47B2A",accent3:"#FBB31A",bg:"#0f090b",panelRgb:"28, 15, 20",mood:"#2e0c18",body:["#6e2a3c","#6a3a22","#1a1215"],muted:"rgba(246, 232, 236, 0.6)",faint:"rgba(246, 232, 236, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},midnight:{name:"Midnight",swatch:["#3d8bff","#17274f","#ffb46b"],accent:"#3d8bff",accentRgb:"61, 139, 255",accentHi:"#6fb0ff",accent2:"#2f7cf6",accent3:"#ffb46b",bg:"#0a0e1a",panelRgb:"14, 18, 30",mood:"#17274f",body:["#5b6f8f","#6e5a4a","#2b3140"],muted:"rgba(222, 230, 247, 0.58)",faint:"rgba(222, 230, 247, 0.34)",display:null},emerald:{name:"Emerald",swatch:["#22b573","#0d2a1d","#f3c969"],accent:"#1fa868",accentRgb:"31, 168, 104",accentHi:"#6fe3a8",accent2:"#0f7a4a",accent3:"#f3c969",bg:"#070f0c",panelRgb:"12, 22, 18",mood:"#0c2a1d",body:["#2f6a52","#5a5a34","#121a17"],muted:"rgba(226, 244, 236, 0.58)",faint:"rgba(226, 244, 236, 0.34)",display:null},royal:{name:"Royal",swatch:["#8b5cf6","#24164a","#f0abfc"],accent:"#7c4dff",accentRgb:"124, 77, 255",accentHi:"#b49bff",accent2:"#5b2fd6",accent3:"#f0abfc",bg:"#0b0915",panelRgb:"20, 15, 36",mood:"#23154a",body:["#4e3d8a","#6a3a5c","#16131f"],muted:"rgba(234, 228, 250, 0.58)",faint:"rgba(234, 228, 250, 0.34)",display:null}},$u="acs";let Zd=$u;const jd=new Set;function Jd(){try{return localStorage.getItem(Kd)}catch{return null}}function U0(){const n=Jd();return so[n]?n:so[Zd]?Zd:$u}function Qd(){return so[U0()]}function WS(n){return jd.add(n),()=>jd.delete(n)}let rp=!1;function XS(){if(rp)return;rp=!0;const n=document.createElement("link");n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&display=swap",document.head.appendChild(n)}function Wu(){const n=U0(),t=so[n],e=document.documentElement.style;document.documentElement.dataset.theme=n,e.setProperty("--accent",t.accent),e.setProperty("--accent-rgb",t.accentRgb),e.setProperty("--accent-hi",t.accentHi),e.setProperty("--accent-2",t.accent2),e.setProperty("--accent-3",t.accent3),e.setProperty("--bg",t.bg),e.setProperty("--panel-rgb",t.panelRgb),e.setProperty("--mood-idle",t.mood),e.setProperty("--muted",t.muted),e.setProperty("--faint",t.faint),e.setProperty("--body-a",t.body[0]),e.setProperty("--body-b",t.body[1]),e.setProperty("--body-c",t.body[2]),t.display?(XS(),e.setProperty("--f-display",t.display)):e.removeProperty("--f-display");for(const i of jd)i(t,n);return t}function qS(n){return Zd=so[n]?n:$u,Wu()}function ap(n){try{n&&so[n]?localStorage.setItem(Kd,n):localStorage.removeItem(Kd)}catch{}return Wu()}const Vs={isp:{name:"Provider router",icon:"router",hub:!0},router:{name:"Router",icon:"router",hub:!0},switch:{name:"Switch",icon:"network",hub:!0},ap:{name:"Access point",icon:"wifi",hub:!1},camera:{name:"Camera",icon:"cctv",hub:!1},nvr:{name:"Recorder (NVR)",icon:"hdd",hub:!1},server:{name:"Server",icon:"server",hub:!1},device:{name:"Device",icon:"laptop",hub:!1}},O0=new Set(["on","home","online","connected","true","up"]);function YS(n,t){if(!n.entity)return{status:t.has(n.id)?"off":"on",linked:!1};const e=Be()?.states?.[n.entity];return!e||e.state==="unavailable"||e.state==="unknown"?{status:"unknown",linked:!0}:{status:O0.has(String(e.state).toLowerCase())?"on":"off",linked:!0,since:e.last_changed}}function lp(n){if(!n)return"";const t=Math.round((Date.now()-new Date(n).getTime())/6e4);return t<1?"just now":t<60?`${t} min ago`:t<1440?`${Math.round(t/60)} h ago`:`${Math.round(t/1440)} d ago`}function KS(n,t){const e=t.network,i=new Set,s=v("div.netmap.hidden",{role:"dialog","aria-label":"Network"}),o=v("div.nm-scroll"),r=v("div.nm-stage"),l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.classList.add("nm-links"),r.append(l),o.append(r);const d=v("div.nm-title"),c=v("div.nm-sum"),h=v("div.nm-speed");s.append(v("div.nm-head",v("div",d,c),h,v("button.round.nm-close",{"aria-label":"Close the network map",onclick:()=>M()},St("close",18,2.2))),o),n.append(s);let u=0,f=!1;const g=()=>new Map(e.nodes.map(w=>[w.id,w])),_=w=>e.nodes.filter(L=>(L.parent||"internet")===w);function p(){const w=o.clientWidth||s.clientWidth||800,L=w<600,H=L?Math.max(118,Math.floor((w-24-116)/2)):230,T=L?50:52,x=L?58:64,S=L?54:132,B=w/2,F=[],V=C=>{for(const k of _(C))Vs[k.type]?.hub&&(F.push(k),V(k.id))};V("internet");const G=[];let U=120;const z=new Map([["internet",{x:L?36:B,y:46,r:26}]]);if(L){const y=w-78-12,D=56;U=108;for(const P of F){const Y=P.type==="isp"?22:26;z.set(P.id,{x:36,y:U+Y,r:Y,side:!0}),U+=Y*2+14;for(const tt of _(P.id).filter(lt=>!Vs[lt.type]?.hub))G.push({n:tt,x:78,y:U,w:y,h:48,side:1}),z.set(tt.id,{x:78,y:U+24,card:!0,bus:36}),U+=D;U+=18}return{W:w,H:U+20,cx:36,hubs:F,placed:G,pos:z,phone:L}}for(const C of F){const k=_(C.id).filter(Lt=>!Vs[Lt.type]?.hub),y=k.filter((Lt,X)=>X%2===0),D=k.filter((Lt,X)=>X%2===1),Y=Math.max(y.length,D.length,1)*x,tt=U+Math.max(Y/2,50),lt=C.type==="isp"?26:34;z.set(C.id,{x:B,y:tt,r:lt});const Mt=(Lt,X)=>Lt.forEach((Q,At)=>{const Wt=tt-(Lt.length-1)*x/2+At*x-T/2,dt=X<0?B-S-H:B+S;G.push({n:Q,x:dt,y:Wt,w:H,h:T,side:X}),z.set(Q.id,{x:X<0?dt+H:dt,y:Wt+T/2,card:!0})});Mt(y,-1),Mt(D,1),U=tt+Math.max(Y/2,50)+(L?70:74)}return{W:w,H:U+20,cx:B,hubs:F,placed:G,pos:z,phone:L}}function m(){if(!e)return;const w=p(),L=g(),H=new Map(e.nodes.map(y=>[y.id,YS(y,i)])),T=y=>{let D=L.get(y)?.parent;for(;D&&D!=="internet";){if(H.get(D)?.status==="off")return!1;D=L.get(D)?.parent}return!0},x=y=>{const D=H.get(y);return T(y)?D.status:"lost"},S=e.internet?(()=>{const y=Be()?.states?.[e.internet];return y?O0.has(String(y.state).toLowerCase())?"on":"off":"unknown"})():"on";r.style.height=`${w.H}px`,l.setAttribute("viewBox",`0 0 ${w.W} ${w.H}`),l.setAttribute("width",w.W),l.setAttribute("height",w.H);const B=[],F=(y,D,P,Y)=>{const tt=w.pos.get(y),lt=w.pos.get(D);if(!tt||!lt)return;let Mt;if(lt.card&&lt.bus!=null)Mt=`M${tt.x},${tt.y+(tt.r||0)} L${tt.x},${lt.y-12} Q${tt.x},${lt.y} ${tt.x+12},${lt.y} L${lt.x},${lt.y}`;else if(lt.card){const Lt=tt.x+Math.sign(lt.x-tt.x)*(tt.r||0),X=(Lt+lt.x)/2;Mt=`M${Lt},${tt.y} C${X},${tt.y} ${X},${lt.y} ${lt.x},${lt.y}`}else Mt=`M${tt.x},${tt.y+(tt.r||0)} L${lt.x},${lt.y-(lt.r||0)}`;B.push(`<path class="nm-wire ${P}" d="${Mt}"/><path class="nm-flow ${P}" d="${Mt}"/>`)};for(const y of e.nodes)F(y.parent||"internet",y.id,`${x(y.id)}${(y.parent||"internet")==="internet"&&S==="off"?" off":""}${Vs[y.type]?.hub?" trunk":""}`);l.innerHTML=B.join("");for(const y of r.querySelectorAll(".nm-node, .nm-card, .nm-globe"))y.remove();const V=w.pos.get("internet");r.append(v(`div.nm-globe.${S}`,{style:{left:`${V.x}px`,top:`${V.y}px`}},St("globe",24,2),v("span.nm-glabel",`Internet${e.provider?` · ${e.provider}`:""}`)));for(const y of w.hubs){const D=w.pos.get(y.id),P=H.get(y.id),Y=x(y.id);r.append(v(`div.nm-node.${Y}${y.type==="isp"?".isp":""}${D.side?".side":""}`,{style:{left:`${D.x}px`,top:`${D.y}px`,"--r":`${D.r}px`},onclick:()=>b(y)},v("span.nm-hub",St(Vs[y.type].icon,y.type==="isp"?20:26,2)),v("span.nm-hlabel",v("b",y.name),v("small",Y==="off"?`Down${P.since?` · ${lp(P.since)}`:""}`:Y==="lost"?"Unreachable":y.model||Vs[y.type].name))))}for(const y of w.placed){const D=H.get(y.n.id),P=x(y.n.id),Y=P==="off"?`Not answering${D.since?` · ${lp(D.since)}`:""}`:P==="lost"?"Unreachable":P==="unknown"?"No data":[y.n.ip,D.linked?"online":"not monitored"].filter(Boolean).join(" · ");r.append(v(`div.nm-card.${P}${y.side<0?".left":".right"}`,{style:{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`},onclick:()=>b(y.n)},v("span.nm-ico",St(P==="off"&&y.n.type==="ap"?"wifiOff":Vs[y.n.type]?.icon||"laptop",17,2)),v("span.nm-txt",v("b",y.n.name),v("small",Y)),v("span.nm-dot")))}const G=e.nodes.filter(y=>x(y.id)==="off"),U=e.nodes.filter(y=>x(y.id)==="lost");d.textContent="Network",c.replaceChildren(S==="off"?v("span.bad","No internet"):G.length?v("span.bad",`${G.length} not working · ${G.map(y=>y.name).join(", ")}${U.length?` · ${U.length} unreachable`:""}`):v("span.ok",`All ${e.nodes.length} devices working`));const z=y=>{const D=y&&Be()?.states?.[y],P=Number(D?.state);return Number.isFinite(P)?Math.round(P):null},C=z(e.download),k=z(e.upload);h.replaceChildren(...C!=null||k!=null?[v("span",St("arrowDown",14,2.4),`${C??"–"}`),v("span",St("arrowUp",14,2.4),`${k??"–"}`),v("small","Mbit/s")]:[])}function b(w){w.entity||(i.has(w.id)?i.delete(w.id):i.add(w.id),m())}function A(){e&&(f=!0,s.classList.remove("hidden"),document.documentElement.classList.add("netmap-open"),m(),clearInterval(u),u=setInterval(m,3e3))}function M(){f=!1,s.classList.add("hidden"),document.documentElement.classList.remove("netmap-open"),clearInterval(u)}return window.addEventListener("resize",()=>{f&&m()}),window.addEventListener("keydown",w=>{f&&w.key==="Escape"&&M()}),{open:A,close:M,get isOpen(){return f},available:!!e?.nodes?.length}}const F0={t1:.68,t2:.87,t3:1.06,t4:1.74,t5:2.18,t6:2.35,t7:2.89,from:"August 2026"};function gr(n,t=F0){const e=Math.max(0,n);return e<=50?e*t.t1:e<=100?50*t.t1+(e-50)*t.t2:e<=650?Math.min(e,200)*t.t3+Math.max(0,Math.min(e,350)-200)*t.t4+Math.max(0,e-350)*t.t5:e<=1e3?e*t.t6:e*t.t7}const cp=[50,100,200,350,650,1e3],Rr={ceiling:18,pendant:12,spots:18,floor:10,table:7,strip:9,chandelier:40,sconce:6,track:24,linear:18,cove:9,mirror:12,garden:8,downlight:7,pictureLight:6,stepLight:2,uplight:8,lantern:8,cluster:20,ring:24,flood:30},ZS=new Set(["strip","cove","linear"]),jS={tv:90,soundbar:25,speaker:10,fan:45,floorFan:45,ceilingFan:55,washer:500,dryer:2e3,fridge:60,appliance:300,bike:250,evCharger:7e3},k0=1200;function Oc(n){return Number.isFinite(n.watts)&&n.watts>0?n.watts:n.kind==="ac"||n.ac?k0:Rr[n.type]!=null?ZS.has(n.type)?Rr[n.type]*(n.length||1):Rr[n.type]:jS[n.type]??0}const JS=(n,t)=>n==="climate"?t!=="off"&&t!=="unavailable"&&t!=="unknown":n==="media_player"?!["off","standby","unavailable","unknown"].includes(t):t==="on";function QS(n,t){const e=t.a||{};return n==="light"?Number.isFinite(e.brightness)?Math.max(.05,e.brightness/255):1:n==="climate"?e.hvac_action?["cooling","heating","drying"].includes(e.hvac_action)?1:e.hvac_action==="fan"?.08:.05:.65:1}const Ho=["Air conditioning","Lighting","Devices"];async function tE(n,t,e){const i=Math.ceil((e-t)/864e5)||1,s=Array.from({length:Math.max(i,new Date(t.getFullYear(),t.getMonth()+1,0).getDate())},()=>[0,0,0]),o=new Array(24).fill(0),r=(u,f,g,_)=>{const p=Ho.indexOf(_);for(let m=u;m<f;){const b=new Date(m),A=Math.min(f,new Date(b.getFullYear(),b.getMonth(),b.getDate(),b.getHours()+1).getTime()),M=(A-m)/36e5*g,w=Math.floor((new Date(b.getFullYear(),b.getMonth(),b.getDate())-t)/864e5);s[w]&&(s[w][p]+=M/1e3),o[b.getHours()]+=M/1e3,m=A}},a=Be(),l=[...new Set(n.map(u=>u.entity))],d=l.length?await a.callWS({type:"history/history_during_period",start_time:t.toISOString(),end_time:e.toISOString(),entity_ids:l,minimal_response:!1,no_attributes:!1,significant_changes_only:!1}):{};let c=e.getTime();const h=new Map;for(const u of n){const f=d[u.entity]||[],g=u.entity.split(".")[0];let _=0,p=0,m=null,b={};for(let A=0;A<f.length;A++){const M=f[A];M.a&&(b={...b,...M.a});const w=Math.max(t.getTime(),(M.lu??M.lc)*1e3),L=Math.min(e.getTime(),A+1<f.length?(f[A+1].lu??f[A+1].lc)*1e3:e.getTime());if(A===0&&(c=Math.min(c,w)),L<=w||!JS(g,M.s))continue;const H=(L-w)/36e5,T=u.watts*QS(g,{a:b});_+=H,p+=H*T,r(w,L,T,u.cat),m=L}h.set(u.id,{hours:_,kwh:p/1e3,lastOn:m})}return{usage:h,firstData:new Date(c),daily:s,hourly:o}}async function eE(n,t,e,i){const s=Be(),o=n.filter(h=>h.cat==="Lighting");if(!o.length)return{count:0,kwh:0,byAuto:new Map};let r=[];try{r=await s.callWS({type:"logbook/get_events",start_time:t.toISOString(),end_time:e.toISOString(),entity_ids:[...new Set(o.map(h=>h.entity))]})}catch{}const a=new Map;for(const h of r)a.has(h.entity_id)||a.set(h.entity_id,[]),a.get(h.entity_id).push(h);let l=0,d=0;const c=new Map;for(const h of o){const u=(a.get(h.entity)||[]).sort((f,g)=>f.when-g.when);u.forEach((f,g)=>{if(f.state!=="off"||!(f.context_domain==="automation"||f.context_event_type==="automation_triggered"))return;const _=u.slice(g+1).find(M=>M.state==="on"),p=_?_.when*1e3:e.getTime(),b=Math.min(i,Math.max(0,(p-f.when*1e3)/36e5))*h.watts/1e3;l++,d+=b;const A=f.context_name||"An automation";c.set(A,(c.get(A)||0)+b)})}return{count:l,kwh:d,byAuto:c}}const nE="http://www.w3.org/2000/svg",Ke=(n,t={},e=[])=>{const i=document.createElementNS(nE,n);for(const[s,o]of Object.entries(t))i.setAttribute(s,o);for(const s of e)i.append(s);return i},Js=["ac","light","dev"],B0=n=>{if(!(n>0))return 1;const t=n/4,e=10**Math.floor(Math.log10(t));return[1,2,2.5,5,10].map(s=>s*e).find(s=>s>=t)*4},dp=(n,t,e,i,s)=>(s=Math.min(s,e/2,i),`M${n},${t+i}V${t+s}Q${n},${t} ${n+s},${t}H${n+e-s}Q${n+e},${t} ${n+e},${t+s}V${t+i}Z`);function iE(n,{days:t,perDay:e,month:i,start:s,tip:o}){const u=n.slice(0,t.total).map(A=>A.reduce((M,w)=>M+w,0)),f=B0(Math.max(...u,i===0?e:0,.001)),g=t.total,_=676/g,p=Math.max(2,_*.22),m=A=>12+264*(1-A/f),b=Ke("svg",{viewBox:"0 0 720 300",class:"en-chart",role:"img","aria-label":"Energy each day"});for(let A=0;A<=4;A++){const M=f*A/4;b.append(Ke("line",{x1:36,x2:712,y1:m(M),y2:m(M),class:"en-grid"}));const w=f/4,L=w>=1?0:w>=.1?1:w>=.01?2:3;b.append(Ke("text",{x:30,y:m(M)+3,class:"en-axis","text-anchor":"end"},[document.createTextNode(M.toFixed(L))]))}for(let A=0;A<g;A++){const M=36+A*_+p/2,w=_-p,L=new Date(s.getFullYear(),s.getMonth(),A+1),H=i===0&&A>=t.done,T=Ke("g",{class:`en-bar${H?" future":""}`});if(H)T.append(Ke("path",{d:dp(M,m(e),w,m(0)-m(e),4),class:"en-proj"}));else{let S=0;const B=n[A].map((F,V)=>({v:F,ci:V})).filter(F=>F.v>0);B.forEach((F,V)=>{const G=m(S),U=m(S+F.v),z=V===B.length-1,C=Math.max(0,G-U-(V?2:0));T.append(z?Ke("path",{d:dp(M,U,w,C,4),class:`en-fill ${Js[F.ci]}`}):Ke("rect",{x:M,y:U,width:w,height:C,class:`en-fill ${Js[F.ci]}`})),S+=F.v})}const x=Ke("rect",{x:36+A*_,y:12,width:_,height:264,class:"en-hit"});x.addEventListener("pointerenter",S=>o.show(S,H?`<b>${L.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}</b><span>about ${ai(e)} (projected)</span>`:`<b>${L.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}</b>${Ho.map((B,F)=>n[A][F]>0?`<span><i class="${Js[F]}"></i>${B} ${ai(n[A][F])}</span>`:"").join("")}<span class="t">Total ${ai(u[A])}</span>`)),x.addEventListener("pointermove",S=>o.move(S)),x.addEventListener("pointerleave",()=>o.hide()),T.append(x),b.append(T),(A===0||(A+1)%5===0)&&b.append(Ke("text",{x:36+A*_+_/2,y:293,class:"en-axis","text-anchor":"middle"},[document.createTextNode(String(A+1))]))}return i===0&&t.done<g&&b.append(Ke("text",{x:712,y:m(e)-5,class:"en-axis en-projlabel","text-anchor":"end"},[document.createTextNode("projected")])),b}function sE(n,t){const r=2*Math.PI*62,a=Ke("svg",{viewBox:"0 0 160 160",class:"en-donut",role:"img","aria-label":"Share by kind"});a.append(Ke("circle",{cx:80,cy:80,r:62,class:"en-donut-track","stroke-width":20}));let l=0;for(const d of n){const c=d.kwh/(t||1)*r,h=n.length>1?Math.min(3,c/2):0;a.append(Ke("circle",{cx:80,cy:80,r:62,class:`en-donut-seg ${Js[Ho.indexOf(d.c)]}`,"stroke-width":20,"stroke-dasharray":`${Math.max(0,c-h)} ${r}`,"stroke-dashoffset":String(-l),transform:"rotate(-90 80 80)"})),l+=c}return a.append(Ke("text",{x:80,y:78,class:"en-donut-big","text-anchor":"middle"},[document.createTextNode(ai(t).replace(" kWh",""))])),a.append(Ke("text",{x:80,y:96,class:"en-axis","text-anchor":"middle"},[document.createTextNode("kWh")])),a}function oE(n,t,e){const d=n.map(A=>A/Math.max(1,t)),c=B0(Math.max(...d,.001)),h=A=>8+344*A/23,u=A=>14+114*(1-A/c),f=d.map((A,M)=>`${M?"L":"M"}${h(M).toFixed(1)},${u(A).toFixed(1)}`).join(""),g=Ke("svg",{viewBox:"0 0 360 150",class:"en-chart en-hours",role:"img","aria-label":"Average use by hour of the day"});g.append(Ke("line",{x1:8,x2:352,y1:u(0),y2:u(0),class:"en-grid"})),g.append(Ke("path",{d:`${f}L${h(23)},${u(0)}L${h(0)},${u(0)}Z`,class:"en-area"})),g.append(Ke("path",{d:f,class:"en-line"}));for(const A of[0,6,12,18,23])g.append(Ke("text",{x:h(A),y:144,class:"en-axis","text-anchor":A===0?"start":A===23?"end":"middle"},[document.createTextNode(A===23?"24":String(A).padStart(2,"0"))]));const _=d.indexOf(Math.max(...d));g.append(Ke("circle",{cx:h(_),cy:u(d[_]),r:4,class:"en-peak"})),g.append(Ke("text",{x:Math.min(350,Math.max(38,h(_))),y:u(d[_])-7,class:"en-axis en-peaklabel","text-anchor":"middle"},[document.createTextNode(`peak ${String(_).padStart(2,"0")}:00`)]));const p=Ke("line",{y1:14,y2:128,class:"en-cross",visibility:"hidden"}),m=Ke("circle",{r:4,class:"en-peak",visibility:"hidden"});g.append(p,m);const b=Ke("rect",{x:0,y:0,width:360,height:150,class:"en-hit"});return b.addEventListener("pointermove",A=>{const M=g.getBoundingClientRect(),w=Math.max(0,Math.min(23,Math.round(((A.clientX-M.left)/M.width*360-8)/(344/23))));p.setAttribute("x1",h(w)),p.setAttribute("x2",h(w)),p.setAttribute("visibility","visible"),m.setAttribute("cx",h(w)),m.setAttribute("cy",u(d[w])),m.setAttribute("visibility","visible"),e.show(A,`<b>${String(w).padStart(2,"0")}:00–${String((w+1)%24).padStart(2,"0")}:00</b><span>${ai(d[w])} on an average day</span>`)}),b.addEventListener("pointerleave",()=>{e.hide(),p.setAttribute("visibility","hidden"),m.setAttribute("visibility","hidden")}),g.append(b),g}function rE(n){const s=2*Math.PI*34;return Ke("svg",{viewBox:"0 0 84 84",class:"en-ring"},[Ke("circle",{cx:42,cy:42,r:34,class:"en-ring-track"}),Ke("circle",{cx:42,cy:42,r:34,class:"en-ring-fill","stroke-dasharray":`${Math.min(100,n)/100*s} ${s}`,transform:"rotate(-90 42 42)"}),Ke("text",{x:42,y:48,class:"en-ring-txt","text-anchor":"middle"},[document.createTextNode(`${Math.round(n)}%`)])])}const $s=n=>`${n>=100?Math.round(n).toLocaleString("en-US"):n.toFixed(n>=10?0:1)} EGP`,ai=n=>`${n>=100?Math.round(n):n.toFixed(n>=10?1:2)} kWh`,Fc=n=>n>=10?`${Math.round(n)} h`:n>=1?`${n.toFixed(1)} h`:`${Math.round(n*60)} min`;function aE(n,t){const e=v("div.netmap.energy.hidden",{role:"dialog","aria-label":"Energy"}),i=v("div.nm-scroll.en-body"),s=v("div.nm-sum"),o=v("div.en-tabs");e.append(v("div.nm-head",v("div",v("div.nm-title","Energy"),s),o,v("button.round.nm-close",{"aria-label":"Close energy",onclick:()=>f()},St("close",18,2.2))),i),n.append(e);const r=v("div.en-tip",{hidden:!0});e.append(r);const a={show(g,_){r.innerHTML=_,r.hidden=!1,this.move(g)},move(g){const _=e.getBoundingClientRect(),p=g.clientX-_.left,m=g.clientY-_.top,b=r.offsetWidth;r.style.left=`${Math.min(_.width-b-8,Math.max(8,p+14))}px`,r.style.top=`${Math.max(8,m-r.offsetHeight-12)}px`},hide(){r.hidden=!0}};let l=!1,d=0;function c(){const g=Be(),_=[],p=new Set;new Map(t.lights.map(m=>[m.id,m]));for(const m of t.lights){const b=m.link?.service==="homeassistant"&&m.link.id;if(!b||!g?.states?.[b])continue;let A=Oc(m);if(m.plate&&(A=t.lights.filter(w=>w.poweredBy===m.id).reduce((w,L)=>w+Oc(L),0)||(Number.isFinite(m.watts)?m.watts:0)),!A||["leak","gas","co2","valve","siren","presence","curtain","shutter"].includes(m.type))continue;p.add(b);const M=Rr[m.type]!=null||m.plate&&t.lights.some(w=>w.poweredBy===m.id&&Rr[w.type]!=null);_.push({id:m.id,name:m.name,room:m.room,entity:b,watts:A,cat:M?"Lighting":"Devices",energy:m.energy||null,plan:!0})}for(const m of t.acs){const b=m.link?.id;!b||!g?.states?.[b]||p.has(b)||(p.add(b),_.push({id:m.id,name:m.name,room:m.room,entity:b,watts:Oc({...m,ac:!0}),cat:"Air conditioning",energy:m.energy||null,plan:!0}))}if(t.energyAll!==!1)for(const[m,b]of Object.entries(g?.states||{})){if(p.has(m))continue;const A=m.split(".")[0];A!=="light"&&A!=="climate"||Array.isArray(b.attributes?.entity_id)||_.push({id:m,name:b.attributes?.friendly_name||m,room:null,entity:m,watts:A==="climate"?k0:10,cat:A==="climate"?"Air conditioning":"Lighting",plan:!1})}return _}async function h(){const g=new Date,_=new Date(g.getFullYear(),g.getMonth()-d,1),p=d?new Date(g.getFullYear(),g.getMonth(),1):g,m=_.toLocaleString("en-US",{month:"long",year:"numeric"});o.replaceChildren(v(`button.pill${d===0?".on":""}`,{onclick:()=>{d=0,h()}},"This month"),v(`button.pill${d===1?".on":""}`,{onclick:()=>{d=1,h()}},"Last month")),s.textContent=`${m} · working it out…`,i.replaceChildren(v("div.en-loading","Reading Home Assistant’s history…"));const b=c();if(!b.length){s.textContent=m,i.replaceChildren(v("div.en-empty","No lamps or ACs linked to Home Assistant yet."));return}let A,M,w,L,H;try{({usage:A,firstData:M,daily:L,hourly:H}=await tE(b,_,p)),w=await eE(b,_,p,t.energySaveCap||2)}catch(dt){i.replaceChildren(v("div.en-empty",`Could not read the history: ${dt.message||dt}`));return}if(!l)return;const T=b.map(dt=>({...dt,...A.get(dt.id)})).filter(dt=>dt.hours>.01).sort((dt,Zt)=>Zt.kwh-dt.kwh),x=T.reduce((dt,Zt)=>dt+Zt.kwh,0),S=Math.max(1/24,(p-Math.max(_.getTime(),M.getTime()))/864e5),B=new Date(_.getFullYear(),_.getMonth()+1,0).getDate(),F=(p-_)/864e5,V=M.getTime()-_.getTime()>864e5,G=d===0?x/S*B:x,U=gr(G),z=["Air conditioning","Lighting","Devices"].map(dt=>({c:dt,kwh:T.filter(Zt=>Zt.cat===dt).reduce((Zt,ue)=>Zt+ue.kwh,0)})).filter(dt=>dt.kwh>0),C=z.find(dt=>dt.c==="Lighting")?.kwh||0;s.textContent=`${m}${V?` · history from ${M.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}`:""}`;const k=v("div.en-big",v("div.en-stat",v("small",d===0?"Used so far":"Used"),v("b",ai(x)),v("span",`${T.length} devices measured`)),d===0?v("div.en-stat",v("small","By the end of the month"),v("b",ai(G)),v("span",`at today’s pace · ${ai(x/S)} a day`)):null,v("div.en-stat.money",v("small",d===0?"Bill for this (estimate)":"Cost (estimate)"),v("b",$s(U)),v("span",`home tariff, ${F0.from}`))),y=d===0?Math.min(B,Math.floor((p-_)/864e5)+1):B,D=v("div.en-legend",...z.map(dt=>v("span",v(`i.${Js[Ho.indexOf(dt.c)]}`),v("b",dt.c),v("small",`${Math.round(dt.kwh/(x||1)*100)}% · ${ai(dt.kwh)}`)))),P=v("div.en-charts",v("div.en-card.en-daily",v("div.en-card-head",St("chart",18,2.2),v("b","Each day"),v("small","kWh")),v("div.en-legend.inline",...z.map(dt=>v("span",v(`i.${Js[Ho.indexOf(dt.c)]}`),dt.c))),iE(L,{days:{total:B,done:y-1},perDay:x/S,month:d,start:_,tip:a})),v("div.en-card.en-split",v("div.en-card-head",St("pie",18,2.2),v("b","Where it goes")),v("div.en-split-body",sE(z,x),D)),v("div.en-card.en-hourcard",v("div.en-card-head",St("clock",18,2.2),v("b","Through the day"),v("small","average day")),oE(H,S,a))),Y=v("div.en-card.en-save",v("div.en-card-head",St("leaf",18,2.2),v("b","Saved by automations")),w.count?[v("div.en-save-row",rE(w.kwh/(C+w.kwh||1)*100),v("div.en-save-big",v("b",ai(w.kwh)),v("span",`${$s(gr(G+w.kwh*(d===0?B/S:1))-U)} saved · ${Math.round(w.kwh/(C+w.kwh||1)*100)}% of the lighting`))),v("p",`Motion sensors and timers turned lamps off ${w.count} times. Counted as if each lamp would otherwise have stayed on until it was next used, at most ${t.energySaveCap||2} h.`),v("div.en-autos",...[...w.byAuto.entries()].sort((dt,Zt)=>Zt[1]-dt[1]).slice(0,4).map(([dt,Zt])=>v("div",v("span",dt),v("b",ai(Zt)))))]:v("p","No lamp was switched off by an automation in this period. Motion sensors in corridors, bathrooms and stairs, or an auto-off timer, are where lamps are most often left on.")),tt=[],lt=T[0];lt&&x>0&&tt.push(`${lt.name} used the most: ${Math.round(lt.kwh/x*100)}% (${ai(lt.kwh)}, ${Fc(lt.hours)}).`);const Mt=T.filter(dt=>dt.cat==="Air conditioning");Mt.length&&tt.push(`ACs are ${Math.round(Mt.reduce((dt,Zt)=>dt+Zt.kwh,0)/(x||1)*100)}% of the total. A degree warmer when cooling, and switching them off with the windows or when nobody is in, cut this the most.`);const Lt=T.filter(dt=>dt.cat==="Lighting"&&dt.hours/Math.max(1,S)>8).slice(0,3);Lt.length&&tt.push(`On more than 8 hours a day: ${Lt.map(dt=>`${dt.name} (${Fc(dt.hours/Math.max(1,S))}/day)`).join(", ")}. A motion sensor or an auto-off timer would catch these.`);const X=cp.find(dt=>G<dt&&G>dt*.85)??cp.find(dt=>G>dt&&G<dt*1.12);if(d===0&&X){const dt=Math.min(G,X-1);tt.push(G>X?`On course for ${Math.round(G)} kWh, just over the ${X} kWh line: ${Math.ceil(G-X+1)} kWh less this month would bring the bill to about ${$s(gr(X-1))} instead of ${$s(U)}.`:`On course for ${Math.round(G)} kWh, close to the ${X} kWh line: crossing it would raise the bill from about ${$s(gr(dt))} to ${$s(gr(X+1))}.`)}V&&tt.push(`Home Assistant keeps only ${Math.max(1,Math.round(F-(M-_)/864e5))} days of history here, so the month is worked out from them. Keeping 35 days (recorder → purge_keep_days) gives whole months.`);const Q=(dt,Zt,...ue)=>v("div.en-card",v("div.en-card-head",St(Zt,18,2.2),v("b",dt)),...ue),At=T[0]?.kwh||1,Wt=v("div.en-list",...T.slice(0,40).map(dt=>v(`div.en-row.${dt.cat.split(" ")[0].toLowerCase()}`,v("span.en-name",v("b",dt.name),v("small",`${dt.cat}${dt.plan?"":" · not on the plan"} · ${dt.watts} W`),v("span.en-meter",v(`i.${Js[Ho.indexOf(dt.cat)]}`,{style:{width:`${Math.max(1.5,dt.kwh/At*100)}%`}}))),v("span.en-h",Fc(dt.hours)),v("span.en-k",ai(dt.kwh)),v("span.en-c",$s(dt.kwh*(U/(G||1)))))));i.replaceChildren(v("div.en-wrap",k,P,v("div.en-grid",Y,Q("What would help","sparkles",v("ul.en-tips",...tt.map(dt=>v("li",dt))))),Q("Each device","list",v("div.en-row.en-headrow",v("span.en-name","Device"),v("span.en-h","On"),v("span.en-k","Energy"),v("span.en-c","Cost")),Wt),v("p.en-note","Worked out from how long each device was on in Home Assistant and its power (set it per device in the editor; LED lamps and 1.5 HP ACs are assumed otherwise). The cost is the home tariff for this energy alone, not the whole meter.")))}function u(){l=!0,e.classList.remove("hidden"),document.documentElement.classList.add("netmap-open"),h()}function f(){l=!1,e.classList.add("hidden"),document.documentElement.classList.remove("netmap-open")}return window.addEventListener("keydown",g=>{l&&g.key==="Escape"&&f()}),{open:u,close:f}}const tu="house3d:kiosk",eu="house3d-kiosk",lE=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,cE=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function z0(){try{const t=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=t?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:t,root:i}}catch{return{}}}function up(n,t){if(!n||n.getElementById(eu))return!!n;const e=document.createElement("style");return e.id=eu,e.textContent=t,n.appendChild(e),!0}function hp(n){n?.getElementById(eu)?.remove()}const Xu=()=>{try{return localStorage.getItem(tu)==="1"}catch{return!1}};function H0(){const{main:n,root:t}=z0(),e=up(n,lE),i=up(t,cE);return e&&i}function G0(){const{main:n,root:t}=z0();hp(n),hp(t)}function dE(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function uE(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function hE(){const n=!Xu();try{n?localStorage.setItem(tu,"1"):localStorage.removeItem(tu)}catch{}return n?(dE(),{on:n,ok:H0()}):(G0(),uE(),{on:n,ok:!0})}function fE(){if(Xu()){let n=0;const t=setInterval(()=>{(H0()||++n>20)&&clearInterval(t)},250)}window.addEventListener("pagehide",G0)}const on=(n,...t)=>n.replaceChildren(...t.flat(1/0).filter(e=>e!=null&&e!==!1)),kc="house3d_auto_",pE=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],Bc=n=>String(Math.abs(n)).padStart(2,"0"),$r=n=>JSON.parse(JSON.stringify(n??null)),je=n=>n==null?[]:Array.isArray(n)?n:[n],cs=n=>String(n||"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase());let Ai=null,Wa=null;function nu(){return Ai?Promise.resolve(Ai):Wa||(Wa=(async()=>{const n=Be(),t=_=>new Promise(p=>{let m=!1;n.connection.subscribeMessage(b=>{m||(m=!0,p(b))},{type:_}).then(b=>setTimeout(()=>b(),1e3)).catch(()=>p({})),setTimeout(()=>{m||(m=!0,p({}))},5e3)}),e=async _=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:_}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([t("trigger_platforms/subscribe"),t("condition_platforms/subscribe"),e("triggers"),e("conditions"),e("services"),e("title")]),d=_=>l[`component.${_}.title`]||cs(_),c={...o,...r,...a},h=(_,p,m)=>{const[b,A]=p.split(".");return c[`component.${b}.${_}.${A}.${m}`]},u=Object.entries(i).map(([_,p])=>({key:_,kind:"smart",group:d(_.split(".")[0]),name:h("triggers",_,"name")||cs(_.split(".")[1]),desc:h("triggers",_,"description")||"",def:p,field:m=>h("triggers",_,`fields.${m}.name`)||cs(m)})),f=Object.entries(s).map(([_,p])=>({key:_,kind:"smart",group:d(_.split(".")[0]),name:h("conditions",_,"name")||cs(_.split(".")[1]),desc:h("conditions",_,"description")||"",def:p,field:m=>h("conditions",_,`fields.${m}.name`)||cs(m)})),g=[];for(const[_,p]of Object.entries(n.services))for(const[m,b]of Object.entries(p)){const A=`${_}.${m}`;g.push({key:A,kind:"service",group:d(_),name:h("services",A,"name")||b.name||cs(m),desc:h("services",A,"description")||b.description||"",def:b,field:M=>h("services",A,`fields.${M}.name`)||b.fields?.[M]?.name||cs(M)})}return Ai={triggers:u,conditions:f,actions:g,domainName:d},Ai})(),Wa)}function qu(){const n=Be(),t=e=>{const i=n.entities?.[e],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(e=>({id:e.entity_id,domain:e.entity_id.split(".")[0],name:e.attributes.friendly_name||e.entity_id,area:t(e.entity_id),dc:e.attributes.device_class||"",unit:e.attributes.unit_of_measurement||""})).sort((e,i)=>(e.area+e.name).localeCompare(i.area+i.name))}const xl=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function V0(n){const t=je(n).filter(Boolean);return t.length?e=>t.some(i=>(!i.domain||je(i.domain).includes(e.domain))&&(!i.device_class||je(i.device_class).includes(e.dc))):()=>!0}function Xr(n,t,{multi:e=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=qu().filter(i);let r=e?je(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),d=v("div.au-chips"),c=()=>{on(d,...(e?r:r?[r]:[]).map(u=>v("span.au-chip",xl(o.find(f=>f.id===u))||u,v("button",{"aria-label":"Remove",onclick:()=>{r=e?r.filter(f=>f!==u):null,c(),t(r)}},"×")))),a.hidden=!e&&!!r},h=()=>{const u=a.value.trim().toLowerCase(),f=(u?o.filter(g=>`${g.area} ${g.name} ${g.id}`.toLowerCase().includes(u)):o).slice(0,u?10:6);on(l,...f.map(g=>v("button.au-opt",{onmousedown:_=>_.preventDefault(),onclick:()=>{r=e?[...new Set([...r,g.id])]:g.id,a.value="",on(l),c(),t(r)}},v("b",g.name),v("small",g.area||g.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>on(l),150)),c(),v("div.au-picker",d,a,l)}const Un=(n,t,e)=>{const i=v("div.disp-seg"),s=()=>on(i,...n.map(([o,r])=>v(`button.pill${t()===o?".on":""}`,{onclick:()=>{e(o),s()}},r)));return s(),i},ms=(n,t,{min:e,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:e,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>t(a.target.value===""?void 0:Number(a.target.value))}),Ys=(n,t,e="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:e,oninput:s=>t(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:e,oninput:s=>t(s.target.value)});function yl(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const t=String(n).trim().startsWith("-"),[e,i,s]=String(n).replace("-","").split(":").map(Number);return(t?-1:1)*((e||0)*3600+(i||0)*60+(s||0))}const mE=n=>`${n<0?"-":""}${Bc(Math.floor(Math.abs(n)/3600))}:${Bc(Math.floor(Math.abs(n)%3600/60))}:${Bc(Math.abs(n)%60)}`;function Lr(n,t,{signed:e=!1}={}){const i=yl(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>t(mE((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",e?Un([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,ms(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),ms(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),ms(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function Wr(n,t,e=3){const i=v("textarea.rt-input.au-text.au-json",{rows:e,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){t(void 0),i.classList.remove("bad");return}try{t(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function Ml(n,t,e){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",ms(t(),e,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return Un([[!0,"Yes"],[!1,"No"]],()=>!!t(),e);case"text":case"state":case"theme":case"conversation_agent":return Ys(t(),e,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(t()||"").slice(0,8),oninput:r=>e(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:t()||"",oninput:r=>e(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(t()||"").replace(" ","T").slice(0,16),oninput:r=>e(`${r.target.value.replace("T"," ")}:00`)});case"duration":return Lr(t(),e,{signed:o.mode==="offset"});case"select":{const r=je(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,cs(a)]);if(o.multiple){const a=()=>je(t()),l=v("div.disp-seg"),d=()=>on(l,...r.map(([c,h])=>v(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const u=a();e(u.includes(c)?u.filter(f=>f!==c):[...u,c]),d()}},h)));return d(),l}return r.length<=8?Un(r,t,e):v("select.rt-input",{onchange:a=>e(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:t()===a},l)))}case"automation_behavior":return o.mode==="condition"?Un([["any","Any one of them"],["all","All of them"]],()=>t()||"any",e):Un([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>t()||"each",e);case"entity":return Xr(t(),e,{multi:!!o.multiple,filter:V0(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=je(t()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const d=l.target.value;e([1,3,5].map(c=>parseInt(d.slice(c,c+2),16)))}})}case"color_temp":return v("div.au-line",ms(t(),e,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=je(o.unit_of_measurement),a=t()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return t()||e(a),v("div.au-line",Un([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,e({...a})}),ms(a.value?.number,l=>{a.value={...a.value,number:l},e({...a})},{width:90}),r.length>1?Un(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},e({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return Wr(t(),e)}}function gE(n,t,e){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",e(r),a.required?null:v("small"," optional")),Ml(a.selector,()=>t[r],l=>{l===void 0||l===""?delete t[r]:t[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,d]of Object.entries(a.fields))s.push([l,d]);continue}a.required||t[r]!==void 0?(t[r]===void 0&&a.default!==void 0&&(t[r]=$r(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>t[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},St("sliders",13),`More options (${s.length})`);for(const[l,d]of s)r.append(o(l,d));i.append(a,r)}return i}const $0=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],W0=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],X0=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],vE={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function _E(n,t){const e=n==="trigger"?Ai.triggers:n==="condition"?Ai.conditions:Ai.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?$0:n==="condition"?W0:X0).map(p=>({...p,group:i,kind:"classic"})),...e],r=vE[n].map(p=>o.find(m=>m.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,m)=>p===i?-1:m===i?1:p.localeCompare(m));let l=null;const d=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=v("div.au-groups"),h=v("div.au-cat");let u=null;const f=p=>{u.remove(),t(p)},g=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),_=()=>{const p=d.value.trim().toLowerCase();on(c,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,_()}},"Popular"),a.map(b=>v(`button.pill${l===b?".on":""}`,{onclick:()=>{l=b,d.value="",_()}},b)));const m=p?o.filter(b=>`${b.name} ${b.desc} ${b.group} ${b.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(b=>b.group===l):r;on(h,m.length?m.map(g):v("div.au-note","Nothing found"))};d.addEventListener("input",_),u=v("div.au-overlay",{onclick:p=>{p.target===u&&u.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>u.remove()},St("close",15))),d,c,h)),_(),document.body.append(u),d.focus()}function xE(n,t){if(t.kind==="classic")return t.make();const e={};for(const[s,o]of Object.entries(t.def.fields||{}))o.required&&o.default!==void 0&&(e[s]=$r(o.default));if(n==="action"){const s={action:t.key};return t.def.target&&(s.target={entity_id:[]}),Object.keys(e).length&&(s.data=e),s}const i={[n]:t.key};return t.def.target&&(i.target={entity_id:[]}),i.options=e,i}function yE(n,t){if(n==="action"){const o=t.action||t.service;if(o){const l=Ai.actions.find(d=>d.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in t)||(t.condition?"condition":"");return{title:X0.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const e=t[n]||t.platform,i=(n==="trigger"?Ai.triggers:Ai.conditions).find(o=>o.key===e);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&e==="state"&&je(t.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?$0:W0).find(o=>o.key===e)?.name||cs(e),sub:"Classic",classic:e}}const Xa=new WeakSet,ME=n=>{const t=je(n.target?.entity_id??n.entity_id);if(!t.length)return"";const e=Be()?.states||{},i=s=>e[s]?.attributes?.friendly_name||s;return t.length===1?i(t[0]):`${i(t[0])} +${t.length-1}`};function Si(n,t){const e=v("div.au-steps"),i=(o,r)=>{const a=yE(n,o),l=o.enabled===!1,d=Xa.has(o),c=ME(o),h=()=>{d?Xa.delete(o):Xa.add(o),s()};return v(`div.au-step${l?".off":""}${d?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:d?"Open":"Fold",onclick:h},St(d?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{t.splice(r-1,0,t.splice(r,1)[0]),s()}},St("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},St(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{t.splice(r+1,0,$r(o)),s()}},St("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{t.splice(r,1),s(),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},St("close",13)))),d?null:q0(n,o,a))};function s(){on(e,t.map(i),v("button.pill.au-add",{onclick:async()=>{await nu(),_E(n,o=>{t.forEach(a=>Xa.add(a));const r=xE(n,o);t.push(r),s(),requestAnimationFrame(()=>e.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},St("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),e}function bE(n,t){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),Xr(je(n.target.entity_id),e=>{n.target.entity_id=e},{multi:!0,filter:V0(t?.entity),placeholder:"Add devices… (search by room or name)"}))}const bl=(n,t)=>{if(t){for(const e of Object.keys(n))delete n[e];Object.assign(n,t)}};function q0(n,t,e){if(e.it){const i=n==="action"?t.data||={}:t.options||={};return v("div.au-fields",e.it.def.target?bE(t,e.it.def.target):null,gE(e.it.def.fields,i,e.it.field))}if(n==="trigger")switch(e.classic){case"time":return v("div.au-field",v("label","At"),Ml({time:{}},()=>t.at,i=>{t.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),Un([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>t.hours==="/1"?"hour":t.minutes,i=>{i==="hour"?(t.hours="/1",t.minutes=0):(delete t.hours,t.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),Xr(je(t.entity_id),i=>{t.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),Ys(t.from,i=>{i?t.from=i:delete t.from},"any"),v("span","To"),Ys(t.to,i=>{i?t.to=i:delete t.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),Lr(t.for,i=>{yl(i)?t.for=i:delete t.for})));case"numeric_state":return Y0(t);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),Ys(je(t.command).join(`
`),i=>{t.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return Un([["start","Starts"],["shutdown","Shuts down"]],()=>t.event,i=>{t.event=i});case"template":return v("div.au-field",v("label","Template"),Ys(t.value_template,i=>{t.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return Wr(t,i=>bl(t,i),4)}if(n==="condition"||e.block==="condition")return wE(t);switch(e.block){case"delay":return v("div.au-field",v("label","Wait for"),Lr(t.delay,i=>{t.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),Si("trigger",t.wait_for_trigger=je(t.wait_for_trigger)),v("div.au-field",v("label","Give up after"),Lr(t.timeout,i=>{yl(i)?t.timeout=i:delete t.timeout})),v("div.au-field",v("label","If it gives up"),Un([[!0,"Carry on"],[!1,"Stop"]],()=>t.continue_on_timeout!==!1,i=>{t.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),Si("condition",t.if=je(t.if)),v("div.au-sub","Then"),Si("action",t.then=je(t.then)),v("div.au-sub","Else (optional)"),Si("action",t.else=je(t.else)));case"repeat":{const i=t.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>on(o,s()==="count"?v("div.au-line",v("span","Times"),ms(i.count,a=>{i.count=a||1},{min:1,width:70})):Si("condition",i[s()]=je(i[s()])));return r(),v("div.au-fields",Un([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),Si("action",i.sequence=je(i.sequence)))}case"parallel":return Si("action",t.parallel=je(t.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),Ys(t.stop,i=>{t.stop=i}));default:return Wr(t,i=>bl(t,i),4)}}function Y0(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),Xr(je(n.entity_id),t=>{n.entity_id=t},{multi:!0,filter:t=>["sensor","number","input_number","climate"].includes(t.domain)})),v("div.au-line",v("span","Above"),ms(n.above,t=>{t===void 0?delete n.above:n.above=t}),v("span","Below"),ms(n.below,t=>{t===void 0?delete n.below:n.below=t})))}function wE(n){const t=n.condition;if(t==="state"&&je(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(t==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),Xr(je(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),Un([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),Lr(n.for,i=>{yl(i)?n.for=i:delete n.for})));if(t==="numeric_state")return Y0(n);if(t==="time"){const i=()=>je(n.weekday),s=v("div.disp-seg"),o=()=>on(s,...pE.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(d=>d!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),Ml({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),Ml({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(t==="and"||t==="or"||t==="not")return Si("condition",n.conditions=je(n.conditions));if(t==="template")return v("div.au-field",v("label","Template"),Ys(n.value_template,i=>{n.value_template=i},"",!0));if(t==="sun")return v("div.au-line",v("span","After"),Un([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),Un([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const e=Ai.conditions.find(i=>i.key===t);return e?q0("condition",n,{it:e}):Wr(n,i=>bl(n,i),4)}function SE(){const n=qu(),t=n.filter(l=>l.domain==="light"),e=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(Be()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=t.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=e&&(t.find(l=>l.area&&l.area===e.area)||t[0]);return[t[0]&&{title:`Tell me when ${xl(t[0])} turns on`,cfg:{alias:`${t[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[t[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${xl(t[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${e.area||e.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[e.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},t.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}}]}},t.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const K0=()=>Object.keys(Be()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function EE(n){const t=Be(),e=K0();if(!e)throw new Error("no-ai");const i=qu().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${xl(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(t.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await t.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:e},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function TE(n,t){const e=Be();if(!e?.callApi||!e.user?.is_admin){on(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}nu();function i(){on(t.headSlot);const o=Object.values(e.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(kc)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(kc)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),d=v("button.pill.primary",{onclick:()=>h()},St("sparkles",14),"Make it"),c=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){t.toast("Write your idea first");return}if(!K0()){on(c,St("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}d.disabled=!0,on(c,St("spinner",14),v("span","Thinking…"));try{const g=await EE(f);on(c),t.toast("Here is a draft: check it, then Save"),s(g,null)}catch(g){on(c,St("alert",14),v("span",`The AI could not make it: ${g?.message||g}. Try saying it differently, or build it below.`))}finally{d.disabled=!1}}const u=(f,g)=>{const _=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",St("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",_?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{e.callService("automation","trigger",{entity_id:f.entity_id}),t.toast("Running")}},St("play",15)),v(`button.round${_?".on":""}`,{title:_?"Turn off":"Turn on",onclick:async()=>{await e.callService("automation",_?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},St("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await e.callApi("GET",`config/automation/config/${p}`),p)}catch{t.toast("This one is in YAML: edit it in Home Assistant")}}},St("pencil",15)):null,g?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await e.callApi("DELETE",`config/automation/config/${p}`),t.toast("Deleted"),setTimeout(i,600))}},St("trash",15)):null)};on(n,v("div.au-ai",l,v("div.au-ai-row",d,v("button.pill",{onclick:()=>s(null,null)},St("plus",14),"Build step by step"))),c,v("div.field-label",v("span","Ideas")),v("div.au-ideas",SE().map(f=>v("button.au-idea-btn",{onclick:()=>s($r(f.cfg),null)},St("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>u(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>u(f,!1))):null)}async function s(o,r){on(n,v("div.au-note",St("spinner",14)," Loading Home Assistant’s triggers and actions…")),await nu();const a=o?$r(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=je(a.triggers??a.trigger),delete a.trigger,a.conditions=je(a.conditions??a.condition),delete a.condition,a.actions=je(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),d=v("div.au-editor");let c=!1;const h=()=>{if(c){on(d,Wr(a,A=>bl(a,A),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),g=v("div.field-label.au-sec",v("span","2 · And if (optional)")),_=v("div.field-label.au-sec",v("span","3 · Then do")),p=A=>A.scrollIntoView({block:"start",behavior:"smooth"}),m=v("div.au-jump"),b=()=>on(m,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(g)},"And if"),v("button.pill",{onclick:()=>p(_)},"Then do"));b(),d.addEventListener("au-changed",b),on(d,m,f,Si("trigger",a.triggers),g,Si("condition",a.conditions),_,Si("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),Un([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,A=>{a.mode=A}))};async function u(){if(!String(a.alias||"").trim()){t.toast("Give it a name"),l.focus();return}if(!a.triggers.length){t.toast("Add at least one trigger (When)");return}if(!a.actions.length){t.toast("Add at least one action (Then do)");return}const f=await e.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),g=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(g){t.toast(`Check “${g==="triggers"?"When":g==="conditions"?"And if":"Then do"}”: ${f[g].error}`);return}const _=r||`${kc}${Date.now().toString(36)}`;try{await e.callApi("POST",`config/automation/config/${_}`,{...a,id:_,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),t.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){t.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}on(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),Un([[!1,"Simple"],[!0,"JSON"]],()=>c,f=>{c=f,h()})),d,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:u},St("check",15),"Save"))),on(t.headSlot,v("button.pill.primary.rt-save-top",{onclick:u},St("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&d.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const zc=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),AE=["sun","moon","bed","sofa","film","utensils","door","sparkles"],iu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],CE=[-60,-30,-15,0,15,30,60],RE=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function Z0(n){if(!n||n.kind==="none")return"Button only";const t=!n.days||n.days.length===7?"every day":iu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${t}`;const e=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${e} · ${t}`}function LE(n,t){const e={};for(const[i,s]of Object.entries(n)){const o=t.lightCfg.get(i),r=o&&On(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?e[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?e[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:e[r]={state:s.on?"on":"off"}}return e}function PE(n){if(!n||n.kind==="none")return null;const t=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,e=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:t(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[e],conditions:i}}async function fp(n,t,{remove:e=!1}={}){const i=Be();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(e)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=LE(n.lights,t);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=PE(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${Z0(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function pp(){return structuredClone(await Lp()||await hu())}function DE(n,t,e,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=e.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const d=v("div.disp-seg.rt-tabs"),c=()=>d.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([A,M])=>v(`button.pill${l===A?".on":""}`,{onclick:()=>{l=A,c(),h()}},M))),h=()=>l==="autos"?TE(s,{toast:e.toast,headSlot:r}):p(),u=[a,d,s],f=n.lights.filter(A=>!A.dumb&&!(A.plate&&!On(A))),g=new Map(n.rooms.map(A=>[A.id,A.name])),_=new Map;for(const A of f)_.has(A.room)||_.set(A.room,[]),_.get(A.room).push(A);function p(){r.replaceChildren();const A=n.scenes;zc(s,v("button.pill.primary.rt-new",{onclick:()=>{m(null)}},St("plus",15),"New scene"),A.length?v("div.rt-list",A.map(M=>v("div.rt-row",v("span.rt-ic",St(M.icon,18)),v("div.rt-txt",v("b",M.name),v("small",M.routine?Z0(M.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{t.applyScene(M.id),e.toast(`${M.name} on`)}},St("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>m(M)},St("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>b(M)},St("trash",15))))):null,v("div.sheet-note",St("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function m(A){const M=A?structuredClone({...A,routine:A.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},w=M.routine.when;w.days||=iu.map(([k])=>k),w.at||="22:30",w.offset??=0;const L=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:k=>{M.name=k.target.value}}),H=v("div.disp-seg"),T=()=>H.replaceChildren(...AE.map(k=>v(`button.pill.rt-icon${M.icon===k?".on":""}`,{onclick:()=>{M.icon=k,T()}},St(k,16)))),x=v("div.rt-devices"),S=()=>x.replaceChildren(...[..._].map(([k,y])=>v("div.rt-room",v("div.rt-room-head",v("b",g.get(k)||k),v("button.pill",{onclick:()=>{for(const D of y)M.lights[D.id]={on:!0,...D.capabilities.includes("brightness")?{brightness:1}:{}};S()}},"All on"),v("button.pill",{onclick:()=>{for(const D of y)M.lights[D.id]={on:!1};S()}},"All off"),v("button.pill",{onclick:()=>{for(const D of y)delete M.lights[D.id];S()}},"Not in scene")),y.map(D=>{const P=M.lights[D.id],Y=P?P.on?"on":"off":"skip",tt=Mt=>{Mt==="skip"?delete M.lights[D.id]:Mt==="off"?M.lights[D.id]={on:!1}:M.lights[D.id]={on:!0,...D.capabilities.includes("brightness")?{brightness:P?.brightness??1}:{}},S()},lt=Y==="on"&&D.capabilities.includes("brightness")?wr({min:5,max:100,step:1,value:Math.round((P.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:Mt=>{M.lights[D.id].brightness=Mt/100}}).el:null;return v(`div.rt-dev${Y!=="skip"?".picked":""}`,{"data-id":D.id},v("div.rt-dev-top",v("span.rt-dev-ic",St(D.type,15)),v("span.rt-dev-name",D.name,On(D)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([Mt,Lt])=>v(`button.pill${Y===Mt?".on":""}`,{onclick:()=>tt(Mt)},Lt)))),lt)})))),B=v("div.disp-seg"),F=v("div.rt-when"),V=()=>{B.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([y,D])=>v(`button.pill${w.kind===y?".on":""}`,{onclick:()=>{w.kind=y,V()}},D)));const k=v("div.disp-seg",iu.map(([y,D])=>v(`button.pill${w.days.includes(y)?".on":""}`,{onclick:()=>{w.days=w.days.includes(y)?w.days.filter(P=>P!==y):[...w.days,y],w.days.length||(w.days=[y]),V()}},D)));zc(F,w.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:w.at,oninput:y=>{w.at=y.target.value||"22:30"}}):null,w.kind==="sunset"||w.kind==="sunrise"?v("div.disp-seg",CE.map(y=>v(`button.pill${w.offset===y?".on":""}`,{onclick:()=>{w.offset=y,V()}},y===0?"On time":`${y>0?"+":"−"}${Math.abs(y)} min`))):null,w.kind!=="none"?v("div.field-label",v("span","Days")):null,w.kind!=="none"?k:null)},G=new Set(f.map(k=>k.id)),U=t.on(k=>{if(!x.isConnected){U();return}if(k.type!=="light"||!G.has(k.id))return;const y=f.find(Y=>Y.id===k.id),D=t.state.lights[k.id];M.lights[k.id]=D.on?{on:!0,...y.capabilities.includes("brightness")&&D.brightness!=null?{brightness:D.brightness}:{}}:{on:!1},S();const P=x.querySelector(`[data-id="${CSS.escape(k.id)}"]`);P&&(P.scrollIntoView({block:"nearest",behavior:"smooth"}),P.classList.add("flash"),setTimeout(()=>P.classList.remove("flash"),900))}),z=v("button.pill.primary",{onclick:()=>C()},St("check",15),"Save");async function C(){if(!M.name.trim()){e.toast("Give the scene a name"),L.focus();return}if(!Object.keys(M.lights).length){e.toast("Pick at least one light (On or Off)");return}z.disabled=!0;try{const k=await pp();k.scenes||=[],M.name=M.name.trim(),M.id||=`${RE(M.name)}_${Math.random().toString(36).slice(2,6)}`;const y={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...w}}};w.kind==="none"&&(y.routine.when={kind:"none"});const D=k.scenes.findIndex(Y=>Y.id===M.id);D>=0?k.scenes[D]={...k.scenes[D],...y}:k.scenes.push(y);const P=await fp(y,t);await Zc(k),e.toast(P.skipped?"Saved in House 3D (Home Assistant automations need an admin)":P.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${P.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(k){z.disabled=!1,e.toast(`Could not save: ${k?.message||k}`)}}zc(s,v("div.field-label",v("span","Name")),L,v("div.field-label",v("span","Icon")),H,v("div.field-label",v("span","Lights")),v("div.rt-tip",St("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{M.lights={};for(const k of f){const y=t.state.lights[k.id];y?.on&&(M.lights[k.id]={on:!0,...k.capabilities.includes("brightness")&&y.brightness!=null?{brightness:y.brightness}:{}})}S(),e.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const k of f)M.lights[k.id]={on:!1};S()}},"Everything off"),v("button.pill",{onclick:()=>{M.lights={},S()}},"Clear")),x,v("div.field-label",v("span","When")),B,F,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),z)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>C()},St("check",15),"Save")),T(),S(),V(),L.focus()}async function b(A){if(confirm(`Delete “${A.name}”? Its Home Assistant scene and automation go too.`))try{const M=await pp();M.scenes=(M.scenes||[]).filter(w=>w.id!==A.id),await fp(A,t,{remove:!0}),await Zc(M),e.toast(`${A.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){e.toast(`Could not delete: ${M?.message||M}`)}}return c(),h(),{nodes:u,update(){}}}const su={none:"",good:"Good",fair:"Fair",poor:"Poor",bad:"Bad"},Xs=(n,t)=>Number.isFinite(t?.value)?t.value:n.link?.id?null:t?.on?1480:620,ou=n=>`${Math.round(n).toLocaleString("en-US")} ppm`,Hc={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},IE={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},NE={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},mp=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],UE="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",gp="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",OE="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",vr=new Xt("#17274f"),FE=["curtain","shutter","car","evCharger","bike"],kE=n=>!n.device&&!n.plate&&!FE.includes(n.type),qs=new Xt,Gc=n=>`#${n.getHexString()}`;function qa(n,t){if(n.type==="bike"||n.type==="car")return t.on?"Charging":"Not charging";if(n.type==="evCharger")return t.on?"Charging":"Idle";if(n.cover)return t.on?n.capabilities.includes("brightness")?`Open ${Math.round(t.brightness*100)}%`:"Open":"Closed";if(n.type==="leak")return t.on?"Water detected":"Dry";if(n.type==="gas")return t.on?"Gas detected":"Clear";if(n.type==="co2"){const e=Xs(n,t);return e!=null?`${ou(e)} · ${su[Vr(e)]} air`:"No reading"}if(n.type==="valve")return t.on?"Open":"Closed";if(n.type==="siren")return t.on?"Sounding":"Silent";if(!t.on)return"Off";if(n.type==="ceilingFan"){const e=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return e&&i?"On · light and fan":e?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(t.brightness*100)}%`:"On"}function BE(n,t){const e=Xn((n-t.min)/(t.max-t.min),0,1);return qs.set("#1c4fc0").lerp(new Xt("#8a3d12"),e).clone()}function zE(n,t,e,{onFocus:i,onMenu:s,onSunMode:o=null}){vr.set(Qd().mood);const{state:r}=e,a={room:"all",sheet:null,level:t.levels[0].id};let l=null;const d=new Map(t.rooms.map(E=>[E.id,E.name])),c=t.lights.filter(E=>!E.plate&&!E.dumb&&!E.device);let h=new Map,u=new Map;const f=[];function g(E,O){const j=E.members.filter(it=>e.lightCfg.get(it)?.critical);if(!j.length){m.toggle(E,O);return}for(const it of E.members)j.includes(it)||e.setLight(it,{on:O});le(`${E.name}: left ${j.map(it=>e.lightCfg.get(it).name).join(", ")} as it is (critical)`)}let _=0;const p=E=>(E?.link?.id||"").startsWith("media_player.");let m=null,b=new Map;const A=new Map(t.rooms.map(E=>[E.id,E.level])),M=t.levels.length>1,w=v("canvas",{tabindex:-1}),L=v("div.tooltip"),H=v("div.home-sub"),T=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:Ot},St("power",21,2.2)),x=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(x)},St("settings",17)),S=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(S,"scan")},St("camera",17)),B=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(B,"kiosk")},St(Xu()?"minimize":"maximize",17));let F=null,V=null;const G=v("button.round",{title:"Energy","aria-label":"Energy",onclick:()=>{V?.open()}},St("zap",17)),U=v("button.round",{title:"Network map","aria-label":"Network map",hidden:!t.network,onclick:()=>{F?.open()}},St("network",17)),z=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>bn({kind:"routines",tab:"autos"})},St("wand",17)),C={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},k=v("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function y(E){const[O,j]=C[E]||C.auto;k.title=j,k.dataset.mode=E,k.replaceChildren(St(O,17))}y("auto");const D=v("div.alarms",{hidden:!0,role:"alert"});let P="";const Y=E=>d.get(E.room)||"";function tt(E,O){const j=t.lights.filter(at=>at.type==="valve"&&at.medium==="gas"==(O==="gas")),it=j.filter(at=>at.room===E.room);return it.length?it:j}function lt(){const E=[];for(const it of t.lights){if(!it.safety||it.type==="valve")continue;const at=r.lights[it.id];at?.on&&(it.type==="co2"&&(Xs(it,at)??0)<M0||E.push(it))}const O=E.map(it=>it.id).join("|")+"#"+t.lights.filter(it=>it.type==="valve").map(it=>r.lights[it.id].on?1:0).join("")+"#"+E.map(it=>Math.round(Xs(it,r.lights[it.id])||0)).join(",");if(O===P)return;E.some(it=>!P.split("#")[0].split("|").includes(it.id)),P=O,D.hidden=!E.length,document.documentElement.classList.toggle("alarming",E.length>0);const j=(it,at)=>{const ct=tt(it,at);if(!ct.length)return v("span.al-note",`No ${at} valve on the plan`);const ut=ct.filter(xt=>r.lights[xt.id].on);return ut.length?v("button.al-act",{onclick:()=>{for(const xt of ut)e.setLight(xt.id,{on:!1}),l?.highlight(xt.id,4)}},St("valve",15,2.2),`Close ${at} valve`):v("span.al-done",St("ok",14,2.4),`${at==="gas"?"Gas":"Water"} valve closed`)};D.replaceChildren(...E.map(it=>{const at=r.lights[it.id],ct=On(it)?"":" (test)",[ut,xt,gt]=it.type==="leak"?["leak",`Water leak · ${Y(it)}${ct}`,j(it,"water")]:it.type==="gas"?["gas",`Gas leak · ${Y(it)}${ct}`,j(it,"gas")]:it.type==="co2"?["co2",`CO₂ ${ou(Xs(it,at))} · ${su[Vr(Xs(it,at))]} air · ${Y(it)}${ct}`,v("span.al-note","Open a window")]:["siren",`${it.name} sounding${ct}`,v("button.al-act",{onclick:()=>{e.setLight(it.id,{on:!1})}},"Stop")];return v(`div.al-item.al-${it.type}`,v("button.al-what",{onclick:()=>{Pt(it.room),l?.highlight(it.id,5)}},v("span.al-icon",St(ut,17,2.2)),v("b",xt)),gt)}))}const Mt=v("div.weather",{hidden:!0}),Lt={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},X={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},Q=["N","NE","E","SE","S","SW","W","NW"],At=(E,O=0)=>Number.isFinite(Number(E))?Number(E).toFixed(O):null;function Wt(E){if(!E||t.showWeather===!1){Mt.hidden=!0;return}Mt.hidden=!1;const O=At(E.temperature),j=At(E.windSpeed),it=Number.isFinite(Number(E.windBearing))?Q[Math.round(Number(E.windBearing)/45)%8]:"",at=St("wxArrow",12,2.2);it&&(at.style.transform=`rotate(${(Number(E.windBearing)+180)%360}deg)`);const ct=(t.city||E.city||"").trim(),ut=[ct?v("span.wx-city",{title:"City"},St("pin",13),ct):null,v("span.wx-now",St(Lt[E.condition]||"wxCloud",17),v("b",O!=null?`${O}°`:"–"),v("span.wx-cond",X[E.condition]||E.condition)),j!=null?v("span.wx-item",{title:"Wind"},St("wind",14),`${j} ${E.windUnit}`,it?v("span.wx-dir",at,it):null):null,At(E.humidity)!=null?v("span.wx-item",{title:"Humidity"},St("dry",14),`${At(E.humidity)}%`):null].filter(Boolean);Mt.replaceChildren(...ut),Mt.classList.toggle("stale",!!E.stale),Mt.title=E.stale?`Weather service not answering. Last reading ${new Date(E.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:E.name?`Weather: ${E.name}`:"Weather"}const dt=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(dt,"layout")},St("split",17)),Zt=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(Zt,"agent")},St("sparkles",13,2.2),v("span","AI")),ue=v("div.scenes"),ae=v("div.groups");ae.style.display="none";const _e=v("div.rooms"),Ie=v("span.title"),Se=v("div.grid"),Ne=v("section.panel",ue,ae,_e,v("div.list-head",Ie,v("button.pill",{onclick:()=>nt(!0)},"All on"),v("button.pill",{onclick:()=>nt(!1)},"All off")),v("div.devices",Se));t.hideRoomList&&Ne.classList.add("no-list");const Xe=v("section.sheet.hidden");Xe.inert=!0;const Qe=v("div.panel-toast");function le(E,O=null){Qe.replaceChildren(...O?[v("span.toast-ai",St("sparkles",13,2.2),O),v("span",E)]:[E]),Qe.classList.toggle("ai",!!O),Qe.classList.add("show"),clearTimeout(Qe.timer),Qe.timer=setTimeout(()=>Qe.classList.remove("show"),3200)}const Ve=v("div.confirm.hidden"),et=v("div.ring.hidden"),rn=new Map,Fe=v("div.floors",{role:"group","aria-label":"Floors",hidden:!M},t.levels.map(E=>{const O=v("span.count.zero","0"),j=v("button.floor",{"aria-label":E.name,onclick:()=>{ee(E.id)}},v("span",E.name),O);return rn.set(E.id,{b:j,count:O}),j})),W=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},St("fit",15,2)),R=v("div.card-clip",v("div.stage",w,Fe,W),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>Bt()},St("home",17)),v("div",v("div.home-name",t.name),H)),Zt,B,dt,S,k,G,U,z,x,T),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),Mt,D,L,Ne,Xe,Qe,Ve,et),ot=v("div.card.booting",v("div.notch"),R);n.replaceChildren(ot),F=t.network?KS(R,t):null,V=aE(R,t);const ft=new Map;for(const E of t.scenes){const O=v("button.scene",{onclick:()=>{e.applyScene(E.id)}},St(E.icon,19),E.name);ft.set(E.id,O),ue.append(O)}ue.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{bn({kind:"routines"})}},St("plus",19),"New"));const vt="house3d:room",Ct=120*1e3,Nt=()=>{try{return localStorage.getItem(vt)||null}catch{return null}},_t=E=>{try{E?localStorage.setItem(vt,E):localStorage.removeItem(vt)}catch{}};let yt=Date.now();for(const E of["pointerdown","keydown","wheel"])n.addEventListener(E,()=>{yt=Date.now()},{capture:!0,passive:!0});function Bt(){a.sheet&&Li(),a.room!=="all"&&Pt("all"),l?.resetView()}function jt(){const E=Nt();E&&Ut.has(E)&&a.room!==E&&Pt(E)}setInterval(()=>{!a.sheet&&Nt()&&Date.now()-yt>Ct&&jt()},15e3);const Ut=new Map;for(const E of[{id:"all",name:"All"},...t.rooms.filter(O=>!O.hidden&&O.active!==!1)]){const O=v("span.count.zero","0"),j=v("button.room",{onclick:()=>{Pt(E.id)}},E.name,O);Ut.set(E.id,{b:j,count:O}),_e.append(j)}function Pt(E){E!=="all"&&!Ut.has(E)||(a.room===E&&(E="all"),a.room=E,Qn(),ht(),Ut.get(E).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(E==="all"?null:{kind:"room",id:E}))}function ee(E){a.room!=="all"&&A.get(a.room)!==E&&(a.room="all",Qn()),l?.setLevel(E),oe(E)}function oe(E){a.level!==E&&(a.level=E,M&&a.room==="all"&&Qn(),ht())}function pe(E){return a.room==="all"||E.room===a.room}function nt(E){if(a.room==="all"){e.setAllLights(E);return}for(const O of c)O.room===a.room&&!O.critical&&e.setLight(O.id,{on:E})}function Ot(){if(c.some(O=>r.lights[O.id].on)||Object.values(r.acs).some(O=>O.on)){e.setAllLights(!1);for(const O of Object.keys(r.acs))e.acCfg.get(O).critical||e.setAC(O,{on:!1})}else e.setAllLights(!0)}const mt=new Map;function Ft(E){const O=E.capabilities.includes("brightness"),j=()=>E.capabilities.length>0||p(E)||h.has(E.id),it=v("div.tile-sub"),at=Kn?null:v("button.tile-more",{"aria-label":`${E.name} settings`,onclick:gt=>{gt.stopPropagation(),bn({kind:"light",id:E.id})}},St("sliders",15)),ct=v(`div.tile${O?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":E.name},v("div.bubble",St(E.plate||E.device||E.capabilities.length?E.type:"plug",19)),v("div.tile-text",v("div.tile-name",E.name),it),E.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},St("lock",14,2.2)):null,at,v("div.tile-level"));let ut=null;ct.addEventListener("pointerdown",gt=>{if(gt.target.closest(".tile-more")||gt.button!==0)return;ct.setPointerCapture(gt.pointerId);const wt=r.lights[E.id];ut={x:gt.clientX,y:gt.clientY,start:wt.on?wt.brightness:0,moved:!1,step:null},ct.classList.add("pressed"),Kn&&j()&&(ut.hold=setTimeout(()=>{!ut||ut.moved||(ut=null,ct.classList.remove("pressed"),bn({kind:"light",id:E.id}))},420))}),ct.addEventListener("pointermove",gt=>{if(!ut)return;const wt=gt.clientX-ut.x;if(Math.hypot(wt,gt.clientY-ut.y)>8&&clearTimeout(ut.hold),!ut.moved&&O&&Math.abs(wt)>6&&Math.abs(wt)>Math.abs(gt.clientY-ut.y)&&(ut.moved=!0,ct.classList.add("dragging")),ut.moved){const It=Xn(ut.start+wt/ct.clientWidth,0,1),Gt=Math.round(It*20);Gt!==ut.step&&(ut.step,ut.step=Gt),e.setLight(E.id,It<.04?{on:!1}:{on:!0,brightness:It})}});const xt=gt=>{if(!ut)return;const wt=!ut.moved&&gt.type==="pointerup";clearTimeout(ut.hold),ut=null,ct.classList.remove("pressed","dragging"),wt&&Pe(E.id)};return ct.addEventListener("pointerup",xt),ct.addEventListener("pointercancel",xt),ct.addEventListener("keydown",gt=>{(gt.key===" "||gt.key==="Enter")&&(gt.preventDefault(),Pe(E.id))}),{el:ct,cfg:E,kind:"light",update(){const gt=r.lights[E.id];ct.classList.toggle("on",gt.on),ct.style.setProperty("--c",Gc(sl(gt,qs))),ct.style.setProperty("--level",gt.on?String(gt.brightness):"0");const wt=u.get(E.id),It=wt?`${qa(E,gt)} · off in ${y0(wt.left)}`:qa(E,gt);it.textContent=a.room==="all"&&!Kn?`${It} · ${d.get(E.room)}`:It,ct.classList.toggle("timing",!!wt),at&&(at.hidden=!j())}}}function qt(E){const O=v("div.tile-sub"),j=v("div.value"),it=v("div.bubble"),at=xt=>gt=>{gt.stopPropagation();const wt=r.acs[E.id];e.setAC(E.id,{on:!0,target:wt.target+xt})},ct=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":E.name,onclick:()=>bn({kind:"ac",id:E.id})},it,v("div.tile-text",v("div.tile-name",E.name),O),E.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},St("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:at(-1)},St("minus",15,2.2)),j,v("button",{"aria-label":"Warmer",onclick:at(1)},St("plus",15,2.2))),v("button.mini-power",{"aria-label":`${E.name} power`,onclick:xt=>{xt.stopPropagation();const gt=!r.acs[E.id].on;ji(E,gt,()=>{e.setAC(E.id,{on:gt})})}},St("power",16,2.2)));ct.addEventListener("keydown",xt=>{xt.key==="Enter"&&bn({kind:"ac",id:E.id})});let ut=null;return{el:ct,cfg:E,kind:"ac",update(){const xt=r.acs[E.id];ct.classList.toggle("on",xt.on),ct.classList.toggle("idle",xt.on&&xt.idle),ct.style.setProperty("--c",Wn[xt.mode]),ut!==xt.mode&&(it.replaceChildren(St(E.type==="thermostat"?"thermo":xt.mode,19)),ut=xt.mode),j.textContent=`${xt.target}°`,O.textContent=`${xt.on?xt.idle?"Idle":Hc[xt.mode]:"Off"} · Room ${xt.roomTemp.toFixed(Kn?0:1)}°`}}}for(const E of t.acs)mt.set(E.id,qt(E));const bt=new Set(t.lights.filter(E=>On(E)).map(E=>E.id)),Qt=new Set(t.lights.filter(E=>E.plate).map(E=>E.id)),te=E=>E.plate?bt.has(E.id):E.dumb?bt.has(E.poweredBy)&&Qt.has(E.poweredBy):!0;for(const E of t.lights)te(E)&&mt.set(E.id,Ft(E));function $e(E){if(l?.highlight(E.id,3),On(E)){le(`${E.name}: ${qa(E,r.lights[E.id])}`);return}e.toggleLight(E.id);const O=r.lights[E.id];E.type==="co2"?le(`Test: CO₂ ${ou(Xs(E,O))} · ${su[Vr(Xs(E,O))]} air (not linked to a sensor yet)`):le(O.on?`Test: ${E.name} alarm (not linked to a sensor yet)`:`Test over: ${E.name}`)}function Pe(E){const O=e.lightCfg.get(E);if(Pp.includes(O.type)){$e(O);return}ji(O,!r.lights[E].on,()=>{l?.lights.get(E)?.bump(),e.toggleLight(E)})}const Bn=E=>["tv","soundbar"].includes(E?.type)||(E?.link?.id||"").startsWith("media_player."),xn=(E,O)=>E?.confirm===!0||Bn(E)&&E?.confirm!==!1||!O&&E?.confirmOff===!0||["valve","siren"].includes(E?.type);function ji(E,O,j){if(!xn(E,O)){j();return}const it=()=>{Ve.classList.add("hidden"),Ve.replaceChildren()},[at,ct]=E.type==="valve"?[`${O?"Open":"Close"} ${E.name}?`,O?"Open":"Close"]:E.type==="siren"?[O?`Sound ${E.name}?`:`Stop ${E.name}?`,O?"Sound siren":"Stop"]:[`Turn ${E.name} ${O?"on":"off"}?`,O?"Turn on":"Turn off"];Ve.replaceChildren(v("div.confirm-box",v("div.confirm-title",at),v("div.confirm-actions",v("button.pill",{onclick:it},"Cancel"),v(`button.pill.primary${E.type==="siren"&&O?".danger":""}`,{onclick:()=>{it(),j()}},ct)))),Ve.classList.remove("hidden"),Ve.onclick=ut=>{ut.target===Ve&&it()}}function Qn(){const E=[];let O=0;const j=at=>{at.el.style.setProperty("--i",O++),E.push(at.el)},it=[...t.levels].sort((at,ct)=>(ct.id===a.level)-(at.id===a.level));for(const at of it){const ct=E.length;for(const ut of t.rooms){if(ut.level!==at.id||a.room!=="all"&&ut.id!==a.room)continue;const xt=[...mt.values()].filter(gt=>gt.cfg.room===ut.id);xt.length&&(a.room==="all"&&E.push(v("div.group-label",ut.name)),xt.filter(gt=>gt.kind==="ac").forEach(j),xt.filter(gt=>gt.kind==="light").forEach(j))}M&&a.room==="all"&&E.length>ct&&E.splice(ct,0,v("div.level-label",at.name))}E.length?Kn&&t.lights.some(at=>at.capabilities.length&&pe(at))&&E.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):E.push(v("div.group-label","No devices in this room yet")),Se.replaceChildren(...E),Se.parentElement.scrollTop=0}let Yn=null;function bn(E){a.sheet=E,E.kind==="group"&&m?.show(b.get(E.id),!0),Yn=E.kind==="routines"?DE(t,e,{sheetHead:Pi,toast:le,close:Li},{tab:E.tab||"scenes"}):E.kind==="display"?Di():E.kind==="ac"?ti(E.id):E.kind==="group"?lo(E.id):p(e.lightCfg.get(E.id))?jo(E.id):wn(E.id),clearInterval(_),Yn.live&&(_=setInterval(()=>Yn?.update(),1e3)),Xe.replaceChildren(...Yn.nodes),Ne.classList.add("hidden"),Xe.classList.remove("hidden"),document.documentElement.classList.add("sheet-open"),Ne.inert=!0,Xe.inert=!1,ot.classList.add("detail"),Ni(),E.kind!=="display"&&E.kind!=="routines"&&i(E.kind==="ac"?E:{kind:"room",id:e.lightCfg.get(E.kind==="group"?b.get(E.id).members[0]:E.id).room}),ht()}function Li(){return a.sheet?(clearInterval(_),a.sheet.kind==="group"&&m?.show(b.get(a.sheet.id),!1),a.sheet=null,Yn=null,Xe.classList.add("hidden"),document.documentElement.classList.remove("sheet-open"),Ne.classList.remove("hidden"),Ne.inert=!1,Xe.inert=!0,ot.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),ht(),!0):!1}function Pi(E,O,j){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:Li},St("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",E),O),j)}function zn(E){const O=v("span.num"),j=v("div.big",O,v("small",E));let it=null;return{el:j,set(at,ct){j.classList.toggle("off",ct),at!==it&&(it!==null&&(O.classList.remove("tick-up","tick-down"),O.offsetWidth,O.classList.add(at>it?"tick-up":"tick-down")),O.textContent=at,it=at)}}}function ti(E){const O=e.acCfg.get(E),j=()=>r.acs[E],it=zt=>e.setAC(E,zt),at=e.acCfg.get(E),ct=v("div.sheet-sub"),ut=v("button.round.power",{"aria-label":"Power",onclick:()=>{const zt=!j().on;ji(at,zt,()=>{it({on:zt})})}},St("power",21,2.2)),xt=zn("°C"),gt=v("button.toggle-chip",{onclick:()=>{it({eco:!j().eco})}},St("leaf",17),"Eco Mode",v("span.switch")),wt=wr({min:O.min,max:O.max,value:j().target,gradient:UE,labels:[`${O.min}°`,`${O.max}°`],onInput:zt=>it({on:!0,target:zt})}),It=()=>e.acFeatures(E),Gt=(zt,xe,he,tn,Vt)=>{const fe=v("div.option-value");let ve=v("span");const Rt=v("button.option",{onclick:()=>{Rt.classList.add("open"),vb(R,Rt,tn().map(ce=>({label:he[ce],selected:j()[zt]===ce,icon:j()[zt]===ce?St("check",16,2.4):null,action:()=>{it(zt==="mode"?{on:!0,mode:ce}:{[zt]:ce})}})),{onClose:()=>Rt.classList.remove("open")})}},ve,v("span.corner",St("down",15,2.2)),v("div.option-label",xe),fe);let me=null;return{el:Rt,update(){fe.textContent=he[j()[zt]];const ce=Vt||j().mode;if(me!==ce){const Ee=St(ce,24,1.6);ve.replaceWith(Ee),ve=Ee,me=ce}}}},ne=Gt("mode","Mode",Hc,()=>It().modes,null),ie=Gt("fan",Kn?"Fan":"Fan speed",IE,()=>It().fans,"fan"),be=Gt("swing","Airflow",NE,()=>Gm,"wind"),Dt=v("div.option-value"),Ue=v("button.option",{onclick:()=>{it({sleep:!j().sleep})}},St("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),Dt),de=v("div.options",ne.el,ie.el,Ue,be.el);return{nodes:[Pi(O.name,ct,ut),v("div.readout",xt.el,gt),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{it({on:!0,target:j().target-1})}},St("minus",18,2.2)),wt.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{it({on:!0,target:j().target+1})}},St("plus",18,2.2))),de],update(){const zt=j(),xe=It(),he=[[ne.el,xe.modes.length>0],[ie.el,xe.fans.length>0],[Ue,xe.sleep],[be.el,xe.swing]];for(const[tn,Vt]of he)tn.hidden=!Vt;gt.hidden=!xe.eco,de.style.gridTemplateColumns=`repeat(${he.filter(([,tn])=>tn).length||1}, 1fr)`,ut.classList.toggle("on",zt.on),ct.replaceChildren(St("thermo",14),"Room ",v("b",`${zt.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:zt.on?Wn[zt.mode]:"rgba(255,255,255,.25)",boxShadow:zt.on&&!zt.idle?`0 0 8px ${Wn[zt.mode]}`:"none"}})),xt.set(zt.target,!zt.on),wt.set(zt.target),gt.classList.toggle("on",zt.eco),ne.update(),ie.update(),be.update(),Ue.classList.toggle("active",zt.sleep),Dt.textContent=zt.sleep?"On":"Off"}}}function Di(){const E=v("div.sheet-sub"),O=()=>l?l.graphics:ri();let j=null;const it=Rt=>{Yd(Rt),_l(),l?.setGraphics(Rt)&&le("This one takes effect after a refresh (button below)"),ve.update()},at=(Rt,me,ce)=>{const Ee=v("div.disp-seg");return{el:Ee,draw:()=>Ee.replaceChildren(...Rt.map(([De,Ge])=>v(`button.pill${me()===De?".on":""}`,{onclick:()=>{ce(De)}},Ge)))}},ct=(()=>{const Rt=v("button.disp-toggle",{onclick:()=>{it({maxFps:(O().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:Rt,draw:()=>Rt.classList.toggle("on",(O().maxFps||0)>0)}})(),ut=(Rt,me,ce)=>{const Ee=v("button.disp-toggle",{onclick:()=>{it({[Rt]:!O()[Rt]})}},v("span.disp-knob"),v("span",v("b",me),ce?v("small",ce):null));return{el:Ee,draw:()=>Ee.classList.toggle("on",!!O()[Rt])}},xt=(()=>{const Rt=v("div.theme-row");return{el:Rt,draw:()=>Rt.replaceChildren(v(`button.theme-pick.theme-home${Jd()?"":".on"}`,{onclick:()=>{ap(null),ve.update()}},v("span.theme-sw",v("i",{style:{background:"linear-gradient(135deg,#555,#222)"}})),v("span","Home default")),...Object.entries(so).map(([ce,Ee])=>v(`button.theme-pick${Jd()===ce?".on":""}`,{onclick:()=>{ap(ce),ve.update()}},v("span.theme-sw",...Ee.swatch.map(pn=>v("i",{style:{background:pn}}))),v("span",Ee.name))))}})(),gt=at([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],R0,Rt=>{ab(Rt),ve.update()}),wt=at([[null,"Whole home"],...[...Ut.keys()].filter(Rt=>Rt!=="all").map(Rt=>[Rt,d.get(Rt)])],Nt,Rt=>{_t(Rt),Rt&&jt(),ve.update()}),It=at([["low","Low power"],["full","Full"],["device","Device default"]],()=>D0()?Object.entries(qd).find(([,Rt])=>Object.entries(Rt).every(([me,ce])=>ri()[me]===ce))?.[0]||null:"device",Rt=>{const me=Rt==="device"?cb():Yd(qd[Rt]);_l(),l?.setGraphics({...me})&&le("This one takes effect after a refresh (button below)"),ve.update()}),Gt=at([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ri().pixelRatio,Rt=>it({pixelRatio:Rt})),ne=at([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ri().motionPixelRatio>0?ri().motionPixelRatio:null,Rt=>it({motionPixelRatio:Rt})),ie=at([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ri().sharpFade??0,Rt=>it({sharpFade:Rt})),be=at([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ri().sunDetail,Rt=>it({sunDetail:Rt})),Dt=at([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ri().lampShadowCap,Rt=>it({lampShadowCap:Rt})),Ue=at([[0,"Off"],[4,"4×"]],()=>ri().glowSamples,Rt=>it({glowSamples:Rt})),de=[ct,ut("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),ut("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),ut("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),ut("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),ut("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],zt=[ut("glow","Glow","bloom around lit lamps"),ut("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),ut("sunShadows","Sun shadows"),ut("windowLight","Window light","soft daylight beams"),ut("antialias","Smooth edges","MSAA; after a refresh"),ut("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],xe=v("span.disp-fps","—"),he=v("p.timer-note.disp-note.disp-fault"),tn=v("button.pill",{onclick:async()=>{l&&(tn.disabled=!0,xe.textContent="measuring for 4 s…",j=l.bench?await l.bench(4):{fps:await l.measure(3)},tn.disabled=!1,ve.update())}},St("activity",14),"Benchmark"),Vt=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},St("rotate",14),"Refresh dashboard (load updates)"),ve={nodes:[Pi("Display",E,null),v("div.field-label",v("span","Theme")),xt.el,v("div.field-label",v("span","Layout")),gt.el,v("div.field-label",v("span","Room on this device")),wt.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),It.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),Gt.el,v("div.field-label",v("span","Resolution while moving")),ne.el,v("div.field-label",v("span","Sharpen after moving")),ie.el,v("div.disp-toggles",zt.map(Rt=>Rt.el)),v("div.field-label",v("span","Sun shadow detail")),be.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",de.map(Rt=>Rt.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),Dt.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),Ue.el,v("div.disp-row",tn,xe),he,Vt,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const Rt=O();xt.draw(),gt.draw(),wt.draw(),It.draw(),Gt.draw(),ne.draw(),ie.draw(),be.draw(),Dt.draw(),Ue.draw();for(const Ee of[...zt,...de])Ee.draw();E.replaceChildren(`${ps.gpu||"GPU unknown"} · started ${ps.low?"low power":"full"} (${ps.source})`),he.hidden=!Rt.fault,he.textContent=Rt.fault?`Graphics fallback: ${Rt.fault}. Refresh to try again.`:"";const me=Rt.size?`${Rt.size[0]}×${Rt.size[1]}`:"",ce=j;xe.textContent=ce==null?`drawing ${me} at ${Rt.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${ce.fps} fps`,ce.frameP90!=null?`p90 ${ce.frameP90} ms`:null,ce.calls!=null?`${ce.calls} draws`:null,ce.cpuMed!=null?`CPU ${ce.cpuMed} ms`:null,ce.renderPixelRatio?`while moving at ${ce.renderPixelRatio}× (${me})`:`${me} at ${Rt.drawnPixelRatio}×`,ce.fastShaders?`fast shaders ${Object.values(ce.fastShaders).filter(Boolean).length}/${Object.keys(ce.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return ve}const Ii={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},_s=E=>E?.tvColour?{...E.tvColour}:{...Ii},di=E=>E?.tvColour?t.lights.find(O=>O.id===E.tvColour.light&&O.follow):t.lights.find(O=>O.follow),xs=()=>t.lights.filter(E=>(E.capabilities||[]).includes("color")&&E.link?.service==="homeassistant"&&String(E.link.id||"").startsWith("light.")),Ji=E=>!!sn(`script.lamp_step_${String(E).split(".")[1]}`)||/KAJPLATS/i.test(sh(E));function ao(E){let O=!1;for(const j of t.lights){if(j.type!=="tv")continue;const it=di(j),at=sn(_s(j).target)?.state;if(!(!it||!at)){if(at===E.link?.id)return it.follow;it.id===E.id&&(O=!0)}}return O?null:E.follow||null}function Is(E){const O=_s(E);if(!sn(O.interval)&&!sn(O.band))return null;const j=di(E),it=(Vt,fe)=>Ms("input_number","set_value",{value:fe},Vt).catch(ve=>le(ve.message||String(ve))),at=Vt=>t.lights.find(fe=>fe.link?.id===Vt)?.name||sn(Vt)?.attributes?.friendly_name||Vt,ct=()=>sn(O.target)?sn(O.target).state:null,ut=v("b"),xt=j?v("button.disp-toggle",{onclick:Vt=>{Vt.currentTarget.classList.toggle("on"),Ms("input_boolean","toggle",{},j.follow).catch(fe=>le(fe.message||String(fe)))}},v("span.disp-knob"),v("span",ut,v("small","takes the colour of the top of the screen"))):null,gt=async Vt=>{const fe=sn(O.target)?.attributes?.options||[];try{fe.includes(Vt)||await Ms("input_select","set_options",{options:[...fe,Vt]},O.target),await Ms("input_select","select_option",{option:Vt},O.target)}catch(ve){le(ve.message||String(ve))}},wt=v("div.field-label",v("span","Light that follows")),It=v("div.tv-target");let Gt=null;const ne=()=>{const Vt=ct();wt.style.display=It.style.display=Vt==null?"none":"";const fe=xs(),ve=JSON.stringify([Vt,fe.map(me=>[me.id,me.name])]);if(Vt==null||ve===Gt)return;Gt=ve;const Rt=fe.filter((me,ce)=>fe.findIndex(Ee=>Ee.link.id===me.link.id)===ce).map(me=>[me.link.id,me.name]);if(Rt.some(([me])=>me===Vt)||Rt.push([Vt,at(Vt)]),Rt.length<=4)It.replaceChildren(v("div.disp-seg",...Rt.map(([me,ce])=>v(`button.pill${me===Vt?".on":""}`,{onclick:()=>{gt(me)}},ce))));else{const me=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>gt(me.value)},...Rt.map(([ce,Ee])=>v("option",{value:ce},Ee)));me.value=Vt,It.replaceChildren(me)}},ie=(Vt,fe)=>{const ve=v("div.disp-seg");let Rt=null;return{row:ve,draw:()=>{const ce=Number(sn(Vt)?.state);ce!==Rt&&(Rt=ce,ve.replaceChildren(...fe.map(([Ee,pn])=>v(`button.pill${ce===Ee?".on":""}`,{onclick:()=>{it(Vt,Ee)}},pn))))}}},be=ie(O.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Dt=ie(O.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),Ue=ie(O.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),de=v("div.field-label",v("span","Fade")),zt=v("p.timer-note","This lamp can’t fade; steps only."),xe=v("span"),he=v("span");return{el:v("div.tv-colour",xt,wt,It,v("div.field-label",v("span","Colour sampled every"),xe),be.row,v("div.field-label",v("span","Top band of the picture"),he),Dt.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){xt?.classList.toggle("on",sn(j.follow)?.state==="on");const Vt=ct();xt&&(ut.textContent=`${Vt?at(Vt):j.name} follows the picture`),ne();const fe=!!(Vt&&sn(O.fade)),ve=fe&&!Ji(Vt);de.style.display=Ue.row.style.display=ve?"":"none",zt.style.display=fe&&!ve?"":"none",fe&&!ve&&(zt.textContent=/KAJPLATS/i.test(sh(Vt))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ve&&Ue.draw(),be.draw(),Dt.draw();const Rt=Number(sn(O.interval)?.state),me=Number(sn(O.band)?.state);xe.textContent=Number.isFinite(Rt)?Rt===0?"as fast as it can":`${Rt} s + sampling`:"—",he.textContent=Number.isFinite(me)?`top ${me} %`:"—"}}}function jo(E){const O=e.lightCfg.get(E),j=O.link.id,it=()=>sn(j),at=(De,Ge)=>Qr(j,De,Ge).catch(ln=>le(`${O.name}: ${ln.message||ln.code||ln}`)),ct=v("div.sheet-sub"),ut=v("button.round.power",{"aria-label":"Power",onclick:()=>Pe(E)},St("power",21,2.2)),xt=zn("%"),gt=[Pi(O.name,ct,ut),v("div.readout",xt.el)];let wt=0;const It=wr({min:0,max:100,value:Math.round((it()?.attributes?.volume_level??0)*100),gradient:gp,detent:5,onInput:De=>{wt=Date.now(),xt.set(De,!1),clearTimeout(It.t),It.t=setTimeout(()=>at("volume_set",{volume_level:De/100}),150)}}),Gt=v("button.round",{"aria-label":"Mute",onclick:()=>{at("volume_mute",{is_volume_muted:!it()?.attributes?.is_volume_muted})}},St("speaker",18)),ne=v("div.slider-row",Gt,It.el,v("button.round",{"aria-label":"Louder",onclick:()=>{at("volume_up")}},St("plus",18))),ie=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>at("media_previous_track")},St("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{at("media_play_pause")}},St("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>at("media_next_track")},St("skipFwd",18,2.2))),be=ie.children[1],Dt=v("select.media-select",{onchange:()=>at("select_source",{source:Dt.value})}),Ue=v("select.media-select",{onchange:()=>at("select_sound_mode",{sound_mode:Ue.value})}),de=v("label.media-field",v("span","Input"),Dt),zt=v("label.media-field",v("span","Sound mode"),Ue),xe=v("div.sheet-note");let he=null,tn=null,Vt=null,fe=null,ve=null,Rt=null;if(O.remote||O.volumeScript){const De=ze=>Ms("remote","send_command",{command:ze},O.remote).catch(mn=>le(`Remote: ${mn.message||mn.code||mn}`)),Ge=ze=>(O.volumeScript?Ms("script",O.volumeScript.replace(/^script\./,""),{steps:ze}):Qr(j,ze>0?"volume_up":"volume_down")).catch(mn=>le(`Volume: ${mn.message||mn.code||mn}`)),ln=(ze,mn,Qi,Hn="")=>{let Us=0;const xi=()=>{clearInterval(Us),Us=0};return v(`button.round${Hn}`,{"aria-label":ze,onpointerdown:ts=>{ts.preventDefault(),Qi(),xi(),Us=setInterval(Qi,260)},onpointerup:xi,onpointerleave:xi,onpointercancel:xi,oncontextmenu:ts=>ts.preventDefault()},mn)},ei=(ze,mn,Qi,Hn="")=>v(`button.round${Hn}`,{"aria-label":ze,onclick:()=>{Qi()}},mn);tn=O.volumeScript?t.lights.find(ze=>ze.type==="soundbar"&&ze.room===O.room&&ze.link?.service==="homeassistant"&&ze.link.id.startsWith("media_player."))?.link.id||null:j;const ni=tn;Vt=v("div.vol-track",v("i.vol-fill")),fe=v("span.vol-pct",""),ve=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{ni&&Qr(ni,"volume_mute",{is_volume_muted:!sn(ni)?.attributes?.is_volume_muted}).catch(ze=>le(`Mute: ${ze.message||ze.code||ze}`))}},St("volume",20,2));let ui=null;const Ui=ze=>{const mn=Vt.getBoundingClientRect();return Xn(1-(ze.clientY-mn.top)/mn.height,0,1)},ys=ze=>{wt=Date.now(),Vt.style.setProperty("--v",String(ze)),fe.textContent=`${Math.round(ze*100)}%`};Vt.addEventListener("pointerdown",ze=>{!ni||sn(ni)?.attributes?.volume_level==null||(ze.preventDefault(),Vt.setPointerCapture(ze.pointerId),ui=!0,ys(Ui(ze)))}),Vt.addEventListener("pointermove",ze=>{ui&&ys(Ui(ze))});const hi=ze=>{if(!ui)return;ui=null;const mn=Ui(ze);ys(mn),Qr(ni,"volume_set",{volume_level:Math.round(mn*100)/100}).catch(Qi=>le(`Volume: ${Qi.message||Qi.code||Qi}`))};Vt.addEventListener("pointerup",hi),Vt.addEventListener("pointercancel",()=>{ui=null});const Ns=O.remote?v("div.dpad-ring",ln("Up",St("up",26,2.4),()=>De("DPAD_UP"),".arrow.up"),ln("Left",St("back",26,2.4),()=>De("DPAD_LEFT"),".arrow.left"),ln("Right",St("next",26,2.4),()=>De("DPAD_RIGHT"),".arrow.right"),ln("Down",St("down",26,2.4),()=>De("DPAD_DOWN"),".arrow.down"),ei("OK",v("span","OK"),()=>De("DPAD_CENTER"),".ok")):null;Rt=O.remote?ei("Play or pause",St("play",20,2.2),()=>De("MEDIA_PLAY_PAUSE")):null;const Jo=O.remote?v("div.remote-keys",ei("Back",St("undo",20,2.2),()=>De("BACK")),ei("Home",St("home",20,2),()=>De("HOME")),Rt):null;he=v("div.remote-body",v("div.remote-main",Ns,Jo),v("div.vol-pill",ve,ln("Volume up",St("plus",20,2.4),()=>Ge(1),".vol-key"),Vt,ln("Volume down",St("minus",20,2.4),()=>Ge(-1),".vol-key"),fe))}const me=O.type==="tv"?Is(O):null,ce=v("div.field-label",v("span","Volume")),Ee=v("div.field-label",v("span","Playback"));gt.push(...he?[v("div.field-label",v("span","Remote")),he]:[],ce,ne,Ee,ie,...me?[v("div.field-label",v("span","Backlight from the picture")),me.el]:[],de,zt,xe);const pn=(De,Ge,ln)=>{const ei=JSON.stringify(Ge);De.dataset.key!==ei&&(De.dataset.key=ei,De.replaceChildren(...Ge.map(ni=>v("option",{value:ni},ni)))),ln!=null&&document.activeElement!==De&&(De.value=ln)};return{nodes:gt,live:!0,update(){const De=it(),Ge=De?.attributes||{},ln=r.lights[E].on;ut.classList.toggle("on",ln);const ei=[Ge.app_name,Ge.media_title].filter(Boolean).join(" · ");ct.replaceChildren(d.get(O.room)," · ",v("b",De?De.state==="unavailable"?"Offline":De.state[0].toUpperCase()+De.state.slice(1):"Not found"),ei?` · ${ei}`:"");const ui=Ge.volume_level!=null&&!O.volumeScript&&!he;ne.style.display=ce.style.display=ui?"":"none",ui&&Date.now()-wt>2500&&(It.set(Math.round(Ge.volume_level*100)),xt.set(Math.round(Ge.volume_level*100),!ln||Ge.is_volume_muted)),ui||xt.set(ln?100:0,!ln),gt[1].style.display=he?"none":"",Gt.classList.toggle("on",!!Ge.is_volume_muted);const Ui=De?.state==="playing";be.replaceChildren(St(Ui?"pause":"play",20,2.2)),Rt?.replaceChildren(St(Ui?"pause":"play",20,2.2));const ys=["playing","paused","buffering"].includes(De?.state)||!!Ge.media_title;if(Ee.style.display=ie.style.display=ys?"":"none",Vt){const hi=tn?sn(tn)?.attributes||{}:{},Ns=hi.volume_level!=null;Vt.classList.toggle("unknown",!Ns),Ns&&Date.now()-wt>2500&&(Vt.style.setProperty("--v",String(hi.volume_level)),fe.textContent=hi.is_volume_muted?"muted":`${Math.round(hi.volume_level*100)}%`),Ns||(fe.textContent=""),ve.replaceChildren(St(hi.is_volume_muted?"muted":"volume",20,2)),ve.classList.toggle("on",!!hi.is_volume_muted)}de.style.display=Array.isArray(Ge.source_list)&&Ge.source_list.length?"":"none",Array.isArray(Ge.source_list)&&pn(Dt,Ge.source_list,Ge.source),zt.style.display=Array.isArray(Ge.sound_mode_list)&&Ge.sound_mode_list.length?"":"none",Array.isArray(Ge.sound_mode_list)&&pn(Ue,Ge.sound_mode_list,Ge.sound_mode),xe.textContent=De?`${j}${Ge.source?` · input ${Ge.source}`:""}`:`${j} is not in Home Assistant right now`,me?.update()}}}function lo(E){const O=b.get(E),j=O.members.filter(ct=>r.lights[ct]),it=[...new Set(j.flatMap(ct=>e.lightCfg.get(ct).capabilities))],at=()=>r.lights[j.find(ct=>r.lights[ct].on)||j[0]];return wn(j[0],{name:O.name,caps:it,s:at,set:ct=>{for(const ut of j)e.setLight(ut,ct)},toggle:()=>{const ct=!j.some(ut=>r.lights[ut].on);g(O,ct)},sub:()=>{const ct=j.filter(ut=>r.lights[ut].on).length;return[`Group · ${j.length} lamps`," · ",v("b",ct?`${ct} on`:"Off")]}})}function Et(E){const O=h.get(E);if(!O)return null;const j=v("span.timer-text"),it=v("i"),at=(It,Gt,ne,ie)=>Ms(It,Gt,ne,ie).catch(be=>le(be.message||String(be))),ct=[v("div.timer-line",St("clock",15,2.2),j),v("div.timer-bar",it)];let ut=null,xt=null;const gt=O.tplink;if(gt?.enabled||gt?.minutes){const It=[];if(gt.enabled&&(ut=v("button.disp-toggle.timer-auto",{onclick:()=>{at("switch","toggle",{},gt.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),It.push(ut)),gt.minutes){xt=v("span.timer-mins");const Gt=ne=>()=>{const ie=sn(gt.minutes),be=ie?.attributes||{},Dt=Math.min(be.max??1440,Math.max(be.min??1,(Number(ie?.state)||0)+ne));at("number","set_value",{value:Dt},gt.minutes)};It.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:Gt(-15)},St("minus",16,2.4)),xt,v("button.round",{"aria-label":"15 minutes more",onclick:Gt(15)},St("plus",16,2.4))))}ct.push(...It)}if(O.countdown){const It=()=>sn(O.countdown),Gt=()=>({s:1,sec:1,min:60,h:3600})[It()?.attributes?.unit_of_measurement]||1,ne=ie=>()=>{at("number","set_value",{value:Math.round(ie/Gt())},O.countdown)};ct.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:ne(1800)},"30 min"),v("button.pill",{onclick:ne(3600)},"1 h"),v("button.pill",{onclick:ne(2*3600)},"2 h"),v("button.pill",{onclick:ne(0)},"Cancel")))}for(const It of O.autos)ct.push(v("p.timer-note",`“${It.name}” switches it off ${Ec(It.delay)} after it comes on.`));const wt=v("div.timer-box",...ct);return{el:wt,update(){const It=u.get(E);if(wt.classList.toggle("running",!!It),It)j.replaceChildren("Turns off in ",v("b",v2(It.left)),v("span.timer-how",` · ${It.how}`)),it.style.width=`${Math.max(0,Math.min(100,It.left/It.total*100))}%`;else{const Gt=gt?.enabled?sn(gt.enabled)?.state==="on":!!gt,ne=Number(sn(gt?.minutes)?.state);j.replaceChildren(gt&&Gt&&ne>0?`Auto-off ${Ec(ne*60)} after it comes on`:O.autos.length?"Switched off by an automation after a while":gt&&!Gt?"Auto-off is off":"No timer running"),it.style.width="0%"}if(ut?.classList.toggle("on",sn(gt.enabled)?.state==="on"),xt){const Gt=Number(sn(gt.minutes)?.state);xt.textContent=Number.isFinite(Gt)?`after ${Ec(Gt*60)}`:"—"}}}}function wn(E,O=null){const j=O?{...e.lightCfg.get(E),name:O.name,capabilities:O.caps}:e.lightCfg.get(E),it=O?O.s:()=>r.lights[E],at=O?O.set:zt=>e.setLight(E,zt),ct=j.capabilities,ut=v("div.sheet-sub"),xt=v("button.round.power",{"aria-label":"Power",onclick:()=>O?O.toggle():Pe(E)},St("power",21,2.2)),gt=zn("%"),wt=[Pi(j.name,ut,xt),v("div.readout",gt.el)],It={};ct.includes("brightness")&&(It.brightness=wr({min:5,max:100,value:Math.round(it().brightness*100),gradient:gp,detent:5,onInput:zt=>at({on:!0,brightness:zt/100})}),wt.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{at({on:!0,brightness:it().brightness-.1})}},St("dim",18)),It.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{at({on:!0,brightness:it().brightness+.1})}},St("bright",18)))));let Gt=null;ct.includes("temp")&&(Gt=v("span"),It.temp=wr({min:2200,max:6500,step:100,value:it().temp,gradient:OE,compact:!0,detent:500,onInput:zt=>at({on:!0,temp:zt})}),wt.push(v("div.field-label",v("span","Colour temperature"),Gt),v("div.slider-row",It.temp.el)));let ne=null;const ie=O?null:ao(j);ie&&(ne=v("button.disp-toggle.follow",{onclick:()=>{ne.classList.toggle("on"),Ms("input_boolean","toggle",{},ie).catch(zt=>le(zt.message||String(zt)))}},v("span.disp-knob"),v("span",v("b",j.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),wt.push(ne));const be=O?null:Et(E);be&&wt.push(be.el);let Dt=[],Ue=null,de=null;return ct.includes("color")?(de=v("span"),Ue=xb({value:it().color,onInput:zt=>at({on:!0,color:zt})}),Dt=mp.map(zt=>v("button.swatch",{"aria-label":`Colour ${zt}`,vars:{"--sw":zt},onclick:()=>{at({on:!0,color:zt})}})),wt.push(v("div.field-label",v("span","Colour"),de),Ue.el,v("div.swatches",Dt))):wt.push(v("div.sheet-note",St(j.type,20),`${d.get(j.room)} · drag across a light tile to dim it, or ${Kn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:wt,live:!!ne,update(){const zt=it();xt.classList.toggle("on",zt.on),ne&&ne.classList.toggle("on",sn(ie)?.state==="on"),be?.update(),O?ut.replaceChildren(...O.sub()):ut.replaceChildren(d.get(j.room)," · ",v("b",zt.on?"On":"Off")),gt.set(ct.includes("brightness")?Math.round(zt.brightness*100):zt.on?100:0,!zt.on),It.brightness?.set(Math.round(zt.brightness*100)),It.temp?.set(zt.temp),Gt&&(Gt.textContent=zt.color?"—":`${zt.temp} K`),Dt.forEach((xe,he)=>xe.classList.toggle("selected",zt.color?.toLowerCase()===mp[he])),Ue?.set(zt.color),de&&(de.textContent=zt.color?zt.color.toUpperCase():"White")}}}function Ni(){L.classList.remove("show")}function I(E){if(!E){Ni();return}let O,j,it,at;if(E.kind==="light"){const ct=e.lightCfg.get(E.id),ut=r.lights[E.id];O=ct.name,j=qa(ct,ut),it=ut.on,at=Gc(sl(ut,qs))}else if(E.kind==="group"){const ct=b.get(E.id);if(!ct){Ni();return}const ut=ct.members.filter(xt=>r.lights[xt]?.on).length;O=ct.name,j=`${ut}/${ct.members.length} on · hold for controls`,it=ut>0,at=ct.color||"#7fb0ff"}else{const ct=e.acCfg.get(E.id),ut=r.acs[E.id];O=ct.name,j=ut.on?`${ut.idle?"Idle":Hc[ut.mode]} ${ut.target}°`:"Off",it=ut.on&&!ut.idle,at=Wn[ut.mode]}L.replaceChildren(v("i.dot"),O,v("span",j)),L.classList.toggle("on",it),L.style.setProperty("--dot",at),L.style.left=`${Xn(E.x,70,ot.clientWidth-70)}px`,L.style.top=`${Math.max(64,E.y)}px`,L.classList.add("show")}function Z(){if(a.sheet?.kind==="ac"){const j=r.acs[a.sheet.id];return j.on?j.mode==="cool"||j.mode==="heat"||j.mode==="auto"?BE(j.target,e.acCfg.get(a.sheet.id)):new Xt(Wn[j.mode]).multiplyScalar(.38):vr.clone().multiplyScalar(.8)}const E=new Xt(0,0,0);let O=0;for(const j of t.lights){const it=r.lights[j.id];if(!it.on||!kE(j))continue;const at=j.capabilities.includes("brightness")?it.brightness:1;sl(it,qs),E.r+=qs.r*at,E.g+=qs.g*at,E.b+=qs.b*at,O+=at}return O?(E.multiplyScalar(.42/O),vr.clone().lerp(E,Xn(O/3.5,.25,.8))):vr.clone()}function ht(){lt();const E=c.map(xt=>r.lights[xt.id]),O=E.filter(xt=>xt.on).length,j=Object.values(r.acs).filter(xt=>xt.on),it=O>0||j.length>0;H.replaceChildren(v("span.hs-count",v("span.live",{style:it?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",O?`${O} of ${E.length}`:"No")),v("span.hs-label",`lights on${j.length?` · AC ${j[0].target}°`:""}`)),T.classList.toggle("on",it);for(const[xt,gt]of ft)gt.classList.toggle("active",e.sceneActive(xt));for(const[xt,{b:gt,count:wt}]of Ut){gt.classList.toggle("active",a.room===xt);const It=c.filter(Gt=>(xt==="all"||Gt.room===xt)&&r.lights[Gt.id].on).length;wt.textContent=It,wt.classList.toggle("zero",It===0||xt==="all")}for(const[xt,{b:gt,count:wt}]of rn){gt.classList.toggle("active",a.level===xt),gt.setAttribute("aria-pressed",String(a.level===xt));const It=c.filter(Gt=>Gt.level===xt&&r.lights[Gt.id].on).length;wt.textContent=It,wt.classList.toggle("zero",It===0)}const at=c.filter(pe),ct=at.filter(xt=>r.lights[xt.id].on).length;Ie.replaceChildren(v("b",a.room==="all"?"Whole home":d.get(a.room)),` · ${ct} of ${at.length} on`);for(const xt of mt.values())xt.update();for(const xt of f)xt();Yn?.update();const ut=Gc(Z());ot.style.setProperty("--mood",ut)}return e.on(()=>ht()),window.addEventListener("keydown",E=>{E.key==="Escape"&&!Li()&&s(null,"escape")}),Qn(),ht(),{canvas:w,card:ot,attach(E){l=E,ot.classList.remove("booting"),oe(E.level),jt()},setTimerSources(E){h=E;for(const O of E.keys())mt.get(O)?.update()},setTimers(E){const O=new Set([...u.keys(),...E.keys()]);u=E;for(const j of O)mt.get(j)?.update();a.sheet?.kind==="light"&&(O.has(a.sheet.id)||h.has(a.sheet.id))&&Yn?.update()},levelShown:oe,viewMoved(E){W.classList.toggle("show",E)},showTooltip:I,openSheet:bn,closeSheet:Li,selectRoom:Pt,toggleLight:Pe,get room(){return a.room},setNotch(E){ot.style.setProperty("--notch-x",`${E}px`)},setAgentLive(E){Zt.hidden=!E},relayout(){ot.classList.remove("relayout"),ot.offsetWidth,ot.classList.add("relayout"),clearTimeout(ot.relayoutTimer),ot.relayoutTimer=setTimeout(()=>ot.classList.remove("relayout"),600)},setGroups(E,O){f.length=0,m=O,b=new Map(E.map(j=>[j.id,j])),ae.replaceChildren(...E.map(j=>{const it=v("span.group-dot",{style:{background:j.color}}),at=v("span.group-n");let ct=0,ut=!1;const xt=v("button.group",{title:`${j.name}: ${j.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(ut){ut=!1;return}const gt=!j.members.some(wt=>r.lights[wt]?.on);g(j,gt),O.show(j,!0),setTimeout(()=>O.show(j,!1),1600)},onpointerdown:()=>{ut=!1,ct=setTimeout(()=>{ut=!0,bn({kind:"group",id:j.id})},450)},onpointerup:()=>clearTimeout(ct),onpointercancel:()=>clearTimeout(ct),onpointerenter:()=>O.show(j,!0),onpointerleave:()=>{clearTimeout(ct),a.sheet?.id!==j.id&&O.show(j,!1)},oncontextmenu:gt=>gt.preventDefault()},it,v("span.group-name",j.name),at);return f.push(()=>{const gt=j.members.filter(wt=>r.lights[wt]?.on).length;xt.classList.toggle("on",gt>0),at.textContent=`${gt}/${j.members.length}`}),xt})),ae.style.display=E.length?"":"none",ht()},confirmPower:ji,setKioskIcon(E){B.replaceChildren(St(E?"minimize":"maximize",17))},choose(E,O,j,{onHover:it=()=>{}}={}){const at=ot.getBoundingClientRect(),ct=O.x-at.left,ut=O.y-at.top,xt=E.length,gt=xt<=2?62:xt<=4?74:88,wt=()=>{et.classList.add("hidden"),et.replaceChildren(),it(null)},It=E.slice(0,8).map((Gt,ne)=>{const ie=Gt.kind==="ac"?e.acCfg.get(Gt.id):e.lightCfg.get(Gt.id),be=-Math.PI/2+ne*2*Math.PI/Math.min(xt,8),Dt=Gt.kind==="ac"?r.acs[Gt.id]?.on:r.lights[Gt.id]?.on,Ue=(ie?.name||Gt.id).length>16?`${(ie?.name||Gt.id).slice(0,15)}…`:ie?.name||Gt.id;return v(`button.ring-item${Dt?".on":""}`,{style:{left:`${ct+Math.cos(be)*gt}px`,top:`${ut+Math.sin(be)*gt}px`},onclick:de=>{de.stopPropagation(),wt(),j(Gt)},onpointerenter:()=>it(Gt),onpointerleave:()=>it(null)},v("span.ring-icon",St(Gt.kind==="ac"?ie?.type==="thermostat"?"thermo":"ac":ie?.type||"bulb",17)),v("span.ring-name",Ue))});et.replaceChildren(v("div.ring-dot",{style:{left:`${ct}px`,top:`${ut}px`}}),...It),et.classList.remove("hidden"),et.onpointerdown=Gt=>{Gt.target===et&&wt()}},toast:le,setSunMode:y,setWeather:Wt,safetyTap:$e,themeChanged(){vr.set(Qd().mood),ht()},anchorMenu:R}}const ru=["sun","sofa","film","moon","door","bed","tv","sparkles"],au=["north","south","east","west"],HE=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],vp=["id","name","room","type","pos","y","rot","length","capabilities","color"],_p=["id","name","room","wall","pos","y","min","max"];class j0 extends Error{}const ye=n=>{throw new j0(n)},ds=n=>typeof n=="number"&&Number.isFinite(n),wl=n=>Array.isArray(n)&&n.length===2&&n.every(ds),Hi=n=>Math.round(n*100)/100,Pr=(n,t)=>Object.fromEntries(Object.entries(n||{}).filter(([e])=>t.includes(e)));function GE(n){const t=structuredClone(n);for(const e of[t.lights||[],t.acs||[]])for(const i of e)if(Nr.some(s=>i[s])){for(const s of Nr)delete i[s];i.linked=!0}return t}function VE(n,t){for(const e of["lights","acs"]){const i=new Map((t[e]||[]).map(s=>[s.id,Pr(s,Nr)]));for(const s of n[e]||[]){delete s.linked;for(const o of Nr)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function ol(n,t){(!n||typeof n!="object")&&ye(`${t}: a furniture item must be an object`),gl.includes(n.type)||ye(`${t}: unknown furniture type "${n.type}". Use one of: ${gl.join(", ")}`),wl(n.pos)||ye(`${t}: "pos" must be [x, z] in metres (the centre of the piece)`);const e=Pr(n,HE);e.pos=e.pos.map(Hi),e.rot!=null&&(ds(e.rot)||ye(`${t}: "rot" must be a number of degrees`),e.rot=Math.round(e.rot));for(const i of["width","height","depth"])e[i]!=null&&!(ds(e[i])&&e[i]>.1&&e[i]<12)&&ye(`${t}: "${i}" must be metres between 0.1 and 12`);e.size!=null&&!(wl(e.size)&&e.size.every(i=>i>.1&&i<15))&&ye(`${t}: "size" must be [width, depth] in metres`),e.color!=null&&!/^#[0-9a-f]{6}$/i.test(e.color)&&ye(`${t}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])e[i]!=null&&!(Number.isInteger(e[i])&&e[i]>=0&&e[i]<=12)&&ye(`${t}: "${i}" must be a whole number 0–12`);return e.upper!=null&&(e.upper=!!e.upper),e.rot===0&&delete e.rot,e}function Dr(n,[t,e],i){const s=uu(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&t>=o.rect[0]-.01&&t<=o.rect[0]+o.rect[2]+.01&&e>=o.rect[1]-.01&&e<=o.rect[1]+o.rect[3]+.01)}const lu=(n,t)=>t?.level??uu(n)[0].id,Vc=(n,t,e)=>lu(n,t)===lu(n,e);function Ws(n,t,e){const i=n.findIndex(s=>s.id===t);return i<0&&ye(`There is no ${e} with id "${t}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function xp(n,t){return Array.isArray(n)&&n.length===4&&n.every(ds)&&n[2]>.3&&n[3]>.3||ye(`${t}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Hi)}function $E(n,t){(!Array.isArray(t)||!t.length)&&ye('"operations" must be a non-empty list');const e=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])e[c]=e[c]||[];const i=e.furniture.length,s=e.openings.length,o=new Set,r=new Set,a=[],l=[],d=(c,h)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&ye(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&ye(`${h}: furniture #${c.index} is already removed in this edit`),c.index);return t.forEach((c,h)=>{const u=`Operation ${h+1} (${c?.op})`;switch((!c||typeof c!="object")&&ye(`Operation ${h+1} must be an object`),c.op){case"set_home":{c.name!=null&&(e.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(ds(c.outdoorTemp)||ye(`${u}: outdoorTemp must be a number`),e.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(ds(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||ye(`${u}: wallHeight must be 1.8–6 m`),e.wallHeight=c.wallHeight),c.camera!=null&&(e.camera={...e.camera,...Pr(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&ye(`${u}: "id" must be a short word like "office"`),e.rooms.some(g=>g.id===c.id)&&ye(`${u}: a room "${c.id}" already exists`),c.floor!=null&&!yr.includes(c.floor)&&ye(`${u}: "floor" must be one of ${yr.join(", ")}`);const f={id:c.id,name:String(c.name||c.id),rect:xp(c.rect,u),floor:c.floor||"oak"};c.level!=null&&(f.level=String(c.level)),e.rooms.push(f),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const f=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&ye(`${u}: "id" must be a short word like "upstairs"`),!Array.isArray(e.levels)||!e.levels.length){e.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const p of e[_])p.level??="ground"}let g=e.levels.find(_=>_.id===c.id);f&&g&&ye(`${u}: a floor "${c.id}" already exists`),!f&&!g&&ye(`${u}: there is no floor "${c.id}". Floors: ${e.levels.map(_=>_.id).join(", ")}`),f&&(g={id:c.id,name:String(c.name||c.id)},c.below?e.levels.unshift(g):e.levels.push(g)),c.name!=null&&(g.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(ds(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||ye(`${u}: wallHeight must be 1.8–6 m`),g.wallHeight=c.wallHeight),l.push(`${f?"added":"changed"} floor ${g.name}`);break}case"update_room":{const f=e.rooms[Ws(e.rooms,c.id,"room")];if(c.name!=null&&(f.name=String(c.name)),c.rect!=null){const g=xp(c.rect,u),[_,p]=[g[0]-f.rect[0],g[1]-f.rect[1]];if(c.moveContents!==!1&&(_||p)){const m=b=>Dr({rooms:[f]},b);for(const b of e.furniture)Vc(e,b,f)&&m(b.pos)&&(b.pos=[Hi(b.pos[0]+_),Hi(b.pos[1]+p)]);for(const b of[...e.lights,...e.acs])b.room===f.id&&(b.pos=[Hi(b.pos[0]+_),Hi(b.pos[1]+p)])}f.rect=g}c.floor!=null&&(yr.includes(c.floor)||ye(`${u}: "floor" must be one of ${yr.join(", ")}`),f.floor=c.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=Ws(e.rooms,c.id,"room");[...e.lights,...e.acs].filter(p=>p.room===c.id).some(On)&&ye(`${u}: this room has devices linked to real hardware; unlink them in the editor first`);const _=e.rooms[f];e.furniture.forEach((p,m)=>{m<i&&Vc(e,p,_)&&Dr({rooms:[_]},p.pos)&&o.add(m)}),e.lights=e.lights.filter(p=>p.room!==c.id),e.acs=e.acs.filter(p=>p.room!==c.id),e.rooms.splice(f,1),l.push(`removed room ${_.name}`);break}case"furnish_room":{const f=e.rooms[Ws(e.rooms,c.room,"room")];Array.isArray(c.items)||ye(`${u}: "items" must be a list of furniture`),e.furniture.forEach((g,_)=>{_<i&&Array.isArray(g.pos)&&Vc(e,g,f)&&Dr({rooms:[f]},g.pos)?.id===f.id&&o.add(_)}),c.items.forEach((g,_)=>a.push(ol(f.level&&!g?.level?{...g,level:f.level}:g,`${u}, item ${_+1}`))),l.push(`refurnished ${f.name} (${c.items.length} pieces)`);break}case"add_furniture":{const f=c.items||[c.item];f.forEach((g,_)=>a.push(ol(g,`${u}, item ${_+1}`))),l.push(`added ${f.map(g=>g.type).join(", ")}`);break}case"update_furniture":{const f=d(c,u);e.furniture[f]=ol({...e.furniture[f],...c.set||{}},u),l.push(`changed ${e.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=d(c,u);o.add(f),l.push(`removed ${e.furniture[f].type} #${f}`);break}case"add_opening":{const f=c.type||"door";["door","window","open"].includes(f)||ye(`${u}: "type" must be door, window or open`),(!wl(c.from)||!wl(c.to))&&ye(`${u}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&ye(`${u}: an opening must be horizontal or vertical`);const g={type:f,from:c.from.map(Hi),to:c.to.map(Hi)};c.level!=null&&(g.level=String(c.level)),f==="window"&&(ds(c.sill)&&(g.sill=c.sill),ds(c.head)&&(g.head=c.head)),e.openings.push(g),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&ye(`${u}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${e.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const f=c.op==="add_light",g=f?e.lights:e.acs,_=Pr(c,f?vp:_p);(typeof _.id!="string"||!_.id)&&ye(`${u}: "id" is required, e.g. "living.reading"`),[...e.lights,...e.acs].some(p=>p.id===_.id)&&ye(`${u}: id "${_.id}" is taken`),f&&!Qc.includes(_.type)&&ye(`${u}: "type" must be one of ${Qc.join(", ")}`),!f&&!au.includes(_.wall)&&ye(`${u}: "wall" must be one of ${au.join(", ")}`),g.push(_),l.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=c.op==="update_light",g=f?e.lights:e.acs,_=Ws(g,c.id,f?"light":"AC"),p=Pr(c.set,(f?vp:_p).filter(m=>m!=="id"));(Nr.some(m=>c.set?.[m])||c.set?.linked!=null)&&ye(`${u}: links to real devices are made in the editor, not here`),Object.assign(g[_],p),l.push(`changed ${g[_].name||g[_].id}`);break}case"remove_light":case"remove_ac":{const f=c.op==="remove_light",g=f?e.lights:e.acs,_=Ws(g,c.id,f?"light":"AC");On(g[_])&&ye(`${u}: "${g[_].name}" is a real device; unlink it in the editor before removing it`);const[p]=g.splice(_,1);for(const m of e.scenes)delete m[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=c.op==="add_scene",g=f?c:{...e.scenes[Ws(e.scenes,c.id,"scene")],...c.set||{}};f&&e.scenes.some(p=>p.id===c.id)&&ye(`${u}: a scene "${c.id}" already exists`),(typeof g.id!="string"||!g.id)&&ye(`${u}: "id" is required`),g.icon!=null&&!ru.includes(g.icon)&&ye(`${u}: "icon" must be one of ${ru.join(", ")}`);const _={id:g.id,name:String(g.name||g.id),icon:g.icon||"sparkles",lights:g.lights||{},acs:g.acs||{}};for(const[p,m]of Object.entries(_.lights))p!=="*"&&!e.lights.some(b=>b.id===p)&&ye(`${u}: unknown light "${p}"`),m.brightness!=null&&!(m.brightness>0&&m.brightness<=1)&&ye(`${u}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(_.acs))p!=="*"&&!e.acs.some(m=>m.id===p)&&ye(`${u}: unknown AC "${p}"`);f?e.scenes.push(_):e.scenes[e.scenes.findIndex(p=>p.id===c.id)]=_,l.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=Ws(e.scenes,c.id,"scene");l.push(`removed scene ${e.scenes[f].name}`),e.scenes.splice(f,1);break}default:ye(`${u}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),e.furniture=e.furniture.filter((c,h)=>!o.has(h)).concat(a),e.openings=e.openings.filter((c,h)=>!r.has(h)),{plan:e,changes:l,warnings:J0(e)}}function J0(n){try{fu(structuredClone(n))}catch(e){ye(e.message)}const t=[];n.furniture.forEach((e,i)=>{gl.includes(e.type)||ye(`Furniture #${i} has unknown type "${e.type}"`),Dr(n,e.pos,lu(n,e))||t.push(`furniture #${i} (${e.type}) stands outside every room of its floor`)});for(const e of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===e.room);i&&Dr({rooms:[i]},e.pos)?.id!==i.id&&t.push(`${e.name||e.id} is outside its room "${i.name}"`)}return t}function WE(n,t){(!t||typeof t!="object"||!Array.isArray(t.rooms))&&ye('"plan" must be a floor plan object with a "rooms" list');const e=VE(structuredClone(t),n);e.furniture=(e.furniture||[]).map((s,o)=>ol(s,`Furniture #${o}`)),n.version!=null&&e.version==null&&(e.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>On(s)&&![...e.lights||[],...e.acs||[]].some(o=>o.id===s.id));return i.length&&ye(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:e,warnings:J0(e)}}const XE={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function $c(){return gl.map(n=>{const[t,e]=u2({type:n});return{type:n,footprint:[Hi(t),Hi(e)],about:XE[n]||n}})}const _r={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},xr={warm:2700,neutral:4e3,cool:6500},Ya=(n,t,e)=>Math.min(e,Math.max(t,n)),yp=n=>`${Math.round(n*100)}%`;class cu extends Error{}const Nn=n=>{throw new cu(n)};function qE({store:n,config:t,raw:e,render:i,onAction:s}){const{state:o}=n,r=new Map(t.rooms.map(C=>[C.id,C.name]));function a(C){const k=C.capabilities;return k.length?[k.includes("brightness")&&"dims",k.includes("temp")&&"white temperature",k.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(C,k=o.lights[C.id]){if(!k.on)return"off";const y=["on"];return C.capabilities.includes("brightness")&&y.push(yp(k.brightness)),k.color&&C.capabilities.includes("color")?y.push(`colour ${k.color}`):C.capabilities.includes("temp")&&y.push(`${k.temp} K`),y.join(", ")}function d(C,k=o.acs[C.id]){const y=`room ${k.roomTemp.toFixed(1)}°C`;return k.on?`on, ${k.mode}, target ${k.target}°C, fan ${k.fan} (${y})`:`off (${y})`}const c=C=>({id:C.id,name:C.name,room:C.room,type:C.type,abilities:C.capabilities,real:On(C),...o.lights[C.id],brightness:Math.round(o.lights[C.id].brightness*100)}),h=C=>({id:C.id,name:C.name,room:C.room,real:On(C),min:C.min,max:C.max,modes:n.acFeatures(C.id).modes,fans:n.acFeatures(C.id).fans,on:o.acs[C.id].on,target:o.acs[C.id].target,mode:o.acs[C.id].mode,fan:o.acs[C.id].fan,roomTemp:o.acs[C.id].roomTemp});function u(){const C=t.lights.filter(P=>o.lights[P.id].on).length,k=t.acs.filter(P=>o.acs[P.id].on).length,y=t.scenes.find(P=>P.id===o.scene),D=[`Home "${t.name}": ${t.rooms.length} rooms, ${t.lights.length} lights (${C} on), ${t.acs.length} air conditioners (${k} running).${y?` Active scene: ${y.name}.`:""}`];for(const P of t.rooms){const Y=t.lights.filter(lt=>lt.room===P.id),tt=t.acs.filter(lt=>lt.room===P.id);if(!Y.length&&!tt.length){D.push("",`${P.name} [${P.id}] — no devices`);continue}D.push("",`${P.name} [${P.id}]`);for(const lt of Y)D.push(`  • ${lt.name} [${lt.id}] — light (${lt.type}; ${a(lt)}): ${l(lt)}`);for(const lt of tt)D.push(`  • ${lt.name} [${lt.id}] — air conditioner (${lt.min}–${lt.max}°C): ${d(lt)}`)}return t.scenes.length&&D.push("",`Scenes: ${t.scenes.map(P=>`${P.name} [${P.id}]`).join(", ")}`),D.join(`
`)}function f(){return{home:t.name,scene:o.scene,rooms:t.rooms.map(C=>({id:C.id,name:C.name,lights:t.lights.filter(k=>k.room===C.id).map(c),acs:t.acs.filter(k=>k.room===C.id).map(h)})),scenes:t.scenes.map(C=>({id:C.id,name:C.name}))}}const g=C=>String(C).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(C,k,y){C==null&&Nn(`Say which ${y} to change: ids, room ids, names, or "all".`);const D=Array.isArray(C)?C:[C];D.length||Nn(`The list of ${y} is empty.`);const P=new Set;for(const Y of D){const tt=g(Y);if(tt==="all"||tt==="*"||tt==="everything"){for(const Q of k)P.add(Q);continue}const lt=k.find(Q=>Q.id===Y);if(lt){P.add(lt);continue}const Mt=t.rooms.find(Q=>Q.id===Y||g(Q.name)===tt);if(Mt){const Q=k.filter(At=>At.room===Mt.id);Q.length||Nn(`${Mt.name} has no ${y}.`);for(const At of Q)P.add(At);continue}const Lt=k.filter(Q=>g(Q.name)===tt||g(`${r.get(Q.room)} ${Q.name}`)===tt);if(Lt.length===1){P.add(Lt[0]);continue}const X=k.filter(Q=>g(`${r.get(Q.room)} ${Q.name} ${Q.id}`).includes(tt));if((Lt.length>1||X.length>1)&&Nn(`"${Y}" matches several ${y}: ${(Lt.length>1?Lt:X).map(Q=>`${Q.name} [${Q.id}]`).join(", ")}. Use an id.`),X.length===1){P.add(X[0]);continue}Nn(`No ${y.replace(/s$/,"")} matches "${Y}". Known: ${k.map(Q=>`${Q.name} [${Q.id}]`).join(", ")}.`)}return[...P]}function p(C){const k=g(C);if(_r[k])return _r[k];const y=String(C).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(y)?y.toLowerCase():(Nn(`Colour "${C}" is not understood. Use #rrggbb or one of ${Object.keys(_r).join(", ")}.`),null)}function m(C){const k=_(C.lights??C.targets??C.target,t.lights,"lights"),y=[],D=[];for(const P of k){const Y=P.capabilities,tt={};if(C.on!=null&&(tt.on=!!C.on),C.brightness!=null){const lt=Number(C.brightness);Number.isFinite(lt)||Nn('"brightness" is a percentage, 1–100.'),Y.includes("brightness")?(tt.brightness=Ya(lt>1||lt===0?lt/100:lt,.05,1),tt.on??=!0):y.push(`${P.name} cannot dim.`)}C.white!=null&&C.color_temperature==null&&(C.color_temperature=xr[g(C.white)]??Nn('"white" is warm, neutral or cool.')),C.color_temperature!=null&&(Y.includes("temp")?(tt.temp=Ya(Number(C.color_temperature),2200,6500),tt.color=null,tt.on??=!0):y.push(`${P.name} has no adjustable white.`)),C.color!=null&&(Y.includes("color")?(tt.color=p(C.color),tt.on??=!0):y.push(`${P.name} cannot change colour.`)),C.toggle&&(tt.on=!o.lights[P.id].on),Object.keys(tt).length&&(n.setLight(P.id,tt),D.push(P))}return!D.length&&!y.length&&Nn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:D,notes:y}}function b(C){const k=_(C.acs??C.targets??C.target,t.acs,"air conditioners"),y=[],D=[];for(const P of k){const Y=n.acFeatures(P.id),tt={};if(C.temperature!=null){const lt=Math.round(Number(C.temperature));Number.isFinite(lt)||Nn('"temperature" is in °C.'),(lt<P.min||lt>P.max)&&y.push(`${P.name} goes from ${P.min} to ${P.max}°C; set to ${Ya(lt,P.min,P.max)}.`),tt.target=Ya(lt,P.min,P.max)}C.mode!=null&&(Y.modes.includes(C.mode)||Nn(`${P.name} modes: ${Y.modes.join(", ")}.`),tt.mode=C.mode),C.fan!=null&&(Y.fans.includes(C.fan)||Nn(`${P.name} fan speeds: ${Y.fans.join(", ")}.`),tt.fan=C.fan),C.on!=null?tt.on=!!C.on:Object.keys(tt).length&&(tt.on=!0),Object.keys(tt).length&&(n.setAC(P.id,tt),D.push(P))}return D.length||Nn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:D,notes:y}}function A(C){const k=g(C.scene??""),y=t.scenes.find(D=>D.id===C.scene||g(D.name)===k);return y||Nn(`No scene "${C.scene}". Scenes: ${t.scenes.map(D=>`${D.name} [${D.id}]`).join(", ")||"none"}.`),n.applyScene(y.id),y}function M(C,k,y){return[...C.map(P=>y==="light"?`${r.get(P.room)} · ${P.name}: ${l(P)}`:`${r.get(P.room)} · ${P.name}: ${d(P)}`),...k].join(`
`)}function w(C,k){const y=C.map(Y=>Y.name),D=y.length>3?`${y.length} ${k==="light"?"lights":"ACs"}`:y.join(", ");if(k==="light"){const Y=C.filter(Lt=>o.lights[Lt.id].on).length,tt=Y===C.length?"On":Y===0?"Off":"Set",lt=o.lights[C[0].id],Mt=C.length===1&&lt.on&&C[0].capabilities.includes("brightness")?` · ${yp(lt.brightness)}`:"";return`${tt}: ${D}${Mt}`}const P=o.acs[C[0].id];return P.on?`${D} → ${P.target}° ${P.mode}`:`Off: ${D}`}const L={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},H={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:$c().map(C=>C.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},T=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:u(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:L,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(xr)},color:{type:"string",description:`#rrggbb or ${Object.keys(_r).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(C){const{changed:k,notes:y}=m(C);return{text:M(k,y,"light")||y.join(`
`),summary:k.length?w(k,"light"):y[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...L,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Ip},fan:{type:"string",enum:Np}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(C){const{changed:k,notes:y}=b(C);return{text:M(k,y,"ac"),summary:w(k,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(C){const k=A(C),y=t.lights.filter(D=>o.lights[D.id].on);return{text:`Scene "${k.name}" is on. Lights on now: ${y.map(D=>`${D.name} (${l(D)})`).join(", ")||"none"}.`,summary:`Scene · ${k.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const C=GE(e),k=(C.furniture||[]).map((y,D)=>({index:D,...y}));return{text:`${Mp}

Furniture catalogue (type — default [width, depth] in m — notes):
`+$c().map(y=>`  ${y.type} — [${y.footprint.join(", ")}] — ${y.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...C,furniture:k},null,1)}`,data:{plan:{...C,furniture:k},catalogue:$c()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:yr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:H},item:H,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Qc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:au},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:ru},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(C){const{plan:k,changes:y,warnings:D}=$E(e,C.operations);return{text:`Saved: ${y.join("; ")}. The 3D model on the user's screen is updating now.`+(D.length?`
Check: ${D.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:C.note||YE(y.join(", ")),savePlan:k}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(C){const k=typeof C.plan=="string"?JSON.parse(C.plan):C.plan;for(const P of k?.furniture||[])delete P.index;const{plan:y,warnings:D}=WE(e,k);return{text:"Saved. The 3D model on the user's screen is updating now."+(D.length?`
Check: ${D.join("; ")}.`:""),summary:C.note||"Replaced the floor plan",savePlan:y}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(C){C.room&&!t.rooms.some(P=>P.id===C.room)&&Nn(`No room "${C.room}".`);const k=await i?.(C.room||null);k||Nn("The 3D view cannot draw right now.");const[y,D]=k.split(",");return{image:{data:D,mimeType:y.slice(5).split(";")[0]},text:`The 3D model${C.room?` of ${r.get(C.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],x=(C,k)=>C.group==="read"||C.group==="control"&&k?.control!==!1||C.group==="edit"&&k?.edit!==!1;function S(C){return T.filter(k=>x(k,C)).map(({name:k,title:y,description:D,inputSchema:P,annotations:Y})=>({name:k,title:y,description:D,inputSchema:P,annotations:Y}))}async function B(C,k,y,D){const P=T.find(Y=>Y.name===C);if(!P)return F(`Unknown tool "${C}". Tools: ${S(y).map(Y=>Y.name).join(", ")}.`,`Unknown tool ${C}`);if(!x(P,y))return F(`The owner of this home has not allowed ${P.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${P.title}`);try{const Y=await P.run(k||{});P.group==="control"&&s?.({client:D,summary:Y.summary});const tt=[];Y.image&&tt.push({type:"image",...Y.image}),tt.push({type:"text",text:Y.text});const lt={content:tt,isError:!1,summary:Y.summary,quiet:Y.quiet||!1};return Y.data&&(lt.structuredContent=Y.data),Y.savePlan&&(lt.savePlan=Y.savePlan),Y.undo&&(lt.undo=!0),lt}catch(Y){return!(Y instanceof cu)&&!(Y instanceof j0)&&!(Y instanceof SyntaxError)&&console.error(Y),F(Y.message,`${P.title} failed: ${Y.message.length>80?`${Y.message.slice(0,78)}…`:Y.message}`)}}function F(C,k){return{content:[{type:"text",text:`Error: ${C}`}],isError:!0,summary:k}}function V(C,k,y,D){const[P,Y,tt,lt]=C,Mt=(X,Q)=>({text:`${X}

${G(k)}`,summary:Q,ok:!0}),Lt=(X,Q=400)=>({text:`Not done: ${X}

The guide with every link: ${k}`,status:Q,ok:!1,summary:`Link refused: ${X}`});try{if(P==="state"||!P)return{text:`${u()}

${G(k)}`,summary:"Looked at the home",ok:!0};if(y?.control===!1)return Lt("the owner has not allowed controlling devices through this link.",403);let X;if(P==="light"){const Q={lights:[Y]};if(tt==="on"||tt==="off")Q.on=tt==="on";else if(tt==="toggle")Q.toggle=!0;else if(tt==="brightness")Q.brightness=Number(lt);else if(xr[tt])Q.color_temperature=xr[tt];else if(tt==="kelvin")Q.color_temperature=Number(lt);else if(tt==="color")Q.color=lt;else return Lt(`unknown light action "${tt}".`);return X=m(Q),s?.({client:D,summary:w(X.changed,"light")}),Mt(`Done.
${M(X.changed,X.notes,"light")}`,w(X.changed,"light"))}if(P==="ac"){const Q={acs:[Y]};if(tt==="on"||tt==="off")Q.on=tt==="on";else if(tt==="temp")Q.temperature=Number(lt);else if(tt==="mode")Q.mode=lt;else if(tt==="fan")Q.fan=lt;else return Lt(`unknown AC action "${tt}".`);return X=b(Q),s?.({client:D,summary:w(X.changed,"ac")}),Mt(`Done.
${M(X.changed,X.notes,"ac")}`,w(X.changed,"ac"))}if(P==="scene"){const Q=A({scene:Y});return s?.({client:D,summary:`Scene · ${Q.name}`}),Mt(`Done. Scene "${Q.name}" is on.`,`Scene · ${Q.name}`)}if(P==="room"||P==="all"){const Q=P==="room"?Y:"all",[At,Wt]=P==="room"?[tt,lt]:[Y,tt];if(P==="all"&&At==="off"){n.setAllLights(!1);for(const dt of t.acs)n.setAC(dt.id,{on:!1});return s?.({client:D,summary:"Everything off"}),Mt("Done. Every light and air conditioner is off.","Everything off")}if(At==="lights"&&(Wt==="on"||Wt==="off")){X=m({lights:[Q],on:Wt==="on"});const dt=`${Wt==="on"?"On":"Off"}: ${Q==="all"?"all lights":`${r.get(Q)||Q} lights`}`;return s?.({client:D,summary:dt}),Mt(`Done.
${M(X.changed,X.notes,"light")}`,dt)}if(At==="acs"&&(Wt==="on"||Wt==="off")){X=b({acs:[Q],on:Wt==="on"});const dt=`${Wt==="on"?"On":"Off"}: ${Q==="all"?"all ACs":`${r.get(Q)||Q} ACs`}`;return s?.({client:D,summary:dt}),Mt(`Done.
${M(X.changed,X.notes,"ac")}`,dt)}}return Lt(`"${C.join("/")}" is not an action link.`,404)}catch(X){return X instanceof cu||console.error(X),Lt(X.message)}}const G=C=>`The home now:
${u()}

All actions: ${C}`;function U(C){const k=[C?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",C?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${k.length?` and ${k.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(C?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function z(C,k){const y=k?.control!==!1,D=k?.edit!==!1,P=[];if(P.push(`# House Control — ${t.name}`,""),P.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),P.push("## Rules",""),P.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),P.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),P.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),P.push("- Air conditioners may be infrared: the state below is what was last sent to them."),y||P.push("- The owner made this link read-only for devices: you can look, but not switch anything."),P.push(""),P.push("## How to act",""),P.push("Use the first of these that you can:",""),P.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${C}/mcp\` (Streamable HTTP, no sign-in). Tools: ${S(k).map(Y=>Y.name).join(", ")}.`),P.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${C}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${C}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${C}/api/tools\`; OpenAPI: \`${C}/openapi.json\`.`),P.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${C}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),P.push(""),P.push("## The home right now","","```",u(),"```",""),P.push(`Fresh state at any time: ${C}/do/state`,""),y){P.push("## Action links",""),P.push("### Everything"),P.push(`- All lights on: ${C}/do/all/lights/on`),P.push(`- All lights off: ${C}/do/all/lights/off`),t.acs.length&&P.push(`- Every air conditioner off: ${C}/do/all/acs/off`),P.push(`- Everything off (lights and air conditioners): ${C}/do/all/off`);for(const Y of t.scenes)P.push(`- Scene "${Y.name}": ${C}/do/scene/${encodeURIComponent(Y.id)}`);for(const Y of t.rooms){const tt=t.lights.filter(Mt=>Mt.room===Y.id),lt=t.acs.filter(Mt=>Mt.room===Y.id);if(!(!tt.length&&!lt.length)){P.push("",`### ${Y.name}`),tt.length>1&&P.push(`- All ${Y.name} lights: on ${C}/do/room/${Y.id}/lights/on · off ${C}/do/room/${Y.id}/lights/off`);for(const Mt of tt){const Lt=`${C}/do/light/${encodeURIComponent(Mt.id)}`,X=[`on ${Lt}/on`,`off ${Lt}/off`];if(Mt.capabilities.includes("brightness"))for(const Q of[10,30,50,75,100])X.push(`${Q}% ${Lt}/brightness/${Q}`);if(Mt.capabilities.includes("temp"))for(const Q of Object.keys(xr))X.push(`${Q} white ${Lt}/${Q}`);if(Mt.capabilities.includes("color"))for(const Q of Object.keys(_r))X.push(`${Q} ${Lt}/color/${Q}`);P.push(`- ${Mt.name} [${l(Mt)}]: ${X.join(" · ")}`)}for(const Mt of lt){const Lt=`${C}/do/ac/${encodeURIComponent(Mt.id)}`,X=n.acFeatures(Mt.id),Q=[];for(let At=Math.max(Mt.min,17);At<=Math.min(Mt.max,28);At++)Q.push(`${At}° ${Lt}/temp/${At}`);P.push(`- ${Mt.name} [${d(Mt)}]: on ${Lt}/on · off ${Lt}/off`),P.push(`  - temperature (switches it on): ${Q.join(" · ")}`),P.push(`  - mode: ${X.modes.map(At=>`${At} ${Lt}/mode/${At}`).join(" · ")}`),P.push(`  - fan: ${X.fans.map(At=>`${At} ${Lt}/fan/${At}`).join(" · ")}`)}}}P.push("")}if(D){P.push("## Changing the home itself (the 3D model)",""),P.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),P.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${C}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),P.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),P.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),P.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const Y=t.rooms[0]?.id||"living";P.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${Y}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),P.push(Mp,"")}return P.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),P.join(`
`)}return{async handle(C){const{op:k,permissions:y,base:D,client:P}=C;switch(k){case"tools":return{tools:S(y)};case"call":return B(C.tool,C.arguments,y,P);case"guide":return{text:z(D,y)};case"instructions":return{text:U(y)};case"link":return V(C.path||[],D,y,P);default:return{error:`Unknown request ${k}`}}}}}const YE=n=>n.charAt(0).toUpperCase()+n.slice(1),Mp=`Floor plan rules:
- Metres, seen from above. x grows to the east (right), z grows to the south (down). Heights are metres above the floor.
- A room is a rectangle "rect": [x, z, width, depth]. Rooms that touch share a wall; an L-shaped room is two rooms.
- Furniture: "type", "pos" [x, z] = centre of the piece, "rot" in degrees. At rot 0 a piece's back is to the north and its front faces south (+z);
  rot 90 faces east, -90 faces west, 180 faces north. A sofa against the east wall facing a TV on the west wall: sofa rot -90, TV rot 90.
  "width" is the size along its front; depth comes from the type. Keep pieces inside their room, about 5 cm off the walls.
- Openings: doors, windows and open gaps sit on walls, given by two end points "from"/"to" on that wall line.
- Lights: "type" ceiling, pendant, spots, floor, table or strip; "capabilities" any of brightness, temp, color (none = plain switch).
- Air conditioners hang on a wall: "wall" north/south/east/west and "pos" on that wall line.
- Devices marked "linked": true are real hardware: keep their ids, do not remove them.
- A home on several floors lists them in "levels", lowest first; rooms, furniture and openings carry "level" (the floor's id),
  lamps and ACs are on their room's floor. Every floor uses the same x/z grid, so an upper room sits right above the one under it.
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,KE=720,bp=360,wp=480,ZE=600;function jE(n,t,e,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(wp,Math.max(bp,n/2));return{kind:"split",start:n-s,end:n-s}}if(e&&e.width>0&&e.height>e.width)return{kind:"split",start:e.x,end:e.x+e.width};if(e&&e.height>0)return{kind:"table",start:e.y,end:e.y+e.height};if(n>=KE&&n>t*.8){const s=Math.min(wp,Math.max(bp,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=ZE&&t>n?{kind:"stack",start:Math.round(t/2)}:{kind:"stack",start:null}}const JE=(n,t)=>n&&t&&n.kind===t.kind&&n.start===t.start&&n.end===t.end;function QE(n,t,e){const{kind:i,id:s}=e;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:e.on??!n.state.lights[s].on});break;case"room":{const o=t.lights.filter(a=>a.room===s).map(a=>a.id),r=e.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(e.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:e.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(e.target)&&n.setAC(s,{target:e.target});break;default:return!1}return!0}const tT=900;let Wc=0,Sp=0;function eT(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Ep(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function Tp(n,t){try{const e=t.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new e(t,{bubbles:!0}))}catch{}}const Xc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function nT(){const n=eT();if(n){for(const t of["pointerdown","pointermove","keydown"])window.addEventListener(t,e=>{const i=performance.now();if(Ep(n)){Tp(n,t),Wc=i+tT,Xc(e);return}if(i<Wc){Xc(e);return}t!=="pointermove"&&i-Sp>1e3&&(Sp=i,Tp(n,t))},{capture:!0,passive:!1});for(const t of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(t,e=>{(performance.now()<Wc||Ep(n))&&Xc(e)},{capture:!0,passive:!1})}}Wu();_l();const qc=[62,50],ko=document.getElementById("app");Kn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const t=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));Kn&&t&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${t}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function Yc(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),t=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),t}function iT(n,t){const e=new URL(location.href);e.searchParams.set("mode",n),t&&e.searchParams.set("room",t),location.href=e.toString()}function sT(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Ir(n,t){console.error(t),ko.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(t?.message||t)))),String(t?.message||t)}async function oT(){let n,t;try{t=await hu(),n=fu(structuredClone(t))}catch(y){Ir("Could not open this home",y);return}qS(n.theme);const e=Wm(n);gm(n);const i=[...n.lights,...n.acs].some(On);if(!e.restored&&!i){const y=n.scenes.find(D=>D.id==="cozy")||n.scenes[1]||n.scenes[0];y&&e.applyScene(y.id),n.acs[0]&&e.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=zE(ko,n,e,{onFocus:y=>s?.focus(y),onSunMode:()=>f(),onMenu:(y,D)=>{if(D!=="escape"){if(D!=="agent")if(D==="scan")iT("scan",o.room!=="all"?o.room:null);else if(D==="kiosk"){const{on:P,ok:Y}=hE();o.setKioskIcon(P),o.toast(Y?P?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else D==="layout"?o.openSheet({kind:"display"}):sT()}}});try{let y=function(P){if(P.kind==="ac"||P.kind==="group"){o.openSheet({kind:P.kind,id:P.id});return}const Y=e.lightCfg.get(P.id);if(Y.dumb||Y.plate&&!On(Y)){D(P);return}o.openSheet({kind:"light",id:P.id})},D=function(P){if(P)if(P.kind==="light"){const Y=e.lightCfg.get(P.id);if(["leak","gas","co2"].includes(Y.type)){o.safetyTap(Y);return}if(["valve","siren"].includes(Y.type)){o.confirmPower(Y,!e.state.lights[Y.id]?.on,()=>{e.toggleLight(Y.id)});return}if(!n.explainSwitches&&(Y.dumb||Y.plate&&!On(Y))){const tt=Y.dumb&&Y.poweredBy?e.lightCfg.get(Y.poweredBy):null,lt=tt?tt.id:P.id;o.confirmPower(e.lightCfg.get(lt),!e.state.lights[lt]?.on,()=>{e.toggleLight(lt);for(const Mt of n.lights)Mt.poweredBy===lt&&s.highlight(Mt.id,2)});return}if(Y.dumb){const tt=Y.poweredBy&&e.lightCfg.get(Y.poweredBy);tt&&s.highlight(tt.id),o.toast(tt?`${Y.name} is powered by ${tt.name}${On(tt)?"":" (a plain switch)"}`:`${Y.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(Y.plate&&!On(Y)){s.highlight(Y.id,2);const tt=n.lights.filter(lt=>lt.poweredBy===Y.id).map(lt=>lt.name);o.toast(`${Y.name} is a plain switch${tt.length?` for ${tt.join(", ")}`:""}`);for(const lt of n.lights)lt.poweredBy===Y.id&&s.highlight(lt.id,2);return}o.confirmPower(Y,!e.state.lights[P.id].on,()=>{e.toggleLight(P.id);for(const tt of n.lights)tt.poweredBy===P.id&&s.highlight(tt.id,2)})}else P.kind==="ac"?o.openSheet(P):P.kind==="room"&&o.selectRoom(P.id)};s=I0(o.canvas,n,e,{background:Qd().bg,level:rT(n),onLevel(P){o.levelShown(P);try{localStorage.setItem(Q0(n),P)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:P=>{if(ps.low||ps.source==="pinned"||D0())return;const Y=Yd(qd.low);s?.setGraphics({...Y}),_l(),o.toast(`Switched to Low power for smooth motion on this device (${P} fps). Display settings change it back.`)},onPick:P=>D(P),onAmbiguous:(P,Y,tt)=>o.choose(P,Y,lt=>tt==="hold"?y(lt):D(lt),{onHover:lt=>{lt?.kind==="light"&&s.highlight(lt.id,1.2)}}),onHold:P=>y(P)})}catch(y){Ir("3D view failed to start",y);return}o.attach(s),fE(),Em(n,(y,D)=>s.setPresence(y,D));let r=new Map;_2(n,{sources(y){o.setTimerSources(y);const D=new Map;for(const[P,Y]of y)D.set(Y.entity,[...D.get(Y.entity)||[],P]);r=new Map;for(const P of D.values()){const Y=P.filter(tt=>!n.lights.find(lt=>lt.id===tt)?.plate);for(const tt of Y.length?Y:P)r.set(tt,!0)}},tick(y){o.setTimers(y),s.setTimers(new Map([...y].filter(([D])=>r.has(D))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",d={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let c="auto";try{const y=localStorage.getItem(l);(y==="day"||y==="night")&&(c=y)}catch{}let h=null;function u(){a||(s.setSun(c==="auto"?h:d[c]),o.setSunMode(c))}function f(){c={auto:"day",day:"night",night:"auto"}[c];try{c==="auto"?localStorage.removeItem(l):localStorage.setItem(l,c)}catch{}u()}if(WS(y=>{s?.setBackground?.(y.bg),o.themeChanged?.()}),(n.showWeather!==!1||n.weatherFx!==!1)&&Sm(y=>{o.setWeather(y),n.weatherFx!==!1&&s.setWeather(y&&!y.stale?y:null)},{entity:n.weather||null}),a){const[y,D]=a.split(",").map(Number);s.setSun({azimuth:y,elevation:D})}else wm(y=>{h=y,c==="auto"&&s.setSun(y)}),u();const g=Mm(n).map((y,D)=>({...y,color:vl[D%vl.length]}));g.length&&(s.setGroups(g),o.setGroups(g,{toggle:(y,D)=>bm(y.id,D).catch(P=>o.toast(`${y.name}: ${P.message||P}`)),show:(y,D)=>s.showGroup(y.id,D)}));const _=document.documentElement,[p,m,b,A]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let M=window.__HOUSE_BOOT__?.fold||(A?{x:p,y:m,width:b,height:A}:null),w=null,L=innerWidth>=600;function H(){if(!Kn)return;const y=jE(innerWidth,innerHeight,M,R0()),D=innerWidth>=600;if(w&&D&&!L&&s.intro(),L=D,JE(w,y))return;const P=w&&w.kind!==y.kind;w=y,_.classList.toggle("split",y.kind==="split"),_.classList.toggle("table",y.kind==="table");for(const[Y,tt]of[["--split-start",y.start],["--split-end",y.end]])tt==null?_.style.removeProperty(Y):_.style.setProperty(Y,`${Math.round(tt)}px`);P&&(o.relayout(),V())}fi.setFold=y=>{M=y||null,H()},window.addEventListener("house3d:layout",H),window.addEventListener("resize",H),H();const T=n.levels.length>1?44:0,x=n.hideRoomList===!0;_.classList.toggle("no-list",x);const S=n.scenesDock;_.dataset.dock=S;let B=0;function F(){let y=0;try{const D=window.frameElement;if(D){const P=window.parent.visualViewport?.height||window.parent.innerHeight;y=Math.max(0,Math.min(innerHeight*.5,Math.round(D.getBoundingClientRect().bottom-P)))}}catch{}y!==B&&(B=y,document.documentElement.style.setProperty("--frame-cut",`${y}px`),V())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(F)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(F)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(F),{capture:!0,passive:!0})}catch{}function V(){const y=Kn?50+Yc():qc[0],D=innerWidth<600;x&&D?s.setInsets(Yc()+140,T+86+B):x&&S==="top"?s.setInsets(y+84,T):x&&S==="bottomRight"?s.setInsets(y,T+90):x?s.setInsets(y,T,S==="rail"?84:112):Kn?s.setInsets(50+Yc(),(w?.kind==="stack"?36:0)+T):s.setInsets(qc[0],qc[1]+T)}V(),F(),setTimeout(F,800),new ResizeObserver(()=>{F(),Kn?V():s.resize()}).observe(o.canvas);const G=()=>{s.setRunning(!0),s.intro()},U=()=>{s.setRunning(!1)};if(fi.shown=G,fi.hidden=()=>{U(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},fi.setNotch=y=>o.setNotch(y),Kn){let y=null;window.addEventListener("pointerdown",D=>{const P=w?.kind==="split"?w.end:0;y=D.clientX>=P&&D.clientX-P<28?{x:D.clientX,y:D.clientY}:null},!0),window.addEventListener("pointerup",D=>{const P=y&&D.clientX-y.x>56&&Math.abs(D.clientY-y.y)<80;y=null,P&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{y=null},!0)}fi.applyRemote=y=>e.applyRemote(y),e.onSettled=_m,xm(y=>e.applyRemote(y)),fi.adopt=y=>e.adopt(y),fi.share=()=>e.share(),fi.widget=y=>{e.source="Widget";try{for(const D of[].concat(y))QE(e,n,D)}finally{e.source=null}},fi.openDevice=y=>{e.acCfg.has(y)?o.openSheet({kind:"ac",id:y}):e.lightCfg.has(y)?o.openSheet({kind:"light",id:y}):n.rooms.some(D=>D.id===y)&&(o.closeSheet(),o.selectRoom(y))};const z=qE({store:e,config:n,raw:t,render:y=>aT(n,e,y),onAction:({client:y,summary:D})=>{D&&o.toast(D,y||"AI")}});fi.agent=async y=>{e.source=y.client||"AI";try{return JSON.stringify(await z.handle(y))}finally{e.source=null}},fi.agentLive=y=>o.setAgentLive(!!y),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,fi.openAtLogin=y=>{},e.onDeviceError=(y,D)=>{const P=e.lightCfg.get(y)?.name||e.acCfg.get(y)?.name||y;o.toast(`${P}: ${D}`)};const C=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?U():C());for(const y of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(y,C,{passive:!0});const k=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");e.acCfg.has(k)?o.openSheet({kind:"ac",id:k}):e.lightCfg.has(k)&&o.openSheet({kind:"light",id:k}),G(),e.summary(),window.__house={store:e,world:s,panel:o,config:n}}const Q0=n=>`house.level:${n.name}`;function rT(n){try{return localStorage.getItem(Q0(n))}catch{return null}}async function aT(n,t,e){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=I0(i,n,t,{onHover(){},onPick(){}}),o.setInsets(0,0),e&&o.focus({kind:"room",id:e}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}nT();const Ka=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";Ka==="editor"?(document.documentElement.classList.add("mode-editor"),Jr(()=>import("./editor-Chq-AmjO.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(ko)).catch(n=>Ir("Editor failed to start",n))):Ka==="scan"?(document.documentElement.classList.add("mode-scan"),Jr(()=>import("./scan-Bjkdzcc0.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(ko)).catch(n=>Ir("Scan page failed to start",n))):Ka==="agent"?Jr(()=>import("./console-D-IXklIa.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(ko)).catch(n=>Ir("AI Access failed to start",n)):Ka==="island"?(document.documentElement.classList.add("mode-island"),Jr(()=>import("./island-C6cDEbes.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(ko)).catch(n=>console.error(n))):oT();export{dT as A,qS as B,Xt as C,Qd as D,Wm as E,gl as F,sl as G,lT as L,Wn as M,Vs as N,ps as Q,rh as R,cT as S,so as T,Cm as W,Hm as a,uT as b,Dp as c,hu as d,uu as e,Kn as f,Be as g,v as h,St as i,On as j,I0 as k,Fm as l,u2 as m,fu as n,Lm as o,Xn as p,fi as q,Pm as r,Om as s,hT as t,fT as u,sb as v,Oc as w,ob as x,yr as y,Qc as z};

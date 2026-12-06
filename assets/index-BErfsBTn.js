const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-IQRHxR8V.js","./editor-j_BiE2LQ.css","./scan-BIdxAvre.js","./scan-DrPONqNR.css","./console-CQGsLdJk.js","./console-keppEKOa.css","./island-Dy9SSAU8.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const $p="modulepreload",Xp=function(n,e){return new URL(n,e).href},hd={},Tr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let r=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=r(t.map(c=>{if(c=Xp(c,i),c in hd)return;hd[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let x=a.length-1;x>=0;x--){const p=a[x];if(p.href===c&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":$p,h||(m.as="script"),m.crossOrigin="",m.href=c,u&&m.setAttribute("nonce",u),document.head.appendChild(m),h)return new Promise((x,p)=>{m.addEventListener("load",x),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return e().catch(o)})},Su="homeassistant";function qt(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const _a=(n,e,t)=>Math.min(t,Math.max(e,n)),qp=(n,e,t)=>"#"+[n,e,t].map(i=>Math.round(_a(i,0,255)).toString(16).padStart(2,"0")).join(""),Yp=n=>{const e=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!e)return null;const t=parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]},$a=n=>!n||n.state==="unavailable"||n.state==="unknown";function bf(n=[]){const e={};for(const[t,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(e[t]=s)}return e}const Kp=["auto","low","medium","high","turbo"],Zp={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function wf(n=[]){const e={};for(const[t,i]of Object.entries(Zp)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(e[t]=s)}return e}function Jp(n){if($a(n))return null;const e=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(e.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:_a(s,.05,1)}:{on:!1}}const t={on:n.state==="on"};return n.state==="on"&&Number.isFinite(e.brightness)&&(t.brightness=_a(e.brightness/255,.05,1)),e.color_mode==="color_temp"&&Number.isFinite(e.color_temp_kelvin)?(t.temp=_a(e.color_temp_kelvin,2200,6500),t.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(e.color_mode)&&Array.isArray(e.rgb_color)&&(t.color=qp(...e.rgb_color)),t}function jp(n){if($a(n))return null;const e=n.attributes||{},t=bf(e.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(e.hvac_action==="idle"||e.hvac_action==="off");const s=Object.entries(t).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(e.temperature)?i.target=e.temperature:Number.isFinite(e.target_temp_low)&&Number.isFinite(e.target_temp_high)&&(i.target=Math.round((e.target_temp_low+e.target_temp_high)/2)),Number.isFinite(e.current_temperature)&&(i.roomTemp=e.current_temperature);const o=wf(e.fan_modes),r=Object.entries(o).find(([,c])=>c===e.fan_mode)?.[0];r&&(i.fan=r);const a=e.swing_modes||[];e.swing_mode&&a.length&&(i.swing=e.swing_mode==="off"?"off":"swing");const l=e.preset_modes||[];l.includes("sleep")&&(i.sleep=e.preset_mode==="sleep"),l.includes("eco")&&(i.eco=e.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>t[c]),fans:Kp.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function Qp(n){if($a(n))return null;const e=Number(n.state);return Number.isFinite(e)?n.attributes?.unit_of_measurement==="°F"?(e-32)*5/9:e:null}const fd="script.light_soft_fade",e0=.6;function t0([n,e,t]){const i=Math.max(n,e,t)/255,s=Math.min(n,e,t)/255,o=i-s,[r,a,l]=[n/255,e/255,t/255];let u=0;return o>0&&(u=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(u*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function n0(n,e,t,i){const s=e?.attributes||{},o={};if(t)o.hs=t0(t);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(e?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(e?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:e?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function i0(n,e,t,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(d,f={},m=o)=>[m,d,{...r,...f}];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player")return typeof e.on!="boolean"?[]:[a(e.on?"turn_on":"turn_off")];if(o==="cover")return e.on===!1?[a("close_cover")]:Number.isFinite(e.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(e.brightness*100)})]:e.on===!0||Number.isFinite(e.brightness)?[a("open_cover")]:[];if(o==="light"){if(e.on===!1)return[a("turn_off")];const d={};Number.isFinite(e.brightness)&&(d.brightness_pct=Math.round(e.brightness*100)),Number.isFinite(e.temp)&&(d.color_temp_kelvin=Math.round(e.temp));const f=Yp(e.color);if(f&&(d.rgb_color=f),!Object.keys(d).length&&e.on!==!0)return[];const m=Object.keys(d).length&&s?.[fd]?n0(e,i,f,t):null;return m?[["script","turn_on",{entity_id:fd,variables:{lights:n,to:m,seconds:e0}}]]:[a("turn_on",d)]}if(o!=="climate")return[];const l=i?.attributes||{},u=bf(l.hvac_modes),c=wf(l.fan_modes),h=[];if(e.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(e.on===!0||e.mode){const d=!i||i.state==="off",f=Number.isFinite(t?.roomTemp)&&Number.isFinite(t?.target)&&t.roomTemp<t.target?"heat":"cool",m=e.mode||(d?f:t?.mode)||f,x=u[m]||Object.values(u)[0];x&&h.push(a("set_hvac_mode",{hvac_mode:x}))}Number.isFinite(e.target)&&h.push(a("set_temperature",{temperature:e.target})),e.fan&&c[e.fan]&&h.push(a("set_fan_mode",{fan_mode:c[e.fan]})),e.swing&&h.push(a("set_swing_mode",{swing_mode:e.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof e[d]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:e[d]?d:"none"}));return h}const Qo=new Map;function s0(n){Qo.clear();const e=t=>t?.service===Su&&t.id?t.id:null;for(const t of n.lights)e(t.link)&&Qo.set(t.id,{kind:"light",entity:t.link.id});for(const t of n.acs)(e(t.link)||e(t.sensor))&&Qo.set(t.id,{kind:"ac",entity:e(t.link),sensor:e(t.sensor)})}async function o0({id:n,patch:e,state:t}){const i=Qo.get(n),s=qt();if(!i?.entity||!s)return;const o=i0(i.entity,e,t,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:u,...c}=l;await s.callService(r,a,c,{entity_id:u})}}const Ef=new Set,r0=n=>{Ef.add(n)};function a0(n,{interval:e=250}={}){const t=new Map;let i=!0;const s=()=>{const r=qt();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of Qo){const h=c.entity?r.states[c.entity]:null,d=c.sensor?r.states[c.sensor]:null,f=t.get(u);if(Ef.delete(u)||i||!f||f.s!==h||f.t!==d)if(t.set(u,{s:h,t:d}),c.kind==="light"){const p=Jp(h);p&&(a.lights[u]=p,l=!0)}else{const p=h?jp(h):null,g=p?{...p.ac}:{},b=Qp(d);b!=null&&(g.roomTemp=b),Object.keys(g).length&&(a.acs[u]=g,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,e);return()=>clearInterval(o)}function l0(){const n=qt();if(!n)return[];const e=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},t=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:Su,id:i,name:a.friendly_name||i,room:e(i),online:!$a(s)};if(r==="light"){const u=a.supported_color_modes||[],c=[];u.some(h=>h!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&c.push("color"),t.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))t.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const u=a.supported_features&4?["brightness"]:[];t.push({...l,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else r==="media_player"?t.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="climate"?t.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&t.push({...l,kind:"sensor",detail:"temperature sensor"})}return t.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const mc="house3d-data";async function Tf(){const n=qt();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:mc}))?.house3d_plan||null}catch{return null}}async function gc(n){const e=qt();if(!e?.callWS)throw new Error("Open this page from Home Assistant to save");if(!e.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let t=null;try{t=(await e.callWS({type:"lovelace/config",url_path:mc}))?.house3d_plan||null}catch{}await e.callWS({type:"lovelace/config/save",url_path:mc,config:{views:[],house3d_plan:n,house3d_plan_prev:t,saved:new Date().toISOString(),by:e.user?.name||null}})}function c0(n){const e=qt();if(!e)return[];const t=new Map;for(const o of n.lights)o.link?.service===Su&&o.link.id&&t.set(o.link.id,[...t.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=e.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(e.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>t.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function u0(n,e){const t=qt();if(!t)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await t.callService(i,e?"turn_on":"turn_off",{},{entity_id:n})}function d0(n,{interval:e=5e3}={}){let t=null;const i=()=>{const o=qt()?.states?.["sun.sun"];!o||o===t||(t=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,e);return()=>clearInterval(s)}function h0(){const n=qt()?.config||{},e=(n.location_name||"").trim();if(e&&!/^(home|my home|house)$/i.test(e))return e;const t=n.time_zone||"";return t.includes("/")?t.split("/").pop().replace(/_/g," "):""}function f0(n,{entity:e=null,interval:t=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const d=qt()?.states||{};return e&&d[e]?e:Object.keys(d).find(f=>f.startsWith("weather."))||null},l=()=>{const d=r&&qt()?.states?.[r];if(!d){n(null);return}const f=d.attributes||{};n({entity:r,condition:d.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:h0()})},u=async()=>{const d=qt()?.connection;if(!(!d||!r||o))try{o=await d.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},c=()=>{const d=a();if(d!==r){r=d;try{o?.()}catch{}o=null,s=null,u()}const f=r&&qt()?.states?.[r];f!==i&&(i=f,l())};c();const h=setInterval(c,t);return()=>{clearInterval(h);try{o?.()}catch{}}}const sn=n=>qt()?.states?.[n]||null;function pd(n){const e=qt();return e?.devices?.[e?.entities?.[n]?.device_id]?.model||""}async function Ar(n,e,t={}){const i=qt();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",e,t,{entity_id:n})}async function ls(n,e,t={},i=null){const s=qt();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,e,t,i?{entity_id:i}:void 0)}function p0(n,e,{interval:t=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=qt()?.states;if(l)for(const u of i){const c=l[u.distance];let h=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?h/=100:d==="mm"?h/=1e3:d==="ft"&&(h*=.3048);const f={present:o(l[u.presence]),moving:o(l[u.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[u.inBed])},m=JSON.stringify(f);s.get(u.id)!==m&&(s.set(u.id,m),e(u.id,f))}};r();const a=setInterval(r,t);return()=>clearInterval(a)}const vc=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],m0=["switch","outlet"],g0=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],iw=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],v0=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter"],_0=["curtain","shutter"],x0=n=>g0.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(e=>e==="color"||e==="temp"),y0=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},md=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter"],M0={switch:1.2,outlet:.3},Cr={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},S0={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},b0={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},gd={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function w0([n,e],t=[],i=null){let s=null;for(const o of t){if(!(o.type in Cr)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??b0[o.type])+.04,a=S0[o.type]+.04,l=(o.rot||0)*Math.PI/180,u=n-o.pos[0],c=e-o.pos[1],h=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(d)>a/2)continue;const f=typeof Cr[o.type]=="function"?Cr[o.type](o):Cr[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function vd([n,e],t,i=[]){const s=(l,u)=>t.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),o=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of t){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,h,d,f,[m,x],p]of u)for(let g=c+.1;g<=h-.1+1e-6;g+=a){const[b,P]=f==="x"?[g,d]:[d,g];if(s(b+m*.06,P+x*.06)||o(b,P))continue;const y=Math.hypot(n-b,e-P);(!r||y<r.d)&&(r={d:y,pos:[Math.round(b*1e3)/1e3,Math.round(P*1e3)/1e3],rot:p})}}return r}const _d=["north","south","east","west"];class _c extends Error{}const xc=vc,lr=["tuya","link","sensor"];function E0(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Yn=n=>!!E0(n),sw={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},Ko=["oak","walnut","tile","stone","marble","carpet","paving","grass"],Ca=.3;function bu(n){const e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:"Ground floor"}]}async function wu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await Tf();if(i)return i}const e=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",t=await fetch(`./plans/${e}.json`,{cache:"no-cache"});if(!t.ok)throw new _c(`Plan "${e}" not found (HTTP ${t.status})`);try{return await t.json()}catch(i){throw new _c(`Plan "${e}" is not valid JSON: ${i.message}`)}}async function ow(){return Eu(await wu())}function dn(n,e){if(!n)throw new _c(e)}const Rr=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function Eu(n){dn(n&&typeof n=="object","Plan must be a JSON object"),dn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const e=new Set,t=(_,M)=>{dn(typeof _=="string"&&_,`${M} is missing an "id"`),dn(!e.has(_),`Duplicate id "${_}"`),e.add(_)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=bu(n).map(_=>{dn(!s.has(_.id),`Duplicate floor id "${_.id}"`),s.add(_.id);const M=Number.isFinite(_.wallHeight)&&_.wallHeight>0?_.wallHeight:i,F={id:_.id,name:_.name||_.id,wallHeight:M,elevation:o,wallColor:[_.wallColor,n.wallColor].find(O=>typeof O=="string"&&/^#[0-9a-f]{6}$/i.test(O))||null};return o+=M+Ca,F}),a=r[0].id,l=(_,M)=>_.level==null?a:(dn(s.has(_.level),`${M} is on unknown floor "${_.level}"`),_.level),u=[],c=n.rooms.map(_=>{t(_.id,"A room"),dn(Array.isArray(_.rect)&&_.rect.length===4&&_.rect.every(Number.isFinite),`Room "${_.id}" needs "rect": [x, z, width, depth]`);const[M,F,O,W]=_.rect;return dn(O>0&&W>0,`Room "${_.id}" has an empty rect`),{id:_.id,partOf:_.partOf||null,name:_.name||_.id,x:M,z:F,w:O,d:W,floor:_.floor||"oak",level:l(_,`Room "${_.id}"`),hidden:_.hidden===!0,active:_.active!==!1,showHuman:_.showHuman!==!1,outdoor:_.outdoor===!0}}),h=new Map(c.filter(_=>!_.partOf).map(_=>[_.id,_]));for(const _ of c){const M=_.partOf?h.get(_.partOf):_;dn(M,`Room "${_.id}" is part of unknown room "${_.partOf}"`),u.push({id:M.id,part:_.id,name:M.name,x:_.x,z:_.z,w:_.w,d:_.d,floor:_.partOf?M.floor:_.floor,level:M.level,active:M.active,outdoor:M.outdoor})}const d=[...h.values()].map(_=>{const M=u.filter(D=>D.id===_.id),F=Math.min(...M.map(D=>D.x)),O=Math.min(...M.map(D=>D.z)),W=Math.max(...M.map(D=>D.x+D.w)),V=Math.max(...M.map(D=>D.z+D.d));return{id:_.id,name:_.name,x:F,z:O,w:W-F,d:V-O,floor:_.floor,level:_.level,hidden:_.hidden,active:_.active,showHuman:_.showHuman}}),f=new Set(d.map(_=>_.id)),m=new Map(c.map(_=>[_.id,_.partOf||_.id])),x=new Map(d.map(_=>[_.id,_.level])),p=(n.openings||[]).map((_,M)=>(dn(Rr(_.from)&&Rr(_.to),`Opening #${M+1} needs "from" and "to" points`),dn(_.from[0]===_.to[0]||_.from[1]===_.to[1],`Opening #${M+1} must be axis-aligned`),{type:_.type||"door",from:_.from,to:_.to,sill:_.sill??.85,head:_.head??2.1,level:l(_,`Opening #${M+1}`)})),g=(n.lights||[]).map(_=>{const M={..._,room:m.get(_.room)??_.room};return t(M.id,"A light"),dn(f.has(M.room),`Light "${M.id}" refers to unknown room "${M.room}"`),dn(vc.includes(M.type),`Light "${M.id}" has unknown type "${M.type}" (use ${vc.join(", ")})`),dn(Rr(M.pos),`Light "${M.id}" needs "pos": [x, z]`),{...M,name:M.name||M.id,rot:M.rot||0,capabilities:M.capabilities||[],level:x.get(M.room),...P(M)}}),b=new Set(g.map(_=>_.id));for(const _ of g)dn(!_.poweredBy||b.has(_.poweredBy),`"${_.id}" is powered by unknown "${_.poweredBy}"`),dn(_.poweredBy!==_.id,`"${_.id}" cannot power itself`);function P(_){const M=m0.includes(_.type),F=!!(_.link?.id||_.tuya?.deviceId),O=_0.includes(_.type),W={plate:M,dumb:!M&&!O&&!F&&(!!_.poweredBy||md.includes(_.type)),device:md.includes(_.type),poweredBy:_.poweredBy||null};if(M){W.capabilities=[];const V=vd(_.pos,u.filter(D=>D.id===_.room),p);V&&V.d<.6&&(W.pos=V.pos,W.rot=V.rot),W.y=_.y??M0[_.type]}if(v0.includes(_.type)){const V=vd(_.pos,u.filter(D=>D.id===_.room),p);V&&V.d<.6&&(W.pos=V.pos,W.rot=V.rot)}if((W.dumb||W.device)&&!O&&(W.capabilities=[]),O&&(W.cover=!0),_.type==="tv"&&(W.color=_.color||"#7fb0ff"),_.type==="washer"&&(W.color=_.color||"#9cc8ff"),_.type==="dryer"&&(W.color=_.color||"#ffb27a"),_.type==="bike"&&(W.color=_.color||"#5dff9a"),(_.type==="car"||_.type==="evCharger")&&(W.color=_.color||"#4dff9a"),gd[_.type]&&_.ySnap!==!1){const V=w0(_.pos,n.furniture||[],_.level);V&&(W.surface=V,W.y=Math.round((V.top+gd[_.type](_))*1e3)/1e3)}return W}const y=(n.acs||[]).map(_=>{const M={..._,room:m.get(_.room)??_.room};t(M.id,"An AC"),dn(f.has(M.room),`AC "${M.id}" refers to unknown room "${M.room}"`),dn(Rr(M.pos),`AC "${M.id}" needs "pos": [x, z]`),dn(_d.includes(M.wall),`AC "${M.id}" needs "wall": one of ${_d.join(", ")}`);const F=["thermostat","cassette","ducted","floor"].includes(M.type)?M.type:"ac",O=n.wallHeight??2.6,W={thermostat:1.5,cassette:O,ducted:O,floor:0,ac:2.2}[F];return{...M,name:M.name||M.id,type:F,y:M.y??W,min:M.min??16,max:M.max??30,level:x.get(M.room)}}),C=(n.scenes||[]).map(_=>(dn(typeof _.id=="string"&&_.id,'A scene is missing an "id"'),{id:_.id,name:_.name||_.id,icon:_.icon||"sun",lights:_.lights||{},acs:_.acs||{},toggle:_.toggle===!0,routine:_.routine||null})),R=(n.furniture||[]).map((_,M)=>{const F=l(_,`Furniture #${M+1}`),O=r.find(W=>W.id===F).wallHeight;return _.type==="stairs"&&_.height==null?{..._,level:F,height:O+Ca}:{..._,level:F}}),B=_=>({minX:Math.min(..._.map(M=>M.x)),minZ:Math.min(..._.map(M=>M.z)),maxX:Math.max(..._.map(M=>M.x+M.w)),maxZ:Math.max(..._.map(M=>M.z+M.d))}),S=B(d);for(const _ of r){const M=d.filter(F=>F.level===_.id);_.bounds=M.length?B(M):S}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,showWeather:n.showWeather!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:d,roomParts:u,openings:p,furniture:R,lights:g,acs:y,scenes:C,bounds:S}}const rw=!1,xd=new URLSearchParams(location.search),T0=xd.get("platform")||(xd.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),$n=T0==="ios",Af=()=>!!qt();function aw(){}function lw(){}const ii=window.house=window.house||{};async function A0(n,e={}){if(n==="command")return o0(e);if(n==="services.info")return{homeassistant:{connected:Af(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:l0(),errors:{}};if(n==="savePlan")return await gc(e.config),{ok:!0};throw new Error("Not available in Home Assistant")}const yd="house-control:state:v1",Cf=["cool","heat","dry","fan","auto"],Rf=["auto","low","medium","high","turbo"],C0=["swing","l1","l2","l3","l4","l5","off"],al=(n,e,t)=>Math.min(t,Math.max(e,n));function R0(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Pf=n=>!n.plate&&!n.dumb&&!n.device,ll=n=>Pf(n)&&!n.critical;function P0(n,e){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(e-2,27),idle:!1}}function L0(n){const e=new Set,t=new Map(n.lights.map(D=>[D.id,D])),i=new Map(n.acs.map(D=>[D.id,D])),s={lights:{},acs:{},scene:null};for(const D of n.lights)s.lights[D.id]=R0(D);for(const D of n.acs)s.acs[D.id]=P0(D,n.outdoorTemp);const o={};let r=!1;try{const D=JSON.parse(localStorage.getItem(yd)||"null");if(D&&D.home===n.name){for(const[z,E]of Object.entries(D.lights||{}))s.lights[z]&&Object.assign(s.lights[z],E);for(const[z,E]of Object.entries(D.acs||{}))s.acs[z]&&Object.assign(s.acs[z],E);for(const[z,E]of Object.entries(D.features||{}))s.acs[z]&&(o[z]=E);s.scene=D.scene||null,r=!0}}catch{}for(const D of n.lights)x0(D)&&Object.assign(s.lights[D.id],y0(D));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(yd,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const u=n.lights.filter(D=>D.dumb&&D.poweredBy);function c(){for(const D of u)s.lights[D.id].on=!!s.lights[D.poweredBy]?.on}function h(D){c();for(const z of e)z(D);D.type!=="tick"&&(l(),W(),D.adopted||(s.lights,s.acs,s.scene,D.source??V.source,void 0))}const d={light:300,ac:900},f=new Map,m={light:2500,ac:6e3},x=new Map,p=D=>typeof D=="string"&&/^#[0-9a-f]{6}$/i.test(D)?[1,3,5].map(z=>parseInt(D.slice(z,z+2),16)):null,g=(D,z,E)=>{if(D===z)return!0;if(typeof D=="number"&&typeof z=="number")return Math.abs(D-z)<(E==="temp"?60:E==="target"?.5:.015);const N=p(D),A=p(z);return!!(N&&A&&N.every((U,I)=>Math.abs(U-A[I])<=8))};function b(D,z){const E=x.get(D)||{want:{},timer:0};Object.assign(E.want,z),clearTimeout(E.timer),E.timer=0,x.set(D,E)}function P(D,z){const E=x.get(z);E&&(clearTimeout(E.timer),E.timer=setTimeout(()=>{x.get(z)===E&&x.delete(z),V.onSettled?.(z)},m[D]))}function y(D,z){const E=x.get(D);if(!E)return z;const N={};for(const[A,U]of Object.entries(z))A in E.want?g(U,E.want[A],A)&&(delete E.want[A],N[A]=U):N[A]=U;return N}function C(D,z,E){if(!Af())return Promise.resolve();const N=D==="light"?s.lights[z]:s.acs[z],A=A0("command",{id:z,patch:E,state:{...N}});return Promise.race([A,new Promise(U=>setTimeout(U,2e4))])}function R(D,z,E,N){const A=f.get(z);if(A){A.pending={...A.pending,...E},A.before={...N,...A.before};return}const U={pending:null,before:null};f.set(z,U),B(D,z,E,N,U)}function B(D,z,E,N,A){const U=performance.now();C(D,z,E).catch(I=>S(D,z,E,N,A,I)).then(()=>setTimeout(()=>{if(!A.pending){f.delete(z),P(D,z);return}const[I,ne]=[A.pending,A.before];A.pending=A.before=null,B(D,z,I,ne,A)},Math.max(0,d[D]-(performance.now()-U))))}function S(D,z,E,N,A,U){const I=D==="light"?s.lights[z]:s.acs[z];let ne=!1;for(const ae of U.detail?.failed||Object.keys(E))if(ae in E){if(A.pending&&ae in A.pending){A.before[ae]=N[ae];continue}I[ae]===E[ae]&&(I[ae]=N[ae],ne=!0)}ne&&h({type:D,id:z,reverted:!0}),V.onDeviceError?.(z,U.message)}function _(D,z){const E=t.get(D).capabilities,N={};return"on"in z&&(N.on=!!z.on),"brightness"in z&&E.includes("brightness")&&(N.brightness=al(z.brightness,.05,1)),"temp"in z&&E.includes("temp")&&(N.temp=al(z.temp,2200,6500),N.color=null),"color"in z&&E.includes("color")&&(N.color=z.color),N}function M(D,z,{remote:E=!1}={}){const N=s.lights[D];if(!N)return!1;const A=_(D,z),U=Object.fromEntries(Object.entries(A).filter(([ne,ae])=>N[ne]!==ae));if(!E&&t.get(D).tuya?.sceneSwitch&&"on"in A&&(U.on=A.on),!Object.keys(U).length)return!1;const I=Object.fromEntries(Object.keys(U).map(ne=>[ne,N[ne]]));return Object.assign(N,A),E||(b(D,U),R("light",D,U,I)),!0}function F(D,z,{remote:E=!1}={}){const N=s.acs[D],A=i.get(D);if(!N)return!1;const U={...z};"target"in U&&(U.target=al(Math.round(U.target),A.min,A.max)),!E&&U.on===!0&&!N.on&&(U.idle=!1);const I=Object.fromEntries(Object.entries(U).filter(([Ye,Y])=>N[Ye]!==Y));if(!Object.keys(I).length)return!1;const ne=Object.fromEntries(Object.keys(I).map(Ye=>[Ye,N[Ye]]));Object.assign(N,U);const{roomTemp:ae,idle:fe,...Ce}=I;return!E&&Object.keys(Ce).length&&(b(D,Ce),R("ac",D,Ce,ne)),!0}function O(D,z="lights"){const E=D[z]||{},N=Object.keys(z==="lights"?s.lights:s.acs),A=U=>z==="lights"?ll(t.get(U))?E["*"]?.on:void 0:i.get(U)?.critical?void 0:E["*"]?.on;return N.filter(U=>(E[U]?.on??A(U))===!0)}function W(){const D=Object.entries(s.lights).filter(([E])=>Pf(t.get(E))).map(([,E])=>E),z=Object.entries(s.acs).filter(([,E])=>E.on);return{lightsOn:D.filter(E=>E.on).length,lightsTotal:D.length,acOn:z.length,acTarget:z.length?z[0][1].target:null,acMode:z.length?z[0][1].mode:null}}const V={state:s,config:n,restored:r,lightCfg:t,acCfg:i,summary:W,onDeviceError:null,source:null,acFeatures(D){return o[D]||{modes:Cf,fans:Rf,sleep:!0,eco:!0,swing:!0}},on(D){return e.add(D),()=>e.delete(D)},setLight(D,z){const E=t.get(D);if(E?.dumb&&E.poweredBy){"on"in z&&V.setLight(E.poweredBy,{on:z.on});return}if(E?.circuit&&!z.solo){let N=!1;const A={};for(const U of["on","brightness"])U in z&&(A[U]=z[U]);for(const U of t.values())U.circuit!==E.circuit||U.dumb||(N=M(U.id,U.id===D?z:A)||N);N&&(s.scene=null,h({type:"bulk"}));return}M(D,z)&&(s.scene=null,h({type:"light",id:D}))},toggleLight(D){V.setLight(D,{on:!s.lights[D].on})},setAllLights(D){let z=!1;for(const E of Object.keys(s.lights))ll(t.get(E))&&(z=M(E,{on:D})||z);z&&(s.scene=null,h({type:"bulk"}))},setAC(D,z){F(D,z)&&h({type:"ac",id:D})},sceneActive(D){const z=n.scenes.find(E=>E.id===D);return z?.toggle?O(z).some(E=>s.lights[E]?.on):s.scene===D},applyScene(D){const z=n.scenes.find(E=>E.id===D);if(z){if(z.toggle&&V.sceneActive(D)){for(const E of O(z))M(E,{on:!1});for(const E of O(z,"acs"))F(E,{on:!1});s.scene===D&&(s.scene=null),h({type:"bulk"});return}for(const E of Object.keys(s.lights)){if(t.get(E).dumb)continue;const N={...ll(t.get(E))?z.lights["*"]||{}:{},...z.lights[E]||{}};!("color"in N)&&"temp"in N&&(N.color=null),M(E,N)}for(const E of Object.keys(s.acs)){const N={...i.get(E).critical?{}:z.acs["*"]||{},...z.acs[E]||{}};Object.keys(N).length&&F(E,N)}s.scene=D,h({type:"bulk",scene:D})}},share(){s.lights,s.acs,s.scene},adopt(D){let z=!1;for(const[N,A]of Object.entries(D.lights||{}))z=M(N,A,{remote:!0})||z;for(const[N,A]of Object.entries(D.acs||{}))z=F(N,A,{remote:!0})||z;const E=D.scene??null;E!==s.scene&&(s.scene=E,z=!0),z&&h({type:"bulk",remote:!0,adopted:!0,source:D.source||null})},applyRemote(D){let z=!1;for(const[E,N]of Object.entries(D.lights||{}))z=M(E,y(E,N),{remote:!0})||z;for(const[E,N]of Object.entries(D.acs||{}))z=F(E,y(E,N),{remote:!0})||z;for(const[E,N]of Object.entries(D.features||{}))!s.acs[E]||JSON.stringify(o[E])===JSON.stringify(N)||(o[E]=N,z=!0);z&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let D=!1;for(const[z,E]of Object.entries(s.acs)){const N=i.get(z);if(N.tuya?.sensorId||N.sensor?.id||N.link?.id)continue;const A=Math.min(n.outdoorTemp-2,27),U=E.on&&E.mode!=="fan"?E.target:A,I=E.on?.2:.1,ne=Math.abs(U-E.roomTemp)<=I?U:E.roomTemp+Math.sign(U-E.roomTemp)*I;ne!==E.roomTemp&&(E.roomTemp=Math.round(ne*10)/10,D=!0)}if(D){for(const z of e)z({type:"tick"});l()}},3e3),V}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tu="186",D0=0,Md=1,I0=2,er=1,U0=2,Zo=3,Us=0,Zn=1,ri=2,Ui=0,tr=1,Ra=2,Sd=3,bd=4,N0=5,go=100,O0=101,F0=102,k0=103,B0=104,z0=200,H0=201,G0=202,V0=203,Lf=204,Df=205,W0=206,$0=207,X0=208,q0=209,Y0=210,K0=211,Z0=212,J0=213,j0=214,yc=0,Mc=1,Sc=2,cr=3,bc=4,wc=5,Ec=6,Tc=7,If=0,Q0=1,em=2,Ni=0,Au=1,Cu=2,Ru=3,Xa=4,Pu=5,Lu=6,Du=7,Uf=300,Ns=301,So=302,cl=303,ul=304,qa=306,Pa=1e3,Zi=1001,Ac=1002,En=1003,tm=1004,Pr=1005,Mn=1006,dl=1007,Ls=1008,ti=1009,Nf=1010,Of=1011,ur=1012,Iu=1013,Oi=1014,Li=1015,Un=1016,Uu=1017,Nu=1018,dr=1020,Ff=35902,kf=35899,Bf=1021,zf=1022,vi=1023,ts=1026,Ds=1027,Hf=1028,Ou=1029,Os=1030,Fu=1031,ku=1033,xa=33776,ya=33777,Ma=33778,Sa=33779,Cc=35840,Rc=35841,Pc=35842,Lc=35843,Dc=36196,Ic=37492,Uc=37496,Nc=37488,Oc=37489,La=37490,Fc=37491,kc=37808,Bc=37809,zc=37810,Hc=37811,Gc=37812,Vc=37813,Wc=37814,$c=37815,Xc=37816,qc=37817,Yc=37818,Kc=37819,Zc=37820,Jc=37821,jc=36492,Qc=36494,eu=36495,tu=36283,nu=36284,Da=36285,iu=36286,nm=3200,su=0,im=1,gs="",fn="srgb",Ia="srgb-linear",Ua="linear",$t="srgb",hl=7680,sm=519,om=512,rm=513,am=514,Bu=515,lm=516,cm=517,zu=518,um=519,Gf=35044,wd=35048,Ed="300 es",Di=2e3,hr=2001;function dm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hm(){const n=fr("canvas");return n.style.display="block",n}const Td={};function Na(...n){const e="THREE."+n.shift();console.log(e,...n)}function Vf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function vt(...n){n=Vf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Bt(...n){n=Vf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yo(...n){const e=n.join(" ");e in Td||(Td[e]=!0,vt(...n))}function fm(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const pm={[yc]:Mc,[Sc]:Ec,[bc]:Tc,[cr]:wc,[Mc]:yc,[Ec]:Sc,[Tc]:bc,[wc]:cr};class Bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ad=1234567;const nr=Math.PI/180,bo=180/Math.PI;function Ji(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function bt(n,e,t){return Math.max(e,Math.min(t,n))}function Hu(n,e){return(n%e+e)%e}function mm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function gm(n,e,t){return n!==e?(t-n)/(e-n):0}function ir(n,e,t){return(1-t)*n+t*e}function vm(n,e,t,i){return ir(n,e,1-Math.exp(-t*i))}function _m(n,e=1){return e-Math.abs(Hu(n,e*2)-e)}function xm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ym(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Mm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Sm(n,e){return n+Math.random()*(e-n)}function bm(n){return n*(.5-Math.random())}function wm(n){n!==void 0&&(Ad=n);let e=Ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Em(n){return n*nr}function Tm(n){return n*bo}function Am(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Cm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pm(n,e,t,i,s){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),u=o((e+i)/2),c=r((e+i)/2),h=o((e-i)/2),d=r((e-i)/2),f=o((i-e)/2),m=r((i-e)/2);switch(s){case"XYX":n.set(a*c,l*h,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*f,a*u);break;case"YXY":n.set(l*f,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*f,a*c,a*u);break;default:vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ns={DEG2RAD:nr,RAD2DEG:bo,generateUUID:Ji,clamp:bt,euclideanModulo:Hu,mapLinear:mm,inverseLerp:gm,lerp:ir,damp:vm,pingpong:_m,smoothstep:xm,smootherstep:ym,randInt:Mm,randFloat:Sm,randFloatSpread:bm,seededRandom:wm,degToRad:Em,radToDeg:Tm,isPowerOfTwo:Am,ceilPowerOfTwo:Cm,floorPowerOfTwo:Rm,setQuaternionFromProperEuler:Pm,normalize:Xt,denormalize:gi};class lt{static{lt.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class To{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],u=i[s+1],c=i[s+2],h=i[s+3],d=o[r+0],f=o[r+1],m=o[r+2],x=o[r+3];if(h!==x||l!==d||u!==f||c!==m){let p=l*d+u*f+c*m+h*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){const b=Math.acos(p),P=Math.sin(b);g=Math.sin(g*b)/P,a=Math.sin(a*b)/P,l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+x*a}else{l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+x*a;const b=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=b,u*=b,c*=b,h*=b}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,o,r){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],h=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return e[t]=a*m+c*h+l*f-u*d,e[t+1]=l*m+c*d+u*h-a*f,e[t+2]=u*m+c*f+a*d-l*h,e[t+3]=c*m-a*h-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),h=a(o/2),d=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"YXZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"ZXY":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"ZYX":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"YZX":this._x=d*c*h+u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h-d*f*m;break;case"XZY":this._x=d*c*h-u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h+d*f*m;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-u)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-u)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+r*a+s*u-o*l,this._y=s*c+r*l+o*a-i*u,this._z=o*c+r*u+i*l-s*a,this._w=r*c-i*a-s*l-o*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{X.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,u=2*(r*s-a*i),c=2*(a*t-o*s),h=2*(o*i-r*t);return this.x=t+l*u+r*h-a*c,this.y=i+l*c+a*u-o*h,this.z=s+l*h+o*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fl=new X,Cd=new To;class Mt{static{Mt.prototype.isMatrix3=!0}constructor(e,t,i,s,o,r,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u)}set(e,t,i,s,o,r,a,l,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],f=i[5],m=i[8],x=s[0],p=s[3],g=s[6],b=s[1],P=s[4],y=s[7],C=s[2],R=s[5],B=s[8];return o[0]=r*x+a*b+l*C,o[3]=r*p+a*P+l*R,o[6]=r*g+a*y+l*B,o[1]=u*x+c*b+h*C,o[4]=u*p+c*P+h*R,o[7]=u*g+c*y+h*B,o[2]=d*x+f*b+m*C,o[5]=d*p+f*P+m*R,o[8]=d*g+f*y+m*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*r*c-t*a*u-i*o*c+i*a*l+s*o*u-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*r-a*u,d=a*l-c*o,f=u*o-r*l,m=t*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=h*x,e[1]=(s*u-c*i)*x,e[2]=(a*i-s*r)*x,e[3]=d*x,e[4]=(c*t-s*l)*x,e[5]=(s*o-a*t)*x,e[6]=f*x,e[7]=(i*l-u*t)*x,e[8]=(r*t-i*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*r+u*a)+r+e,-s*u,s*l,-s*(-u*r+l*a)+a+t,0,0,1),this}scale(e,t){return yo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pl.makeScale(e,t)),this}rotate(e){return yo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return yo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pl=new Mt,Rd=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lm(){const n={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===$t&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===$t&&(s.r=Mo(s.r),s.g=Mo(s.g),s.b=Mo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return yo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return yo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ia]:{primaries:e,whitePoint:i,transfer:Ua,toXYZ:Rd,fromXYZ:Pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:$t,toXYZ:Rd,fromXYZ:Pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}const Ut=Lm();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let $s;class Dm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$s===void 0&&($s=fr("canvas")),$s.width=e.width,$s.height=e.height;const s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=$s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ji(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Im=0;class Gu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ml(s[r].image)):o.push(ml(s[r]))}else o=ml(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}let Um=0;const gl=new X;class Tn extends Bs{constructor(e=Tn.DEFAULT_IMAGE,t=Tn.DEFAULT_MAPPING,i=Zi,s=Zi,o=Mn,r=Ls,a=vi,l=ti,u=Tn.DEFAULT_ANISOTROPY,c=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ji(),this.name="",this.source=new Gu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pa:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pa:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Uf;Tn.DEFAULT_ANISOTROPY=1;class Kt{static{Kt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+p)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(u+1)/2,y=(f+1)/2,C=(g+1)/2,R=(c+d)/4,B=(h+x)/4,S=(m+p)/4;return P>y&&P>C?P<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(P),s=R/i,o=B/i):y>C?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=R/s,o=S/s):C<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),i=B/o,s=S/o),this.set(i,s,o,t),this}let b=Math.sqrt((p-m)*(p-m)+(h-x)*(h-x)+(d-c)*(d-c));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(h-x)/b,this.z=(d-c)/b,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nm extends Bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},o=new Tn(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends Nm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Wf extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Om extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class jt{static{jt.prototype.isMatrix4=!0}constructor(e,t,i,s,o,r,a,l,u,c,h,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u,c,h,d,f,m,x,p)}set(e,t,i,s,o,r,a,l,u,c,h,d,f,m,x,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=u,g[6]=c,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),o=1/Xs.setFromMatrixColumn(e,1).length(),r=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){const d=r*c,f=r*h,m=a*c,x=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=f+m*u,t[5]=d-x*u,t[9]=-a*l,t[2]=x-d*u,t[6]=m+f*u,t[10]=r*l}else if(e.order==="YXZ"){const d=l*c,f=l*h,m=u*c,x=u*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=r*u,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*c,f=l*h,m=u*c,x=u*h;t[0]=d-x*a,t[4]=-r*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*c,t[9]=x-d*a,t[2]=-r*u,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*c,f=r*h,m=a*c,x=a*h;t[0]=l*c,t[4]=m*u-f,t[8]=d*u+x,t[1]=l*h,t[5]=x*u+d,t[9]=f*u-m,t[2]=-u,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*u,m=a*l,x=a*u;t[0]=l*c,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-u*c,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){const d=r*l,f=r*u,m=a*l,x=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=d*h+x,t[5]=r*c,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*c,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fm,e,km)}lookAt(e,t,i){const s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),cs.crossVectors(i,jn),cs.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),cs.crossVectors(i,jn)),cs.normalize(),Lr.crossVectors(jn,cs),s[0]=cs.x,s[4]=Lr.x,s[8]=jn.x,s[1]=cs.y,s[5]=Lr.y,s[9]=jn.y,s[2]=cs.z,s[6]=Lr.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],b=i[3],P=i[7],y=i[11],C=i[15],R=s[0],B=s[4],S=s[8],_=s[12],M=s[1],F=s[5],O=s[9],W=s[13],V=s[2],D=s[6],z=s[10],E=s[14],N=s[3],A=s[7],U=s[11],I=s[15];return o[0]=r*R+a*M+l*V+u*N,o[4]=r*B+a*F+l*D+u*A,o[8]=r*S+a*O+l*z+u*U,o[12]=r*_+a*W+l*E+u*I,o[1]=c*R+h*M+d*V+f*N,o[5]=c*B+h*F+d*D+f*A,o[9]=c*S+h*O+d*z+f*U,o[13]=c*_+h*W+d*E+f*I,o[2]=m*R+x*M+p*V+g*N,o[6]=m*B+x*F+p*D+g*A,o[10]=m*S+x*O+p*z+g*U,o[14]=m*_+x*W+p*E+g*I,o[3]=b*R+P*M+y*V+C*N,o[7]=b*B+P*F+y*D+C*A,o[11]=b*S+P*O+y*z+C*U,o[15]=b*_+P*W+y*E+C*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],b=l*f-u*d,P=a*f-u*h,y=a*d-l*h,C=r*f-u*c,R=r*d-l*c,B=r*h-a*c;return t*(x*b-p*P+g*y)-i*(m*b-p*C+g*R)+s*(m*P-x*C+g*B)-o*(m*y-x*R+p*B)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[1],r=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(r*c-a*u)-i*(o*c-a*l)+s*(o*u-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],b=t*a-i*r,P=t*l-s*r,y=t*u-o*r,C=i*l-s*a,R=i*u-o*a,B=s*u-o*l,S=c*x-h*m,_=c*p-d*m,M=c*g-f*m,F=h*p-d*x,O=h*g-f*x,W=d*g-f*p,V=b*W-P*O+y*F+C*M-R*_+B*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/V;return e[0]=(a*W-l*O+u*F)*D,e[1]=(s*O-i*W-o*F)*D,e[2]=(x*B-p*R+g*C)*D,e[3]=(d*R-h*B-f*C)*D,e[4]=(l*M-r*W-u*_)*D,e[5]=(t*W-s*M+o*_)*D,e[6]=(p*y-m*B-g*P)*D,e[7]=(c*B-d*y+f*P)*D,e[8]=(r*O-a*M+u*S)*D,e[9]=(i*M-t*O-o*S)*D,e[10]=(m*R-x*y+g*b)*D,e[11]=(h*y-c*R-f*b)*D,e[12]=(a*_-r*F-l*S)*D,e[13]=(t*F-i*_+s*S)*D,e[14]=(x*P-m*C-p*b)*D,e[15]=(c*C-h*P+d*b)*D,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,u=o*r,c=o*a;return this.set(u*r+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*r,0,u*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,u=o+o,c=r+r,h=a+a,d=o*u,f=o*c,m=o*h,x=r*c,p=r*h,g=a*h,b=l*u,P=l*c,y=l*h,C=i.x,R=i.y,B=i.z;return s[0]=(1-(x+g))*C,s[1]=(f+y)*C,s[2]=(m-P)*C,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(d+g))*R,s[6]=(p+b)*R,s[7]=0,s[8]=(m+P)*B,s[9]=(p-b)*B,s[10]=(1-(d+x))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let r=Xs.set(s[0],s[1],s[2]).length();const a=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();o<0&&(r=-r),di.copy(this);const u=1/r,c=1/a,h=1/l;return di.elements[0]*=u,di.elements[1]*=u,di.elements[2]*=u,di.elements[4]*=c,di.elements[5]*=c,di.elements[6]*=c,di.elements[8]*=h,di.elements[9]*=h,di.elements[10]*=h,t.setFromRotationMatrix(di),i.x=r,i.y=a,i.z=l,this}makePerspective(e,t,i,s,o,r,a=Di,l=!1){const u=this.elements,c=2*o/(t-e),h=2*o/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let m,x;if(l)m=o/(r-o),x=r*o/(r-o);else if(a===Di)m=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===hr)m=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Di,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let m,x;if(l)m=1/(r-o),x=r/(r-o);else if(a===Di)m=-2/(r-o),x=-(r+o)/(r-o);else if(a===hr)m=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Xs=new X,di=new jt,Fm=new X(0,0,0),km=new X(1,1,1),cs=new X,Lr=new X,jn=new X,Ld=new jt,Dd=new To;class vs{constructor(e=0,t=0,i=0,s=vs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ld,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vs.DEFAULT_ORDER="XYZ";let Vu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bm=0;const Id=new X,qs=new To,Hi=new jt,Dr=new X,Uo=new X,zm=new X,Hm=new To,Ud=new X(1,0,0),Nd=new X(0,1,0),Od=new X(0,0,1),Fd={type:"added"},Gm={type:"removed"},Ys={type:"childadded",child:null},vl={type:"childremoved",child:null};class mn extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new X,t=new vs,i=new To,s=new X(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Mt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Ud,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(Od,e)}translateOnAxis(e,t){return Id.copy(e).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ud,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(Od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dr.copy(e):Dr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Uo,Dr,this.up):Hi.lookAt(Dr,Uo,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Hi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fd),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gm),vl.child=e,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fd),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,Hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*s,o[13]+=i-o[1]*t-o[5]*i-o[9]*s,o[14]+=s-o[2]*t-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];o(e.shapes,h)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),m=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}mn.DEFAULT_UP=new X(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ot extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vm={type:"move"};class _l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,i),g=this._getHandJoint(u,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,m=.005;u.inputState.pinching&&d>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const $f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function xl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ut.workingColorSpace){if(e=Hu(e,1),t=bt(t,0,1),i=bt(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=xl(r,o,e+1/3),this.g=xl(r,o,e),this.b=xl(r,o,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function i(o){o!==void 0&&parseFloat(o)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){const i=$f[e.toLowerCase()];return i!==void 0?this.setHex(i,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Ut.workingToColorSpace(Pn.copy(this),e),Math.round(bt(Pn.r*255,0,255))*65536+Math.round(bt(Pn.g*255,0,255))*256+Math.round(bt(Pn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Pn.copy(this),t);const i=Pn.r,s=Pn.g,o=Pn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,u;const c=(a+r)/2;if(a===r)l=0,u=0;else{const h=r-a;switch(u=c<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=fn){Ut.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,i=Pn.g,s=Pn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(Ir);const i=ir(us.h,Ir.h,t),s=ir(us.s,Ir.s,t),o=ir(us.l,Ir.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Qe;Qe.NAMES=$f;class Wm extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vs,this.environmentIntensity=1,this.environmentRotation=new vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const hi=new X,Gi=new X,yl=new X,Vi=new X,Ks=new X,Zs=new X,kd=new X,Ml=new X,Sl=new X,bl=new X,wl=new Kt,El=new Kt,Tl=new Kt;class ai{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hi.subVectors(e,t),s.cross(hi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){hi.subVectors(s,t),Gi.subVectors(i,t),yl.subVectors(e,t);const r=hi.dot(hi),a=hi.dot(Gi),l=hi.dot(yl),u=Gi.dot(Gi),c=Gi.dot(yl),h=r*u-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(u*l-a*c)*d,m=(r*c-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Vi.x),l.addScaledVector(r,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return wl.setScalar(0),El.setScalar(0),Tl.setScalar(0),wl.fromBufferAttribute(e,t),El.fromBufferAttribute(e,i),Tl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(wl,o.x),r.addScaledVector(El,o.y),r.addScaledVector(Tl,o.z),r}static isFrontFacing(e,t,i,s){return hi.subVectors(i,t),Gi.subVectors(e,t),hi.cross(Gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),hi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return ai.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let r,a;Ks.subVectors(s,i),Zs.subVectors(o,i),Ml.subVectors(e,i);const l=Ks.dot(Ml),u=Zs.dot(Ml);if(l<=0&&u<=0)return t.copy(i);Sl.subVectors(e,s);const c=Ks.dot(Sl),h=Zs.dot(Sl);if(c>=0&&h<=c)return t.copy(s);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(i).addScaledVector(Ks,r);bl.subVectors(e,o);const f=Ks.dot(bl),m=Zs.dot(bl);if(m>=0&&f<=m)return t.copy(o);const x=f*u-l*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(Zs,a);const p=c*m-f*h;if(p<=0&&h-c>=0&&f-m>=0)return kd.subVectors(o,s),a=(h-c)/(h-c+(f-m)),t.copy(s).addScaledVector(kd,a);const g=1/(p+x+d);return r=x*g,a=d*g,t.copy(i).addScaledVector(Ks,r).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class xi{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,fi):fi.fromBufferAttribute(o,r),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ur.copy(i.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),Nr.subVectors(this.max,No),Js.subVectors(e.a,No),js.subVectors(e.b,No),Qs.subVectors(e.c,No),ds.subVectors(js,Js),hs.subVectors(Qs,js),Ss.subVectors(Js,Qs);let t=[0,-ds.z,ds.y,0,-hs.z,hs.y,0,-Ss.z,Ss.y,ds.z,0,-ds.x,hs.z,0,-hs.x,Ss.z,0,-Ss.x,-ds.y,ds.x,0,-hs.y,hs.x,0,-Ss.y,Ss.x,0];return!Al(t,Js,js,Qs,Nr)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,Js,js,Qs,Nr))?!1:(Or.crossVectors(ds,hs),t=[Or.x,Or.y,Or.z],Al(t,Js,js,Qs,Nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Wi=[new X,new X,new X,new X,new X,new X,new X,new X],fi=new X,Ur=new xi,Js=new X,js=new X,Qs=new X,ds=new X,hs=new X,Ss=new X,No=new X,Nr=new X,Or=new X,bs=new X;function Al(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){bs.fromArray(n,o);const a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),u=t.dot(bs),c=i.dot(bs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const hn=new X,Fr=new lt;let $m=0;class Kn extends Bs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$m++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gf,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix3(e),this.setXY(t,Fr.x,Fr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array),o=Xt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Xf extends Kn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class qf extends Kn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ft extends Kn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Xm=new xi,Oo=new X,Cl=new X;class _r{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Xm.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);const t=Oo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Oo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(Cl)),this.expandByPoint(Oo.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let qm=0;const si=new jt,Rl=new mn,eo=new X,Qn=new xi,Fo=new xi,yn=new X;class cn extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dm(e)?qf:Xf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Mt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ft(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];Qn.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Qn.min,Fo.min),Qn.expandByPoint(yn),yn.addVectors(Qn.max,Fo.max),Qn.expandByPoint(yn)):(Qn.expandByPoint(Fo.min),Qn.expandByPoint(Fo.max))}Qn.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)yn.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(yn));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)yn.fromBufferAttribute(a,u),l&&(eo.fromBufferAttribute(e,u),yn.add(eo)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Kn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let S=0;S<i.count;S++)a[S]=new X,l[S]=new X;const u=new X,c=new X,h=new X,d=new lt,f=new lt,m=new lt,x=new X,p=new X;function g(S,_,M){u.fromBufferAttribute(i,S),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,M),d.fromBufferAttribute(o,S),f.fromBufferAttribute(o,_),m.fromBufferAttribute(o,M),c.sub(u),h.sub(u),f.sub(d),m.sub(d);const F=1/(f.x*m.y-m.x*f.y);isFinite(F)&&(x.copy(c).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(F),p.copy(h).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(F),a[S].add(x),a[_].add(x),a[M].add(x),l[S].add(p),l[_].add(p),l[M].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let S=0,_=b.length;S<_;++S){const M=b[S],F=M.start,O=M.count;for(let W=F,V=F+O;W<V;W+=3)g(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const P=new X,y=new X,C=new X,R=new X;function B(S){C.fromBufferAttribute(s,S),R.copy(C);const _=a[S];P.copy(_),P.sub(C.multiplyScalar(C.dot(_))).normalize(),y.crossVectors(R,_);const F=y.dot(l[S])<0?-1:1;r.setXYZW(S,P.x,P.y,P.z,F)}for(let S=0,_=b.length;S<_;++S){const M=b[S],F=M.start,O=M.count;for(let W=F,V=F+O;W<V;W+=3)B(e.getX(W+0)),B(e.getX(W+1)),B(e.getX(W+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new X,o=new X,r=new X,a=new X,l=new X,u=new X,c=new X,h=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let g=0;g<c;g++)d[m++]=u[f++]}return new Kn(d,c,h)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new cn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=e(l,i);t.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const o=e.morphAttributes;for(const u in o){const c=[],h=o[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let u=0,c=r.length;u<c;u++){const h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gf,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const On=new X;class Ii{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),s=Xt(s,this.array),o=Xt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Kn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ii(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Pl=new X,Ym=new X,Km=new Mt;class ms{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Pl.subVectors(i,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Pl),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Km.getNormalMatrix(e),s=this.coplanarPoint(Pl).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Zm=0;class Ao extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=tr,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lf,this.blendDst=Df,this.blendEquation=go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ms().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class pr extends Ao{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let to;const ko=new X,no=new X,io=new X,so=new lt,Bo=new lt,Kf=new jt,kr=new X,zo=new X,Br=new X,Bd=new lt,Ll=new lt,zd=new lt;class Oa extends mn{constructor(e=new pr){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new cn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Yf(t,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new Ii(i,3,0,!1)),to.setAttribute("uv",new Ii(i,2,3,!1))}this.geometry=to,this.material=e,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),Kf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;zr(kr.set(-.5,-.5,0),io,r,no,s,o),zr(zo.set(.5,-.5,0),io,r,no,s,o),zr(Br.set(.5,.5,0),io,r,no,s,o),Bd.set(0,0),Ll.set(1,0),zd.set(1,1);let a=e.ray.intersectTriangle(kr,zo,Br,!1,ko);if(a===null&&(zr(zo.set(-.5,.5,0),io,r,no,s,o),Ll.set(0,1),a=e.ray.intersectTriangle(kr,Br,zo,!1,ko),a===null))return;const l=e.ray.origin.distanceTo(ko);l<e.near||l>e.far||t.push({distance:l,point:ko.clone(),uv:ai.getInterpolation(ko,kr,zo,Br,Bd,Ll,zd,new lt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function zr(n,e,t,i,s,o){so.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Bo.x=o*so.x-s*so.y,Bo.y=s*so.x+o*so.y):Bo.copy(so),n.copy(e),n.x+=Bo.x,n.y+=Bo.y,n.applyMatrix4(Kf)}const $i=new X,Dl=new X,Hr=new X,Gr=new X;class Zf{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Dl.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Dl);const o=e.distanceTo(t)*.5,r=-this.direction.dot(Hr),a=Gr.dot(this.direction),l=-Gr.dot(Hr),u=Gr.lengthSq(),c=Math.abs(1-r*r);let h,d,f,m;if(c>0)if(h=r*l-a,d=r*a-l,m=o*c,h>=0)if(d>=-m)if(d<=m){const x=1/c;h*=x,d*=x,f=h*(h+r*d+2*a)+d*(r*h+d+2*l)+u}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+u):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Dl).addScaledVector(Hr,d),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);const i=$i.dot(this.direction),s=$i.dot($i)-i*i,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),c>=0?(o=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(o=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,s,o){const r=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-r.x,d=e.y-r.y,f=e.z-r.z,m=t.x-r.x,x=t.y-r.y,p=t.z-r.z,g=i.x-r.x,b=i.y-r.y,P=i.z-r.z,y=Math.abs(l),C=Math.abs(u),R=Math.abs(c);let B,S,_,M,F,O,W,V,D,z,E,N;if(y>=C&&y>=R?(_=l,O=h,D=m,N=g,l>=0?(B=u,S=c,M=d,F=f,W=x,V=p,z=b,E=P):(B=c,S=u,M=f,F=d,W=p,V=x,z=P,E=b)):C>=R?(_=u,O=d,D=x,N=b,u>=0?(B=c,S=l,M=f,F=h,W=p,V=m,z=P,E=g):(B=l,S=c,M=h,F=f,W=m,V=p,z=g,E=P)):(_=c,O=f,D=p,N=P,c>=0?(B=l,S=u,M=h,F=d,W=m,V=x,z=g,E=b):(B=u,S=l,M=d,F=h,W=x,V=m,z=b,E=g)),_===0)return null;const A=B/_,U=S/_,I=1/_,ne=M-A*O,ae=F-U*O,fe=W-A*D,Ce=V-U*D,Ye=z-A*N,Y=E-U*N,te=Ye*Ce-Y*fe,Ae=ne*Y-ae*Ye,Ze=fe*ae-Ce*ne;if(s){if(te<0||Ae<0||Ze<0)return null}else if((te<0||Ae<0||Ze<0)&&(te>0||Ae>0||Ze>0))return null;const Oe=te+Ae+Ze;if(Oe===0)return null;const ct=I*(te*O+Ae*D+Ze*N);return(Oe>0?ct<0:ct>0)?null:this.at(ct/Oe,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class li extends Ao{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=If,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Hd=new jt,ws=new Zf,Vr=new _r,Gd=new X,Wr=new X,$r=new X,Xr=new X,Il=new X,qr=new X,Vd=new X,Yr=new X;class ft extends mn{constructor(e=new cn,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){qr.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const c=a[l],h=o[l];c!==0&&(Il.fromBufferAttribute(h,e),r?qr.addScaledVector(Il,c):qr.addScaledVector(Il.sub(t),c))}t.add(qr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(o),ws.copy(e.ray).recast(e.near),!(Vr.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Vr,Gd)===null||ws.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(Hd.copy(o).invert(),ws.copy(e.ray).applyMatrix4(Hd),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,c=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=r[p.materialIndex],b=Math.max(p.start,f.start),P=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=b,C=P;y<C;y+=3){const R=a.getX(y),B=a.getX(y+1),S=a.getX(y+2);s=Kr(this,g,e,i,u,c,h,R,B,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const b=a.getX(p),P=a.getX(p+1),y=a.getX(p+2);s=Kr(this,r,e,i,u,c,h,b,P,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=r[p.materialIndex],b=Math.max(p.start,f.start),P=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=b,C=P;y<C;y+=3){const R=y,B=y+1,S=y+2;s=Kr(this,g,e,i,u,c,h,R,B,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const b=p,P=p+1,y=p+2;s=Kr(this,r,e,i,u,c,h,b,P,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Jm(n,e,t,i,s,o,r,a){let l;if(e.side===Zn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===Us,a),l===null)return null;Yr.copy(a),Yr.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Yr);return u<t.near||u>t.far?null:{distance:u,point:Yr.clone(),object:n}}function Kr(n,e,t,i,s,o,r,a,l,u){n.getVertexPosition(a,Wr),n.getVertexPosition(l,$r),n.getVertexPosition(u,Xr);const c=Jm(n,e,t,i,Wr,$r,Xr,Vd);if(c){const h=new X;ai.getBarycoord(Vd,Wr,$r,Xr,h),s&&(c.uv=ai.getInterpolatedAttribute(s,a,l,u,h,new lt)),o&&(c.uv1=ai.getInterpolatedAttribute(o,a,l,u,h,new lt)),r&&(c.normal=ai.getInterpolatedAttribute(r,a,l,u,h,new X),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new X,materialIndex:0};ai.getNormal(Wr,$r,Xr,d.normal),c.face=d,c.barycoord=h}return c}class jm extends Tn{constructor(e=null,t=1,i=1,s,o,r,a,l,u=En,c=En,h,d){super(null,r,a,l,u,c,s,o,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Es=new _r,Qm=new lt(.5,.5),Zr=new X;class Wu{constructor(e=new ms,t=new ms,i=new ms,s=new ms,o=new ms,r=new ms){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){const s=this.planes,o=e.elements,r=o[0],a=o[1],l=o[2],u=o[3],c=o[4],h=o[5],d=o[6],f=o[7],m=o[8],x=o[9],p=o[10],g=o[11],b=o[12],P=o[13],y=o[14],C=o[15];if(s[0].setComponents(u-r,f-c,g-m,C-b).normalize(),s[1].setComponents(u+r,f+c,g+m,C+b).normalize(),s[2].setComponents(u+a,f+h,g+x,C+P).normalize(),s[3].setComponents(u-a,f-h,g-x,C-P).normalize(),i)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(u-l,f-d,g-p,C-y).normalize();else if(s[4].setComponents(u-l,f-d,g-p,C-y).normalize(),t===Di)s[5].setComponents(u+l,f+d,g+p,C+y).normalize();else if(t===hr)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);const t=Qm.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Zr.x=s.normal.x>0?e.max.x:e.min.x,Zr.y=s.normal.y>0?e.max.y:e.min.y,Zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jf extends Tn{constructor(e=[],t=Ns,i,s,o,r,a,l,u,c){super(e,t,i,s,o,r,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zs extends Tn{constructor(e,t,i,s,o,r,a,l,u){super(e,t,i,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mr extends Tn{constructor(e,t,i=Oi,s,o,r,a=En,l=En,u,c=ts,h=1){if(c!==ts&&c!==Ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,o,r,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class eg extends mr{constructor(e,t=Oi,i=Ns,s,o,r=En,a=En,l,u=ts){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,s,o,r,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class jf extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Hn extends cn{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],c=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,i,t,e,r,o,0),m("z","y","x",1,-1,i,t,-e,r,o,1),m("x","z","y",1,1,e,i,t,s,r,2),m("x","z","y",1,-1,e,i,-t,s,r,3),m("x","y","z",1,-1,e,t,i,s,o,4),m("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2));function m(x,p,g,b,P,y,C,R,B,S,_){const M=y/B,F=C/S,O=y/2,W=C/2,V=R/2,D=B+1,z=S+1;let E=0,N=0;const A=new X;for(let U=0;U<z;U++){const I=U*F-W;for(let ne=0;ne<D;ne++){const ae=ne*M-O;A[x]=ae*b,A[p]=I*P,A[g]=V,u.push(A.x,A.y,A.z),A[x]=0,A[p]=0,A[g]=R>0?1:-1,c.push(A.x,A.y,A.z),h.push(ne/B),h.push(1-U/S),E+=1}}for(let U=0;U<S;U++)for(let I=0;I<B;I++){const ne=d+I+D*U,ae=d+I+D*(U+1),fe=d+(I+1)+D*(U+1),Ce=d+(I+1)+D*U;l.push(ne,ae,Ce),l.push(ae,fe,Ce),N+=6}a.addGroup(f,N,_),f+=N,d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class $u extends cn{constructor(e=1,t=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,d=t,f=2*h+d,m=i*2+o,x=s+1,p=new X,g=new X;for(let b=0;b<=m;b++){let P=0,y=0,C=0,R=0;if(b<=i){const _=b/i,M=_*Math.PI/2;y=-c-e*Math.cos(M),C=e*Math.sin(M),R=-e*Math.cos(M),P=_*h}else if(b<=i+o){const _=(b-i)/o;y=-c+_*t,C=e,R=0,P=h+_*d}else{const _=(b-i-o)/i,M=_*Math.PI/2;y=c+e*Math.sin(M),C=e*Math.cos(M),R=e*Math.sin(M),P=h+d+_*h}const B=Math.max(0,Math.min(1,P/f));let S=0;b===0?S=.5/s:b===m&&(S=-.5/s);for(let _=0;_<=s;_++){const M=_/s,F=M*Math.PI*2,O=Math.sin(F),W=Math.cos(F);g.x=-C*W,g.y=y,g.z=C*O,a.push(g.x,g.y,g.z),p.set(-C*W,R,C*O),p.normalize(),l.push(p.x,p.y,p.z),u.push(M+S,B)}if(b>0){const _=(b-1)*x;for(let M=0;M<s;M++){const F=_+M,O=_+M+1,W=b*x+M,V=b*x+M+1;r.push(F,O,W),r.push(O,V,W)}}}this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $u(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Xu extends cn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],r=[],a=[],l=[],u=new X,c=new lt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=i+h/t*s;u.x=e*Math.cos(f),u.y=e*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wn extends cn{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const c=[],h=[],d=[],f=[];let m=0;const x=[],p=i/2;let g=0;b(),r===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(c),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function b(){const y=new X,C=new X;let R=0;const B=(t-e)/i;for(let S=0;S<=o;S++){const _=[],M=S/o,F=M*(t-e)+e;for(let O=0;O<=s;O++){const W=O/s,V=W*l+a,D=Math.sin(V),z=Math.cos(V);C.x=F*D,C.y=-M*i+p,C.z=F*z,h.push(C.x,C.y,C.z),y.set(D,B,z).normalize(),d.push(y.x,y.y,y.z),f.push(W,1-M),_.push(m++)}x.push(_)}for(let S=0;S<s;S++)for(let _=0;_<o;_++){const M=x[_][S],F=x[_+1][S],O=x[_+1][S+1],W=x[_][S+1];(e>0||_!==0)&&(c.push(M,F,W),R+=3),(t>0||_!==o-1)&&(c.push(F,O,W),R+=3)}u.addGroup(g,R,0),g+=R}function P(y){const C=m,R=new lt,B=new X;let S=0;const _=y===!0?e:t,M=y===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),m++;const F=m;for(let O=0;O<=s;O++){const V=O/s*l+a,D=Math.cos(V),z=Math.sin(V);B.x=_*z,B.y=p*M,B.z=_*D,h.push(B.x,B.y,B.z),d.push(0,M,0),R.x=D*.5+.5,R.y=z*.5*M+.5,f.push(R.x,R.y),m++}for(let O=0;O<s;O++){const W=C+O,V=F+O;y===!0?c.push(V,V+1,W):c.push(V+1,V,W),S+=3}u.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ya extends cn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const o=[],r=[];a(s),u(i),c(),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(o.slice(),3)),this.setAttribute("uv",new Ft(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const P=new X,y=new X,C=new X;for(let R=0;R<t.length;R+=3)f(t[R+0],P),f(t[R+1],y),f(t[R+2],C),l(P,y,C,b)}function l(b,P,y,C){const R=C+1,B=[];for(let S=0;S<=R;S++){B[S]=[];const _=b.clone().lerp(y,S/R),M=P.clone().lerp(y,S/R),F=R-S;for(let O=0;O<=F;O++)O===0&&S===R?B[S][O]=_:B[S][O]=_.clone().lerp(M,O/F)}for(let S=0;S<R;S++)for(let _=0;_<2*(R-S)-1;_++){const M=Math.floor(_/2);_%2===0?(d(B[S][M+1]),d(B[S+1][M]),d(B[S][M])):(d(B[S][M+1]),d(B[S+1][M+1]),d(B[S+1][M]))}}function u(b){const P=new X;for(let y=0;y<o.length;y+=3)P.x=o[y+0],P.y=o[y+1],P.z=o[y+2],P.normalize().multiplyScalar(b),o[y+0]=P.x,o[y+1]=P.y,o[y+2]=P.z}function c(){const b=new X;for(let P=0;P<o.length;P+=3){b.x=o[P+0],b.y=o[P+1],b.z=o[P+2];const y=p(b)/2/Math.PI+.5,C=g(b)/Math.PI+.5;r.push(y,1-C)}m(),h()}function h(){for(let b=0;b<r.length;b+=6){const P=r[b+0],y=r[b+2],C=r[b+4],R=Math.max(P,y,C),B=Math.min(P,y,C);R>.9&&B<.1&&(P<.2&&(r[b+0]+=1),y<.2&&(r[b+2]+=1),C<.2&&(r[b+4]+=1))}}function d(b){o.push(b.x,b.y,b.z)}function f(b,P){const y=b*3;P.x=e[y+0],P.y=e[y+1],P.z=e[y+2]}function m(){const b=new X,P=new X,y=new X,C=new X,R=new lt,B=new lt,S=new lt;for(let _=0,M=0;_<o.length;_+=9,M+=6){b.set(o[_+0],o[_+1],o[_+2]),P.set(o[_+3],o[_+4],o[_+5]),y.set(o[_+6],o[_+7],o[_+8]),R.set(r[M+0],r[M+1]),B.set(r[M+2],r[M+3]),S.set(r[M+4],r[M+5]),C.copy(b).add(P).add(y).divideScalar(3);const F=p(C);x(R,M+0,b,F),x(B,M+2,P,F),x(S,M+4,y,F)}}function x(b,P,y,C){C<0&&b.x===1&&(r[P]=b.x-1),y.x===0&&y.z===0&&(r[P]=C/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.vertices,e.indices,e.radius,e.detail)}}class qu extends Ya{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qu(e.radius,e.detail)}}class Yu extends Ya{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yu(e.radius,e.detail)}}class Fi extends cn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,h=e/a,d=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<c;g++){const b=g*d-r;for(let P=0;P<u;P++){const y=P*h-o;m.push(y,-b,0),x.push(0,0,1),p.push(P/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){const P=b+u*g,y=b+u*(g+1),C=b+1+u*(g+1),R=b+1+u*g;f.push(P,y,R),f.push(y,C,R)}this.setIndex(f),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ku extends cn{constructor(e=.5,t=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let h=e;const d=(t-e)/s,f=new X,m=new lt;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){const g=o+p/i*r;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),u.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,c.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){const p=x*(i+1);for(let g=0;g<i;g++){const b=g+p,P=b,y=b+i+1,C=b+i+2,R=b+1;a.push(P,y,R),a.push(y,C,R)}}this.setIndex(a),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ku(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ri extends cn{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let u=0;const c=[],h=new X,d=new X,f=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){const b=[],P=g/i,y=r+P*a,C=e*Math.cos(y),R=Math.sqrt(e*e-C*C);let B=0;g===0&&r===0?B=.5/t:g===i&&l===Math.PI&&(B=-.5/t);for(let S=0;S<=t;S++){const _=S/t,M=s+_*o;h.x=-R*Math.cos(M),h.y=C,h.z=R*Math.sin(M),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(_+B,1-P),b.push(u++)}c.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){const P=c[g][b+1],y=c[g][b],C=c[g+1][b],R=c[g+1][b+1];(g!==0||r>0)&&f.push(P,y,R),(g!==i-1||l<Math.PI)&&f.push(y,C,R)}this.setIndex(f),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pi extends cn{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],h=[],d=new X,f=new X,m=new X;for(let x=0;x<=i;x++){const p=r+x/i*a;for(let g=0;g<=s;g++){const b=g/s*o;f.x=(e+t*Math.cos(p))*Math.cos(b),f.y=(e+t*Math.cos(p))*Math.sin(b),f.z=t*Math.sin(p),u.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),m.subVectors(f,d).normalize(),c.push(m.x,m.y,m.z),h.push(g/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){const g=(s+1)*x+p-1,b=(s+1)*(x-1)+p-1,P=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(g,b,y),l.push(b,P,y)}this.setIndex(l),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class tg extends cn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new X,o=new X;if(e.index!==null){const r=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const h=l[u],d=h.start,f=h.count;for(let m=d,x=d+f;m<x;m+=3)for(let p=0;p<3;p++){const g=a.getX(m+p),b=a.getX(m+(p+1)%3);s.fromBufferAttribute(r,g),o.fromBufferAttribute(r,b),Wd(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}}else{const r=e.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,h=3*a+(u+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,h),Wd(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}this.setAttribute("position",new Ft(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Wd(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function wo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if($d(s))s.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if($d(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();e[t][i]=o}else e[t][i]=s.slice();else e[t][i]=s}}return e}function kn(n){const e={};for(let t=0;t<n.length;t++){const i=wo(n[t]);for(const s in i)e[s]=i[s]}return e}function $d(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ng(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}const Fs={clone:wo,merge:kn};var ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends Ao{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=ng(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ep extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class yi extends Ao{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=su,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class og extends Ao{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rg extends Ao{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ul={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Xd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Xd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Xd(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ag{constructor(e,t,i){const s=this;let o=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,o===!1&&s.onStart!==void 0&&s.onStart(c,r,a),o=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){const h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){const f=u[h],m=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const lg=new ag;class Zu{constructor(e){this.manager=e!==void 0?e:lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Zu.DEFAULT_MATERIAL_NAME="__DEFAULT";const oo=new WeakMap;class cg extends Zu{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=Ul.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0);else{let h=oo.get(r);h===void 0&&(h=[],oo.set(r,h)),h.push({onLoad:t,onError:s})}return r}const a=fr("img");function l(){c(),t&&t(this);const h=oo.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}oo.delete(this),o.manager.itemEnd(e)}function u(h){c(),s&&s(h),Ul.remove(`image:${e}`);const d=oo.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(h)}oo.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ul.add(`image:${e}`,a),o.manager.itemStart(e),a.src=e,a}}class ug extends Zu{constructor(e){super(e)}load(e,t,i,s){const o=new Tn,r=new cg(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},i,s),o}}class Ka extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class dg extends Ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Nl=new jt,qd=new X,Yd=new X;class Ju{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wu,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(qd),Yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Nl,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,u=s?s.y/o.y:0;e.coordinateSystem===hr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Jr=new X,jr=new To,bi=new X;let tp=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jr,jr,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,jr,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Jr,jr,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,jr,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const fs=new X,Kd=new lt,Zd=new lt;class Xn extends tp{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Kd,Zd),t.subVectors(Zd,Kd)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(nr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class hg extends Ju{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=bo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class np extends Ka{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new hg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class fg extends Ju{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}}class Za extends Ka{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ja extends tp{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pg extends Ju{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jd extends Ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new pg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class mg extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const ro=-90,ao=1;class gg extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xn(ro,ao,e,t);s.layers=this.layers,this.add(s);const o=new Xn(ro,ao,e,t);o.layers=this.layers,this.add(o);const r=new Xn(ro,ao,e,t);r.layers=this.layers,this.add(r);const a=new Xn(ro,ao,e,t);a.layers=this.layers,this.add(a);const l=new Xn(ro,ao,e,t);l.layers=this.layers,this.add(l);const u=new Xn(ro,ao,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(const u of t)this.remove(u);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class vg extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class _g{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=xg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function xg(){this._document.hidden===!1&&this.reset()}class ou extends Yf{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const jd=new jt;class yg{constructor(e,t,i=0,s=1/0){this.ray=new Zf(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Vu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jd),this}intersectObject(e,t=!0,i=[]){return ru(e,this,i,t),i.sort(Qd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,o=e.length;s<o;s++)ru(e[s],this,i,t);return i.sort(Qd),i}}function Qd(n,e){return n.distance-e.distance}function ru(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)ru(o[r],e,t,!0)}}class ip{static{ip.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=s,this}}const eh=new X,Qr=new X,lo=new X,co=new X,Ol=new X,Mg=new X,Sg=new X;class bg{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){eh.subVectors(e,this.start),Qr.subVectors(this.end,this.start);const i=Qr.dot(Qr);if(i===0)return 0;let o=Qr.dot(eh)/i;return t&&(o=bt(o,0,1)),o}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Mg,i=Sg){const s=10000000000000001e-32;let o,r;const a=this.start,l=e.start,u=this.end,c=e.end;lo.subVectors(u,a),co.subVectors(c,l),Ol.subVectors(a,l);const h=lo.dot(lo),d=co.dot(co),f=co.dot(Ol);if(h<=s&&d<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(h<=s)o=0,r=f/d,r=bt(r,0,1);else{const m=lo.dot(Ol);if(d<=s)r=0,o=bt(-m/h,0,1);else{const x=lo.dot(co),p=h*d-x*x;p!==0?o=bt((x*f-m*d)/p,0,1):o=0,r=(x*o+f)/d,r<0?(r=0,o=bt(-m/h,0,1)):r>1&&(r=1,o=bt((x-m)/h,0,1))}}return t.copy(a).addScaledVector(lo,o),i.copy(l).addScaledVector(co,r),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function th(n,e,t,i){const s=wg(i);switch(t){case Bf:return n*e;case Hf:return n*e/s.components*s.byteLength;case Ou:return n*e/s.components*s.byteLength;case Os:return n*e*2/s.components*s.byteLength;case Fu:return n*e*2/s.components*s.byteLength;case zf:return n*e*3/s.components*s.byteLength;case vi:return n*e*4/s.components*s.byteLength;case ku:return n*e*4/s.components*s.byteLength;case xa:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Lc:return Math.max(n,16)*Math.max(e,8)/4;case Cc:case Pc:return Math.max(n,8)*Math.max(e,8)/2;case Dc:case Ic:case Nc:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uc:case La:case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case jc:case Qc:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Da:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wg(n){switch(n){case ti:case Nf:return{byteLength:1,components:1};case ur:case Of:case Un:return{byteLength:2,components:1};case Uu:case Nu:return{byteLength:2,components:4};case Oi:case Iu:case Li:return{byteLength:4,components:1};case Ff:case kf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tu}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sp(){let n=null,e=!1,t=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),t(o,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Eg(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const x=h[f];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,zg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kg=`#define PI 3.141592653589793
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
} // validated`,Zg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sv=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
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
}`,pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_v=`#ifdef USE_ENVMAP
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
#endif`,xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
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
#endif`,wv=`uniform sampler2D dfgLUT;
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
}`,Ev=`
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Av=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ov=`#if defined( USE_POINTS_UV )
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
#endif`,Fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`#ifdef USE_MORPHTARGETS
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
#endif`,Vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$v=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kv=`#ifdef USE_NORMALMAP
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
#endif`,Zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d_=`float getShadowMask() {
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
}`,h_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,p_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`#include <common>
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
}`,I_=`#if DEPTH_PACKING == 3200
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
}`,U_=`#define DISTANCE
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
}`,N_=`#define DISTANCE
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`uniform float scale;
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
}`,B_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,V_=`#define LAMBERT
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
}`,W_=`#define MATCAP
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
}`,$_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,K_=`#define PHONG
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
}`,Z_=`#define STANDARD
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
}`,J_=`#define STANDARD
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
}`,j_=`#define TOON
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
}`,Q_=`#define TOON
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
}`,e1=`uniform float size;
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 color;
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
}`,s1=`uniform float rotation;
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
}`,o1=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Tg,alphahash_pars_fragment:Ag,alphamap_fragment:Cg,alphamap_pars_fragment:Rg,alphatest_fragment:Pg,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Ig,batching_pars_vertex:Ug,batching_vertex:Ng,begin_vertex:Og,beginnormal_vertex:Fg,bsdfs:kg,iridescence_fragment:Bg,bumpmap_pars_fragment:zg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Wg,color_fragment:$g,color_pars_fragment:Xg,color_pars_vertex:qg,color_vertex:Yg,common:Kg,cube_uv_reflection_fragment:Zg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:ev,emissivemap_pars_fragment:tv,colorspace_fragment:nv,colorspace_pars_fragment:iv,envmap_fragment:sv,envmap_common_pars_fragment:ov,envmap_pars_fragment:rv,envmap_pars_vertex:av,envmap_physical_pars_fragment:_v,envmap_vertex:lv,fog_vertex:cv,fog_pars_vertex:uv,fog_fragment:dv,fog_pars_fragment:hv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:pv,lights_lambert_fragment:mv,lights_lambert_pars_fragment:gv,lights_pars_begin:vv,lights_toon_fragment:xv,lights_toon_pars_fragment:yv,lights_phong_fragment:Mv,lights_phong_pars_fragment:Sv,lights_physical_fragment:bv,lights_physical_pars_fragment:wv,lights_fragment_begin:Ev,lights_fragment_maps:Tv,lights_fragment_end:Av,lightprobes_pars_fragment:Cv,logdepthbuf_fragment:Rv,logdepthbuf_pars_fragment:Pv,logdepthbuf_pars_vertex:Lv,logdepthbuf_vertex:Dv,map_fragment:Iv,map_pars_fragment:Uv,map_particle_fragment:Nv,map_particle_pars_fragment:Ov,metalnessmap_fragment:Fv,metalnessmap_pars_fragment:kv,morphinstance_vertex:Bv,morphcolor_vertex:zv,morphnormal_vertex:Hv,morphtarget_pars_vertex:Gv,morphtarget_vertex:Vv,normal_fragment_begin:Wv,normal_fragment_maps:$v,normal_pars_fragment:Xv,normal_pars_vertex:qv,normal_vertex:Yv,normalmap_pars_fragment:Kv,clearcoat_normal_fragment_begin:Zv,clearcoat_normal_fragment_maps:Jv,clearcoat_pars_fragment:jv,iridescence_pars_fragment:Qv,opaque_fragment:e_,packing:t_,premultiplied_alpha_fragment:n_,project_vertex:i_,dithering_fragment:s_,dithering_pars_fragment:o_,roughnessmap_fragment:r_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:c_,shadowmap_vertex:u_,shadowmask_pars_fragment:d_,skinbase_vertex:h_,skinning_pars_vertex:f_,skinning_vertex:p_,skinnormal_vertex:m_,specularmap_fragment:g_,specularmap_pars_fragment:v_,tonemapping_fragment:__,tonemapping_pars_fragment:x_,transmission_fragment:y_,transmission_pars_fragment:M_,uv_pars_fragment:S_,uv_pars_vertex:b_,uv_vertex:w_,worldpos_vertex:E_,background_vert:T_,background_frag:A_,backgroundCube_vert:C_,backgroundCube_frag:R_,cube_vert:P_,cube_frag:L_,depth_vert:D_,depth_frag:I_,distance_vert:U_,distance_frag:N_,equirect_vert:O_,equirect_frag:F_,linedashed_vert:k_,linedashed_frag:B_,meshbasic_vert:z_,meshbasic_frag:H_,meshlambert_vert:G_,meshlambert_frag:V_,meshmatcap_vert:W_,meshmatcap_frag:$_,meshnormal_vert:X_,meshnormal_frag:q_,meshphong_vert:Y_,meshphong_frag:K_,meshphysical_vert:Z_,meshphysical_frag:J_,meshtoon_vert:j_,meshtoon_frag:Q_,points_vert:e1,points_frag:t1,shadow_vert:n1,shadow_frag:i1,sprite_vert:s1,sprite_frag:o1},Xe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},qn={basic:{uniforms:kn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:kn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:kn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:kn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:kn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:kn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:kn([Xe.points,Xe.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:kn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:kn([Xe.common,Xe.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:kn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:kn([Xe.sprite,Xe.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:kn([Xe.common,Xe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:kn([Xe.lights,Xe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};qn.physical={uniforms:kn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};const ea={r:0,b:0,g:0},r1=new jt,op=new Mt;op.set(-1,0,0,0,1,0,0,0,1);function a1(n,e,t,i,s,o){const r=new Qe(0);let a=s===!0?0:1,l,u,c=null,h=0,d=null;function f(b){let P=b.isScene===!0?b.background:null;if(P&&P.isTexture){const y=b.backgroundBlurriness>0;P=e.get(P,y)}return P}function m(b){let P=!1;const y=f(b);y===null?p(r,a):y&&y.isColor&&(p(y,1),P=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,P){const y=f(P);y&&(y.isCubeTexture||y.mapping===qa)?(u===void 0&&(u=new ft(new Hn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:wo(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,R,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(r1.makeRotationFromEuler(P.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(op),u.material.toneMapped=Ut.getTransfer(y.colorSpace)!==$t,(c!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ft(new Fi(2,2),new pn({name:"BackgroundMaterial",uniforms:wo(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(y.colorSpace)!==$t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,P){b.getRGB(ea,Qf(n)),t.buffers.color.setClear(ea.r,ea.g,ea.b,P,o)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,P=1){r.set(b),a=P,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(r,a)},render:m,addToRenderList:x,dispose:g}}function l1(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(F,O,W,V,D){let z=!1;const E=h(F,V,W,O);o!==E&&(o=E,u(o.object)),z=f(F,V,W,D),z&&m(F,V,W,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,y(F,O,W,V),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function u(F){return n.bindVertexArray(F)}function c(F){return n.deleteVertexArray(F)}function h(F,O,W,V){const D=V.wireframe===!0;let z=i[O.id];z===void 0&&(z={},i[O.id]=z);const E=F.isInstancedMesh===!0?F.id:0;let N=z[E];N===void 0&&(N={},z[E]=N);let A=N[W.id];A===void 0&&(A={},N[W.id]=A);let U=A[D];return U===void 0&&(U=d(l()),A[D]=U),U}function d(F){const O=[],W=[],V=[];for(let D=0;D<t;D++)O[D]=0,W[D]=0,V[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:V,object:F,attributes:{},index:null}}function f(F,O,W,V){const D=o.attributes,z=O.attributes;let E=0;const N=W.getAttributes();for(const A in N)if(N[A].location>=0){const I=D[A];let ne=z[A];if(ne===void 0&&(A==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),A==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor)),I===void 0||I.attribute!==ne||ne&&I.data!==ne.data)return!0;E++}return o.attributesNum!==E||o.index!==V}function m(F,O,W,V){const D={},z=O.attributes;let E=0;const N=W.getAttributes();for(const A in N)if(N[A].location>=0){let I=z[A];I===void 0&&(A==="instanceMatrix"&&F.instanceMatrix&&(I=F.instanceMatrix),A==="instanceColor"&&F.instanceColor&&(I=F.instanceColor));const ne={};ne.attribute=I,I&&I.data&&(ne.data=I.data),D[A]=ne,E++}o.attributes=D,o.attributesNum=E,o.index=V}function x(){const F=o.newAttributes;for(let O=0,W=F.length;O<W;O++)F[O]=0}function p(F){g(F,0)}function g(F,O){const W=o.newAttributes,V=o.enabledAttributes,D=o.attributeDivisors;W[F]=1,V[F]===0&&(n.enableVertexAttribArray(F),V[F]=1),D[F]!==O&&(n.vertexAttribDivisor(F,O),D[F]=O)}function b(){const F=o.newAttributes,O=o.enabledAttributes;for(let W=0,V=O.length;W<V;W++)O[W]!==F[W]&&(n.disableVertexAttribArray(W),O[W]=0)}function P(F,O,W,V,D,z,E){E===!0?n.vertexAttribIPointer(F,O,W,D,z):n.vertexAttribPointer(F,O,W,V,D,z)}function y(F,O,W,V){x();const D=V.attributes,z=W.getAttributes(),E=O.defaultAttributeValues;for(const N in z){const A=z[N];if(A.location>=0){let U=D[N];if(U===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(U=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(U=F.instanceColor)),U!==void 0){const I=U.normalized,ne=U.itemSize,ae=e.get(U);if(ae===void 0)continue;const fe=ae.buffer,Ce=ae.type,Ye=ae.bytesPerElement,Y=Ce===n.INT||Ce===n.UNSIGNED_INT||U.gpuType===Iu;if(U.isInterleavedBufferAttribute){const te=U.data,Ae=te.stride,Ze=U.offset;if(te.isInstancedInterleavedBuffer){for(let Oe=0;Oe<A.locationSize;Oe++)g(A.location+Oe,te.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Oe=0;Oe<A.locationSize;Oe++)p(A.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Oe=0;Oe<A.locationSize;Oe++)P(A.location+Oe,ne/A.locationSize,Ce,I,Ae*Ye,(Ze+ne/A.locationSize*Oe)*Ye,Y)}else{if(U.isInstancedBufferAttribute){for(let te=0;te<A.locationSize;te++)g(A.location+te,U.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let te=0;te<A.locationSize;te++)p(A.location+te);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let te=0;te<A.locationSize;te++)P(A.location+te,ne/A.locationSize,Ce,I,ne*Ye,ne/A.locationSize*te*Ye,Y)}}else if(E!==void 0){const I=E[N];if(I!==void 0)switch(I.length){case 2:n.vertexAttrib2fv(A.location,I);break;case 3:n.vertexAttrib3fv(A.location,I);break;case 4:n.vertexAttrib4fv(A.location,I);break;default:n.vertexAttrib1fv(A.location,I)}}}}b()}function C(){_();for(const F in i){const O=i[F];for(const W in O){const V=O[W];for(const D in V){const z=V[D];for(const E in z)c(z[E].object),delete z[E];delete V[D]}}delete i[F]}}function R(F){if(i[F.id]===void 0)return;const O=i[F.id];for(const W in O){const V=O[W];for(const D in V){const z=V[D];for(const E in z)c(z[E].object),delete z[E];delete V[D]}}delete i[F.id]}function B(F){for(const O in i){const W=i[O];for(const V in W){const D=W[V];if(D[F.id]===void 0)continue;const z=D[F.id];for(const E in z)c(z[E].object),delete z[E];delete D[F.id]}}}function S(F){for(const O in i){const W=i[O],V=F.isInstancedMesh===!0?F.id:0,D=W[V];if(D!==void 0){for(const z in D){const E=D[z];for(const N in E)c(E[N].object),delete E[N];delete D[z]}delete W[V],Object.keys(W).length===0&&delete i[O]}}}function _(){M(),r=!0,o!==s&&(o=s,u(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:_,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:S,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function c1(n,e,t){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];t.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function u1(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(B){return!(B!==vi&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const S=B===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==ti&&B!==Li&&!S&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(B){if(B==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(vt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:y,maxSamples:C,samples:R}}function d1(n){const e=this;let t=null,i=0,s=!1,o=!1;const r=new ms,a=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||o&&!p)o?c(null):u();else{const b=o?0:i,P=b*4;let y=g.clippingState||null;l.value=y,y=c(m,d,P,f);for(let C=0;C!==P;++C)y[C]=t[C];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,f,m){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let P=0,y=f;P!==x;++P,y+=4)r.copy(h[P]).applyMatrix4(b,a),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}const _o=4,h1=6,f1=20,p1=256,Ho=new Ja,nh=new Qe;let Fl=null,kl=0,Bl=0,zl=!1;const m1=new X,Ts=new X;class ih{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,o={}){const{size:r=256,position:a=m1}=o;Fl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,kl,Bl),this._renderer.xr.enabled=zl,e.scissorTest=!1,uo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===So?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Un,format:vi,colorSpace:Ia,depthBuffer:!1},s=sh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sh(e,t,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=g1(o)),this._blurMaterial=_1(o,e,t),this._ggxMaterial=v1(o,e,t)}return s}_compileMaterial(e){const t=new ft(new cn,e);this._renderer.compile(t,Ho)}_sceneToCubeUV(e,t,i,s,o){const l=new Xn(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(nh),h.toneMapping=Ni,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new Hn,new li({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,p=x.material;let g=!1;const b=e.background;b?b.isColor&&(p.color.copy(b),e.background=null,g=!0):(p.color.copy(nh),g=!0);for(let P=0;P<6;P++){const y=P%3;y===0?(l.up.set(0,u[P],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[P],o.y,o.z)):y===1?(l.up.set(0,0,u[P]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[P],o.z)):(l.up.set(0,u[P],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[P]));const C=this._cubeSize;uo(s,y*C,P>2?C:0,C,C),h.setRenderTarget(s),g&&h.render(x,l),h.render(e,l)}h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ns||e.mapping===So;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;uo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Ho)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),h=Math.sqrt(u*u-c*c),d=u*1.25,f=h*d,{_lodMax:m}=this,x=this._sizeLods[i],p=3*x*(i>m-_o?i-m+_o:0),g=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,uo(o,p,g,3*x,2*x),s.setRenderTarget(o),s.render(a,Ho),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=m-i,uo(e,p,g,3*x,2*x),s.setRenderTarget(e),s.render(a,Ho)}_blur(e,t,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,o,t,i,r),this._blurPass(o,e,i,i,r)}_blurPass(e,t,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=e.texture,u.sigma.value=o,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],h=3*c*(s>this._lodMax-_o?s-this._lodMax+_o:0),d=4*(this._cubeSize-c);uo(t,h,d,3*c,2*c),r.setRenderTarget(t),r.render(l,Ho)}}function g1(n){const e=[],t=[];let i=n;const s=n-_o+1+h1;for(let o=0;o<s;o++){const r=Math.pow(2,i);e.push(r);const a=1/(r-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],h=6,d=6,f=3,m=new Float32Array(f*d*h),x=new Float32Array(f*d*h);for(let g=0;g<h;g++){const b=g%3*2/3-1,P=g>2?0:-1,y=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];m.set(y,f*d*g);for(let C=0;C<d;C++){const R=c[C*2]*2-1,B=c[C*2+1]*2-1;g===0?Ts.set(1,B,R):g===1?Ts.set(-R,1,-B):g===2?Ts.set(-R,B,1):g===3?Ts.set(-1,B,-R):g===4?Ts.set(-R,-1,B):Ts.set(R,B,-1),Ts.toArray(x,(g*d+C)*f)}}const p=new cn;p.setAttribute("position",new Kn(m,f)),p.setAttribute("outputDirection",new Kn(x,f)),t.push(new ft(p,null)),i>_o&&i--}return{lodMeshes:t,sizeLods:e}}function sh(n,e,t){const i=new An(n,e,t);return i.texture.mapping=qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function v1(n,e,t){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:p1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ja(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function _1(n,e,t){return new pn({name:"SphericalGaussianBlur",defines:{SAMPLES:f1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ja(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function oh(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function rh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function ja(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class rp extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Jf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),o=new pn({name:"CubemapFromEquirect",uniforms:wo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Ui});o.uniforms.tEquirect.value=t;const r=new ft(s,o),a=t.minFilter;return t.minFilter===Ls&&(t.minFilter=Mn),new gg(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}}function x1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===cl||f===ul)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const x=new rp(m.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",u),a(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,m=f===cl||f===ul,x=f===Ns||f===So;if(m||x){let p=t.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new ih(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const b=d.image;return m&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new ih(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,f){return f===cl?d.mapping=Ns:f===ul&&(d.mapping=So),d}function l(d){let f=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function u(d){const f=d.target;f.removeEventListener("dispose",u);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function y1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&yo("WebGLRenderer: "+i+" extension not supported."),s}}}function M1(n,e,t,i){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(e.remove(f),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,m=h.attributes.position;let x=0;if(m===void 0)return;if(f!==null){const b=f.array;x=f.version;for(let P=0,y=b.length;P<y;P+=3){const C=b[P+0],R=b[P+1],B=b[P+2];d.push(C,R,R,B,B,C)}}else{const b=m.array;x=m.version;for(let P=0,y=b.length/3-1;P<y;P+=3){const C=P+0,R=P+1,B=P+2;d.push(C,R,R,B,B,C)}}const p=new(m.count>=65535?qf:Xf)(d,1);p.version=x;const g=o.get(h);g&&e.remove(g),o.set(h,p)}function c(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function S1(n,e,t){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*r),t.update(d,i,1)}function u(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,o,h*r,f),t.update(d,i,f))}function c(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function b1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:Bt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function w1(n,e,t){const i=new WeakMap,s=new Kt;function o(r,a,l){const u=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let _=function(){B.dispose(),i.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let P=0;f===!0&&(P=1),m===!0&&(P=2),x===!0&&(P=3);let y=a.attributes.position.count*P,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const R=new Float32Array(y*C*4*h),B=new Wf(R,y,C,h);B.type=Li,B.needsUpdate=!0;const S=P*4;for(let M=0;M<h;M++){const F=p[M],O=g[M],W=b[M],V=y*C*4*M;for(let D=0;D<F.count;D++){const z=D*S;f===!0&&(s.fromBufferAttribute(F,D),R[V+z+0]=s.x,R[V+z+1]=s.y,R[V+z+2]=s.z,R[V+z+3]=0),m===!0&&(s.fromBufferAttribute(O,D),R[V+z+4]=s.x,R[V+z+5]=s.y,R[V+z+6]=s.z,R[V+z+7]=0),x===!0&&(s.fromBufferAttribute(W,D),R[V+z+8]=s.x,R[V+z+9]=s.y,R[V+z+10]=s.z,R[V+z+11]=W.itemSize===4?s.w:1)}}d={count:h,texture:B,size:new lt(y,C)},i.set(a,d),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<u.length;x++)f+=u[x];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function E1(n,e,t,i,s){let o=new WeakMap;function r(u){const c=s.render.frame,h=u.geometry,d=e.get(u,h);if(o.get(d)!==c&&(e.update(d),o.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return d}function a(){o=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const T1={[Au]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[Xa]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Du]:"NEUTRAL_TONE_MAPPING",[Pu]:"CUSTOM_TONE_MAPPING"};function A1(n,e,t,i,s,o){const r=new An(e,t,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new cn;u.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ft([0,2,0,0,2,0],2));const c=new ep({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ft(u,c),d=new Ja(-1,1,1,-1,0,1);let f=null,m=null,x=!1,p,g=null,b=[],P=!1;this.setSize=function(y,C){r.setSize(y,C),a!==null&&a.setSize(y,C),l!==null&&l.setSize(y,C);for(let R=0;R<b.length;R++){const B=b[R];B.setSize&&B.setSize(y,C)}},this.setEffects=function(y){b=y,P=b.length>0&&b[0].isRenderPass===!0;const C=r.width,R=r.height;b.length>0&&a===null&&(a=new An(C,R,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new An(C,R,{type:Un,depthBuffer:!1,stencilBuffer:!1}));for(let B=0;B<b.length;B++){const S=b[B];S.setSize&&S.setSize(C,R)}},this.begin=function(y,C){if(x||y.toneMapping===Ni&&b.length===0)return!1;if(g=C,C!==null){const R=C.width,B=C.height;(r.width!==R||r.height!==B)&&this.setSize(R,B)}return P===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=Ni,!0},this.hasRenderPass=function(){return P},this.end=function(y,C){y.toneMapping=p,x=!0;let R=r,B=a;for(let S=0;S<b.length;S++){const _=b[S];_.enabled!==!1&&(_.render(y,B,R,C),_.needsSwap!==!1&&(R=B,B=B===a?l:a))}if(f!==y.outputColorSpace||m!==y.toneMapping){f=y.outputColorSpace,m=y.toneMapping,c.defines={},Ut.getTransfer(f)===$t&&(c.defines.SRGB_TRANSFER="");const S=T1[m];S&&(c.defines[S]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(g),y.render(h,d),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const ap=new Tn,au=new mr(1,1),lp=new Wf,cp=new Om,up=new Jf,ah=[],lh=[],ch=new Float32Array(16),uh=new Float32Array(9),dh=new Float32Array(4);function Co(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let o=ah[s];if(o===void 0&&(o=new Float32Array(s),ah[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function _n(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qa(n,e){let t=lh[e];t===void 0&&(t=new Int32Array(e),lh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function C1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function R1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),_n(t,e)}}function P1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),_n(t,e)}}function L1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),_n(t,e)}}function D1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;dh.set(i),n.uniformMatrix2fv(this.addr,!1,dh),_n(t,i)}}function I1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;uh.set(i),n.uniformMatrix3fv(this.addr,!1,uh),_n(t,i)}}function U1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,i))return;ch.set(i),n.uniformMatrix4fv(this.addr,!1,ch),_n(t,i)}}function N1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function O1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),_n(t,e)}}function F1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),_n(t,e)}}function k1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),_n(t,e)}}function B1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function z1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),_n(t,e)}}function H1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),_n(t,e)}}function G1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),_n(t,e)}}function V1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(au.compareFunction=t.isReversedDepthBuffer()?zu:Bu,o=au):o=ap,t.setTexture2D(e||o,s)}function W1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cp,s)}function $1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||up,s)}function X1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lp,s)}function q1(n){switch(n){case 5126:return C1;case 35664:return R1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return I1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return O1;case 35668:case 35672:return F1;case 35669:case 35673:return k1;case 5125:return B1;case 36294:return z1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return X1}}function Y1(n,e){n.uniform1fv(this.addr,e)}function K1(n,e){const t=Co(e,this.size,2);n.uniform2fv(this.addr,t)}function Z1(n,e){const t=Co(e,this.size,3);n.uniform3fv(this.addr,t)}function J1(n,e){const t=Co(e,this.size,4);n.uniform4fv(this.addr,t)}function j1(n,e){const t=Co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Q1(n,e){const t=Co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ex(n,e){const t=Co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tx(n,e){n.uniform1iv(this.addr,e)}function nx(n,e){n.uniform2iv(this.addr,e)}function ix(n,e){n.uniform3iv(this.addr,e)}function sx(n,e){n.uniform4iv(this.addr,e)}function ox(n,e){n.uniform1uiv(this.addr,e)}function rx(n,e){n.uniform2uiv(this.addr,e)}function ax(n,e){n.uniform3uiv(this.addr,e)}function lx(n,e){n.uniform4uiv(this.addr,e)}function cx(n,e,t){const i=this.cache,s=e.length,o=Qa(t,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=au:r=ap;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||r,o[a])}function ux(n,e,t){const i=this.cache,s=e.length,o=Qa(t,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||cp,o[r])}function dx(n,e,t){const i=this.cache,s=e.length,o=Qa(t,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||up,o[r])}function hx(n,e,t){const i=this.cache,s=e.length,o=Qa(t,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||lp,o[r])}function fx(n){switch(n){case 5126:return Y1;case 35664:return K1;case 35665:return Z1;case 35666:return J1;case 35674:return j1;case 35675:return Q1;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return ox;case 36294:return rx;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return hx}}class px{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=q1(t.type)}}class mx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fx(t.type)}}class gx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],i)}}}const Hl=/(\w+)(\])?(\[|\.)?/g;function hh(n,e){n.seq.push(e),n.map[e.id]=e}function vx(n,e,t){const i=n.name,s=i.length;for(Hl.lastIndex=0;;){const o=Hl.exec(i),r=Hl.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){hh(t,u===void 0?new px(a,n,e):new mx(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new gx(a),hh(t,h)),t=h}}}class ba{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);vx(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function fh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const _x=37297;let xx=0;function yx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}const ph=new Mt;function Mx(n){Ut._getMatrix(ph,Ut.workingColorSpace,n);const e=`mat3( ${ph.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(n)){case Ua:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+yx(n.getShaderSource(e),a)}else return o}function Sx(n,e){const t=Mx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const bx={[Au]:"Linear",[Cu]:"Reinhard",[Ru]:"Cineon",[Xa]:"ACESFilmic",[Lu]:"AgX",[Du]:"Neutral",[Pu]:"Custom"};function wx(n,e){const t=bx[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ta=new X;function Ex(){Ut.getLuminanceCoefficients(ta);const n=ta.x.toFixed(4),e=ta.y.toFixed(4),t=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function Ax(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(e,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Jo(n){return n!==""}function gh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(n){return n.replace(Rx,Lx)}const Px=new Map;function Lx(n,e){let t=Tt[e];if(t===void 0){const i=Px.get(e);if(i!==void 0)t=Tt[i],vt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return lu(t)}const Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(n){return n.replace(Dx,Ix)}function Ix(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function xh(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Ux={[er]:"SHADOWMAP_TYPE_PCF",[Zo]:"SHADOWMAP_TYPE_VSM"};function Nx(n){return Ux[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ox={[Ns]:"ENVMAP_TYPE_CUBE",[So]:"ENVMAP_TYPE_CUBE",[qa]:"ENVMAP_TYPE_CUBE_UV"};function Fx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Ox[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const kx={[So]:"ENVMAP_MODE_REFRACTION"};function Bx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":kx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const zx={[If]:"ENVMAP_BLENDING_MULTIPLY",[Q0]:"ENVMAP_BLENDING_MIX",[em]:"ENVMAP_BLENDING_ADD"};function Hx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":zx[n.combine]||"ENVMAP_BLENDING_NONE"}function Gx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Vx(n,e,t,i){const s=n.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=Nx(t),u=Fx(t),c=Bx(t),h=Hx(t),d=Gx(t),f=Tx(t),m=Ax(o),x=s.createProgram();let p,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Jo).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Jo).join(`
`),g.length>0&&(g+=`
`)):(p=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),g=[xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?wx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Sx("linearToOutputTexel",t.outputColorSpace),Ex(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),r=lu(r),r=gh(r,t),r=vh(r,t),a=lu(a),a=gh(a,t),a=vh(a,t),r=_h(r),a=_h(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const P=b+p+r,y=b+g+a,C=fh(s,s.VERTEX_SHADER,P),R=fh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function B(F){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(C)||"",V=s.getShaderInfoLog(R)||"",D=O.trim(),z=W.trim(),E=V.trim();let N=!0,A=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,R);else{const U=mh(s,C,"vertex"),I=mh(s,R,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+U+`
`+I)}else D!==""?vt("WebGLProgram: Program Info Log:",D):(z===""||E==="")&&(A=!1);A&&(F.diagnostics={runnable:N,programLog:D,vertexShader:{log:z,prefix:p},fragmentShader:{log:E,prefix:g}})}s.deleteShader(C),s.deleteShader(R),S=new ba(s,x),_=Cx(s,x)}let S;this.getUniforms=function(){return S===void 0&&B(this),S};let _;this.getAttributes=function(){return _===void 0&&B(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,_x)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=R,this}let Wx=0;class $x{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Xx(e),t.set(e,i)),i}}class Xx{constructor(e){this.id=Wx++,this.code=e,this.usedTimes=0}}function qx(n){return n===Os||n===La||n===Da}function Yx(n,e,t,i,s,o){const r=new Vu,a=new $x,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return l.add(S),S===0?"uv":`uv${S}`}function x(S,_,M,F,O,W){const V=F.fog,D=O.geometry,z=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,E=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,N=e.get(S.envMap||z,E),A=N&&N.mapping===qa?N.image.height:null,U=f[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&vt("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const I=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=I!==void 0?I.length:0;let ae=0;D.morphAttributes.position!==void 0&&(ae=1),D.morphAttributes.normal!==void 0&&(ae=2),D.morphAttributes.color!==void 0&&(ae=3);let fe,Ce,Ye,Y;if(U){const kt=qn[U];fe=kt.vertexShader,Ce=kt.fragmentShader}else{fe=S.vertexShader,Ce=S.fragmentShader;const kt=a.getVertexShaderStage(S),Dt=a.getFragmentShaderStage(S);a.update(S,kt,Dt),Ye=kt.id,Y=Dt.id}const te=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ze=O.isInstancedMesh===!0,Oe=O.isBatchedMesh===!0,ct=!!S.map,Nt=!!S.matcap,pt=!!N,wt=!!S.aoMap,Ht=!!S.lightMap,xt=!!S.bumpMap&&S.wireframe===!1,_t=!!S.normalMap,Pt=!!S.displacementMap,un=!!S.emissiveMap,Vt=!!S.metalnessMap,Qt=!!S.roughnessMap,J=S.anisotropy>0,en=S.clearcoat>0,Lt=S.dispersion>0,$=S.retroreflectivity>0,T=S.iridescence>0,ie=S.sheen>0,le=S.transmission>0,he=J&&!!S.anisotropyMap,Le=en&&!!S.clearcoatMap,ze=en&&!!S.clearcoatNormalMap,de=en&&!!S.clearcoatRoughnessMap,me=T&&!!S.iridescenceMap,Ue=T&&!!S.iridescenceThicknessMap,st=ie&&!!S.sheenColorMap,Ge=ie&&!!S.sheenRoughnessMap,Re=!!S.specularMap,ot=!!S.specularColorMap,ht=!!S.specularIntensityMap,ut=le&&!!S.transmissionMap,ee=le&&!!S.thicknessMap,Ve=!!S.gradientMap,pe=!!S.alphaMap,Be=S.alphaTest>0,We=!!S.alphaHash,ge=!!S.extensions;let it=Ni;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(it=n.toneMapping);const Je={shaderID:U,shaderType:S.type,shaderName:S.name,vertexShader:fe,fragmentShader:Ce,defines:S.defines,customVertexShaderID:Ye,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Oe,batchingColor:Oe&&O._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&O.instanceColor!==null,instancingMorph:Ze&&O.morphTexture!==null,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:ct,matcap:Nt,envMap:pt,envMapMode:pt&&N.mapping,envMapCubeUVHeight:A,aoMap:wt,lightMap:Ht,bumpMap:xt,normalMap:_t,displacementMap:Pt,emissiveMap:un,normalMapObjectSpace:_t&&S.normalMapType===im,normalMapTangentSpace:_t&&S.normalMapType===su,packedNormalMap:_t&&S.normalMapType===su&&qx(S.normalMap.format),metalnessMap:Vt,roughnessMap:Qt,anisotropy:J,anisotropyMap:he,clearcoat:en,clearcoatMap:Le,clearcoatNormalMap:ze,clearcoatRoughnessMap:de,dispersion:Lt,retroreflection:$,iridescence:T,iridescenceMap:me,iridescenceThicknessMap:Ue,sheen:ie,sheenColorMap:st,sheenRoughnessMap:Ge,specularMap:Re,specularColorMap:ot,specularIntensityMap:ht,transmission:le,transmissionMap:ut,thicknessMap:ee,gradientMap:Ve,opaque:S.transparent===!1&&S.blending===tr&&S.alphaToCoverage===!1,alphaMap:pe,alphaTest:Be,alphaHash:We,combine:S.combine,mapUv:ct&&m(S.map.channel),aoMapUv:wt&&m(S.aoMap.channel),lightMapUv:Ht&&m(S.lightMap.channel),bumpMapUv:xt&&m(S.bumpMap.channel),normalMapUv:_t&&m(S.normalMap.channel),displacementMapUv:Pt&&m(S.displacementMap.channel),emissiveMapUv:un&&m(S.emissiveMap.channel),metalnessMapUv:Vt&&m(S.metalnessMap.channel),roughnessMapUv:Qt&&m(S.roughnessMap.channel),anisotropyMapUv:he&&m(S.anisotropyMap.channel),clearcoatMapUv:Le&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:ze&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:st&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&m(S.sheenRoughnessMap.channel),specularMapUv:Re&&m(S.specularMap.channel),specularColorMapUv:ot&&m(S.specularColorMap.channel),specularIntensityMapUv:ht&&m(S.specularIntensityMap.channel),transmissionMapUv:ut&&m(S.transmissionMap.channel),thicknessMapUv:ee&&m(S.thicknessMap.channel),alphaMapUv:pe&&m(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_t||J),vertexNormals:!!D.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(ct||pe),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||D.attributes.normal===void 0&&_t===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ae,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:ct&&S.map.isVideoTexture===!0&&Ut.getTransfer(S.map.colorSpace)===$t,decodeVideoTextureEmissive:un&&S.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(S.emissiveMap.colorSpace)===$t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ri,flipSided:S.side===Zn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ge&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&S.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function p(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const M in S.defines)_.push(M),_.push(S.defines[M]);return S.isRawShaderMaterial===!1&&(g(_,S),b(_,S),_.push(n.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function g(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numSunLights),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numSunLightShadows),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function b(S,_){r.disableAll(),_.instancing&&r.enable(0),_.instancingColor&&r.enable(1),_.instancingMorph&&r.enable(2),_.matcap&&r.enable(3),_.envMap&&r.enable(4),_.normalMapObjectSpace&&r.enable(5),_.normalMapTangentSpace&&r.enable(6),_.clearcoat&&r.enable(7),_.iridescence&&r.enable(8),_.alphaTest&&r.enable(9),_.vertexColors&&r.enable(10),_.vertexAlphas&&r.enable(11),_.vertexUv1s&&r.enable(12),_.vertexUv2s&&r.enable(13),_.vertexUv3s&&r.enable(14),_.vertexTangents&&r.enable(15),_.anisotropy&&r.enable(16),_.alphaHash&&r.enable(17),_.batching&&r.enable(18),_.dispersion&&r.enable(19),_.retroreflection&&r.enable(24),_.batchingColor&&r.enable(20),_.gradientMap&&r.enable(21),_.packedNormalMap&&r.enable(22),_.vertexNormals&&r.enable(23),S.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reversedDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),_.numLightProbeGrids>0&&r.enable(22),_.hasPositionAttribute&&r.enable(23),S.push(r.mask)}function P(S){const _=f[S.type];let M;if(_){const F=qn[_];M=Fs.clone(F.uniforms)}else M=S.uniforms;return M}function y(S,_){let M=c.get(_);return M!==void 0?++M.usedTimes:(M=new Vx(n,_,S,s),u.push(M),c.set(_,M)),M}function C(S){if(--S.usedTimes===0){const _=u.indexOf(S);u[_]=u[u.length-1],u.pop(),c.delete(S.cacheKey),S.destroy()}}function R(S){a.remove(S)}function B(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:P,acquireProgram:y,releaseProgram:C,releaseShaderCache:R,programs:u,dispose:B}}function Kx(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function Zx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function yh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mh(){const n=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,x,p,g){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:m,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},n[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=m,b.materialVariant=r(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=p,b.group=g),e++,b}function l(d,f,m,x,p,g,b){b.reversedDepth===!0&&(p=-p);const P=a(d,f,m,x,p,g);m.transmission>0?i.push(P):m.transparent===!0?s.push(P):t.push(P)}function u(d,f,m,x,p,g){const b=a(d,f,m,x,p,g);m.transmission>0?i.unshift(b):m.transparent===!0?s.unshift(b):t.unshift(b)}function c(d,f){t.length>1&&t.sort(d||Zx),i.length>1&&i.sort(f||yh),s.length>1&&s.sort(f||yh)}function h(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:l,unshift:u,finish:h,sort:c}}function Jx(){let n=new WeakMap;function e(i,s){const o=n.get(i);let r;return o===void 0?(r=new Mh,n.set(i,[r])):s>=o.length?(r=new Mh,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function jx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Qe};break;case"SpotLight":t={position:new X,direction:new X,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Qx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ey=0;function ty(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ny(n){const e=new jx,t=Qx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new X);const s=new X,o=new jt,r=new jt;function a(u){let c=0,h=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,b=0,P=0,y=0,C=0,R=0,B=0,S=0,_=0,M=0;u.sort(ty);for(let O=0,W=u.length;O<W;O++){const V=u[O],D=V.color,z=V.intensity,E=V.distance;let N=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Os?N=V.shadow.map.texture:N=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)c+=D.r*z,h+=D.g*z,d+=D.b*z;else if(V.isLightProbe){for(let A=0;A<9;A++)i.probe[A].addScaledVector(V.sh.coefficients[A],z);M++}else if(V.isSunLight){const A=e.get(V);if(A.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const U=V.shadow,I=t.get(V);I.shadowIntensity=U.intensity,I.shadowBias=U.bias,I.shadowNormalBias=U.normalBias,I.shadowRadius=U.radius,I.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[m]=I,i.sunShadowMap[m]=N;const ne=U.getViewportCount();for(let ae=0;ae<ne;ae++)i.sunShadowMatrix[x+ae]=U.getMatrix(ae),i.sunShadowCascade[x+ae]=U._cascadeData[ae];x+=ne,m++}i.sun[f]=A,f++}else if(V.isDirectionalLight){const A=e.get(V);if(A.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const U=V.shadow,I=t.get(V);I.shadowIntensity=U.intensity,I.shadowBias=U.bias,I.shadowNormalBias=U.normalBias,I.shadowRadius=U.radius,I.shadowMapSize=U.mapSize,i.directionalShadow[p]=I,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=V.shadow.matrix,C++}i.directional[p]=A,p++}else if(V.isSpotLight){const A=e.get(V);A.position.setFromMatrixPosition(V.matrixWorld),A.color.copy(D).multiplyScalar(z),A.distance=E,A.coneCos=Math.cos(V.angle),A.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),A.decay=V.decay,i.spot[b]=A;const U=V.shadow;if(V.map&&(i.spotLightMap[S]=V.map,S++,U.updateMatrices(V),V.castShadow&&_++),i.spotLightMatrix[b]=U.matrix,V.castShadow){const I=t.get(V);I.shadowIntensity=U.intensity,I.shadowBias=U.bias,I.shadowNormalBias=U.normalBias,I.shadowRadius=U.radius,I.shadowMapSize=U.mapSize,i.spotShadow[b]=I,i.spotShadowMap[b]=N,B++}b++}else if(V.isRectAreaLight){const A=e.get(V);A.color.copy(D).multiplyScalar(z),A.halfWidth.set(V.width*.5,0,0),A.halfHeight.set(0,V.height*.5,0),i.rectArea[P]=A,P++}else if(V.isPointLight){const A=e.get(V);if(A.color.copy(V.color).multiplyScalar(V.intensity),A.distance=V.distance,A.decay=V.decay,V.castShadow){const U=V.shadow,I=t.get(V);I.shadowIntensity=U.intensity,I.shadowBias=U.bias,I.shadowNormalBias=U.normalBias,I.shadowRadius=U.radius,I.shadowMapSize=U.mapSize,I.shadowCameraNear=U.camera.near,I.shadowCameraFar=U.camera.far,i.pointShadow[g]=I,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=V.shadow.matrix,R++}i.point[g]=A,g++}else if(V.isHemisphereLight){const A=e.get(V);A.skyColor.copy(V.color).multiplyScalar(z),A.groundColor.copy(V.groundColor).multiplyScalar(z),i.hemi[y]=A,y++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xe.LTC_FLOAT_1,i.rectAreaLTC2=Xe.LTC_FLOAT_2):(i.rectAreaLTC1=Xe.LTC_HALF_1,i.rectAreaLTC2=Xe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const F=i.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==g||F.spotLength!==b||F.rectAreaLength!==P||F.hemiLength!==y||F.numSunShadows!==m||F.numDirectionalShadows!==C||F.numPointShadows!==R||F.numSpotShadows!==B||F.numSpotMaps!==S||F.numLightProbes!==M)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=P,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=B,i.spotShadowMap.length=B,i.spotLightMatrix.length=B+S-_,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=M,F.sunLength=f,F.directionalLength=p,F.pointLength=g,F.spotLength=b,F.rectAreaLength=P,F.hemiLength=y,F.numSunShadows=m,F.numDirectionalShadows=C,F.numPointShadows=R,F.numSpotShadows=B,F.numSpotMaps=S,F.numLightProbes=M,i.version=ey++)}function l(u,c){let h=0,d=0,f=0,m=0,x=0,p=0;const g=c.matrixWorldInverse;for(let b=0,P=u.length;b<P;b++){const y=u[b];if(y.isSunLight){const C=i.sun[h];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(g),h++}else if(y.isDirectionalLight){const C=i.directional[d];C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(y.isSpotLight){const C=i.spot[m];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(y.isRectAreaLight){const C=i.rectArea[x];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),r.identity(),o.copy(y.matrixWorld),o.premultiply(g),r.extractRotation(o),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),x++}else if(y.isPointLight){const C=i.point[f];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const C=i.hemi[p];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Sh(n){const e=new ny(n),t=[],i=[],s=[];function o(d){h.camera=d,t.length=0,i.length=0,s.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){e.setup(t)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function iy(n){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new Sh(n),e.set(s,[a])):o>=r.length?(a=new Sh(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`,ry=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],ay=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],bh=new jt,Go=new X,Gl=new X;function ly(n,e,t){let i=new Wu;const s=new lt,o=new lt,r=new Kt,a=new og,l=new rg,u={},c=t.maxTextureSize,h={[Us]:Zn,[Zn]:Us,[ri]:ri},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:sy,fragmentShader:oy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new cn;m.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ft(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let g=this.type;this.render=function(R,B,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===U0&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);const _=n.getRenderTarget(),M=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ui),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const W=g!==this.type;W&&B.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(D=>D.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,D=R.length;V<D;V++){const z=R[V],E=z.shadow;if(E===void 0){vt("WebGLShadowMap:",z,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);const N=E.getFrameExtents();s.multiply(N),o.copy(E.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/N.x),s.x=o.x*N.x,E.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/N.y),s.y=o.y*N.y,E.mapSize.y=o.y));const A=n.state.buffers.depth.getReversed();if(E.camera._reversedDepth=A,E.map===null||W===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===Zo){if(z.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new An(s.x,s.y,{format:Os,type:Un,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),E.map.texture.name=z.name+".shadowMap",E.map.depthTexture=new mr(s.x,s.y,Li),E.map.depthTexture.name=z.name+".shadowMapDepth",E.map.depthTexture.format=ts,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=En,E.map.depthTexture.magFilter=En}else z.isPointLight?(E.map=new rp(s.x),E.map.depthTexture=new eg(s.x,Oi)):(E.map=new An(s.x,s.y),E.map.depthTexture=new mr(s.x,s.y,Oi)),E.map.depthTexture.name=z.name+".shadowMap",E.map.depthTexture.format=ts,this.type===er?(E.map.depthTexture.compareFunction=A?zu:Bu,E.map.depthTexture.minFilter=Mn,E.map.depthTexture.magFilter=Mn):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=En,E.map.depthTexture.magFilter=En);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==s.x||E.map.height!==s.y)&&E.map.setSize(s.x,s.y);const U=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();z.isPointLight!==!0&&E.updateMatrices(z,S);for(let I=0;I<U;I++){const ne=E.getCamera(I);if(z.isPointLight){const ae=E.camera,fe=E.matrix,Ce=z.distance||ae.far;Ce!==ae.far&&(ae.far=Ce,ae.updateProjectionMatrix()),Go.setFromMatrixPosition(z.matrixWorld),ae.position.copy(Go),Gl.copy(ae.position),Gl.add(ry[I]),ae.up.copy(ay[I]),ae.lookAt(Gl),ae.updateMatrixWorld(),fe.makeTranslation(-Go.x,-Go.y,-Go.z),bh.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),E._frustum.setFromProjectionMatrix(bh,ae.coordinateSystem,ae.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)n.setRenderTarget(E.map,I),n.clear();else{I===0&&(n.setRenderTarget(E.map),n.clear());const ae=E.getViewport(I);r.set(o.x*ae.x,o.y*ae.y,o.x*ae.z,o.y*ae.w),O.viewport(r)}i=E.getFrustum(I),y(B,S,ne,z,this.type)}E.isPointLightShadow!==!0&&this.type===Zo&&b(E,S),E.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(_,M,F)};function b(R,B){const S=e.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new An(s.x,s.y,{format:Os,type:Un}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(B,null,S,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(B,null,S,f,x,null)}function P(R,B,S,_){let M=null;const F=S.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(F!==void 0)M=F;else if(M=S.isPointLight===!0?l:a,n.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const O=M.uuid,W=B.uuid;let V=u[O];V===void 0&&(V={},u[O]=V);let D=V[W];D===void 0&&(D=M.clone(),V[W]=D,B.addEventListener("dispose",C)),M=D}if(M.visible=B.visible,M.wireframe=B.wireframe,_===Zo?M.side=B.shadowSide!==null?B.shadowSide:B.side:M.side=B.shadowSide!==null?B.shadowSide:h[B.side],M.alphaMap=B.alphaMap,M.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,M.map=B.map,M.clipShadows=B.clipShadows,M.clippingPlanes=B.clippingPlanes,M.clipIntersection=B.clipIntersection,M.displacementMap=B.displacementMap,M.displacementScale=B.displacementScale,M.displacementBias=B.displacementBias,M.wireframeLinewidth=B.wireframeLinewidth,M.linewidth=B.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=n.properties.get(M);O.light=S}return M}function y(R,B,S,_,M){if(R.visible===!1)return;if(R.layers.test(B.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Zo)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,R.matrixWorld);const W=e.update(R),V=R.material;if(Array.isArray(V)){const D=W.groups;for(let z=0,E=D.length;z<E;z++){const N=D[z],A=V[N.materialIndex];if(A&&A.visible){const U=P(R,A,_,M);R.onBeforeShadow(n,R,B,S,W,U,N),n.renderBufferDirect(S,null,W,U,R,N),R.onAfterShadow(n,R,B,S,W,U,N)}}}else if(V.visible){const D=P(R,V,_,M);R.onBeforeShadow(n,R,B,S,W,D,null),n.renderBufferDirect(S,null,W,D,R,null),R.onAfterShadow(n,R,B,S,W,D,null)}}const O=R.children;for(let W=0,V=O.length;W<V;W++)y(O[W],B,S,_,M)}function C(R){R.target.removeEventListener("dispose",C);for(const S in u){const _=u[S],M=R.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}function cy(n,e){function t(){let ee=!1;const Ve=new Kt;let pe=null;const Be=new Kt(0,0,0,0);return{setMask:function(We){pe!==We&&!ee&&(n.colorMask(We,We,We,We),pe=We)},setLocked:function(We){ee=We},setClear:function(We,ge,it,Je,kt){kt===!0&&(We*=Je,ge*=Je,it*=Je),Ve.set(We,ge,it,Je),Be.equals(Ve)===!1&&(n.clearColor(We,ge,it,Je),Be.copy(Ve))},reset:function(){ee=!1,pe=null,Be.set(-1,0,0,0)}}}function i(){let ee=!1,Ve=!1,pe=null,Be=null,We=null;return{setReversed:function(ge){if(Ve!==ge){const it=e.get("EXT_clip_control");ge?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),Ve=ge;const Je=We;We=null,this.setClear(Je)}},getReversed:function(){return Ve},setTest:function(ge){ge?te(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(ge){pe!==ge&&!ee&&(n.depthMask(ge),pe=ge)},setFunc:function(ge){if(Ve&&(ge=pm[ge]),Be!==ge){switch(ge){case yc:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case Sc:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case bc:n.depthFunc(n.EQUAL);break;case wc:n.depthFunc(n.GEQUAL);break;case Ec:n.depthFunc(n.GREATER);break;case Tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=ge}},setLocked:function(ge){ee=ge},setClear:function(ge){We!==ge&&(We=ge,Ve&&(ge=1-ge),n.clearDepth(ge))},reset:function(){ee=!1,pe=null,Be=null,We=null,Ve=!1}}}function s(){let ee=!1,Ve=null,pe=null,Be=null,We=null,ge=null,it=null,Je=null,kt=null;return{setTest:function(Dt){ee||(Dt?te(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Dt){Ve!==Dt&&!ee&&(n.stencilMask(Dt),Ve=Dt)},setFunc:function(Dt,Cn,Gn){(pe!==Dt||Be!==Cn||We!==Gn)&&(n.stencilFunc(Dt,Cn,Gn),pe=Dt,Be=Cn,We=Gn)},setOp:function(Dt,Cn,Gn){(ge!==Dt||it!==Cn||Je!==Gn)&&(n.stencilOp(Dt,Cn,Gn),ge=Dt,it=Cn,Je=Gn)},setLocked:function(Dt){ee=Dt},setClear:function(Dt){kt!==Dt&&(n.clearStencil(Dt),kt=Dt)},reset:function(){ee=!1,Ve=null,pe=null,Be=null,We=null,ge=null,it=null,Je=null,kt=null}}}const o=new t,r=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},h={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,b=null,P=null,y=null,C=null,R=null,B=null,S=new Qe(0,0,0),_=0,M=!1,F=null,O=null,W=null,V=null,D=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let E=!1,N=0;const A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(A)[1]),E=N>=1):A.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),E=N>=2);let U=null,I={};const ne=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),fe=new Kt().fromArray(ne),Ce=new Kt().fromArray(ae);function Ye(ee,Ve,pe,Be){const We=new Uint8Array(4),ge=n.createTexture();n.bindTexture(ee,ge),n.texParameteri(ee,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ee,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let it=0;it<pe;it++)ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?n.texImage3D(Ve,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,We):n.texImage2D(Ve+it,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,We);return ge}const Y={};Y[n.TEXTURE_2D]=Ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),te(n.DEPTH_TEST),r.setFunc(cr),xt(!1),_t(Md),te(n.CULL_FACE),wt(Ui);function te(ee){c[ee]!==!0&&(n.enable(ee),c[ee]=!0)}function Ae(ee){c[ee]!==!1&&(n.disable(ee),c[ee]=!1)}function Ze(ee,Ve){return d[ee]!==Ve?(n.bindFramebuffer(ee,Ve),d[ee]=Ve,ee===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ve),ee===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ve),!0):!1}function Oe(ee,Ve){let pe=m,Be=!1;if(ee){pe=f.get(Ve),pe===void 0&&(pe=[],f.set(Ve,pe));const We=ee.textures;if(pe.length!==We.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,it=We.length;ge<it;ge++)pe[ge]=n.COLOR_ATTACHMENT0+ge;pe.length=We.length,Be=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Be=!0);Be&&n.drawBuffers(pe)}function ct(ee){return x!==ee?(n.useProgram(ee),x=ee,!0):!1}const Nt={[go]:n.FUNC_ADD,[O0]:n.FUNC_SUBTRACT,[F0]:n.FUNC_REVERSE_SUBTRACT};Nt[k0]=n.MIN,Nt[B0]=n.MAX;const pt={[z0]:n.ZERO,[H0]:n.ONE,[G0]:n.SRC_COLOR,[Lf]:n.SRC_ALPHA,[Y0]:n.SRC_ALPHA_SATURATE,[X0]:n.DST_COLOR,[W0]:n.DST_ALPHA,[V0]:n.ONE_MINUS_SRC_COLOR,[Df]:n.ONE_MINUS_SRC_ALPHA,[q0]:n.ONE_MINUS_DST_COLOR,[$0]:n.ONE_MINUS_DST_ALPHA,[K0]:n.CONSTANT_COLOR,[Z0]:n.ONE_MINUS_CONSTANT_COLOR,[J0]:n.CONSTANT_ALPHA,[j0]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(ee,Ve,pe,Be,We,ge,it,Je,kt,Dt){if(ee===Ui){p===!0&&(Ae(n.BLEND),p=!1);return}if(p===!1&&(te(n.BLEND),p=!0),ee!==N0){if(ee!==g||Dt!==M){if((b!==go||C!==go)&&(n.blendEquation(n.FUNC_ADD),b=go,C=go),Dt)switch(ee){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ra:n.blendFunc(n.ONE,n.ONE);break;case Sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",ee);break}else switch(ee){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sd:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bd:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",ee);break}P=null,y=null,R=null,B=null,S.set(0,0,0),_=0,g=ee,M=Dt}return}We=We||Ve,ge=ge||pe,it=it||Be,(Ve!==b||We!==C)&&(n.blendEquationSeparate(Nt[Ve],Nt[We]),b=Ve,C=We),(pe!==P||Be!==y||ge!==R||it!==B)&&(n.blendFuncSeparate(pt[pe],pt[Be],pt[ge],pt[it]),P=pe,y=Be,R=ge,B=it),(Je.equals(S)===!1||kt!==_)&&(n.blendColor(Je.r,Je.g,Je.b,kt),S.copy(Je),_=kt),g=ee,M=!1}function Ht(ee,Ve){ee.side===ri?Ae(n.CULL_FACE):te(n.CULL_FACE);let pe=ee.side===Zn;Ve&&(pe=!pe),xt(pe),ee.blending===tr&&ee.transparent===!1?wt(Ui):wt(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),r.setFunc(ee.depthFunc),r.setTest(ee.depthTest),r.setMask(ee.depthWrite),o.setMask(ee.colorWrite);const Be=ee.stencilWrite;a.setTest(Be),Be&&(a.setMask(ee.stencilWriteMask),a.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),a.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),un(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(ee){F!==ee&&(ee?n.frontFace(n.CW):n.frontFace(n.CCW),F=ee)}function _t(ee){ee!==D0?(te(n.CULL_FACE),ee!==O&&(ee===Md?n.cullFace(n.BACK):ee===I0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),O=ee}function Pt(ee){ee!==W&&(E&&n.lineWidth(ee),W=ee)}function un(ee,Ve,pe){ee?(te(n.POLYGON_OFFSET_FILL),(V!==Ve||D!==pe)&&(V=Ve,D=pe,r.getReversed()&&(Ve=-Ve),n.polygonOffset(Ve,pe))):Ae(n.POLYGON_OFFSET_FILL)}function Vt(ee){ee?te(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function Qt(ee){ee===void 0&&(ee=n.TEXTURE0+z-1),U!==ee&&(n.activeTexture(ee),U=ee)}function J(ee,Ve,pe){pe===void 0&&(U===null?pe=n.TEXTURE0+z-1:pe=U);let Be=I[pe];Be===void 0&&(Be={type:void 0,texture:void 0},I[pe]=Be),(Be.type!==ee||Be.texture!==Ve)&&(U!==pe&&(n.activeTexture(pe),U=pe),n.bindTexture(ee,Ve||Y[ee]),Be.type=ee,Be.texture=Ve)}function en(){const ee=I[U];ee!==void 0&&ee.type!==void 0&&(n.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(ee){Bt("WebGLState:",ee)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(ee){Bt("WebGLState:",ee)}}function T(){try{n.texSubImage2D(...arguments)}catch(ee){Bt("WebGLState:",ee)}}function ie(){try{n.texSubImage3D(...arguments)}catch(ee){Bt("WebGLState:",ee)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(ee){Bt("WebGLState:",ee)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(ee){Bt("WebGLState:",ee)}}function Le(){try{n.texStorage2D(...arguments)}catch(ee){Bt("WebGLState:",ee)}}function ze(){try{n.texStorage3D(...arguments)}catch(ee){Bt("WebGLState:",ee)}}function de(){try{n.texImage2D(...arguments)}catch(ee){Bt("WebGLState:",ee)}}function me(){try{n.texImage3D(...arguments)}catch(ee){Bt("WebGLState:",ee)}}function Ue(ee){return h[ee]!==void 0?h[ee]:n.getParameter(ee)}function st(ee,Ve){h[ee]!==Ve&&(n.pixelStorei(ee,Ve),h[ee]=Ve)}function Ge(ee){fe.equals(ee)===!1&&(n.scissor(ee.x,ee.y,ee.z,ee.w),fe.copy(ee))}function Re(ee){Ce.equals(ee)===!1&&(n.viewport(ee.x,ee.y,ee.z,ee.w),Ce.copy(ee))}function ot(ee,Ve){let pe=u.get(Ve);pe===void 0&&(pe=new WeakMap,u.set(Ve,pe));let Be=pe.get(ee);Be===void 0&&(Be=n.getUniformBlockIndex(Ve,ee.name),pe.set(ee,Be))}function ht(ee,Ve){const Be=u.get(Ve).get(ee);l.get(Ve)!==Be&&(n.uniformBlockBinding(Ve,Be,ee.__bindingPointIndex),l.set(Ve,Be))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},U=null,I={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,b=null,P=null,y=null,C=null,R=null,B=null,S=new Qe(0,0,0),_=0,M=!1,F=null,O=null,W=null,V=null,D=null,fe.set(0,0,n.canvas.width,n.canvas.height),Ce.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:te,disable:Ae,bindFramebuffer:Ze,drawBuffers:Oe,useProgram:ct,setBlending:wt,setMaterial:Ht,setFlipSided:xt,setCullFace:_t,setLineWidth:Pt,setPolygonOffset:un,setScissorTest:Vt,activeTexture:Qt,bindTexture:J,unbindTexture:en,compressedTexImage2D:Lt,compressedTexImage3D:$,texImage2D:de,texImage3D:me,pixelStorei:st,getParameter:Ue,updateUBOMapping:ot,uniformBlockBinding:ht,texStorage2D:Le,texStorage3D:ze,texSubImage2D:T,texSubImage3D:ie,compressedTexSubImage2D:le,compressedTexSubImage3D:he,scissor:Ge,viewport:Re,reset:ut}}function uy(n,e,t,i,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new lt,c=new WeakMap,h=new Set;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x($,T){return m?new OffscreenCanvas($,T):fr("canvas")}function p($,T,ie){let le=1;const he=Lt($);if((he.width>ie||he.height>ie)&&(le=ie/Math.max(he.width,he.height)),le<1)if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap||typeof VideoFrame<"u"&&$ instanceof VideoFrame){const Le=Math.floor(le*he.width),ze=Math.floor(le*he.height);d===void 0&&(d=x(Le,ze));const de=T?x(Le,ze):d;return de.width=Le,de.height=ze,de.getContext("2d").drawImage($,0,0,Le,ze),vt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Le+"x"+ze+")."),de}else return"data"in $&&vt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),$;return $}function g($){return $.generateMipmaps}function b($){n.generateMipmap($)}function P($){return $.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:$.isWebGL3DRenderTarget?n.TEXTURE_3D:$.isWebGLArrayRenderTarget||$.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y($,T,ie,le,he,Le=!1){if($!==null){if(n[$]!==void 0)return n[$];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+$+"'")}let ze;le&&(ze=e.get("EXT_texture_norm16"),ze||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=T;if(T===n.RED&&(ie===n.FLOAT&&(de=n.R32F),ie===n.HALF_FLOAT&&(de=n.R16F),ie===n.UNSIGNED_BYTE&&(de=n.R8),ie===n.UNSIGNED_SHORT&&ze&&(de=ze.R16_EXT),ie===n.SHORT&&ze&&(de=ze.R16_SNORM_EXT)),T===n.RED_INTEGER&&(ie===n.UNSIGNED_BYTE&&(de=n.R8UI),ie===n.UNSIGNED_SHORT&&(de=n.R16UI),ie===n.UNSIGNED_INT&&(de=n.R32UI),ie===n.BYTE&&(de=n.R8I),ie===n.SHORT&&(de=n.R16I),ie===n.INT&&(de=n.R32I)),T===n.RG&&(ie===n.FLOAT&&(de=n.RG32F),ie===n.HALF_FLOAT&&(de=n.RG16F),ie===n.UNSIGNED_BYTE&&(de=n.RG8),ie===n.UNSIGNED_SHORT&&ze&&(de=ze.RG16_EXT),ie===n.SHORT&&ze&&(de=ze.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(ie===n.UNSIGNED_BYTE&&(de=n.RG8UI),ie===n.UNSIGNED_SHORT&&(de=n.RG16UI),ie===n.UNSIGNED_INT&&(de=n.RG32UI),ie===n.BYTE&&(de=n.RG8I),ie===n.SHORT&&(de=n.RG16I),ie===n.INT&&(de=n.RG32I)),T===n.RGB_INTEGER&&(ie===n.UNSIGNED_BYTE&&(de=n.RGB8UI),ie===n.UNSIGNED_SHORT&&(de=n.RGB16UI),ie===n.UNSIGNED_INT&&(de=n.RGB32UI),ie===n.BYTE&&(de=n.RGB8I),ie===n.SHORT&&(de=n.RGB16I),ie===n.INT&&(de=n.RGB32I)),T===n.RGBA_INTEGER&&(ie===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),ie===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),ie===n.UNSIGNED_INT&&(de=n.RGBA32UI),ie===n.BYTE&&(de=n.RGBA8I),ie===n.SHORT&&(de=n.RGBA16I),ie===n.INT&&(de=n.RGBA32I)),T===n.RGB&&(ie===n.UNSIGNED_SHORT&&ze&&(de=ze.RGB16_EXT),ie===n.SHORT&&ze&&(de=ze.RGB16_SNORM_EXT),ie===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),ie===n.UNSIGNED_INT_10F_11F_11F_REV&&(de=n.R11F_G11F_B10F)),T===n.RGBA){const me=Le?Ua:Ut.getTransfer(he);ie===n.FLOAT&&(de=n.RGBA32F),ie===n.HALF_FLOAT&&(de=n.RGBA16F),ie===n.UNSIGNED_BYTE&&(de=me===$t?n.SRGB8_ALPHA8:n.RGBA8),ie===n.UNSIGNED_SHORT&&ze&&(de=ze.RGBA16_EXT),ie===n.SHORT&&ze&&(de=ze.RGBA16_SNORM_EXT),ie===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),ie===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function C($,T){let ie;return $?T===null||T===Oi||T===dr?ie=n.DEPTH24_STENCIL8:T===Li?ie=n.DEPTH32F_STENCIL8:T===ur&&(ie=n.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===dr?ie=n.DEPTH_COMPONENT24:T===Li?ie=n.DEPTH_COMPONENT32F:T===ur&&(ie=n.DEPTH_COMPONENT16),ie}function R($,T){return g($)===!0||$.isFramebufferTexture&&$.minFilter!==En&&$.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:$.mipmaps!==void 0&&$.mipmaps.length>0?$.mipmaps.length:$.isCompressedTexture&&Array.isArray($.image)?T.mipmaps.length:1}function B($){const T=$.target;T.removeEventListener("dispose",B),_(T),T.isVideoTexture&&c.delete(T),T.isHTMLTexture&&h.delete(T)}function S($){const T=$.target;T.removeEventListener("dispose",S),F(T)}function _($){const T=i.get($);if(T.__webglInit===void 0)return;const ie=$.source,le=f.get(ie);if(le){const he=le[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&M($),Object.keys(le).length===0&&f.delete(ie)}i.remove($)}function M($){const T=i.get($);n.deleteTexture(T.__webglTexture);const ie=$.source,le=f.get(ie);delete le[T.__cacheKey],r.memory.textures--}function F($){const T=i.get($);if($.depthTexture&&($.depthTexture.dispose(),i.remove($.depthTexture)),$.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let he=0;he<T.__webglFramebuffer[le].length;he++)n.deleteFramebuffer(T.__webglFramebuffer[le][he]);else n.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)n.deleteFramebuffer(T.__webglFramebuffer[le]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ie=$.textures;for(let le=0,he=ie.length;le<he;le++){const Le=i.get(ie[le]);Le.__webglTexture&&(n.deleteTexture(Le.__webglTexture),r.memory.textures--),i.remove(ie[le])}i.remove($)}let O=0;function W(){O=0}function V(){return O}function D($){O=$}function z(){const $=O;return $>=s.maxTextures&&vt("WebGLTextures: Trying to use "+($+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,$}function E($){const T=[];return T.push($.wrapS),T.push($.wrapT),T.push($.wrapR||0),T.push($.magFilter),T.push($.minFilter),T.push($.anisotropy),T.push($.internalFormat),T.push($.format),T.push($.type),T.push($.generateMipmaps),T.push($.premultiplyAlpha),T.push($.flipY),T.push($.unpackAlignment),T.push($.colorSpace),T.join()}function N($,T){const ie=i.get($);if($.isVideoTexture&&J($),$.isRenderTargetTexture===!1&&$.isExternalTexture!==!0&&$.version>0&&ie.__version!==$.version){const le=$.image;if(le===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(ie,$,T);return}}else $.isExternalTexture&&(ie.__webglTexture=$.sourceTexture?$.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture,n.TEXTURE0+T)}function A($,T){const ie=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&ie.__version!==$.version){Ae(ie,$,T);return}else $.isExternalTexture&&(ie.__webglTexture=$.sourceTexture?$.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ie.__webglTexture,n.TEXTURE0+T)}function U($,T){const ie=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&ie.__version!==$.version){Ae(ie,$,T);return}t.bindTexture(n.TEXTURE_3D,ie.__webglTexture,n.TEXTURE0+T)}function I($,T){const ie=i.get($);if($.isCubeDepthTexture!==!0&&$.version>0&&ie.__version!==$.version){Ze(ie,$,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture,n.TEXTURE0+T)}const ne={[Pa]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},ae={[En]:n.NEAREST,[tm]:n.NEAREST_MIPMAP_NEAREST,[Pr]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[dl]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},fe={[om]:n.NEVER,[um]:n.ALWAYS,[rm]:n.LESS,[Bu]:n.LEQUAL,[am]:n.EQUAL,[zu]:n.GEQUAL,[lm]:n.GREATER,[cm]:n.NOTEQUAL};function Ce($,T){if(T.type===Li&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===dl||T.magFilter===Pr||T.magFilter===Ls||T.minFilter===Mn||T.minFilter===dl||T.minFilter===Pr||T.minFilter===Ls)&&vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri($,n.TEXTURE_WRAP_S,ne[T.wrapS]),n.texParameteri($,n.TEXTURE_WRAP_T,ne[T.wrapT]),($===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY)&&n.texParameteri($,n.TEXTURE_WRAP_R,ne[T.wrapR]),n.texParameteri($,n.TEXTURE_MAG_FILTER,ae[T.magFilter]),n.texParameteri($,n.TEXTURE_MIN_FILTER,ae[T.minFilter]),T.compareFunction&&(n.texParameteri($,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri($,n.TEXTURE_COMPARE_FUNC,fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===En||T.minFilter!==Pr&&T.minFilter!==Ls||T.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf($,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ye($,T){let ie=!1;$.__webglInit===void 0&&($.__webglInit=!0,T.addEventListener("dispose",B));const le=T.source;let he=f.get(le);he===void 0&&(he={},f.set(le,he));const Le=E(T);if(Le!==$.__cacheKey){he[Le]===void 0&&(he[Le]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ie=!0),he[Le].usedTimes++;const ze=he[$.__cacheKey];ze!==void 0&&(he[$.__cacheKey].usedTimes--,ze.usedTimes===0&&M(T)),$.__cacheKey=Le,$.__webglTexture=he[Le].texture}return ie}function Y($,T,ie){return Math.floor(Math.floor($/ie)/T)}function te($,T,ie,le){const Le=$.updateRanges;if(Le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,ie,le,T.data);else{Le.sort((st,Ge)=>st.start-Ge.start);let ze=0;for(let st=1;st<Le.length;st++){const Ge=Le[ze],Re=Le[st],ot=Ge.start+Ge.count,ht=Y(Re.start,T.width,4),ut=Y(Ge.start,T.width,4);Re.start<=ot+1&&ht===ut&&Y(Re.start+Re.count-1,T.width,4)===ht?Ge.count=Math.max(Ge.count,Re.start+Re.count-Ge.start):(++ze,Le[ze]=Re)}Le.length=ze+1;const de=t.getParameter(n.UNPACK_ROW_LENGTH),me=t.getParameter(n.UNPACK_SKIP_PIXELS),Ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let st=0,Ge=Le.length;st<Ge;st++){const Re=Le[st],ot=Math.floor(Re.start/4),ht=Math.ceil(Re.count/4),ut=ot%T.width,ee=Math.floor(ot/T.width),Ve=ht,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(n.TEXTURE_2D,0,ut,ee,Ve,pe,ie,le,T.data)}$.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,de),t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function Ae($,T,ie){let le=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=n.TEXTURE_3D);const he=Ye($,T),Le=T.source;t.bindTexture(le,$.__webglTexture,n.TEXTURE0+ie);const ze=i.get(Le);if(Le.version!==ze.__version||he===!0){if(t.activeTexture(n.TEXTURE0+ie),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const pe=Ut.getPrimaries(Ut.workingColorSpace),Be=T.colorSpace===gs?null:Ut.getPrimaries(T.colorSpace),We=T.colorSpace===gs||pe===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let me=p(T.image,!1,s.maxTextureSize);me=en(T,me);const Ue=o.convert(T.format,T.colorSpace),st=o.convert(T.type);let Ge=y(T.internalFormat,Ue,st,T.normalized,T.colorSpace,T.isVideoTexture);Ce(le,T);let Re;const ot=T.mipmaps,ht=T.isVideoTexture!==!0,ut=ze.__version===void 0||he===!0,ee=Le.dataReady,Ve=R(T,me);if(T.isDepthTexture)Ge=C(T.format===Ds,T.type),ut&&(ht?t.texStorage2D(n.TEXTURE_2D,1,Ge,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Ge,me.width,me.height,0,Ue,st,null));else if(T.isDataTexture)if(ot.length>0){ht&&ut&&t.texStorage2D(n.TEXTURE_2D,Ve,Ge,ot[0].width,ot[0].height);for(let pe=0,Be=ot.length;pe<Be;pe++)Re=ot[pe],ht?ee&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Re.width,Re.height,Ue,st,Re.data):t.texImage2D(n.TEXTURE_2D,pe,Ge,Re.width,Re.height,0,Ue,st,Re.data);T.generateMipmaps=!1}else ht?(ut&&t.texStorage2D(n.TEXTURE_2D,Ve,Ge,me.width,me.height),ee&&te(T,me,Ue,st)):t.texImage2D(n.TEXTURE_2D,0,Ge,me.width,me.height,0,Ue,st,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,Ge,ot[0].width,ot[0].height,me.depth);for(let pe=0,Be=ot.length;pe<Be;pe++)if(Re=ot[pe],T.format!==vi)if(Ue!==null)if(ht){if(ee)if(T.layerUpdates.size>0){const We=th(Re.width,Re.height,T.format,T.type);for(const ge of T.layerUpdates){const it=Re.data.subarray(ge*We/Re.data.BYTES_PER_ELEMENT,(ge+1)*We/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,ge,Re.width,Re.height,1,Ue,it)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Re.width,Re.height,me.depth,Ue,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Ge,Re.width,Re.height,me.depth,0,Re.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Re.width,Re.height,me.depth,Ue,st,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Ge,Re.width,Re.height,me.depth,0,Ue,st,Re.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&ut&&t.texStorage2D(n.TEXTURE_2D,Ve,Ge,ot[0].width,ot[0].height);for(let pe=0,Be=ot.length;pe<Be;pe++)Re=ot[pe],T.format!==vi?Ue!==null?ht?ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,Re.width,Re.height,Ue,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Ge,Re.width,Re.height,0,Re.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?ee&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Re.width,Re.height,Ue,st,Re.data):t.texImage2D(n.TEXTURE_2D,pe,Ge,Re.width,Re.height,0,Ue,st,Re.data)}else if(T.isDataArrayTexture)if(ht){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,Ge,me.width,me.height,me.depth),ee)if(T.layerUpdates.size>0){const pe=th(me.width,me.height,T.format,T.type);for(const Be of T.layerUpdates){const We=me.data.subarray(Be*pe/me.data.BYTES_PER_ELEMENT,(Be+1)*pe/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,me.width,me.height,1,Ue,st,We)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ue,st,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,me.width,me.height,me.depth,0,Ue,st,me.data);else if(T.isData3DTexture)ht?(ut&&t.texStorage3D(n.TEXTURE_3D,Ve,Ge,me.width,me.height,me.depth),ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ue,st,me.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,me.width,me.height,me.depth,0,Ue,st,me.data);else if(T.isFramebufferTexture){if(ut)if(ht)t.texStorage2D(n.TEXTURE_2D,Ve,Ge,me.width,me.height);else{let pe=me.width,Be=me.height;for(let We=0;We<Ve;We++)t.texImage2D(n.TEXTURE_2D,We,Ge,pe,Be,0,Ue,st,null),pe>>=1,Be>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const pe=n.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),me.parentNode!==pe){pe.appendChild(me),h.add(T),pe.onpaint=Be=>{const We=Be.changedElements;for(const ge of h)We.includes(ge.image)&&(ge.needsUpdate=!0)},pe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,me);else{const We=n.RGBA,ge=n.RGBA,it=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,We,ge,it,me)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ht&&ut){const pe=Lt(ot[0]);t.texStorage2D(n.TEXTURE_2D,Ve,Ge,pe.width,pe.height)}for(let pe=0,Be=ot.length;pe<Be;pe++)Re=ot[pe],ht?ee&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ue,st,Re):t.texImage2D(n.TEXTURE_2D,pe,Ge,Ue,st,Re);T.generateMipmaps=!1}else if(ht){if(ut){const pe=Lt(me);t.texStorage2D(n.TEXTURE_2D,Ve,Ge,pe.width,pe.height)}ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ue,st,me)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Ue,st,me);g(T)&&b(le),ze.__version=Le.version,T.onUpdate&&T.onUpdate(T)}$.__version=T.version}function Ze($,T,ie){if(T.image.length!==6)return;const le=Ye($,T),he=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+ie);const Le=i.get(he);if(he.version!==Le.__version||le===!0){t.activeTexture(n.TEXTURE0+ie);const ze=Ut.getPrimaries(Ut.workingColorSpace),de=T.colorSpace===gs?null:Ut.getPrimaries(T.colorSpace),me=T.colorSpace===gs||ze===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ue=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,Ge=[];for(let ge=0;ge<6;ge++)!Ue&&!st?Ge[ge]=p(T.image[ge],!0,s.maxCubemapSize):Ge[ge]=st?T.image[ge].image:T.image[ge],Ge[ge]=en(T,Ge[ge]);const Re=Ge[0],ot=o.convert(T.format,T.colorSpace),ht=o.convert(T.type),ut=y(T.internalFormat,ot,ht,T.normalized,T.colorSpace),ee=T.isVideoTexture!==!0,Ve=Le.__version===void 0||le===!0,pe=he.dataReady;let Be=R(T,Re);Ce(n.TEXTURE_CUBE_MAP,T);let We;if(Ue){ee&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ut,Re.width,Re.height);for(let ge=0;ge<6;ge++){We=Ge[ge].mipmaps;for(let it=0;it<We.length;it++){const Je=We[it];T.format!==vi?ot!==null?ee?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,it,0,0,Je.width,Je.height,ot,Je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,it,ut,Je.width,Je.height,0,Je.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,it,0,0,Je.width,Je.height,ot,ht,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,it,ut,Je.width,Je.height,0,ot,ht,Je.data)}}}else{if(We=T.mipmaps,ee&&Ve){We.length>0&&Be++;const ge=Lt(Ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ut,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(st){ee?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ge[ge].width,Ge[ge].height,ot,ht,Ge[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ut,Ge[ge].width,Ge[ge].height,0,ot,ht,Ge[ge].data);for(let it=0;it<We.length;it++){const kt=We[it].image[ge].image;ee?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,it+1,0,0,kt.width,kt.height,ot,ht,kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,it+1,ut,kt.width,kt.height,0,ot,ht,kt.data)}}else{ee?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ot,ht,Ge[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ut,ot,ht,Ge[ge]);for(let it=0;it<We.length;it++){const Je=We[it];ee?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,it+1,0,0,ot,ht,Je.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,it+1,ut,ot,ht,Je.image[ge])}}}g(T)&&b(n.TEXTURE_CUBE_MAP),Le.__version=he.version,T.onUpdate&&T.onUpdate(T)}$.__version=T.version}function Oe($,T,ie,le,he,Le){const ze=o.convert(ie.format,ie.colorSpace),de=o.convert(ie.type),me=y(ie.internalFormat,ze,de,ie.normalized,ie.colorSpace),Ue=i.get(T),st=i.get(ie);if(st.__renderTarget=T,!Ue.__hasExternalTextures){const Ge=Math.max(1,T.width>>Le),Re=Math.max(1,T.height>>Le);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Le,me,Ge,Re,T.depth,0,ze,de,null):t.texImage2D(he,Le,me,Ge,Re,0,ze,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,$),Qt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,he,st.__webglTexture,0,Vt(T)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,he,st.__webglTexture,Le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct($,T,ie){if(n.bindRenderbuffer(n.RENDERBUFFER,$),T.depthBuffer){const le=T.depthTexture,he=le&&le.isDepthTexture?le.type:null,Le=C(T.stencilBuffer,he),ze=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Qt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(T),Le,T.width,T.height):ie?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(T),Le,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Le,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,$)}else{const le=T.textures;for(let he=0;he<le.length;he++){const Le=le[he],ze=o.convert(Le.format,Le.colorSpace),de=o.convert(Le.type),me=y(Le.internalFormat,ze,de,Le.normalized,Le.colorSpace);Qt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(T),me,T.width,T.height):ie?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(T),me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,me,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt($,T,ie){const le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,$),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(T.depthTexture);if(he.__renderTarget=T,(!he.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),le){if(he.__webglInit===void 0&&(he.__webglInit=!0,T.depthTexture.addEventListener("dispose",B)),he.__webglTexture===void 0){he.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,T.depthTexture);const Ue=o.convert(T.depthTexture.format),st=o.convert(T.depthTexture.type);let Ge;T.depthTexture.format===ts?Ge=n.DEPTH_COMPONENT24:T.depthTexture.format===Ds&&(Ge=n.DEPTH24_STENCIL8);for(let Re=0;Re<6;Re++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ge,T.width,T.height,0,Ue,st,null)}}else N(T.depthTexture,0);const Le=he.__webglTexture,ze=Vt(T),de=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+ie:n.TEXTURE_2D,me=T.depthTexture.format===Ds?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ts)Qt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,de,Le,0,ze):n.framebufferTexture2D(n.FRAMEBUFFER,me,de,Le,0);else if(T.depthTexture.format===Ds)Qt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,de,Le,0,ze):n.framebufferTexture2D(n.FRAMEBUFFER,me,de,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt($){const T=i.get($),ie=$.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==$.depthTexture){const le=$.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){const he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",he)};le.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=le}if($.depthTexture&&!T.__autoAllocateDepthBuffer)if(ie)for(let le=0;le<6;le++)Nt(T.__webglFramebuffer[le],$,le);else{const le=$.texture.mipmaps;le&&le.length>0?Nt(T.__webglFramebuffer[0],$,0):Nt(T.__webglFramebuffer,$,0)}else if(ie){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=n.createRenderbuffer(),ct(T.__webglDepthbuffer[le],$,!1);else{const he=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=T.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Le)}}else{const le=$.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ct(T.__webglDepthbuffer,$,!1);else{const he=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Le),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Le)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function wt($,T,ie){const le=i.get($);T!==void 0&&Oe(le.__webglFramebuffer,$,$.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ie!==void 0&&pt($)}function Ht($){const T=$.texture,ie=i.get($),le=i.get(T);$.addEventListener("dispose",S);const he=$.textures,Le=$.isWebGLCubeRenderTarget===!0,ze=he.length>1;if(ze||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=T.version,r.memory.textures++),Le){ie.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer[de]=[];for(let me=0;me<T.mipmaps.length;me++)ie.__webglFramebuffer[de][me]=n.createFramebuffer()}else ie.__webglFramebuffer[de]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)ie.__webglFramebuffer[de]=n.createFramebuffer()}else ie.__webglFramebuffer=n.createFramebuffer();if(ze)for(let de=0,me=he.length;de<me;de++){const Ue=i.get(he[de]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),r.memory.textures++)}if($.samples>0&&Qt($)===!1){ie.__webglMultisampledFramebuffer=n.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let de=0;de<he.length;de++){const me=he[de];ie.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ie.__webglColorRenderbuffer[de]);const Ue=o.convert(me.format,me.colorSpace),st=o.convert(me.type),Ge=y(me.internalFormat,Ue,st,me.normalized,me.colorSpace,$.isXRRenderTarget===!0),Re=Vt($);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Ge,$.width,$.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,ie.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),$.depthBuffer&&(ie.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(ie.__webglDepthRenderbuffer,$,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Le){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)Oe(ie.__webglFramebuffer[de][me],$,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,me);else Oe(ie.__webglFramebuffer[de],$,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(T)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let de=0,me=he.length;de<me;de++){const Ue=he[de],st=i.get(Ue);let Ge=n.TEXTURE_2D;($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(Ge=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ge,st.__webglTexture),Ce(Ge,Ue),Oe(ie.__webglFramebuffer,$,Ue,n.COLOR_ATTACHMENT0+de,Ge,0),g(Ue)&&b(Ge)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if(($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(de=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,le.__webglTexture),Ce(de,T),T.mipmaps&&T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)Oe(ie.__webglFramebuffer[me],$,T,n.COLOR_ATTACHMENT0,de,me);else Oe(ie.__webglFramebuffer,$,T,n.COLOR_ATTACHMENT0,de,0);g(T)&&b(de),t.unbindTexture()}$.depthBuffer&&pt($)}function xt($){const T=$.textures;for(let ie=0,le=T.length;ie<le;ie++){const he=T[ie];if(g(he)){const Le=P($),ze=i.get(he).__webglTexture;t.bindTexture(Le,ze),b(Le),t.unbindTexture()}}}const _t=[],Pt=[];function un($){if($.samples>0){if(Qt($)===!1){const T=$.textures,ie=$.width,le=$.height;let he=n.COLOR_BUFFER_BIT;const Le=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get($),de=T.length>1;if(de)for(let Ue=0;Ue<T.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);const me=$.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if($.resolveDepthBuffer&&($.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),$.stencilBuffer&&$.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Ue]);const st=i.get(T[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,ie,le,0,0,ie,le,he,n.NEAREST),l===!0&&(_t.length=0,Pt.length=0,_t.push(n.COLOR_ATTACHMENT0+Ue),$.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&(_t.push(Le),Pt.push(Le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Ue=0;Ue<T.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Ue]);const st=i.get(T[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if($.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&l){const T=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Vt($){return Math.min(s.maxSamples,$.samples)}function Qt($){const T=i.get($);return $.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function J($){const T=r.render.frame;c.get($)!==T&&(c.set($,T),$.update())}function en($,T){const ie=$.colorSpace,le=$.format,he=$.type;return $.isCompressedTexture===!0||$.isVideoTexture===!0||ie!==Ia&&ie!==gs&&(Ut.getTransfer(ie)===$t?(le!==vi||he!==ti)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",ie)),T}function Lt($){return typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement?(u.width=$.naturalWidth||$.width,u.height=$.naturalHeight||$.height):typeof VideoFrame<"u"&&$ instanceof VideoFrame?(u.width=$.displayWidth,u.height=$.displayHeight):(u.width=$.width,u.height=$.height),u}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.getTextureUnits=V,this.setTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=A,this.setTexture3D=U,this.setTextureCube=I,this.rebindTextures=wt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=un,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Qt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function dy(n,e){function t(i,s=gs){let o;const r=Ut.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Uu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ff)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nf)return n.BYTE;if(i===Of)return n.SHORT;if(i===ur)return n.UNSIGNED_SHORT;if(i===Iu)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===Bf)return n.ALPHA;if(i===zf)return n.RGB;if(i===vi)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===Hf)return n.RED;if(i===Ou)return n.RED_INTEGER;if(i===Os)return n.RG;if(i===Fu)return n.RG_INTEGER;if(i===ku)return n.RGBA_INTEGER;if(i===xa||i===ya||i===Ma||i===Sa)if(r===$t)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===xa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===xa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cc||i===Rc||i===Pc||i===Lc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Cc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dc||i===Ic||i===Uc||i===Nc||i===Oc||i===La||i===Fc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Dc||i===Ic)return r===$t?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Uc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nc)return o.COMPRESSED_R11_EAC;if(i===Oc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===La)return o.COMPRESSED_RG11_EAC;if(i===Fc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kc||i===Bc||i===zc||i===Hc||i===Gc||i===Vc||i===Wc||i===$c||i===Xc||i===qc||i===Yc||i===Kc||i===Zc||i===Jc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===kc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jc)return r===$t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jc||i===Qc||i===eu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===jc)return r===$t?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tu||i===nu||i===Da||i===iu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===tu)return o.COMPRESSED_RED_RGTC1_EXT;if(i===nu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Da)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===iu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`;class py{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new jf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new pn({vertexShader:hy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class my extends Bs{constructor(e,t){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",p=new py,g={},b=t.getContextAttributes();let P=null,y=null;const C=[],R=[],B=new lt;let S=null,_=null;const M=new Xn;M.viewport=new Kt;const F=new Xn;F.viewport=new Kt;const O=[M,F],W=new vg;let V=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=C[Y];return te===void 0&&(te=new _l,C[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=C[Y];return te===void 0&&(te=new _l,C[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=C[Y];return te===void 0&&(te=new _l,C[Y]=te),te.getHandSpace()};function z(Y){const te=R.indexOf(Y.inputSource);if(te===-1)return;const Ae=C[te];Ae!==void 0&&(Ae.update(Y.inputSource,Y.frame,u||r),Ae.dispatchEvent({type:Y.type,data:Y.inputSource}))}function E(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",N);for(let Y=0;Y<C.length;Y++){const te=R[Y];te!==null&&(R[Y]=null,C[Y].disconnect(te))}V=null,D=null,p.reset();for(const Y in g)delete g[Y];if(e.setRenderTarget(P),f=null,d=null,h=null,s=null,y=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(B.width,B.height,!1),_!==null){const Y=_.camera;Y.fov=_.fov,Y.zoom=_.zoom,Y.updateProjectionMatrix(),_=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,i.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",E),s.addEventListener("inputsourceschange",N),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(B),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ze=null,Oe=null;b.depth&&(Oe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=b.stencil?Ds:ts,Ze=b.stencil?dr:Oi);const ct={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new An(d.textureWidth,d.textureHeight,{format:vi,type:ti,depthTexture:new mr(d.textureWidth,d.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Ae={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new An(f.framebufferWidth,f.framebufferHeight,{format:vi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(Y){for(let te=0;te<Y.removed.length;te++){const Ae=Y.removed[te],Ze=R.indexOf(Ae);Ze>=0&&(R[Ze]=null,C[Ze].disconnect(Ae))}for(let te=0;te<Y.added.length;te++){const Ae=Y.added[te];let Ze=R.indexOf(Ae);if(Ze===-1){for(let ct=0;ct<C.length;ct++)if(ct>=R.length){R.push(Ae),Ze=ct;break}else if(R[ct]===null){R[ct]=Ae,Ze=ct;break}if(Ze===-1)break}const Oe=C[Ze];Oe&&Oe.connect(Ae)}}const A=new X,U=new X;function I(Y,te,Ae){A.setFromMatrixPosition(te.matrixWorld),U.setFromMatrixPosition(Ae.matrixWorld);const Ze=A.distanceTo(U),Oe=te.projectionMatrix.elements,ct=Ae.projectionMatrix.elements,Nt=Oe[14]/(Oe[10]-1),pt=Oe[14]/(Oe[10]+1),wt=(Oe[9]+1)/Oe[5],Ht=(Oe[9]-1)/Oe[5],xt=(Oe[8]-1)/Oe[0],_t=(ct[8]+1)/ct[0],Pt=Nt*xt,un=Nt*_t,Vt=Ze/(-xt+_t),Qt=Vt*-xt;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Qt),Y.translateZ(Vt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Oe[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const J=Nt+Vt,en=pt+Vt,Lt=Pt-Qt,$=un+(Ze-Qt),T=wt*pt/en*J,ie=Ht*pt/en*J;Y.projectionMatrix.makePerspective(Lt,$,T,ie,J,en),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ne(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let te=Y.near,Ae=Y.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),W.near=F.near=M.near=te,W.far=F.far=M.far=Ae,(V!==W.near||D!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),V=W.near,D=W.far),W.layers.mask=Y.layers.mask|6,M.layers.mask=W.layers.mask&-5,F.layers.mask=W.layers.mask&-3;const Ze=Y.parent,Oe=W.cameras;ne(W,Ze);for(let ct=0;ct<Oe.length;ct++)ne(Oe[ct],Ze);Oe.length===2?I(W,M,F):W.projectionMatrix.copy(M.projectionMatrix),_===null&&Y.isPerspectiveCamera&&(_={camera:Y,fov:Y.fov,zoom:Y.zoom}),ae(Y,W,Ze)};function ae(Y,te,Ae){Ae===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(Ae.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=bo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(Y){return g[Y]};let fe=null;function Ce(Y,te){if(c=te.getViewerPose(u||r),m=te,c!==null){const Ae=c.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ze=!1;Ae.length!==W.cameras.length&&(W.cameras.length=0,Ze=!0);for(let pt=0;pt<Ae.length;pt++){const wt=Ae[pt];let Ht=null;if(f!==null)Ht=f.getViewport(wt);else{const _t=h.getViewSubImage(d,wt);Ht=_t.viewport,pt===0&&(e.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),e.setRenderTarget(y))}let xt=O[pt];xt===void 0&&(xt=new Xn,xt.layers.enable(pt),xt.viewport=new Kt,O[pt]=xt),xt.matrix.fromArray(wt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(wt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),pt===0&&(W.matrix.copy(xt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ze===!0&&W.cameras.push(xt)}const Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const pt=h.getDepthInformation(Ae[0]);pt&&pt.isValid&&pt.texture&&p.init(pt,s.renderState)}if(Oe&&Oe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let pt=0;pt<Ae.length;pt++){const wt=Ae[pt].camera;if(wt){let Ht=g[wt];Ht||(Ht=new jf,g[wt]=Ht);const xt=h.getCameraImage(wt);Ht.sourceTexture=xt}}}}for(let Ae=0;Ae<C.length;Ae++){const Ze=R[Ae],Oe=C[Ae];Ze!==null&&Oe!==void 0&&Oe.update(Ze,te,u||r)}fe&&fe(Y,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}const Ye=new sp;Ye.setAnimationLoop(Ce),this.setAnimationLoop=function(Y){fe=Y},this.dispose=function(){}}}const gy=new jt,dp=new Mt;dp.set(-1,0,0,0,1,0,0,0,1);function vy(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Qf(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,b,P,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(p,g):g.isMeshLambertMaterial?(o(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(p,g),h(p,g)):g.isMeshPhongMaterial?(o(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(o(p,g),m(p,g)):g.isMeshDepthMaterial?o(p,g):g.isMeshDistanceMaterial?(o(p,g),x(p,g)):g.isMeshNormalMaterial?o(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,b,P):g.isSpriteMaterial?u(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Zn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Zn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const b=e.get(g),P=b.envMap,y=b.envMapRotation;P&&(p.envMap.value=P,p.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(y)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(dp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,b,P){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=P*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,b){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const b=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _y(n,e,t,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,C){const R=C.program;i.uniformBlockBinding(y,R)}function u(y,C){let R=s[y.id];R===void 0&&(p(y),R=c(y),s[y.id]=R,y.addEventListener("dispose",b));const B=C.program;i.updateUBOMapping(y,B);const S=e.render.frame;o[y.id]!==S&&(d(y),o[y.id]=S)}function c(y){const C=h();y.__bindingPointIndex=C;const R=n.createBuffer(),B=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,B,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,R),R}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return Bt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const C=s[y.id],R=y.uniforms,B=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let S=0,_=R.length;S<_;S++){const M=R[S];if(Array.isArray(M))for(let F=0,O=M.length;F<O;F++)f(M[F],S,F,B);else f(M,S,0,B)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,C,R,B){if(x(y,C,R,B)===!0){const S=y.__offset,_=y.value;if(Array.isArray(_)){let M=0;for(let F=0;F<_.length;F++){const O=_[F],W=g(O);m(O,y.__data,M),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(M+=W.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function m(y,C,R){typeof y=="number"||typeof y=="boolean"?C[0]=y:y.isMatrix3?(C[0]=y.elements[0],C[1]=y.elements[1],C[2]=y.elements[2],C[3]=0,C[4]=y.elements[3],C[5]=y.elements[4],C[6]=y.elements[5],C[7]=0,C[8]=y.elements[6],C[9]=y.elements[7],C[10]=y.elements[8],C[11]=0):ArrayBuffer.isView(y)?C.set(new y.constructor(y.buffer,y.byteOffset,C.length)):y.toArray(C,R)}function x(y,C,R,B){const S=y.value,_=C+"_"+R;if(B[_]===void 0)return typeof S=="number"||typeof S=="boolean"?B[_]=S:ArrayBuffer.isView(S)?B[_]=S.slice():B[_]=S.clone(),!0;{const M=B[_];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return B[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function p(y){const C=y.uniforms;let R=0;const B=16;for(let _=0,M=C.length;_<M;_++){const F=Array.isArray(C[_])?C[_]:[C[_]];for(let O=0,W=F.length;O<W;O++){const V=F[O],D=Array.isArray(V.value)?V.value:[V.value];for(let z=0,E=D.length;z<E;z++){const N=D[z],A=g(N),U=R%B,I=U%A.boundary,ne=U+I;R+=I,ne!==0&&B-ne<A.storage&&(R+=B-ne),V.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=R,R+=A.storage}}}const S=R%B;return S>0&&(R+=B-S),y.__size=R,y.__cache={},this}function g(y){const C={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(C.boundary=4,C.storage=4):y.isVector2?(C.boundary=8,C.storage=8):y.isVector3||y.isColor?(C.boundary=16,C.storage=12):y.isVector4?(C.boundary=16,C.storage=16):y.isMatrix3?(C.boundary=48,C.storage=48):y.isMatrix4?(C.boundary=64,C.storage=64):y.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(C.boundary=16,C.storage=y.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",y),C}function b(y){const C=y.target;C.removeEventListener("dispose",b);const R=r.indexOf(C.__bindingPointIndex);r.splice(R,1),n.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function P(){for(const y in s)n.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:u,dispose:P}}const xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function yy(){return wi===null&&(wi=new jm(xy,16,16,Os,Un),wi.name="DFG_LUT",wi.minFilter=Mn,wi.magFilter=Mn,wi.wrapS=Zi,wi.wrapT=Zi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class My{constructor(e={}){const{canvas:t=hm(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ti}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const x=f,p=new Set([ku,Fu,Ou]),g=new Set([ti,Oi,ur,dr,Uu,Nu]),b=new Uint32Array(4),P=new Int32Array(4),y=new X;let C=null,R=null;const B=[],S=[];let _=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let F=!1,O=null,W=null,V=null,D=null;this._outputColorSpace=fn;let z=0,E=0,N=null,A=-1,U=null;const I=new Kt,ne=new Kt;let ae=null;const fe=new Qe(0);let Ce=0,Ye=t.width,Y=t.height,te=1,Ae=null,Ze=null;const Oe=new Kt(0,0,Ye,Y),ct=new Kt(0,0,Ye,Y);let Nt=!1;const pt=new Wu;let wt=!1,Ht=!1;const xt=new jt,_t=new X,Pt=new Kt,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function Qt(){return N===null?te:1}let J=i;function en(w,H){return t.getContext(w,H)}let Lt,$,T,ie,le,he,Le,ze,de,me,Ue,st,Ge,Re,ot,ht,ut,ee,Ve,pe,Be,We,ge;try{const w={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tu}`),t.addEventListener("webglcontextlost",kt,!1),t.addEventListener("webglcontextrestored",Dt,!1),t.addEventListener("webglcontextcreationerror",Cn,!1),J===null){const H="webgl2";if(J=en(H,w),J===null)throw en(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(w){throw t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",Dt,!1),t.removeEventListener("webglcontextcreationerror",Cn,!1),Bt("WebGLRenderer: "+w.message),w}function it(){Lt=new y1(J),Lt.init(),Be=new dy(J,Lt),$=new u1(J,Lt,e,Be),T=new cy(J,Lt),$.reversedDepthBuffer&&d&&T.buffers.depth.setReversed(!0),W=J.createFramebuffer(),V=J.createFramebuffer(),D=J.createFramebuffer(),ie=new b1(J),le=new Kx,he=new uy(J,Lt,T,le,$,Be,ie),Le=new x1(M),ze=new Eg(J),We=new l1(J,ze),de=new M1(J,ze,ie,We),me=new E1(J,de,ze,We,ie),ee=new w1(J,$,he),ot=new d1(le),Ue=new Yx(M,Le,Lt,$,We,ot),st=new vy(M,le),Ge=new Jx,Re=new iy(Lt),ut=new a1(M,Le,T,me,m,l),ht=new ly(M,me,$),ge=new _y(J,ie,$,T),Ve=new c1(J,Lt,ie),pe=new S1(J,Lt,ie),ie.programs=Ue.programs,M.capabilities=$,M.extensions=Lt,M.properties=le,M.renderLists=Ge,M.shadowMap=ht,M.state=T,M.info=ie}x!==ti&&(_=new A1(x,t.width,t.height,a,s,o));const Je=new my(M,J);this.xr=Je,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const w=Lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(w){w!==void 0&&(te=w,this.setSize(Ye,Y,!1))},this.getSize=function(w){return w.set(Ye,Y)},this.setSize=function(w,H,Q=!0){if(Je.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ye=w,Y=H,t.width=Math.floor(w*te),t.height=Math.floor(H*te),Q===!0&&(t.style.width=w+"px",t.style.height=H+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(Ye*te,Y*te).floor()},this.setDrawingBufferSize=function(w,H,Q){Ye=w,Y=H,te=Q,t.width=Math.floor(w*Q),t.height=Math.floor(H*Q),this.setViewport(0,0,w,H)},this.setEffects=function(w){if(x===ti){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let H=0;H<w.length;H++)if(w[H].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Oe)},this.setViewport=function(w,H,Q,K){w.isVector4?Oe.set(w.x,w.y,w.z,w.w):Oe.set(w,H,Q,K),T.viewport(I.copy(Oe).multiplyScalar(te).round())},this.getScissor=function(w){return w.copy(ct)},this.setScissor=function(w,H,Q,K){w.isVector4?ct.set(w.x,w.y,w.z,w.w):ct.set(w,H,Q,K),T.scissor(ne.copy(ct).multiplyScalar(te).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(w){T.setScissorTest(Nt=w)},this.setOpaqueSort=function(w){Ae=w},this.setTransparentSort=function(w){Ze=w},this.getClearColor=function(w){return w.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,Q=!0){let K=0;if(w){let Z=!1;if(N!==null){const ve=N.texture.format;Z=p.has(ve)}if(Z){const ve=N.texture.type,we=g.has(ve),Ee=ut.getClearColor(),Fe=ut.getClearAlpha(),He=Ee.r,dt=Ee.g,Se=Ee.b;we?(b[0]=He,b[1]=dt,b[2]=Se,b[3]=Fe,J.clearBufferuiv(J.COLOR,0,b)):(P[0]=He,P[1]=dt,P[2]=Se,P[3]=Fe,J.clearBufferiv(J.COLOR,0,P))}else K|=J.COLOR_BUFFER_BIT}H&&(K|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&J.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",Dt,!1),t.removeEventListener("webglcontextcreationerror",Cn,!1),ut.dispose(),Ge.dispose(),Re.dispose(),le.dispose(),Le.dispose(),me.dispose(),We.dispose(),ge.dispose(),Ue.dispose(),Je.dispose(),Je.removeEventListener("sessionstart",Bi),Je.removeEventListener("sessionend",ss),ni.stop()};function kt(w){w.preventDefault(),Na("WebGLRenderer: Context Lost."),F=!0}function Dt(){Na("WebGLRenderer: Context Restored."),F=!1;const w=ie.autoReset,H=ht.enabled,Q=ht.autoUpdate,K=ht.needsUpdate,Z=ht.type;it(),ie.autoReset=w,ht.enabled=H,ht.autoUpdate=Q,ht.needsUpdate=K,ht.type=Z}function Cn(w){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Gn(w){const H=w.target;H.removeEventListener("dispose",Gn),Jn(H)}function Jn(w){is(w),le.remove(w)}function is(w){const H=le.get(w).programs;H!==void 0&&(H.forEach(function(Q){Ue.releaseProgram(Q)}),w.isShaderMaterial&&Ue.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,Q,K,Z,ve){H===null&&(H=un);const we=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ee=Ne(w,H,Q,K,Z);T.setMaterial(K,we);let Fe=Q.index,He=1;if(K.wireframe===!0){if(Fe=de.getWireframeAttribute(Q),Fe===void 0)return;He=2}const dt=Q.drawRange,Se=Q.attributes.position;let ke=dt.start*He,mt=(dt.start+dt.count)*He;ve!==null&&(ke=Math.max(ke,ve.start*He),mt=Math.min(mt,(ve.start+ve.count)*He)),Fe!==null?(ke=Math.max(ke,0),mt=Math.min(mt,Fe.count)):Se!=null&&(ke=Math.max(ke,0),mt=Math.min(mt,Se.count));const At=mt-ke;if(At<0||At===1/0)return;We.setup(Z,K,Ee,Q,Fe);let qe,$e=Ve;if(Fe!==null&&(qe=ze.get(Fe),$e=pe,$e.setIndex(qe)),Z.isMesh)K.wireframe===!0?(T.setLineWidth(K.wireframeLinewidth*Qt()),$e.setMode(J.LINES)):$e.setMode(J.TRIANGLES);else if(Z.isLine){let _e=K.linewidth;_e===void 0&&(_e=1),T.setLineWidth(_e*Qt()),Z.isLineSegments?$e.setMode(J.LINES):Z.isLineLoop?$e.setMode(J.LINE_LOOP):$e.setMode(J.LINE_STRIP)}else Z.isPoints?$e.setMode(J.POINTS):Z.isSprite&&$e.setMode(J.TRIANGLES);if(Z.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))$e.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const _e=Z._multiDrawStarts,be=Z._multiDrawCounts,nt=Z._multiDrawCount,et=Fe?ze.get(Fe).bytesPerElement:1,Gt=le.get(K).currentProgram.getUniforms();for(let rn=0;rn<nt;rn++)Gt.setValue(J,"_gl_DrawID",rn),$e.render(_e[rn]/et,be[rn])}else if(Z.isInstancedMesh)$e.renderInstances(ke,At,Z.count);else if(Q.isInstancedBufferGeometry){const _e=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,be=Math.min(Q.instanceCount,_e);$e.renderInstances(ke,At,be)}else $e.render(ke,At)};function ki(w,H,Q,K){O!==null&&w.isNodeMaterial&&O.setObject(K,w),wt===!0&&ot.setState(w,Q,!1),w.transparent===!0&&w.side===ri&&w.forceSinglePass===!1?(w.side=Zn,w.needsUpdate=!0,tn(w,H,K),w.side=Us,w.needsUpdate=!0,tn(w,H,K),w.side=ri):tn(w,H,K)}this.compile=function(w,H,Q=null){Q===null&&(Q=w),O!==null&&O.renderStart(w,H,Q),R=Re.get(Q),R.init(H),S.push(R),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(R.pushLight(Z),Z.castShadow&&R.pushShadow(Z))}),w!==Q&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(R.pushLight(Z),Z.castShadow&&R.pushShadow(Z))}),R.setupLights(),O!==null&&O.updateLights(R.state.lightsArray),Ht=this.localClippingEnabled,wt=ot.init(this.clippingPlanes,Ht),wt===!0&&ot.setGlobalState(this.clippingPlanes,H),O!==null&&ht.render(R.state.shadowsArray,Q,H);const K=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const ve=Z.material;if(ve)if(Array.isArray(ve))for(let we=0;we<ve.length;we++){const Ee=ve[we];ki(Ee,Q,H,Z),K.add(Ee)}else ki(ve,Q,H,Z),K.add(ve)}),R=S.pop(),O!==null&&O.renderEnd(),K},this.compileAsync=function(w,H,Q=null){const K=this.compile(w,H,Q);return new Promise(Z=>{function ve(){if(K.forEach(function(we){const Fe=le.get(we).currentProgram;(Fe===void 0||Fe.isReady())&&K.delete(we)}),K.size===0){Z(w);return}setTimeout(ve,10)}Lt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ci=null;function Hs(w){ci&&ci(w)}function Bi(){ni.stop()}function ss(){ni.start()}const ni=new sp;ni.setAnimationLoop(Hs),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(w){ci=w,Je.setAnimationLoop(w),w===null?ni.stop():ni.start()},Je.addEventListener("sessionstart",Bi),Je.addEventListener("sessionend",ss),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(w,H);const Q=Je.enabled===!0&&Je.isPresenting===!0,K=_!==null&&(N===null||Q)&&_.begin(M,N);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(H),H=Je.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,H,N),R=Re.get(w,S.length),R.init(H),R.state.textureUnits=he.getTextureUnits(),S.push(R),xt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),pt.setFromProjectionMatrix(xt,Di,H.reversedDepth),Ht=this.localClippingEnabled,wt=ot.init(this.clippingPlanes,Ht),C=Ge.get(w,B.length),C.init(),B.push(C),Je.enabled===!0&&Je.isPresenting===!0){const we=M.xr.getDepthSensingMesh();we!==null&&xs(we,H,-1/0,M.sortObjects)}xs(w,H,0,M.sortObjects),C.finish(),O!==null&&O.updateLights(R.state.lightsArray),M.sortObjects===!0&&C.sort(Ae,Ze),Vt=Je.enabled===!1||Je.isPresenting===!1||Je.hasDepthSensing()===!1,Vt&&ut.addToRenderList(C,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),wt===!0&&ot.beginShadows();const Z=R.state.shadowsArray;if(ht.render(Z,w,H),wt===!0&&ot.endShadows(),(K&&_.hasRenderPass())===!1){const we=C.opaque,Ee=C.transmissive;if(R.setupLights(),H.isArrayCamera){const Fe=H.cameras;if(Ee.length>0)for(let He=0,dt=Fe.length;He<dt;He++){const Se=Fe[He];rs(we,Ee,w,Se)}Vt&&ut.render(w);for(let He=0,dt=Fe.length;He<dt;He++){const Se=Fe[He];os(C,w,Se,Se.viewport)}}else Ee.length>0&&rs(we,Ee,w,H),Vt&&ut.render(w),os(C,w,H)}N!==null&&E===0&&(he.updateMultisampleRenderTarget(N),he.updateRenderTargetMipmap(N)),K&&_.end(M),w.isScene===!0&&w.onAfterRender(M,w,H),We.resetDefaultState(),A=-1,U=null,S.pop(),S.length>0?(R=S[S.length-1],he.setTextureUnits(R.state.textureUnits),wt===!0&&ot.setGlobalState(M.clippingPlanes,R.state.camera)):R=null,B.pop(),B.length>0?C=B[B.length-1]:C=null,O!==null&&O.renderEnd()};function xs(w,H,Q,K){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLightProbeGrid)R.pushLightProbeGrid(w);else if(w.isLight)R.pushLight(w),w.castShadow&&R.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(pt)){K&&Pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);const we=me.update(w),Ee=w.material;Ee.visible&&C.push(w,we,Ee,Q,Pt.z,null,H)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(pt))){const we=me.update(w),Ee=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pt.copy(w.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Pt.copy(we.boundingSphere.center)),Pt.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(Ee)){const Fe=we.groups;for(let He=0,dt=Fe.length;He<dt;He++){const Se=Fe[He],ke=Ee[Se.materialIndex];ke&&ke.visible&&C.push(w,we,ke,Q,Pt.z,Se,H)}}else Ee.visible&&C.push(w,we,Ee,Q,Pt.z,null,H)}}const ve=w.children;for(let we=0,Ee=ve.length;we<Ee;we++)xs(ve[we],H,Q,K)}function os(w,H,Q,K){const{opaque:Z,transmissive:ve,transparent:we}=w;R.setupLightsView(Q),wt===!0&&ot.setGlobalState(M.clippingPlanes,Q),K&&T.viewport(I.copy(K)),Z.length>0&&zi(Z,H,Q),ve.length>0&&zi(ve,H,Q),we.length>0&&zi(we,H,Q),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function rs(w,H,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[K.id]===void 0){const ke=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[K.id]=new An(1,1,{generateMipmaps:!0,type:ke?Un:ti,minFilter:Ls,samples:Math.max(4,$.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}const ve=R.state.transmissionRenderTarget[K.id],we=K.viewport||I;ve.setSize(we.z*M.transmissionResolutionScale,we.w*M.transmissionResolutionScale);const Ee=M.getRenderTarget(),Fe=M.getActiveCubeFace(),He=M.getActiveMipmapLevel();M.setRenderTarget(ve),M.getClearColor(fe),Ce=M.getClearAlpha(),Ce<1&&M.setClearColor(16777215,.5),M.clear(),Vt&&ut.render(Q);const dt=M.toneMapping;M.toneMapping=Ni;const Se=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),R.setupLightsView(K),wt===!0&&ot.setGlobalState(M.clippingPlanes,K),zi(w,Q,K),he.updateMultisampleRenderTarget(ve),he.updateRenderTargetMipmap(ve),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let mt=0,At=H.length;mt<At;mt++){const qe=H[mt],{object:$e,geometry:_e,material:be,group:nt}=qe;if(be.side===ri&&$e.layers.test(K.layers)){const et=be.side;be.side=Zn,be.needsUpdate=!0,xe($e,Q,K,_e,be,nt),be.side=et,be.needsUpdate=!0,ke=!0}}ke===!0&&(he.updateMultisampleRenderTarget(ve),he.updateRenderTargetMipmap(ve))}M.setRenderTarget(Ee,Fe,He),M.setClearColor(fe,Ce),Se!==void 0&&(K.viewport=Se),M.toneMapping=dt}function zi(w,H,Q){const K=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,ve=w.length;Z<ve;Z++){const we=w[Z],{object:Ee,geometry:Fe,group:He}=we;let dt=we.material;dt.allowOverride===!0&&K!==null&&(dt=K),Ee.layers.test(Q.layers)&&xe(Ee,H,Q,Fe,dt,He)}}function xe(w,H,Q,K,Z,ve){O!==null&&Z.isNodeMaterial&&O.setObject(w,Z),w.onBeforeRender(M,H,Q,K,Z,ve),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(M,H,Q,K,w,ve),Z.transparent===!0&&Z.side===ri&&Z.forceSinglePass===!1?(Z.side=Zn,Z.needsUpdate=!0,M.renderBufferDirect(Q,H,K,Z,w,ve),Z.side=Us,Z.needsUpdate=!0,M.renderBufferDirect(Q,H,K,Z,w,ve),Z.side=ri):M.renderBufferDirect(Q,H,K,Z,w,ve),w.onAfterRender(M,H,Q,K,Z,ve)}function tn(w,H,Q){H.isScene!==!0&&(H=un);const K=le.get(w),Z=R.state.lights,ve=R.state.shadowsArray,we=Z.state.version,Ee=Ue.getParameters(w,Z.state,ve,H,Q,R.state.lightProbeGridArray),Fe=Ue.getProgramCacheKey(Ee);let He=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;const dt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=Le.get(w.envMap||K.environment,dt),K.envMapRotation=K.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,He===void 0&&(w.addEventListener("dispose",Gn),He=new Map,K.programs=He);let Se=He.get(Fe);if(Se!==void 0){if(K.currentProgram===Se&&K.lightsStateVersion===we)return oe(w,Ee),Se}else Ee.uniforms=Ue.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,Q,Ee),w.onBeforeCompile(Ee,M),Se=Ue.acquireProgram(Ee,Fe),He.set(Fe,Se),K.uniforms=Ee.uniforms;const ke=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=ot.uniform),oe(w,Ee),K.needsLights=De(w),K.lightsStateVersion=we,K.needsLights&&(ke.ambientLightColor.value=Z.state.ambient,ke.lightProbe.value=Z.state.probe,ke.sunLights.value=Z.state.sun,ke.sunLightShadows.value=Z.state.sunShadow,ke.directionalLights.value=Z.state.directional,ke.directionalLightShadows.value=Z.state.directionalShadow,ke.spotLights.value=Z.state.spot,ke.spotLightShadows.value=Z.state.spotShadow,ke.rectAreaLights.value=Z.state.rectArea,ke.ltc_1.value=Z.state.rectAreaLTC1,ke.ltc_2.value=Z.state.rectAreaLTC2,ke.pointLights.value=Z.state.point,ke.pointLightShadows.value=Z.state.pointShadow,ke.hemisphereLights.value=Z.state.hemi,ke.sunShadowMatrix.value=Z.state.sunShadowMatrix,ke.sunShadowCascade.value=Z.state.sunShadowCascade,ke.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ke.spotLightMatrix.value=Z.state.spotLightMatrix,ke.spotLightMap.value=Z.state.spotLightMap,ke.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.lightProbeGrid=R.state.lightProbeGridArray.length>0,K.currentProgram=Se,K.uniformsList=null,Se}function k(w){if(w.uniformsList===null){const H=w.currentProgram.getUniforms();w.uniformsList=ba.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function oe(w,H){const Q=le.get(w);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function ue(w,H){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;y.setFromMatrixPosition(H.matrixWorld);for(let Q=0,K=w.length;Q<K;Q++){const Z=w[Q];if(Z.texture!==null&&Z.boundingBox.containsPoint(y))return Z}return null}function Ne(w,H,Q,K,Z){H.isScene!==!0&&(H=un),he.resetTextureUnits();const ve=H.fog,we=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,Ee=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ut.workingColorSpace,Fe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,He=Le.get(K.envMap||we,Fe),dt=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Se=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ke=!!Q.morphAttributes.position,mt=!!Q.morphAttributes.normal,At=!!Q.morphAttributes.color;let qe=Ni;K.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(qe=M.toneMapping);const $e=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,_e=$e!==void 0?$e.length:0,be=le.get(K),nt=R.state.lights;if(wt===!0&&(Ht===!0||w!==U)){const Rt=w===U&&K.id===A;ot.setState(K,w,Rt)}let et=!1;K.version===be.__version?(be.needsLights&&be.lightsStateVersion!==nt.state.version||be.outputColorSpace!==Ee||Z.isBatchedMesh&&be.batching===!1||!Z.isBatchedMesh&&be.batching===!0||Z.isBatchedMesh&&be.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&be.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&be.instancing===!1||!Z.isInstancedMesh&&be.instancing===!0||Z.isSkinnedMesh&&be.skinning===!1||!Z.isSkinnedMesh&&be.skinning===!0||Z.isInstancedMesh&&be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&be.instancingMorph===!1&&Z.morphTexture!==null||be.envMap!==He||K.fog===!0&&be.fog!==ve||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==ot.numPlanes||be.numIntersection!==ot.numIntersection)||be.vertexAlphas!==dt||be.vertexTangents!==Se||be.morphTargets!==ke||be.morphNormals!==mt||be.morphColors!==At||be.toneMapping!==qe||be.morphTargetsCount!==_e||!!be.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(et=!0):(et=!0,be.__version=K.version);let Gt=be.currentProgram;et===!0&&(Gt=tn(K,H,Z),O&&K.isNodeMaterial&&O.onUpdateProgram(K,Gt,be));let rn=!1,St=!1,Ct=!1;const rt=Gt.getUniforms(),yt=be.uniforms;if(T.useProgram(Gt.program)&&(rn=!0,St=!0,Ct=!0),K.id!==A&&(A=K.id,St=!0),be.needsLights){const Rt=ue(R.state.lightProbeGridArray,Z);be.lightProbeGrid!==Rt&&(be.lightProbeGrid=Rt,St=!0)}if(rn||U!==w){T.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),rt.setValue(J,"projectionMatrix",w.projectionMatrix),rt.setValue(J,"viewMatrix",w.matrixWorldInverse);const xn=rt.map.cameraPosition;xn!==void 0&&xn.setValue(J,_t.setFromMatrixPosition(w.matrixWorld)),$.logarithmicDepthBuffer&&rt.setValue(J,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&rt.setValue(J,"isOrthographic",w.isOrthographicCamera===!0),U!==w&&(U=w,St=!0,Ct=!0)}if(be.needsLights&&(nt.state.sunShadowMap.length>0&&rt.setValue(J,"sunShadowMap",nt.state.sunShadowMap,he),nt.state.directionalShadowMap.length>0&&rt.setValue(J,"directionalShadowMap",nt.state.directionalShadowMap,he),nt.state.spotShadowMap.length>0&&rt.setValue(J,"spotShadowMap",nt.state.spotShadowMap,he),nt.state.pointShadowMap.length>0&&rt.setValue(J,"pointShadowMap",nt.state.pointShadowMap,he)),Z.isSkinnedMesh){rt.setOptional(J,Z,"bindMatrix"),rt.setOptional(J,Z,"bindMatrixInverse");const Rt=Z.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),rt.setValue(J,"boneTexture",Rt.boneTexture,he))}Z.isBatchedMesh&&(rt.setOptional(J,Z,"batchingTexture"),rt.setValue(J,"batchingTexture",Z._matricesTexture,he),rt.setOptional(J,Z,"batchingIdTexture"),rt.setValue(J,"batchingIdTexture",Z._indirectTexture,he),rt.setOptional(J,Z,"batchingColorTexture"),Z._colorsTexture!==null&&rt.setValue(J,"batchingColorTexture",Z._colorsTexture,he));const Zt=Q.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&ee.update(Z,Q,Gt),(St||be.receiveShadow!==Z.receiveShadow)&&(be.receiveShadow=Z.receiveShadow,rt.setValue(J,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(yt.envMapIntensity.value=H.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=yy()),St){if(rt.setValue(J,"toneMappingExposure",M.toneMappingExposure),be.needsLights&&Ie(yt,Ct),ve&&K.fog===!0&&st.refreshFogUniforms(yt,ve),st.refreshMaterialUniforms(yt,K,te,Y,R.state.transmissionRenderTarget[w.id]),be.needsLights&&be.lightProbeGrid){const Rt=be.lightProbeGrid;yt.probesSH.value=Rt.texture,yt.probesMin.value.copy(Rt.boundingBox.min),yt.probesMax.value.copy(Rt.boundingBox.max),yt.probesResolution.value.copy(Rt.resolution)}ba.upload(J,k(be),yt,he)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ba.upload(J,k(be),yt,he),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&rt.setValue(J,"center",Z.center),rt.setValue(J,"modelViewMatrix",Z.modelViewMatrix),rt.setValue(J,"normalMatrix",Z.normalMatrix),rt.setValue(J,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){const Rt=K.uniformsGroups;for(let xn=0,Nn=Rt.length;xn<Nn;xn++){const Vn=Rt[xn];ge.update(Vn,Gt),ge.bind(Vn,Gt)}}return Gt}function Ie(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.sunLights.needsUpdate=H,w.sunLightShadows.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function De(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(w,H,Q){const K=le.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),le.get(w.texture).__webglTexture=H,le.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){const Q=le.get(w);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,Q=0){N=w,z=H,E=Q;let K=null,Z=!1,ve=!1;if(w){const Ee=le.get(w);if(Ee.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(J.FRAMEBUFFER,Ee.__webglFramebuffer),I.copy(w.viewport),ne.copy(w.scissor),ae=w.scissorTest,T.viewport(I),T.scissor(ne),T.setScissorTest(ae),A=-1;return}else if(Ee.__webglFramebuffer===void 0)he.setupRenderTarget(w);else if(Ee.__hasExternalTextures)he.rebindTextures(w,le.get(w.texture).__webglTexture,le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const dt=w.depthTexture;if(Ee.__boundDepthTexture!==dt){if(dt!==null&&le.has(dt)&&(w.width!==dt.image.width||w.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(w)}}const Fe=w.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ve=!0);const He=le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(He[H])?K=He[H][Q]:K=He[H],Z=!0):w.samples>0&&he.useMultisampledRTT(w)===!1?K=le.get(w).__webglMultisampledFramebuffer:Array.isArray(He)?K=He[Q]:K=He,I.copy(w.viewport),ne.copy(w.scissor),ae=w.scissorTest}else I.copy(Oe).multiplyScalar(te).floor(),ne.copy(ct).multiplyScalar(te).floor(),ae=Nt;if(Q!==0&&(K=W),T.bindFramebuffer(J.FRAMEBUFFER,K)&&T.drawBuffers(w,K),T.viewport(I),T.scissor(ne),T.setScissorTest(ae),Z){const Ee=le.get(w.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,Q)}else if(ve){const Ee=H;for(let Fe=0;Fe<w.textures.length;Fe++){const He=le.get(w.textures[Fe]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Fe,He.__webglTexture,Q,Ee)}}else if(w!==null&&Q!==0){const Ee=le.get(w.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ee.__webglTexture,Q)}A=-1};function Me(w){const H=le.get(w);return(H.__readFormat!==w.format||H.__readType!==w.type)&&(H.__readFormat=w.format,H.__readType=w.type,H.__formatReadable=$.textureFormatReadable(w.format),H.__typeReadable=$.textureTypeReadable(w.type)),H}this.readRenderTargetPixels=function(w,H,Q,K,Z,ve,we,Ee=0){if(!(w&&w.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Fe=Fe[we]),Fe){T.bindFramebuffer(J.FRAMEBUFFER,Fe);try{const He=w.textures[Ee],dt=He.format,Se=He.type;w.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ee);const ke=Me(He);if(ke.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-K&&Q>=0&&Q<=w.height-Z&&J.readPixels(H,Q,K,Z,Be.convert(dt),Be.convert(Se),ve)}finally{const He=N!==null?le.get(N).__webglFramebuffer:null;T.bindFramebuffer(J.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(w,H,Q,K,Z,ve,we,Ee=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Fe=Fe[we]),Fe)if(H>=0&&H<=w.width-K&&Q>=0&&Q<=w.height-Z){T.bindFramebuffer(J.FRAMEBUFFER,Fe);const He=w.textures[Ee],dt=He.format,Se=He.type;w.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ee);const ke=Me(He);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,mt),J.bufferData(J.PIXEL_PACK_BUFFER,ve.byteLength,J.STREAM_READ),J.readPixels(H,Q,K,Z,Be.convert(dt),Be.convert(Se),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);const At=N!==null?le.get(N).__webglFramebuffer:null;T.bindFramebuffer(J.FRAMEBUFFER,At);const qe=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await fm(J,qe,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,mt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,ve),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(mt),J.deleteSync(qe),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,Q=0){const K=Math.pow(2,-Q),Z=Math.floor(w.image.width*K),ve=Math.floor(w.image.height*K),we=H!==null?H.x:0,Ee=H!==null?H.y:0;he.setTexture2D(w,0),J.copyTexSubImage2D(J.TEXTURE_2D,Q,0,0,we,Ee,Z,ve),T.unbindTexture()},this.copyTextureToTexture=function(w,H,Q=null,K=null,Z=0,ve=0){let we,Ee,Fe,He,dt,Se,ke,mt,At;const qe=w.isCompressedTexture?w.mipmaps[ve]:w.image;if(Q!==null)we=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,Fe=Q.isBox3?Q.max.z-Q.min.z:1,He=Q.min.x,dt=Q.min.y,Se=Q.isBox3?Q.min.z:0;else{const yt=Math.pow(2,-Z);we=Math.floor(qe.width*yt),Ee=Math.floor(qe.height*yt),w.isDataArrayTexture?Fe=qe.depth:w.isData3DTexture?Fe=Math.floor(qe.depth*yt):Fe=1,He=0,dt=0,Se=0}K!==null?(ke=K.x,mt=K.y,At=K.z):(ke=0,mt=0,At=0);const $e=Be.convert(H.format),_e=Be.convert(H.type);let be;H.isData3DTexture?(he.setTexture3D(H,0),be=J.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(he.setTexture2DArray(H,0),be=J.TEXTURE_2D_ARRAY):(he.setTexture2D(H,0),be=J.TEXTURE_2D),T.activeTexture(J.TEXTURE0),T.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,H.flipY),T.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),T.pixelStorei(J.UNPACK_ALIGNMENT,H.unpackAlignment);const nt=T.getParameter(J.UNPACK_ROW_LENGTH),et=T.getParameter(J.UNPACK_IMAGE_HEIGHT),Gt=T.getParameter(J.UNPACK_SKIP_PIXELS),rn=T.getParameter(J.UNPACK_SKIP_ROWS),St=T.getParameter(J.UNPACK_SKIP_IMAGES);T.pixelStorei(J.UNPACK_ROW_LENGTH,qe.width),T.pixelStorei(J.UNPACK_IMAGE_HEIGHT,qe.height),T.pixelStorei(J.UNPACK_SKIP_PIXELS,He),T.pixelStorei(J.UNPACK_SKIP_ROWS,dt),T.pixelStorei(J.UNPACK_SKIP_IMAGES,Se);const Ct=w.isDataArrayTexture||w.isData3DTexture,rt=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){const yt=le.get(w),Zt=le.get(H),Rt=le.get(yt.__renderTarget),xn=le.get(Zt.__renderTarget);T.bindFramebuffer(J.READ_FRAMEBUFFER,Rt.__webglFramebuffer),T.bindFramebuffer(J.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let Nn=0;Nn<Fe;Nn++)Ct&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,le.get(w).__webglTexture,Z,Se+Nn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,le.get(H).__webglTexture,ve,At+Nn)),J.blitFramebuffer(He,dt,we,Ee,ke,mt,we,Ee,J.DEPTH_BUFFER_BIT,J.NEAREST);T.bindFramebuffer(J.READ_FRAMEBUFFER,null),T.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||le.has(w)){const yt=le.get(w),Zt=le.get(H);T.bindFramebuffer(J.READ_FRAMEBUFFER,V),T.bindFramebuffer(J.DRAW_FRAMEBUFFER,D);for(let Rt=0;Rt<Fe;Rt++)Ct?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,yt.__webglTexture,Z,Se+Rt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,yt.__webglTexture,Z),rt?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Zt.__webglTexture,ve,At+Rt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Zt.__webglTexture,ve),Z!==0?J.blitFramebuffer(He,dt,we,Ee,ke,mt,we,Ee,J.COLOR_BUFFER_BIT,J.NEAREST):rt?J.copyTexSubImage3D(be,ve,ke,mt,At+Rt,He,dt,we,Ee):J.copyTexSubImage2D(be,ve,ke,mt,He,dt,we,Ee);T.bindFramebuffer(J.READ_FRAMEBUFFER,null),T.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else rt?w.isDataTexture||w.isData3DTexture?J.texSubImage3D(be,ve,ke,mt,At,we,Ee,Fe,$e,_e,qe.data):H.isCompressedArrayTexture?J.compressedTexSubImage3D(be,ve,ke,mt,At,we,Ee,Fe,$e,qe.data):J.texSubImage3D(be,ve,ke,mt,At,we,Ee,Fe,$e,_e,qe):w.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,ve,ke,mt,we,Ee,$e,_e,qe.data):w.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,ve,ke,mt,qe.width,qe.height,$e,qe.data):J.texSubImage2D(J.TEXTURE_2D,ve,ke,mt,we,Ee,$e,_e,qe);T.pixelStorei(J.UNPACK_ROW_LENGTH,nt),T.pixelStorei(J.UNPACK_IMAGE_HEIGHT,et),T.pixelStorei(J.UNPACK_SKIP_PIXELS,Gt),T.pixelStorei(J.UNPACK_SKIP_ROWS,rn),T.pixelStorei(J.UNPACK_SKIP_IMAGES,St),ve===0&&H.generateMipmaps&&J.generateMipmap(be),T.unbindTexture()},this.initRenderTarget=function(w){le.get(w).__webglFramebuffer===void 0&&he.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?he.setTextureCube(w,0):w.isData3DTexture?he.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?he.setTexture2DArray(w,0):he.setTexture2D(w,0),T.unbindTexture()},this.resetState=function(){z=0,E=0,N=null,T.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}}const Sy=new URL("media/acs-tv.jpg",document.baseURI).href;class el{constructor(){this.color=new Qe("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new ug().load(Sy,e=>{try{const t=document.createElement("canvas");t.width=t.height=8;const i=t.getContext("2d");i.drawImage(e.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let u=0;u<s.length;u+=4)o+=s[u],r+=s[u+1],a+=s[u+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,fn).multiplyScalar(2.2)}catch{}this.pending=!0,el.onReady?.()}),this.texture.colorSpace=fn}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const wa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ro{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const by=new Ja(-1,1,1,-1,0,1);class wy extends cn{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}}const Ey=new wy;class tl{constructor(e){this._mesh=new ft(Ey,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,by)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ty extends Ro{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fs.clone(e.uniforms),this.material=new pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new tl(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wh extends Ro{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class Ay extends Ro{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Cy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new lt);this._width=i.width,this._height=i.height,t=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ty(wa),this.copyPass.material.blending=Ui,this.timer=new _g}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wh!==void 0&&(r instanceof wh?i=!0:r instanceof Ay&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ry extends Ro{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Qe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const Py={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Eo extends Ro{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new lt(e.x,e.y):new lt(256,256),this.clearColor=new Qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new An(o,r,{type:Un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new An(o,r,{type:Un,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new An(o,r,{type:Un,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=Py;this.highPassUniforms=Fs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new lt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fs.clone(wa.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:wa.vertexShader,fragmentShader:wa.fragmentShader,premultipliedAlpha:!0,blending:Ra,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Qe,this._oldClearAlpha=1,this._basic=new li,this._fsQuad=new tl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new lt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Eo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Eo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<e;r+=2){const a=t[r],l=r+1<e?t[r+1]:0,u=a+l;s.push((r*a+(r+1)*l)/u),o.push(u)}return new pn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new pn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Eo.BlurDirectionX=new lt(1,0);Eo.BlurDirectionY=new lt(0,1);const na={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ly extends Ro{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fs.clone(na.uniforms),this.material=new ep({name:na.name,uniforms:this.uniforms,vertexShader:na.vertexShader,fragmentShader:na.fragmentShader}),this._fsQuad=new tl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ut.getTransfer(this._outputColorSpace)===$t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Au?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Cu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ru?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Du?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Vo=new X;function oi(n,e,t,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Vo.copy(e),Vo[i]=0,Vo.normalize();const u=.5*r/(r+a),c=1-Vo.angleTo(n)/l;return Math.sign(Vo[t])===1?c*u:a/(r+a)+u+u*(1-c)}class ju extends Hn{constructor(e=1,t=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(e/2,t/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new X,u=new X,c=new X(e,t,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new X,p=.5/r;for(let g=0,b=0;g<h.length;g+=3,b+=2)switch(l.fromArray(h,g),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),h[g+0]=c.x*Math.sign(l.x)+u.x*o,h[g+1]=c.y*Math.sign(l.y)+u.y*o,h[g+2]=c.z*Math.sign(l.z)+u.z*o,d[g+0]=u.x,d[g+1]=u.y,d[g+2]=u.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[b+0]=oi(x,u,"z","y",o,i),f[b+1]=1-oi(x,u,"y","z",o,t);break;case 1:x.set(-1,0,0),f[b+0]=1-oi(x,u,"z","y",o,i),f[b+1]=1-oi(x,u,"y","z",o,t);break;case 2:x.set(0,1,0),f[b+0]=1-oi(x,u,"x","z",o,e),f[b+1]=oi(x,u,"z","x",o,i);break;case 3:x.set(0,-1,0),f[b+0]=1-oi(x,u,"x","z",o,e),f[b+1]=1-oi(x,u,"z","x",o,i);break;case 4:x.set(0,0,1),f[b+0]=1-oi(x,u,"x","y",o,e),f[b+1]=1-oi(x,u,"y","x",o,t);break;case 5:x.set(0,0,-1),f[b+0]=oi(x,u,"x","y",o,e),f[b+1]=1-oi(x,u,"y","x",o,t);break}}static fromJSON(e){return new ju(e.width,e.height,e.depth,e.segments,e.radius)}}const Eh=new Map,Qu=new WeakSet,Dy=n=>Qu.has(n);function re(n,{rough:e=.85,metal:t=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,e,t,i,s,o].join("|");let a=Eh.get(r);return a||(a=new yi({color:n,roughness:e,metalness:t}),i&&(a.emissive=new Qe(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),Qu.add(a),Eh.set(r,a)),a}function j(n,e,t,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,e,t)/2-.001)),r=o>.002?new ju(n,e,t,2,o):new Hn(n,e,t);return r.translate(0,e/2,0),new ft(r,i)}function at(n,e,t,i,s=28){const o=new Wn(n,e,t,s);return o.translate(0,t/2,0),new ft(o,i)}function G(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function _s(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Th=2.4;function Po(n,e){const t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);const i=new zs(t);return i.wrapS=i.wrapT=Pa,i.colorSpace=fn,i.anisotropy=8,i}function ks(n,e){const t=new Qe(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function Ah(n){return Po(1024,(e,t)=>{const i=_s(n.length*97+n.charCodeAt(3)),s=16,o=t/s;for(let r=0;r<s;r++){let a=-i()*t*.5;for(;a<t;){const l=t*(.35+i()*.35);e.fillStyle=ks(n,(i()-.5)*.09),e.fillRect(a,r*o,l,o),e.fillStyle="rgba(0,0,0,0.28)",e.fillRect(a,r*o,1.5,o),e.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=r*o+i()*o;e.beginPath(),e.moveTo(a,c),e.lineTo(a+l,c+(i()-.5)*3),e.stroke()}a+=l}e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,r*o,t,1.5)}})}function Ch(n,e,t){return Po(512,(i,s)=>{const o=_s(e*31+n.charCodeAt(2)),r=s/e;i.fillStyle=t,i.fillRect(0,0,s,s);for(let a=0;a<e;a++)for(let l=0;l<e;l++)i.fillStyle=ks(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function Iy(){return Po(512,(n,e)=>{const t=_s(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,e,e);const i=12,s=e/6,o=e/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<e+s;l+=s)n.fillStyle=ks("#9b958c",(t()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function Uy(){return Po(512,(n,e)=>{const t=_s(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,e,e);for(let i=0;i<9e3;i++)n.fillStyle=ks("#5d8a44",(t()-.5)*.18),n.fillRect(t()*e,t()*e,1.5,3)})}function Ny(){return Po(512,(n,e)=>{const t=_s(9091),i=2,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=ks("#ecebe7",(t()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+t()*.18})`,n.lineWidth=.6+t()*1.6;let l=o*s+t()*s,u=r*s;for(n.beginPath(),n.moveTo(l,u);u<(r+1)*s;)l+=(t()-.5)*34,u+=10+t()*18,n.lineTo(l,u);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,e),n.fillRect(0,o*s-.75,e,1.5)})}function Oy(){return Po(512,(n,e)=>{const t=_s(5150),i=4,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=ks("#6b7079",(t()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=ks("#6b7079",(t()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+t()*s,r*s+t()*s,l?3:1,l?1:3)}}})}const Rh={marble:Ny,carpet:Oy,paving:Iy,grass:Uy,oak:()=>Ah("#c7a47c"),walnut:()=>Ah("#94705a"),tile:()=>Ch("#d5dade",4,"#aab0b8"),stone:()=>Ch("#a2a7ae",3,"#7c828b")},ia=new Map;function Fy(n){const e=Rh[n]?n:"oak";return ia.has(e)||(ia.set(e,new yi({map:Rh[e](),roughness:e==="marble"?.28:e==="tile"||e==="stone"?.55:e==="grass"||e==="paving"||e==="carpet"?.95:.75})),Qu.add(ia.get(e))),ia.get(e)}function ky(n,e){const t=new Fi(n.w,n.d);t.rotateX(-Math.PI/2),t.translate(n.x+n.w/2,0,n.z+n.d/2);const i=t.attributes.position,s=t.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/Th,i.getZ(r)/Th);const o=new ft(t,Fy(e));return o.receiveShadow=!0,o}const vo=.2,hp=.1,Ph=.14,ho=1e-4,Lh=.15,Dh=.05,By=.28,Wo=n=>Math.round(n*1e3);function zy(n){const e=new Map,t=(a,l)=>{const u=`${a}:${Wo(l)}`;return e.has(u)||e.set(u,{axis:a,c:l,edges:[],openings:[]}),e.get(u)};for(const a of n.roomParts)t("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),t("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),t("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),t("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${Wo(a.from[1])}`:`z:${Wo(a.from[0])}`,c=e.get(u);if(!c)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of e.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[Wo(c.a),Wo(c.b)]))].sort((c,h)=>c-h).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const h=(l[c]+l[c+1])/2,d=a.edges.filter(x=>x.a<h&&h<x.b);if(!d.length||d.length>1&&d.every(x=>x.room===d[0].room))continue;const f={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(x=>x.a<h&&h<x.b)||null},m=u[u.length-1];m&&Math.abs(m.b-f.a)<ho&&m.kind===f.kind&&m.inside===f.inside&&m.opening===f.opening?m.b=f.b:u.push(f)}u.forEach((c,h)=>{c.freeA=!(u[h-1]&&Math.abs(u[h-1].b-c.a)<ho),c.freeB=!(u[h+1]&&Math.abs(u[h+1].a-c.b)<ho)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?vo:hp)/2,r=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<ho&&u.a-ho<=a.c&&a.c<=u.b+ho);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function Hy(n){const e=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,u,c,h,d,f]of a){const m=d==="h"?u:l;let x=[[d==="h"?l:u,d==="h"?c:h]];for(const p of n){if(!(d==="h"?f<0?Math.abs(p.z+p.d-m)<1e-6:Math.abs(p.z-m)<1e-6:f<0?Math.abs(p.x+p.w-m)<1e-6:Math.abs(p.x-m)<1e-6))continue;const[b,P]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];x=x.flatMap(([y,C])=>[[y,Math.min(C,b)],[Math.max(y,P),C]].filter(([R,B])=>B-R>1e-6))}for(const[p,g]of x)e.push(d==="h"?[p,m,g,m]:[m,p,m,g])}}return e}function Gy(n,e=n.levels[0]){const t=new Ot,i=[],s=e.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(M=>M.level===e.id),a=n.openings.filter(M=>M.level===e.id),{minX:l,minZ:u,maxX:c,maxZ:h}=e.bounds;if(e.elevation===0){const M=j(c-l+.7,.3,h-u+.7,re("#141927",{rough:.9}),{r:.12});G(M,(l+c)/2,-.305,(u+h)/2),M.receiveShadow=!0,t.add(M)}else{const M=re("#1d2232",{rough:.9});for(const F of r){const O=j(F.w+vo,Ca-.01,F.d+vo,M,{r:0});G(O,F.x+F.w/2,-Ca,F.z+F.d/2),O.receiveShadow=!0,t.add(O)}}for(const M of r){const F=ky(M,M.floor);F.userData={kind:"room",id:M.id},i.push(F),t.add(F)}const d=new li({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:ri}),f=o+.06;for(const M of new Set(r.filter(F=>F.active===!1).map(F=>F.id))){const F=r.filter(O=>O.id===M);for(const O of F){const W=new ft(new Fi(O.w,O.d),d);W.rotation.x=-Math.PI/2,W.position.set(O.x+O.w/2,f+.002,O.z+O.d/2),W.renderOrder=5,t.add(W)}for(const[O,W,V,D]of Hy(F)){const z=Math.hypot(V-O,D-W),E=new ft(new Fi(z,f),d);E.position.set((O+V)/2,f/2+.002,(W+D)/2),W===D?E.rotation.y=0:E.rotation.y=Math.PI/2,E.renderOrder=5,t.add(E)}}const m=re(e.wallColor||"#e7e3db",{rough:.95}),x=re("#262b3a",{rough:.8}),p=[m,m,x,m,m,m],g=new li({colorWrite:!1,depthWrite:!1}),b=new yi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),P=re("#2c3142",{rough:.6}),y=(M,F,O,W,V,D,z=p,E=t)=>{const N=O-F,A=M.axis==="x"?new Hn(N,V-W,D):new Hn(D,V-W,N),U=new ft(A,z),I=(F+O)/2;return U.position.set(M.axis==="x"?I:M.c,(W+V)/2,M.axis==="x"?M.c:I),U.castShadow=U.receiveShadow=!0,E.add(U),U},C=new Map,R=(M,F)=>{const O=`${M},${F}`;if(!C.has(O)){const W={nx:M,nz:F,tall:new Ot,curb:new Ot,near:null,up:1};t.add(W.tall,W.curb),C.set(O,W)}return C.get(O)},B=r.filter(M=>!M.outdoor);for(const M of zy({roomParts:B,openings:a})){const F=M.kind==="exterior",O=F?vo:hp,W=M.a-M.extA,V=M.b+M.extB,D=M.opening?.type;let z=t;if(F&&D!=="open"){const N=(A,U)=>{const I=y(M,W,V,A,U,O+.02,g,t);I.receiveShadow=!1};D==="window"?(N(0,M.opening.sill),N(Math.min(M.opening.head,s),s+.05)):N(0,s+.05)}if(F){const N=R(M.axis==="z"?-M.inside:0,M.axis==="x"?-M.inside:0);D!=="door"&&y(M,W,V,0,Ph,O,p,N.curb),z=N.tall}if(D==="door"||D==="open")continue;const E=F?s:o;if(D==="window"&&F){const{sill:N,head:A}=M.opening;y(M,W,V,0,N,O,p,z),y(M,W,V,Math.min(A,s),s,O,p,z);const U=y(M,W,V,N,A,.03,b,z);U.castShadow=!1;const I=.05,ne=[[W,W+I,N,A],[V-I,V,N,A],[W,V,N,N+I],[W,V,A-I,A]];V-W>1.2&&ne.push([(W+V)/2-I/2,(W+V)/2+I/2,N,A]);for(const[ae,fe,Ce,Ye]of ne)y(M,ae,fe,Ce,Ye,.07,P,z);continue}D!=="window"&&(y(M,W,V,0,E,O,p,z),!F&&o<s&&(y(M,W,V,o,s,.04,g).receiveShadow=!1))}for(const M of B){const F=new ft(new Hn(M.w+vo,.06,M.d+vo),g);F.position.set(M.x+M.w/2,s+.03,M.z+M.d/2),F.castShadow=!0,t.add(F)}const S=Ph/s,_=M=>{const F=M.up===0;M.curb.visible=F,M.tall.visible=!F,M.tall.scale.y=S+(1-S)*M.up*M.up*(3-2*M.up)};return{group:t,floors:i,glass:b,view(M,F){for(const O of C.values()){const W=O.nx*M+O.nz*F;O.near===null?(O.near=W>Lh,O.up=O.near?0:1,_(O)):O.near=W>Lh+(O.near?-Dh:Dh)}},update(M){let F=!1,O=!1;for(const W of C.values()){const V=W.near?0:1;if(W.up===V)continue;const D=M/By;W.up=V>W.up?Math.min(V,W.up+D):Math.max(V,W.up-D),_(W),W.up===V?O=!0:F=!0}return F?"moving":O?"stopped":null}}}const ps="#a98459",fo="#5a4334",Xi="#eceae5",gn="#1b1c21",po="#9a9fa8",nn=(...n)=>{const e=new Ot;return e.add(...n.flat().filter(Boolean)),e};function Ea(n,e=.75){return`#${new Qe(n).multiplyScalar(e).getHexString()}`}function Ai(n,e,t,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(G(at(o,o*.8,t,i,10),a*(n/2-s),0,l*(e/2-s)));return r}function Ih(n,e,t,i){const s=re(t,{rough:1}),o=re(Ea(t,.82),{rough:1}),r=.2,a=n-r*2,l=[...Ai(n,e,.1,re(gn,{rough:.5}),.08),G(j(n,.2,e,o,{r:.05}),0,.1,0),G(j(a,.52,.24,o,{r:.09}),0,.3,-e/2+.12)];for(const c of[-1,1])l.push(G(j(r,.36,e,o,{r:.08}),c*(n/2-r/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const h=-a/2+u*(c+.5);l.push(G(j(u-.02,.17,e-.3,s,{r:.06}),h,.3,.1));const d=G(j(u-.04,.36,.16,s,{r:.07}),h,.46,-e/2+.3);d.rotation.x=-.14,l.push(d)}return nn(l)}function sa(n=gn){const e=re(n,{rough:.7}),t=G(j(.42,.4,.04,e,{r:.02}),0,.47,-.2);return t.rotation.x=-.1,nn(...Ai(.42,.42,.44,e,.04,.015),G(j(.44,.05,.44,e,{r:.02}),0,.42,0),t)}const Uh=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],Nh=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],Oh=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function oa({pose:n="stand",look:e=0,shirt:t,pants:i="#232a3a"}={}){const s=re(t||Uh[e%Uh.length],{rough:.85}),o=re(i,{rough:.85}),r=re(Nh[e%Nh.length],{rough:.7}),a=re(Oh[e%Oh.length],{rough:.9}),l=re("#141414",{rough:.6}),u=new ft(new Ri(.105,18,14),r),c=new ft(new Ri(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new Ot;return n==="sit"?(h.add(G(j(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),G(j(.3,.47,.12,o,{r:.04}),0,.02,.36),G(j(.3,.05,.22,l,{r:.02}),0,0,.42),G(j(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),G(j(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),G(j(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),G(j(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),G(j(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),G(j(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),u.position.set(0,.49+.8,-.05)):(h.add(G(j(.13,.82,.15,o,{r:.05}),-.085,.03,0),G(j(.13,.82,.15,o,{r:.05}),.085,.03,0),G(j(.14,.05,.26,l,{r:.02}),-.085,0,.04),G(j(.14,.05,.26,l,{r:.02}),.085,0,.04),G(j(.4,.6,.23,s,{r:.08}),0,.82,0),G(j(.085,.58,.1,s,{r:.04}),-.245,.84,0),G(j(.085,.58,.1,s,{r:.04}),.245,.84,0),G(j(.08,.08,.08,r,{r:.03}),0,1.4,0)),u.position.set(0,1.56,0)),c.position.copy(u.position).add(new X(0,.012,-.012)),h.add(u,c),h}function Vy(n){return[G(j(n,.04,.65,re(ps,{rough:.55}),{r:.012}),0,.72,0),...Ai(n,.65,.72,re(gn),.06,.02),G(j(.56,.34,.025,re(gn,{rough:.3}),{r:.008}),0,.86,-.18),G(j(.2,.1,.12,re(gn),{r:.008}),0,.76,-.18)]}function As(n,e,t,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(G(j(.008,e,.006,o,{r:0}),-n/2+n/s*a,t,i));return r}const fp={rug({size:n=[2,1.4],color:e="#3b4a66"}){const t=nn(G(j(n[0],.016,n[1],re(e,{rough:1}),{r:.006}),0,0,0),G(j(n[0]-.24,.018,n[1]-.24,re(Ea(e,1.18),{rough:1}),{r:.006}),0,0,0));return t.userData.flat=!0,t},sofa({width:n=2.2,color:e="#8b93a7"}){const t=Ih(n,.95,e,n>2?3:2),i=G(j(.36,.36,.12,re("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),t.add(i),t},armchair({color:n="#c28a5a"}){return Ih(.92,.88,n,1)},coffeeTable({width:n=1.1}){const e=re(ps,{rough:.6});return nn(G(j(n,.04,.58,e,{r:.015}),0,.36,0),G(j(n-.16,.02,.44,re(gn,{rough:.5}),{r:.008}),0,.14,0),...Ai(n,.58,.36,re(gn,{rough:.5}),.07,.015),G(j(.24,.035,.17,re("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),G(at(.05,.04,.09,re(Xi,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const e=n*.84,t=e*.5625,i=new yi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return nn(G(j(n,.36,.4,re(fo,{rough:.6}),{r:.015}),0,.1,0),...Ai(n,.4,.1,re(gn),.08,.015),...As(n,.3,.13,.2,3,re(gn)),G(j(e+.03,t+.03,.035,re(gn,{rough:.4}),{r:.008}),0,.72,-.15),G(j(e-.02,t-.02,.01,i,{r:0}),0,.745,-.129),G(j(.5,.07,.09,re("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return nn(G(j(n,.36,.4,re(fo,{rough:.6}),{r:.015}),0,.1,0),...Ai(n,.4,.1,re(gn),.08,.015),...As(n,.3,.13,.2,3,re(gn)))},sideboard({width:n=1.6}){return nn(...Ai(n,.42,.16,re(gn),.07,.015),G(j(n,.6,.42,re(ps,{rough:.6}),{r:.015}),0,.16,0),...As(n,.54,.19,.21,4,re(fo)),G(at(.07,.05,.26,re("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),G(j(.3,.05,.2,re("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:e=6}){const i=re("#b48d63",{rough:.55}),s=nn(G(j(n,.05,.95,i,{r:.02}),0,.71,0),...Ai(n,.95,.71,re(gn,{rough:.5}),.1,.028),G(at(.16,.1,.07,re(Xi,{rough:.4})),0,.76,0)),o=Math.ceil(e/2);for(let r=0;r<e;r++){const a=r<o?1:-1,l=r<o?r:r-o,u=r<o?o:e-o,c=sa("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:e=3}){const t=nn(G(j(n-.12,.88,.62,re("#39424f",{rough:.7}),{r:.015}),0,0,-.04),G(j(n,.05,.86,re("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<e;i++){const s=-n/2+n/e*(i+.5);t.add(nn(G(at(.16,.16,.012,re(gn,{rough:.4})),s,0,.62),G(at(.015,.015,.64,re(po,{rough:.3,metal:.8}),10),s,0,.62),G(at(.17,.15,.05,re("#c28a5a",{rough:.9})),s,.64,.62)))}return t},kitchen({width:n=3,upper:e=!0}){const t=re("#e4e1da",{rough:.6}),i=re("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=nn(G(j(n,.86,.6,t,{r:.008}),0,0,0),...As(n,.78,.06,.3,s,i),G(j(n+.02,.04,.63,re("#33363d",{rough:.35}),{r:.008}),0,.86,.005),G(j(.58,.012,.5,re("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),G(j(.5,.012,.38,re(po,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),G(at(.015,.015,.24,re(po,{rough:.25,metal:.9}),10),n/4,.9,-.22));return e&&o.add(G(j(n,.72,.35,t,{r:.008}),0,1.48,-.125),...As(n,.66,1.51,.05,s,i),G(j(.7,.1,.42,re("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=re("#c5c9d0",{rough:.35,metal:.5});return nn(G(j(.7,1.92,.68,n,{r:.025}),0,0,0),G(j(.66,.008,.005,re("#7c8088"),{r:0}),0,1.25,.34),G(j(.02,.5,.03,re("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),G(j(.02,.4,.03,re("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:e="#7f8fb5"}){const i=re("#f1efea",{rough:1}),s=nn(G(j(n+.1,.26,2.1+.04,re(fo,{rough:.7}),{r:.03}),0,.04,0),G(j(n+.16,1.02,.1,re(Ea(e,.6),{rough:1}),{r:.04}),0,0,-2.1/2),G(j(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),G(j(n+.05,.13,2.1*.63,re(e,{rough:1}),{r:.06}),0,.4,2.1*.17),G(j(n+.06,.05,.3,re(Ea(e,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=G(j(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return nn(G(j(.46,.44,.4,re(ps,{rough:.6}),{r:.015}),0,.06,0),...Ai(.46,.4,.06,re(gn),.06,.014),G(j(.4,.006,.005,re(fo),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const e=nn(...Ai(n,.45,.1,re(gn),.06,.015),G(j(n,.74,.45,re(Xi,{rough:.6}),{r:.015}),0,.1,0),G(at(.09,.07,.18,re("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let t=1;t<3;t++)e.add(G(j(n-.06,.006,.005,re("#b9b6ae"),{r:0}),0,.1+.247*t,.226));return e},plant({height:n=1.2}){const e=_s(Math.round(n*1e3)),t=[re("#3f7d52",{rough:.9}),re("#4f9462",{rough:.9}),re("#35694a",{rough:.9})],i=nn(G(at(.17,.12,.3,re("#d7d0c4",{rough:.8})),0,0,0),G(at(.15,.15,.02,re("#3a2c22",{rough:1})),0,.285,0),G(at(.015,.02,n*.55,re("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),u=e()*Math.PI*2,c=new ft(new qu(.13+e()*.1,1),t[o%3]);c.position.set(Math.cos(u)*l*e(),a,Math.sin(u)*l*e()),c.scale.y=.75+e()*.3,i.add(c)}return i},vanity({width:n=1}){const e=new yi({color:"#b9c7dc",roughness:.12,metalness:.9});return nn(G(j(n,.62,.48,re(ps,{rough:.6}),{r:.012}),0,.2,0),...As(n,.56,.23,.24,2,re(fo)),G(j(n+.03,.04,.5,re(Xi,{rough:.25}),{r:.012}),0,.82,0),G(at(.19,.15,.1,re(Xi,{rough:.2})),0,.86,.02),G(at(.012,.012,.2,re(po,{rough:.2,metal:.9}),10),0,.86,-.18),G(j(n*.82,.8,.025,e,{r:.01}),0,1.08,-.225))},bathtub(){return nn(G(j(1.7,.56,.78,re(Xi,{rough:.25}),{r:.1}),0,0,0),G(j(1.5,.02,.58,re("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),G(at(.014,.014,.2,re(po,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=re(Xi,{rough:.25}),e=G(at(.19,.13,.4,n),0,0,.1);e.scale.z=1.25;const t=G(at(.2,.2,.03,n),0,.4,.1);return t.scale.z=1.25,nn(G(j(.38,.78,.17,n,{r:.03}),0,0,-.24),e,t)},desk({width:n=1.4,staff:e=!1,look:t=0}){const i=sa("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...Vy(n),i];if(e){const o=oa({pose:"sit",look:t});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return nn(...s)},person({pose:n="stand",look:e=0,shirt:t,pants:i}){return n!=="sit"?oa({pose:n,look:e,shirt:t,pants:i}):nn(sa("#2b2e37"),oa({pose:n,look:e,shirt:t,pants:i}))},wardrobe({width:n=1.6,height:e=2.1}){return nn(G(j(n,e,.6,re(Xi,{rough:.6}),{r:.015}),0,0,0),...As(n,e-.08,.04,.3,Math.max(2,Math.round(n/.55)),re("#b9b6ae")))},bookshelf({width:n=1,height:e=1.8}){const t=_s(Math.round(n*100+e*7)),i=re(ps,{rough:.6}),s=nn(G(j(n,e,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(G(j(.03,e,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(e/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(e-.03)*(a/o);if(s.add(G(j(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+t()*.04,h=.2+t()*.1;s.add(G(j(c,h,.2,re(r[Math.floor(t()*r.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,t()<.12&&(u+=.12)}}return s},counter({width:n=2.4,depth:e=1.6,staff:t=!1,look:i=1}){const s=re(Xi,{rough:.45}),o=re(ps,{rough:.5}),r=e/2,a=sa("#2b2e37");return a.position.z=r-1,nn(G(j(n,1.08,.1,s,{r:.02}),0,0,r-.05),G(j(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),G(j(.1,1.08,e,s,{r:.02}),-n/2+.05,0,0),G(j(.1,1.08,e,s,{r:.02}),n/2-.05,0,0),G(j(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),G(j(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),G(j(.5,.32,.025,re(gn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...t?[G(oa({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:e=.9,height:t=1.78}){const i=e/2,s=re("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return nn(G(j(n,t-.09,e,re("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),G(j(n*.62,t*.17,.02,s,{r:.005}),0,t*.58,i+.012),G(j(n*.7,.04,.16,re(po,{rough:.35,metal:.6}),{r:.01}),0,t*.47,i+.07),G(j(n+.016,.09,e+.016,re("#1f4e9c",{rough:.4}),{r:.02}),0,t-.09,0))},stairs({width:n=1,depth:e=2.8,height:t=2.9}){const i=Math.max(3,Math.round(t/.18)),s=t/i,o=e/i,r=re("#d9d4cb",{rough:.9}),a=re(ps,{rough:.6}),l=new Ot;for(let f=0;f<i;f++){const m=e/2-o*(f+.5);l.add(G(j(n,s*f+s-.03,o,r,{r:0}),0,0,m)),l.add(G(j(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,m))}const u=re(gn,{rough:.5}),c=Math.atan2(t,e),h=Math.hypot(t,e),d=G(j(.04,.04,h,u,{r:.015}),n/2-.03,t/2+.9,0);d.rotation.x=c,l.add(d);for(const f of[.1,.5,.9])l.add(G(j(.025,.9,.025,u,{r:0}),n/2-.03,t*f,e/2-e*f));return l}},Fa=Object.keys(fp);function Wy(n){const e=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[e||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[e||1.1,.58];case"tv":return[e||1.7,.4];case"tvStand":return[e||1.5,.4];case"sideboard":return[e||1.6,.42];case"diningSet":return[e||1.8,1.9];case"island":return[e||2,1.1];case"kitchen":return[e||3,.62];case"fridge":return[.7,.68];case"bed":return[(e||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[e||1.3,.45];case"plant":return[.45,.45];case"vanity":return[e||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[e||1.4,.65];case"wardrobe":return[e||1.6,.6];case"bookshelf":return[e||1,.32];case"stairs":return[e||1,n.depth||2.8];case"counter":return[e||2.4,n.depth||1.6];case"atm":return[e||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function $y(n){const e=new Ot;for(const t of n){const i=fp[t.type];if(!i||!Array.isArray(t.pos)){console.warn(`[plan] skipping furniture of unknown type "${t.type}"`);continue}const s=i(t);s.position.set(t.pos[0],t.y||0,t.pos[1]),s.rotation.y=ns.degToRad(t.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),e.add(s)}return e}const Vl=n=>n==null?[]:Array.isArray(n)?n:[n],Wl=n=>n.split(".")[1]||"",Xy=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),qy={s:1,sec:1,min:60,h:3600};function Fh(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const e=n.split(":").map(Number);return e.some(t=>!Number.isFinite(t))?null:e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*3600+e[1]*60:e[0]}if(typeof n=="object"){const e=t=>Number(n[t])||0;return e("days")*86400+e("hours")*3600+e("minutes")*60+e("seconds")+e("milliseconds")/1e3}return null}async function Yy(n){const e=qt(),t=new Map;if(!e?.states)return t;const i=e.states,s=e.entities||{},o=new Map;for(const[p,g]of Object.entries(s))g?.device_id&&o.set(g.device_id,[...o.get(g.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>e.callWS?.({type:"automation/config",entity_id:p}).then(g=>[p,g?.config],()=>[p,null])));let h=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await e.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,m=p=>Vl(p).map(f).filter(Boolean),x=(p,g)=>{const b=p.action??p.service;return typeof b=="string"&&/\.turn_off$/.test(b)?[...m(p.target?.entity_id),...m(p.entity_id),...m(p.data?.entity_id)].includes(g):p.type==="turn_off"&&f(p.entity_id)===g};for(const[p,g]of c){if(!g)continue;const b=Vl(g.actions??g.action).filter(P=>P&&P.enabled!==!1);for(const P of Vl(g.triggers??g.trigger)){if(!P||P.enabled===!1)continue;const y=P.trigger??P.platform;if(y==="state"&&String(P.to)==="on"||y==="device"&&P.type==="turned_on")for(const R of m(P.entity_id)){const B=b.findIndex(M=>x(M,R));if(B<0)continue;const S=Fh(P.for);let _=null;if(S)_={mode:"for",delay:S};else{const M=b.slice(0,B).filter(F=>F.delay!=null).reduce((F,O)=>F+(Fh(O.delay)??NaN),0);M>0&&(_={mode:"delay",delay:M})}_&&l.set(R,[...l.get(R)||[],{..._,automation:p,name:i[p]?.attributes?.friendly_name||g.alias||p}])}}}for(const p of n.lights){const g=p.link?.service==="homeassistant"?p.link.id:null;if(!g)continue;const b=r(g),P=Wl(g),y=(M,F)=>b.find(O=>a(O)===M)||(i[F]?F:null),C={entity:g,autos:l.get(g)||[]},R=y("auto_off_at",`sensor.${P}_auto_off_at`);R&&(C.tplink={at:R,enabled:y("auto_off_enabled",`switch.${P}_auto_off_enabled`),minutes:y("auto_off_minutes",`number.${P}_turn_off_in`)});const B=b.filter(M=>M.startsWith("number.")&&/timer|countdown/i.test(`${M} ${s[M]?.name||""}`)),S=(M,F)=>{let O=0;for(;O<M.length&&M[O]===F[O];)O++;return O},_=B.sort((M,F)=>S(Wl(F),P)-S(Wl(M),P))[0];_&&(C.countdown=_),(C.tplink||C.countdown||C.autos.length)&&t.set(p.id,C)}return t}function Ky(n,e,t=Date.now(),i=new Map){const s=e[n.entity];if(!Xy(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||e[n.tplink.enabled]?.state==="on")){const l=Date.parse(e[n.tplink.at]?.state),u=Number(e[n.tplink.minutes]?.state);l>t&&o.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=e[n.countdown],u=Number(l?.state)*(qy[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,h=i.get(n.countdown),d=h&&h.since===s.last_changed?Math.max(h.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>t&&o.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=e[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const h=Date.parse(u.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(c=h+l.delay*1e3)}c>t&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,u)=>l.ends-u.ends)[0],a=(r.ends-t)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function pp(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function Zy(n){n=Math.max(0,Math.ceil(n));const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return e?`${e}:${s(t)}:${s(i)}`:`${t}:${s(i)}`}function $l(n){const e=Math.floor(n/3600),t=Math.round(n%3600/60);return[e?`${e} h`:"",t?`${t} min`:""].filter(Boolean).join(" ")||"0 min"}function Jy(n,{sources:e,tick:t},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await Yy(n)}catch{s=new Map}r||e?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=qt()?.states;if(!c||!s.size)return;const h=new Map;for(const[d,f]of s){const m=Ky(f,c,Date.now(),o);m&&h.set(d,m)}t?.(h)},i);return()=>{r=!0,clearInterval(u),clearInterval(l)}}const ra=128,jy=.024;function Qy(){const n=document.createElement("canvas");n.width=n.height=ra;const e=n.getContext("2d"),t=new zs(n);t.colorSpace=fn;const i=new Oa(new pr({map:t,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(jy),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=pp(r.left),u=r.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const h=ra/2;return e.clearRect(0,0,ra,ra),e.beginPath(),e.arc(h,h,60,0,Math.PI*2),e.fillStyle="rgba(12, 16, 24, 0.82)",e.fill(),e.lineWidth=9,e.lineCap="round",e.beginPath(),e.arc(h,h,50,0,Math.PI*2),e.strokeStyle="rgba(255, 255, 255, 0.16)",e.stroke(),e.beginPath(),e.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),e.strokeStyle=u?"#ff8a5c":"#ffc24d",e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,e.fillText(l,h,h-6),e.font="600 17px system-ui, sans-serif",e.globalAlpha=.7,e.fillText("off in",h,h+24),e.globalAlpha=1,t.needsUpdate=!0,!0}return{sprite:i,set:o}}const $o=[[2200,new Qe("#ff9438")],[3e3,new Qe("#ffbd7a")],[4200,new Qe("#ffe2c2")],[6500,new Qe("#dfe9ff")]];function eM(n,e=new Qe){const t=Math.min(6500,Math.max(2200,n));for(let i=0;i<$o.length-1;i++){const[s,o]=$o[i],[r,a]=$o[i+1];if(t<=r)return e.copy(o).lerp(a,(t-s)/(r-s))}return e.copy($o[$o.length-1][1])}function Ta(n,e=new Qe){return n.color?e.set(n.color):eM(n.temp,e)}const qi="#23262e";function It(){return new yi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function mo(n,e){const t=new np(16777215,0,0,1.2,.75,2);return t.position.set(0,e,0),t.target.position.set(0,e-1,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=9,t.shadow.bias=-6e-4,t.shadow.normalBias=.03,t.shadow.radius=5,t.userData.max=n,t.userData.canShadow=!0,t}function ln(n,e,{shadow:t=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new Za(16777215,0,i,2);return r.position.set(s,e,o),t&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const tM={ceiling(n,e){const t=n.y??e-.14;return{parts:[G(at(.012,.012,e-t-.05,re(qi),8),0,t+.05,0)],glow:[G(at(.27,.27,.055,It(),40),0,t,0)],lights:[mo(n.intensity??20,t-.02)],hit:[.75,.5,.75,t]}},pendant(n,e){const t=n.y??1.8,i=new ft(new Ri(.17,32,20),It());return i.position.set(0,t,0),{parts:[G(at(.006,.006,e-t-.15,re(qi),6),0,t+.15,0),G(at(.04,.05,.05,re(qi,{rough:.4,metal:.6}),16),0,t+.14,0)],glow:[i],lights:[mo(n.intensity??9,t-.05)],hit:[.6,.7,.6,t]}},spots(n,e){const t=n.y??e-.16,i=[-.32,0,.32].map(s=>G(at(.055,.045,.1,It(),20),s,t-.05,0));return{parts:[G(j(.95,.03,.05,re(qi,{rough:.5}),{r:.01}),0,t+.05,0)],glow:i,lights:[mo(n.intensity??20,t-.08)],hit:[1.1,.45,.5,t]}},floor(n){const e=at(.14,.19,.3,It(),32);return{parts:[G(at(.15,.16,.025,re(qi,{rough:.4,metal:.5})),0,0,0),G(at(.011,.011,1.3,re(qi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[G(e,0,1.28,0)],lights:[ln(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const e=n.y??.5;return{parts:[G(at(.065,.075,.02,re(qi,{rough:.4,metal:.5})),0,e,0),G(at(.01,.01,.18,re(qi,{rough:.4,metal:.5}),8),0,e+.02,0)],glow:[G(at(.085,.125,.17,It(),28),0,e+.18,0)],lights:[ln(n.intensity??1.5,e+.3)],hit:[.5,.6,.5,e+.2]}},strip(n){const e=n.y??1,t=n.length??1,i=Math.max(1,Math.round(t/1)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(ln((n.intensity??1.6)/i,e,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[G(j(t,.022,.022,It(),{r:.008}),0,e-.011,0)],lights:s,hit:[t+.2,.4,.4,e]}},chandelier(n,e){const t=n.y??e-.75,i=re("#c9a25a",{rough:.28,metal:.85}),s=It(),o=[G(at(.008,.008,e-t-.12,i,8),0,t+.12,0),G(at(.07,.03,.06,i,20),0,e-.06,0),G(new ft(new Ri(.075,24,16),i),0,t+.05,0),G(at(.02,.05,.12,i,16),0,t-.1,0)],r=new ft(new pi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(G(r,0,t-.02,0));const a=[],l=6;for(let u=0;u<l;u++){const c=u/l*Math.PI*2,h=Math.cos(c)*.4,d=Math.sin(c)*.4,f=j(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-c,o.push(G(f,0,t+.03,0)),o.push(G(at(.028,.02,.05,i,14),h,t+.03,d));const m=new ft(new Ri(.038,16,12),s);m.scale.y=1.35,a.push(G(m,h,t+.12,d))}for(let u=0;u<12;u++){const c=(u+.5)/12*Math.PI*2,h=new ft(new Yu(.022),s);h.scale.y=1.8,a.push(G(h,Math.cos(c)*.4,t-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[ln(n.intensity??9,t+.05)],hit:[1,.9,1,t]}},sconce(n){const e=n.y??1.8,t=re("#b8925a",{rough:.35,metal:.75});return{parts:[G(j(.07,.16,.02,t,{r:.006}),0,e-.08,.11),G(j(.03,.025,.07,t,{r:.004}),0,e-.012,.14)],glow:[G(at(.05,.05,.2,It(),24),0,e-.1,.2)],lights:[ln(n.intensity??1.6,e+.14,{shadow:!1,distance:2.6,z:.2}),ln(n.intensity??1.6,e-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,e]}},mirror(n){const e=n.y??1.95,t=n.length??.8,i=Math.max(1,Math.round(t/.8)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(ln((n.intensity??2.2)/i,e-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[G(j(t,.045,.04,re("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,e-.0225,.12)],glow:[G(j(t-.02,.014,.012,It(),{r:.004}),0,e-.04,.142)],lights:s,hit:[t+.2,.3,.4,e]}},track(n,e){const t=n.y??e-.03,i=n.length??2,s=re("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[G(j(i,.035,.045,s,{r:.006}),0,t-.035,0)],a=[];for(let c=0;c<o;c++){const h=-i/2+i/o*(c+.5);r.push(G(at(.008,.008,.05,s,8),h,t-.085,0)),r.push(G(at(.035,.04,.12,s,18),h,t-.2,0)),a.push(G(at(.03,.03,.006,It(),18),h,t-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let c=0;c<l;c++){const h=-i/2+i/l*(c+.5),d=mo((n.intensity??18)/l,t-.22);d.position.x=h,d.target.position.x=h,c>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:r,glow:a,lights:u,hit:[i+.2,.4,.4,t-.15]}},linear(n,e){const t=n.y??e-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(ln((n.intensity??4)/s,t-.18,{shadow:!1,distance:4,x:a}))}return{parts:[G(j(i,.02,.07,re("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,t-.02,0)],glow:[G(j(i-.02,.008,.05,It(),{r:.002}),0,t-.026,0)],lights:o,hit:[i+.2,.35,.4,t-.1]}},cove(n,e){const t=n.y??e-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(ln((n.intensity??2)/s,t+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[G(j(i,.1,.035,re("#ece9e2",{rough:.9}),{r:.004}),0,t,.05),G(j(i,.02,.16,re("#ece9e2",{rough:.9}),{r:.004}),0,t,-.03)],glow:[G(j(i-.04,.012,.012,It(),{r:.003}),0,t+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,t]}},garden(n){const e=n.y??0,t=re("#2b2e33",{rough:.55,metal:.35});return{parts:[G(at(.05,.06,.5,t,20),0,e,0),G(at(.075,.075,.025,t,24),0,e+.58,0)],glow:[G(at(.052,.052,.08,It(),20),0,e+.5,0)],lights:[ln(n.intensity??1.4,e+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,e+.3]}},downlight(n,e){const t=n.y??e-.01;return{parts:[G(at(.065,.065,.012,re("#e9e9ea",{rough:.4}),28),0,t-.012,0)],glow:[G(at(.047,.047,.006,It(),24),0,t-.017,0)],lights:[mo(n.intensity??8,t-.03)],hit:[.35,.3,.35,t-.08]}},pictureLight(n){const e=n.y??2,t=n.length??.6,i=re("#b8925a",{rough:.3,metal:.8}),s=j(.02,.02,.14,i,{r:.006});return{parts:[G(j(.06,.08,.015,i,{r:.006}),0,e-.04,.11),G(s,0,e-.01,.18),G(j(t,.03,.06,i,{r:.012}),0,e-.015,.26)],glow:[G(j(t-.04,.006,.03,It(),{r:.002}),0,e-.021,.255)],lights:[ln(n.intensity??1.1,e-.15,{shadow:!1,distance:1.8,z:.2})],hit:[t+.2,.3,.4,e]}},stepLight(n){const e=n.y??.3;return{parts:[G(j(.12,.07,.015,re("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,e-.035,.11)],glow:[G(j(.09,.012,.01,It(),{r:.003}),0,e-.026,.118)],lights:[ln(n.intensity??.6,e-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,e]}},uplight(n){const e=n.y??0;return{parts:[G(at(.075,.075,.012,re("#8d9299",{rough:.35,metal:.8}),28),0,e,0)],glow:[G(at(.055,.055,.014,It(),24),0,e+.001,0)],lights:[ln(n.intensity??1.4,e+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,e+.1]}},lantern(n){const e=n.y??2.1,t=re("#1f2125",{rough:.5,metal:.4}),i=at(.01,.13,.08,t,4);return i.rotation.y=Math.PI/4,{parts:[G(j(.06,.16,.02,t,{r:.006}),0,e-.08,.11),G(j(.03,.03,.1,t,{r:.006}),0,e+.02,.16),G(j(.17,.02,.17,t,{r:.004}),0,e-.3,.27),G(i,0,e-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>G(j(.015,.26,.015,t,{r:0}),s*.078,e-.28,.27+o*.078))],glow:[G(j(.13,.22,.13,It(),{r:.01}),0,e-.27,.27)],lights:[ln(n.intensity??1.8,e-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,e-.15]}},cluster(n,e){const t=n.y??e-.9,i=re("#1d1f24",{rough:.5}),s=[G(at(.12,.12,.025,i,28),0,e-.025,0)],o=[],r=It(),a=[0,.18,.08,.26,.12];return a.forEach((l,u)=>{const c=u/a.length*Math.PI*2,h=u===0?0:.17,d=Math.cos(c)*h,f=Math.sin(c)*h,m=t+.15-l;s.push(G(at(.004,.004,e-m-.07,i,6),d,m+.07,f)),o.push(G(new ft(new Ri(.075,24,16),r),d,m,f))}),{parts:s,glow:o,lights:[ln(n.intensity??7,t)],hit:[.7,.8,.7,t]}},ring(n,e){const t=n.y??e-.8,i=(n.length??.8)/2,s=new ft(new pi(i,.022,12,96),It());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(G(at(.003,.003,e-t,re("#1d1f24"),6),Math.cos(a)*i,t,Math.sin(a)*i))}return{parts:o,glow:[G(s,0,t,0)],lights:[ln(n.intensity??7,t-.05)],hit:[i*2+.2,.4,i*2+.2,t]}},flood(n){const e=n.y??2.6,t=re("#2a2c30",{rough:.45,metal:.5}),i=new Ot;i.add(G(j(.24,.17,.07,t,{r:.012}),0,-.085,0)),i.add(G(j(.2,.13,.01,It(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,e-.05,.24);const s=i.children[1],o=mo(n.intensity??14,e-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[G(j(.05,.05,.14,t,{r:.008}),0,e-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,e-.1]}},evCharger(n){const e=n.y??1.2,t=re("#eceef0",{rough:.35}),i=re("#18191d",{rough:.6}),s=new ft(new pi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new ft(new pi(.045,.008,8,40),It());return{parts:[G(j(.24,.36,.1,t,{r:.03}),0,e-.18,.16),G(j(.19,.3,.004,i,{r:.02}),0,e-.15,.211),G(s,.17,e-.06,.16),G(j(.05,.09,.05,i,{r:.012}),.17,e-.24,.17)],glow:[G(o,0,e+.02,.215)],lights:[ln(.25,e,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,e-.05]}},car(n){if(n.body==="suv")return sM(n);const e=re(n.paint||"#d6d9dc",{rough:.25,metal:.55}),t=re("#1b2633",{rough:.08,metal:.4}),i=re("#141518",{rough:.8}),s=re("#b9bdc3",{rough:.3,metal:.85}),o=[G(j(1.86,.5,4.6,e,{r:.16}),0,.2,0),G(j(1.62,.5,2.5,t,{r:.22}),0,.64,-.25),G(j(1.5,.06,2,e,{r:.03}),0,1.11,-.3),G(j(1.7,.05,1.2,e,{r:.03}),0,.68,1.55),G(j(1.66,.12,.04,re("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),G(j(1.66,.06,.04,re("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const u of[-1,1]){const c=at(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(G(c,l*.82,.34,u*1.45));const h=at(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(G(h,l*.95,.34,u*1.45))}o.push(G(j(.08,.06,.2,e,{r:.02}),l*.95,.78,.55))}const r=j(.02,.09,.14,It(),{r:.01}),a=j(1.2,.015,.02,It(),{r:.006});return{parts:o,glow:[G(r,-.935,.66,-1.5),G(a,0,.74,.7)],lights:[ln(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,e){const t=n.length??2.4,i=n.y??e-.08,s=re(n.color||"#d8cbb8",{rough:.95}),o=at(.014,.014,t+.2,re("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(t+.2)/2,0),o.rotation.z=Math.PI/2;const r=u=>{const c=new Ot,h=8,d=t/2/h;for(let f=0;f<h;f++){const m=(f+.5)*d*-u;c.add(G(j(d*1.08,i-.04,.025,s,{r:.008}),m,.02,.2+(f%2?.025:-.005)))}return c.position.x=u*t/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[G(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:u=>{const c=1-.82*u;a.scale.x=c,l.scale.x=c},hit:[t,i,.5,i/2]}},shutter(n){const e=n.length??1.4,t=n.y??2.25,i=n.drop??1.4,s=re("#e6e4df",{rough:.5}),o=re("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new Ot;l.userData.anim=!0;const u=[];for(let h=0;h<a;h++){const d=G(j(e,r-.008,.02,o,{r:.006}),0,t-.18-(h+1)*r,.2);u.push(d),l.add(d)}const c=G(j(e,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[G(j(e+.08,.18,.22,s,{r:.02}),0,t-.18,.21),G(j(.03,i,.04,s,{r:.006}),-e/2-.015,t-.18-i,.2),G(j(.03,i,.04,s,{r:.006}),e/2+.015,t-.18-i,.2),l],glow:[],lights:[],cover:h=>{const d=Math.round(a*(1-h));u.forEach((f,m)=>{f.visible=m<d}),c.position.y=t-.18-d*r-.035},hit:[e+.2,i+.2,.5,t-i/2]}},switch(n){const e=n.y??1.2;return{parts:[G(j(.085,.125,.012,re("#ecebe6",{rough:.5}),{r:.006}),0,e-.0625,.11)],glow:[G(j(.032,.062,.014,It(),{r:.004}),0,e-.031,.12)],lights:[],hit:[.32,.34,.32,e]}},outlet(n){const e=n.y??.3,t=re("#3a3d44",{rough:.6});return{parts:[G(j(.075,.12,.012,re("#ecebe6",{rough:.5}),{r:.006}),0,e-.06,.11),G(j(.03,.028,.004,t,{r:.003}),0,e+.014,.118),G(j(.03,.028,.004,t,{r:.003}),0,e-.042,.118)],glow:[G(j(.012,.012,.006,It(),{r:.002}),.026,e+.042,.12)],lights:[],hit:[.3,.32,.3,e]}},ceilingFan(n,e){const t=n.y??e-.42,i=re("#9aa0a8",{rough:.35,metal:.7}),s=new Ot;for(let o=0;o<4;o++){const r=G(j(.62,.012,.13,re("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ot;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=t+.08,{parts:[G(at(.012,.012,e-t-.12,i,8),0,t+.12,0),G(at(.11,.13,.1,i,24),0,t+.04,0),s],glow:n.hasLight===!1?[]:[G(new ft(new Ri(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),It()),0,t+.04,0)],lights:n.hasLight===!1?[]:[ln(n.intensity??6,t-.1)],spin:s,hit:[1.2,.5,1.2,t+.05]}},floorFan(n){const e=n.y??0,t=e+.2,i=.16,s=re("#1c1e22",{rough:.55}),o=re("#2c3036",{rough:.45,metal:.3}),r=(x,p,g,b,P)=>{const y=new ft(x,p);return y.position.set(g,b,P),y},a=(x,p,g,b=o)=>r(new pi(x,p,6,48),b,0,t,g),l=r(new Wn(i,i,.11,48,1,!0),s,0,t,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=ri;const u=x=>Array.from({length:8},(p,g)=>{const b=r(new Wn(.0025,.0025,i*2-.01,4),o,0,t,x);return b.rotation.z=g*Math.PI/8,b}),c=r(new Wn(.065,.075,.07,28),s,0,t,-.085);c.rotation.x=Math.PI/2;const h=r(new Wn(.035,.035,.008,24),re("#3a3e46",{rough:.4,metal:.4}),0,t,.06);h.rotation.x=Math.PI/2;const d=new Ot;for(let x=0;x<3;x++){const p=new Ot;p.add(G(j(.12,.075,.006,re("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=x*Math.PI*2/3,d.add(p)}d.position.set(0,t,.012);const f=x=>G(j(.022,t-e+.01,.035,s,{r:.008}),x,e+.02,0),m=x=>{const p=r(new Wn(.026,.026,.02,20),o,x,t,0);return p.rotation.z=Math.PI/2,p};return{parts:[G(j(.38,.035,.2,s,{r:.016}),0,e,-.01),G(at(.022,.022,.014,o,20),.12,e+.035,.05),f(-i-.014),f(i+.014),m(-i-.03),m(i+.03),l,c,h,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,t]}},fan(n){const e=re(qi,{rough:.5,metal:.3}),t=new Ot;for(let i=0;i<3;i++){const s=new Ot;s.add(G(j(.16,.06,.01,re("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,t.add(s)}return t.position.set(0,1.05,.08),{parts:[G(at(.16,.18,.03,e,24),0,0,0),G(at(.015,.015,.97,e,8),0,.03,0),G(at(.07,.07,.12,e,20),0,1,0),G(new ft(new pi(.2,.008,6,40),e),0,1.05,.09),t],glow:[G(j(.02,.02,.01,It()),0,.98,.07)],lights:[],spin:t,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const e=n.y??.95,t=n.length??1.25,i=new yi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new el;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[G(j(t+.03,t*.58,.04,re("#15171c",{rough:.4}),{r:.01}),0,e-t*.29,0),...n.surface?[G(j(.3,.02,.18,re("#15171c",{rough:.4}),{r:.006}),0,e-t*.29-.03,.02),G(j(.06,.03,.03,re("#15171c",{rough:.4})),0,e-t*.29-.03,0)]:[]],glow:[G(j(t,t*.55,.01,i,{r:.004}),0,e-t*.275,.022)],glowScale:s?.42:.3,lights:[ln(n.intensity??1.2,e,{shadow:!1,distance:3,z:.4})],hit:[t+.2,t*.65,.4,e]}},soundbar(n){const e=n.y??.55,t=n.length??1.2;return{parts:[G(j(t,.065,.12,re("#16181d",{rough:.55}),{r:.025}),0,e-.0325,0),G(j(t-.04,.045,.004,re("#23262d",{rough:.9}),{r:.01}),0,e-.022,.061)],glow:[G(j(.05,.008,.004,It(),{r:.002}),t*.3,e-.014,.064)],lights:[],hit:[t+.2,.35,.4,e+.03]}},speaker(n){const e=n.y??.9,t=re("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[G(at(.11,.12,.02,t,20),0,0,0),G(at(.012,.012,e-.1,t,8),0,.02,0)],G(j(.14,.2,.13,t,{r:.015}),0,e-.1,0),G(at(.045,.045,.006,re("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,e-.03,.066),G(at(.018,.018,.006,re("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,e+.045,.066)],glow:[G(j(.012,.012,.004,It()),.045,e+.08,.066)],lights:[],hit:[.4,e+.3,.4,(e+.3)/2]}},washer(n){return kh(n,"#9cc8ff")},fridge(){const n=re("#c5c9d0",{rough:.35,metal:.5}),e=re("#70747c",{metal:.7,rough:.3});return{parts:[G(j(.7,1.92,.68,n,{r:.025}),0,0,0),G(j(.66,.008,.005,re("#7c8088"),{r:0}),0,1.25,.34),G(j(.02,.5,.03,e,{r:.008}),-.26,1.34,.35),G(j(.02,.4,.03,e,{r:.008}),-.26,.76,.35)],glow:[G(j(.06,.02,.006,It(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return kh(n,"#ffc48a")},presence(n){const e=n.y??1;return{parts:[G(j(.07,.05,.025,re("#e9ebee",{rough:.5}),{r:.008}),0,e-.025,0)],glow:[G(j(.012,.012,.004,It(),{r:.002}),.02,e+.008,.014)],lights:[],hit:[.35,.35,.35,e]}},bike(){const n=re("#2b3038",{rough:.35,metal:.6}),e=re("#15171b",{rough:.8}),t=re("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(R,B,S=.022,_=n)=>{const M=new X(0,R[0],R[1]),F=new X(0,B[0],B[1]),O=new ft(new Wn(S,S,M.distanceTo(F),12),_);return O.position.copy(M).add(F).multiplyScalar(.5),O.quaternion.setFromUnitVectors(new X(0,1,0),F.clone().sub(M).normalize()),O},a=R=>{const B=[],S=new ft(new pi(i,.03,10,48),e),_=new ft(new pi(i-.035,.011,8,48),t);for(const F of[S,_])F.rotation.y=Math.PI/2,F.position.set(0,s,R),B.push(F);for(let F=0;F<8;F++){const O=new ft(new Wn(.003,.003,(i-.04)*2,4),t);O.rotation.x=F*Math.PI/8,O.position.set(0,s,R),B.push(O)}const M=new ft(new Wn(.03,.03,.1,16),t);return M.rotation.z=Math.PI/2,M.position.set(0,s,R),B.push(M),B},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],h=[.7,.46],d=new ft(new Wn(.075,.075,.07,24),re("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-o);const f=new ft(new Wn(.09,.09,.008,28),t);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const m=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,t);m.position.x=.07;const x=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],g=[Math.sin(x)*.06,-Math.cos(x)*.06],b=new ft(new Hn(.09,.4,.085),re("#1d2026",{rough:.45}));b.rotation.x=x,b.position.set(0,p[0]+g[0]*.9,p[1]+g[1]*.9);const P=new ft(new Hn(.094,.16,.012),It());P.rotation.x=x,P.position.set(0,p[0]+g[0]*1.55,p[1]+g[1]*1.55);const y=G(j(.15,.05,.26,e,{r:.02}),0,.93,-.28),C=new ft(new Wn(.014,.014,.62,12),e);return C.rotation.z=Math.PI/2,C.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),d,f,m,b,y,C,r(l,h,.03),r(l,u,.024),r(u,c,.022),r(h,c,.03),r(l,[s,-o],.015),r([u[0]-.03,u[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(u,[.93,-.25],.014,t),r(c,[1.02,.34],.016)],glow:[P],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const e=n.length??.4,t=n.y??0;return{parts:[G(j(e,e,e,re("#c9ccd2",{rough:.6}),{r:.03}),0,t,0)],glow:[G(j(.03,.03,.006,It()),e*.3,t+e*.8,e/2+.003)],lights:[],hit:[e+.2,e+.2,e+.2,t+e/2]}}};function kh(n,e){const o=re("#eef0f2",{rough:.45}),r=re("#b9bec7",{rough:.25,metal:.8}),a=re("#2a2e36",{rough:.5}),l=new Ot,u=new yi({color:"#1b2230",roughness:.15,emissive:e,emissiveIntensity:0}),c=G(new ft(new Xu(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const f=G(j(.025,.1,.01,re("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),m=new Ot;m.add(f),m.rotation.z=d*Math.PI*2/3,l.add(m)}l.position.set(0,.4,.6/2+.012);const h=new ft(new pi(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[G(j(.6,.85,.6,o,{r:.03}),0,0,0),G(j(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),G(at(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[c,G(j(.03,.012,.006,It(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Xo=null;function nM(){if(Xo)return Xo;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),e.globalAlpha=.35,e.lineWidth=22,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),Xo=new zs(n),Xo.userData.shared=!0,Xo}const Bh=new Qe,zh={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class iM{constructor(e,t){this.cfg=e,this.id=e.id;const i=tM[e.type](e,t);this.group=new Ot,this.group.position.set(e.pos[0],0,e.pos[1]),this.group.rotation.y=ns.degToRad(e.rot||0),this.model=new Ot,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.spinOn=e.fanString!=="off",this.lightOn=!(e.type==="ceilingFan"&&e.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Oa(new pr({map:nM(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],zh[e.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,zh[e.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new ft(new Hn(s,o,r),new li),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:e.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Qe("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(e){return e.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=e.on?s?e.brightness:1:0,Ta(e,this.goalColor),this.delay=i,t?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(e){if(!e)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=Qy(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=e.left;const t=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(e)||t}highlight(e=4){this.flash=e,this.ring.visible=!0}update(e){let t=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-e);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),t=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+e,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),t=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=e*9*this.level,t=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const i of this.lights)i.color.copy(this.movie.color);t=!0}return this.step(e)||t}step(e){if(this.delay>0)return this.delay-=e,!0;const t=1-Math.exp(-e*(this.coverFx?1.4:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*t,this.hover+=s*(1-Math.exp(-e*14)),this.pulse*=Math.exp(-e*7),this.color.lerp(this.goalColor,1-Math.exp(-e*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const e=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*e,s.color.copy(this.color);const t=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=t+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=t+this.hover*.5,this.level<.001&&s.emissive.copy(Bh.set("#5b6b93")),s.color.copy(Bh.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function sM(n){const e=re(n.paint||"#4a4f57",{rough:.22,metal:.6}),t=re("#141c26",{rough:.06,metal:.45}),i=re("#121316",{rough:.85}),s=re("#2a2c31",{rough:.6}),o=re("#c3c7cd",{rough:.28,metal:.85}),r=[G(j(1.96,.2,4.7,s,{r:.06}),0,.26,0),G(j(1.94,.62,4.74,e,{r:.12}),0,.42,0),G(j(1.8,.6,2.9,t,{r:.08}),0,1.02,-.32),G(j(1.84,.08,2.95,e,{r:.04}),0,1.6,-.32),G(j(1.86,.05,1.55,e,{r:.03}),0,1,1.55),G(j(1.86,.08,.05,re("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),G(j(1.3,.22,.04,i,{r:.03}),0,.6,2.37),G(j(1.8,.07,.04,re("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const u of[-1,1]){r.push(G(j(.04,.04,2.4,o,{r:.015}),u*.78,1.66,-.32)),r.push(G(j(.1,.08,.22,e,{r:.02}),u*1.02,1.08,.95));for(const c of[-1,1]){const h=at(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(G(h,u*.86,.4,c*1.5));const d=at(.27,.27,.02,o,22);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(G(d,u*1.01,.4,c*1.5)),r.push(G(j(.06,.12,1.02,s,{r:.03}),u*.99,.78,c*1.5))}}const a=j(.02,.09,.14,It(),{r:.01}),l=j(1.4,.015,.02,It(),{r:.006});return{parts:r,glow:[G(a,-.985,.9,-1.6),G(l,0,1.04,.85)],lights:[ln(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const Hh=new xi,aa=new X;class mp extends mg{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ft(e,3)),this.setAttribute("uv",new Ft(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new ou(t,6,1);return this.setAttribute("instanceStart",new Ii(i,3,0)),this.setAttribute("instanceEnd",new Ii(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new ou(t,6,1);return this.setAttribute("instanceColorStart",new Ii(i,3,0)),this.setAttribute("instanceColorEnd",new Ii(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new tg(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Hh.setFromBufferAttribute(t),this.boundingBox.union(Hh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)aa.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(aa)),aa.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(aa));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Xe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new lt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};qn.line={uniforms:Fs.merge([Xe.common,Xe.fog,Xe.line]),vertexShader:`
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
		`};class gp extends pn{constructor(e){super({type:"LineMaterial",uniforms:Fs.clone(qn.line.uniforms),vertexShader:qn.line.vertexShader,fragmentShader:qn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Xl=new Kt,Gh=new X,Vh=new X,Sn=new Kt,bn=new Kt,Ei=new Kt,ql=new X,Yl=new jt,wn=new bg,Wh=new X,la=new xi,ca=new _r,Ti=new Kt;let Pi,Is;function $h(n,e,t){return Ti.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Ti.multiplyScalar(1/Ti.w),Ti.x=Is/t.width,Ti.y=Is/t.height,Ti.applyMatrix4(n.projectionMatrixInverse),Ti.multiplyScalar(1/Ti.w),Math.abs(Math.max(Ti.x,Ti.y))}function oM(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){wn.start.fromBufferAttribute(s,a),wn.end.fromBufferAttribute(o,a),wn.applyMatrix4(t);const u=new X,c=new X;Pi.distanceSqToSegment(wn.start,wn.end,c,u),c.distanceTo(u)<Is*.5&&e.push({point:c,pointOnLine:u,distance:Pi.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function rM(n,e,t){const i=e.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),h=-e.near;Pi.at(1,Ei),Ei.w=1,Ei.applyMatrix4(e.matrixWorldInverse),Ei.applyMatrix4(i),Ei.multiplyScalar(1/Ei.w),Ei.x*=o.x/2,Ei.y*=o.y/2,Ei.z=0,ql.copy(Ei),Yl.multiplyMatrices(e.matrixWorldInverse,r);for(let d=0,f=c;d<f;d++){if(Sn.fromBufferAttribute(l,d),bn.fromBufferAttribute(u,d),Sn.w=1,bn.w=1,Sn.applyMatrix4(Yl),bn.applyMatrix4(Yl),Sn.z>h&&bn.z>h)continue;if(Sn.z>h){const P=Sn.z-bn.z,y=(Sn.z-h)/P;Sn.lerp(bn,y)}else if(bn.z>h){const P=bn.z-Sn.z,y=(bn.z-h)/P;bn.lerp(Sn,y)}Sn.applyMatrix4(i),bn.applyMatrix4(i),Sn.multiplyScalar(1/Sn.w),bn.multiplyScalar(1/bn.w),Sn.x*=o.x/2,Sn.y*=o.y/2,bn.x*=o.x/2,bn.y*=o.y/2,wn.start.copy(Sn),wn.start.z=0,wn.end.copy(bn),wn.end.z=0;const x=wn.closestPointToPointParameter(ql,!0);wn.at(x,Wh);const p=ns.lerp(Sn.z,bn.z,x),g=p>=-1&&p<=1,b=ql.distanceTo(Wh)<Is*.5;if(g&&b){wn.start.fromBufferAttribute(l,d),wn.end.fromBufferAttribute(u,d),wn.start.applyMatrix4(r),wn.end.applyMatrix4(r);const P=new X,y=new X;Pi.distanceSqToSegment(wn.start,wn.end,y,P),t.push({point:y,pointOnLine:P,distance:Pi.origin.distanceTo(y),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class Xh extends ft{constructor(e=new mp,t=new gp({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let r=0,a=0,l=t.count;r<l;r++,a+=2)Gh.fromBufferAttribute(t,r),Vh.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Gh.distanceTo(Vh);const o=new ou(s,2,1);return e.setAttribute("instanceDistanceStart",new Ii(o,1,0)),e.setAttribute("instanceDistanceEnd",new Ii(o,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Pi=e.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Is=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),ca.copy(a.boundingSphere).applyMatrix4(r);let u;if(i)u=Is*.5;else{const h=Math.max(s.near,ca.distanceToPoint(Pi.origin));u=$h(s,h,l.resolution)}if(ca.radius+=u,Pi.intersectsSphere(ca)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),la.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=Is*.5;else{const h=Math.max(s.near,la.distanceToPoint(Pi.origin));c=$h(s,h,l.resolution)}la.expandByScalar(c),Pi.intersectsBox(la)!==!1&&(i?oM(this,t):rM(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Xl),this.material.uniforms.resolution.value.set(Xl.z,Xl.w))}}const Bn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Kl={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},aM={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},vp={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},ua=72,lM=2.5,qh=.02;class cM{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ot,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=vp[e.wall];const t=new Ot;t.position.z=.1+.105;const i=re("#f3f4f6",{rough:.35});this.led=new yi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=j(.8,.012,.075,re("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ot,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new zs(this.canvas),this.tex.colorSpace=fn;const s=re("#fbfbfc",{rough:.18}),o=re("#d9dce1",{rough:.5}),r=[];for(let u=0;u<7;u++)r.push(G(j(.84,.004,.008,o,{r:0}),0,.145,-.075+u*.022));this.screen=new ft(new Fi(.1,.0375),new li({map:this.tex,toneMapped:!1}));const a=e.type||"ac";a==="ac"?t.add(G(j(.94,.29,.21,i,{r:.05}),0,-.145,0),G(j(.9,.2,.012,s,{r:.006}),0,-.075,.104),G(j(.82,.03,.09,re("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),G(j(.94,.006,.012,re("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,G(j(.115,.05,.004,re("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),G(this.screen,.3,.005,.1135),G(j(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,t,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),t.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(t),this.body=t,t.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new Za(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new mp;if(l.setPositions(new Float32Array(ua*6)),l.setColors(new Float32Array(ua*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(wd),this.flowCol.setUsage(wd),this.flow=new Xh(l,new gp({linewidth:2.4,vertexColors:!0,blending:Ra,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=qh-(e.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const c=new Ot;c.rotation.y=u*Math.PI/2;const h=new Xh(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,c.add(h),this.group.add(c),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=qh-(e.y+this.flow.position.y),this.seeds=Array.from({length:ua},(u,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new ft(new Hn(1.2,.6,.6),new li),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Qe(Bn.cool),this.goalColor=this.color.clone(),this.speed=Kl.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(e,t,{shell:i,fascia:s,grille:o}){const r=re("#2b2e34",{rough:.6});if(e==="cassette"){t.position.z=0,t.add(G(j(.64,.035,.64,s,{r:.012}),0,-.035,0),G(j(.38,.004,.38,o,{r:.004}),0,-.038,0),G(this.screen,.2,-.039,.2),G(j(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=j(.46,.006,.05,r,{r:.004}),u=new Ot;u.rotation.y=a*Math.PI/2,u.add(G(l,0,-.04,.25)),t.add(u)}this.flapPivot.visible=!1}else if(e==="ducted"){t.position.z=.5,t.add(G(j(1.2,.02,.16,s,{r:.006}),0,-.02,0),G(j(1.12,.004,.1,r,{r:.002}),0,-.022,0),G(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)t.add(G(j(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else e==="floor"&&(t.position.z=.1+.16,t.add(G(j(.52,1.76,.3,i,{r:.05}),0,0,0),G(j(.48,1.3,.012,s,{r:.01}),0,.08,.15),G(j(.42,.2,.012,r,{r:.01}),0,1.42,.152),G(this.screen,0,1.2,.158),G(j(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),t.add(this.flapPivot))}anchor(e){return e.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(e){const t=`${e.on}|${e.mode}|${Math.round(e.target??0)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),e.on&&Number.isFinite(e.target)&&(i.fillStyle=`#${new Qe(Bn[e.mode]||Bn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(e.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.drawScreen(e),this.goal=e.on&&!e.idle?1:0,this.goalColor.set(Bn[e.mode]||Bn.cool),this.speed=Kl[e.fan]??Kl.auto,e.sleep&&(this.speed*=.6),this.swing=e.swing,t&&(this.power=this.goal,this.color.copy(this.goalColor))}update(e){this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-e*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.clock+=e;const t=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:aM[this.swing]??38;this.angle+=(t-this.angle)*(1-Math.exp(-e*4)),this.flapPivot.rotation.x=ns.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const e=this.flowPos,t=this.flowCol,i=ns.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,u=(c,h,d,f)=>{const m=lM*h,x=.36+.5*h,p=Math.sin(this.clock*1.6+c.wobble+h*5)*.035*h,g=-s*m-.35*h*h,b=Math.max(0,this.floorY-g);d[f]=c.u*(x+b*.5)+p,d[f+1]=g+b,d[f+2]=o*m+b*.6};for(let c=0;c<ua;c++){const h=this.seeds[c],d=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,d-.085);u(h,d,e.array,c*6),u(h,f,e.array,c*6+3);const m=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;t.array[c*6]=r*m,t.array[c*6+1]=a*m,t.array[c*6+2]=l*m,t.array[c*6+3]=r*m*.1,t.array[c*6+4]=a*m*.1,t.array[c*6+5]=l*m*.1}e.needsUpdate=!0,t.needsUpdate=!0}}class uM{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ot,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=vp[e.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new zs(this.canvas),this.tex.colorSpace=fn;const t=new Ot;t.position.z=.11,this.led=new yi({color:"#30343c",emissive:"#000000",roughness:.4}),t.add(G(j(.11,.14,.022,re("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),G(new ft(new Fi(.084,.105),new li({map:this.tex,toneMapped:!1})),0,.008,.0125),G(j(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(t),this.body=t,t.userData.anim=!0,this.led.userData.live=!0,t.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new Za(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new ft(new Hn(.45,.45,.4),new li),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Qe(Bn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(e){return e.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(e){const t=`${e.on}|${e.idle}|${e.mode}|${Math.round(e.target??0)}|${e.roomTemp==null?"":Math.round(e.roomTemp)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d"),s=`#${new Qe(Bn[e.mode]||Bn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=e.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(e.on?`${Math.round(e.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=e.on?s:"#5d6472",i.fillText(e.on?e.idle?`${e.mode} · idle`:e.mode:"",64,118),e.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(e.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.color.set(Bn[e.mode]||Bn.heat),this.draw(e),t&&(this.power=this.goal)}update(e){return this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const dM=n=>n.type==="thermostat"?new uM(n):new cM(n),ka=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Ln=.04,hM=1/0,fM=.45,Yh=.6;function Kh(n,e,t,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(e*t);for(let a=0;a<3;a++){for(let l=0;l<t;l++){const u=l*e;let c=0;for(let h=0;h<=i&&h<e;h++)c+=o[u+h];for(let h=0;h<e;h++)r[u+h]=c/s,h+i+1<e&&(c+=o[u+h+i+1]),h-i>=0&&(c-=o[u+h-i])}for(let l=0;l<e;l++){let u=0;for(let c=0;c<=i&&c<t;c++)u+=r[c*e+l];for(let c=0;c<t;c++)o[c*e+l]=u/s,c+i+1<t&&(u+=r[(c+i+1)*e+l]),c-i>=0&&(u-=r[(c-i)*e+l])}}return o}const Zh=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function pM(n,e,t){const i=new Ot,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=t.bounds,u=Math.max(1,Math.ceil((a-o)/Ln)),c=Math.max(1,Math.ceil((l-r)/Ln)),h=n.roomParts.filter(C=>C.level===t.id),d=[...new Set(h.map(C=>C.id))],f=new Int16Array(u*c).fill(-1);for(const C of h){const R=d.indexOf(C.id),B=Math.max(0,Math.floor((C.x-o)/Ln)),S=Math.min(u,Math.ceil((C.x+C.w-o)/Ln)),_=Math.max(0,Math.floor((C.z-r)/Ln)),M=Math.min(c,Math.ceil((C.z+C.d-r)/Ln));for(let F=_;F<M;F++)f.fill(R,F*u+B,F*u+S)}const m=new Set(e.flatMap(C=>C.members)),x=n.lights.filter(C=>C.level===t.id&&!C.plate&&(m.has(C.id)||!C.dumb&&!C.device));if(!x.length)return{group:i,meshes:s};const p=x.map(C=>d.indexOf(C.room)),g=d.map((C,R)=>x.map((B,S)=>S).filter(B=>p[B]===R)),b=new Int16Array(u*c).fill(-1),P=new Float32Array(u*c).fill(1/0);for(let C=0;C<c;C++){const R=r+(C+.5)*Ln;for(let B=0;B<u;B++){const S=f[C*u+B];if(S<0)continue;const _=o+(B+.5)*Ln;let M=1/0,F=-1;for(const O of g[S]){const W=_-x[O].pos[0],V=R-x[O].pos[1],D=W*W+V*V;D<M&&(M=D,F=O)}b[C*u+B]=F,P[C*u+B]=Math.sqrt(M)}}const y=Math.max(1,Math.round(fM/Ln));return e.forEach((C,R)=>{const B=new Set(x.map((Y,te)=>C.members.includes(Y.id)?te:-1).filter(Y=>Y>=0));if(!B.size)return;const S=new Set([...B].map(Y=>d.indexOf(x[Y].room)));let _=0;const M=[...B];for(let Y=0;Y<M.length;Y++)for(let te=Y+1;te<M.length;te++)_=Math.max(_,Math.hypot(x[M[Y]].pos[0]-x[M[te]].pos[0],x[M[Y]].pos[1]-x[M[te]].pos[1]));const F=Math.max(Yh+.3,Math.min(hM,1.05*_/2)),O=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)B.has(b[Y])&&P[Y]<F&&S.has(f[Y])&&(O[Y]=1);for(const Y of B){const[te,Ae]=x[Y].pos,Ze=Math.ceil(Yh/Ln),Oe=Math.round((te-o)/Ln),ct=Math.round((Ae-r)/Ln);for(let Nt=Math.max(0,ct-Ze);Nt<Math.min(c,ct+Ze+1);Nt++)for(let pt=Math.max(0,Oe-Ze);pt<Math.min(u,Oe+Ze+1);pt++)(pt-Oe)**2+(Nt-ct)**2<=Ze*Ze&&S.has(f[Nt*u+pt])&&(O[Nt*u+pt]=1)}const W=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)S.has(f[Y])&&(W[Y]=1);const V=Kh(O,u,c,y),D=Kh(W,u,c,y),z=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)z[Y]=W[Y]&&D[Y]>.001?V[Y]/D[Y]:0;const E=document.createElement("canvas");E.width=u,E.height=c;const N=E.getContext("2d"),A=N.createImageData(u,c),U=new Qe(C.color||ka[R%ka.length]),[I,ne,ae]=[U.r*255,U.g*255,U.b*255];for(let Y=0;Y<u*c;Y++){const te=z[Y],Ae=Zh(.4,.5,te),Ze=Ae*(1-Zh(.5,.62,te)),Oe=Ae*.32+Ze*.68;A.data[Y*4]=I,A.data[Y*4+1]=ne,A.data[Y*4+2]=ae,A.data[Y*4+3]=Math.round(Oe*255)}N.putImageData(A,0,0);const fe=new zs(E);fe.colorSpace=fn;const Ce=new ft(new Fi(u*Ln,c*Ln),new li({map:fe,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Ce.rotation.x=-Math.PI/2,Ce.position.set(o+u*Ln/2,.008+(e.length-R)*.002,r+c*Ln/2),Ce.renderOrder=2+e.length-R;const Ye=new Uint8Array(u*c);for(let Y=0;Y<u*c;Y++)Ye[Y]=z[Y]>.45?1:0;Ce.userData={kind:"zone",id:C.id,level:0,goal:0,mask:Ye,W:u,H:c},i.add(Ce),s.set(C.id,Ce)}),{group:i,meshes:s}}const mM=4;function gM(){const n=new yi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),e=new ft(new $u(.16,.78,6,16),n);e.position.y=.16+.39+.04;const t=new ft(new Ri(.12,20,14),n);t.position.y=1.08+.12;const i=new Ot;i.add(e,t);const s=new ft(new Ku(.22,.3,40),new li({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:ri}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ot;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function vM(n,e){const t=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,u,c)=>l.find(h=>u>=h.x&&u<=h.x+h.w&&c>=h.z&&c<=h.z+h.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=gM();e(l.level)?.add(u.g),t.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new X,lying:!1})}function a(l,u){const{cfg:c}=l,h=s(c.room);if(u.inBed){const p=i.filter(g=>r(h,g.pos[0],g.pos[1])).sort((g,b)=>Math.hypot(g.pos[0]-c.pos[0],g.pos[1]-c.pos[1])-Math.hypot(b.pos[0]-c.pos[0],b.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=ns.degToRad(p.rot||0),!0}l.lying=!1;const d=ns.degToRad(c.rot||0);let f,m;if(Number.isFinite(u.distance)&&u.distance>0)f=c.pos[0]+Math.sin(d)*u.distance,m=c.pos[1]+Math.cos(d)*u.distance;else{const p=h[0];f=p?p.x+p.w/2:c.pos[0],m=p?p.z+p.d/2:c.pos[1]}let x=null;for(const p of h){const g=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),b=Math.min(Math.max(m,p.z+.3),p.z+p.d-.3),P=Math.hypot(g-f,b-m);(!x||P<x.d)&&(x={d:P,cx:g,cz:b})}return x&&(f=x.cx,m=x.cz),l.target.set(f,0,m),l.yaw=Math.atan2(c.pos[0]-f,c.pos[1]-m),!0}return{figures:t,set(l,u){const c=t.get(l);if(!c)return;c.state=u;const h=!o.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=h?1:0,h&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of t.values()){const h=1-Math.exp(-l*mM);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*h,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const _p=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],_M=n=>_p.some(e=>n[e]),xM=n=>n.userData?.live===!0;function xp(n){return!xM(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function yM(n){return xp(n)?["bake",n.type,..._p.map(e=>n[e]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function Zl(n,{isScope:e=()=>!1,skip:t=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let f=d.parent;f;f=f.parent)if(f===n||e(f))return f;return n},s=(d,f)=>{for(let m=d;m&&m!==f;m=m.parent)if(!m.visible)return!1;return!0},o=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&o.push(d)});const r=new Map,a=[],l=[],u=new jt;for(const d of o){if(e(d)||t(d)||d.userData.batched)continue;const f=i(d);if(!s(d,f))continue;const m=d.geometry;if(!m?.attributes?.position||m.attributes.position.itemSize!==3||m.isInstancedBufferGeometry)continue;const x=m.index?m.toNonIndexed():m.clone();l.push(x),x.attributes.normal||x.computeVertexNormals(),u.copy(f.matrixWorld).invert().multiply(d.matrixWorld),x.applyMatrix4(u);const p=u.determinant()<0,g=x.attributes.position.count,b=[].concat(d.material),P=Array.isArray(d.material)&&x.groups.length?x.groups:[{start:0,count:g,materialIndex:0}];let y=!1;for(const C of P){const R=b[C.materialIndex];if(!R)continue;const B=Math.min(C.count,g-C.start);if(B<=0)continue;const S=`${yM(R)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;r.has(f)||r.set(f,new Map);const _=r.get(f);_.has(S)||_.set(S,{mat:R,bake:xp(R),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),_.get(S).parts.push({g:x,start:C.start,count:B,color:R.color,vc:R.vertexColors,flip:p}),y=!0}y&&a.push(d)}const c=[],h=[];for(const[d,f]of r)for(const m of f.values()){const x=m.parts.reduce((_,M)=>_+M.count,0),p=_M(m.mat),g=new Float32Array(x*3),b=new Float32Array(x*3),P=p?new Float32Array(x*2):null,y=m.bake?new Float32Array(x*3):null;let C=0;for(const _ of m.parts){const M=_.g.attributes.position,F=_.g.attributes.normal,O=_.g.attributes.uv,W=_.g.attributes.color;for(let V=0;V<_.count;V++){let D=_.start+V;if(_.flip){const E=V%3;E&&(D+=E===1?1:-1)}const z=C+V;if(g[z*3]=M.getX(D),g[z*3+1]=M.getY(D),g[z*3+2]=M.getZ(D),b[z*3]=F.getX(D),b[z*3+1]=F.getY(D),b[z*3+2]=F.getZ(D),P&&(P[z*2]=O?O.getX(D):0,P[z*2+1]=O?O.getY(D):0),y){let E=_.color.r,N=_.color.g,A=_.color.b;_.vc&&W&&(E*=W.getX(D),N*=W.getY(D),A*=W.getZ(D)),y[z*3]=E,y[z*3+1]=N,y[z*3+2]=A}}C+=_.count}const R=new cn;R.setAttribute("position",new Kn(g,3)),R.setAttribute("normal",new Kn(b,3)),P&&R.setAttribute("uv",new Kn(P,2)),y&&R.setAttribute("color",new Kn(y,3)),R.computeBoundingSphere(),R.computeBoundingBox(),h.push(R);let B=m.mat;m.bake&&(B=m.mat.clone(),B.vertexColors=!0,B.color.setRGB(1,1,1),h.push(B));const S=new ft(R,B);S.castShadow=m.cast,S.receiveShadow=m.recv,S.renderOrder=m.order,S.layers.mask=m.layers,S.userData.batched=!0,m.mat.colorWrite===!1&&(S.userData.blocker=!0),S.matrixAutoUpdate=!1,d.add(S),c.push(S)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of h)d.dispose();c.length=0}}}const Jl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,MM=`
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
}`,SM=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,bM=`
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
}`,da=(n,e,t={})=>new An(Math.max(1,n),Math.max(1,e),{type:Un,minFilter:Mn,magFilter:Mn,depthBuffer:!1,...t});class wM{constructor(e,{strength:t=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=e,this.samples=o,this.sceneA=da(4,4,{depthBuffer:!0,samples:o}),this.sceneB=da(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:da(4,4),b:da(4,4)})),this.down=new pn({uniforms:{tex:{value:null},texel:{value:new lt},threshold:{value:i},knee:{value:s}},vertexShader:Jl,fragmentShader:MM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new pn({uniforms:{tex:{value:null},dir:{value:new lt}},vertexShader:Jl,fragmentShader:SM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new pn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:t},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:Jl,fragmentShader:bM,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new tl(null)}setSize(e,t,i=!1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(e,t),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(e/4),o=Math.ceil(t/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}startFade(e){if(!this.prev||!(e>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=e}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(e,t){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(e,t);const o=this.down.uniforms,r=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],h=u===0?this.scene:this.levels[u-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const e of this.levels)e.a.dispose(),e.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let cu=null;const uu={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Jh="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function EM(n,e,t,i){const s=n.indexOf(e);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(t,s),a=n.indexOf(Jh,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+t.length,u=a+Jh.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function TM({lightCull:n=!1,oneTapLampShadows:e=!1}={}){if(cu)return;cu={lightCull:n,oneTapLampShadows:e};const t=Tt;if(n){let i=t.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const u=EM(i,r,a,l);u?(i=u,uu[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}t.lights_fragment_begin=i}if(e){const i=t.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(t.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,uu.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const AM=()=>cu,du="house3d.quality",CM=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function RM(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const e=n.getExtension("WEBGL_debug_renderer_info"),t=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}}function PM(){try{const n=localStorage.getItem(du);return n==="low"||n==="high"?n:null}catch{return null}}function LM(n){try{n==="low"||n==="high"?localStorage.setItem(du,n):localStorage.removeItem(du)}catch{}}function DM(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&LM(n==="auto"?null:n);const e=RM(),t=PM();if(t)return{low:t==="low",source:"pinned",gpu:e};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:CM.test(e)||i,source:"auto",gpu:e}}const Qi=DM();console.info(`[house3d] quality: ${Qi.low?"low":"high"} (${Qi.source}; GPU: ${Qi.gpu||"unknown"})`);const yp="house3d:layout",ed="house3d.gfx",Mp=n=>{try{return localStorage.getItem(n)}catch{return null}},td=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}};function Sp(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const e=Mp(yp);return e==="split"||e==="stack"?e:null}function IM(n){td(yp,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const bp={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},wp={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},UM=Qi.low?{...bp}:{...wp},hu={low:{...bp},full:{...wp}};function nd(){try{return JSON.parse(Mp(ed)||"{}")||{}}catch{return{}}}const ei=()=>({...UM,...nd()});function fu(n){return td(ed,JSON.stringify({...nd(),...n})),ei()}function NM(){return td(ed,null),ei()}const Ep=()=>Object.keys(nd()).length>0;function Ba(){document.documentElement.classList.toggle("lowpower",!!ei().flatUI)}const OM="#0a0e1a",Fn=ns.degToRad,ha=ns.clamp,FM=6,kM=89,BM=.3,zM=1.2,fa=1,HM=.35;function Tp(n,e,t,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:u=null,level:c,background:h=OM,renderer:d=null,graphics:f=null}){const m={...ei(),...f};TM({lightCull:!!m.lightCull,oneTapLampShadows:!!m.fastShaders});const x=AM(),p=d||new My({canvas:n,antialias:m.antialias,alpha:!1,powerPreference:"high-performance"}),g=new AbortController,b=(L,q,se={})=>n.addEventListener(L,q,{...se,signal:g.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,m.pixelRatio)),p.toneMapping=Xa,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=er,p.shadowMap.autoUpdate=!1;const P=new Wm;P.background=new Qe(h);const y=new Xn(24,1,.5,120),{minX:C,minZ:R,maxX:B,maxZ:S}=e.bounds,_=new X((C+B)/2,0,(R+S)/2),M=Math.max(B-C,S-R),F=new Map(e.levels.map(L=>[L.id,L]));let O=F.get(c)||e.levels[0];const W=e.camera.azimuth,V=e.camera.elevation,D=[];let z=null,E=3,N=!1;const A=new Map,U=new Map;let I=null;const ne=.15;for(const L of e.levels){const q=new Ot;q.position.y=L.elevation;const se=Gy(e,L),ce=$y(e.furniture.filter(ye=>ye.level===L.id));q.add(se.group,ce),P.add(q),A.set(L.id,{group:q,house:se}),m.batch&&(D.push(Zl(se.group,{isScope:ye=>ye.parent===se.group&&ye.isGroup})),D.push(Zl(ce)))}const ae=D.flatMap(L=>L.made.filter(q=>q.userData.blocker));for(const L of ae)L.visible=!1;const fe=new Map,Ce=vM(e,L=>A.get(L)?.group),Ye=[],Y=[];for(const L of e.lights){const q=new iM(L,F.get(L.level).wallHeight);fe.set(L.id,q),A.get(L.level).group.add(q.group);for(const se of q.lights)se.userData.canShadow&&(se.shadow.autoUpdate=!1,Ye.push(se.shadow),Y.push(se))}const te=[...fe.values()].filter(L=>L.movie);el.onReady=()=>Jt(2);const Ae={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},Ze=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),Oe=()=>m.lampShadows?Math.max(0,Math.min(Ze,m.lampShadowCap??Ze)):0,ct=L=>L.lights.some(q=>q.intensity>0);function Nt(L){if(m.shadowMix!==!1)return null;if(z?.castShadow)return"SpotLight";for(const q of L){const se=q.lights.find(ce=>ce.userData.canShadow);if(se)return se.type}return null}const pt=(L,q)=>L.lights.some(se=>se.userData.canShadow&&(!q||se.type===q));let wt=null;const Ht=(L,q)=>L.lights.find(se=>se.userData.canShadow&&(!q||se.type===q))?.type;function xt(L=!1){const q=[...fe.values()].filter(Pe=>Pe.cfg.level===O.id).sort((Pe,Ke)=>(m.lightBudget?ct(Ke)-ct(Pe):0)||(Ae[Pe.cfg.type]??9)-(Ae[Ke.cfg.type]??9)),se=Nt(q);if(L&&wt&&wt.level===O.id&&wt.only===se){const Pe={...wt.counts},Ke=new Set,tt=new Set,Et=Wt=>{const Si=Ht(Wt,se);Si&&Pe[Si]>0&&!Ke.has(Wt)&&(Ke.add(Wt),Pe[Si]--,tt.add(Wt.cfg.room))};for(const Wt of q)tt.has(Wt.cfg.room)||Et(Wt);for(const Wt of q)Et(Wt);for(const Wt of fe.values()){const Si=Ke.has(Wt);for(const rl of Wt.lights)rl.userData.canShadow&&(rl.castShadow=Si&&(!se||rl.type===se))}return}const ce=[],ye=new Set;for(const Pe of q){if(ce.length>=Oe())break;pt(Pe,se)&&!ye.has(Pe.cfg.room)&&(ce.push(Pe),ye.add(Pe.cfg.room))}for(const Pe of q){if(ce.length>=Oe())break;pt(Pe,se)&&!ce.includes(Pe)&&ce.push(Pe)}for(const Pe of fe.values()){const Ke=ce.includes(Pe);for(const tt of Pe.lights)tt.userData.canShadow&&(tt.castShadow=Ke&&(!se||tt.type===se))}const je={PointLight:0,SpotLight:0};for(const Pe of ce){const Ke=Ht(Pe,se);Ke in je&&je[Ke]++}wt={level:O.id,only:se,counts:je}}const _t=new Map;for(const L of e.acs){const q=dM(L);_t.set(L.id,q),A.get(L.level).group.add(q.group)}if(m.batch){const L=q=>q.userData?.anim===!0;for(const q of[...fe.values(),..._t.values()])D.push(Zl(q.group,{isScope:L}))}let Pt=[];function un(){for(const[L,{group:q}]of A)q.visible=F.get(L).elevation<=O.elevation;for(const L of[...fe.values(),..._t.values()])L.group.visible=L.cfg.level===O.id;Pt=[...[...fe.values()].filter(L=>L.group.visible).map(L=>L.hit),...[..._t.values()].filter(L=>L.group.visible).map(L=>L.hit),...A.get(O.id).house.floors],xt(),J.target.position.set(_.x,O.elevation,_.z),I?.(),E=3}function Vt(L){const q=Fn(W),se=Math.sin(q)*3.2+1.5,ce=Math.cos(q)*3.2-1.5,ye=Fn(L-W),je=Math.cos(ye),Pe=Math.sin(ye);J.position.set(_.x+se*je+ce*Pe,O.elevation+10,_.z+ce*je-se*Pe)}const Qt=new dg(9348863,724503,.42);P.add(Qt);const J=new Jd(11124991,.6);J.castShadow=!1,J.shadow.mapSize.set(2048,2048);const en=J.shadow.camera;en.left=en.bottom=-M*.85,en.right=en.top=M*.85,en.near=1,en.far=30,un(),J.shadow.bias=-8e-4,J.shadow.normalBias=.04,J.shadow.radius=4,P.add(J,J.target);const Lt=Fn(e.north||0),$=new X(Math.sin(Lt),0,-Math.cos(Lt)),T=new X(Math.cos(Lt),0,Math.sin(Lt)),ie=new Jd(16771010,0);ie.castShadow=!0,z=ie,ie.shadow.mapSize.setScalar(m.sunDetail),Object.assign(ie.shadow.camera,{left:-M*.85,bottom:-M*.85,right:M*.85,top:M*.85,near:1,far:40}),ie.shadow.bias=-8e-4,ie.shadow.normalBias=.04,ie.shadow.radius=3,P.add(ie,ie.target);const le=new Map;for(const L of e.openings){if(L.type!=="window")continue;const q=L.from[1]===L.to[1],se=Math.abs(q?L.to[0]-L.from[0]:L.to[1]-L.from[1]),ce=[(L.from[0]+L.to[0])/2,(L.from[1]+L.to[1])/2],ye=(je,Pe)=>e.roomParts.find(Ke=>Ke.level===L.level&&je>Ke.x&&je<Ke.x+Ke.w&&Pe>Ke.z&&Pe<Ke.z+Ke.d);for(const je of[1,-1]){const Pe=q?0:je,Ke=q?je:0,tt=ye(ce[0]-Pe*.15,ce[1]-Ke*.15);!tt||ye(ce[0]+Pe*.15,ce[1]+Ke*.15)||(le.has(tt.id)||le.set(tt.id,[]),le.get(tt.id).push({nx:Pe,nz:Ke,area:se*Math.max(.3,(L.head??2.1)-(L.sill??.85)),level:L.level,mid:ce,len:se,sill:L.sill??.85,head:L.head??2.1}))}}const he=[];for(const[L,q]of le){const se=e.roomParts.filter(Et=>Et.id===L),ce=Math.min(...se.map(Et=>Et.x)),ye=Math.max(...se.map(Et=>Et.x+Et.w)),je=Math.min(...se.map(Et=>Et.z)),Pe=Math.max(...se.map(Et=>Et.z+Et.d)),Ke=F.get(se[0].level),tt=new Za(16773596,0,Math.max(ye-ce,Pe-je)*1.3,1.4);tt.position.set((ce+ye)/2,Ke.elevation+Ke.wallHeight*.75,(je+Pe)/2),P.add(tt),he.push({light:tt,wins:q,level:Ke.id})}const Le=[];for(const L of le.values())for(const q of L){const se=F.get(q.level),ce=se.elevation+(q.sill+q.head)/2,ye=new np(14674687,0,7,1.05,1,1.6);ye.position.set(q.mid[0]+q.nx*.25,ce,q.mid[1]+q.nz*.25),ye.target.position.set(q.mid[0]-q.nx*2.4,se.elevation,q.mid[1]-q.nz*2.4),ye.castShadow=!1,ye.visible=m.windowLight,P.add(ye,ye.target),Le.push({beam:ye,w:q,level:se.id})}const ze=(L,q=null)=>{const se=document.createElement("canvas");se.width=se.height=128;const ce=se.getContext("2d");if(q)ce.fillStyle="rgba(10,14,24,.75)",ce.beginPath(),ce.arc(64,64,46,0,Math.PI*2),ce.fill(),ce.fillStyle=L,ce.font="bold 64px system-ui, sans-serif",ce.textAlign="center",ce.textBaseline="middle",ce.fillText(q,64,68);else{const je=ce.createRadialGradient(64,64,0,64,64,64);je.addColorStop(0,L),je.addColorStop(.25,L),je.addColorStop(1,"rgba(255,200,120,0)"),ce.fillStyle=je,ce.fillRect(0,0,128,128)}const ye=new zs(se);return ye.colorSpace=fn,ye},de=new Oa(new pr({map:ze("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));de.scale.setScalar(M*.16),de.visible=!1,P.add(de);const me=new Oa(new pr({map:ze("#ff6b5a","N"),transparent:!0,depthWrite:!1}));me.scale.setScalar(.9),P.add(me);let Ue=null;function st(){const L=new X(_.x,O.elevation,_.z);me.position.copy(L).addScaledVector($,M*.5+.45).setY(O.elevation+.35);const q=Ue?Fn(Ue.elevation):-1,se=Math.max(0,Math.sin(q)),ce=Math.min(1,Math.max(0,Ue?Ue.elevation/25:0)),ye=Ue?Fn(Ue.azimuth):0,je=$.clone().multiplyScalar(Math.cos(ye)).addScaledVector(T,Math.sin(ye)).multiplyScalar(Math.cos(q)).setY(Math.sin(q)).normalize();ie.position.copy(L).addScaledVector(je,18),ie.target.position.copy(L),ie.intensity=se>0?.6+2.6*ce:0;for(const Pe of he){let Ke=0,tt=0;for(const Et of Pe.wins)Ke+=Et.area,tt+=Et.area*Math.max(0,Et.nx*je.x+Et.nz*je.z);Pe.light.intensity=se>0&&Pe.level===O.id?ce*(.2*Ke+.8*tt):0,Pe.light.color.set("#dfe9ff").lerp(new Qe("#ffe2b8"),Math.min(1,tt/Math.max(Ke,.01)))}ie.color.set("#ff9a52").lerp(new Qe("#fff3dc"),ce),J.intensity=.6*(1-ce),Qt.intensity=.42+.3*ce;for(const{beam:Pe,w:Ke,level:tt}of Le){const Et=Math.max(0,Ke.nx*je.x+Ke.nz*je.z)*Math.cos(q);Pe.intensity=se>0&&tt===O.id?ce*Ke.area*(2.2+9*Et):0,Pe.color.set("#dfeaff").lerp(new Qe("#ffd7a0"),Math.min(1,Et*1.5))}for(const Pe of A.values()){const Ke=Pe.house.glass;Ke&&(Ke.emissive.set("#3d5fae").lerp(new Qe("#e6f0ff"),ce),Ke.emissiveIntensity=.5+1.1*ce,Ke.opacity=.22+.25*ce)}Qt.color.set("#8ea6ff").lerp(new Qe("#bcd4ff"),ce),de.visible=se>0,de.position.copy(L).addScaledVector(je,M*1.15),de.material.color.set("#ffb36b").lerp(new Qe("#ffffff"),ce)}st(),I=st;let Ge=null,Re=null;function ot(){if(Re){for(const L of Re.passes)L.dispose?.();Re.dispose(),Ge?.dispose(),Re=null,Ge=null}}function ht(){Re||(Ge=new An(4,4,{type:Un,samples:4}),Re=new Cy(p,Ge),Re.addPass(new Ry(P,y)),Re.addPass(new Eo(new lt(4,4),.34,.5,1)),Re.addPass(new Ly),Re.setPixelRatio(p.getPixelRatio()),oe&&ue&&Re.setSize(oe,ue))}let ut=null;const ee=new lt;function Ve(){ut||(ut=new wM(p,{samples:m.glowSamples??0}),p.getDrawingBufferSize(ee),ut.setSize(ee.x,ee.y))}const pe={PointLight:3,SpotLight:2},Be=4,We=8,ge={PointLight:0,SpotLight:0},it=new Set(Le.map(L=>L.beam));let Je=null,kt=!1,Dt="";const Cn=L=>{for(let q=L.parent;q;q=q.parent)if(!q.visible)return!1;return!0};function Gn(){if(Je||(Je=[],P.traverse(L=>{(L.isPointLight||L.isSpotLight)&&Je.push(L)})),!m.lightBudget){if(kt){for(const L of Je)L.visible=it.has(L)?m.windowLight:!0;kt=!1}return}if(kt=!0,m.shadowMix===!1&&z){const L=!!m.sunShadows&&z.intensity>0;z.castShadow!==L&&(z.castShadow=L,p.shadowMap.needsUpdate=!0)}if(m.lampShadows){const L=[...fe.values()].filter(q=>q.cfg.level===O.id&&ct(q)).map(q=>q.cfg.id).join(",")+`|sun:${!!z?.castShadow}`;if(L!==Dt){Dt=L;const q=new Map(Y.map(ce=>[ce,ce.castShadow]));xt(!0);let se=!1;for(const[ce,ye]of q)ce.castShadow!==ye&&(ce.shadow.needsUpdate=!0,se=!0);se&&(p.shadowMap.needsUpdate=!0)}}for(const L of["PointLight","SpotLight"]){const q=[],se=[];for(const ye of Je)if(ye.type===L){if(it.has(ye)&&!m.windowLight){ye.visible=!1;continue}Cn(ye)&&(ye.intensity>0||ye.castShadow?q:se).push(ye)}q.length>ge[L]&&(ge[L]=Math.min(We,Math.max(pe[L],Math.ceil(q.length/Be)*Be))),ge[L]=Math.max(ge[L],pe[L]),q.sort((ye,je)=>je.castShadow-ye.castShadow||je.intensity-ye.intensity);let ce=ge[L];for(const ye of q)ye.visible=ce>0,ce--;for(const ye of se)ye.visible=ce>0,ce--}}let Jn=null,is=[];const ki={calls:0,tris:0},ci=p.getContext();let Hs=0,Bi=0,ss=null;function ni(){P.traverse(L=>{L.isLight&&L.shadow?.map&&(L.shadow.map.dispose(),L.shadow.map=null,L.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,E=3}function xs(L){if(L<Hs)return;Hs=L+2e3;const q=ci.getError();for(let se=0;se<8&&ci.getError()!==ci.NO_ERROR;se++);if(q!==ci.INVALID_OPERATION&&q!==ci.OUT_OF_MEMORY){Bi=0;return}Bi++,Bi===2?(console.warn(`[house3d] GL error ${q} on every frame: freeing and rebuilding the shadow maps`),m.glowLite&&Re&&ot(),ni()):Bi===4&&m.lampShadows&&(ss=`lamp shadows off for this session (GL error ${q})`,console.warn(`[house3d] ${ss}`),m.lampShadows=!1,Dt="",xt(),ni())}const os=L=>{const q=Jn?performance.now():0;Jn&&is.push(q),Jn&&p.info.reset(),rs(L),xs(performance.now()),Jn&&(Jn.push(performance.now()-q),ki.calls=p.info.render.calls,ki.tris=p.info.render.triangles)},rs=L=>{Gn();const q=ae.length>0&&p.shadowMap.needsUpdate;if(q)for(const se of ae)se.visible=!0;if(m.glow?m.glowLite?(Ve(),ut.render(P,y)):(ht(),Re.render(L)):p.render(P,y),q)for(const se of ae)se.visible=!1};let zi=0;const xe={az:W,el:V,dist:30,target:_.clone(),goal:{az:W,el:V,dist:30,target:_.clone()},zoom:1,focus:null,pan:new X,framed:_.clone()},tn={az:W,el:V,zoom:1,pan:new X},k=(L,q)=>q+((L-q)%360+540)%360-180;let oe=1,ue=1,Ne=0,Ie=0,De=0;const Me=new X,w=new X,H=new X,Q=new X;function K(L,q){const se=Fn(L),ce=Fn(q);Q.set(-Math.sin(se)*Math.cos(ce),-Math.sin(ce),-Math.cos(se)*Math.cos(ce)),w.set(Math.cos(se),0,-Math.sin(se)),H.crossVectors(w,Q)}function Z(L,q,se,ce){K(q,se);const ye=L.getCenter(new X),je=Math.max(.3,(ue-Ne-Ie)/ue),Pe=Math.tan(Fn(y.fov/2))*ce*je,Ke=Math.max(.4,(oe-De)/oe),tt=Math.tan(Fn(y.fov/2))*y.aspect*ce*Ke;let Et=0;for(let Wt=0;Wt<8;Wt++){Me.set(Wt&1?L.max.x:L.min.x,Wt&2?L.max.y:L.min.y,Wt&4?L.max.z:L.min.z).sub(ye);const Si=Me.dot(Q);Et=Math.max(Et,Math.abs(Me.dot(w))/tt-Si,Math.abs(Me.dot(H))/Pe-Si)}return{dist:Et,center:ye}}function ve(){const L=xe.focus;let q,se=.96;const ce=O.elevation,ye=O.wallHeight;if(L?.kind==="room"){const tt=e.rooms.find(Et=>Et.id===L.id);q=new xi(new X(tt.x,ce,tt.z),new X(tt.x+tt.w,ce+ye*.75,tt.z+tt.d)),se=.84}else if(L?.kind==="ac"){const tt=_t.get(L.id),Et=tt.group.getWorldPosition(new X),Wt=new X(0,0,1).applyQuaternion(tt.group.quaternion);q=new xi().setFromCenterAndSize(new X(Et.x+Wt.x*1.3,ce+1.25,Et.z+Wt.z*1.3),new X(3.6,2.6,3.6)),se=.92}else{const tt=O.bounds;q=new xi(new X(tt.minX,ce,tt.minZ),new X(tt.maxX,ce+ye*.8,tt.maxZ))}const{dist:je,center:Pe}=Z(q,xe.goal.az,xe.goal.el,se);xe.goal.dist=je*xe.zoom,xe.framed.copy(Pe);const Ke=O.bounds;xe.goal.target.copy(Pe).add(xe.pan),xe.goal.target.x=ha(xe.goal.target.x,Ke.minX-fa,Ke.maxX+fa),xe.goal.target.z=ha(xe.goal.target.z,Ke.minZ-fa,Ke.maxZ+fa),xe.pan.subVectors(xe.goal.target,Pe)}function we(L,q,se){const ce=Fn(xe.goal.az),ye=2*se*Math.tan(Fn(y.fov/2))/ue,je=-q*ye/Math.max(HM,Math.sin(Fn(xe.goal.el)));return{x:Math.cos(ce)*L*ye-Math.sin(ce)*je,z:-Math.sin(ce)*L*ye-Math.cos(ce)*je}}let Ee=!1;function Fe(){const L=Math.abs(k(xe.goal.az,W)-W)>1||Math.abs(xe.goal.el-V)>1||Math.abs(xe.zoom-1)>.01||xe.pan.lengthSq()>.01;L!==Ee&&(Ee=L,l(L))}function He(){xe.focus?.kind!=="ac"&&(tn.az=xe.goal.az,tn.el=xe.goal.el),xe.focus||(tn.zoom=xe.zoom,tn.pan.copy(xe.pan)),Fe()}function dt(L,q=!1){const se=yt||Zt||performance.now()<Nn,ce=q?1:1-Math.exp(-L*(se?28:5.5)),ye=xe.goal,je=Math.abs(ye.az-xe.az)+Math.abs(ye.el-xe.el)+Math.abs(ye.dist-xe.dist)*2+xe.target.distanceTo(ye.target)*4,Pe=ue/(2*Math.tan(Fn(y.fov)/2)),Ke=M*.5;zi=(Fn(Math.abs(ye.az-xe.az)+Math.abs(ye.el-xe.el))*ce*Ke/xe.dist+Math.abs(ye.dist-xe.dist)*ce/xe.dist*(Ke/xe.dist)+xe.target.distanceTo(ye.target)*ce/xe.dist)*Pe,xe.az+=(ye.az-xe.az)*ce,xe.el+=(ye.el-xe.el)*ce,xe.dist+=(ye.dist-xe.dist)*ce,xe.target.lerp(ye.target,ce),K(xe.az,xe.el),y.position.copy(xe.target).addScaledVector(Q,-xe.dist),y.up.set(0,1,0),y.lookAt(xe.target);const tt=Fn(xe.az);for(const{house:Et}of A.values())Et.view(Math.sin(tt),Math.cos(tt));return Vt(xe.az),je>.002}function Se(L){let q=!1;for(const{house:se}of A.values()){const ce=se.update(L);ce&&(q=!0),ce==="stopped"&&(N=!0)}return q}function ke(L={}){let q=0;for(const[se,ce]of fe)ce.apply(t.state.lights[se],{...L,delay:L.stagger?.25+q++*.06:0});for(const[se,ce]of _t)ce.apply(t.state.acs[se],L);Jt()}const mt=t.on(L=>{L.type!=="tick"&&(L.type==="light"?fe.get(L.id).apply(t.state.lights[L.id]):L.type==="ac"?_t.get(L.id).apply(t.state.acs[L.id]):ke(),Jt())}),At=new yg,qe=new lt;let $e=null,_e=null;function be(L,{zones:q=!1}={}){const se=n.getBoundingClientRect();qe.set((L.clientX-se.left)/se.width*2-1,-((L.clientY-se.top)/se.height)*2+1),At.setFromCamera(qe,y);const ce=At.intersectObjects(Pt,!1),ye=ce.find(je=>je.object.userData.kind!=="room");if(ye)return ye.object.userData;if(q){const je=[...U].filter(([Ke])=>Ke.startsWith(`${O.id}|`)).map(([,Ke])=>Ke);let Pe=null;for(const Ke of At.intersectObjects(je,!1)){const tt=Ke.object.userData;if(!tt.mask||!Ke.uv)continue;const Et=Math.min(tt.W-1,Math.floor(Ke.uv.x*tt.W)),Wt=Math.min(tt.H-1,Math.floor((1-Ke.uv.y)*tt.H));tt.mask[Et+Wt*tt.W]&&(!Pe||Ke.object.renderOrder>Pe.renderOrder)&&(Pe=Ke.object)}if(Pe)return{kind:"group",id:Pe.userData.id,x:L.clientX-se.left,y:L.clientY-se.top}}return ce.length?ce[0].object.userData:null}const nt=36;function et(L){const q=n.getBoundingClientRect(),se=L.clientX-q.left,ce=L.clientY-q.top;qe.set(se/q.width*2-1,-(ce/q.height)*2+1),At.setFromCamera(qe,y);const ye=new Map;for(const je of At.intersectObjects(Pt,!1)){const Pe=je.object.userData;Pe.kind!=="room"&&ye.set(`${Pe.kind}|${Pe.id}`,{kind:Pe.kind,id:Pe.id,d:0})}for(const je of[...fe.values(),..._t.values()]){if(!je.group.visible||(je.anchor(Me).project(y),Me.z>1))continue;const Pe=Math.hypot((Me.x*.5+.5)*oe-se,(-Me.y*.5+.5)*ue-ce),Ke=je.hit.userData,tt=`${Ke.kind}|${Ke.id}`;Pe<nt&&(!ye.has(tt)||ye.get(tt).d>Pe)&&ye.set(tt,{kind:Ke.kind,id:Ke.id,d:Pe})}return[...ye.values()].sort((je,Pe)=>je.d-Pe.d)}function Gt(L){return L?.kind==="light"?fe.get(L.id):L?.kind==="ac"?_t.get(L.id):null}function rn(L){const q=Gt(L);return q?(q.anchor(Me).project(y),{x:(Me.x*.5+.5)*oe,y:(-Me.y*.5+.5)*ue}):null}function St(L,q){for(const[se,ce]of U)se.endsWith(`|${L}`)&&(ce.userData.goal=q?1:ne)}function Ct(L){if($e?.kind===L?.kind&&$e?.id===L?.id)return;const se=Gt($e);se&&(se.hoverGoal=0),$e?.kind==="group"&&St($e.id,!1),$e=L&&L.kind!=="room"?L:null;const ce=Gt($e);ce&&(ce.hoverGoal=1),$e?.kind==="group"&&St($e.id,!0),n.style.cursor=$e?"pointer":_e?.moved?"grabbing":"grab",i($e?{...$e,...rn($e)}:null),Jt()}const rt=new Map;let yt=null,Zt=null,Rt=null,xn=0,Nn=0;const Vn=()=>{const[L,q=L]=rt.values();return[L,q]},as=()=>{const[L,q]=Vn();return Math.max(1,Math.hypot(L.x-q.x,L.y-q.y))},Lo=(L,q)=>{const se=n.getBoundingClientRect();return{x:L-se.left-oe/2+De/2,y:q-se.top-ue/2-(Ne-Ie)/2}},zt=()=>{const[L,q]=Vn();return Lo((L.x+q.x)/2,(L.y+q.y)/2)},an=L=>{const q=we(L.x,L.y,xe.goal.dist);return{x:xe.goal.target.x+q.x,z:xe.goal.target.z+q.z}};function Mi(L,q){const se=we(q.x,q.y,xe.goal.dist);xe.pan.set(L.x-se.x-xe.framed.x,0,L.z-se.z-xe.framed.z),ve(),He(),Jt()}function ys(L,q,se){xe.zoom=ha(L,BM,zM),ve(),Mi(q,se)}function Ms(){yt={fingers:Math.min(2,rt.size),spread:as(),zoom:xe.zoom,spot:an(zt())}}const Gs=()=>ys(yt.zoom*yt.spread/as(),yt.spot,zt());b("pointerdown",L=>{n.setPointerCapture(L.pointerId),rt.set(L.pointerId,{x:L.clientX,y:L.clientY});const q=L.pointerType==="mouse"&&(L.button===1||L.button===2||L.shiftKey);if(rt.size===2||q){Ms(),_e=null,Ct(null),q&&(n.style.cursor="grabbing");return}if(rt.size>2)return;_e={x:L.clientX,y:L.clientY,az:xe.goal.az,el:xe.goal.el,moved:!1};const se=o?be(L,{zones:!0}):null,ce=r?et(L):[];if(se&&se.kind!=="room"||ce.length>1){const ye=_e,je={x:L.clientX,y:L.clientY};ye.hold=setTimeout(()=>{_e!==ye||ye.moved||(ye.held=!0,ce.length>1?r(ce,je,"hold"):(Gt(se)?.bump?.(),o(se)),Jt())},450)}}),b("pointermove",L=>{if(rt.has(L.pointerId)&&rt.set(L.pointerId,{x:L.clientX,y:L.clientY}),yt){rt.size>=yt.fingers&&Gs();return}if(_e){const q=L.clientX-_e.x,se=L.clientY-_e.y;!_e.moved&&Math.hypot(q,se)>5&&(_e.moved=!0,clearTimeout(_e.hold),Ct(null),n.style.cursor="grabbing"),_e.moved&&(xe.goal.az=_e.az-q*.35,xe.goal.el=ha(_e.el+se*.3,FM,kM),ve(),He(),Jt());return}Ct(be(L,{zones:!0}))}),b("pointerup",L=>{if(rt.delete(L.pointerId),yt){rt.size?rt.size>=2&&Ms():(yt=null,n.style.cursor="grab");return}if(!_e)return;const q=_e.moved||_e.held;if(clearTimeout(_e.hold),_e=null,n.style.cursor="grab",q)return;if(r){const ce=et(L);if(ce.length>1){r(ce,{x:L.clientX,y:L.clientY},"tap"),Jt();return}}const se=be(L);if(!se){s(null);return}se.kind==="light"&&fe.get(se.id).bump(),s(se),Jt()}),b("pointercancel",L=>{rt.delete(L.pointerId),rt.size?yt&&rt.size>=2&&Ms():(yt=null,n.style.cursor="grab"),_e&&clearTimeout(_e.hold),_e=null}),b("contextmenu",L=>L.preventDefault()),b("pointerleave",()=>{_e||Ct(null)}),b("wheel",L=>{L.preventDefault();const q=L.ctrlKey||L.metaKey,se=L.deltaMode===1||L.deltaX===0&&L.wheelDeltaY!==0&&L.wheelDeltaY%120===0;L.timeStamp-xn>160&&(Rt=se?"zoom":"pan"),xn=L.timeStamp,Nn=performance.now()+200;const ce=L.deltaMode===1?16:1;if(q||Rt==="zoom"){const je=Lo(L.clientX,L.clientY);ys(xe.zoom*Math.exp(L.deltaY*ce*(q?.0075:.0015)),an(je),je);return}const ye=we(L.deltaX*ce,L.deltaY*ce,xe.goal.dist);xe.pan.x+=ye.x,xe.pan.z+=ye.z,ve(),He(),Jt()},{passive:!1}),b("gesturestart",L=>{if(rt.size)return;L.preventDefault();const q=Lo(L.clientX,L.clientY);Zt={zoom:xe.zoom,spot:an(q),m:q}}),b("gesturechange",L=>{Zt&&(L.preventDefault(),ys(Zt.zoom/L.scale,Zt.spot,Zt.m))}),b("gestureend",()=>{Zt=null}),n.style.cursor="grab";let ui=0,nl=0,Vs=0,Do=!1,od=W;function Jt(L=2){Vs=Math.max(Vs,L),Do&&!ui&&(nl=performance.now(),Sr=0,ui=requestAnimationFrame(sl))}let Mr=0,Sr=0;function Gp(L){if(!(m.maxFps>0))return!1;const q=1e3/m.maxFps;return Mr+=Sr?L-Sr:q,Sr=L,Mr<q-1.5?!0:(Mr=Math.min(Mr-q,q),!1)}const il=.08,Vp=.5,Io=()=>Math.min(window.devicePixelRatio||1,m.pixelRatio),rd=()=>m.motionPixelRatio>0?Math.min(Io(),m.motionPixelRatio):Io();let br=il,Ws=0;function ad(L,q=!1,se=!1){return!q&&L===Ws?!1:(Ws=L,p.setPixelRatio(L),p.setSize(oe,ue,!1),Re?.setPixelRatio(L),Re?.setSize(oe,ue),ut&&(p.getDrawingBufferSize(ee),ut.setSize(ee.x,ee.y,se)),!0)}function sl(L){if(ui=0,Gp(L)){Do&&(ui=requestAnimationFrame(sl));return}const q=Math.min(.05,(L-nl)/1e3);nl=L;let se=dt(q);br=se&&zi>=Vp||_e?0:br+q;const ce=te.some(Pe=>Pe.movie.playing),ye=br<il||ce?rd():Io(),je=ye>Ws&&Ws>0&&m.sharpFade>0&&!!ut&&m.glow&&m.glowLite;ad(ye,!1,je)&&(se=!0,je&&ut.startFade(m.sharpFade)),ut?.fading&&(se=!0),se=Se(q)||se;for(const Pe of fe.values())se=Pe.update(q)||se;for(const Pe of _t.values())se=Pe.update(q)||se;se=Ce.update(q)||se;for(const Pe of U.values()){const Ke=Pe.material.opacity,tt=Pe.userData.goal;Math.abs(Ke-tt)>.005?(Pe.material.opacity=Ke+(tt-Ke)*(1-Math.exp(-q*8)),se=!0):Ke!==tt&&(Pe.material.opacity=tt,se=!0)}if(E>0||!se&&(N||Math.abs(xe.az-od)>1)){if(E>0||N)for(const Pe of Ye)Pe.needsUpdate=!0;p.shadowMap.needsUpdate=!0,E=Math.max(0,E-1),N=!1,od=xe.az,se=!0}(se||Vs>0)&&(os(q),Wp(L),Vs=Math.max(0,Vs-1),$e&&se&&i({...$e,...rn($e)})),Do&&(se||Vs>0||Ws!==Io()&&!te.some(Pe=>Pe.movie.playing))&&(ui=requestAnimationFrame(sl))}let ld=0,cd=!u;const ol=[];function Wp(L){if(cd)return;const q=L-ld;if(ld=L,q>0&&q<1e3&&ol.push(q),ol.length<60)return;cd=!0;const se=[...ol].sort((ce,ye)=>ce-ye)[30];se>50&&u(Math.round(1e3/se))}function wr(){const L=n.getBoundingClientRect();!L.width||!L.height||(oe=L.width,ue=L.height,ad(br<il?rd():Io(),!0),y.aspect=oe/ue,y.setViewOffset(oe,ue,De/2,-(Ne-Ie)/2,oe,ue),y.updateProjectionMatrix(),ve(),Jt(3))}const Er={lights:fe,acs:_t,zoneMeshes:U,setInsets(L,q,se=0){Ne=L,Ie=q,De=se,wr()},resize:wr,get level(){return O.id},setLevel(L){const q=F.get(L);!q||q===O||(O=q,un(),xe.focus&&dd(xe.focus)!==O.id&&(xe.focus=null),Vt(xe.az),ve(),He(),Jt(4),a(O.id))},focus(L){const q=L&&dd(L);q&&q!==O.id&&Er.setLevel(q),xe.focus=L,xe.zoom=L?1:tn.zoom,L?xe.pan.set(0,0,0):xe.pan.copy(tn.pan),xe.goal.az=k(L?.kind==="ac"?ud(_t.get(L.id).cfg):tn.az,xe.goal.az),xe.goal.el=L?.kind==="ac"?30:tn.el,ve(),Fe(),Jt()},setTimers(L){let q=!1;for(const[se,ce]of fe)q=ce.setTimer(L.get(se)||null)||q;q&&Jt(2)},setPresence(L,q){Ce.set(L,q),fe.get(L)?.apply({on:!!(q?.present||q?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),Jt(3)},setGraphics(L){const q=m.batch;if(Object.assign(m,L),("pixelRatio"in L||"motionPixelRatio"in L)&&wr(),("glow"in L||"glowLite"in L)&&m.glow&&(m.glowLite?Ve():ht()),"glowSamples"in L&&ut&&(ut.dispose(),ut=null),m.glowLite&&Re&&ot(),"shadowMix"in L&&m.shadowMix!==!1&&(ie.castShadow=m.sunShadows),"lampShadows"in L||"lampShadowCap"in L||"lightBudget"in L||"shadowMix"in L){Dt="",xt();for(const se of Ye)se.needsUpdate=!0}if("sunShadows"in L&&(ie.castShadow=m.sunShadows),"sunDetail"in L&&(ie.shadow.mapSize.setScalar(m.sunDetail),ie.shadow.map?.dispose(),ie.shadow.map=null),"windowLight"in L)for(const{beam:se}of Le)se.visible=m.windowLight;return E=3,p.shadowMap.needsUpdate=!0,Jt(4),"antialias"in L&&L.antialias!==p.getContextAttributes()?.antialias||"batch"in L&&!!L.batch!=!!q||"fastShaders"in L&&!!L.fastShaders!==x.oneTapLampShadows||"lightCull"in L&&!!L.lightCull!==x.lightCull},get graphics(){return{...m,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(oe),Math.round(ue)],fault:ss}},measure(L=3){return new Promise(q=>{const se=xe.goal.az;let ce=0;const ye=performance.now(),je=Pe=>{ce++,xe.goal.az=se+(Pe-ye)/1e3*40,ve(),Jt(2),Pe-ye<L*1e3?requestAnimationFrame(je):(xe.goal.az=se,ve(),Jt(3),q(Math.round(ce/(Pe-ye)*1e4)/10))};requestAnimationFrame(je)})},bench(L=4){return new Promise(q=>{const se=xe.goal.az;Jn=[],is=[],p.info.autoReset=!1;const ce=performance.now(),ye=(Pe,Ke)=>{const tt=[...Pe].sort((Et,Wt)=>Et-Wt);return tt.length?Math.round(tt[Math.min(tt.length-1,Math.floor(tt.length*Ke))]*10)/10:null},je=Pe=>{if(xe.goal.az=se+(Pe-ce)/1e3*40,ve(),Jt(2),Pe-ce<L*1e3){requestAnimationFrame(je);return}const Ke=Jn,tt=is,Et=tt.slice(1).map((Wt,Si)=>Wt-tt[Si]);Jn=null,p.info.autoReset=!0,xe.goal.az=se,ve(),Jt(3),q({fps:Math.round(tt.length/((Pe-ce)/1e3)*10)/10,frameMed:ye(Et,.5),frameP90:ye(Et,.9),frameP99:ye(Et,.99),maxFps:m.maxFps||0,cpuMed:ye(Ke,.5),cpuP90:ye(Ke,.9),calls:ki.calls,tris:ki.tris,programs:p.info.programs?.length,lights:Je?.filter(Wt=>Wt.visible&&Cn(Wt)).length??null,fastShaders:{...uu},renderPixelRatio:Ws,graphics:Er.graphics})};requestAnimationFrame(je)})},setSun(L){Ue=L&&Number.isFinite(L.azimuth)&&Number.isFinite(L.elevation)?L:null,st(),E=2,Jt(3)},setGroups(L){for(const q of U.values())q.parent?.remove(q),q.material.map?.dispose(),q.material.dispose(),q.geometry.dispose();U.clear();for(const q of e.levels){const{group:se,meshes:ce}=pM(e,L,q);A.get(q.id).group.add(se);for(const[ye,je]of ce)je.userData.goal=ne,je.material.opacity=ne,U.set(`${q.id}|${ye}`,je)}Jt(3)},showGroup(L,q){for(const[se,ce]of U)se.endsWith(`|${L}`)&&(ce.userData.goal=q?1:ne);Jt()},highlight(L,q){const se=fe.get(L);return se?(se.cfg.level!==O.id&&Er.setLevel(se.cfg.level),se.highlight(q),Jt(),!0):!1},resetView(){tn.az=W,tn.el=V,tn.zoom=1,tn.pan.set(0,0,0),xe.zoom=1,xe.pan.set(0,0,0),xe.goal.az=k(xe.focus?.kind==="ac"?ud(_t.get(xe.focus.id).cfg):W,xe.goal.az),xe.goal.el=xe.focus?.kind==="ac"?30:V,ve(),Fe(),Jt()},intro(){ke({instant:!0});for(const L of fe.values())L.level=0,L.write();for(const L of _t.values())L.power=0;ke({stagger:!0}),ve(),xe.az=xe.goal.az-16,xe.el=xe.goal.el+9,xe.dist=xe.goal.dist*1.28,xe.target.copy(xe.goal.target),Jt(4)},setRunning(L){Do=L,L?Jt(4):ui&&(cancelAnimationFrame(ui),ui=0)},renderer:p,dispose({keepRenderer:L=!1}={}){mt(),g.abort(),Do=!1,ui&&cancelAnimationFrame(ui),ui=0,ot(),Ge?.dispose(),ut?.dispose();for(const ce of D)ce.dispose();if(!L){p.dispose(),p.forceContextLoss();return}const q=new Set,se=ce=>{ce&&!q.has(ce)&&(q.add(ce),ce.dispose())};P.traverse(ce=>{se(ce.geometry);for(const ye of[].concat(ce.material||[]))if(!Dy(ye)){for(const je of Object.values(ye))je?.isTexture&&!je.userData.shared&&se(je);se(ye)}ce.isLight&&ce.shadow?.map&&ce.shadow.dispose()}),P.environment?.isTexture&&se(P.environment),P.background?.isTexture&&se(P.background)},settle(L=6){for(let q=0;q<L;q+=.05){dt(.05),Se(.05);for(const se of fe.values())se.update(.05);for(const se of _t.values())se.update(.05)}for(const q of Ye)q.needsUpdate=!0;p.shadowMap.needsUpdate=!0,os(0)}},ud=L=>W+(GM[L.wall]??0);function dd(L){return L.kind==="room"?e.rooms.find(q=>q.id===L.id)?.level:(L.kind==="ac"?_t:fe).get(L.id)?.cfg.level}return ke({instant:!0}),wr(),dt(0,!0),Er}const GM={north:-14,west:14,south:0,east:0};function v(n,e,...t){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),e&&(e instanceof Node||typeof e!="object"||Array.isArray(e))&&(t.unshift(e),e=null);for(const[r,a]of Object.entries(e||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,u]of Object.entries(a))o.style.setProperty(l,u);else o.setAttribute(r,a===!0?"":a);for(const r of t.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const zn=(n,e,t)=>Math.min(t,Math.max(e,n));function jo({min:n,max:e,step:t=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=t}){const u=v("div.slider-fill"),c=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},u,c),d=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const m=b=>{f=b,x(),a(f)},x=()=>{d.style.setProperty("--p",String(zn((f-n)/(e-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=b=>{const P=h.getBoundingClientRect(),y=P.height,C=zn((b.clientX-P.left-y/2)/(P.width-y),0,1),R=n+C*(e-n);return zn(Math.round(R/t)*t,n,e)};h.addEventListener("pointerdown",b=>{h.setPointerCapture(b.pointerId),d.classList.add("dragging");const P=p(b);P!==f&&m(P)}),h.addEventListener("pointermove",b=>{if(!d.classList.contains("dragging"))return;const P=p(b);P!==f&&m(P)});const g=()=>d.classList.remove("dragging");return h.addEventListener("pointerup",g),h.addEventListener("pointercancel",g),x(),{el:d,set(b){b!==f&&!d.classList.contains("dragging")&&(f=b,x())}}}function VM(n,e,t,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(e.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of t){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=e.getBoundingClientRect(),h=s.offsetWidth,d=s.offsetHeight,f=c.top-u.top<d+16,m=zn(c.right-u.left-h,10,u.width-h-10);s.style.left=`${m}px`,s.style.top=f?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const x=zn((c.left+c.width/2-u.left-m)/h*100,10,90);return s.style.setProperty("--origin",`${x}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function WM(n){const e=parseInt(String(n).replace("#",""),16);if(Number.isNaN(e))return null;const t=(e>>16&255)/255,i=(e>>8&255)/255,s=(e&255)/255,o=Math.max(t,i,s),r=o-Math.min(t,i,s);let a=0;return r>0&&(o===t?a=(i-s)/r%6:o===i?a=(s-t)/r+2:a=(t-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function jl(n,e,t=1){const i=s=>{const o=(s+n/60)%6;return Math.round((t-t*e*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Ql=.12;function $M({value:n,onInput:e}){const t=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},t);let s=!1;const o=(u,c,h)=>{i.classList.remove("empty"),t.style.left=`${u*100}%`,t.style.top=`${c*100}%`,t.style.background=h},r=u=>{const c=u&&WM(u);if(!c){i.classList.add("empty");return}o(c.h/360,zn((1-c.s)/(1-Ql),0,1),jl(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),h=zn((u.clientX-c.left)/c.width,0,1),d=zn((u.clientY-c.top)/c.height,0,1),f=jl(Math.min(359.9,h*360),1-d*(1-Ql),1);o(h,d,f),e(f)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const h=zn((parseFloat(t.style.left)||0)/100+c[0],0,1),d=zn((parseFloat(t.style.top)||0)/100+c[1],0,1),f=jl(Math.min(359.9,h*360),1-d*(1-Ql),1);o(h,d,f),e(f)}),r(n),{el:i,set(u){s||r(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ap=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t?.length&&t.forEach(s=>{const o=Ap(s);i.appendChild(o)}),i},qM=(n,e={})=>{const i={...XM,...e};return Ap(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ec=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tc=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZS=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qh=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ef=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tf=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nf=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e2=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const of=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t2=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n2=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i2=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s2=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],rf={wxCloud:ES,wxCloudSun:wS,wxCloudMoon:MS,wxRain:SS,wxDrizzle:vS,wxStorm:yS,wxSnow:bS,wxFog:_S,wxHail:xS,wxArrow:ub,wxGauge:BS,wxWind:$b,pin:sb,power:_b,sun:sf,sofa:Ib,film:IS,moon:cb,door:RS,ceiling:$S,pendant:ZS,spots:jh,floor:qS,table:XS,strip:nf,chandelier:zS,sconce:KS,track:Nb,linear:Qh,cove:fb,mirror:xb,garden:NS,downlight:mS,pictureLight:kS,stepLight:FS,uplight:Hb,lantern:YS,cluster:ZM,ring:Xb,flood:sf,utensils:Jb,pencil:mb,wand:e2,car:rS,evCharger:DS,curtain:hb,shutter:iS,cool:Db,heat:US,dry:LS,fan:tc,auto:Mb,wind:t2,leaf:QS,down:lS,back:cS,plus:vb,minus:Qh,thermo:Vb,sliders:Pb,check:aS,home:GS,settings:Tb,ac:KM,folder:OS,plug:ef,dim:zb,bright:Bb,tv:Yb,bed:tS,palette:db,sparkles:nf,close:n2,shield:Ab,link:eb,copy:AS,chat:ab,book:sS,terminal:Gb,rotate:Sb,globe:HS,laptop:JS,clock:gS,box:ec,download:PS,undo:Kb,activity:YM,key:WS,external:QM,camera:oS,stop:kb,homeassistant:VS,phone:Lb,radar:tf,ok:pS,alert:fS,next:uS,unlink:Zb,spinner:nb,bridge:wb,bulb:jh,list:tb,trash:qb,fit:Eb,redo:yb,map:ob,opening:CS,furniture:jM,layers:jS,stairs:hS,rotateCw:bb,zoomIn:i2,zoomOut:s2,split:Fb,duplicate:TS,window:JM,room:Ob,switch:Wb,outlet:ef,ceilingFan:tc,speaker:Ub,soundbar:eS,appliance:ec,washer:of,dryer:of,fridge:ec,maximize:rb,minimize:lb,lock:ib,presence:tf,bike:nS,floorFan:tc,volume:jb,muted:Qb,play:gb,pause:pb,skipBack:Cb,skipFwd:Rb,up:dS};function Te(n,e=18,t=1.8){const i=qM(rf[n]||rf.sparkles);return i.setAttribute("width",e),i.setAttribute("height",e),i.setAttribute("stroke-width",t),i.classList.add("icon"),i}const pu="house3d:kiosk",mu="house3d-kiosk",o2=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,r2=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function Cp(){try{const e=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=e?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:e,root:i}}catch{return{}}}function af(n,e){if(!n||n.getElementById(mu))return!!n;const t=document.createElement("style");return t.id=mu,t.textContent=e,n.appendChild(t),!0}function lf(n){n?.getElementById(mu)?.remove()}const id=()=>{try{return localStorage.getItem(pu)==="1"}catch{return!1}};function Rp(){const{main:n,root:e}=Cp(),t=af(n,o2),i=af(e,r2);return t&&i}function Pp(){const{main:n,root:e}=Cp();lf(n),lf(e)}function a2(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function l2(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function c2(){const n=!id();try{n?localStorage.setItem(pu,"1"):localStorage.removeItem(pu)}catch{}return n?(a2(),{on:n,ok:Rp()}):(Pp(),l2(),{on:n,ok:!0})}function u2(){if(id()){let n=0;const e=setInterval(()=>{(Rp()||++n>20)&&clearInterval(e)},250)}window.addEventListener("pagehide",Pp)}const on=(n,...e)=>n.replaceChildren(...e.flat(1/0).filter(t=>t!=null&&t!==!1)),nc="house3d_auto_",d2=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],ic=n=>String(Math.abs(n)).padStart(2,"0"),gr=n=>JSON.parse(JSON.stringify(n??null)),Yt=n=>n==null?[]:Array.isArray(n)?n:[n],Yi=n=>String(n||"").replace(/_/g," ").replace(/^./,e=>e.toUpperCase());let _i=null,pa=null;function gu(){return _i?Promise.resolve(_i):pa||(pa=(async()=>{const n=qt(),e=x=>new Promise(p=>{let g=!1;n.connection.subscribeMessage(b=>{g||(g=!0,p(b))},{type:x}).then(b=>setTimeout(()=>b(),1e3)).catch(()=>p({})),setTimeout(()=>{g||(g=!0,p({}))},5e3)}),t=async x=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:x}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([e("trigger_platforms/subscribe"),e("condition_platforms/subscribe"),t("triggers"),t("conditions"),t("services"),t("title")]),u=x=>l[`component.${x}.title`]||Yi(x),c={...o,...r,...a},h=(x,p,g)=>{const[b,P]=p.split(".");return c[`component.${b}.${x}.${P}.${g}`]},d=Object.entries(i).map(([x,p])=>({key:x,kind:"smart",group:u(x.split(".")[0]),name:h("triggers",x,"name")||Yi(x.split(".")[1]),desc:h("triggers",x,"description")||"",def:p,field:g=>h("triggers",x,`fields.${g}.name`)||Yi(g)})),f=Object.entries(s).map(([x,p])=>({key:x,kind:"smart",group:u(x.split(".")[0]),name:h("conditions",x,"name")||Yi(x.split(".")[1]),desc:h("conditions",x,"description")||"",def:p,field:g=>h("conditions",x,`fields.${g}.name`)||Yi(g)})),m=[];for(const[x,p]of Object.entries(n.services))for(const[g,b]of Object.entries(p)){const P=`${x}.${g}`;m.push({key:P,kind:"service",group:u(x),name:h("services",P,"name")||b.name||Yi(g),desc:h("services",P,"description")||b.description||"",def:b,field:y=>h("services",P,`fields.${y}.name`)||b.fields?.[y]?.name||Yi(y)})}return _i={triggers:d,conditions:f,actions:m,domainName:u},_i})(),pa)}function sd(){const n=qt(),e=t=>{const i=n.entities?.[t],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(t=>({id:t.entity_id,domain:t.entity_id.split(".")[0],name:t.attributes.friendly_name||t.entity_id,area:e(t.entity_id),dc:t.attributes.device_class||"",unit:t.attributes.unit_of_measurement||""})).sort((t,i)=>(t.area+t.name).localeCompare(i.area+i.name))}const za=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function Lp(n){const e=Yt(n).filter(Boolean);return e.length?t=>e.some(i=>(!i.domain||Yt(i.domain).includes(t.domain))&&(!i.device_class||Yt(i.device_class).includes(t.dc))):()=>!0}function xr(n,e,{multi:t=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=sd().filter(i);let r=t?Yt(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),u=v("div.au-chips"),c=()=>{on(u,...(t?r:r?[r]:[]).map(d=>v("span.au-chip",za(o.find(f=>f.id===d))||d,v("button",{"aria-label":"Remove",onclick:()=>{r=t?r.filter(f=>f!==d):null,c(),e(r)}},"×")))),a.hidden=!t&&!!r},h=()=>{const d=a.value.trim().toLowerCase(),f=(d?o.filter(m=>`${m.area} ${m.name} ${m.id}`.toLowerCase().includes(d)):o).slice(0,d?10:6);on(l,...f.map(m=>v("button.au-opt",{onmousedown:x=>x.preventDefault(),onclick:()=>{r=t?[...new Set([...r,m.id])]:m.id,a.value="",on(l),c(),e(r)}},v("b",m.name),v("small",m.area||m.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>on(l),150)),c(),v("div.au-picker",u,a,l)}const In=(n,e,t)=>{const i=v("div.disp-seg"),s=()=>on(i,...n.map(([o,r])=>v(`button.pill${e()===o?".on":""}`,{onclick:()=>{t(o),s()}},r)));return s(),i},es=(n,e,{min:t,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:t,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>e(a.target.value===""?void 0:Number(a.target.value))}),Ps=(n,e,t="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:t,oninput:s=>e(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:t,oninput:s=>e(s.target.value)});function Ha(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const e=String(n).trim().startsWith("-"),[t,i,s]=String(n).replace("-","").split(":").map(Number);return(e?-1:1)*((t||0)*3600+(i||0)*60+(s||0))}const h2=n=>`${n<0?"-":""}${ic(Math.floor(Math.abs(n)/3600))}:${ic(Math.floor(Math.abs(n)%3600/60))}:${ic(Math.abs(n)%60)}`;function sr(n,e,{signed:t=!1}={}){const i=Ha(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>e(h2((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",t?In([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,es(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),es(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),es(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function vr(n,e,t=3){const i=v("textarea.rt-input.au-text.au-json",{rows:t,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){e(void 0),i.classList.remove("bad");return}try{e(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function Ga(n,e,t){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",es(e(),t,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return In([[!0,"Yes"],[!1,"No"]],()=>!!e(),t);case"text":case"state":case"theme":case"conversation_agent":return Ps(e(),t,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(e()||"").slice(0,8),oninput:r=>t(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:e()||"",oninput:r=>t(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(e()||"").replace(" ","T").slice(0,16),oninput:r=>t(`${r.target.value.replace("T"," ")}:00`)});case"duration":return sr(e(),t,{signed:o.mode==="offset"});case"select":{const r=Yt(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,Yi(a)]);if(o.multiple){const a=()=>Yt(e()),l=v("div.disp-seg"),u=()=>on(l,...r.map(([c,h])=>v(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const d=a();t(d.includes(c)?d.filter(f=>f!==c):[...d,c]),u()}},h)));return u(),l}return r.length<=8?In(r,e,t):v("select.rt-input",{onchange:a=>t(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:e()===a},l)))}case"automation_behavior":return o.mode==="condition"?In([["any","Any one of them"],["all","All of them"]],()=>e()||"any",t):In([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>e()||"each",t);case"entity":return xr(e(),t,{multi:!!o.multiple,filter:Lp(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Yt(e()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const u=l.target.value;t([1,3,5].map(c=>parseInt(u.slice(c,c+2),16)))}})}case"color_temp":return v("div.au-line",es(e(),t,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Yt(o.unit_of_measurement),a=e()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return e()||t(a),v("div.au-line",In([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,t({...a})}),es(a.value?.number,l=>{a.value={...a.value,number:l},t({...a})},{width:90}),r.length>1?In(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},t({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return vr(e(),t)}}function f2(n,e,t){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",t(r),a.required?null:v("small"," optional")),Ga(a.selector,()=>e[r],l=>{l===void 0||l===""?delete e[r]:e[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,u]of Object.entries(a.fields))s.push([l,u]);continue}a.required||e[r]!==void 0?(e[r]===void 0&&a.default!==void 0&&(e[r]=gr(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>e[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},Te("sliders",13),`More options (${s.length})`);for(const[l,u]of s)r.append(o(l,u));i.append(a,r)}return i}const Dp=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],Ip=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],Up=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],p2={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function m2(n,e){const t=n==="trigger"?_i.triggers:n==="condition"?_i.conditions:_i.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?Dp:n==="condition"?Ip:Up).map(p=>({...p,group:i,kind:"classic"})),...t],r=p2[n].map(p=>o.find(g=>g.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,g)=>p===i?-1:g===i?1:p.localeCompare(g));let l=null;const u=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=v("div.au-groups"),h=v("div.au-cat");let d=null;const f=p=>{d.remove(),e(p)},m=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),x=()=>{const p=u.value.trim().toLowerCase();on(c,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,x()}},"Popular"),a.map(b=>v(`button.pill${l===b?".on":""}`,{onclick:()=>{l=b,u.value="",x()}},b)));const g=p?o.filter(b=>`${b.name} ${b.desc} ${b.group} ${b.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(b=>b.group===l):r;on(h,g.length?g.map(m):v("div.au-note","Nothing found"))};u.addEventListener("input",x),d=v("div.au-overlay",{onclick:p=>{p.target===d&&d.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>d.remove()},Te("close",15))),u,c,h)),x(),document.body.append(d),u.focus()}function g2(n,e){if(e.kind==="classic")return e.make();const t={};for(const[s,o]of Object.entries(e.def.fields||{}))o.required&&o.default!==void 0&&(t[s]=gr(o.default));if(n==="action"){const s={action:e.key};return e.def.target&&(s.target={entity_id:[]}),Object.keys(t).length&&(s.data=t),s}const i={[n]:e.key};return e.def.target&&(i.target={entity_id:[]}),i.options=t,i}function v2(n,e){if(n==="action"){const o=e.action||e.service;if(o){const l=_i.actions.find(u=>u.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in e)||(e.condition?"condition":"");return{title:Up.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const t=e[n]||e.platform,i=(n==="trigger"?_i.triggers:_i.conditions).find(o=>o.key===t);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&t==="state"&&Yt(e.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?Dp:Ip).find(o=>o.key===t)?.name||Yi(t),sub:"Classic",classic:t}}const ma=new WeakSet,_2=n=>{const e=Yt(n.target?.entity_id??n.entity_id);if(!e.length)return"";const t=qt()?.states||{},i=s=>t[s]?.attributes?.friendly_name||s;return e.length===1?i(e[0]):`${i(e[0])} +${e.length-1}`};function mi(n,e){const t=v("div.au-steps"),i=(o,r)=>{const a=v2(n,o),l=o.enabled===!1,u=ma.has(o),c=_2(o),h=()=>{u?ma.delete(o):ma.add(o),s()};return v(`div.au-step${l?".off":""}${u?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:u?"Open":"Fold",onclick:h},Te(u?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{e.splice(r-1,0,e.splice(r,1)[0]),s()}},Te("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},Te(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{e.splice(r+1,0,gr(o)),s()}},Te("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{e.splice(r,1),s(),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},Te("close",13)))),u?null:Np(n,o,a))};function s(){on(t,e.map(i),v("button.pill.au-add",{onclick:async()=>{await gu(),m2(n,o=>{e.forEach(a=>ma.add(a));const r=g2(n,o);e.push(r),s(),requestAnimationFrame(()=>t.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},Te("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),t}function x2(n,e){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),xr(Yt(n.target.entity_id),t=>{n.target.entity_id=t},{multi:!0,filter:Lp(e?.entity),placeholder:"Add devices… (search by room or name)"}))}const Va=(n,e)=>{if(e){for(const t of Object.keys(n))delete n[t];Object.assign(n,e)}};function Np(n,e,t){if(t.it){const i=n==="action"?e.data||={}:e.options||={};return v("div.au-fields",t.it.def.target?x2(e,t.it.def.target):null,f2(t.it.def.fields,i,t.it.field))}if(n==="trigger")switch(t.classic){case"time":return v("div.au-field",v("label","At"),Ga({time:{}},()=>e.at,i=>{e.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),In([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>e.hours==="/1"?"hour":e.minutes,i=>{i==="hour"?(e.hours="/1",e.minutes=0):(delete e.hours,e.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),xr(Yt(e.entity_id),i=>{e.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),Ps(e.from,i=>{i?e.from=i:delete e.from},"any"),v("span","To"),Ps(e.to,i=>{i?e.to=i:delete e.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),sr(e.for,i=>{Ha(i)?e.for=i:delete e.for})));case"numeric_state":return Op(e);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),Ps(Yt(e.command).join(`
`),i=>{e.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return In([["start","Starts"],["shutdown","Shuts down"]],()=>e.event,i=>{e.event=i});case"template":return v("div.au-field",v("label","Template"),Ps(e.value_template,i=>{e.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return vr(e,i=>Va(e,i),4)}if(n==="condition"||t.block==="condition")return y2(e);switch(t.block){case"delay":return v("div.au-field",v("label","Wait for"),sr(e.delay,i=>{e.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),mi("trigger",e.wait_for_trigger=Yt(e.wait_for_trigger)),v("div.au-field",v("label","Give up after"),sr(e.timeout,i=>{Ha(i)?e.timeout=i:delete e.timeout})),v("div.au-field",v("label","If it gives up"),In([[!0,"Carry on"],[!1,"Stop"]],()=>e.continue_on_timeout!==!1,i=>{e.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),mi("condition",e.if=Yt(e.if)),v("div.au-sub","Then"),mi("action",e.then=Yt(e.then)),v("div.au-sub","Else (optional)"),mi("action",e.else=Yt(e.else)));case"repeat":{const i=e.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>on(o,s()==="count"?v("div.au-line",v("span","Times"),es(i.count,a=>{i.count=a||1},{min:1,width:70})):mi("condition",i[s()]=Yt(i[s()])));return r(),v("div.au-fields",In([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),mi("action",i.sequence=Yt(i.sequence)))}case"parallel":return mi("action",e.parallel=Yt(e.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),Ps(e.stop,i=>{e.stop=i}));default:return vr(e,i=>Va(e,i),4)}}function Op(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),xr(Yt(n.entity_id),e=>{n.entity_id=e},{multi:!0,filter:e=>["sensor","number","input_number","climate"].includes(e.domain)})),v("div.au-line",v("span","Above"),es(n.above,e=>{e===void 0?delete n.above:n.above=e}),v("span","Below"),es(n.below,e=>{e===void 0?delete n.below:n.below=e})))}function y2(n){const e=n.condition;if(e==="state"&&Yt(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(e==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),xr(Yt(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),In([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),sr(n.for,i=>{Ha(i)?n.for=i:delete n.for})));if(e==="numeric_state")return Op(n);if(e==="time"){const i=()=>Yt(n.weekday),s=v("div.disp-seg"),o=()=>on(s,...d2.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(u=>u!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),Ga({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),Ga({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(e==="and"||e==="or"||e==="not")return mi("condition",n.conditions=Yt(n.conditions));if(e==="template")return v("div.au-field",v("label","Template"),Ps(n.value_template,i=>{n.value_template=i},"",!0));if(e==="sun")return v("div.au-line",v("span","After"),In([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),In([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const t=_i.conditions.find(i=>i.key===e);return t?Np("condition",n,{it:t}):vr(n,i=>Va(n,i),4)}function M2(){const n=sd(),e=n.filter(l=>l.domain==="light"),t=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(qt()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=e.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=t&&(e.find(l=>l.area&&l.area===t.area)||e[0]);return[e[0]&&{title:`Tell me when ${za(e[0])} turns on`,cfg:{alias:`${e[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[e[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${za(e[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${t.area||t.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[t.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},e.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}}]}},e.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const Fp=()=>Object.keys(qt()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function S2(n){const e=qt(),t=Fp();if(!t)throw new Error("no-ai");const i=sd().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${za(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(e.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await e.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:t},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function b2(n,e){const t=qt();if(!t?.callApi||!t.user?.is_admin){on(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}gu();function i(){on(e.headSlot);const o=Object.values(t.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(nc)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(nc)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),u=v("button.pill.primary",{onclick:()=>h()},Te("sparkles",14),"Make it"),c=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){e.toast("Write your idea first");return}if(!Fp()){on(c,Te("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}u.disabled=!0,on(c,Te("spinner",14),v("span","Thinking…"));try{const m=await S2(f);on(c),e.toast("Here is a draft: check it, then Save"),s(m,null)}catch(m){on(c,Te("alert",14),v("span",`The AI could not make it: ${m?.message||m}. Try saying it differently, or build it below.`))}finally{u.disabled=!1}}const d=(f,m)=>{const x=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",Te("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",x?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{t.callService("automation","trigger",{entity_id:f.entity_id}),e.toast("Running")}},Te("play",15)),v(`button.round${x?".on":""}`,{title:x?"Turn off":"Turn on",onclick:async()=>{await t.callService("automation",x?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},Te("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await t.callApi("GET",`config/automation/config/${p}`),p)}catch{e.toast("This one is in YAML: edit it in Home Assistant")}}},Te("pencil",15)):null,m?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await t.callApi("DELETE",`config/automation/config/${p}`),e.toast("Deleted"),setTimeout(i,600))}},Te("trash",15)):null)};on(n,v("div.au-ai",l,v("div.au-ai-row",u,v("button.pill",{onclick:()=>s(null,null)},Te("plus",14),"Build step by step"))),c,v("div.field-label",v("span","Ideas")),v("div.au-ideas",M2().map(f=>v("button.au-idea-btn",{onclick:()=>s(gr(f.cfg),null)},Te("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>d(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>d(f,!1))):null)}async function s(o,r){on(n,v("div.au-note",Te("spinner",14)," Loading Home Assistant’s triggers and actions…")),await gu();const a=o?gr(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Yt(a.triggers??a.trigger),delete a.trigger,a.conditions=Yt(a.conditions??a.condition),delete a.condition,a.actions=Yt(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),u=v("div.au-editor");let c=!1;const h=()=>{if(c){on(u,vr(a,P=>Va(a,P),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),m=v("div.field-label.au-sec",v("span","2 · And if (optional)")),x=v("div.field-label.au-sec",v("span","3 · Then do")),p=P=>P.scrollIntoView({block:"start",behavior:"smooth"}),g=v("div.au-jump"),b=()=>on(g,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(m)},"And if"),v("button.pill",{onclick:()=>p(x)},"Then do"));b(),u.addEventListener("au-changed",b),on(u,g,f,mi("trigger",a.triggers),m,mi("condition",a.conditions),x,mi("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),In([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,P=>{a.mode=P}))};async function d(){if(!String(a.alias||"").trim()){e.toast("Give it a name"),l.focus();return}if(!a.triggers.length){e.toast("Add at least one trigger (When)");return}if(!a.actions.length){e.toast("Add at least one action (Then do)");return}const f=await t.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),m=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(m){e.toast(`Check “${m==="triggers"?"When":m==="conditions"?"And if":"Then do"}”: ${f[m].error}`);return}const x=r||`${nc}${Date.now().toString(36)}`;try{await t.callApi("POST",`config/automation/config/${x}`,{...a,id:x,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),e.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){e.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}on(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),In([[!1,"Simple"],[!0,"JSON"]],()=>c,f=>{c=f,h()})),u,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:d},Te("check",15),"Save"))),on(e.headSlot,v("button.pill.primary.rt-save-top",{onclick:d},Te("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&u.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const sc=(n,...e)=>n.replaceChildren(...e.flat().filter(t=>t!=null&&t!==!1)),w2=["sun","moon","bed","sofa","film","utensils","door","sparkles"],vu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],E2=[-60,-30,-15,0,15,30,60],T2=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function kp(n){if(!n||n.kind==="none")return"Button only";const e=!n.days||n.days.length===7?"every day":vu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${e}`;const t=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${t} · ${e}`}function A2(n,e){const t={};for(const[i,s]of Object.entries(n)){const o=e.lightCfg.get(i),r=o&&Yn(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?t[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?t[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:t[r]={state:s.on?"on":"off"}}return t}function C2(n){if(!n||n.kind==="none")return null;const e=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,t=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:e(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[t],conditions:i}}async function cf(n,e,{remove:t=!1}={}){const i=qt();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(t)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=A2(n.lights,e);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=C2(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${kp(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function uf(){return structuredClone(await Tf()||await wu())}function R2(n,e,t,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=t.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const u=v("div.disp-seg.rt-tabs"),c=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([P,y])=>v(`button.pill${l===P?".on":""}`,{onclick:()=>{l=P,c(),h()}},y))),h=()=>l==="autos"?b2(s,{toast:t.toast,headSlot:r}):p(),d=[a,u,s],f=n.lights.filter(P=>!P.dumb&&!(P.plate&&!Yn(P))),m=new Map(n.rooms.map(P=>[P.id,P.name])),x=new Map;for(const P of f)x.has(P.room)||x.set(P.room,[]),x.get(P.room).push(P);function p(){r.replaceChildren();const P=n.scenes;sc(s,v("button.pill.primary.rt-new",{onclick:()=>{g(null)}},Te("plus",15),"New scene"),P.length?v("div.rt-list",P.map(y=>v("div.rt-row",v("span.rt-ic",Te(y.icon,18)),v("div.rt-txt",v("b",y.name),v("small",y.routine?kp(y.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{e.applyScene(y.id),t.toast(`${y.name} on`)}},Te("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>g(y)},Te("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>b(y)},Te("trash",15))))):null,v("div.sheet-note",Te("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function g(P){const y=P?structuredClone({...P,routine:P.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},C=y.routine.when;C.days||=vu.map(([N])=>N),C.at||="22:30",C.offset??=0;const R=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:y.name,oninput:N=>{y.name=N.target.value}}),B=v("div.disp-seg"),S=()=>B.replaceChildren(...w2.map(N=>v(`button.pill.rt-icon${y.icon===N?".on":""}`,{onclick:()=>{y.icon=N,S()}},Te(N,16)))),_=v("div.rt-devices"),M=()=>_.replaceChildren(...[...x].map(([N,A])=>v("div.rt-room",v("div.rt-room-head",v("b",m.get(N)||N),v("button.pill",{onclick:()=>{for(const U of A)y.lights[U.id]={on:!0,...U.capabilities.includes("brightness")?{brightness:1}:{}};M()}},"All on"),v("button.pill",{onclick:()=>{for(const U of A)y.lights[U.id]={on:!1};M()}},"All off"),v("button.pill",{onclick:()=>{for(const U of A)delete y.lights[U.id];M()}},"Not in scene")),A.map(U=>{const I=y.lights[U.id],ne=I?I.on?"on":"off":"skip",ae=Ce=>{Ce==="skip"?delete y.lights[U.id]:Ce==="off"?y.lights[U.id]={on:!1}:y.lights[U.id]={on:!0,...U.capabilities.includes("brightness")?{brightness:I?.brightness??1}:{}},M()},fe=ne==="on"&&U.capabilities.includes("brightness")?jo({min:5,max:100,step:1,value:Math.round((I.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:Ce=>{y.lights[U.id].brightness=Ce/100}}).el:null;return v(`div.rt-dev${ne!=="skip"?".picked":""}`,{"data-id":U.id},v("div.rt-dev-top",v("span.rt-dev-ic",Te(U.type,15)),v("span.rt-dev-name",U.name,Yn(U)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([Ce,Ye])=>v(`button.pill${ne===Ce?".on":""}`,{onclick:()=>ae(Ce)},Ye)))),fe)})))),F=v("div.disp-seg"),O=v("div.rt-when"),W=()=>{F.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([A,U])=>v(`button.pill${C.kind===A?".on":""}`,{onclick:()=>{C.kind=A,W()}},U)));const N=v("div.disp-seg",vu.map(([A,U])=>v(`button.pill${C.days.includes(A)?".on":""}`,{onclick:()=>{C.days=C.days.includes(A)?C.days.filter(I=>I!==A):[...C.days,A],C.days.length||(C.days=[A]),W()}},U)));sc(O,C.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:C.at,oninput:A=>{C.at=A.target.value||"22:30"}}):null,C.kind==="sunset"||C.kind==="sunrise"?v("div.disp-seg",E2.map(A=>v(`button.pill${C.offset===A?".on":""}`,{onclick:()=>{C.offset=A,W()}},A===0?"On time":`${A>0?"+":"−"}${Math.abs(A)} min`))):null,C.kind!=="none"?v("div.field-label",v("span","Days")):null,C.kind!=="none"?N:null)},V=new Set(f.map(N=>N.id)),D=e.on(N=>{if(!_.isConnected){D();return}if(N.type!=="light"||!V.has(N.id))return;const A=f.find(ne=>ne.id===N.id),U=e.state.lights[N.id];y.lights[N.id]=U.on?{on:!0,...A.capabilities.includes("brightness")&&U.brightness!=null?{brightness:U.brightness}:{}}:{on:!1},M();const I=_.querySelector(`[data-id="${CSS.escape(N.id)}"]`);I&&(I.scrollIntoView({block:"nearest",behavior:"smooth"}),I.classList.add("flash"),setTimeout(()=>I.classList.remove("flash"),900))}),z=v("button.pill.primary",{onclick:()=>E()},Te("check",15),"Save");async function E(){if(!y.name.trim()){t.toast("Give the scene a name"),R.focus();return}if(!Object.keys(y.lights).length){t.toast("Pick at least one light (On or Off)");return}z.disabled=!0;try{const N=await uf();N.scenes||=[],y.name=y.name.trim(),y.id||=`${T2(y.name)}_${Math.random().toString(36).slice(2,6)}`;const A={id:y.id,name:y.name,icon:y.icon,lights:y.lights,routine:{when:{...C}}};C.kind==="none"&&(A.routine.when={kind:"none"});const U=N.scenes.findIndex(ne=>ne.id===y.id);U>=0?N.scenes[U]={...N.scenes[U],...A}:N.scenes.push(A);const I=await cf(A,e);await gc(N),t.toast(I.skipped?"Saved in House 3D (Home Assistant automations need an admin)":I.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${I.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(N){z.disabled=!1,t.toast(`Could not save: ${N?.message||N}`)}}sc(s,v("div.field-label",v("span","Name")),R,v("div.field-label",v("span","Icon")),B,v("div.field-label",v("span","Lights")),v("div.rt-tip",Te("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{y.lights={};for(const N of f){const A=e.state.lights[N.id];A?.on&&(y.lights[N.id]={on:!0,...N.capabilities.includes("brightness")&&A.brightness!=null?{brightness:A.brightness}:{}})}M(),t.toast(Object.keys(y.lights).length?`${Object.keys(y.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const N of f)y.lights[N.id]={on:!1};M()}},"Everything off"),v("button.pill",{onclick:()=>{y.lights={},M()}},"Clear")),_,v("div.field-label",v("span","When")),F,O,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),z)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>E()},Te("check",15),"Save")),S(),M(),W(),R.focus()}async function b(P){if(confirm(`Delete “${P.name}”? Its Home Assistant scene and automation go too.`))try{const y=await uf();y.scenes=(y.scenes||[]).filter(C=>C.id!==P.id),await cf(P,e,{remove:!0}),await gc(y),t.toast(`${P.name} deleted`),setTimeout(()=>location.reload(),700)}catch(y){t.toast(`Could not delete: ${y?.message||y}`)}}return c(),h(),{nodes:d,update(){}}}const oc={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},P2={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},L2={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},df=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],D2="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",hf="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",I2="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",rc=new Qe("#17274f"),Rs=new Qe,ac=n=>`#${n.getHexString()}`;function lc(n,e){if(n.type==="bike"||n.type==="car")return e.on?"Charging":"Not charging";if(n.type==="evCharger")return e.on?"Charging":"Idle";if(n.cover)return e.on?n.capabilities.includes("brightness")?`Open ${Math.round(e.brightness*100)}%`:"Open":"Closed";if(!e.on)return"Off";if(n.type==="ceilingFan"){const t=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return t&&i?"On · light and fan":t?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(e.brightness*100)}%`:"On"}function U2(n,e){const t=zn((n-e.min)/(e.max-e.min),0,1);return Rs.set("#1c4fc0").lerp(new Qe("#8a3d12"),t).clone()}function N2(n,e,t,{onFocus:i,onMenu:s,onSunMode:o=null}){const{state:r}=t,a={room:"all",sheet:null,level:e.levels[0].id};let l=null;const u=new Map(e.rooms.map(k=>[k.id,k.name])),c=e.lights.filter(k=>!k.plate&&!k.dumb&&!k.device);let h=new Map,d=new Map;const f=[];function m(k,oe){const ue=k.members.filter(Ne=>t.lightCfg.get(Ne)?.critical);if(!ue.length){g.toggle(k,oe);return}for(const Ne of k.members)ue.includes(Ne)||t.setLight(Ne,{on:oe});ct(`${k.name}: left ${ue.map(Ne=>t.lightCfg.get(Ne).name).join(", ")} as it is (critical)`)}let x=0;const p=k=>(k?.link?.id||"").startsWith("media_player.");let g=null,b=new Map;const P=new Map(e.rooms.map(k=>[k.id,k.level])),y=e.levels.length>1,C=v("canvas",{tabindex:-1}),R=v("div.tooltip"),B=v("div.home-sub"),S=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:me},Te("power",21,2.2)),_=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(_)},Te("settings",17)),M=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(M,"scan")},Te("camera",17)),F=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(F,"kiosk")},Te(id()?"minimize":"maximize",17)),O=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>ge({kind:"routines",tab:"autos"})},Te("wand",17)),W={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},V=v("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function D(k){const[oe,ue]=W[k]||W.auto;V.title=ue,V.dataset.mode=k,V.replaceChildren(Te(oe,17))}D("auto");const z=v("div.weather",{hidden:!0}),E={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},N={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},A=["N","NE","E","SE","S","SW","W","NW"],U=(k,oe=0)=>Number.isFinite(Number(k))?Number(k).toFixed(oe):null;function I(k){if(!k||e.showWeather===!1){z.hidden=!0;return}z.hidden=!1;const oe=U(k.temperature),ue=U(k.windSpeed),Ne=Number.isFinite(Number(k.windBearing))?A[Math.round(Number(k.windBearing)/45)%8]:"",Ie=Te("wxArrow",12,2.2);Ne&&(Ie.style.transform=`rotate(${(Number(k.windBearing)+180)%360}deg)`);const De=(e.city||k.city||"").trim(),Me=[De?v("span.wx-city",{title:"City"},Te("pin",13),De):null,v("span.wx-now",Te(E[k.condition]||"wxCloud",17),v("b",oe!=null?`${oe}°`:"–"),v("span.wx-cond",N[k.condition]||k.condition)),ue!=null?v("span.wx-item",{title:"Wind"},Te("wind",14),`${ue} ${k.windUnit}`,Ne?v("span.wx-dir",Ie,Ne):null):null,U(k.humidity)!=null?v("span.wx-item",{title:"Humidity"},Te("dry",14),`${U(k.humidity)}%`):null].filter(Boolean);z.replaceChildren(...Me),z.title=k.name?`Weather: ${k.name}`:"Weather"}const ne=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(ne,"layout")},Te("split",17)),ae=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(ae,"agent")},Te("sparkles",13,2.2),v("span","AI")),fe=v("div.scenes"),Ce=v("div.groups");Ce.style.display="none";const Ye=v("div.rooms"),Y=v("span.title"),te=v("div.grid"),Ae=v("section.panel",fe,Ce,Ye,v("div.list-head",Y,v("button.pill",{onclick:()=>de(!0)},"All on"),v("button.pill",{onclick:()=>de(!1)},"All off")),v("div.devices",te));e.hideRoomList&&Ae.classList.add("no-list");const Ze=v("section.sheet.hidden");Ze.inert=!0;const Oe=v("div.panel-toast");function ct(k,oe=null){Oe.replaceChildren(...oe?[v("span.toast-ai",Te("sparkles",13,2.2),oe),v("span",k)]:[k]),Oe.classList.toggle("ai",!!oe),Oe.classList.add("show"),clearTimeout(Oe.timer),Oe.timer=setTimeout(()=>Oe.classList.remove("show"),3200)}const Nt=v("div.confirm.hidden"),pt=v("div.ring.hidden"),wt=new Map,Ht=v("div.floors",{role:"group","aria-label":"Floors",hidden:!y},e.levels.map(k=>{const oe=v("span.count.zero","0"),ue=v("button.floor",{"aria-label":k.name,onclick:()=>{he(k.id)}},v("span",k.name),oe);return wt.set(k.id,{b:ue,count:oe}),ue})),xt=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},Te("fit",15,2)),_t=v("div.card-clip",v("div.stage",C,Ht,xt),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>$()},Te("home",17)),v("div",v("div.home-name",e.name),B)),ae,F,ne,M,V,O,_,S),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),z,R,Ae,Ze,Oe,Nt,pt),Pt=v("div.card.booting",v("div.notch"),_t);n.replaceChildren(Pt);const un=new Map;for(const k of e.scenes){const oe=v("button.scene",{onclick:()=>{t.applyScene(k.id)}},Te(k.icon,19),k.name);un.set(k.id,oe),fe.append(oe)}fe.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{ge({kind:"routines"})}},Te("plus",19),"New"));const Vt="house3d:room",Qt=120*1e3,J=()=>{try{return localStorage.getItem(Vt)||null}catch{return null}},en=k=>{try{k?localStorage.setItem(Vt,k):localStorage.removeItem(Vt)}catch{}};let Lt=Date.now();for(const k of["pointerdown","keydown","wheel"])n.addEventListener(k,()=>{Lt=Date.now()},{capture:!0,passive:!0});function $(){a.sheet&&it(),a.room!=="all"&&le("all"),l?.resetView()}function T(){const k=J();k&&ie.has(k)&&a.room!==k&&le(k)}setInterval(()=>{!a.sheet&&J()&&Date.now()-Lt>Qt&&T()},15e3);const ie=new Map;for(const k of[{id:"all",name:"All"},...e.rooms.filter(oe=>!oe.hidden&&oe.active!==!1)]){const oe=v("span.count.zero","0"),ue=v("button.room",{onclick:()=>{le(k.id)}},k.name,oe);ie.set(k.id,{b:ue,count:oe}),Ye.append(ue)}function le(k){k!=="all"&&!ie.has(k)||(a.room===k&&(k="all"),a.room=k,Be(),tn(),ie.get(k).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(k==="all"?null:{kind:"room",id:k}))}function he(k){a.room!=="all"&&P.get(a.room)!==k&&(a.room="all",Be()),l?.setLevel(k),Le(k)}function Le(k){a.level!==k&&(a.level=k,y&&a.room==="all"&&Be(),tn())}function ze(k){return a.room==="all"||k.room===a.room}function de(k){if(a.room==="all"){t.setAllLights(k);return}for(const oe of c)oe.room===a.room&&!oe.critical&&t.setLight(oe.id,{on:k})}function me(){if(Object.values(r.lights).some(oe=>oe.on)||Object.values(r.acs).some(oe=>oe.on)){t.setAllLights(!1);for(const oe of Object.keys(r.acs))t.acCfg.get(oe).critical||t.setAC(oe,{on:!1})}else t.setAllLights(!0)}const Ue=new Map;function st(k){const oe=k.capabilities.includes("brightness"),ue=()=>k.capabilities.length>0||p(k)||h.has(k.id),Ne=v("div.tile-sub"),Ie=$n?null:v("button.tile-more",{"aria-label":`${k.name} settings`,onclick:H=>{H.stopPropagation(),ge({kind:"light",id:k.id})}},Te("sliders",15)),De=v(`div.tile${oe?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":k.name},v("div.bubble",Te(k.plate||k.device||k.capabilities.length?k.type:"plug",19)),v("div.tile-text",v("div.tile-name",k.name),Ne),k.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Te("lock",14,2.2)):null,Ie,v("div.tile-level"));let Me=null;De.addEventListener("pointerdown",H=>{if(H.target.closest(".tile-more")||H.button!==0)return;De.setPointerCapture(H.pointerId);const Q=r.lights[k.id];Me={x:H.clientX,y:H.clientY,start:Q.on?Q.brightness:0,moved:!1,step:null},De.classList.add("pressed"),$n&&ue()&&(Me.hold=setTimeout(()=>{!Me||Me.moved||(Me=null,De.classList.remove("pressed"),ge({kind:"light",id:k.id}))},420))}),De.addEventListener("pointermove",H=>{if(!Me)return;const Q=H.clientX-Me.x;if(Math.hypot(Q,H.clientY-Me.y)>8&&clearTimeout(Me.hold),!Me.moved&&oe&&Math.abs(Q)>6&&Math.abs(Q)>Math.abs(H.clientY-Me.y)&&(Me.moved=!0,De.classList.add("dragging")),Me.moved){const K=zn(Me.start+Q/De.clientWidth,0,1),Z=Math.round(K*20);Z!==Me.step&&(Me.step,Me.step=Z),t.setLight(k.id,K<.04?{on:!1}:{on:!0,brightness:K})}});const w=H=>{if(!Me)return;const Q=!Me.moved&&H.type==="pointerup";clearTimeout(Me.hold),Me=null,De.classList.remove("pressed","dragging"),Q&&ut(k.id)};return De.addEventListener("pointerup",w),De.addEventListener("pointercancel",w),De.addEventListener("keydown",H=>{(H.key===" "||H.key==="Enter")&&(H.preventDefault(),ut(k.id))}),{el:De,cfg:k,kind:"light",update(){const H=r.lights[k.id];De.classList.toggle("on",H.on),De.style.setProperty("--c",ac(Ta(H,Rs))),De.style.setProperty("--level",H.on?String(H.brightness):"0");const Q=d.get(k.id),K=Q?`${lc(k,H)} · off in ${pp(Q.left)}`:lc(k,H);Ne.textContent=a.room==="all"&&!$n?`${K} · ${u.get(k.room)}`:K,De.classList.toggle("timing",!!Q),Ie&&(Ie.hidden=!ue())}}}function Ge(k){const oe=v("div.tile-sub"),ue=v("div.value"),Ne=v("div.bubble"),Ie=w=>H=>{H.stopPropagation();const Q=r.acs[k.id];t.setAC(k.id,{on:!0,target:Q.target+w})},De=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":k.name,onclick:()=>ge({kind:"ac",id:k.id})},Ne,v("div.tile-text",v("div.tile-name",k.name),oe),k.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Te("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:Ie(-1)},Te("minus",15,2.2)),ue,v("button",{"aria-label":"Warmer",onclick:Ie(1)},Te("plus",15,2.2))),v("button.mini-power",{"aria-label":`${k.name} power`,onclick:w=>{w.stopPropagation();const H=!r.acs[k.id].on;pe(k,H,()=>{t.setAC(k.id,{on:H})})}},Te("power",16,2.2)));De.addEventListener("keydown",w=>{w.key==="Enter"&&ge({kind:"ac",id:k.id})});let Me=null;return{el:De,cfg:k,kind:"ac",update(){const w=r.acs[k.id];De.classList.toggle("on",w.on),De.classList.toggle("idle",w.on&&w.idle),De.style.setProperty("--c",Bn[w.mode]),Me!==w.mode&&(Ne.replaceChildren(Te(k.type==="thermostat"?"thermo":w.mode,19)),Me=w.mode),ue.textContent=`${w.target}°`,oe.textContent=`${w.on?w.idle?"Idle":oc[w.mode]:"Off"} · Room ${w.roomTemp.toFixed($n?0:1)}°`}}}for(const k of e.acs)Ue.set(k.id,Ge(k));const Re=new Set(e.lights.filter(k=>Yn(k)).map(k=>k.id)),ot=new Set(e.lights.filter(k=>k.plate).map(k=>k.id)),ht=k=>k.plate?Re.has(k.id):k.dumb?Re.has(k.poweredBy)&&ot.has(k.poweredBy):!0;for(const k of e.lights)ht(k)&&Ue.set(k.id,st(k));function ut(k){const oe=t.lightCfg.get(k);pe(oe,!r.lights[k].on,()=>{l?.lights.get(k)?.bump(),t.toggleLight(k)})}const ee=k=>["tv","soundbar"].includes(k?.type)||(k?.link?.id||"").startsWith("media_player."),Ve=(k,oe)=>k?.confirm===!0||ee(k)&&k?.confirm!==!1||!oe&&k?.confirmOff===!0;function pe(k,oe,ue){if(!Ve(k,oe)){ue();return}const Ne=()=>{Nt.classList.add("hidden"),Nt.replaceChildren()};Nt.replaceChildren(v("div.confirm-box",v("div.confirm-title",`Turn ${k.name} ${oe?"on":"off"}?`),v("div.confirm-actions",v("button.pill",{onclick:Ne},"Cancel"),v("button.pill.primary",{onclick:()=>{Ne(),ue()}},oe?"Turn on":"Turn off")))),Nt.classList.remove("hidden"),Nt.onclick=Ie=>{Ie.target===Nt&&Ne()}}function Be(){const k=[];let oe=0;const ue=Ie=>{Ie.el.style.setProperty("--i",oe++),k.push(Ie.el)},Ne=[...e.levels].sort((Ie,De)=>(De.id===a.level)-(Ie.id===a.level));for(const Ie of Ne){const De=k.length;for(const Me of e.rooms){if(Me.level!==Ie.id||a.room!=="all"&&Me.id!==a.room)continue;const w=[...Ue.values()].filter(H=>H.cfg.room===Me.id);w.length&&(a.room==="all"&&k.push(v("div.group-label",Me.name)),w.filter(H=>H.kind==="ac").forEach(ue),w.filter(H=>H.kind==="light").forEach(ue))}y&&a.room==="all"&&k.length>De&&k.splice(De,0,v("div.level-label",Ie.name))}k.length?$n&&e.lights.some(Ie=>Ie.capabilities.length&&ze(Ie))&&k.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):k.push(v("div.group-label","No devices in this room yet")),te.replaceChildren(...k),te.parentElement.scrollTop=0}let We=null;function ge(k){a.sheet=k,k.kind==="group"&&g?.show(b.get(k.id),!0),We=k.kind==="routines"?R2(e,t,{sheetHead:Je,toast:ct,close:it},{tab:k.tab||"scenes"}):k.kind==="display"?Cn():k.kind==="ac"?Dt(k.id):k.kind==="group"?ni(k.id):p(t.lightCfg.get(k.id))?ss(k.id):os(k.id),clearInterval(x),We.live&&(x=setInterval(()=>We?.update(),1e3)),Ze.replaceChildren(...We.nodes),Ae.classList.add("hidden"),Ze.classList.remove("hidden"),Ae.inert=!0,Ze.inert=!1,Pt.classList.add("detail"),rs(),k.kind!=="display"&&k.kind!=="routines"&&i(k.kind==="ac"?k:{kind:"room",id:t.lightCfg.get(k.kind==="group"?b.get(k.id).members[0]:k.id).room}),tn()}function it(){return a.sheet?(clearInterval(x),a.sheet.kind==="group"&&g?.show(b.get(a.sheet.id),!1),a.sheet=null,We=null,Ze.classList.add("hidden"),Ae.classList.remove("hidden"),Ae.inert=!1,Ze.inert=!0,Pt.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),tn(),!0):!1}function Je(k,oe,ue){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:it},Te("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",k),oe),ue)}function kt(k){const oe=v("span.num"),ue=v("div.big",oe,v("small",k));let Ne=null;return{el:ue,set(Ie,De){ue.classList.toggle("off",De),Ie!==Ne&&(Ne!==null&&(oe.classList.remove("tick-up","tick-down"),oe.offsetWidth,oe.classList.add(Ie>Ne?"tick-up":"tick-down")),oe.textContent=Ie,Ne=Ie)}}}function Dt(k){const oe=t.acCfg.get(k),ue=()=>r.acs[k],Ne=Se=>t.setAC(k,Se),Ie=t.acCfg.get(k),De=v("div.sheet-sub"),Me=v("button.round.power",{"aria-label":"Power",onclick:()=>{const Se=!ue().on;pe(Ie,Se,()=>{Ne({on:Se})})}},Te("power",21,2.2)),w=kt("°C"),H=v("button.toggle-chip",{onclick:()=>{Ne({eco:!ue().eco})}},Te("leaf",17),"Eco Mode",v("span.switch")),Q=jo({min:oe.min,max:oe.max,value:ue().target,gradient:D2,labels:[`${oe.min}°`,`${oe.max}°`],onInput:Se=>Ne({on:!0,target:Se})}),K=()=>t.acFeatures(k),Z=(Se,ke,mt,At,qe)=>{const $e=v("div.option-value");let _e=v("span");const be=v("button.option",{onclick:()=>{be.classList.add("open"),VM(_t,be,At().map(et=>({label:mt[et],selected:ue()[Se]===et,icon:ue()[Se]===et?Te("check",16,2.4):null,action:()=>{Ne(Se==="mode"?{on:!0,mode:et}:{[Se]:et})}})),{onClose:()=>be.classList.remove("open")})}},_e,v("span.corner",Te("down",15,2.2)),v("div.option-label",ke),$e);let nt=null;return{el:be,update(){$e.textContent=mt[ue()[Se]];const et=qe||ue().mode;if(nt!==et){const Gt=Te(et,24,1.6);_e.replaceWith(Gt),_e=Gt,nt=et}}}},ve=Z("mode","Mode",oc,()=>K().modes,null),we=Z("fan",$n?"Fan":"Fan speed",P2,()=>K().fans,"fan"),Ee=Z("swing","Airflow",L2,()=>C0,"wind"),Fe=v("div.option-value"),He=v("button.option",{onclick:()=>{Ne({sleep:!ue().sleep})}},Te("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),Fe),dt=v("div.options",ve.el,we.el,He,Ee.el);return{nodes:[Je(oe.name,De,Me),v("div.readout",w.el,H),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{Ne({on:!0,target:ue().target-1})}},Te("minus",18,2.2)),Q.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{Ne({on:!0,target:ue().target+1})}},Te("plus",18,2.2))),dt],update(){const Se=ue(),ke=K(),mt=[[ve.el,ke.modes.length>0],[we.el,ke.fans.length>0],[He,ke.sleep],[Ee.el,ke.swing]];for(const[At,qe]of mt)At.hidden=!qe;H.hidden=!ke.eco,dt.style.gridTemplateColumns=`repeat(${mt.filter(([,At])=>At).length||1}, 1fr)`,Me.classList.toggle("on",Se.on),De.replaceChildren(Te("thermo",14),"Room ",v("b",`${Se.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:Se.on?Bn[Se.mode]:"rgba(255,255,255,.25)",boxShadow:Se.on&&!Se.idle?`0 0 8px ${Bn[Se.mode]}`:"none"}})),w.set(Se.target,!Se.on),Q.set(Se.target),H.classList.toggle("on",Se.eco),ve.update(),we.update(),Ee.update(),He.classList.toggle("active",Se.sleep),Fe.textContent=Se.sleep?"On":"Off"}}}function Cn(){const k=v("div.sheet-sub"),oe=()=>l?l.graphics:ei();let ue=null;const Ne=_e=>{fu(_e),Ba(),l?.setGraphics(_e)&&ct("This one takes effect after a refresh (button below)"),$e.update()},Ie=(_e,be,nt)=>{const et=v("div.disp-seg");return{el:et,draw:()=>et.replaceChildren(..._e.map(([rn,St])=>v(`button.pill${be()===rn?".on":""}`,{onclick:()=>{nt(rn)}},St)))}},De=(()=>{const _e=v("button.disp-toggle",{onclick:()=>{Ne({maxFps:(oe().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:_e,draw:()=>_e.classList.toggle("on",(oe().maxFps||0)>0)}})(),Me=(_e,be,nt)=>{const et=v("button.disp-toggle",{onclick:()=>{Ne({[_e]:!oe()[_e]})}},v("span.disp-knob"),v("span",v("b",be),nt?v("small",nt):null));return{el:et,draw:()=>et.classList.toggle("on",!!oe()[_e])}},w=Ie([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],Sp,_e=>{IM(_e),$e.update()}),H=Ie([[null,"Whole home"],...[...ie.keys()].filter(_e=>_e!=="all").map(_e=>[_e,u.get(_e)])],J,_e=>{en(_e),_e&&T(),$e.update()}),Q=Ie([["low","Low power"],["full","Full"],["device","Device default"]],()=>Ep()?Object.entries(hu).find(([,_e])=>Object.entries(_e).every(([be,nt])=>ei()[be]===nt))?.[0]||null:"device",_e=>{const be=_e==="device"?NM():fu(hu[_e]);Ba(),l?.setGraphics({...be})&&ct("This one takes effect after a refresh (button below)"),$e.update()}),K=Ie([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ei().pixelRatio,_e=>Ne({pixelRatio:_e})),Z=Ie([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ei().motionPixelRatio>0?ei().motionPixelRatio:null,_e=>Ne({motionPixelRatio:_e})),ve=Ie([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ei().sharpFade??0,_e=>Ne({sharpFade:_e})),we=Ie([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ei().sunDetail,_e=>Ne({sunDetail:_e})),Ee=Ie([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ei().lampShadowCap,_e=>Ne({lampShadowCap:_e})),Fe=Ie([[0,"Off"],[4,"4×"]],()=>ei().glowSamples,_e=>Ne({glowSamples:_e})),He=[De,Me("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Me("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Me("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Me("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Me("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],dt=[Me("glow","Glow","bloom around lit lamps"),Me("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Me("sunShadows","Sun shadows"),Me("windowLight","Window light","soft daylight beams"),Me("antialias","Smooth edges","MSAA; after a refresh"),Me("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],Se=v("span.disp-fps","—"),ke=v("p.timer-note.disp-note.disp-fault"),mt=v("button.pill",{onclick:async()=>{l&&(mt.disabled=!0,Se.textContent="measuring for 4 s…",ue=l.bench?await l.bench(4):{fps:await l.measure(3)},mt.disabled=!1,$e.update())}},Te("activity",14),"Benchmark"),At=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Te("rotate",14),"Refresh dashboard (load updates)"),$e={nodes:[Je("Display",k,null),v("div.field-label",v("span","Layout")),w.el,v("div.field-label",v("span","Room on this device")),H.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),Q.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),K.el,v("div.field-label",v("span","Resolution while moving")),Z.el,v("div.field-label",v("span","Sharpen after moving")),ve.el,v("div.disp-toggles",dt.map(_e=>_e.el)),v("div.field-label",v("span","Sun shadow detail")),we.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",He.map(_e=>_e.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),Ee.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),Fe.el,v("div.disp-row",mt,Se),ke,At,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const _e=oe();w.draw(),H.draw(),Q.draw(),K.draw(),Z.draw(),ve.draw(),we.draw(),Ee.draw(),Fe.draw();for(const et of[...dt,...He])et.draw();k.replaceChildren(`${Qi.gpu||"GPU unknown"} · started ${Qi.low?"low power":"full"} (${Qi.source})`),ke.hidden=!_e.fault,ke.textContent=_e.fault?`Graphics fallback: ${_e.fault}. Refresh to try again.`:"";const be=_e.size?`${_e.size[0]}×${_e.size[1]}`:"",nt=ue;Se.textContent=nt==null?`drawing ${be} at ${_e.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${nt.fps} fps`,nt.frameP90!=null?`p90 ${nt.frameP90} ms`:null,nt.calls!=null?`${nt.calls} draws`:null,nt.cpuMed!=null?`CPU ${nt.cpuMed} ms`:null,nt.renderPixelRatio?`while moving at ${nt.renderPixelRatio}× (${be})`:`${be} at ${_e.drawnPixelRatio}×`,nt.fastShaders?`fast shaders ${Object.values(nt.fastShaders).filter(Boolean).length}/${Object.keys(nt.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return $e}const Gn={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},Jn=k=>k?.tvColour?{...k.tvColour}:{...Gn},is=k=>k?.tvColour?e.lights.find(oe=>oe.id===k.tvColour.light&&oe.follow):e.lights.find(oe=>oe.follow),ki=()=>e.lights.filter(k=>(k.capabilities||[]).includes("color")&&k.link?.service==="homeassistant"&&String(k.link.id||"").startsWith("light.")),ci=k=>!!sn(`script.lamp_step_${String(k).split(".")[1]}`)||/KAJPLATS/i.test(pd(k));function Hs(k){let oe=!1;for(const ue of e.lights){if(ue.type!=="tv")continue;const Ne=is(ue),Ie=sn(Jn(ue).target)?.state;if(!(!Ne||!Ie)){if(Ie===k.link?.id)return Ne.follow;Ne.id===k.id&&(oe=!0)}}return oe?null:k.follow||null}function Bi(k){const oe=Jn(k);if(!sn(oe.interval)&&!sn(oe.band))return null;const ue=is(k),Ne=(qe,$e)=>ls("input_number","set_value",{value:$e},qe).catch(_e=>ct(_e.message||String(_e))),Ie=qe=>e.lights.find($e=>$e.link?.id===qe)?.name||sn(qe)?.attributes?.friendly_name||qe,De=()=>sn(oe.target)?sn(oe.target).state:null,Me=v("b"),w=ue?v("button.disp-toggle",{onclick:qe=>{qe.currentTarget.classList.toggle("on"),ls("input_boolean","toggle",{},ue.follow).catch($e=>ct($e.message||String($e)))}},v("span.disp-knob"),v("span",Me,v("small","takes the colour of the top of the screen"))):null,H=async qe=>{const $e=sn(oe.target)?.attributes?.options||[];try{$e.includes(qe)||await ls("input_select","set_options",{options:[...$e,qe]},oe.target),await ls("input_select","select_option",{option:qe},oe.target)}catch(_e){ct(_e.message||String(_e))}},Q=v("div.field-label",v("span","Light that follows")),K=v("div.tv-target");let Z=null;const ve=()=>{const qe=De();Q.style.display=K.style.display=qe==null?"none":"";const $e=ki(),_e=JSON.stringify([qe,$e.map(nt=>[nt.id,nt.name])]);if(qe==null||_e===Z)return;Z=_e;const be=$e.filter((nt,et)=>$e.findIndex(Gt=>Gt.link.id===nt.link.id)===et).map(nt=>[nt.link.id,nt.name]);if(be.some(([nt])=>nt===qe)||be.push([qe,Ie(qe)]),be.length<=4)K.replaceChildren(v("div.disp-seg",...be.map(([nt,et])=>v(`button.pill${nt===qe?".on":""}`,{onclick:()=>{H(nt)}},et))));else{const nt=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>H(nt.value)},...be.map(([et,Gt])=>v("option",{value:et},Gt)));nt.value=qe,K.replaceChildren(nt)}},we=(qe,$e)=>{const _e=v("div.disp-seg");let be=null;return{row:_e,draw:()=>{const et=Number(sn(qe)?.state);et!==be&&(be=et,_e.replaceChildren(...$e.map(([Gt,rn])=>v(`button.pill${et===Gt?".on":""}`,{onclick:()=>{Ne(qe,Gt)}},rn))))}}},Ee=we(oe.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Fe=we(oe.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),He=we(oe.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),dt=v("div.field-label",v("span","Fade")),Se=v("p.timer-note","This lamp can’t fade; steps only."),ke=v("span"),mt=v("span");return{el:v("div.tv-colour",w,Q,K,v("div.field-label",v("span","Colour sampled every"),ke),Ee.row,v("div.field-label",v("span","Top band of the picture"),mt),Fe.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){w?.classList.toggle("on",sn(ue.follow)?.state==="on");const qe=De();w&&(Me.textContent=`${qe?Ie(qe):ue.name} follows the picture`),ve();const $e=!!(qe&&sn(oe.fade)),_e=$e&&!ci(qe);dt.style.display=He.row.style.display=_e?"":"none",Se.style.display=$e&&!_e?"":"none",$e&&!_e&&(Se.textContent=/KAJPLATS/i.test(pd(qe))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),_e&&He.draw(),Ee.draw(),Fe.draw();const be=Number(sn(oe.interval)?.state),nt=Number(sn(oe.band)?.state);ke.textContent=Number.isFinite(be)?be===0?"as fast as it can":`${be} s + sampling`:"—",mt.textContent=Number.isFinite(nt)?`top ${nt} %`:"—"}}}function ss(k){const oe=t.lightCfg.get(k),ue=oe.link.id,Ne=()=>sn(ue),Ie=(St,Ct)=>Ar(ue,St,Ct).catch(rt=>ct(`${oe.name}: ${rt.message||rt.code||rt}`)),De=v("div.sheet-sub"),Me=v("button.round.power",{"aria-label":"Power",onclick:()=>ut(k)},Te("power",21,2.2)),w=kt("%"),H=[Je(oe.name,De,Me),v("div.readout",w.el)];let Q=0;const K=jo({min:0,max:100,value:Math.round((Ne()?.attributes?.volume_level??0)*100),gradient:hf,detent:5,onInput:St=>{Q=Date.now(),w.set(St,!1),clearTimeout(K.t),K.t=setTimeout(()=>Ie("volume_set",{volume_level:St/100}),150)}}),Z=v("button.round",{"aria-label":"Mute",onclick:()=>{Ie("volume_mute",{is_volume_muted:!Ne()?.attributes?.is_volume_muted})}},Te("speaker",18)),ve=v("div.slider-row",Z,K.el,v("button.round",{"aria-label":"Louder",onclick:()=>{Ie("volume_up")}},Te("plus",18))),we=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>Ie("media_previous_track")},Te("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{Ie("media_play_pause")}},Te("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>Ie("media_next_track")},Te("skipFwd",18,2.2))),Ee=we.children[1],Fe=v("select.media-select",{onchange:()=>Ie("select_source",{source:Fe.value})}),He=v("select.media-select",{onchange:()=>Ie("select_sound_mode",{sound_mode:He.value})}),dt=v("label.media-field",v("span","Input"),Fe),Se=v("label.media-field",v("span","Sound mode"),He),ke=v("div.sheet-note");let mt=null,At=null,qe=null,$e=null,_e=null,be=null;if(oe.remote||oe.volumeScript){const St=zt=>ls("remote","send_command",{command:zt},oe.remote).catch(an=>ct(`Remote: ${an.message||an.code||an}`)),Ct=zt=>(oe.volumeScript?ls("script",oe.volumeScript.replace(/^script\./,""),{steps:zt}):Ar(ue,zt>0?"volume_up":"volume_down")).catch(an=>ct(`Volume: ${an.message||an.code||an}`)),rt=(zt,an,Mi,ys="")=>{let Ms=0;const Gs=()=>{clearInterval(Ms),Ms=0};return v(`button.round${ys}`,{"aria-label":zt,onpointerdown:yr=>{yr.preventDefault(),Mi(),Gs(),Ms=setInterval(Mi,260)},onpointerup:Gs,onpointerleave:Gs,onpointercancel:Gs,oncontextmenu:yr=>yr.preventDefault()},an)},yt=(zt,an,Mi,ys="")=>v(`button.round${ys}`,{"aria-label":zt,onclick:()=>{Mi()}},an);At=oe.volumeScript?e.lights.find(zt=>zt.type==="soundbar"&&zt.room===oe.room&&zt.link?.service==="homeassistant"&&zt.link.id.startsWith("media_player."))?.link.id||null:ue;const Zt=At;qe=v("div.vol-track",v("i.vol-fill")),$e=v("span.vol-pct",""),_e=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{Zt&&Ar(Zt,"volume_mute",{is_volume_muted:!sn(Zt)?.attributes?.is_volume_muted}).catch(zt=>ct(`Mute: ${zt.message||zt.code||zt}`))}},Te("volume",20,2));let Rt=null;const xn=zt=>{const an=qe.getBoundingClientRect();return zn(1-(zt.clientY-an.top)/an.height,0,1)},Nn=zt=>{Q=Date.now(),qe.style.setProperty("--v",String(zt)),$e.textContent=`${Math.round(zt*100)}%`};qe.addEventListener("pointerdown",zt=>{!Zt||sn(Zt)?.attributes?.volume_level==null||(zt.preventDefault(),qe.setPointerCapture(zt.pointerId),Rt=!0,Nn(xn(zt)))}),qe.addEventListener("pointermove",zt=>{Rt&&Nn(xn(zt))});const Vn=zt=>{if(!Rt)return;Rt=null;const an=xn(zt);Nn(an),Ar(Zt,"volume_set",{volume_level:Math.round(an*100)/100}).catch(Mi=>ct(`Volume: ${Mi.message||Mi.code||Mi}`))};qe.addEventListener("pointerup",Vn),qe.addEventListener("pointercancel",()=>{Rt=null});const as=oe.remote?v("div.dpad-ring",rt("Up",Te("up",26,2.4),()=>St("DPAD_UP"),".arrow.up"),rt("Left",Te("back",26,2.4),()=>St("DPAD_LEFT"),".arrow.left"),rt("Right",Te("next",26,2.4),()=>St("DPAD_RIGHT"),".arrow.right"),rt("Down",Te("down",26,2.4),()=>St("DPAD_DOWN"),".arrow.down"),yt("OK",v("span","OK"),()=>St("DPAD_CENTER"),".ok")):null;be=oe.remote?yt("Play or pause",Te("play",20,2.2),()=>St("MEDIA_PLAY_PAUSE")):null;const Lo=oe.remote?v("div.remote-keys",yt("Back",Te("undo",20,2.2),()=>St("BACK")),yt("Home",Te("home",20,2),()=>St("HOME")),be):null;mt=v("div.remote-body",v("div.remote-main",as,Lo),v("div.vol-pill",_e,rt("Volume up",Te("plus",20,2.4),()=>Ct(1),".vol-key"),qe,rt("Volume down",Te("minus",20,2.4),()=>Ct(-1),".vol-key"),$e))}const nt=oe.type==="tv"?Bi(oe):null,et=v("div.field-label",v("span","Volume")),Gt=v("div.field-label",v("span","Playback"));H.push(...mt?[v("div.field-label",v("span","Remote")),mt]:[],et,ve,Gt,we,...nt?[v("div.field-label",v("span","Backlight from the picture")),nt.el]:[],dt,Se,ke);const rn=(St,Ct,rt)=>{const yt=JSON.stringify(Ct);St.dataset.key!==yt&&(St.dataset.key=yt,St.replaceChildren(...Ct.map(Zt=>v("option",{value:Zt},Zt)))),rt!=null&&document.activeElement!==St&&(St.value=rt)};return{nodes:H,live:!0,update(){const St=Ne(),Ct=St?.attributes||{},rt=r.lights[k].on;Me.classList.toggle("on",rt);const yt=[Ct.app_name,Ct.media_title].filter(Boolean).join(" · ");De.replaceChildren(u.get(oe.room)," · ",v("b",St?St.state==="unavailable"?"Offline":St.state[0].toUpperCase()+St.state.slice(1):"Not found"),yt?` · ${yt}`:"");const Rt=Ct.volume_level!=null&&!oe.volumeScript&&!mt;ve.style.display=et.style.display=Rt?"":"none",Rt&&Date.now()-Q>2500&&(K.set(Math.round(Ct.volume_level*100)),w.set(Math.round(Ct.volume_level*100),!rt||Ct.is_volume_muted)),Rt||w.set(rt?100:0,!rt),H[1].style.display=mt?"none":"",Z.classList.toggle("on",!!Ct.is_volume_muted);const xn=St?.state==="playing";Ee.replaceChildren(Te(xn?"pause":"play",20,2.2)),be?.replaceChildren(Te(xn?"pause":"play",20,2.2));const Nn=["playing","paused","buffering"].includes(St?.state)||!!Ct.media_title;if(Gt.style.display=we.style.display=Nn?"":"none",qe){const Vn=At?sn(At)?.attributes||{}:{},as=Vn.volume_level!=null;qe.classList.toggle("unknown",!as),as&&Date.now()-Q>2500&&(qe.style.setProperty("--v",String(Vn.volume_level)),$e.textContent=Vn.is_volume_muted?"muted":`${Math.round(Vn.volume_level*100)}%`),as||($e.textContent=""),_e.replaceChildren(Te(Vn.is_volume_muted?"muted":"volume",20,2)),_e.classList.toggle("on",!!Vn.is_volume_muted)}dt.style.display=Array.isArray(Ct.source_list)&&Ct.source_list.length?"":"none",Array.isArray(Ct.source_list)&&rn(Fe,Ct.source_list,Ct.source),Se.style.display=Array.isArray(Ct.sound_mode_list)&&Ct.sound_mode_list.length?"":"none",Array.isArray(Ct.sound_mode_list)&&rn(He,Ct.sound_mode_list,Ct.sound_mode),ke.textContent=St?`${ue}${Ct.source?` · input ${Ct.source}`:""}`:`${ue} is not in Home Assistant right now`,nt?.update()}}}function ni(k){const oe=b.get(k),ue=oe.members.filter(De=>r.lights[De]),Ne=[...new Set(ue.flatMap(De=>t.lightCfg.get(De).capabilities))],Ie=()=>r.lights[ue.find(De=>r.lights[De].on)||ue[0]];return os(ue[0],{name:oe.name,caps:Ne,s:Ie,set:De=>{for(const Me of ue)t.setLight(Me,De)},toggle:()=>{const De=!ue.some(Me=>r.lights[Me].on);m(oe,De)},sub:()=>{const De=ue.filter(Me=>r.lights[Me].on).length;return[`Group · ${ue.length} lamps`," · ",v("b",De?`${De} on`:"Off")]}})}function xs(k){const oe=h.get(k);if(!oe)return null;const ue=v("span.timer-text"),Ne=v("i"),Ie=(K,Z,ve,we)=>ls(K,Z,ve,we).catch(Ee=>ct(Ee.message||String(Ee))),De=[v("div.timer-line",Te("clock",15,2.2),ue),v("div.timer-bar",Ne)];let Me=null,w=null;const H=oe.tplink;if(H?.enabled||H?.minutes){const K=[];if(H.enabled&&(Me=v("button.disp-toggle.timer-auto",{onclick:()=>{Ie("switch","toggle",{},H.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),K.push(Me)),H.minutes){w=v("span.timer-mins");const Z=ve=>()=>{const we=sn(H.minutes),Ee=we?.attributes||{},Fe=Math.min(Ee.max??1440,Math.max(Ee.min??1,(Number(we?.state)||0)+ve));Ie("number","set_value",{value:Fe},H.minutes)};K.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:Z(-15)},Te("minus",16,2.4)),w,v("button.round",{"aria-label":"15 minutes more",onclick:Z(15)},Te("plus",16,2.4))))}De.push(...K)}if(oe.countdown){const K=()=>sn(oe.countdown),Z=()=>({s:1,sec:1,min:60,h:3600})[K()?.attributes?.unit_of_measurement]||1,ve=we=>()=>{Ie("number","set_value",{value:Math.round(we/Z())},oe.countdown)};De.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:ve(1800)},"30 min"),v("button.pill",{onclick:ve(3600)},"1 h"),v("button.pill",{onclick:ve(2*3600)},"2 h"),v("button.pill",{onclick:ve(0)},"Cancel")))}for(const K of oe.autos)De.push(v("p.timer-note",`“${K.name}” switches it off ${$l(K.delay)} after it comes on.`));const Q=v("div.timer-box",...De);return{el:Q,update(){const K=d.get(k);if(Q.classList.toggle("running",!!K),K)ue.replaceChildren("Turns off in ",v("b",Zy(K.left)),v("span.timer-how",` · ${K.how}`)),Ne.style.width=`${Math.max(0,Math.min(100,K.left/K.total*100))}%`;else{const Z=H?.enabled?sn(H.enabled)?.state==="on":!!H,ve=Number(sn(H?.minutes)?.state);ue.replaceChildren(H&&Z&&ve>0?`Auto-off ${$l(ve*60)} after it comes on`:oe.autos.length?"Switched off by an automation after a while":H&&!Z?"Auto-off is off":"No timer running"),Ne.style.width="0%"}if(Me?.classList.toggle("on",sn(H.enabled)?.state==="on"),w){const Z=Number(sn(H.minutes)?.state);w.textContent=Number.isFinite(Z)?`after ${$l(Z*60)}`:"—"}}}}function os(k,oe=null){const ue=oe?{...t.lightCfg.get(k),name:oe.name,capabilities:oe.caps}:t.lightCfg.get(k),Ne=oe?oe.s:()=>r.lights[k],Ie=oe?oe.set:Se=>t.setLight(k,Se),De=ue.capabilities,Me=v("div.sheet-sub"),w=v("button.round.power",{"aria-label":"Power",onclick:()=>oe?oe.toggle():ut(k)},Te("power",21,2.2)),H=kt("%"),Q=[Je(ue.name,Me,w),v("div.readout",H.el)],K={};De.includes("brightness")&&(K.brightness=jo({min:5,max:100,value:Math.round(Ne().brightness*100),gradient:hf,detent:5,onInput:Se=>Ie({on:!0,brightness:Se/100})}),Q.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{Ie({on:!0,brightness:Ne().brightness-.1})}},Te("dim",18)),K.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{Ie({on:!0,brightness:Ne().brightness+.1})}},Te("bright",18)))));let Z=null;De.includes("temp")&&(Z=v("span"),K.temp=jo({min:2200,max:6500,step:100,value:Ne().temp,gradient:I2,compact:!0,detent:500,onInput:Se=>Ie({on:!0,temp:Se})}),Q.push(v("div.field-label",v("span","Colour temperature"),Z),v("div.slider-row",K.temp.el)));let ve=null;const we=oe?null:Hs(ue);we&&(ve=v("button.disp-toggle.follow",{onclick:()=>{ve.classList.toggle("on"),ls("input_boolean","toggle",{},we).catch(Se=>ct(Se.message||String(Se)))}},v("span.disp-knob"),v("span",v("b",ue.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),Q.push(ve));const Ee=oe?null:xs(k);Ee&&Q.push(Ee.el);let Fe=[],He=null,dt=null;return De.includes("color")?(dt=v("span"),He=$M({value:Ne().color,onInput:Se=>Ie({on:!0,color:Se})}),Fe=df.map(Se=>v("button.swatch",{"aria-label":`Colour ${Se}`,vars:{"--sw":Se},onclick:()=>{Ie({on:!0,color:Se})}})),Q.push(v("div.field-label",v("span","Colour"),dt),He.el,v("div.swatches",Fe))):Q.push(v("div.sheet-note",Te(ue.type,20),`${u.get(ue.room)} · drag across a light tile to dim it, or ${$n?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:Q,live:!!ve,update(){const Se=Ne();w.classList.toggle("on",Se.on),ve&&ve.classList.toggle("on",sn(we)?.state==="on"),Ee?.update(),oe?Me.replaceChildren(...oe.sub()):Me.replaceChildren(u.get(ue.room)," · ",v("b",Se.on?"On":"Off")),H.set(De.includes("brightness")?Math.round(Se.brightness*100):Se.on?100:0,!Se.on),K.brightness?.set(Math.round(Se.brightness*100)),K.temp?.set(Se.temp),Z&&(Z.textContent=Se.color?"—":`${Se.temp} K`),Fe.forEach((ke,mt)=>ke.classList.toggle("selected",Se.color?.toLowerCase()===df[mt])),He?.set(Se.color),dt&&(dt.textContent=Se.color?Se.color.toUpperCase():"White")}}}function rs(){R.classList.remove("show")}function zi(k){if(!k){rs();return}let oe,ue,Ne,Ie;if(k.kind==="light"){const De=t.lightCfg.get(k.id),Me=r.lights[k.id];oe=De.name,ue=lc(De,Me),Ne=Me.on,Ie=ac(Ta(Me,Rs))}else if(k.kind==="group"){const De=b.get(k.id);if(!De){rs();return}const Me=De.members.filter(w=>r.lights[w]?.on).length;oe=De.name,ue=`${Me}/${De.members.length} on · hold for controls`,Ne=Me>0,Ie=De.color||"#7fb0ff"}else{const De=t.acCfg.get(k.id),Me=r.acs[k.id];oe=De.name,ue=Me.on?`${Me.idle?"Idle":oc[Me.mode]} ${Me.target}°`:"Off",Ne=Me.on&&!Me.idle,Ie=Bn[Me.mode]}R.replaceChildren(v("i.dot"),oe,v("span",ue)),R.classList.toggle("on",Ne),R.style.setProperty("--dot",Ie),R.style.left=`${zn(k.x,70,Pt.clientWidth-70)}px`,R.style.top=`${Math.max(64,k.y)}px`,R.classList.add("show")}function xe(){if(a.sheet?.kind==="ac"){const ue=r.acs[a.sheet.id];return ue.on?ue.mode==="cool"||ue.mode==="heat"||ue.mode==="auto"?U2(ue.target,t.acCfg.get(a.sheet.id)):new Qe(Bn[ue.mode]).multiplyScalar(.38):rc.clone().multiplyScalar(.8)}const k=new Qe(0,0,0);let oe=0;for(const ue of e.lights){const Ne=r.lights[ue.id];if(!Ne.on)continue;const Ie=ue.capabilities.includes("brightness")?Ne.brightness:1;Ta(Ne,Rs),k.r+=Rs.r*Ie,k.g+=Rs.g*Ie,k.b+=Rs.b*Ie,oe+=Ie}return oe?(k.multiplyScalar(.42/oe),rc.clone().lerp(k,zn(oe/3.5,.25,.8))):rc.clone()}function tn(){const k=c.map(w=>r.lights[w.id]),oe=k.filter(w=>w.on).length,ue=Object.values(r.acs).filter(w=>w.on),Ne=oe>0||ue.length>0;B.replaceChildren(v("span.hs-count",v("span.live",{style:Ne?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",oe?`${oe} of ${k.length}`:"No")),v("span.hs-label",`lights on${ue.length?` · AC ${ue[0].target}°`:""}`)),S.classList.toggle("on",Ne);for(const[w,H]of un)H.classList.toggle("active",t.sceneActive(w));for(const[w,{b:H,count:Q}]of ie){H.classList.toggle("active",a.room===w);const K=c.filter(Z=>(w==="all"||Z.room===w)&&r.lights[Z.id].on).length;Q.textContent=K,Q.classList.toggle("zero",K===0||w==="all")}for(const[w,{b:H,count:Q}]of wt){H.classList.toggle("active",a.level===w),H.setAttribute("aria-pressed",String(a.level===w));const K=c.filter(Z=>Z.level===w&&r.lights[Z.id].on).length;Q.textContent=K,Q.classList.toggle("zero",K===0)}const Ie=c.filter(ze),De=Ie.filter(w=>r.lights[w.id].on).length;Y.replaceChildren(v("b",a.room==="all"?"Whole home":u.get(a.room)),` · ${De} of ${Ie.length} on`);for(const w of Ue.values())w.update();for(const w of f)w();We?.update();const Me=ac(xe());Pt.style.setProperty("--mood",Me)}return t.on(()=>tn()),window.addEventListener("keydown",k=>{k.key==="Escape"&&!it()&&s(null,"escape")}),Be(),tn(),{canvas:C,card:Pt,attach(k){l=k,Pt.classList.remove("booting"),Le(k.level),T()},setTimerSources(k){h=k;for(const oe of k.keys())Ue.get(oe)?.update()},setTimers(k){const oe=new Set([...d.keys(),...k.keys()]);d=k;for(const ue of oe)Ue.get(ue)?.update();a.sheet?.kind==="light"&&(oe.has(a.sheet.id)||h.has(a.sheet.id))&&We?.update()},levelShown:Le,viewMoved(k){xt.classList.toggle("show",k)},showTooltip:zi,openSheet:ge,closeSheet:it,selectRoom:le,toggleLight:ut,get room(){return a.room},setNotch(k){Pt.style.setProperty("--notch-x",`${k}px`)},setAgentLive(k){ae.hidden=!k},relayout(){Pt.classList.remove("relayout"),Pt.offsetWidth,Pt.classList.add("relayout"),clearTimeout(Pt.relayoutTimer),Pt.relayoutTimer=setTimeout(()=>Pt.classList.remove("relayout"),600)},setGroups(k,oe){f.length=0,g=oe,b=new Map(k.map(ue=>[ue.id,ue])),Ce.replaceChildren(...k.map(ue=>{const Ne=v("span.group-dot",{style:{background:ue.color}}),Ie=v("span.group-n");let De=0,Me=!1;const w=v("button.group",{title:`${ue.name}: ${ue.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Me){Me=!1;return}const H=!ue.members.some(Q=>r.lights[Q]?.on);m(ue,H),oe.show(ue,!0),setTimeout(()=>oe.show(ue,!1),1600)},onpointerdown:()=>{Me=!1,De=setTimeout(()=>{Me=!0,ge({kind:"group",id:ue.id})},450)},onpointerup:()=>clearTimeout(De),onpointercancel:()=>clearTimeout(De),onpointerenter:()=>oe.show(ue,!0),onpointerleave:()=>{clearTimeout(De),a.sheet?.id!==ue.id&&oe.show(ue,!1)},oncontextmenu:H=>H.preventDefault()},Ne,v("span.group-name",ue.name),Ie);return f.push(()=>{const H=ue.members.filter(Q=>r.lights[Q]?.on).length;w.classList.toggle("on",H>0),Ie.textContent=`${H}/${ue.members.length}`}),w})),Ce.style.display=k.length?"":"none",tn()},confirmPower:pe,setKioskIcon(k){F.replaceChildren(Te(k?"minimize":"maximize",17))},choose(k,oe,ue,{onHover:Ne=()=>{}}={}){const Ie=Pt.getBoundingClientRect(),De=oe.x-Ie.left,Me=oe.y-Ie.top,w=k.length,H=w<=2?62:w<=4?74:88,Q=()=>{pt.classList.add("hidden"),pt.replaceChildren(),Ne(null)},K=k.slice(0,8).map((Z,ve)=>{const we=Z.kind==="ac"?t.acCfg.get(Z.id):t.lightCfg.get(Z.id),Ee=-Math.PI/2+ve*2*Math.PI/Math.min(w,8),Fe=Z.kind==="ac"?r.acs[Z.id]?.on:r.lights[Z.id]?.on,He=(we?.name||Z.id).length>16?`${(we?.name||Z.id).slice(0,15)}…`:we?.name||Z.id;return v(`button.ring-item${Fe?".on":""}`,{style:{left:`${De+Math.cos(Ee)*H}px`,top:`${Me+Math.sin(Ee)*H}px`},onclick:dt=>{dt.stopPropagation(),Q(),ue(Z)},onpointerenter:()=>Ne(Z),onpointerleave:()=>Ne(null)},v("span.ring-icon",Te(Z.kind==="ac"?we?.type==="thermostat"?"thermo":"ac":we?.type||"bulb",17)),v("span.ring-name",He))});pt.replaceChildren(v("div.ring-dot",{style:{left:`${De}px`,top:`${Me}px`}}),...K),pt.classList.remove("hidden"),pt.onpointerdown=Z=>{Z.target===pt&&Q()}},toast:ct,setSunMode:D,setWeather:I,anchorMenu:_t}}const _u=["sun","sofa","film","moon","door","bed","tv","sparkles"],xu=["north","south","east","west"],O2=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],ff=["id","name","room","type","pos","y","rot","length","capabilities","color"],pf=["id","name","room","wall","pos","y","min","max"];class Bp extends Error{}const gt=n=>{throw new Bp(n)},Ki=n=>typeof n=="number"&&Number.isFinite(n),Wa=n=>Array.isArray(n)&&n.length===2&&n.every(Ki),Ci=n=>Math.round(n*100)/100,or=(n,e)=>Object.fromEntries(Object.entries(n||{}).filter(([t])=>e.includes(t)));function F2(n){const e=structuredClone(n);for(const t of[e.lights||[],e.acs||[]])for(const i of t)if(lr.some(s=>i[s])){for(const s of lr)delete i[s];i.linked=!0}return e}function k2(n,e){for(const t of["lights","acs"]){const i=new Map((e[t]||[]).map(s=>[s.id,or(s,lr)]));for(const s of n[t]||[]){delete s.linked;for(const o of lr)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function Aa(n,e){(!n||typeof n!="object")&&gt(`${e}: a furniture item must be an object`),Fa.includes(n.type)||gt(`${e}: unknown furniture type "${n.type}". Use one of: ${Fa.join(", ")}`),Wa(n.pos)||gt(`${e}: "pos" must be [x, z] in metres (the centre of the piece)`);const t=or(n,O2);t.pos=t.pos.map(Ci),t.rot!=null&&(Ki(t.rot)||gt(`${e}: "rot" must be a number of degrees`),t.rot=Math.round(t.rot));for(const i of["width","height","depth"])t[i]!=null&&!(Ki(t[i])&&t[i]>.1&&t[i]<12)&&gt(`${e}: "${i}" must be metres between 0.1 and 12`);t.size!=null&&!(Wa(t.size)&&t.size.every(i=>i>.1&&i<15))&&gt(`${e}: "size" must be [width, depth] in metres`),t.color!=null&&!/^#[0-9a-f]{6}$/i.test(t.color)&&gt(`${e}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])t[i]!=null&&!(Number.isInteger(t[i])&&t[i]>=0&&t[i]<=12)&&gt(`${e}: "${i}" must be a whole number 0–12`);return t.upper!=null&&(t.upper=!!t.upper),t.rot===0&&delete t.rot,t}function rr(n,[e,t],i){const s=bu(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&e>=o.rect[0]-.01&&e<=o.rect[0]+o.rect[2]+.01&&t>=o.rect[1]-.01&&t<=o.rect[1]+o.rect[3]+.01)}const yu=(n,e)=>e?.level??bu(n)[0].id,cc=(n,e,t)=>yu(n,e)===yu(n,t);function Cs(n,e,t){const i=n.findIndex(s=>s.id===e);return i<0&&gt(`There is no ${t} with id "${e}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function mf(n,e){return Array.isArray(n)&&n.length===4&&n.every(Ki)&&n[2]>.3&&n[3]>.3||gt(`${e}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Ci)}function B2(n,e){(!Array.isArray(e)||!e.length)&&gt('"operations" must be a non-empty list');const t=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])t[c]=t[c]||[];const i=t.furniture.length,s=t.openings.length,o=new Set,r=new Set,a=[],l=[],u=(c,h)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&gt(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&gt(`${h}: furniture #${c.index} is already removed in this edit`),c.index);return e.forEach((c,h)=>{const d=`Operation ${h+1} (${c?.op})`;switch((!c||typeof c!="object")&&gt(`Operation ${h+1} must be an object`),c.op){case"set_home":{c.name!=null&&(t.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(Ki(c.outdoorTemp)||gt(`${d}: outdoorTemp must be a number`),t.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(Ki(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||gt(`${d}: wallHeight must be 1.8–6 m`),t.wallHeight=c.wallHeight),c.camera!=null&&(t.camera={...t.camera,...or(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&gt(`${d}: "id" must be a short word like "office"`),t.rooms.some(m=>m.id===c.id)&&gt(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!Ko.includes(c.floor)&&gt(`${d}: "floor" must be one of ${Ko.join(", ")}`);const f={id:c.id,name:String(c.name||c.id),rect:mf(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(f.level=String(c.level)),t.rooms.push(f),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const f=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&gt(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(t.levels)||!t.levels.length){t.levels=[{id:"ground",name:"Ground floor"}];for(const x of["rooms","furniture","openings"])for(const p of t[x])p.level??="ground"}let m=t.levels.find(x=>x.id===c.id);f&&m&&gt(`${d}: a floor "${c.id}" already exists`),!f&&!m&&gt(`${d}: there is no floor "${c.id}". Floors: ${t.levels.map(x=>x.id).join(", ")}`),f&&(m={id:c.id,name:String(c.name||c.id)},c.below?t.levels.unshift(m):t.levels.push(m)),c.name!=null&&(m.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(Ki(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||gt(`${d}: wallHeight must be 1.8–6 m`),m.wallHeight=c.wallHeight),l.push(`${f?"added":"changed"} floor ${m.name}`);break}case"update_room":{const f=t.rooms[Cs(t.rooms,c.id,"room")];if(c.name!=null&&(f.name=String(c.name)),c.rect!=null){const m=mf(c.rect,d),[x,p]=[m[0]-f.rect[0],m[1]-f.rect[1]];if(c.moveContents!==!1&&(x||p)){const g=b=>rr({rooms:[f]},b);for(const b of t.furniture)cc(t,b,f)&&g(b.pos)&&(b.pos=[Ci(b.pos[0]+x),Ci(b.pos[1]+p)]);for(const b of[...t.lights,...t.acs])b.room===f.id&&(b.pos=[Ci(b.pos[0]+x),Ci(b.pos[1]+p)])}f.rect=m}c.floor!=null&&(Ko.includes(c.floor)||gt(`${d}: "floor" must be one of ${Ko.join(", ")}`),f.floor=c.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=Cs(t.rooms,c.id,"room");[...t.lights,...t.acs].filter(p=>p.room===c.id).some(Yn)&&gt(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const x=t.rooms[f];t.furniture.forEach((p,g)=>{g<i&&cc(t,p,x)&&rr({rooms:[x]},p.pos)&&o.add(g)}),t.lights=t.lights.filter(p=>p.room!==c.id),t.acs=t.acs.filter(p=>p.room!==c.id),t.rooms.splice(f,1),l.push(`removed room ${x.name}`);break}case"furnish_room":{const f=t.rooms[Cs(t.rooms,c.room,"room")];Array.isArray(c.items)||gt(`${d}: "items" must be a list of furniture`),t.furniture.forEach((m,x)=>{x<i&&Array.isArray(m.pos)&&cc(t,m,f)&&rr({rooms:[f]},m.pos)?.id===f.id&&o.add(x)}),c.items.forEach((m,x)=>a.push(Aa(f.level&&!m?.level?{...m,level:f.level}:m,`${d}, item ${x+1}`))),l.push(`refurnished ${f.name} (${c.items.length} pieces)`);break}case"add_furniture":{const f=c.items||[c.item];f.forEach((m,x)=>a.push(Aa(m,`${d}, item ${x+1}`))),l.push(`added ${f.map(m=>m.type).join(", ")}`);break}case"update_furniture":{const f=u(c,d);t.furniture[f]=Aa({...t.furniture[f],...c.set||{}},d),l.push(`changed ${t.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=u(c,d);o.add(f),l.push(`removed ${t.furniture[f].type} #${f}`);break}case"add_opening":{const f=c.type||"door";["door","window","open"].includes(f)||gt(`${d}: "type" must be door, window or open`),(!Wa(c.from)||!Wa(c.to))&&gt(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&gt(`${d}: an opening must be horizontal or vertical`);const m={type:f,from:c.from.map(Ci),to:c.to.map(Ci)};c.level!=null&&(m.level=String(c.level)),f==="window"&&(Ki(c.sill)&&(m.sill=c.sill),Ki(c.head)&&(m.head=c.head)),t.openings.push(m),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&gt(`${d}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${t.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const f=c.op==="add_light",m=f?t.lights:t.acs,x=or(c,f?ff:pf);(typeof x.id!="string"||!x.id)&&gt(`${d}: "id" is required, e.g. "living.reading"`),[...t.lights,...t.acs].some(p=>p.id===x.id)&&gt(`${d}: id "${x.id}" is taken`),f&&!xc.includes(x.type)&&gt(`${d}: "type" must be one of ${xc.join(", ")}`),!f&&!xu.includes(x.wall)&&gt(`${d}: "wall" must be one of ${xu.join(", ")}`),m.push(x),l.push(`added ${f?"light":"AC"} ${x.name||x.id}`);break}case"update_light":case"update_ac":{const f=c.op==="update_light",m=f?t.lights:t.acs,x=Cs(m,c.id,f?"light":"AC"),p=or(c.set,(f?ff:pf).filter(g=>g!=="id"));(lr.some(g=>c.set?.[g])||c.set?.linked!=null)&&gt(`${d}: links to real devices are made in the editor, not here`),Object.assign(m[x],p),l.push(`changed ${m[x].name||m[x].id}`);break}case"remove_light":case"remove_ac":{const f=c.op==="remove_light",m=f?t.lights:t.acs,x=Cs(m,c.id,f?"light":"AC");Yn(m[x])&&gt(`${d}: "${m[x].name}" is a real device; unlink it in the editor before removing it`);const[p]=m.splice(x,1);for(const g of t.scenes)delete g[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=c.op==="add_scene",m=f?c:{...t.scenes[Cs(t.scenes,c.id,"scene")],...c.set||{}};f&&t.scenes.some(p=>p.id===c.id)&&gt(`${d}: a scene "${c.id}" already exists`),(typeof m.id!="string"||!m.id)&&gt(`${d}: "id" is required`),m.icon!=null&&!_u.includes(m.icon)&&gt(`${d}: "icon" must be one of ${_u.join(", ")}`);const x={id:m.id,name:String(m.name||m.id),icon:m.icon||"sparkles",lights:m.lights||{},acs:m.acs||{}};for(const[p,g]of Object.entries(x.lights))p!=="*"&&!t.lights.some(b=>b.id===p)&&gt(`${d}: unknown light "${p}"`),g.brightness!=null&&!(g.brightness>0&&g.brightness<=1)&&gt(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(x.acs))p!=="*"&&!t.acs.some(g=>g.id===p)&&gt(`${d}: unknown AC "${p}"`);f?t.scenes.push(x):t.scenes[t.scenes.findIndex(p=>p.id===c.id)]=x,l.push(`${f?"added":"changed"} scene ${x.name}`);break}case"remove_scene":{const f=Cs(t.scenes,c.id,"scene");l.push(`removed scene ${t.scenes[f].name}`),t.scenes.splice(f,1);break}default:gt(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),t.furniture=t.furniture.filter((c,h)=>!o.has(h)).concat(a),t.openings=t.openings.filter((c,h)=>!r.has(h)),{plan:t,changes:l,warnings:zp(t)}}function zp(n){try{Eu(structuredClone(n))}catch(t){gt(t.message)}const e=[];n.furniture.forEach((t,i)=>{Fa.includes(t.type)||gt(`Furniture #${i} has unknown type "${t.type}"`),rr(n,t.pos,yu(n,t))||e.push(`furniture #${i} (${t.type}) stands outside every room of its floor`)});for(const t of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===t.room);i&&rr({rooms:[i]},t.pos)?.id!==i.id&&e.push(`${t.name||t.id} is outside its room "${i.name}"`)}return e}function z2(n,e){(!e||typeof e!="object"||!Array.isArray(e.rooms))&&gt('"plan" must be a floor plan object with a "rooms" list');const t=k2(structuredClone(e),n);t.furniture=(t.furniture||[]).map((s,o)=>Aa(s,`Furniture #${o}`)),n.version!=null&&t.version==null&&(t.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Yn(s)&&![...t.lights||[],...t.acs||[]].some(o=>o.id===s.id));return i.length&&gt(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:t,warnings:zp(t)}}const H2={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function uc(){return Fa.map(n=>{const[e,t]=Wy({type:n});return{type:n,footprint:[Ci(e),Ci(t)],about:H2[n]||n}})}const qo={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Yo={warm:2700,neutral:4e3,cool:6500},ga=(n,e,t)=>Math.min(t,Math.max(e,n)),gf=n=>`${Math.round(n*100)}%`;class Mu extends Error{}const Dn=n=>{throw new Mu(n)};function G2({store:n,config:e,raw:t,render:i,onAction:s}){const{state:o}=n,r=new Map(e.rooms.map(E=>[E.id,E.name]));function a(E){const N=E.capabilities;return N.length?[N.includes("brightness")&&"dims",N.includes("temp")&&"white temperature",N.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(E,N=o.lights[E.id]){if(!N.on)return"off";const A=["on"];return E.capabilities.includes("brightness")&&A.push(gf(N.brightness)),N.color&&E.capabilities.includes("color")?A.push(`colour ${N.color}`):E.capabilities.includes("temp")&&A.push(`${N.temp} K`),A.join(", ")}function u(E,N=o.acs[E.id]){const A=`room ${N.roomTemp.toFixed(1)}°C`;return N.on?`on, ${N.mode}, target ${N.target}°C, fan ${N.fan} (${A})`:`off (${A})`}const c=E=>({id:E.id,name:E.name,room:E.room,type:E.type,abilities:E.capabilities,real:Yn(E),...o.lights[E.id],brightness:Math.round(o.lights[E.id].brightness*100)}),h=E=>({id:E.id,name:E.name,room:E.room,real:Yn(E),min:E.min,max:E.max,modes:n.acFeatures(E.id).modes,fans:n.acFeatures(E.id).fans,on:o.acs[E.id].on,target:o.acs[E.id].target,mode:o.acs[E.id].mode,fan:o.acs[E.id].fan,roomTemp:o.acs[E.id].roomTemp});function d(){const E=e.lights.filter(I=>o.lights[I.id].on).length,N=e.acs.filter(I=>o.acs[I.id].on).length,A=e.scenes.find(I=>I.id===o.scene),U=[`Home "${e.name}": ${e.rooms.length} rooms, ${e.lights.length} lights (${E} on), ${e.acs.length} air conditioners (${N} running).${A?` Active scene: ${A.name}.`:""}`];for(const I of e.rooms){const ne=e.lights.filter(fe=>fe.room===I.id),ae=e.acs.filter(fe=>fe.room===I.id);if(!ne.length&&!ae.length){U.push("",`${I.name} [${I.id}] — no devices`);continue}U.push("",`${I.name} [${I.id}]`);for(const fe of ne)U.push(`  • ${fe.name} [${fe.id}] — light (${fe.type}; ${a(fe)}): ${l(fe)}`);for(const fe of ae)U.push(`  • ${fe.name} [${fe.id}] — air conditioner (${fe.min}–${fe.max}°C): ${u(fe)}`)}return e.scenes.length&&U.push("",`Scenes: ${e.scenes.map(I=>`${I.name} [${I.id}]`).join(", ")}`),U.join(`
`)}function f(){return{home:e.name,scene:o.scene,rooms:e.rooms.map(E=>({id:E.id,name:E.name,lights:e.lights.filter(N=>N.room===E.id).map(c),acs:e.acs.filter(N=>N.room===E.id).map(h)})),scenes:e.scenes.map(E=>({id:E.id,name:E.name}))}}const m=E=>String(E).toLowerCase().replace(/[\s_-]+/g," ").trim();function x(E,N,A){E==null&&Dn(`Say which ${A} to change: ids, room ids, names, or "all".`);const U=Array.isArray(E)?E:[E];U.length||Dn(`The list of ${A} is empty.`);const I=new Set;for(const ne of U){const ae=m(ne);if(ae==="all"||ae==="*"||ae==="everything"){for(const te of N)I.add(te);continue}const fe=N.find(te=>te.id===ne);if(fe){I.add(fe);continue}const Ce=e.rooms.find(te=>te.id===ne||m(te.name)===ae);if(Ce){const te=N.filter(Ae=>Ae.room===Ce.id);te.length||Dn(`${Ce.name} has no ${A}.`);for(const Ae of te)I.add(Ae);continue}const Ye=N.filter(te=>m(te.name)===ae||m(`${r.get(te.room)} ${te.name}`)===ae);if(Ye.length===1){I.add(Ye[0]);continue}const Y=N.filter(te=>m(`${r.get(te.room)} ${te.name} ${te.id}`).includes(ae));if((Ye.length>1||Y.length>1)&&Dn(`"${ne}" matches several ${A}: ${(Ye.length>1?Ye:Y).map(te=>`${te.name} [${te.id}]`).join(", ")}. Use an id.`),Y.length===1){I.add(Y[0]);continue}Dn(`No ${A.replace(/s$/,"")} matches "${ne}". Known: ${N.map(te=>`${te.name} [${te.id}]`).join(", ")}.`)}return[...I]}function p(E){const N=m(E);if(qo[N])return qo[N];const A=String(E).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(A)?A.toLowerCase():(Dn(`Colour "${E}" is not understood. Use #rrggbb or one of ${Object.keys(qo).join(", ")}.`),null)}function g(E){const N=x(E.lights??E.targets??E.target,e.lights,"lights"),A=[],U=[];for(const I of N){const ne=I.capabilities,ae={};if(E.on!=null&&(ae.on=!!E.on),E.brightness!=null){const fe=Number(E.brightness);Number.isFinite(fe)||Dn('"brightness" is a percentage, 1–100.'),ne.includes("brightness")?(ae.brightness=ga(fe>1||fe===0?fe/100:fe,.05,1),ae.on??=!0):A.push(`${I.name} cannot dim.`)}E.white!=null&&E.color_temperature==null&&(E.color_temperature=Yo[m(E.white)]??Dn('"white" is warm, neutral or cool.')),E.color_temperature!=null&&(ne.includes("temp")?(ae.temp=ga(Number(E.color_temperature),2200,6500),ae.color=null,ae.on??=!0):A.push(`${I.name} has no adjustable white.`)),E.color!=null&&(ne.includes("color")?(ae.color=p(E.color),ae.on??=!0):A.push(`${I.name} cannot change colour.`)),E.toggle&&(ae.on=!o.lights[I.id].on),Object.keys(ae).length&&(n.setLight(I.id,ae),U.push(I))}return!U.length&&!A.length&&Dn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:U,notes:A}}function b(E){const N=x(E.acs??E.targets??E.target,e.acs,"air conditioners"),A=[],U=[];for(const I of N){const ne=n.acFeatures(I.id),ae={};if(E.temperature!=null){const fe=Math.round(Number(E.temperature));Number.isFinite(fe)||Dn('"temperature" is in °C.'),(fe<I.min||fe>I.max)&&A.push(`${I.name} goes from ${I.min} to ${I.max}°C; set to ${ga(fe,I.min,I.max)}.`),ae.target=ga(fe,I.min,I.max)}E.mode!=null&&(ne.modes.includes(E.mode)||Dn(`${I.name} modes: ${ne.modes.join(", ")}.`),ae.mode=E.mode),E.fan!=null&&(ne.fans.includes(E.fan)||Dn(`${I.name} fan speeds: ${ne.fans.join(", ")}.`),ae.fan=E.fan),E.on!=null?ae.on=!!E.on:Object.keys(ae).length&&(ae.on=!0),Object.keys(ae).length&&(n.setAC(I.id,ae),U.push(I))}return U.length||Dn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:U,notes:A}}function P(E){const N=m(E.scene??""),A=e.scenes.find(U=>U.id===E.scene||m(U.name)===N);return A||Dn(`No scene "${E.scene}". Scenes: ${e.scenes.map(U=>`${U.name} [${U.id}]`).join(", ")||"none"}.`),n.applyScene(A.id),A}function y(E,N,A){return[...E.map(I=>A==="light"?`${r.get(I.room)} · ${I.name}: ${l(I)}`:`${r.get(I.room)} · ${I.name}: ${u(I)}`),...N].join(`
`)}function C(E,N){const A=E.map(ne=>ne.name),U=A.length>3?`${A.length} ${N==="light"?"lights":"ACs"}`:A.join(", ");if(N==="light"){const ne=E.filter(Ye=>o.lights[Ye.id].on).length,ae=ne===E.length?"On":ne===0?"Off":"Set",fe=o.lights[E[0].id],Ce=E.length===1&&fe.on&&E[0].capabilities.includes("brightness")?` · ${gf(fe.brightness)}`:"";return`${ae}: ${U}${Ce}`}const I=o.acs[E[0].id];return I.on?`${U} → ${I.target}° ${I.mode}`:`Off: ${U}`}const R={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},B={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:uc().map(E=>E.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},S=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:R,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Yo)},color:{type:"string",description:`#rrggbb or ${Object.keys(qo).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const{changed:N,notes:A}=g(E);return{text:y(N,A,"light")||A.join(`
`),summary:N.length?C(N,"light"):A[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...R,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Cf},fan:{type:"string",enum:Rf}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const{changed:N,notes:A}=b(E);return{text:y(N,A,"ac"),summary:C(N,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const N=P(E),A=e.lights.filter(U=>o.lights[U.id].on);return{text:`Scene "${N.name}" is on. Lights on now: ${A.map(U=>`${U.name} (${l(U)})`).join(", ")||"none"}.`,summary:`Scene · ${N.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const E=F2(t),N=(E.furniture||[]).map((A,U)=>({index:U,...A}));return{text:`${vf}

Furniture catalogue (type — default [width, depth] in m — notes):
`+uc().map(A=>`  ${A.type} — [${A.footprint.join(", ")}] — ${A.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...E,furniture:N},null,1)}`,data:{plan:{...E,furniture:N},catalogue:uc()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:Ko,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:B},item:B,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${xc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:xu},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:_u},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(E){const{plan:N,changes:A,warnings:U}=B2(t,E.operations);return{text:`Saved: ${A.join("; ")}. The 3D model on the user's screen is updating now.`+(U.length?`
Check: ${U.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:E.note||V2(A.join(", ")),savePlan:N}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(E){const N=typeof E.plan=="string"?JSON.parse(E.plan):E.plan;for(const I of N?.furniture||[])delete I.index;const{plan:A,warnings:U}=z2(t,N);return{text:"Saved. The 3D model on the user's screen is updating now."+(U.length?`
Check: ${U.join("; ")}.`:""),summary:E.note||"Replaced the floor plan",savePlan:A}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(E){E.room&&!e.rooms.some(I=>I.id===E.room)&&Dn(`No room "${E.room}".`);const N=await i?.(E.room||null);N||Dn("The 3D view cannot draw right now.");const[A,U]=N.split(",");return{image:{data:U,mimeType:A.slice(5).split(";")[0]},text:`The 3D model${E.room?` of ${r.get(E.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],_=(E,N)=>E.group==="read"||E.group==="control"&&N?.control!==!1||E.group==="edit"&&N?.edit!==!1;function M(E){return S.filter(N=>_(N,E)).map(({name:N,title:A,description:U,inputSchema:I,annotations:ne})=>({name:N,title:A,description:U,inputSchema:I,annotations:ne}))}async function F(E,N,A,U){const I=S.find(ne=>ne.name===E);if(!I)return O(`Unknown tool "${E}". Tools: ${M(A).map(ne=>ne.name).join(", ")}.`,`Unknown tool ${E}`);if(!_(I,A))return O(`The owner of this home has not allowed ${I.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${I.title}`);try{const ne=await I.run(N||{});I.group==="control"&&s?.({client:U,summary:ne.summary});const ae=[];ne.image&&ae.push({type:"image",...ne.image}),ae.push({type:"text",text:ne.text});const fe={content:ae,isError:!1,summary:ne.summary,quiet:ne.quiet||!1};return ne.data&&(fe.structuredContent=ne.data),ne.savePlan&&(fe.savePlan=ne.savePlan),ne.undo&&(fe.undo=!0),fe}catch(ne){return!(ne instanceof Mu)&&!(ne instanceof Bp)&&!(ne instanceof SyntaxError)&&console.error(ne),O(ne.message,`${I.title} failed: ${ne.message.length>80?`${ne.message.slice(0,78)}…`:ne.message}`)}}function O(E,N){return{content:[{type:"text",text:`Error: ${E}`}],isError:!0,summary:N}}function W(E,N,A,U){const[I,ne,ae,fe]=E,Ce=(Y,te)=>({text:`${Y}

${V(N)}`,summary:te,ok:!0}),Ye=(Y,te=400)=>({text:`Not done: ${Y}

The guide with every link: ${N}`,status:te,ok:!1,summary:`Link refused: ${Y}`});try{if(I==="state"||!I)return{text:`${d()}

${V(N)}`,summary:"Looked at the home",ok:!0};if(A?.control===!1)return Ye("the owner has not allowed controlling devices through this link.",403);let Y;if(I==="light"){const te={lights:[ne]};if(ae==="on"||ae==="off")te.on=ae==="on";else if(ae==="toggle")te.toggle=!0;else if(ae==="brightness")te.brightness=Number(fe);else if(Yo[ae])te.color_temperature=Yo[ae];else if(ae==="kelvin")te.color_temperature=Number(fe);else if(ae==="color")te.color=fe;else return Ye(`unknown light action "${ae}".`);return Y=g(te),s?.({client:U,summary:C(Y.changed,"light")}),Ce(`Done.
${y(Y.changed,Y.notes,"light")}`,C(Y.changed,"light"))}if(I==="ac"){const te={acs:[ne]};if(ae==="on"||ae==="off")te.on=ae==="on";else if(ae==="temp")te.temperature=Number(fe);else if(ae==="mode")te.mode=fe;else if(ae==="fan")te.fan=fe;else return Ye(`unknown AC action "${ae}".`);return Y=b(te),s?.({client:U,summary:C(Y.changed,"ac")}),Ce(`Done.
${y(Y.changed,Y.notes,"ac")}`,C(Y.changed,"ac"))}if(I==="scene"){const te=P({scene:ne});return s?.({client:U,summary:`Scene · ${te.name}`}),Ce(`Done. Scene "${te.name}" is on.`,`Scene · ${te.name}`)}if(I==="room"||I==="all"){const te=I==="room"?ne:"all",[Ae,Ze]=I==="room"?[ae,fe]:[ne,ae];if(I==="all"&&Ae==="off"){n.setAllLights(!1);for(const Oe of e.acs)n.setAC(Oe.id,{on:!1});return s?.({client:U,summary:"Everything off"}),Ce("Done. Every light and air conditioner is off.","Everything off")}if(Ae==="lights"&&(Ze==="on"||Ze==="off")){Y=g({lights:[te],on:Ze==="on"});const Oe=`${Ze==="on"?"On":"Off"}: ${te==="all"?"all lights":`${r.get(te)||te} lights`}`;return s?.({client:U,summary:Oe}),Ce(`Done.
${y(Y.changed,Y.notes,"light")}`,Oe)}if(Ae==="acs"&&(Ze==="on"||Ze==="off")){Y=b({acs:[te],on:Ze==="on"});const Oe=`${Ze==="on"?"On":"Off"}: ${te==="all"?"all ACs":`${r.get(te)||te} ACs`}`;return s?.({client:U,summary:Oe}),Ce(`Done.
${y(Y.changed,Y.notes,"ac")}`,Oe)}}return Ye(`"${E.join("/")}" is not an action link.`,404)}catch(Y){return Y instanceof Mu||console.error(Y),Ye(Y.message)}}const V=E=>`The home now:
${d()}

All actions: ${E}`;function D(E){const N=[E?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",E?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${N.length?` and ${N.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(E?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function z(E,N){const A=N?.control!==!1,U=N?.edit!==!1,I=[];if(I.push(`# House Control — ${e.name}`,""),I.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),I.push("## Rules",""),I.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),I.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),I.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),I.push("- Air conditioners may be infrared: the state below is what was last sent to them."),A||I.push("- The owner made this link read-only for devices: you can look, but not switch anything."),I.push(""),I.push("## How to act",""),I.push("Use the first of these that you can:",""),I.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${E}/mcp\` (Streamable HTTP, no sign-in). Tools: ${M(N).map(ne=>ne.name).join(", ")}.`),I.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${E}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${E}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${E}/api/tools\`; OpenAPI: \`${E}/openapi.json\`.`),I.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${E}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),I.push(""),I.push("## The home right now","","```",d(),"```",""),I.push(`Fresh state at any time: ${E}/do/state`,""),A){I.push("## Action links",""),I.push("### Everything"),I.push(`- All lights on: ${E}/do/all/lights/on`),I.push(`- All lights off: ${E}/do/all/lights/off`),e.acs.length&&I.push(`- Every air conditioner off: ${E}/do/all/acs/off`),I.push(`- Everything off (lights and air conditioners): ${E}/do/all/off`);for(const ne of e.scenes)I.push(`- Scene "${ne.name}": ${E}/do/scene/${encodeURIComponent(ne.id)}`);for(const ne of e.rooms){const ae=e.lights.filter(Ce=>Ce.room===ne.id),fe=e.acs.filter(Ce=>Ce.room===ne.id);if(!(!ae.length&&!fe.length)){I.push("",`### ${ne.name}`),ae.length>1&&I.push(`- All ${ne.name} lights: on ${E}/do/room/${ne.id}/lights/on · off ${E}/do/room/${ne.id}/lights/off`);for(const Ce of ae){const Ye=`${E}/do/light/${encodeURIComponent(Ce.id)}`,Y=[`on ${Ye}/on`,`off ${Ye}/off`];if(Ce.capabilities.includes("brightness"))for(const te of[10,30,50,75,100])Y.push(`${te}% ${Ye}/brightness/${te}`);if(Ce.capabilities.includes("temp"))for(const te of Object.keys(Yo))Y.push(`${te} white ${Ye}/${te}`);if(Ce.capabilities.includes("color"))for(const te of Object.keys(qo))Y.push(`${te} ${Ye}/color/${te}`);I.push(`- ${Ce.name} [${l(Ce)}]: ${Y.join(" · ")}`)}for(const Ce of fe){const Ye=`${E}/do/ac/${encodeURIComponent(Ce.id)}`,Y=n.acFeatures(Ce.id),te=[];for(let Ae=Math.max(Ce.min,17);Ae<=Math.min(Ce.max,28);Ae++)te.push(`${Ae}° ${Ye}/temp/${Ae}`);I.push(`- ${Ce.name} [${u(Ce)}]: on ${Ye}/on · off ${Ye}/off`),I.push(`  - temperature (switches it on): ${te.join(" · ")}`),I.push(`  - mode: ${Y.modes.map(Ae=>`${Ae} ${Ye}/mode/${Ae}`).join(" · ")}`),I.push(`  - fan: ${Y.fans.map(Ae=>`${Ae} ${Ye}/fan/${Ae}`).join(" · ")}`)}}}I.push("")}if(U){I.push("## Changing the home itself (the 3D model)",""),I.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),I.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${E}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),I.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),I.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),I.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const ne=e.rooms[0]?.id||"living";I.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${ne}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),I.push(vf,"")}return I.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),I.join(`
`)}return{async handle(E){const{op:N,permissions:A,base:U,client:I}=E;switch(N){case"tools":return{tools:M(A)};case"call":return F(E.tool,E.arguments,A,I);case"guide":return{text:z(U,A)};case"instructions":return{text:D(A)};case"link":return W(E.path||[],U,A,I);default:return{error:`Unknown request ${N}`}}}}}const V2=n=>n.charAt(0).toUpperCase()+n.slice(1),vf=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,W2=720,_f=360,xf=480,$2=600;function X2(n,e,t,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(xf,Math.max(_f,n/2));return{kind:"split",start:n-s,end:n-s}}if(t&&t.width>0&&t.height>t.width)return{kind:"split",start:t.x,end:t.x+t.width};if(t&&t.height>0)return{kind:"table",start:t.y,end:t.y+t.height};if(n>=W2&&n>e*.8){const s=Math.min(xf,Math.max(_f,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=$2&&e>n?{kind:"stack",start:Math.round(e/2)}:{kind:"stack",start:null}}const q2=(n,e)=>n&&e&&n.kind===e.kind&&n.start===e.start&&n.end===e.end;function Y2(n,e,t){const{kind:i,id:s}=t;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:t.on??!n.state.lights[s].on});break;case"room":{const o=e.lights.filter(a=>a.room===s).map(a=>a.id),r=t.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(t.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:t.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(t.target)&&n.setAC(s,{target:t.target});break;default:return!1}return!0}const K2=900;let dc=0,yf=0;function Z2(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Mf(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function Sf(n,e){try{const t=e.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new t(e,{bubbles:!0}))}catch{}}const hc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function J2(){const n=Z2();if(n){for(const e of["pointerdown","pointermove","keydown"])window.addEventListener(e,t=>{const i=performance.now();if(Mf(n)){Sf(n,e),dc=i+K2,hc(t);return}if(i<dc){hc(t);return}e!=="pointermove"&&i-yf>1e3&&(yf=i,Sf(n,e))},{capture:!0,passive:!1});for(const e of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(e,t=>{(performance.now()<dc||Mf(n))&&hc(t)},{capture:!0,passive:!1})}}Ba();const fc=[62,50],xo=document.getElementById("app");$n&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const e=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));$n&&e&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${e}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function pc(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),e=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),e}function j2(n,e){const t=new URL(location.href);t.searchParams.set("mode",n),e&&t.searchParams.set("room",e),location.href=t.toString()}function Q2(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function ar(n,e){console.error(e),xo.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(e?.message||e)))),String(e?.message||e)}async function ew(){let n,e;try{e=await wu(),n=Eu(structuredClone(e))}catch(A){ar("Could not open this home",A);return}const t=L0(n);s0(n);const i=[...n.lights,...n.acs].some(Yn);if(!t.restored&&!i){const A=n.scenes.find(U=>U.id==="cozy")||n.scenes[1]||n.scenes[0];A&&t.applyScene(A.id),n.acs[0]&&t.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=N2(xo,n,t,{onFocus:A=>s?.focus(A),onSunMode:()=>f(),onMenu:(A,U)=>{if(U!=="escape"){if(U!=="agent")if(U==="scan")j2("scan",o.room!=="all"?o.room:null);else if(U==="kiosk"){const{on:I,ok:ne}=c2();o.setKioskIcon(I),o.toast(ne?I?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else U==="layout"?o.openSheet({kind:"display"}):Q2()}}});try{let A=function(I){if(I.kind==="ac"||I.kind==="group"){o.openSheet({kind:I.kind,id:I.id});return}const ne=t.lightCfg.get(I.id);if(ne.dumb||ne.plate&&!Yn(ne)){U(I);return}o.openSheet({kind:"light",id:I.id})},U=function(I){if(I)if(I.kind==="light"){const ne=t.lightCfg.get(I.id);if(!n.explainSwitches&&(ne.dumb||ne.plate&&!Yn(ne))){const ae=ne.dumb&&ne.poweredBy?t.lightCfg.get(ne.poweredBy):null,fe=ae?ae.id:I.id;o.confirmPower(t.lightCfg.get(fe),!t.state.lights[fe]?.on,()=>{t.toggleLight(fe);for(const Ce of n.lights)Ce.poweredBy===fe&&s.highlight(Ce.id,2)});return}if(ne.dumb){const ae=ne.poweredBy&&t.lightCfg.get(ne.poweredBy);ae&&s.highlight(ae.id),o.toast(ae?`${ne.name} is powered by ${ae.name}${Yn(ae)?"":" (a plain switch)"}`:`${ne.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(ne.plate&&!Yn(ne)){s.highlight(ne.id,2);const ae=n.lights.filter(fe=>fe.poweredBy===ne.id).map(fe=>fe.name);o.toast(`${ne.name} is a plain switch${ae.length?` for ${ae.join(", ")}`:""}`);for(const fe of n.lights)fe.poweredBy===ne.id&&s.highlight(fe.id,2);return}o.confirmPower(ne,!t.state.lights[I.id].on,()=>{t.toggleLight(I.id);for(const ae of n.lights)ae.poweredBy===I.id&&s.highlight(ae.id,2)})}else I.kind==="ac"?o.openSheet(I):I.kind==="room"&&o.selectRoom(I.id)};s=Tp(o.canvas,n,t,{level:tw(n),onLevel(I){o.levelShown(I);try{localStorage.setItem(Hp(n),I)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:I=>{if(Qi.low||Qi.source==="pinned"||Ep())return;const ne=fu(hu.low);s?.setGraphics({...ne}),Ba(),o.toast(`Switched to Low power for smooth motion on this device (${I} fps). Display settings change it back.`)},onPick:I=>U(I),onAmbiguous:(I,ne,ae)=>o.choose(I,ne,fe=>ae==="hold"?A(fe):U(fe),{onHover:fe=>{fe?.kind==="light"&&s.highlight(fe.id,1.2)}}),onHold:I=>A(I)})}catch(A){ar("3D view failed to start",A);return}o.attach(s),u2(),p0(n,(A,U)=>s.setPresence(A,U));let r=new Map;Jy(n,{sources(A){o.setTimerSources(A);const U=new Map;for(const[I,ne]of A)U.set(ne.entity,[...U.get(ne.entity)||[],I]);r=new Map;for(const I of U.values()){const ne=I.filter(ae=>!n.lights.find(fe=>fe.id===ae)?.plate);for(const ae of ne.length?ne:I)r.set(ae,!0)}},tick(A){o.setTimers(A),s.setTimers(new Map([...A].filter(([U])=>r.has(U))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",u={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let c="auto";try{const A=localStorage.getItem(l);(A==="day"||A==="night")&&(c=A)}catch{}let h=null;function d(){a||(s.setSun(c==="auto"?h:u[c]),o.setSunMode(c))}function f(){c={auto:"day",day:"night",night:"auto"}[c];try{c==="auto"?localStorage.removeItem(l):localStorage.setItem(l,c)}catch{}d()}if(n.showWeather!==!1&&f0(A=>o.setWeather(A),{entity:n.weather||null}),a){const[A,U]=a.split(",").map(Number);s.setSun({azimuth:A,elevation:U})}else d0(A=>{h=A,c==="auto"&&s.setSun(A)}),d();const m=c0(n).map((A,U)=>({...A,color:ka[U%ka.length]}));m.length&&(s.setGroups(m),o.setGroups(m,{toggle:(A,U)=>u0(A.id,U).catch(I=>o.toast(`${A.name}: ${I.message||I}`)),show:(A,U)=>s.showGroup(A.id,U)}));const x=document.documentElement,[p,g,b,P]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let y=window.__HOUSE_BOOT__?.fold||(P?{x:p,y:g,width:b,height:P}:null),C=null,R=innerWidth>=600;function B(){if(!$n)return;const A=X2(innerWidth,innerHeight,y,Sp()),U=innerWidth>=600;if(C&&U&&!R&&s.intro(),R=U,q2(C,A))return;const I=C&&C.kind!==A.kind;C=A,x.classList.toggle("split",A.kind==="split"),x.classList.toggle("table",A.kind==="table");for(const[ne,ae]of[["--split-start",A.start],["--split-end",A.end]])ae==null?x.style.removeProperty(ne):x.style.setProperty(ne,`${Math.round(ae)}px`);I&&(o.relayout(),W())}ii.setFold=A=>{y=A||null,B()},window.addEventListener("house3d:layout",B),window.addEventListener("resize",B),B();const S=n.levels.length>1?44:0,_=n.hideRoomList===!0;x.classList.toggle("no-list",_);const M=n.scenesDock;x.dataset.dock=M;let F=0;function O(){let A=0;try{const U=window.frameElement;if(U){const I=window.parent.visualViewport?.height||window.parent.innerHeight;A=Math.max(0,Math.min(innerHeight*.5,Math.round(U.getBoundingClientRect().bottom-I)))}}catch{}A!==F&&(F=A,document.documentElement.style.setProperty("--frame-cut",`${A}px`),W())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(O)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(O)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(O),{capture:!0,passive:!0})}catch{}function W(){const A=$n?50+pc():fc[0],U=innerWidth<600;_&&U?s.setInsets(pc()+140,S+86+F):_&&M==="top"?s.setInsets(A+84,S):_&&M==="bottomRight"?s.setInsets(A,S+90):_?s.setInsets(A,S,M==="rail"?84:112):$n?s.setInsets(50+pc(),(C?.kind==="stack"?36:0)+S):s.setInsets(fc[0],fc[1]+S)}W(),O(),setTimeout(O,800),new ResizeObserver(()=>{O(),$n?W():s.resize()}).observe(o.canvas);const V=()=>{s.setRunning(!0),s.intro()},D=()=>{s.setRunning(!1)};if(ii.shown=V,ii.hidden=()=>{D(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},ii.setNotch=A=>o.setNotch(A),$n){let A=null;window.addEventListener("pointerdown",U=>{const I=C?.kind==="split"?C.end:0;A=U.clientX>=I&&U.clientX-I<28?{x:U.clientX,y:U.clientY}:null},!0),window.addEventListener("pointerup",U=>{const I=A&&U.clientX-A.x>56&&Math.abs(U.clientY-A.y)<80;A=null,I&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{A=null},!0)}ii.applyRemote=A=>t.applyRemote(A),t.onSettled=r0,a0(A=>t.applyRemote(A)),ii.adopt=A=>t.adopt(A),ii.share=()=>t.share(),ii.widget=A=>{t.source="Widget";try{for(const U of[].concat(A))Y2(t,n,U)}finally{t.source=null}},ii.openDevice=A=>{t.acCfg.has(A)?o.openSheet({kind:"ac",id:A}):t.lightCfg.has(A)?o.openSheet({kind:"light",id:A}):n.rooms.some(U=>U.id===A)&&(o.closeSheet(),o.selectRoom(A))};const z=G2({store:t,config:n,raw:e,render:A=>nw(n,t,A),onAction:({client:A,summary:U})=>{U&&o.toast(U,A||"AI")}});ii.agent=async A=>{t.source=A.client||"AI";try{return JSON.stringify(await z.handle(A))}finally{t.source=null}},ii.agentLive=A=>o.setAgentLive(!!A),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,ii.openAtLogin=A=>{},t.onDeviceError=(A,U)=>{const I=t.lightCfg.get(A)?.name||t.acCfg.get(A)?.name||A;o.toast(`${I}: ${U}`)};const E=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?D():E());for(const A of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(A,E,{passive:!0});const N=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");t.acCfg.has(N)?o.openSheet({kind:"ac",id:N}):t.lightCfg.has(N)&&o.openSheet({kind:"light",id:N}),V(),t.summary(),window.__house={store:t,world:s,panel:o,config:n}}const Hp=n=>`house.level:${n.name}`;function tw(n){try{return localStorage.getItem(Hp(n))}catch{return null}}async function nw(n,e,t){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=Tp(i,n,e,{onHover(){},onPick(){}}),o.setInsets(0,0),t&&o.focus({kind:"room",id:t}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}J2();const va=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";va==="editor"?(document.documentElement.classList.add("mode-editor"),Tr(()=>import("./editor-IQRHxR8V.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(xo)).catch(n=>ar("Editor failed to start",n))):va==="scan"?(document.documentElement.classList.add("mode-scan"),Tr(()=>import("./scan-BIdxAvre.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(xo)).catch(n=>ar("Scan page failed to start",n))):va==="agent"?Tr(()=>import("./console-CQGsLdJk.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(xo)).catch(n=>ar("AI Access failed to start",n)):va==="island"?(document.documentElement.classList.add("mode-island"),Tr(()=>import("./island-Dy9SSAU8.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(xo)).catch(n=>console.error(n))):ew();export{L0 as A,Ta as B,Qe as C,Fa as F,iw as L,Bn as M,Qi as Q,gd as R,sw as S,v0 as W,A0 as a,rw as b,Af as c,wu as d,bu as e,$n as f,qt as g,v as h,Te as i,Yn as j,Tp as k,E0 as l,Wy as m,Eu as n,x0 as o,zn as p,ii as q,y0 as r,w0 as s,aw as t,lw as u,PM as v,LM as w,Ko as x,xc as y,ow as z};

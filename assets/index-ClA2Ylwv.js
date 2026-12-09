const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-B1OtLdcb.js","./editor-CQM_qTBO.css","./scan-4L4Xvxdq.js","./scan-DrPONqNR.css","./console-CQCoZCnF.js","./console-keppEKOa.css","./island-Ie3yKrA1.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const g0="modulepreload",v0=function(n,t){return new URL(n,t).href},Rd={},Lr=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=r(e.map(c=>{if(c=v0(c,i),c in Rd)return;Rd[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const p=a[_];if(p.href===c&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":g0,h||(m.as="script"),m.crossOrigin="",m.href=c,u&&m.setAttribute("nonce",u),document.head.appendChild(m),h)return new Promise((_,p)=>{m.addEventListener("load",_),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},Ou="homeassistant";function qe(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Ea=(n,t,e)=>Math.min(e,Math.max(t,n)),_0=(n,t,e)=>"#"+[n,t,e].map(i=>Math.round(Ea(i,0,255)).toString(16).padStart(2,"0")).join(""),x0=n=>{const t=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!t)return null;const e=parseInt(t[1],16);return[e>>16&255,e>>8&255,e&255]},Qa=n=>!n||n.state==="unavailable"||n.state==="unknown";function Xf(n=[]){const t={};for(const[e,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(t[e]=s)}return t}const y0=["auto","low","medium","high","turbo"],M0={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function qf(n=[]){const t={};for(const[e,i]of Object.entries(M0)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(t[e]=s)}return t}function b0(n){if(Qa(n))return null;const t=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(t.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:Ea(s,.05,1)}:{on:!1}}const e={on:n.state==="on"};return n.state==="on"&&Number.isFinite(t.brightness)&&(e.brightness=Ea(t.brightness/255,.05,1)),t.color_mode==="color_temp"&&Number.isFinite(t.color_temp_kelvin)?(e.temp=Ea(t.color_temp_kelvin,2200,6500),e.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(t.color_mode)&&Array.isArray(t.rgb_color)&&(e.color=_0(...t.rgb_color)),e}function S0(n){if(Qa(n))return null;const t=n.attributes||{},e=Xf(t.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(t.hvac_action==="idle"||t.hvac_action==="off");const s=Object.entries(e).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(t.temperature)?i.target=t.temperature:Number.isFinite(t.target_temp_low)&&Number.isFinite(t.target_temp_high)&&(i.target=Math.round((t.target_temp_low+t.target_temp_high)/2)),Number.isFinite(t.current_temperature)&&(i.roomTemp=t.current_temperature);const o=qf(t.fan_modes),r=Object.entries(o).find(([,c])=>c===t.fan_mode)?.[0];r&&(i.fan=r);const a=t.swing_modes||[];t.swing_mode&&a.length&&(i.swing=t.swing_mode==="off"?"off":"swing");const l=t.preset_modes||[];l.includes("sleep")&&(i.sleep=t.preset_mode==="sleep"),l.includes("eco")&&(i.eco=t.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>e[c]),fans:y0.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function w0(n){if(Qa(n))return null;const t=Number(n.state);return Number.isFinite(t)?n.attributes?.unit_of_measurement==="°F"?(t-32)*5/9:t:null}const Pd="script.light_soft_fade",E0=.6;function T0([n,t,e]){const i=Math.max(n,t,e)/255,s=Math.min(n,t,e)/255,o=i-s,[r,a,l]=[n/255,t/255,e/255];let u=0;return o>0&&(u=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(u*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function A0(n,t,e,i){const s=t?.attributes||{},o={};if(e)o.hs=T0(e);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(t?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(t?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:t?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function C0(n,t,e,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(d,f={},m=o)=>[m,d,{...r,...f}];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player")return typeof t.on!="boolean"?[]:[a(t.on?"turn_on":"turn_off")];if(o==="cover")return t.on===!1?[a("close_cover")]:Number.isFinite(t.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(t.brightness*100)})]:t.on===!0||Number.isFinite(t.brightness)?[a("open_cover")]:[];if(o==="light"){if(t.on===!1)return[a("turn_off")];const d={};Number.isFinite(t.brightness)&&(d.brightness_pct=Math.round(t.brightness*100)),Number.isFinite(t.temp)&&(d.color_temp_kelvin=Math.round(t.temp));const f=x0(t.color);if(f&&(d.rgb_color=f),!Object.keys(d).length&&t.on!==!0)return[];const m=Object.keys(d).length&&s?.[Pd]?A0(t,i,f,e):null;return m?[["script","turn_on",{entity_id:Pd,variables:{lights:n,to:m,seconds:E0}}]]:[a("turn_on",d)]}if(o!=="climate")return[];const l=i?.attributes||{},u=Xf(l.hvac_modes),c=qf(l.fan_modes),h=[];if(t.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(t.on===!0||t.mode){const d=!i||i.state==="off",f=Number.isFinite(e?.roomTemp)&&Number.isFinite(e?.target)&&e.roomTemp<e.target?"heat":"cool",m=t.mode||(d?f:e?.mode)||f,_=u[m]||Object.values(u)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(t.target)&&h.push(a("set_temperature",{temperature:t.target})),t.fan&&c[t.fan]&&h.push(a("set_fan_mode",{fan_mode:c[t.fan]})),t.swing&&h.push(a("set_swing_mode",{swing_mode:t.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof t[d]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:t[d]?d:"none"}));return h}const or=new Map;function R0(n){or.clear();const t=e=>e?.service===Ou&&e.id?e.id:null;for(const e of n.lights)t(e.link)&&or.set(e.id,{kind:"light",entity:e.link.id});for(const e of n.acs)(t(e.link)||t(e.sensor))&&or.set(e.id,{kind:"ac",entity:t(e.link),sensor:t(e.sensor)})}async function P0({id:n,patch:t,state:e}){const i=or.get(n),s=qe();if(!i?.entity||!s)return;const o=C0(i.entity,t,e,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:u,...c}=l;await s.callService(r,a,c,{entity_id:u})}}const Yf=new Set,L0=n=>{Yf.add(n)};function D0(n,{interval:t=250}={}){const e=new Map;let i=!0;const s=()=>{const r=qe();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of or){const h=c.entity?r.states[c.entity]:null,d=c.sensor?r.states[c.sensor]:null,f=e.get(u);if(Yf.delete(u)||i||!f||f.s!==h||f.t!==d)if(e.set(u,{s:h,t:d}),c.kind==="light"){const p=b0(h);p&&(a.lights[u]=p,l=!0)}else{const p=h?S0(h):null,g=p?{...p.ac}:{},w=w0(d);w!=null&&(g.roomTemp=w),Object.keys(g).length&&(a.acs[u]=g,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,t);return()=>clearInterval(o)}function I0(){const n=qe();if(!n)return[];const t=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},e=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:Ou,id:i,name:a.friendly_name||i,room:t(i),online:!Qa(s)};if(r==="light"){const u=a.supported_color_modes||[],c=[];u.some(h=>h!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&c.push("color"),e.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))e.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const u=a.supported_features&4?["brightness"]:[];e.push({...l,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else r==="media_player"?e.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="climate"?e.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&e.push({...l,kind:"sensor",detail:"temperature sensor"})}return e.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const Sc="house3d-data";async function Kf(){const n=qe();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:Sc}))?.house3d_plan||null}catch{return null}}async function wc(n){const t=qe();if(!t?.callWS)throw new Error("Open this page from Home Assistant to save");if(!t.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let e=null;try{e=(await t.callWS({type:"lovelace/config",url_path:Sc}))?.house3d_plan||null}catch{}await t.callWS({type:"lovelace/config/save",url_path:Sc,config:{views:[],house3d_plan:n,house3d_plan_prev:e,saved:new Date().toISOString(),by:t.user?.name||null}})}function U0(n){const t=qe();if(!t)return[];const e=new Map;for(const o of n.lights)o.link?.service===Ou&&o.link.id&&e.set(o.link.id,[...e.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=t.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(t.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>e.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function N0(n,t){const e=qe();if(!e)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await e.callService(i,t?"turn_on":"turn_off",{},{entity_id:n})}function O0(n,{interval:t=5e3}={}){let e=null;const i=()=>{const o=qe()?.states?.["sun.sun"];!o||o===e||(e=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,t);return()=>clearInterval(s)}function Ld(){const n=qe()?.config||{},t=(n.location_name||"").trim();if(t&&!/^(home|my home|house)$/i.test(t))return t;const e=n.time_zone||"";return e.includes("/")?e.split("/").pop().replace(/_/g," "):""}function F0(n,{entity:t=null,interval:e=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const d=qe()?.states||{};return t&&d[t]?t:Object.keys(d).find(f=>f.startsWith("weather."))||null},l=()=>{const d=r&&qe()?.states?.[r];if(!d){n(null);return}if(d.state==="unavailable"||d.state==="unknown"){let _=null;try{_=JSON.parse(localStorage.getItem("house3d.lastWeather")||"null")}catch{}n(_&&Date.now()-_.at<12*36e5?{..._,stale:!0,city:Ld()}:null);return}const f=d.attributes||{},m={entity:r,condition:d.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:Ld()};try{localStorage.setItem("house3d.lastWeather",JSON.stringify({...m,at:Date.now()}))}catch{}n(m)},u=async()=>{const d=qe()?.connection;if(!(!d||!r||o))try{o=await d.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},c=()=>{const d=a();if(d!==r){r=d;try{o?.()}catch{}o=null,s=null,u()}const f=r&&qe()?.states?.[r];f!==i&&(i=f,l())};c();const h=setInterval(c,e);return()=>{clearInterval(h);try{o?.()}catch{}}}const nn=n=>qe()?.states?.[n]||null;function Dd(n){const t=qe();return t?.devices?.[t?.entities?.[n]?.device_id]?.model||""}async function Dr(n,t,e={}){const i=qe();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",t,e,{entity_id:n})}async function rs(n,t,e={},i=null){const s=qe();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,t,e,i?{entity_id:i}:void 0)}function k0(n,t,{interval:e=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=qe()?.states;if(l)for(const u of i){const c=l[u.distance];let h=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?h/=100:d==="mm"?h/=1e3:d==="ft"&&(h*=.3048);const f={present:o(l[u.presence]),moving:o(l[u.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[u.inBed])},m=JSON.stringify(f);s.get(u.id)!==m&&(s.set(u.id,m),t(u.id,f))}};r();const a=setInterval(r,e);return()=>clearInterval(a)}const Ec=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan"],B0=["switch","outlet"],z0=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],Bw=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],H0=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter"],G0=["curtain","shutter"],V0=n=>z0.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(t=>t==="color"||t==="temp"),W0=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},Id=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter"],$0={switch:1.2,outlet:.3},Ir={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},X0={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},q0={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},Ud={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function Y0([n,t],e=[],i=null){let s=null;for(const o of e){if(!(o.type in Ir)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??q0[o.type])+.04,a=X0[o.type]+.04,l=(o.rot||0)*Math.PI/180,u=n-o.pos[0],c=t-o.pos[1],h=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(d)>a/2)continue;const f=typeof Ir[o.type]=="function"?Ir[o.type](o):Ir[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function Nd([n,t],e,i=[]){const s=(l,u)=>e.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),o=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of e){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,h,d,f,[m,_],p]of u)for(let g=c+.1;g<=h-.1+1e-6;g+=a){const[w,R]=f==="x"?[g,d]:[d,g];if(s(w+m*.06,R+_*.06)||o(w,R))continue;const y=Math.hypot(n-w,t-R);(!r||y<r.d)&&(r={d:y,pos:[Math.round(w*1e3)/1e3,Math.round(R*1e3)/1e3],rot:p})}}return r}const Od=["north","south","east","west"];class Tc extends Error{}const Ac=Ec,pr=["tuya","link","sensor"];function K0(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Kn=n=>!!K0(n),zw={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},er=["oak","walnut","tile","stone","marble","carpet","paving","grass"],Na=.3;function Fu(n){const t=Array.isArray(n?.levels)?n.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:"Ground floor"}]}async function ku(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await Kf();if(i)return i}const t=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",e=await fetch(`./plans/${t}.json`,{cache:"no-cache"});if(!e.ok)throw new Tc(`Plan "${t}" not found (HTTP ${e.status})`);try{return await e.json()}catch(i){throw new Tc(`Plan "${t}" is not valid JSON: ${i.message}`)}}async function Hw(){return Bu(await ku())}function pn(n,t){if(!n)throw new Tc(t)}const Ur=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function Bu(n){pn(n&&typeof n=="object","Plan must be a JSON object"),pn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const t=new Set,e=(x,M)=>{pn(typeof x=="string"&&x,`${M} is missing an "id"`),pn(!t.has(x),`Duplicate id "${x}"`),t.add(x)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=Fu(n).map(x=>{pn(!s.has(x.id),`Duplicate floor id "${x.id}"`),s.add(x.id);const M=Number.isFinite(x.wallHeight)&&x.wallHeight>0?x.wallHeight:i,F={id:x.id,name:x.name||x.id,wallHeight:M,elevation:o,wallColor:[x.wallColor,n.wallColor].find(O=>typeof O=="string"&&/^#[0-9a-f]{6}$/i.test(O))||null};return o+=M+Na,F}),a=r[0].id,l=(x,M)=>x.level==null?a:(pn(s.has(x.level),`${M} is on unknown floor "${x.level}"`),x.level),u=[],c=n.rooms.map(x=>{e(x.id,"A room"),pn(Array.isArray(x.rect)&&x.rect.length===4&&x.rect.every(Number.isFinite),`Room "${x.id}" needs "rect": [x, z, width, depth]`);const[M,F,O,W]=x.rect;return pn(O>0&&W>0,`Room "${x.id}" has an empty rect`),{id:x.id,partOf:x.partOf||null,name:x.name||x.id,x:M,z:F,w:O,d:W,floor:x.floor||"oak",level:l(x,`Room "${x.id}"`),hidden:x.hidden===!0,active:x.active!==!1,showHuman:x.showHuman!==!1,outdoor:x.outdoor===!0}}),h=new Map(c.filter(x=>!x.partOf).map(x=>[x.id,x]));for(const x of c){const M=x.partOf?h.get(x.partOf):x;pn(M,`Room "${x.id}" is part of unknown room "${x.partOf}"`),u.push({id:M.id,part:x.id,name:M.name,x:x.x,z:x.z,w:x.w,d:x.d,floor:x.partOf?M.floor:x.floor,level:M.level,active:M.active,outdoor:M.outdoor})}const d=[...h.values()].map(x=>{const M=u.filter(U=>U.id===x.id),F=Math.min(...M.map(U=>U.x)),O=Math.min(...M.map(U=>U.z)),W=Math.max(...M.map(U=>U.x+U.w)),V=Math.max(...M.map(U=>U.z+U.d));return{id:x.id,name:x.name,x:F,z:O,w:W-F,d:V-O,floor:x.floor,level:x.level,hidden:x.hidden,active:x.active,showHuman:x.showHuman}}),f=new Set(d.map(x=>x.id)),m=new Map(c.map(x=>[x.id,x.partOf||x.id])),_=new Map(d.map(x=>[x.id,x.level])),p=(n.openings||[]).map((x,M)=>(pn(Ur(x.from)&&Ur(x.to),`Opening #${M+1} needs "from" and "to" points`),pn(x.from[0]===x.to[0]||x.from[1]===x.to[1],`Opening #${M+1} must be axis-aligned`),{type:x.type||"door",from:x.from,to:x.to,sill:x.sill??.85,head:x.head??2.1,level:l(x,`Opening #${M+1}`)})),g=(n.lights||[]).map(x=>{const M={...x,room:m.get(x.room)??x.room};return e(M.id,"A light"),pn(f.has(M.room),`Light "${M.id}" refers to unknown room "${M.room}"`),pn(Ec.includes(M.type),`Light "${M.id}" has unknown type "${M.type}" (use ${Ec.join(", ")})`),pn(Ur(M.pos),`Light "${M.id}" needs "pos": [x, z]`),{...M,name:M.name||M.id,rot:M.rot||0,capabilities:M.capabilities||[],level:_.get(M.room),...R(M)}}),w=new Set(g.map(x=>x.id));for(const x of g)pn(!x.poweredBy||w.has(x.poweredBy),`"${x.id}" is powered by unknown "${x.poweredBy}"`),pn(x.poweredBy!==x.id,`"${x.id}" cannot power itself`);function R(x){const M=B0.includes(x.type),F=!!(x.link?.id||x.tuya?.deviceId),O=G0.includes(x.type),W={plate:M,dumb:!M&&!O&&!F&&(!!x.poweredBy||Id.includes(x.type)),device:Id.includes(x.type),poweredBy:x.poweredBy||null};if(M){W.capabilities=[];const V=Nd(x.pos,u.filter(U=>U.id===x.room),p);V&&V.d<.6&&(W.pos=V.pos,W.rot=V.rot),W.y=x.y??$0[x.type]}if(H0.includes(x.type)){const V=Nd(x.pos,u.filter(U=>U.id===x.room),p);V&&V.d<.6&&(W.pos=V.pos,W.rot=V.rot)}if((W.dumb||W.device)&&!O&&(W.capabilities=[]),O&&(W.cover=!0),x.type==="tv"&&(W.color=x.color||"#7fb0ff"),x.type==="washer"&&(W.color=x.color||"#9cc8ff"),x.type==="dryer"&&(W.color=x.color||"#ffb27a"),x.type==="bike"&&(W.color=x.color||"#5dff9a"),(x.type==="car"||x.type==="evCharger")&&(W.color=x.color||"#4dff9a"),Ud[x.type]&&x.ySnap!==!1){const V=Y0(x.pos,n.furniture||[],x.level);V&&(W.surface=V,W.y=Math.round((V.top+Ud[x.type](x))*1e3)/1e3)}return W}const y=(n.acs||[]).map(x=>{const M={...x,room:m.get(x.room)??x.room};e(M.id,"An AC"),pn(f.has(M.room),`AC "${M.id}" refers to unknown room "${M.room}"`),pn(Ur(M.pos),`AC "${M.id}" needs "pos": [x, z]`),pn(Od.includes(M.wall),`AC "${M.id}" needs "wall": one of ${Od.join(", ")}`);const F=["thermostat","cassette","ducted","floor"].includes(M.type)?M.type:"ac",O=n.wallHeight??2.6,W={thermostat:1.5,cassette:O,ducted:O,floor:0,ac:2.2}[F];return{...M,name:M.name||M.id,type:F,y:M.y??W,min:M.min??16,max:M.max??30,level:_.get(M.room)}}),C=(n.scenes||[]).map(x=>(pn(typeof x.id=="string"&&x.id,'A scene is missing an "id"'),{id:x.id,name:x.name||x.id,icon:x.icon||"sun",lights:x.lights||{},acs:x.acs||{},toggle:x.toggle===!0,routine:x.routine||null})),L=(n.furniture||[]).map((x,M)=>{const F=l(x,`Furniture #${M+1}`),O=r.find(W=>W.id===F).wallHeight;return x.type==="stairs"&&x.height==null?{...x,level:F,height:O+Na}:{...x,level:F}}),k=x=>({minX:Math.min(...x.map(M=>M.x)),minZ:Math.min(...x.map(M=>M.z)),maxX:Math.max(...x.map(M=>M.x+M.w)),maxZ:Math.max(...x.map(M=>M.z+M.d))}),S=k(d);for(const x of r){const M=d.filter(F=>F.level===x.id);x.bounds=M.length?k(M):S}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,theme:typeof n.theme=="string"?n.theme:null,showWeather:n.showWeather!==!1,weatherFx:n.weatherFx!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:d,roomParts:u,openings:p,furniture:L,lights:g,acs:y,scenes:C,bounds:S}}const Gw=!1,Fd=new URLSearchParams(location.search),Z0=Fd.get("platform")||(Fd.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),Xn=Z0==="ios",Zf=()=>!!qe();function Vw(){}function Ww(){}const si=window.house=window.house||{};async function J0(n,t={}){if(n==="command")return P0(t);if(n==="services.info")return{homeassistant:{connected:Zf(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:I0(),errors:{}};if(n==="savePlan")return await wc(t.config),{ok:!0};throw new Error("Not available in Home Assistant")}const kd="house-control:state:v1",Jf=["cool","heat","dry","fan","auto"],jf=["auto","low","medium","high","turbo"],j0=["swing","l1","l2","l3","l4","l5","off"],ml=(n,t,e)=>Math.min(e,Math.max(t,n));function Q0(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Qf=n=>!n.plate&&!n.dumb&&!n.device,gl=n=>Qf(n)&&!n.critical;function tm(n,t){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(t-2,27),idle:!1}}function em(n){const t=new Set,e=new Map(n.lights.map(U=>[U.id,U])),i=new Map(n.acs.map(U=>[U.id,U])),s={lights:{},acs:{},scene:null};for(const U of n.lights)s.lights[U.id]=Q0(U);for(const U of n.acs)s.acs[U.id]=tm(U,n.outdoorTemp);const o={};let r=!1;try{const U=JSON.parse(localStorage.getItem(kd)||"null");if(U&&U.home===n.name){for(const[z,T]of Object.entries(U.lights||{}))s.lights[z]&&Object.assign(s.lights[z],T);for(const[z,T]of Object.entries(U.acs||{}))s.acs[z]&&Object.assign(s.acs[z],T);for(const[z,T]of Object.entries(U.features||{}))s.acs[z]&&(o[z]=T);s.scene=U.scene||null,r=!0}}catch{}for(const U of n.lights)V0(U)&&Object.assign(s.lights[U.id],W0(U));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(kd,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const u=n.lights.filter(U=>U.dumb&&U.poweredBy);function c(){for(const U of u)s.lights[U.id].on=!!s.lights[U.poweredBy]?.on}function h(U){c();for(const z of t)z(U);U.type!=="tick"&&(l(),W(),U.adopted||(s.lights,s.acs,s.scene,U.source??V.source,void 0))}const d={light:300,ac:900},f=new Map,m={light:2500,ac:6e3},_=new Map,p=U=>typeof U=="string"&&/^#[0-9a-f]{6}$/i.test(U)?[1,3,5].map(z=>parseInt(U.slice(z,z+2),16)):null,g=(U,z,T)=>{if(U===z)return!0;if(typeof U=="number"&&typeof z=="number")return Math.abs(U-z)<(T==="temp"?60:T==="target"?.5:.015);const N=p(U),b=p(z);return!!(N&&b&&N.every((I,P)=>Math.abs(I-b[P])<=8))};function w(U,z){const T=_.get(U)||{want:{},timer:0};Object.assign(T.want,z),clearTimeout(T.timer),T.timer=0,_.set(U,T)}function R(U,z){const T=_.get(z);T&&(clearTimeout(T.timer),T.timer=setTimeout(()=>{_.get(z)===T&&_.delete(z),V.onSettled?.(z)},m[U]))}function y(U,z){const T=_.get(U);if(!T)return z;const N={};for(const[b,I]of Object.entries(z))b in T.want?g(I,T.want[b],b)&&(delete T.want[b],N[b]=I):N[b]=I;return N}function C(U,z,T){if(!Zf())return Promise.resolve();const N=U==="light"?s.lights[z]:s.acs[z],b=J0("command",{id:z,patch:T,state:{...N}});return Promise.race([b,new Promise(I=>setTimeout(I,2e4))])}function L(U,z,T,N){const b=f.get(z);if(b){b.pending={...b.pending,...T},b.before={...N,...b.before};return}const I={pending:null,before:null};f.set(z,I),k(U,z,T,N,I)}function k(U,z,T,N,b){const I=performance.now();C(U,z,T).catch(P=>S(U,z,T,N,b,P)).then(()=>setTimeout(()=>{if(!b.pending){f.delete(z),R(U,z);return}const[P,j]=[b.pending,b.before];b.pending=b.before=null,k(U,z,P,j,b)},Math.max(0,d[U]-(performance.now()-I))))}function S(U,z,T,N,b,I){const P=U==="light"?s.lights[z]:s.acs[z];let j=!1;for(const at of I.detail?.failed||Object.keys(T))if(at in T){if(b.pending&&at in b.pending){b.before[at]=N[at];continue}P[at]===T[at]&&(P[at]=N[at],j=!0)}j&&h({type:U,id:z,reverted:!0}),V.onDeviceError?.(z,I.message)}function x(U,z){const T=e.get(U).capabilities,N={};return"on"in z&&(N.on=!!z.on),"brightness"in z&&T.includes("brightness")&&(N.brightness=ml(z.brightness,.05,1)),"temp"in z&&T.includes("temp")&&(N.temp=ml(z.temp,2200,6500),N.color=null),"color"in z&&T.includes("color")&&(N.color=z.color),N}function M(U,z,{remote:T=!1}={}){const N=s.lights[U];if(!N)return!1;const b=x(U,z),I=Object.fromEntries(Object.entries(b).filter(([j,at])=>N[j]!==at));if(!T&&e.get(U).tuya?.sceneSwitch&&"on"in b&&(I.on=b.on),!Object.keys(I).length)return!1;const P=Object.fromEntries(Object.keys(I).map(j=>[j,N[j]]));return Object.assign(N,b),T||(w(U,I),L("light",U,I,P)),!0}function F(U,z,{remote:T=!1}={}){const N=s.acs[U],b=i.get(U);if(!N)return!1;const I={...z};"target"in I&&(I.target=ml(Math.round(I.target),b.min,b.max)),!T&&I.on===!0&&!N.on&&(I.idle=!1);const P=Object.fromEntries(Object.entries(I).filter(([Ot,K])=>N[Ot]!==K));if(!Object.keys(P).length)return!1;const j=Object.fromEntries(Object.keys(P).map(Ot=>[Ot,N[Ot]]));Object.assign(N,I);const{roomTemp:at,idle:dt,...xt}=P;return!T&&Object.keys(xt).length&&(w(U,xt),L("ac",U,xt,j)),!0}function O(U,z="lights"){const T=U[z]||{},N=Object.keys(z==="lights"?s.lights:s.acs),b=I=>z==="lights"?gl(e.get(I))?T["*"]?.on:void 0:i.get(I)?.critical?void 0:T["*"]?.on;return N.filter(I=>(T[I]?.on??b(I))===!0)}function W(){const U=Object.entries(s.lights).filter(([T])=>Qf(e.get(T))).map(([,T])=>T),z=Object.entries(s.acs).filter(([,T])=>T.on);return{lightsOn:U.filter(T=>T.on).length,lightsTotal:U.length,acOn:z.length,acTarget:z.length?z[0][1].target:null,acMode:z.length?z[0][1].mode:null}}const V={state:s,config:n,restored:r,lightCfg:e,acCfg:i,summary:W,onDeviceError:null,source:null,acFeatures(U){return o[U]||{modes:Jf,fans:jf,sleep:!0,eco:!0,swing:!0}},on(U){return t.add(U),()=>t.delete(U)},setLight(U,z){const T=e.get(U);if(T?.dumb&&T.poweredBy){"on"in z&&V.setLight(T.poweredBy,{on:z.on});return}if(T?.circuit&&!z.solo){let N=!1;const b={};for(const I of["on","brightness"])I in z&&(b[I]=z[I]);for(const I of e.values())I.circuit!==T.circuit||I.dumb||(N=M(I.id,I.id===U?z:b)||N);N&&(s.scene=null,h({type:"bulk"}));return}M(U,z)&&(s.scene=null,h({type:"light",id:U}))},toggleLight(U){V.setLight(U,{on:!s.lights[U].on})},setAllLights(U){let z=!1;for(const T of Object.keys(s.lights))gl(e.get(T))&&(z=M(T,{on:U})||z);z&&(s.scene=null,h({type:"bulk"}))},setAC(U,z){F(U,z)&&h({type:"ac",id:U})},sceneActive(U){const z=n.scenes.find(T=>T.id===U);return z?.toggle?O(z).some(T=>s.lights[T]?.on):s.scene===U},applyScene(U){const z=n.scenes.find(T=>T.id===U);if(z){if(z.toggle&&V.sceneActive(U)){for(const T of O(z))M(T,{on:!1});for(const T of O(z,"acs"))F(T,{on:!1});s.scene===U&&(s.scene=null),h({type:"bulk"});return}for(const T of Object.keys(s.lights)){if(e.get(T).dumb)continue;const N={...gl(e.get(T))?z.lights["*"]||{}:{},...z.lights[T]||{}};!("color"in N)&&"temp"in N&&(N.color=null),M(T,N)}for(const T of Object.keys(s.acs)){const N={...i.get(T).critical?{}:z.acs["*"]||{},...z.acs[T]||{}};Object.keys(N).length&&F(T,N)}s.scene=U,h({type:"bulk",scene:U})}},share(){s.lights,s.acs,s.scene},adopt(U){let z=!1;for(const[N,b]of Object.entries(U.lights||{}))z=M(N,b,{remote:!0})||z;for(const[N,b]of Object.entries(U.acs||{}))z=F(N,b,{remote:!0})||z;const T=U.scene??null;T!==s.scene&&(s.scene=T,z=!0),z&&h({type:"bulk",remote:!0,adopted:!0,source:U.source||null})},applyRemote(U){let z=!1;for(const[T,N]of Object.entries(U.lights||{}))z=M(T,y(T,N),{remote:!0})||z;for(const[T,N]of Object.entries(U.acs||{}))z=F(T,y(T,N),{remote:!0})||z;for(const[T,N]of Object.entries(U.features||{}))!s.acs[T]||JSON.stringify(o[T])===JSON.stringify(N)||(o[T]=N,z=!0);z&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let U=!1;for(const[z,T]of Object.entries(s.acs)){const N=i.get(z);if(N.tuya?.sensorId||N.sensor?.id||N.link?.id)continue;const b=Math.min(n.outdoorTemp-2,27),I=T.on&&T.mode!=="fan"?T.target:b,P=T.on?.2:.1,j=Math.abs(I-T.roomTemp)<=P?I:T.roomTemp+Math.sign(I-T.roomTemp)*P;j!==T.roomTemp&&(T.roomTemp=Math.round(j*10)/10,U=!0)}if(U){for(const z of t)z({type:"tick"});l()}},3e3),V}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zu="186",nm=0,Bd=1,im=2,rr=1,sm=2,nr=3,Ns=0,Zn=1,ai=2,Ui=0,ar=1,Oa=2,zd=3,Hd=4,om=5,xo=100,rm=101,am=102,lm=103,cm=104,um=200,dm=201,hm=202,fm=203,tp=204,ep=205,pm=206,mm=207,gm=208,vm=209,_m=210,xm=211,ym=212,Mm=213,bm=214,Cc=0,Rc=1,Pc=2,mr=3,Lc=4,Dc=5,Ic=6,Uc=7,np=0,Sm=1,wm=2,Ni=0,Hu=1,Gu=2,Vu=3,tl=4,Wu=5,$u=6,Xu=7,ip=300,Os=301,Eo=302,vl=303,_l=304,el=306,Fa=1e3,Ji=1001,Nc=1002,En=1003,Em=1004,Nr=1005,Mn=1006,xl=1007,Ds=1008,ei=1009,sp=1010,op=1011,gr=1012,qu=1013,Oi=1014,Li=1015,Un=1016,Yu=1017,Ku=1018,vr=1020,rp=35902,ap=35899,lp=1021,cp=1022,vi=1023,ns=1026,Is=1027,up=1028,Zu=1029,Fs=1030,Ju=1031,ju=1033,Ta=33776,Aa=33777,Ca=33778,Ra=33779,Oc=35840,Fc=35841,kc=35842,Bc=35843,zc=36196,Hc=37492,Gc=37496,Vc=37488,Wc=37489,ka=37490,$c=37491,Xc=37808,qc=37809,Yc=37810,Kc=37811,Zc=37812,Jc=37813,jc=37814,Qc=37815,tu=37816,eu=37817,nu=37818,iu=37819,su=37820,ou=37821,ru=36492,au=36494,lu=36495,cu=36283,uu=36284,Ba=36285,du=36286,Tm=3200,hu=0,Am=1,ps="",an="srgb",za="srgb-linear",Ha="linear",We="srgb",yl=7680,Cm=519,Rm=512,Pm=513,Lm=514,Qu=515,Dm=516,Im=517,td=518,Um=519,dp=35044,fu=35048,Gd="300 es",Di=2e3,_r=2001;function Nm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Om(){const n=xr("canvas");return n.style.display="block",n}const Vd={};function Ga(...n){const t="THREE."+n.shift();console.log(t,...n)}function hp(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _e(...n){n=hp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function He(...n){n=hp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function So(...n){const t=n.join(" ");t in Vd||(Vd[t]=!0,_e(...n))}function Fm(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const km={[Cc]:Rc,[Pc]:Ic,[Lc]:Uc,[mr]:Dc,[Rc]:Cc,[Ic]:Pc,[Uc]:Lc,[Dc]:mr};class Hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wd=1234567;const lr=Math.PI/180,To=180/Math.PI;function ji(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function Ae(n,t,e){return Math.max(t,Math.min(e,n))}function ed(n,t){return(n%t+t)%t}function Bm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function zm(n,t,e){return n!==t?(e-n)/(t-n):0}function cr(n,t,e){return(1-e)*n+e*t}function Hm(n,t,e,i){return cr(n,t,1-Math.exp(-e*i))}function Gm(n,t=1){return t-Math.abs(ed(n,t*2)-t)}function Vm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Wm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $m(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Xm(n,t){return n+Math.random()*(t-n)}function qm(n){return n*(.5-Math.random())}function Ym(n){n!==void 0&&(Wd=n);let t=Wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Km(n){return n*lr}function Zm(n){return n*To}function Jm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function jm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tg(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),u=o((t+i)/2),c=r((t+i)/2),h=o((t-i)/2),d=r((t-i)/2),f=o((i-t)/2),m=r((i-t)/2);switch(s){case"XYX":n.set(a*c,l*h,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*f,a*u);break;case"YXY":n.set(l*f,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*f,a*c,a*u);break;default:_e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const is={DEG2RAD:lr,RAD2DEG:To,generateUUID:ji,clamp:Ae,euclideanModulo:ed,mapLinear:Bm,inverseLerp:zm,lerp:cr,damp:Hm,pingpong:Gm,smoothstep:Vm,smootherstep:Wm,randInt:$m,randFloat:Xm,randFloatSpread:qm,seededRandom:Ym,degToRad:Km,radToDeg:Zm,isPowerOfTwo:Jm,ceilPowerOfTwo:jm,floorPowerOfTwo:Qm,setQuaternionFromProperEuler:tg,normalize:Xe,denormalize:gi};class re{static{re.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Po{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],u=i[s+1],c=i[s+2],h=i[s+3],d=o[r+0],f=o[r+1],m=o[r+2],_=o[r+3];if(h!==_||l!==d||u!==f||c!==m){let p=l*d+u*f+c*m+h*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){const w=Math.acos(p),R=Math.sin(w);g=Math.sin(g*w)/R,a=Math.sin(a*w)/R,l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+_*a}else{l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+_*a;const w=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=w,u*=w,c*=w,h*=w}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],h=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return t[e]=a*m+c*h+l*f-u*d,t[e+1]=l*m+c*d+u*h-a*f,t[e+2]=u*m+c*f+a*d-l*h,t[e+3]=c*m-a*h-l*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),h=a(o/2),d=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"YXZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"ZXY":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"ZYX":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"YZX":this._x=d*c*h+u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h-d*f*m;break;case"XZY":this._x=d*c*h-u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h+d*f*m;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-u)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-u)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=i*c+r*a+s*u-o*l,this._y=s*c+r*l+o*a-i*u,this._z=o*c+r*u+i*l-s*a,this._w=r*c-i*a-s*l-o*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{static{q.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($d.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,u=2*(r*s-a*i),c=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*u+r*h-a*c,this.y=i+l*c+a*u-o*h,this.z=s+l*h+o*c-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ml.copy(this).projectOnVector(t),this.sub(Ml)}reflect(t){return this.sub(Ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ml=new q,$d=new Po;class Se{static{Se.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,u)}set(t,e,i,s,o,r,a,l,u){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],f=i[5],m=i[8],_=s[0],p=s[3],g=s[6],w=s[1],R=s[4],y=s[7],C=s[2],L=s[5],k=s[8];return o[0]=r*_+a*w+l*C,o[3]=r*p+a*R+l*L,o[6]=r*g+a*y+l*k,o[1]=u*_+c*w+h*C,o[4]=u*p+c*R+h*L,o[7]=u*g+c*y+h*k,o[2]=d*_+f*w+m*C,o[5]=d*p+f*R+m*L,o[8]=d*g+f*y+m*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*r*c-e*a*u-i*o*c+i*a*l+s*o*u-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*r-a*u,d=a*l-c*o,f=u*o-r*l,m=e*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*u-c*i)*_,t[2]=(a*i-s*r)*_,t[3]=d*_,t[4]=(c*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-u*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*r+u*a)+r+t,-s*u,s*l,-s*(-u*r+l*a)+a+e,0,0,1),this}scale(t,e){return So("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(t,e)),this}rotate(t){return So("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return So("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const bl=new Se,Xd=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){const n={enabled:!0,workingColorSpace:za,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===We&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===We&&(s.r=wo(s.r),s.g=wo(s.g),s.b=wo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return So("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return So("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[za]:{primaries:t,whitePoint:i,transfer:Ha,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:We,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}const Fe=eg();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ys;class ng{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ys===void 0&&(Ys=xr("canvas")),Ys.width=t.width,Ys.height=t.height;const s=Ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ys}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Qi(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qi(e[i]/255)*255):e[i]=Qi(e[i]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ig=0;class nd{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Sl(s[r].image)):o.push(Sl(s[r]))}else o=Sl(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ng.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}let sg=0;const wl=new q;class Tn extends Hs{constructor(t=Tn.DEFAULT_IMAGE,e=Tn.DEFAULT_MAPPING,i=Ji,s=Ji,o=Mn,r=Ds,a=vi,l=ei,u=Tn.DEFAULT_ANISOTROPY,c=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ji(),this.name="",this.source=new nd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ip)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fa:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case Nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fa:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case Nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=ip;Tn.DEFAULT_ANISOTROPY=1;class Ke{static{Ke.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const R=(u+1)/2,y=(f+1)/2,C=(g+1)/2,L=(c+d)/4,k=(h+_)/4,S=(m+p)/4;return R>y&&R>C?R<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(R),s=L/i,o=k/i):y>C?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=L/s,o=S/s):C<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),i=k/o,s=S/o),this.set(i,s,o,e),this}let w=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(d-c)*(d-c));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(h-_)/w,this.z=(d-c)/w,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class og extends Hs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:i.depth},o=new Tn(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new nd(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends og{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class fp extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rg extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ze{static{Ze.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p)}set(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=u,g[6]=c,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),o=1/Ks.setFromMatrixColumn(t,1).length(),r=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const d=r*c,f=r*h,m=a*c,_=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=f+m*u,e[5]=d-_*u,e[9]=-a*l,e[2]=_-d*u,e[6]=m+f*u,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,f=l*h,m=u*c,_=u*h;e[0]=d+_*a,e[4]=m*a-f,e[8]=r*u,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,f=l*h,m=u*c,_=u*h;e[0]=d-_*a,e[4]=-r*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*c,e[9]=_-d*a,e[2]=-r*u,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,f=r*h,m=a*c,_=a*h;e[0]=l*c,e[4]=m*u-f,e[8]=d*u+_,e[1]=l*h,e[5]=_*u+d,e[9]=f*u-m,e[2]=-u,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*u,m=a*l,_=a*u;e[0]=l*c,e[4]=_-d*h,e[8]=m*h+f,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-u*c,e[6]=f*h+m,e[10]=d-_*h}else if(t.order==="XZY"){const d=r*l,f=r*u,m=a*l,_=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=d*h+_,e[5]=r*c,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*c,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ag,t,lg)}lookAt(t,e,i){const s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),as.crossVectors(i,jn),as.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),as.crossVectors(i,jn)),as.normalize(),Or.crossVectors(jn,as),s[0]=as.x,s[4]=Or.x,s[8]=jn.x,s[1]=as.y,s[5]=Or.y,s[9]=jn.y,s[2]=as.z,s[6]=Or.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],f=i[13],m=i[2],_=i[6],p=i[10],g=i[14],w=i[3],R=i[7],y=i[11],C=i[15],L=s[0],k=s[4],S=s[8],x=s[12],M=s[1],F=s[5],O=s[9],W=s[13],V=s[2],U=s[6],z=s[10],T=s[14],N=s[3],b=s[7],I=s[11],P=s[15];return o[0]=r*L+a*M+l*V+u*N,o[4]=r*k+a*F+l*U+u*b,o[8]=r*S+a*O+l*z+u*I,o[12]=r*x+a*W+l*T+u*P,o[1]=c*L+h*M+d*V+f*N,o[5]=c*k+h*F+d*U+f*b,o[9]=c*S+h*O+d*z+f*I,o[13]=c*x+h*W+d*T+f*P,o[2]=m*L+_*M+p*V+g*N,o[6]=m*k+_*F+p*U+g*b,o[10]=m*S+_*O+p*z+g*I,o[14]=m*x+_*W+p*T+g*P,o[3]=w*L+R*M+y*V+C*N,o[7]=w*k+R*F+y*U+C*b,o[11]=w*S+R*O+y*z+C*I,o[15]=w*x+R*W+y*T+C*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],w=l*f-u*d,R=a*f-u*h,y=a*d-l*h,C=r*f-u*c,L=r*d-l*c,k=r*h-a*c;return e*(_*w-p*R+g*y)-i*(m*w-p*C+g*L)+s*(m*R-_*C+g*k)-o*(m*y-_*L+p*k)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],u=t[6],c=t[10];return e*(r*c-a*u)-i*(o*c-a*l)+s*(o*u-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],w=e*a-i*r,R=e*l-s*r,y=e*u-o*r,C=i*l-s*a,L=i*u-o*a,k=s*u-o*l,S=c*_-h*m,x=c*p-d*m,M=c*g-f*m,F=h*p-d*_,O=h*g-f*_,W=d*g-f*p,V=w*W-R*O+y*F+C*M-L*x+k*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/V;return t[0]=(a*W-l*O+u*F)*U,t[1]=(s*O-i*W-o*F)*U,t[2]=(_*k-p*L+g*C)*U,t[3]=(d*L-h*k-f*C)*U,t[4]=(l*M-r*W-u*x)*U,t[5]=(e*W-s*M+o*x)*U,t[6]=(p*y-m*k-g*R)*U,t[7]=(c*k-d*y+f*R)*U,t[8]=(r*O-a*M+u*S)*U,t[9]=(i*M-e*O-o*S)*U,t[10]=(m*L-_*y+g*w)*U,t[11]=(h*y-c*L-f*w)*U,t[12]=(a*x-r*F-l*S)*U,t[13]=(e*F-i*x+s*S)*U,t[14]=(_*R-m*C-p*w)*U,t[15]=(c*C-h*R+d*w)*U,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,u=o*r,c=o*a;return this.set(u*r+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*r,0,u*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,u=o+o,c=r+r,h=a+a,d=o*u,f=o*c,m=o*h,_=r*c,p=r*h,g=a*h,w=l*u,R=l*c,y=l*h,C=i.x,L=i.y,k=i.z;return s[0]=(1-(_+g))*C,s[1]=(f+y)*C,s[2]=(m-R)*C,s[3]=0,s[4]=(f-y)*L,s[5]=(1-(d+g))*L,s[6]=(p+w)*L,s[7]=0,s[8]=(m+R)*k,s[9]=(p-w)*k,s[10]=(1-(d+_))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=Ks.set(s[0],s[1],s[2]).length();const a=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();o<0&&(r=-r),di.copy(this);const u=1/r,c=1/a,h=1/l;return di.elements[0]*=u,di.elements[1]*=u,di.elements[2]*=u,di.elements[4]*=c,di.elements[5]*=c,di.elements[6]*=c,di.elements[8]*=h,di.elements[9]*=h,di.elements[10]*=h,e.setFromRotationMatrix(di),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=Di,l=!1){const u=this.elements,c=2*o/(e-t),h=2*o/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let m,_;if(l)m=o/(r-o),_=r*o/(r-o);else if(a===Di)m=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===_r)m=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Di,l=!1){const u=this.elements,c=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let m,_;if(l)m=1/(r-o),_=r/(r-o);else if(a===Di)m=-2/(r-o),_=-(r+o)/(r-o);else if(a===_r)m=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ks=new q,di=new Ze,ag=new q(0,0,0),lg=new q(1,1,1),as=new q,Or=new q,jn=new q,Yd=new Ze,Kd=new Po;class ms{constructor(t=0,e=0,i=0,s=ms.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ms.DEFAULT_ORDER="XYZ";let id=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cg=0;const Zd=new q,Zs=new Po,Gi=new Ze,Fr=new q,ko=new q,ug=new q,dg=new Po,Jd=new q(1,0,0),jd=new q(0,1,0),Qd=new q(0,0,1),th={type:"added"},hg={type:"removed"},Js={type:"childadded",child:null},El={type:"childremoved",child:null};class ln extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const t=new q,e=new ms,i=new Po,s=new q(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Se}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new id,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(Jd,t)}rotateY(t){return this.rotateOnAxis(jd,t)}rotateZ(t){return this.rotateOnAxis(Qd,t)}translateOnAxis(t,e){return Zd.copy(t).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jd,t)}translateY(t){return this.translateOnAxis(jd,t)}translateZ(t){return this.translateOnAxis(Qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fr.copy(t):Fr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(ko,Fr,this.up):Gi.lookAt(Fr,ko,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Gi),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(He("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(th),Js.child=t,this.dispatchEvent(Js),Js.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hg),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(th),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,t,ug),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,dg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),u=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ln.DEFAULT_UP=new q(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ke extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fg={type:"move"};class Tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),g=this._getHandJoint(u,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,m=.005;u.inputState.pinching&&d>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Al(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Fe.workingColorSpace){if(t=ed(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Al(r,o,t+1/3),this.g=Al(r,o,t),this.b=Al(r,o,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function i(o){o!==void 0&&parseFloat(o)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const i=pp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=wo(t.r),this.g=wo(t.g),this.b=wo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Fe.workingToColorSpace(Pn.copy(this),t),Math.round(Ae(Pn.r*255,0,255))*65536+Math.round(Ae(Pn.g*255,0,255))*256+Math.round(Ae(Pn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(Pn.copy(this),e);const i=Pn.r,s=Pn.g,o=Pn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,u;const c=(a+r)/2;if(a===r)l=0,u=0;else{const h=r-a;switch(u=c<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=an){Fe.workingToColorSpace(Pn.copy(this),t);const e=Pn.r,i=Pn.g,s=Pn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(kr);const i=cr(ls.h,kr.h,e),s=cr(ls.s,kr.s,e),o=cr(ls.l,kr.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Zt;Zt.NAMES=pp;class pg extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const hi=new q,Vi=new q,Cl=new q,Wi=new q,js=new q,Qs=new q,eh=new q,Rl=new q,Pl=new q,Ll=new q,Dl=new Ke,Il=new Ke,Ul=new Ke;class li{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),hi.subVectors(t,e),s.cross(hi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){hi.subVectors(s,e),Vi.subVectors(i,e),Cl.subVectors(t,e);const r=hi.dot(hi),a=hi.dot(Vi),l=hi.dot(Cl),u=Vi.dot(Vi),c=Vi.dot(Cl),h=r*u-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(u*l-a*c)*d,m=(r*c-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Wi.x),l.addScaledVector(r,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Dl.setScalar(0),Il.setScalar(0),Ul.setScalar(0),Dl.fromBufferAttribute(t,e),Il.fromBufferAttribute(t,i),Ul.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Dl,o.x),r.addScaledVector(Il,o.y),r.addScaledVector(Ul,o.z),r}static isFrontFacing(t,e,i,s){return hi.subVectors(i,e),Vi.subVectors(t,e),hi.cross(Vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),hi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return li.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return li.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;js.subVectors(s,i),Qs.subVectors(o,i),Rl.subVectors(t,i);const l=js.dot(Rl),u=Qs.dot(Rl);if(l<=0&&u<=0)return e.copy(i);Pl.subVectors(t,s);const c=js.dot(Pl),h=Qs.dot(Pl);if(c>=0&&h<=c)return e.copy(s);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(js,r);Ll.subVectors(t,o);const f=js.dot(Ll),m=Qs.dot(Ll);if(m>=0&&f<=m)return e.copy(o);const _=f*u-l*m;if(_<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(i).addScaledVector(Qs,a);const p=c*m-f*h;if(p<=0&&h-c>=0&&f-m>=0)return eh.subVectors(o,s),a=(h-c)/(h-c+(f-m)),e.copy(s).addScaledVector(eh,a);const g=1/(p+_+d);return r=_*g,a=d*g,e.copy(i).addScaledVector(js,r).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class xi{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,fi):fi.fromBufferAttribute(o,r),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Br.copy(i.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),zr.subVectors(this.max,Bo),to.subVectors(t.a,Bo),eo.subVectors(t.b,Bo),no.subVectors(t.c,Bo),cs.subVectors(eo,to),us.subVectors(no,eo),Ss.subVectors(to,no);let e=[0,-cs.z,cs.y,0,-us.z,us.y,0,-Ss.z,Ss.y,cs.z,0,-cs.x,us.z,0,-us.x,Ss.z,0,-Ss.x,-cs.y,cs.x,0,-us.y,us.x,0,-Ss.y,Ss.x,0];return!Nl(e,to,eo,no,zr)||(e=[1,0,0,0,1,0,0,0,1],!Nl(e,to,eo,no,zr))?!1:(Hr.crossVectors(cs,us),e=[Hr.x,Hr.y,Hr.z],Nl(e,to,eo,no,zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const $i=[new q,new q,new q,new q,new q,new q,new q,new q],fi=new q,Br=new xi,to=new q,eo=new q,no=new q,cs=new q,us=new q,Ss=new q,Bo=new q,zr=new q,Hr=new q,ws=new q;function Nl(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ws.fromArray(n,o);const a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),u=e.dot(ws),c=i.dot(ws);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const mn=new q,Gr=new re;let mg=0;class Hn extends Hs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dp,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array),o=Xe(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class mp extends Hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class gp extends Hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ne extends Hn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const gg=new xi,zo=new q,Ol=new q;class Lo{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):gg.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zo.subVectors(t,this.center);const e=zo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zo.copy(t.center).add(Ol)),this.expandByPoint(zo.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let vg=0;const oi=new Ze,Fl=new ln,io=new q,Qn=new xi,Ho=new xi,yn=new q;class on extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nm(t)?gp:mp)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Se().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return Fl.lookAt(t),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ne(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Qn.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Qn.min,Ho.min),Qn.expandByPoint(yn),yn.addVectors(Qn.max,Ho.max),Qn.expandByPoint(yn)):(Qn.expandByPoint(Ho.min),Qn.expandByPoint(Ho.max))}Qn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)yn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(yn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)yn.fromBufferAttribute(a,u),l&&(io.fromBufferAttribute(t,u),yn.add(io)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let S=0;S<i.count;S++)a[S]=new q,l[S]=new q;const u=new q,c=new q,h=new q,d=new re,f=new re,m=new re,_=new q,p=new q;function g(S,x,M){u.fromBufferAttribute(i,S),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,M),d.fromBufferAttribute(o,S),f.fromBufferAttribute(o,x),m.fromBufferAttribute(o,M),c.sub(u),h.sub(u),f.sub(d),m.sub(d);const F=1/(f.x*m.y-m.x*f.y);isFinite(F)&&(_.copy(c).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(F),p.copy(h).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(F),a[S].add(_),a[x].add(_),a[M].add(_),l[S].add(p),l[x].add(p),l[M].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let S=0,x=w.length;S<x;++S){const M=w[S],F=M.start,O=M.count;for(let W=F,V=F+O;W<V;W+=3)g(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const R=new q,y=new q,C=new q,L=new q;function k(S){C.fromBufferAttribute(s,S),L.copy(C);const x=a[S];R.copy(x),R.sub(C.multiplyScalar(C.dot(x))).normalize(),y.crossVectors(L,x);const F=y.dot(l[S])<0?-1:1;r.setXYZW(S,R.x,R.y,R.z,F)}for(let S=0,x=w.length;S<x;++S){const M=w[S],F=M.start,O=M.count;for(let W=F,V=F+O;W<V;W+=3)k(t.getX(W+0)),k(t.getX(W+1)),k(t.getX(W+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new q,o=new q,r=new q,a=new q,l=new q,u=new q,c=new q,h=new q;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let g=0;g<c;g++)d[m++]=u[f++]}return new Hn(d,c,h)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new on,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=t(l,i);e.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const u=i[l];t.data.attributes[l]=u.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(e))}const o=t.morphAttributes;for(const u in o){const c=[],h=o[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,c=r.length;u<c;u++){const h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dp,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const On=new q;class Ii{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array),o=Xe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ii(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const kl=new q,_g=new q,xg=new Se;class fs{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=kl.subVectors(i,e).cross(_g.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(kl),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||xg.getNormalMatrix(t),s=this.coplanarPoint(kl).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let yg=0;class Gs extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=ar,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tp,this.blendDst=ep,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yl,this.stencilZFail=yl,this.stencilZPass=yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new fs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ao extends Gs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let so;const Go=new q,oo=new q,ro=new q,ao=new re,Vo=new re,_p=new Ze,Vr=new q,Wo=new q,Wr=new q,nh=new re,Bl=new re,ih=new re;class yr extends ln{constructor(t=new Ao){if(super(),this.isSprite=!0,this.type="Sprite",so===void 0){so=new on;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new vp(e,5);so.setIndex([0,1,2,0,2,3]),so.setAttribute("position",new Ii(i,3,0,!1)),so.setAttribute("uv",new Ii(i,2,3,!1))}this.geometry=so,this.material=t,this.center=new re(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oo.setFromMatrixScale(this.matrixWorld),_p.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oo.multiplyScalar(-ro.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;$r(Vr.set(-.5,-.5,0),ro,r,oo,s,o),$r(Wo.set(.5,-.5,0),ro,r,oo,s,o),$r(Wr.set(.5,.5,0),ro,r,oo,s,o),nh.set(0,0),Bl.set(1,0),ih.set(1,1);let a=t.ray.intersectTriangle(Vr,Wo,Wr,!1,Go);if(a===null&&($r(Wo.set(-.5,.5,0),ro,r,oo,s,o),Bl.set(0,1),a=t.ray.intersectTriangle(Vr,Wr,Wo,!1,Go),a===null))return;const l=t.ray.origin.distanceTo(Go);l<t.near||l>t.far||e.push({distance:l,point:Go.clone(),uv:li.getInterpolation(Go,Vr,Wo,Wr,nh,Bl,ih,new re),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function $r(n,t,e,i,s,o){ao.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Vo.x=o*ao.x-s*ao.y,Vo.y=s*ao.x+o*ao.y):Vo.copy(ao),n.copy(t),n.x+=Vo.x,n.y+=Vo.y,n.applyMatrix4(_p)}const Xi=new q,zl=new q,Xr=new q,qr=new q;class sd{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zl.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),qr.copy(this.origin).sub(zl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Xr),a=qr.dot(this.direction),l=-qr.dot(Xr),u=qr.lengthSq(),c=Math.abs(1-r*r);let h,d,f,m;if(c>0)if(h=r*l-a,d=r*a-l,m=o*c,h>=0)if(d>=-m)if(d<=m){const _=1/c;h*=_,d*=_,f=h*(h+r*d+2*a)+d*(r*h+d+2*l)+u}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+u):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(zl).addScaledVector(Xr,d),f}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);const i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(i=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),c>=0?(o=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(o=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=t.x-r.x,d=t.y-r.y,f=t.z-r.z,m=e.x-r.x,_=e.y-r.y,p=e.z-r.z,g=i.x-r.x,w=i.y-r.y,R=i.z-r.z,y=Math.abs(l),C=Math.abs(u),L=Math.abs(c);let k,S,x,M,F,O,W,V,U,z,T,N;if(y>=C&&y>=L?(x=l,O=h,U=m,N=g,l>=0?(k=u,S=c,M=d,F=f,W=_,V=p,z=w,T=R):(k=c,S=u,M=f,F=d,W=p,V=_,z=R,T=w)):C>=L?(x=u,O=d,U=_,N=w,u>=0?(k=c,S=l,M=f,F=h,W=p,V=m,z=R,T=g):(k=l,S=c,M=h,F=f,W=m,V=p,z=g,T=R)):(x=c,O=f,U=p,N=R,c>=0?(k=l,S=u,M=h,F=d,W=m,V=_,z=g,T=w):(k=u,S=l,M=d,F=h,W=_,V=m,z=w,T=g)),x===0)return null;const b=k/x,I=S/x,P=1/x,j=M-b*O,at=F-I*O,dt=W-b*U,xt=V-I*U,Ot=z-b*N,K=T-I*N,tt=Ot*xt-K*dt,Et=j*K-at*Ot,Yt=dt*at-xt*j;if(s){if(tt<0||Et<0||Yt<0)return null}else if((tt<0||Et<0||Yt<0)&&(tt>0||Et>0||Yt>0))return null;const Pt=tt+Et+Yt;if(Pt===0)return null;const Qt=P*(tt*O+Et*U+Yt*N);return(Pt>0?Qt<0:Qt>0)?null:this.at(Qt/Pt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ci extends Gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=np,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const sh=new Ze,Es=new sd,Yr=new Lo,oh=new q,Kr=new q,Zr=new q,Jr=new q,Hl=new q,jr=new q,rh=new q,Qr=new q;class fe extends ln{constructor(t=new on,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){jr.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const c=a[l],h=o[l];c!==0&&(Hl.fromBufferAttribute(h,t),r?jr.addScaledVector(Hl,c):jr.addScaledVector(Hl.sub(e),c))}e.add(jr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(o),Es.copy(t.ray).recast(t.near),!(Yr.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Yr,oh)===null||Es.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(sh.copy(o).invert(),Es.copy(t.ray).applyMatrix4(sh),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,c=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=r[p.materialIndex],w=Math.max(p.start,f.start),R=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=w,C=R;y<C;y+=3){const L=a.getX(y),k=a.getX(y+1),S=a.getX(y+2);s=ta(this,g,t,i,u,c,h,L,k,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const w=a.getX(p),R=a.getX(p+1),y=a.getX(p+2);s=ta(this,r,t,i,u,c,h,w,R,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=r[p.materialIndex],w=Math.max(p.start,f.start),R=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=w,C=R;y<C;y+=3){const L=y,k=y+1,S=y+2;s=ta(this,g,t,i,u,c,h,L,k,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const w=p,R=p+1,y=p+2;s=ta(this,r,t,i,u,c,h,w,R,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Mg(n,t,e,i,s,o,r,a){let l;if(t.side===Zn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===Ns,a),l===null)return null;Qr.copy(a),Qr.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Qr);return u<e.near||u>e.far?null:{distance:u,point:Qr.clone(),object:n}}function ta(n,t,e,i,s,o,r,a,l,u){n.getVertexPosition(a,Kr),n.getVertexPosition(l,Zr),n.getVertexPosition(u,Jr);const c=Mg(n,t,e,i,Kr,Zr,Jr,rh);if(c){const h=new q;li.getBarycoord(rh,Kr,Zr,Jr,h),s&&(c.uv=li.getInterpolatedAttribute(s,a,l,u,h,new re)),o&&(c.uv1=li.getInterpolatedAttribute(o,a,l,u,h,new re)),r&&(c.normal=li.getInterpolatedAttribute(r,a,l,u,h,new q),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new q,materialIndex:0};li.getNormal(Kr,Zr,Jr,d.normal),c.face=d,c.barycoord=h}return c}class bg extends Tn{constructor(t=null,e=1,i=1,s,o,r,a,l,u=En,c=En,h,d){super(null,r,a,l,u,c,s,o,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ts=new Lo,Sg=new re(.5,.5),ea=new q;class od{constructor(t=new fs,e=new fs,i=new fs,s=new fs,o=new fs,r=new fs){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],u=o[3],c=o[4],h=o[5],d=o[6],f=o[7],m=o[8],_=o[9],p=o[10],g=o[11],w=o[12],R=o[13],y=o[14],C=o[15];if(s[0].setComponents(u-r,f-c,g-m,C-w).normalize(),s[1].setComponents(u+r,f+c,g+m,C+w).normalize(),s[2].setComponents(u+a,f+h,g+_,C+R).normalize(),s[3].setComponents(u-a,f-h,g-_,C-R).normalize(),i)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(u-l,f-d,g-p,C-y).normalize();else if(s[4].setComponents(u-l,f-d,g-p,C-y).normalize(),e===Di)s[5].setComponents(u+l,f+d,g+p,C+y).normalize();else if(e===_r)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);const e=Sg.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xp extends Gs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Va=new q,Wa=new q,ah=new Ze,$o=new sd,na=new Lo,Gl=new q,lh=new q;class wg extends ln{constructor(t=new on,e=new xp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)Va.fromBufferAttribute(e,s-1),Wa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Va.distanceTo(Wa);t.setAttribute("lineDistance",new Ne(i,1))}else _e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(s),na.radius+=o,t.ray.intersectsSphere(na)===!1)return;ah.copy(s).invert(),$o.copy(t.ray).applyMatrix4(ah);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=u){const g=c.getX(_),w=c.getX(_+1),R=ia(this,t,$o,l,g,w,_);R&&e.push(R)}if(this.isLineLoop){const _=c.getX(m-1),p=c.getX(f),g=ia(this,t,$o,l,_,p,m-1);g&&e.push(g)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=u){const g=ia(this,t,$o,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){const _=ia(this,t,$o,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ia(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(Va.fromBufferAttribute(a,s),Wa.fromBufferAttribute(a,o),e.distanceSqToSegment(Va,Wa,Gl,lh)>i)return;Gl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Gl);if(!(u<t.near||u>t.far))return{distance:u,point:lh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const ch=new q,uh=new q;class Eg extends wg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)ch.fromBufferAttribute(e,s),uh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ch.distanceTo(uh);t.setAttribute("lineDistance",new Ne(i,1))}else _e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yp extends Tn{constructor(t=[],e=Os,i,s,o,r,a,l,u,c){super(t,e,i,s,o,r,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vs extends Tn{constructor(t,e,i,s,o,r,a,l,u){super(t,e,i,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mr extends Tn{constructor(t,e,i=Oi,s,o,r,a=En,l=En,u,c=ns,h=1){if(c!==ns&&c!==Is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,o,r,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Tg extends Mr{constructor(t,e=Oi,i=Os,s,o,r=En,a=En,l,u=ns){const c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,s,o,r,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Mp extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Gn extends on{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],c=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2));function m(_,p,g,w,R,y,C,L,k,S,x){const M=y/k,F=C/S,O=y/2,W=C/2,V=L/2,U=k+1,z=S+1;let T=0,N=0;const b=new q;for(let I=0;I<z;I++){const P=I*F-W;for(let j=0;j<U;j++){const at=j*M-O;b[_]=at*w,b[p]=P*R,b[g]=V,u.push(b.x,b.y,b.z),b[_]=0,b[p]=0,b[g]=L>0?1:-1,c.push(b.x,b.y,b.z),h.push(j/k),h.push(1-I/S),T+=1}}for(let I=0;I<S;I++)for(let P=0;P<k;P++){const j=d+P+U*I,at=d+P+U*(I+1),dt=d+(P+1)+U*(I+1),xt=d+(P+1)+U*I;l.push(j,at,xt),l.push(at,dt,xt),N+=6}a.addGroup(f,N,x),f+=N,d+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class rd extends on{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],u=[],c=e/2,h=Math.PI/2*t,d=e,f=2*h+d,m=i*2+o,_=s+1,p=new q,g=new q;for(let w=0;w<=m;w++){let R=0,y=0,C=0,L=0;if(w<=i){const x=w/i,M=x*Math.PI/2;y=-c-t*Math.cos(M),C=t*Math.sin(M),L=-t*Math.cos(M),R=x*h}else if(w<=i+o){const x=(w-i)/o;y=-c+x*e,C=t,L=0,R=h+x*d}else{const x=(w-i-o)/i,M=x*Math.PI/2;y=c+t*Math.sin(M),C=t*Math.cos(M),L=t*Math.sin(M),R=h+d+x*h}const k=Math.max(0,Math.min(1,R/f));let S=0;w===0?S=.5/s:w===m&&(S=-.5/s);for(let x=0;x<=s;x++){const M=x/s,F=M*Math.PI*2,O=Math.sin(F),W=Math.cos(F);g.x=-C*W,g.y=y,g.z=C*O,a.push(g.x,g.y,g.z),p.set(-C*W,L,C*O),p.normalize(),l.push(p.x,p.y,p.z),u.push(M+S,k)}if(w>0){const x=(w-1)*_;for(let M=0;M<s;M++){const F=x+M,O=x+M+1,W=w*_+M,V=w*_+M+1;r.push(F,O,W),r.push(O,V,W)}}}this.setIndex(r),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rd(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ad extends on{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],u=new q,c=new re;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=i+h/e*s;u.x=t*Math.cos(f),u.y=t*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ad(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class $n extends on{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const c=[],h=[],d=[],f=[];let m=0;const _=[],p=i/2;let g=0;w(),r===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(c),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2));function w(){const y=new q,C=new q;let L=0;const k=(e-t)/i;for(let S=0;S<=o;S++){const x=[],M=S/o,F=M*(e-t)+t;for(let O=0;O<=s;O++){const W=O/s,V=W*l+a,U=Math.sin(V),z=Math.cos(V);C.x=F*U,C.y=-M*i+p,C.z=F*z,h.push(C.x,C.y,C.z),y.set(U,k,z).normalize(),d.push(y.x,y.y,y.z),f.push(W,1-M),x.push(m++)}_.push(x)}for(let S=0;S<s;S++)for(let x=0;x<o;x++){const M=_[x][S],F=_[x+1][S],O=_[x+1][S+1],W=_[x][S+1];(t>0||x!==0)&&(c.push(M,F,W),L+=3),(e>0||x!==o-1)&&(c.push(F,O,W),L+=3)}u.addGroup(g,L,0),g+=L}function R(y){const C=m,L=new re,k=new q;let S=0;const x=y===!0?t:e,M=y===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),m++;const F=m;for(let O=0;O<=s;O++){const V=O/s*l+a,U=Math.cos(V),z=Math.sin(V);k.x=x*z,k.y=p*M,k.z=x*U,h.push(k.x,k.y,k.z),d.push(0,M,0),L.x=U*.5+.5,L.y=z*.5*M+.5,f.push(L.x,L.y),m++}for(let O=0;O<s;O++){const W=C+O,V=F+O;y===!0?c.push(V,V+1,W):c.push(V+1,V,W),S+=3}u.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nl extends on{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),u(i),c(),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(o.slice(),3)),this.setAttribute("uv",new Ne(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const R=new q,y=new q,C=new q;for(let L=0;L<e.length;L+=3)f(e[L+0],R),f(e[L+1],y),f(e[L+2],C),l(R,y,C,w)}function l(w,R,y,C){const L=C+1,k=[];for(let S=0;S<=L;S++){k[S]=[];const x=w.clone().lerp(y,S/L),M=R.clone().lerp(y,S/L),F=L-S;for(let O=0;O<=F;O++)O===0&&S===L?k[S][O]=x:k[S][O]=x.clone().lerp(M,O/F)}for(let S=0;S<L;S++)for(let x=0;x<2*(L-S)-1;x++){const M=Math.floor(x/2);x%2===0?(d(k[S][M+1]),d(k[S+1][M]),d(k[S][M])):(d(k[S][M+1]),d(k[S+1][M+1]),d(k[S+1][M]))}}function u(w){const R=new q;for(let y=0;y<o.length;y+=3)R.x=o[y+0],R.y=o[y+1],R.z=o[y+2],R.normalize().multiplyScalar(w),o[y+0]=R.x,o[y+1]=R.y,o[y+2]=R.z}function c(){const w=new q;for(let R=0;R<o.length;R+=3){w.x=o[R+0],w.y=o[R+1],w.z=o[R+2];const y=p(w)/2/Math.PI+.5,C=g(w)/Math.PI+.5;r.push(y,1-C)}m(),h()}function h(){for(let w=0;w<r.length;w+=6){const R=r[w+0],y=r[w+2],C=r[w+4],L=Math.max(R,y,C),k=Math.min(R,y,C);L>.9&&k<.1&&(R<.2&&(r[w+0]+=1),y<.2&&(r[w+2]+=1),C<.2&&(r[w+4]+=1))}}function d(w){o.push(w.x,w.y,w.z)}function f(w,R){const y=w*3;R.x=t[y+0],R.y=t[y+1],R.z=t[y+2]}function m(){const w=new q,R=new q,y=new q,C=new q,L=new re,k=new re,S=new re;for(let x=0,M=0;x<o.length;x+=9,M+=6){w.set(o[x+0],o[x+1],o[x+2]),R.set(o[x+3],o[x+4],o[x+5]),y.set(o[x+6],o[x+7],o[x+8]),L.set(r[M+0],r[M+1]),k.set(r[M+2],r[M+3]),S.set(r[M+4],r[M+5]),C.copy(w).add(R).add(y).divideScalar(3);const F=p(C);_(L,M+0,w,F),_(k,M+2,R,F),_(S,M+4,y,F)}}function _(w,R,y,C){C<0&&w.x===1&&(r[R]=w.x-1),y.x===0&&y.z===0&&(r[R]=C/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nl(t.vertices,t.indices,t.radius,t.detail)}}class ld extends nl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ld(t.radius,t.detail)}}class cd extends nl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cd(t.radius,t.detail)}}class Fi extends on{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,h=t/a,d=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<c;g++){const w=g*d-r;for(let R=0;R<u;R++){const y=R*h-o;m.push(y,-w,0),_.push(0,0,1),p.push(R/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){const R=w+u*g,y=w+u*(g+1),C=w+1+u*(g+1),L=w+1+u*g;f.push(R,y,L),f.push(y,C,L)}this.setIndex(f),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.width,t.height,t.widthSegments,t.heightSegments)}}class ud extends on{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let h=t;const d=(e-t)/s,f=new q,m=new re;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const g=o+p/i*r;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),u.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,c.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){const p=_*(i+1);for(let g=0;g<i;g++){const w=g+p,R=w,y=w+i+1,C=w+i+2,L=w+1;a.push(R,y,L),a.push(y,C,L)}}this.setIndex(a),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ud(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ri extends on{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let u=0;const c=[],h=new q,d=new q,f=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){const w=[],R=g/i,y=r+R*a,C=t*Math.cos(y),L=Math.sqrt(t*t-C*C);let k=0;g===0&&r===0?k=.5/e:g===i&&l===Math.PI&&(k=-.5/e);for(let S=0;S<=e;S++){const x=S/e,M=s+x*o;h.x=-L*Math.cos(M),h.y=C,h.z=L*Math.sin(M),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(x+k,1-R),w.push(u++)}c.push(w)}for(let g=0;g<i;g++)for(let w=0;w<e;w++){const R=c[g][w+1],y=c[g][w],C=c[g+1][w],L=c[g+1][w+1];(g!==0||r>0)&&f.push(R,y,L),(g!==i-1||l<Math.PI)&&f.push(y,C,L)}this.setIndex(f),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pi extends on{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],h=[],d=new q,f=new q,m=new q;for(let _=0;_<=i;_++){const p=r+_/i*a;for(let g=0;g<=s;g++){const w=g/s*o;f.x=(t+e*Math.cos(p))*Math.cos(w),f.y=(t+e*Math.cos(p))*Math.sin(w),f.z=e*Math.sin(p),u.push(f.x,f.y,f.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),m.subVectors(f,d).normalize(),c.push(m.x,m.y,m.z),h.push(g/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const g=(s+1)*_+p-1,w=(s+1)*(_-1)+p-1,R=(s+1)*(_-1)+p,y=(s+1)*_+p;l.push(g,w,y),l.push(w,R,y)}this.setIndex(l),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Ag extends on{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new q,o=new q;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const h=l[u],d=h.start,f=h.count;for(let m=d,_=d+f;m<_;m+=3)for(let p=0;p<3;p++){const g=a.getX(m+p),w=a.getX(m+(p+1)%3);s.fromBufferAttribute(r,g),o.fromBufferAttribute(r,w),dh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,h=3*a+(u+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,h),dh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new Ne(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function dh(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Co(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(hh(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(hh(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function kn(n){const t={};for(let e=0;e<n.length;e++){const i=Co(n[e]);for(const s in i)t[s]=i[s]}return t}function hh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}const ks={clone:Co,merge:kn};var Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends Gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Co(t.uniforms),this.uniformsGroups=Cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Sp extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class yi extends Gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lg extends Gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dg extends Gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Vl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(fh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!fh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function fh(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Ig{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,o===!1&&s.onStart!==void 0&&s.onStart(c,r,a),o=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){const h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){const f=u[h],m=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ug=new Ig;class dd{constructor(t){this.manager=t!==void 0?t:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}dd.DEFAULT_MATERIAL_NAME="__DEFAULT";const lo=new WeakMap;class Ng extends dd{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Vl.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let h=lo.get(r);h===void 0&&(h=[],lo.set(r,h)),h.push({onLoad:e,onError:s})}return r}const a=xr("img");function l(){c(),e&&e(this);const h=lo.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}lo.delete(this),o.manager.itemEnd(t)}function u(h){c(),s&&s(h),Vl.remove(`image:${t}`);const d=lo.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(h)}lo.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Vl.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class Og extends dd{constructor(t){super(t)}load(t,e,i,s){const o=new Tn,r=new Ng(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class il extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Fg extends il{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Wl=new Ze,ph=new q,mh=new q;class hd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new od,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(ph),mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Wl,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,u=s?s.y/o.y:0;t.coordinateSystem===_r||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),e.multiply(Wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const sa=new q,oa=new Po,Si=new q;let wp=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sa,oa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,oa,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(sa,oa,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,oa,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const ds=new q,gh=new re,vh=new re;class qn extends wp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,gh,vh),e.subVectors(vh,gh)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class kg extends hd{constructor(){super(new qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=To*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Ep extends il{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new kg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Bg extends hd{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class sl extends il{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Bg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class ol extends wp{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zg extends hd{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _h extends il{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new zg}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Hg extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const co=-90,uo=1;class Gg extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qn(co,uo,t,e);s.layers=this.layers,this.add(s);const o=new qn(co,uo,t,e);o.layers=this.layers,this.add(o);const r=new qn(co,uo,t,e);r.layers=this.layers,this.add(r);const a=new qn(co,uo,t,e);a.layers=this.layers,this.add(a);const l=new qn(co,uo,t,e);l.layers=this.layers,this.add(l);const u=new qn(co,uo,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const u of e)this.remove(u);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Vg extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Wg{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=$g.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function $g(){this._document.hidden===!1&&this.reset()}class pu extends vp{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const xh=new Ze;class Xg{constructor(t,e,i=0,s=1/0){this.ray=new sd(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new id,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):He("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(t,e=!0,i=[]){return mu(t,this,i,e),i.sort(yh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)mu(t[s],this,i,e);return i.sort(yh),i}}function yh(n,t){return n.distance-t.distance}function mu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)mu(o[r],t,e,!0)}}class Tp{static{Tp.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}}const Mh=new q,ra=new q,ho=new q,fo=new q,$l=new q,qg=new q,Yg=new q;class Kg{constructor(t=new q,e=new q){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Mh.subVectors(t,this.start),ra.subVectors(this.end,this.start);const i=ra.dot(ra);if(i===0)return 0;let o=ra.dot(Mh)/i;return e&&(o=Ae(o,0,1)),o}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=qg,i=Yg){const s=10000000000000001e-32;let o,r;const a=this.start,l=t.start,u=this.end,c=t.end;ho.subVectors(u,a),fo.subVectors(c,l),$l.subVectors(a,l);const h=ho.dot(ho),d=fo.dot(fo),f=fo.dot($l);if(h<=s&&d<=s)return e.copy(a),i.copy(l),e.sub(i),e.dot(e);if(h<=s)o=0,r=f/d,r=Ae(r,0,1);else{const m=ho.dot($l);if(d<=s)r=0,o=Ae(-m/h,0,1);else{const _=ho.dot(fo),p=h*d-_*_;p!==0?o=Ae((_*f-m*d)/p,0,1):o=0,r=(_*o+f)/d,r<0?(r=0,o=Ae(-m/h,0,1)):r>1&&(r=1,o=Ae((_-m)/h,0,1))}}return e.copy(a).addScaledVector(ho,o),i.copy(l).addScaledVector(fo,r),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function bh(n,t,e,i){const s=Zg(i);switch(e){case lp:return n*t;case up:return n*t/s.components*s.byteLength;case Zu:return n*t/s.components*s.byteLength;case Fs:return n*t*2/s.components*s.byteLength;case Ju:return n*t*2/s.components*s.byteLength;case cp:return n*t*3/s.components*s.byteLength;case vi:return n*t*4/s.components*s.byteLength;case ju:return n*t*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Bc:return Math.max(n,16)*Math.max(t,8)/4;case Oc:case kc:return Math.max(n,8)*Math.max(t,8)/2;case zc:case Hc:case Vc:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gc:case ka:case $c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case eu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case su:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ru:case au:case lu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cu:case uu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ba:case du:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zg(n){switch(n){case ei:case sp:return{byteLength:1,components:1};case gr:case op:case Un:return{byteLength:2,components:1};case Yu:case Ku:return{byteLength:2,components:4};case Oi:case qu:case Li:return{byteLength:4,components:1};case rp:case ap:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zu}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ap(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Jg(n){const t=new WeakMap;function e(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qg=`#ifdef USE_ALPHAHASH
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
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sv=`#ifdef USE_AOMAP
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
#endif`,ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rv=`#ifdef USE_BATCHING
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
#endif`,av=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dv=`#ifdef USE_IRIDESCENCE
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
#endif`,hv=`#ifdef USE_BUMPMAP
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mv=`#define PI 3.141592653589793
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
} // validated`,bv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sv=`vec3 transformedNormal = objectNormal;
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
#endif`,wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bv=`#ifdef USE_GRADIENTMAP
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
}`,zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wv=`#ifdef USE_ENVMAP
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
#endif`,$v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kv=`PhysicalMaterial material;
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
#endif`,Zv=`uniform sampler2D dfgLUT;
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
}`,Jv=`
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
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
#endif`,m_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M_=`#ifdef USE_NORMALMAP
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
#endif`,b_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F_=`float getShadowMask() {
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
}`,k_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q_=`uniform sampler2D t2D;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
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
}`,o1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,M1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,E1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,A1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,R1=`uniform vec3 color;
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
}`,P1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:jg,alphahash_pars_fragment:Qg,alphamap_fragment:tv,alphamap_pars_fragment:ev,alphatest_fragment:nv,alphatest_pars_fragment:iv,aomap_fragment:sv,aomap_pars_fragment:ov,batching_pars_vertex:rv,batching_vertex:av,begin_vertex:lv,beginnormal_vertex:cv,bsdfs:uv,iridescence_fragment:dv,bumpmap_pars_fragment:hv,clipping_planes_fragment:fv,clipping_planes_pars_fragment:pv,clipping_planes_pars_vertex:mv,clipping_planes_vertex:gv,color_fragment:vv,color_pars_fragment:_v,color_pars_vertex:xv,color_vertex:yv,common:Mv,cube_uv_reflection_fragment:bv,defaultnormal_vertex:Sv,displacementmap_pars_vertex:wv,displacementmap_vertex:Ev,emissivemap_fragment:Tv,emissivemap_pars_fragment:Av,colorspace_fragment:Cv,colorspace_pars_fragment:Rv,envmap_fragment:Pv,envmap_common_pars_fragment:Lv,envmap_pars_fragment:Dv,envmap_pars_vertex:Iv,envmap_physical_pars_fragment:Wv,envmap_vertex:Uv,fog_vertex:Nv,fog_pars_vertex:Ov,fog_fragment:Fv,fog_pars_fragment:kv,gradientmap_pars_fragment:Bv,lightmap_pars_fragment:zv,lights_lambert_fragment:Hv,lights_lambert_pars_fragment:Gv,lights_pars_begin:Vv,lights_toon_fragment:$v,lights_toon_pars_fragment:Xv,lights_phong_fragment:qv,lights_phong_pars_fragment:Yv,lights_physical_fragment:Kv,lights_physical_pars_fragment:Zv,lights_fragment_begin:Jv,lights_fragment_maps:jv,lights_fragment_end:Qv,lightprobes_pars_fragment:t_,logdepthbuf_fragment:e_,logdepthbuf_pars_fragment:n_,logdepthbuf_pars_vertex:i_,logdepthbuf_vertex:s_,map_fragment:o_,map_pars_fragment:r_,map_particle_fragment:a_,map_particle_pars_fragment:l_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:u_,morphinstance_vertex:d_,morphcolor_vertex:h_,morphnormal_vertex:f_,morphtarget_pars_vertex:p_,morphtarget_vertex:m_,normal_fragment_begin:g_,normal_fragment_maps:v_,normal_pars_fragment:__,normal_pars_vertex:x_,normal_vertex:y_,normalmap_pars_fragment:M_,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:S_,clearcoat_pars_fragment:w_,iridescence_pars_fragment:E_,opaque_fragment:T_,packing:A_,premultiplied_alpha_fragment:C_,project_vertex:R_,dithering_fragment:P_,dithering_pars_fragment:L_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:I_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:N_,shadowmap_vertex:O_,shadowmask_pars_fragment:F_,skinbase_vertex:k_,skinning_pars_vertex:B_,skinning_vertex:z_,skinnormal_vertex:H_,specularmap_fragment:G_,specularmap_pars_fragment:V_,tonemapping_fragment:W_,tonemapping_pars_fragment:$_,transmission_fragment:X_,transmission_pars_fragment:q_,uv_pars_fragment:Y_,uv_pars_vertex:K_,uv_vertex:Z_,worldpos_vertex:J_,background_vert:j_,background_frag:Q_,backgroundCube_vert:t1,backgroundCube_frag:e1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:o1,distance_vert:r1,distance_frag:a1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:u1,linedashed_frag:d1,meshbasic_vert:h1,meshbasic_frag:f1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:v1,meshnormal_vert:_1,meshnormal_frag:x1,meshphong_vert:y1,meshphong_frag:M1,meshphysical_vert:b1,meshphysical_frag:S1,meshtoon_vert:w1,meshtoon_frag:E1,points_vert:T1,points_frag:A1,shadow_vert:C1,shadow_frag:R1,sprite_vert:P1,sprite_frag:L1},qt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new q},probesMax:{value:new q},probesResolution:{value:new q}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Yn={basic:{uniforms:kn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:kn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:kn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:kn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:kn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:kn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:kn([qt.points,qt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:kn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:kn([qt.common,qt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:kn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:kn([qt.sprite,qt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:kn([qt.common,qt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:kn([qt.lights,qt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};Yn.physical={uniforms:kn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};const aa={r:0,b:0,g:0},D1=new Ze,Cp=new Se;Cp.set(-1,0,0,0,1,0,0,0,1);function I1(n,t,e,i,s,o){const r=new Zt(0);let a=s===!0?0:1,l,u,c=null,h=0,d=null;function f(w){let R=w.isScene===!0?w.background:null;if(R&&R.isTexture){const y=w.backgroundBlurriness>0;R=t.get(R,y)}return R}function m(w){let R=!1;const y=f(w);y===null?p(r,a):y&&y.isColor&&(p(y,1),R=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,R){const y=f(R);y&&(y.isCubeTexture||y.mapping===el)?(u===void 0&&(u=new fe(new Gn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Co(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,L,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(R.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Cp),u.material.toneMapped=Fe.getTransfer(y.colorSpace)!==We,(c!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new fe(new Fi(2,2),new gn({name:"BackgroundMaterial",uniforms:Co(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(y.colorSpace)!==We,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||h!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,h=y.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,R){w.getRGB(aa,bp(n)),e.buffers.color.setClear(aa.r,aa.g,aa.b,R,o)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,R=1){r.set(w),a=R,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,p(r,a)},render:m,addToRenderList:_,dispose:g}}function U1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(F,O,W,V,U){let z=!1;const T=h(F,V,W,O);o!==T&&(o=T,u(o.object)),z=f(F,V,W,U),z&&m(F,V,W,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,y(F,O,W,V),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function u(F){return n.bindVertexArray(F)}function c(F){return n.deleteVertexArray(F)}function h(F,O,W,V){const U=V.wireframe===!0;let z=i[O.id];z===void 0&&(z={},i[O.id]=z);const T=F.isInstancedMesh===!0?F.id:0;let N=z[T];N===void 0&&(N={},z[T]=N);let b=N[W.id];b===void 0&&(b={},N[W.id]=b);let I=b[U];return I===void 0&&(I=d(l()),b[U]=I),I}function d(F){const O=[],W=[],V=[];for(let U=0;U<e;U++)O[U]=0,W[U]=0,V[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:V,object:F,attributes:{},index:null}}function f(F,O,W,V){const U=o.attributes,z=O.attributes;let T=0;const N=W.getAttributes();for(const b in N)if(N[b].location>=0){const P=U[b];let j=z[b];if(j===void 0&&(b==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),b==="instanceColor"&&F.instanceColor&&(j=F.instanceColor)),P===void 0||P.attribute!==j||j&&P.data!==j.data)return!0;T++}return o.attributesNum!==T||o.index!==V}function m(F,O,W,V){const U={},z=O.attributes;let T=0;const N=W.getAttributes();for(const b in N)if(N[b].location>=0){let P=z[b];P===void 0&&(b==="instanceMatrix"&&F.instanceMatrix&&(P=F.instanceMatrix),b==="instanceColor"&&F.instanceColor&&(P=F.instanceColor));const j={};j.attribute=P,P&&P.data&&(j.data=P.data),U[b]=j,T++}o.attributes=U,o.attributesNum=T,o.index=V}function _(){const F=o.newAttributes;for(let O=0,W=F.length;O<W;O++)F[O]=0}function p(F){g(F,0)}function g(F,O){const W=o.newAttributes,V=o.enabledAttributes,U=o.attributeDivisors;W[F]=1,V[F]===0&&(n.enableVertexAttribArray(F),V[F]=1),U[F]!==O&&(n.vertexAttribDivisor(F,O),U[F]=O)}function w(){const F=o.newAttributes,O=o.enabledAttributes;for(let W=0,V=O.length;W<V;W++)O[W]!==F[W]&&(n.disableVertexAttribArray(W),O[W]=0)}function R(F,O,W,V,U,z,T){T===!0?n.vertexAttribIPointer(F,O,W,U,z):n.vertexAttribPointer(F,O,W,V,U,z)}function y(F,O,W,V){_();const U=V.attributes,z=W.getAttributes(),T=O.defaultAttributeValues;for(const N in z){const b=z[N];if(b.location>=0){let I=U[N];if(I===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(I=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(I=F.instanceColor)),I!==void 0){const P=I.normalized,j=I.itemSize,at=t.get(I);if(at===void 0)continue;const dt=at.buffer,xt=at.type,Ot=at.bytesPerElement,K=xt===n.INT||xt===n.UNSIGNED_INT||I.gpuType===qu;if(I.isInterleavedBufferAttribute){const tt=I.data,Et=tt.stride,Yt=I.offset;if(tt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<b.locationSize;Pt++)g(b.location+Pt,tt.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Pt=0;Pt<b.locationSize;Pt++)p(b.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let Pt=0;Pt<b.locationSize;Pt++)R(b.location+Pt,j/b.locationSize,xt,P,Et*Ot,(Yt+j/b.locationSize*Pt)*Ot,K)}else{if(I.isInstancedBufferAttribute){for(let tt=0;tt<b.locationSize;tt++)g(b.location+tt,I.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let tt=0;tt<b.locationSize;tt++)p(b.location+tt);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let tt=0;tt<b.locationSize;tt++)R(b.location+tt,j/b.locationSize,xt,P,j*Ot,j/b.locationSize*tt*Ot,K)}}else if(T!==void 0){const P=T[N];if(P!==void 0)switch(P.length){case 2:n.vertexAttrib2fv(b.location,P);break;case 3:n.vertexAttrib3fv(b.location,P);break;case 4:n.vertexAttrib4fv(b.location,P);break;default:n.vertexAttrib1fv(b.location,P)}}}}w()}function C(){x();for(const F in i){const O=i[F];for(const W in O){const V=O[W];for(const U in V){const z=V[U];for(const T in z)c(z[T].object),delete z[T];delete V[U]}}delete i[F]}}function L(F){if(i[F.id]===void 0)return;const O=i[F.id];for(const W in O){const V=O[W];for(const U in V){const z=V[U];for(const T in z)c(z[T].object),delete z[T];delete V[U]}}delete i[F.id]}function k(F){for(const O in i){const W=i[O];for(const V in W){const U=W[V];if(U[F.id]===void 0)continue;const z=U[F.id];for(const T in z)c(z[T].object),delete z[T];delete U[F.id]}}}function S(F){for(const O in i){const W=i[O],V=F.isInstancedMesh===!0?F.id:0,U=W[V];if(U!==void 0){for(const z in U){const T=U[z];for(const N in T)c(T[N].object),delete T[N];delete U[z]}delete W[V],Object.keys(W).length===0&&delete i[O]}}}function x(){M(),r=!0,o!==s&&(o=s,u(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:x,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfObject:S,releaseStatesOfProgram:k,initAttributes:_,enableAttribute:p,disableUnusedAttributes:w}}function N1(n,t,e){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),e.update(u,i,c))}function a(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];e.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function O1(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const k=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(k){return!(k!==vi&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(k){const S=k===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==ei&&k!==Li&&!S&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(k){if(k==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const c=l(u);c!==u&&(_e("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:R,maxFragmentUniforms:y,maxSamples:C,samples:L}}function F1(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new fs,a=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){e=c(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||o&&!p)o?c(null):u();else{const w=o?0:i,R=w*4;let y=g.clippingState||null;l.value=y,y=c(m,d,R,f);for(let C=0;C!==R;++C)y[C]=e[C];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,d,f,m){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=f+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let R=0,y=f;R!==_;++R,y+=4)r.copy(h[R]).applyMatrix4(w,a),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const Mo=4,k1=6,B1=20,z1=256,Xo=new ol,Sh=new Zt;let Xl=null,ql=0,Yl=0,Kl=!1;const H1=new q,As=new q;class wh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=H1}=o;Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=Kl,t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===Eo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Un,format:vi,colorSpace:za,depthBuffer:!1},s=Eh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(t,e,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=G1(o)),this._blurMaterial=W1(o,t,e),this._ggxMaterial=V1(o,t,e)}return s}_compileMaterial(t){const e=new fe(new on,t);this._renderer.compile(e,Xo)}_sceneToCubeUV(t,e,i,s,o){const l=new qn(90,1,e,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Sh),h.toneMapping=Ni,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new fe(new Gn,new ci({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let g=!1;const w=t.background;w?w.isColor&&(p.color.copy(w),t.background=null,g=!0):(p.color.copy(Sh),g=!0);for(let R=0;R<6;R++){const y=R%3;y===0?(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[R],o.y,o.z)):y===1?(l.up.set(0,0,u[R]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[R],o.z)):(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[R]));const C=this._cubeSize;po(s,y*C,R>2?C:0,C,C),h.setRenderTarget(s),g&&h.render(_,l),h.render(t,l)}h.toneMapping=f,h.autoClear=d,t.background=w}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Os||t.mapping===Eo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;po(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Xo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),h=Math.sqrt(u*u-c*c),d=u*1.25,f=h*d,{_lodMax:m}=this,_=this._sizeLods[i],p=3*_*(i>m-Mo?i-m+Mo:0),g=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,po(o,p,g,3*_,2*_),s.setRenderTarget(o),s.render(a,Xo),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=m-i,po(t,p,g,3*_,2*_),s.setRenderTarget(t),s.render(a,Xo)}_blur(t,e,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,r),this._blurPass(o,t,i,i,r)}_blurPass(t,e,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=t.texture,u.sigma.value=o,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],h=3*c*(s>this._lodMax-Mo?s-this._lodMax+Mo:0),d=4*(this._cubeSize-c);po(e,h,d,3*c,2*c),r.setRenderTarget(e),r.render(l,Xo)}}function G1(n){const t=[],e=[];let i=n;const s=n-Mo+1+k1;for(let o=0;o<s;o++){const r=Math.pow(2,i);t.push(r);const a=1/(r-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],h=6,d=6,f=3,m=new Float32Array(f*d*h),_=new Float32Array(f*d*h);for(let g=0;g<h;g++){const w=g%3*2/3-1,R=g>2?0:-1,y=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];m.set(y,f*d*g);for(let C=0;C<d;C++){const L=c[C*2]*2-1,k=c[C*2+1]*2-1;g===0?As.set(1,k,L):g===1?As.set(-L,1,-k):g===2?As.set(-L,k,1):g===3?As.set(-1,k,-L):g===4?As.set(-L,-1,k):As.set(L,k,-1),As.toArray(_,(g*d+C)*f)}}const p=new on;p.setAttribute("position",new Hn(m,f)),p.setAttribute("outputDirection",new Hn(_,f)),e.push(new fe(p,null)),i>Mo&&i--}return{lodMeshes:e,sizeLods:t}}function Eh(n,t,e){const i=new An(n,t,e);return i.texture.mapping=el,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function po(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function V1(n,t,e){return new gn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:z1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function W1(n,t,e){return new gn({name:"SphericalGaussianBlur",defines:{SAMPLES:B1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Th(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Ah(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function rl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Rp extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),o=new gn({name:"CubemapFromEquirect",uniforms:Co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Ui});o.uniforms.tEquirect.value=e;const r=new fe(s,o),a=e.minFilter;return e.minFilter===Ds&&(e.minFilter=Mn),new Gg(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}function $1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===vl||f===_l)if(t.has(d)){const m=t.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new Rp(m.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",u),a(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,m=f===vl||f===_l,_=f===Os||f===Eo;if(m||_){let p=e.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new wh(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const w=d.image;return m&&w&&w.height>0||_&&w&&l(w)?(i===null&&(i=new wh(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,f){return f===vl?d.mapping=Os:f===_l&&(d.mapping=Eo),d}function l(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function u(d){const f=d.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function X1(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&So("WebGLRenderer: "+i+" extension not supported."),s}}}function q1(n,t,e,i){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,m=h.attributes.position;let _=0;if(m===void 0)return;if(f!==null){const w=f.array;_=f.version;for(let R=0,y=w.length;R<y;R+=3){const C=w[R+0],L=w[R+1],k=w[R+2];d.push(C,L,L,k,k,C)}}else{const w=m.array;_=m.version;for(let R=0,y=w.length/3-1;R<y;R+=3){const C=R+0,L=R+1,k=R+2;d.push(C,L,L,k,k,C)}}const p=new(m.count>=65535?gp:mp)(d,1);p.version=_;const g=o.get(h);g&&t.remove(g),o.set(h,p)}function c(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function Y1(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*r),e.update(d,i,1)}function u(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,o,h*r,f),e.update(d,i,f))}function c(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function K1(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:He("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Z1(n,t,e){const i=new WeakMap,s=new Ke;function o(r,a,l){const u=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let x=function(){k.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let R=0;f===!0&&(R=1),m===!0&&(R=2),_===!0&&(R=3);let y=a.attributes.position.count*R,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const L=new Float32Array(y*C*4*h),k=new fp(L,y,C,h);k.type=Li,k.needsUpdate=!0;const S=R*4;for(let M=0;M<h;M++){const F=p[M],O=g[M],W=w[M],V=y*C*4*M;for(let U=0;U<F.count;U++){const z=U*S;f===!0&&(s.fromBufferAttribute(F,U),L[V+z+0]=s.x,L[V+z+1]=s.y,L[V+z+2]=s.z,L[V+z+3]=0),m===!0&&(s.fromBufferAttribute(O,U),L[V+z+4]=s.x,L[V+z+5]=s.y,L[V+z+6]=s.z,L[V+z+7]=0),_===!0&&(s.fromBufferAttribute(W,U),L[V+z+8]=s.x,L[V+z+9]=s.y,L[V+z+10]=s.z,L[V+z+11]=W.itemSize===4?s.w:1)}}d={count:h,texture:k,size:new re(y,C)},i.set(a,d),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function J1(n,t,e,i,s){let o=new WeakMap;function r(u){const c=s.render.frame,h=u.geometry,d=t.get(u,h);if(o.get(d)!==c&&(t.update(d),o.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==c&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return d}function a(){o=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const j1={[Hu]:"LINEAR_TONE_MAPPING",[Gu]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[tl]:"ACES_FILMIC_TONE_MAPPING",[$u]:"AGX_TONE_MAPPING",[Xu]:"NEUTRAL_TONE_MAPPING",[Wu]:"CUSTOM_TONE_MAPPING"};function Q1(n,t,e,i,s,o){const r=new An(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new on;u.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ne([0,2,0,0,2,0],2));const c=new Sp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new fe(u,c),d=new ol(-1,1,1,-1,0,1);let f=null,m=null,_=!1,p,g=null,w=[],R=!1;this.setSize=function(y,C){r.setSize(y,C),a!==null&&a.setSize(y,C),l!==null&&l.setSize(y,C);for(let L=0;L<w.length;L++){const k=w[L];k.setSize&&k.setSize(y,C)}},this.setEffects=function(y){w=y,R=w.length>0&&w[0].isRenderPass===!0;const C=r.width,L=r.height;w.length>0&&a===null&&(a=new An(C,L,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new An(C,L,{type:Un,depthBuffer:!1,stencilBuffer:!1}));for(let k=0;k<w.length;k++){const S=w[k];S.setSize&&S.setSize(C,L)}},this.begin=function(y,C){if(_||y.toneMapping===Ni&&w.length===0)return!1;if(g=C,C!==null){const L=C.width,k=C.height;(r.width!==L||r.height!==k)&&this.setSize(L,k)}return R===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=Ni,!0},this.hasRenderPass=function(){return R},this.end=function(y,C){y.toneMapping=p,_=!0;let L=r,k=a;for(let S=0;S<w.length;S++){const x=w[S];x.enabled!==!1&&(x.render(y,k,L,C),x.needsSwap!==!1&&(L=k,k=k===a?l:a))}if(f!==y.outputColorSpace||m!==y.toneMapping){f=y.outputColorSpace,m=y.toneMapping,c.defines={},Fe.getTransfer(f)===We&&(c.defines.SRGB_TRANSFER="");const S=j1[m];S&&(c.defines[S]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(g),y.render(h,d),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const Pp=new Tn,gu=new Mr(1,1),Lp=new fp,Dp=new rg,Ip=new yp,Ch=[],Rh=[],Ph=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function Do(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Ch[s];if(o===void 0&&(o=new Float32Array(s),Ch[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function _n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function al(n,t){let e=Rh[t];e===void 0&&(e=new Int32Array(t),Rh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function tx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ex(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function nx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function ix(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function sx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;Dh.set(i),n.uniformMatrix2fv(this.addr,!1,Dh),xn(e,i)}}function ox(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;Lh.set(i),n.uniformMatrix3fv(this.addr,!1,Lh),xn(e,i)}}function rx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,i))return;Ph.set(i),n.uniformMatrix4fv(this.addr,!1,Ph),xn(e,i)}}function ax(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function cx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function ux(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function dx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function fx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function px(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function mx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(gu.compareFunction=e.isReversedDepthBuffer()?td:Qu,o=gu):o=Pp,e.setTexture2D(t||o,s)}function gx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Dp,s)}function vx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ip,s)}function _x(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Lp,s)}function xx(n){switch(n){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return ox;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return ux;case 5125:return dx;case 36294:return hx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return _x}}function yx(n,t){n.uniform1fv(this.addr,t)}function Mx(n,t){const e=Do(t,this.size,2);n.uniform2fv(this.addr,e)}function bx(n,t){const e=Do(t,this.size,3);n.uniform3fv(this.addr,e)}function Sx(n,t){const e=Do(t,this.size,4);n.uniform4fv(this.addr,e)}function wx(n,t){const e=Do(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ex(n,t){const e=Do(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Tx(n,t){const e=Do(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ax(n,t){n.uniform1iv(this.addr,t)}function Cx(n,t){n.uniform2iv(this.addr,t)}function Rx(n,t){n.uniform3iv(this.addr,t)}function Px(n,t){n.uniform4iv(this.addr,t)}function Lx(n,t){n.uniform1uiv(this.addr,t)}function Dx(n,t){n.uniform2uiv(this.addr,t)}function Ix(n,t){n.uniform3uiv(this.addr,t)}function Ux(n,t){n.uniform4uiv(this.addr,t)}function Nx(n,t,e){const i=this.cache,s=t.length,o=al(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=gu:r=Pp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function Ox(n,t,e){const i=this.cache,s=t.length,o=al(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Dp,o[r])}function Fx(n,t,e){const i=this.cache,s=t.length,o=al(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Ip,o[r])}function kx(n,t,e){const i=this.cache,s=t.length,o=al(e,s);_n(i,o)||(n.uniform1iv(this.addr,o),xn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Lp,o[r])}function Bx(n){switch(n){case 5126:return yx;case 35664:return Mx;case 35665:return bx;case 35666:return Sx;case 35674:return wx;case 35675:return Ex;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Cx;case 35668:case 35672:return Rx;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Dx;case 36295:return Ix;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return kx}}class zx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xx(e.type)}}class Hx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bx(e.type)}}class Gx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Zl=/(\w+)(\])?(\[|\.)?/g;function Ih(n,t){n.seq.push(t),n.map[t.id]=t}function Vx(n,t,e){const i=n.name,s=i.length;for(Zl.lastIndex=0;;){const o=Zl.exec(i),r=Zl.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){Ih(e,u===void 0?new zx(a,n,t):new Hx(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Gx(a),Ih(e,h)),e=h}}}class Pa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Vx(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Uh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Wx=37297;let $x=0;function Xx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Nh=new Se;function qx(n){Fe._getMatrix(Nh,Fe.workingColorSpace,n);const t=`mat3( ${Nh.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(n)){case Ha:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Oh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Xx(n.getShaderSource(t),a)}else return o}function Yx(n,t){const e=qx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Kx={[Hu]:"Linear",[Gu]:"Reinhard",[Vu]:"Cineon",[tl]:"ACESFilmic",[$u]:"AgX",[Xu]:"Neutral",[Wu]:"Custom"};function Zx(n,t){const e=Kx[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const la=new q;function Jx(){Fe.getLuminanceCoefficients(la);const n=la.x.toFixed(4),t=la.y.toFixed(4),e=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function Qx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ty(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function ir(n){return n!==""}function Fh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(ey,iy)}const ny=new Map;function iy(n,t){let e=Ce[t];if(e===void 0){const i=ny.get(t);if(i!==void 0)e=Ce[i],_e('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return vu(e)}const sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(n){return n.replace(sy,oy)}function oy(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function zh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const ry={[rr]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function ay(n){return ry[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ly={[Os]:"ENVMAP_TYPE_CUBE",[Eo]:"ENVMAP_TYPE_CUBE",[el]:"ENVMAP_TYPE_CUBE_UV"};function cy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":ly[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const uy={[Eo]:"ENVMAP_MODE_REFRACTION"};function dy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":uy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const hy={[np]:"ENVMAP_BLENDING_MULTIPLY",[Sm]:"ENVMAP_BLENDING_MIX",[wm]:"ENVMAP_BLENDING_ADD"};function fy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hy[n.combine]||"ENVMAP_BLENDING_NONE"}function py(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function my(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=ay(e),u=cy(e),c=dy(e),h=fy(e),d=py(e),f=jx(e),m=Qx(o),_=s.createProgram();let p,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ir).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ir).join(`
`),g.length>0&&(g+=`
`)):(p=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),g=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Ce.tonemapping_pars_fragment:"",e.toneMapping!==Ni?Zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,Yx("linearToOutputTexel",e.outputColorSpace),Jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ir).join(`
`)),r=vu(r),r=Fh(r,e),r=kh(r,e),a=vu(a),a=Fh(a,e),a=kh(a,e),r=Bh(r),a=Bh(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const R=w+p+r,y=w+g+a,C=Uh(s,s.VERTEX_SHADER,R),L=Uh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,C),s.attachShader(_,L),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function k(F){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(C)||"",V=s.getShaderInfoLog(L)||"",U=O.trim(),z=W.trim(),T=V.trim();let N=!0,b=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,L);else{const I=Oh(s,C,"vertex"),P=Oh(s,L,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+U+`
`+I+`
`+P)}else U!==""?_e("WebGLProgram: Program Info Log:",U):(z===""||T==="")&&(b=!1);b&&(F.diagnostics={runnable:N,programLog:U,vertexShader:{log:z,prefix:p},fragmentShader:{log:T,prefix:g}})}s.deleteShader(C),s.deleteShader(L),S=new Pa(s,_),x=ty(s,_)}let S;this.getUniforms=function(){return S===void 0&&k(this),S};let x;this.getAttributes=function(){return x===void 0&&k(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Wx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$x++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=L,this}let gy=0;class vy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new _y(t),e.set(t,i)),i}}class _y{constructor(t){this.id=gy++,this.code=t,this.usedTimes=0}}function xy(n){return n===Fs||n===ka||n===Ba}function yy(n,t,e,i,s,o){const r=new id,a=new vy,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return l.add(S),S===0?"uv":`uv${S}`}function _(S,x,M,F,O,W){const V=F.fog,U=O.geometry,z=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,T=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,N=t.get(S.envMap||z,T),b=N&&N.mapping===el?N.image.height:null,I=f[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&_e("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const P=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=P!==void 0?P.length:0;let at=0;U.morphAttributes.position!==void 0&&(at=1),U.morphAttributes.normal!==void 0&&(at=2),U.morphAttributes.color!==void 0&&(at=3);let dt,xt,Ot,K;if(I){const Oe=Yn[I];dt=Oe.vertexShader,xt=Oe.fragmentShader}else{dt=S.vertexShader,xt=S.fragmentShader;const Oe=a.getVertexShaderStage(S),Be=a.getFragmentShaderStage(S);a.update(S,Oe,Be),Ot=Oe.id,K=Be.id}const tt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),Yt=O.isInstancedMesh===!0,Pt=O.isBatchedMesh===!0,Qt=!!S.map,pe=!!S.matcap,ae=!!N,ve=!!S.aoMap,Le=!!S.lightMap,be=!!S.bumpMap&&S.wireframe===!1,Me=!!S.normalMap,De=!!S.displacementMap,cn=!!S.emissiveMap,Ve=!!S.metalnessMap,Je=!!S.roughnessMap,et=S.anisotropy>0,Qe=S.clearcoat>0,Ie=S.dispersion>0,X=S.retroreflectivity>0,A=S.iridescence>0,st=S.sheen>0,lt=S.transmission>0,mt=et&&!!S.anisotropyMap,Dt=Qe&&!!S.clearcoatMap,Bt=Qe&&!!S.clearcoatNormalMap,pt=Qe&&!!S.clearcoatRoughnessMap,gt=A&&!!S.iridescenceMap,It=A&&!!S.iridescenceThicknessMap,se=st&&!!S.sheenColorMap,Gt=st&&!!S.sheenRoughnessMap,Ft=!!S.specularMap,ie=!!S.specularColorMap,ce=!!S.specularIntensityMap,ee=lt&&!!S.transmissionMap,it=lt&&!!S.thicknessMap,Vt=!!S.gradientMap,ft=!!S.alphaMap,Nt=S.alphaTest>0,Wt=!!S.alphaHash,vt=!!S.extensions;let ne=Ni;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ne=n.toneMapping);const te={shaderID:I,shaderType:S.type,shaderName:S.name,vertexShader:dt,fragmentShader:xt,defines:S.defines,customVertexShaderID:Ot,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&O._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&O.instanceColor!==null,instancingMorph:Yt&&O.morphTexture!==null,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Qt,matcap:pe,envMap:ae,envMapMode:ae&&N.mapping,envMapCubeUVHeight:b,aoMap:ve,lightMap:Le,bumpMap:be,normalMap:Me,displacementMap:De,emissiveMap:cn,normalMapObjectSpace:Me&&S.normalMapType===Am,normalMapTangentSpace:Me&&S.normalMapType===hu,packedNormalMap:Me&&S.normalMapType===hu&&xy(S.normalMap.format),metalnessMap:Ve,roughnessMap:Je,anisotropy:et,anisotropyMap:mt,clearcoat:Qe,clearcoatMap:Dt,clearcoatNormalMap:Bt,clearcoatRoughnessMap:pt,dispersion:Ie,retroreflection:X,iridescence:A,iridescenceMap:gt,iridescenceThicknessMap:It,sheen:st,sheenColorMap:se,sheenRoughnessMap:Gt,specularMap:Ft,specularColorMap:ie,specularIntensityMap:ce,transmission:lt,transmissionMap:ee,thicknessMap:it,gradientMap:Vt,opaque:S.transparent===!1&&S.blending===ar&&S.alphaToCoverage===!1,alphaMap:ft,alphaTest:Nt,alphaHash:Wt,combine:S.combine,mapUv:Qt&&m(S.map.channel),aoMapUv:ve&&m(S.aoMap.channel),lightMapUv:Le&&m(S.lightMap.channel),bumpMapUv:be&&m(S.bumpMap.channel),normalMapUv:Me&&m(S.normalMap.channel),displacementMapUv:De&&m(S.displacementMap.channel),emissiveMapUv:cn&&m(S.emissiveMap.channel),metalnessMapUv:Ve&&m(S.metalnessMap.channel),roughnessMapUv:Je&&m(S.roughnessMap.channel),anisotropyMapUv:mt&&m(S.anisotropyMap.channel),clearcoatMapUv:Dt&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:It&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:se&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&m(S.sheenRoughnessMap.channel),specularMapUv:Ft&&m(S.specularMap.channel),specularColorMapUv:ie&&m(S.specularColorMap.channel),specularIntensityMapUv:ce&&m(S.specularIntensityMap.channel),transmissionMapUv:ee&&m(S.transmissionMap.channel),thicknessMapUv:it&&m(S.thicknessMap.channel),alphaMapUv:ft&&m(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Me||et),vertexNormals:!!U.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(Qt||ft),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||U.attributes.normal===void 0&&Me===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Et,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:at,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Qt&&S.map.isVideoTexture===!0&&Fe.getTransfer(S.map.colorSpace)===We,decodeVideoTextureEmissive:cn&&S.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(S.emissiveMap.colorSpace)===We,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ai,flipSided:S.side===Zn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:vt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&S.extensions.multiDraw===!0||Pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const M in S.defines)x.push(M),x.push(S.defines[M]);return S.isRawShaderMaterial===!1&&(g(x,S),w(x,S),x.push(n.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function g(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numSunLights),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numSunLightShadows),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function w(S,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),S.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),S.push(r.mask)}function R(S){const x=f[S.type];let M;if(x){const F=Yn[x];M=ks.clone(F.uniforms)}else M=S.uniforms;return M}function y(S,x){let M=c.get(x);return M!==void 0?++M.usedTimes:(M=new my(n,x,S,s),u.push(M),c.set(x,M)),M}function C(S){if(--S.usedTimes===0){const x=u.indexOf(S);u[x]=u[u.length-1],u.pop(),c.delete(S.cacheKey),S.destroy()}}function L(S){a.remove(S)}function k(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:R,acquireProgram:y,releaseProgram:C,releaseShaderCache:L,programs:u,dispose:k}}function My(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function by(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Hh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gh(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,p,g){let w=n[t];return w===void 0?(w={id:d.id,object:d,geometry:f,material:m,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},n[t]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=m,w.materialVariant=r(d),w.groupOrder=_,w.renderOrder=d.renderOrder,w.z=p,w.group=g),t++,w}function l(d,f,m,_,p,g,w){w.reversedDepth===!0&&(p=-p);const R=a(d,f,m,_,p,g);m.transmission>0?i.push(R):m.transparent===!0?s.push(R):e.push(R)}function u(d,f,m,_,p,g){const w=a(d,f,m,_,p,g);m.transmission>0?i.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function c(d,f){e.length>1&&e.sort(d||by),i.length>1&&i.sort(f||Hh),s.length>1&&s.sort(f||Hh)}function h(){for(let d=t,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:u,finish:h,sort:c}}function Sy(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Gh,n.set(i,[r])):s>=o.length?(r=new Gh,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function wy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Zt};break;case"SpotLight":e={position:new q,direction:new q,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function Ey(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Ty=0;function Ay(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Cy(n){const t=new wy,e=Ey(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new q);const s=new q,o=new Ze,r=new Ze;function a(u){let c=0,h=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,w=0,R=0,y=0,C=0,L=0,k=0,S=0,x=0,M=0;u.sort(Ay);for(let O=0,W=u.length;O<W;O++){const V=u[O],U=V.color,z=V.intensity,T=V.distance;let N=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Fs?N=V.shadow.map.texture:N=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)c+=U.r*z,h+=U.g*z,d+=U.b*z;else if(V.isLightProbe){for(let b=0;b<9;b++)i.probe[b].addScaledVector(V.sh.coefficients[b],z);M++}else if(V.isSunLight){const b=t.get(V);if(b.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const I=V.shadow,P=e.get(V);P.shadowIntensity=I.intensity,P.shadowBias=I.bias,P.shadowNormalBias=I.normalBias,P.shadowRadius=I.radius,P.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),i.sunShadow[m]=P,i.sunShadowMap[m]=N;const j=I.getViewportCount();for(let at=0;at<j;at++)i.sunShadowMatrix[_+at]=I.getMatrix(at),i.sunShadowCascade[_+at]=I._cascadeData[at];_+=j,m++}i.sun[f]=b,f++}else if(V.isDirectionalLight){const b=t.get(V);if(b.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const I=V.shadow,P=e.get(V);P.shadowIntensity=I.intensity,P.shadowBias=I.bias,P.shadowNormalBias=I.normalBias,P.shadowRadius=I.radius,P.shadowMapSize=I.mapSize,i.directionalShadow[p]=P,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=V.shadow.matrix,C++}i.directional[p]=b,p++}else if(V.isSpotLight){const b=t.get(V);b.position.setFromMatrixPosition(V.matrixWorld),b.color.copy(U).multiplyScalar(z),b.distance=T,b.coneCos=Math.cos(V.angle),b.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),b.decay=V.decay,i.spot[w]=b;const I=V.shadow;if(V.map&&(i.spotLightMap[S]=V.map,S++,I.updateMatrices(V),V.castShadow&&x++),i.spotLightMatrix[w]=I.matrix,V.castShadow){const P=e.get(V);P.shadowIntensity=I.intensity,P.shadowBias=I.bias,P.shadowNormalBias=I.normalBias,P.shadowRadius=I.radius,P.shadowMapSize=I.mapSize,i.spotShadow[w]=P,i.spotShadowMap[w]=N,k++}w++}else if(V.isRectAreaLight){const b=t.get(V);b.color.copy(U).multiplyScalar(z),b.halfWidth.set(V.width*.5,0,0),b.halfHeight.set(0,V.height*.5,0),i.rectArea[R]=b,R++}else if(V.isPointLight){const b=t.get(V);if(b.color.copy(V.color).multiplyScalar(V.intensity),b.distance=V.distance,b.decay=V.decay,V.castShadow){const I=V.shadow,P=e.get(V);P.shadowIntensity=I.intensity,P.shadowBias=I.bias,P.shadowNormalBias=I.normalBias,P.shadowRadius=I.radius,P.shadowMapSize=I.mapSize,P.shadowCameraNear=I.camera.near,P.shadowCameraFar=I.camera.far,i.pointShadow[g]=P,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=V.shadow.matrix,L++}i.point[g]=b,g++}else if(V.isHemisphereLight){const b=t.get(V);b.skyColor.copy(V.color).multiplyScalar(z),b.groundColor.copy(V.groundColor).multiplyScalar(z),i.hemi[y]=b,y++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qt.LTC_FLOAT_1,i.rectAreaLTC2=qt.LTC_FLOAT_2):(i.rectAreaLTC1=qt.LTC_HALF_1,i.rectAreaLTC2=qt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const F=i.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==g||F.spotLength!==w||F.rectAreaLength!==R||F.hemiLength!==y||F.numSunShadows!==m||F.numDirectionalShadows!==C||F.numPointShadows!==L||F.numSpotShadows!==k||F.numSpotMaps!==S||F.numLightProbes!==M)&&(i.sun.length=f,i.directional.length=p,i.spot.length=w,i.rectArea.length=R,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=k,i.spotShadowMap.length=k,i.spotLightMatrix.length=k+S-x,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=M,F.sunLength=f,F.directionalLength=p,F.pointLength=g,F.spotLength=w,F.rectAreaLength=R,F.hemiLength=y,F.numSunShadows=m,F.numDirectionalShadows=C,F.numPointShadows=L,F.numSpotShadows=k,F.numSpotMaps=S,F.numLightProbes=M,i.version=Ty++)}function l(u,c){let h=0,d=0,f=0,m=0,_=0,p=0;const g=c.matrixWorldInverse;for(let w=0,R=u.length;w<R;w++){const y=u[w];if(y.isSunLight){const C=i.sun[h];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(g),h++}else if(y.isDirectionalLight){const C=i.directional[d];C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(y.isSpotLight){const C=i.spot[m];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(y.isRectAreaLight){const C=i.rectArea[_];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),r.identity(),o.copy(y.matrixWorld),o.premultiply(g),r.extractRotation(o),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),_++}else if(y.isPointLight){const C=i.point[f];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const C=i.hemi[p];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Vh(n){const t=new Cy(n),e=[],i=[],s=[];function o(d){h.camera=d,e.length=0,i.length=0,s.length=0}function r(d){e.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){t.setup(e)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function Ry(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Vh(n),t.set(s,[a])):o>=r.length?(a=new Vh(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`,Dy=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Iy=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Wh=new Ze,qo=new q,Jl=new q;function Uy(n,t,e){let i=new od;const s=new re,o=new re,r=new Ke,a=new Lg,l=new Dg,u={},c=e.maxTextureSize,h={[Ns]:Zn,[Zn]:Ns,[ai]:ai},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Py,fragmentShader:Ly}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new on;m.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new fe(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let g=this.type;this.render=function(L,k,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;this.type===sm&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);const x=n.getRenderTarget(),M=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ui),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const W=g!==this.type;W&&k.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(U=>U.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,U=L.length;V<U;V++){const z=L[V],T=z.shadow;if(T===void 0){_e("WebGLShadowMap:",z,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);const N=T.getFrameExtents();s.multiply(N),o.copy(T.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/N.x),s.x=o.x*N.x,T.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/N.y),s.y=o.y*N.y,T.mapSize.y=o.y));const b=n.state.buffers.depth.getReversed();if(T.camera._reversedDepth=b,T.map===null||W===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===nr){if(z.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new An(s.x,s.y,{format:Fs,type:Un,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),T.map.texture.name=z.name+".shadowMap",T.map.depthTexture=new Mr(s.x,s.y,Li),T.map.depthTexture.name=z.name+".shadowMapDepth",T.map.depthTexture.format=ns,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=En,T.map.depthTexture.magFilter=En}else z.isPointLight?(T.map=new Rp(s.x),T.map.depthTexture=new Tg(s.x,Oi)):(T.map=new An(s.x,s.y),T.map.depthTexture=new Mr(s.x,s.y,Oi)),T.map.depthTexture.name=z.name+".shadowMap",T.map.depthTexture.format=ns,this.type===rr?(T.map.depthTexture.compareFunction=b?td:Qu,T.map.depthTexture.minFilter=Mn,T.map.depthTexture.magFilter=Mn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=En,T.map.depthTexture.magFilter=En);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);const I=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();z.isPointLight!==!0&&T.updateMatrices(z,S);for(let P=0;P<I;P++){const j=T.getCamera(P);if(z.isPointLight){const at=T.camera,dt=T.matrix,xt=z.distance||at.far;xt!==at.far&&(at.far=xt,at.updateProjectionMatrix()),qo.setFromMatrixPosition(z.matrixWorld),at.position.copy(qo),Jl.copy(at.position),Jl.add(Dy[P]),at.up.copy(Iy[P]),at.lookAt(Jl),at.updateMatrixWorld(),dt.makeTranslation(-qo.x,-qo.y,-qo.z),Wh.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),T._frustum.setFromProjectionMatrix(Wh,at.coordinateSystem,at.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)n.setRenderTarget(T.map,P),n.clear();else{P===0&&(n.setRenderTarget(T.map),n.clear());const at=T.getViewport(P);r.set(o.x*at.x,o.y*at.y,o.x*at.z,o.y*at.w),O.viewport(r)}i=T.getFrustum(P),y(k,S,j,z,this.type)}T.isPointLightShadow!==!0&&this.type===nr&&w(T,S),T.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(x,M,F)};function w(L,k){const S=t.update(_);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null?L.mapPass=new An(s.x,s.y,{format:Fs,type:Un}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),d.uniforms.shadow_pass.value=L.map.depthTexture,d.uniforms.resolution.value.set(L.map.width,L.map.height),d.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(k,null,S,d,_,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(k,null,S,f,_,null)}function R(L,k,S,x){let M=null;const F=S.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)M=F;else if(M=S.isPointLight===!0?l:a,n.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){const O=M.uuid,W=k.uuid;let V=u[O];V===void 0&&(V={},u[O]=V);let U=V[W];U===void 0&&(U=M.clone(),V[W]=U,k.addEventListener("dispose",C)),M=U}if(M.visible=k.visible,M.wireframe=k.wireframe,x===nr?M.side=k.shadowSide!==null?k.shadowSide:k.side:M.side=k.shadowSide!==null?k.shadowSide:h[k.side],M.alphaMap=k.alphaMap,M.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,M.map=k.map,M.clipShadows=k.clipShadows,M.clippingPlanes=k.clippingPlanes,M.clipIntersection=k.clipIntersection,M.displacementMap=k.displacementMap,M.displacementScale=k.displacementScale,M.displacementBias=k.displacementBias,M.wireframeLinewidth=k.wireframeLinewidth,M.linewidth=k.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=n.properties.get(M);O.light=S}return M}function y(L,k,S,x,M){if(L.visible===!1)return;if(L.layers.test(k.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===nr)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,L.matrixWorld);const W=t.update(L),V=L.material;if(Array.isArray(V)){const U=W.groups;for(let z=0,T=U.length;z<T;z++){const N=U[z],b=V[N.materialIndex];if(b&&b.visible){const I=R(L,b,x,M);L.onBeforeShadow(n,L,k,S,W,I,N),n.renderBufferDirect(S,null,W,I,L,N),L.onAfterShadow(n,L,k,S,W,I,N)}}}else if(V.visible){const U=R(L,V,x,M);L.onBeforeShadow(n,L,k,S,W,U,null),n.renderBufferDirect(S,null,W,U,L,null),L.onAfterShadow(n,L,k,S,W,U,null)}}const O=L.children;for(let W=0,V=O.length;W<V;W++)y(O[W],k,S,x,M)}function C(L){L.target.removeEventListener("dispose",C);for(const S in u){const x=u[S],M=L.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}function Ny(n,t){function e(){let it=!1;const Vt=new Ke;let ft=null;const Nt=new Ke(0,0,0,0);return{setMask:function(Wt){ft!==Wt&&!it&&(n.colorMask(Wt,Wt,Wt,Wt),ft=Wt)},setLocked:function(Wt){it=Wt},setClear:function(Wt,vt,ne,te,Oe){Oe===!0&&(Wt*=te,vt*=te,ne*=te),Vt.set(Wt,vt,ne,te),Nt.equals(Vt)===!1&&(n.clearColor(Wt,vt,ne,te),Nt.copy(Vt))},reset:function(){it=!1,ft=null,Nt.set(-1,0,0,0)}}}function i(){let it=!1,Vt=!1,ft=null,Nt=null,Wt=null;return{setReversed:function(vt){if(Vt!==vt){const ne=t.get("EXT_clip_control");vt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),Vt=vt;const te=Wt;Wt=null,this.setClear(te)}},getReversed:function(){return Vt},setTest:function(vt){vt?tt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(vt){ft!==vt&&!it&&(n.depthMask(vt),ft=vt)},setFunc:function(vt){if(Vt&&(vt=km[vt]),Nt!==vt){switch(vt){case Cc:n.depthFunc(n.NEVER);break;case Rc:n.depthFunc(n.ALWAYS);break;case Pc:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case Lc:n.depthFunc(n.EQUAL);break;case Dc:n.depthFunc(n.GEQUAL);break;case Ic:n.depthFunc(n.GREATER);break;case Uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=vt}},setLocked:function(vt){it=vt},setClear:function(vt){Wt!==vt&&(Wt=vt,Vt&&(vt=1-vt),n.clearDepth(vt))},reset:function(){it=!1,ft=null,Nt=null,Wt=null,Vt=!1}}}function s(){let it=!1,Vt=null,ft=null,Nt=null,Wt=null,vt=null,ne=null,te=null,Oe=null;return{setTest:function(Be){it||(Be?tt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(Be){Vt!==Be&&!it&&(n.stencilMask(Be),Vt=Be)},setFunc:function(Be,un,Cn){(ft!==Be||Nt!==un||Wt!==Cn)&&(n.stencilFunc(Be,un,Cn),ft=Be,Nt=un,Wt=Cn)},setOp:function(Be,un,Cn){(vt!==Be||ne!==un||te!==Cn)&&(n.stencilOp(Be,un,Cn),vt=Be,ne=un,te=Cn)},setLocked:function(Be){it=Be},setClear:function(Be){Oe!==Be&&(n.clearStencil(Be),Oe=Be)},reset:function(){it=!1,Vt=null,ft=null,Nt=null,Wt=null,vt=null,ne=null,te=null,Oe=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},h={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,w=null,R=null,y=null,C=null,L=null,k=null,S=new Zt(0,0,0),x=0,M=!1,F=null,O=null,W=null,V=null,U=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let T=!1,N=0;const b=n.getParameter(n.VERSION);b.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(b)[1]),T=N>=1):b.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(b)[1]),T=N>=2);let I=null,P={};const j=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),dt=new Ke().fromArray(j),xt=new Ke().fromArray(at);function Ot(it,Vt,ft,Nt){const Wt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(it,vt),n.texParameteri(it,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(it,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<ft;ne++)it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?n.texImage3D(Vt,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,Wt):n.texImage2D(Vt+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Wt);return vt}const K={};K[n.TEXTURE_2D]=Ot(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),r.setFunc(mr),be(!1),Me(Bd),tt(n.CULL_FACE),ve(Ui);function tt(it){c[it]!==!0&&(n.enable(it),c[it]=!0)}function Et(it){c[it]!==!1&&(n.disable(it),c[it]=!1)}function Yt(it,Vt){return d[it]!==Vt?(n.bindFramebuffer(it,Vt),d[it]=Vt,it===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Vt),it===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Vt),!0):!1}function Pt(it,Vt){let ft=m,Nt=!1;if(it){ft=f.get(Vt),ft===void 0&&(ft=[],f.set(Vt,ft));const Wt=it.textures;if(ft.length!==Wt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,ne=Wt.length;vt<ne;vt++)ft[vt]=n.COLOR_ATTACHMENT0+vt;ft.length=Wt.length,Nt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(ft)}function Qt(it){return _!==it?(n.useProgram(it),_=it,!0):!1}const pe={[xo]:n.FUNC_ADD,[rm]:n.FUNC_SUBTRACT,[am]:n.FUNC_REVERSE_SUBTRACT};pe[lm]=n.MIN,pe[cm]=n.MAX;const ae={[um]:n.ZERO,[dm]:n.ONE,[hm]:n.SRC_COLOR,[tp]:n.SRC_ALPHA,[_m]:n.SRC_ALPHA_SATURATE,[gm]:n.DST_COLOR,[pm]:n.DST_ALPHA,[fm]:n.ONE_MINUS_SRC_COLOR,[ep]:n.ONE_MINUS_SRC_ALPHA,[vm]:n.ONE_MINUS_DST_COLOR,[mm]:n.ONE_MINUS_DST_ALPHA,[xm]:n.CONSTANT_COLOR,[ym]:n.ONE_MINUS_CONSTANT_COLOR,[Mm]:n.CONSTANT_ALPHA,[bm]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(it,Vt,ft,Nt,Wt,vt,ne,te,Oe,Be){if(it===Ui){p===!0&&(Et(n.BLEND),p=!1);return}if(p===!1&&(tt(n.BLEND),p=!0),it!==om){if(it!==g||Be!==M){if((w!==xo||C!==xo)&&(n.blendEquation(n.FUNC_ADD),w=xo,C=xo),Be)switch(it){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oa:n.blendFunc(n.ONE,n.ONE);break;case zd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:He("WebGLState: Invalid blending: ",it);break}else switch(it){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zd:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hd:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",it);break}R=null,y=null,L=null,k=null,S.set(0,0,0),x=0,g=it,M=Be}return}Wt=Wt||Vt,vt=vt||ft,ne=ne||Nt,(Vt!==w||Wt!==C)&&(n.blendEquationSeparate(pe[Vt],pe[Wt]),w=Vt,C=Wt),(ft!==R||Nt!==y||vt!==L||ne!==k)&&(n.blendFuncSeparate(ae[ft],ae[Nt],ae[vt],ae[ne]),R=ft,y=Nt,L=vt,k=ne),(te.equals(S)===!1||Oe!==x)&&(n.blendColor(te.r,te.g,te.b,Oe),S.copy(te),x=Oe),g=it,M=!1}function Le(it,Vt){it.side===ai?Et(n.CULL_FACE):tt(n.CULL_FACE);let ft=it.side===Zn;Vt&&(ft=!ft),be(ft),it.blending===ar&&it.transparent===!1?ve(Ui):ve(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),r.setFunc(it.depthFunc),r.setTest(it.depthTest),r.setMask(it.depthWrite),o.setMask(it.colorWrite);const Nt=it.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(it.stencilWriteMask),a.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),a.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),cn(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(it){F!==it&&(it?n.frontFace(n.CW):n.frontFace(n.CCW),F=it)}function Me(it){it!==nm?(tt(n.CULL_FACE),it!==O&&(it===Bd?n.cullFace(n.BACK):it===im?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),O=it}function De(it){it!==W&&(T&&n.lineWidth(it),W=it)}function cn(it,Vt,ft){it?(tt(n.POLYGON_OFFSET_FILL),(V!==Vt||U!==ft)&&(V=Vt,U=ft,r.getReversed()&&(Vt=-Vt),n.polygonOffset(Vt,ft))):Et(n.POLYGON_OFFSET_FILL)}function Ve(it){it?tt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function Je(it){it===void 0&&(it=n.TEXTURE0+z-1),I!==it&&(n.activeTexture(it),I=it)}function et(it,Vt,ft){ft===void 0&&(I===null?ft=n.TEXTURE0+z-1:ft=I);let Nt=P[ft];Nt===void 0&&(Nt={type:void 0,texture:void 0},P[ft]=Nt),(Nt.type!==it||Nt.texture!==Vt)&&(I!==ft&&(n.activeTexture(ft),I=ft),n.bindTexture(it,Vt||K[it]),Nt.type=it,Nt.texture=Vt)}function Qe(){const it=P[I];it!==void 0&&it.type!==void 0&&(n.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function Ie(){try{n.compressedTexImage2D(...arguments)}catch(it){He("WebGLState:",it)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(it){He("WebGLState:",it)}}function A(){try{n.texSubImage2D(...arguments)}catch(it){He("WebGLState:",it)}}function st(){try{n.texSubImage3D(...arguments)}catch(it){He("WebGLState:",it)}}function lt(){try{n.compressedTexSubImage2D(...arguments)}catch(it){He("WebGLState:",it)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(it){He("WebGLState:",it)}}function Dt(){try{n.texStorage2D(...arguments)}catch(it){He("WebGLState:",it)}}function Bt(){try{n.texStorage3D(...arguments)}catch(it){He("WebGLState:",it)}}function pt(){try{n.texImage2D(...arguments)}catch(it){He("WebGLState:",it)}}function gt(){try{n.texImage3D(...arguments)}catch(it){He("WebGLState:",it)}}function It(it){return h[it]!==void 0?h[it]:n.getParameter(it)}function se(it,Vt){h[it]!==Vt&&(n.pixelStorei(it,Vt),h[it]=Vt)}function Gt(it){dt.equals(it)===!1&&(n.scissor(it.x,it.y,it.z,it.w),dt.copy(it))}function Ft(it){xt.equals(it)===!1&&(n.viewport(it.x,it.y,it.z,it.w),xt.copy(it))}function ie(it,Vt){let ft=u.get(Vt);ft===void 0&&(ft=new WeakMap,u.set(Vt,ft));let Nt=ft.get(it);Nt===void 0&&(Nt=n.getUniformBlockIndex(Vt,it.name),ft.set(it,Nt))}function ce(it,Vt){const Nt=u.get(Vt).get(it);l.get(Vt)!==Nt&&(n.uniformBlockBinding(Vt,Nt,it.__bindingPointIndex),l.set(Vt,Nt))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},I=null,P={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,w=null,R=null,y=null,C=null,L=null,k=null,S=new Zt(0,0,0),x=0,M=!1,F=null,O=null,W=null,V=null,U=null,dt.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:tt,disable:Et,bindFramebuffer:Yt,drawBuffers:Pt,useProgram:Qt,setBlending:ve,setMaterial:Le,setFlipSided:be,setCullFace:Me,setLineWidth:De,setPolygonOffset:cn,setScissorTest:Ve,activeTexture:Je,bindTexture:et,unbindTexture:Qe,compressedTexImage2D:Ie,compressedTexImage3D:X,texImage2D:pt,texImage3D:gt,pixelStorei:se,getParameter:It,updateUBOMapping:ie,uniformBlockBinding:ce,texStorage2D:Dt,texStorage3D:Bt,texSubImage2D:A,texSubImage3D:st,compressedTexSubImage2D:lt,compressedTexSubImage3D:mt,scissor:Gt,viewport:Ft,reset:ee}}function Oy(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new re,c=new WeakMap,h=new Set;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(X,A){return m?new OffscreenCanvas(X,A):xr("canvas")}function p(X,A,st){let lt=1;const mt=Ie(X);if((mt.width>st||mt.height>st)&&(lt=st/Math.max(mt.width,mt.height)),lt<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){const Dt=Math.floor(lt*mt.width),Bt=Math.floor(lt*mt.height);d===void 0&&(d=_(Dt,Bt));const pt=A?_(Dt,Bt):d;return pt.width=Dt,pt.height=Bt,pt.getContext("2d").drawImage(X,0,0,Dt,Bt),_e("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Dt+"x"+Bt+")."),pt}else return"data"in X&&_e("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),X;return X}function g(X){return X.generateMipmaps}function w(X){n.generateMipmap(X)}function R(X){return X.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?n.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(X,A,st,lt,mt,Dt=!1){if(X!==null){if(n[X]!==void 0)return n[X];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let Bt;lt&&(Bt=t.get("EXT_texture_norm16"),Bt||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=A;if(A===n.RED&&(st===n.FLOAT&&(pt=n.R32F),st===n.HALF_FLOAT&&(pt=n.R16F),st===n.UNSIGNED_BYTE&&(pt=n.R8),st===n.UNSIGNED_SHORT&&Bt&&(pt=Bt.R16_EXT),st===n.SHORT&&Bt&&(pt=Bt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.R8UI),st===n.UNSIGNED_SHORT&&(pt=n.R16UI),st===n.UNSIGNED_INT&&(pt=n.R32UI),st===n.BYTE&&(pt=n.R8I),st===n.SHORT&&(pt=n.R16I),st===n.INT&&(pt=n.R32I)),A===n.RG&&(st===n.FLOAT&&(pt=n.RG32F),st===n.HALF_FLOAT&&(pt=n.RG16F),st===n.UNSIGNED_BYTE&&(pt=n.RG8),st===n.UNSIGNED_SHORT&&Bt&&(pt=Bt.RG16_EXT),st===n.SHORT&&Bt&&(pt=Bt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RG8UI),st===n.UNSIGNED_SHORT&&(pt=n.RG16UI),st===n.UNSIGNED_INT&&(pt=n.RG32UI),st===n.BYTE&&(pt=n.RG8I),st===n.SHORT&&(pt=n.RG16I),st===n.INT&&(pt=n.RG32I)),A===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),st===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),st===n.UNSIGNED_INT&&(pt=n.RGB32UI),st===n.BYTE&&(pt=n.RGB8I),st===n.SHORT&&(pt=n.RGB16I),st===n.INT&&(pt=n.RGB32I)),A===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),st===n.UNSIGNED_INT&&(pt=n.RGBA32UI),st===n.BYTE&&(pt=n.RGBA8I),st===n.SHORT&&(pt=n.RGBA16I),st===n.INT&&(pt=n.RGBA32I)),A===n.RGB&&(st===n.UNSIGNED_SHORT&&Bt&&(pt=Bt.RGB16_EXT),st===n.SHORT&&Bt&&(pt=Bt.RGB16_SNORM_EXT),st===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),st===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),A===n.RGBA){const gt=Dt?Ha:Fe.getTransfer(mt);st===n.FLOAT&&(pt=n.RGBA32F),st===n.HALF_FLOAT&&(pt=n.RGBA16F),st===n.UNSIGNED_BYTE&&(pt=gt===We?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT&&Bt&&(pt=Bt.RGBA16_EXT),st===n.SHORT&&Bt&&(pt=Bt.RGBA16_SNORM_EXT),st===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function C(X,A){let st;return X?A===null||A===Oi||A===vr?st=n.DEPTH24_STENCIL8:A===Li?st=n.DEPTH32F_STENCIL8:A===gr&&(st=n.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Oi||A===vr?st=n.DEPTH_COMPONENT24:A===Li?st=n.DEPTH_COMPONENT32F:A===gr&&(st=n.DEPTH_COMPONENT16),st}function L(X,A){return g(X)===!0||X.isFramebufferTexture&&X.minFilter!==En&&X.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:X.mipmaps!==void 0&&X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?A.mipmaps.length:1}function k(X){const A=X.target;A.removeEventListener("dispose",k),x(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&h.delete(A)}function S(X){const A=X.target;A.removeEventListener("dispose",S),F(A)}function x(X){const A=i.get(X);if(A.__webglInit===void 0)return;const st=X.source,lt=f.get(st);if(lt){const mt=lt[A.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&M(X),Object.keys(lt).length===0&&f.delete(st)}i.remove(X)}function M(X){const A=i.get(X);n.deleteTexture(A.__webglTexture);const st=X.source,lt=f.get(st);delete lt[A.__cacheKey],r.memory.textures--}function F(X){const A=i.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),i.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let mt=0;mt<A.__webglFramebuffer[lt].length;mt++)n.deleteFramebuffer(A.__webglFramebuffer[lt][mt]);else n.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)n.deleteFramebuffer(A.__webglFramebuffer[lt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const st=X.textures;for(let lt=0,mt=st.length;lt<mt;lt++){const Dt=i.get(st[lt]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),r.memory.textures--),i.remove(st[lt])}i.remove(X)}let O=0;function W(){O=0}function V(){return O}function U(X){O=X}function z(){const X=O;return X>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,X}function T(X){const A=[];return A.push(X.wrapS),A.push(X.wrapT),A.push(X.wrapR||0),A.push(X.magFilter),A.push(X.minFilter),A.push(X.anisotropy),A.push(X.internalFormat),A.push(X.format),A.push(X.type),A.push(X.generateMipmaps),A.push(X.premultiplyAlpha),A.push(X.flipY),A.push(X.unpackAlignment),A.push(X.colorSpace),A.join()}function N(X,A){const st=i.get(X);if(X.isVideoTexture&&et(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&st.__version!==X.version){const lt=X.image;if(lt===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(st,X,A);return}}else X.isExternalTexture&&(st.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+A)}function b(X,A){const st=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&st.__version!==X.version){Et(st,X,A);return}else X.isExternalTexture&&(st.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+A)}function I(X,A){const st=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&st.__version!==X.version){Et(st,X,A);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+A)}function P(X,A){const st=i.get(X);if(X.isCubeDepthTexture!==!0&&X.version>0&&st.__version!==X.version){Yt(st,X,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+A)}const j={[Fa]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[Nc]:n.MIRRORED_REPEAT},at={[En]:n.NEAREST,[Em]:n.NEAREST_MIPMAP_NEAREST,[Nr]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[Ds]:n.LINEAR_MIPMAP_LINEAR},dt={[Rm]:n.NEVER,[Um]:n.ALWAYS,[Pm]:n.LESS,[Qu]:n.LEQUAL,[Lm]:n.EQUAL,[td]:n.GEQUAL,[Dm]:n.GREATER,[Im]:n.NOTEQUAL};function xt(X,A){if(A.type===Li&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Mn||A.magFilter===xl||A.magFilter===Nr||A.magFilter===Ds||A.minFilter===Mn||A.minFilter===xl||A.minFilter===Nr||A.minFilter===Ds)&&_e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(X,n.TEXTURE_WRAP_S,j[A.wrapS]),n.texParameteri(X,n.TEXTURE_WRAP_T,j[A.wrapT]),(X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY)&&n.texParameteri(X,n.TEXTURE_WRAP_R,j[A.wrapR]),n.texParameteri(X,n.TEXTURE_MAG_FILTER,at[A.magFilter]),n.texParameteri(X,n.TEXTURE_MIN_FILTER,at[A.minFilter]),A.compareFunction&&(n.texParameteri(X,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(X,n.TEXTURE_COMPARE_FUNC,dt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===En||A.minFilter!==Nr&&A.minFilter!==Ds||A.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(X,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ot(X,A){let st=!1;X.__webglInit===void 0&&(X.__webglInit=!0,A.addEventListener("dispose",k));const lt=A.source;let mt=f.get(lt);mt===void 0&&(mt={},f.set(lt,mt));const Dt=T(A);if(Dt!==X.__cacheKey){mt[Dt]===void 0&&(mt[Dt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,st=!0),mt[Dt].usedTimes++;const Bt=mt[X.__cacheKey];Bt!==void 0&&(mt[X.__cacheKey].usedTimes--,Bt.usedTimes===0&&M(A)),X.__cacheKey=Dt,X.__webglTexture=mt[Dt].texture}return st}function K(X,A,st){return Math.floor(Math.floor(X/st)/A)}function tt(X,A,st,lt){const Dt=X.updateRanges;if(Dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,st,lt,A.data);else{Dt.sort((se,Gt)=>se.start-Gt.start);let Bt=0;for(let se=1;se<Dt.length;se++){const Gt=Dt[Bt],Ft=Dt[se],ie=Gt.start+Gt.count,ce=K(Ft.start,A.width,4),ee=K(Gt.start,A.width,4);Ft.start<=ie+1&&ce===ee&&K(Ft.start+Ft.count-1,A.width,4)===ce?Gt.count=Math.max(Gt.count,Ft.start+Ft.count-Gt.start):(++Bt,Dt[Bt]=Ft)}Dt.length=Bt+1;const pt=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),It=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let se=0,Gt=Dt.length;se<Gt;se++){const Ft=Dt[se],ie=Math.floor(Ft.start/4),ce=Math.ceil(Ft.count/4),ee=ie%A.width,it=Math.floor(ie/A.width),Vt=ce,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(n.UNPACK_SKIP_ROWS,it),e.texSubImage2D(n.TEXTURE_2D,0,ee,it,Vt,ft,st,lt,A.data)}X.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function Et(X,A,st){let lt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(lt=n.TEXTURE_3D);const mt=Ot(X,A),Dt=A.source;e.bindTexture(lt,X.__webglTexture,n.TEXTURE0+st);const Bt=i.get(Dt);if(Dt.version!==Bt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+st),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const ft=Fe.getPrimaries(Fe.workingColorSpace),Nt=A.colorSpace===ps?null:Fe.getPrimaries(A.colorSpace),Wt=A.colorSpace===ps||ft===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let gt=p(A.image,!1,s.maxTextureSize);gt=Qe(A,gt);const It=o.convert(A.format,A.colorSpace),se=o.convert(A.type);let Gt=y(A.internalFormat,It,se,A.normalized,A.colorSpace,A.isVideoTexture);xt(lt,A);let Ft;const ie=A.mipmaps,ce=A.isVideoTexture!==!0,ee=Bt.__version===void 0||mt===!0,it=Dt.dataReady,Vt=L(A,gt);if(A.isDepthTexture)Gt=C(A.format===Is,A.type),ee&&(ce?e.texStorage2D(n.TEXTURE_2D,1,Gt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,gt.width,gt.height,0,It,se,null));else if(A.isDataTexture)if(ie.length>0){ce&&ee&&e.texStorage2D(n.TEXTURE_2D,Vt,Gt,ie[0].width,ie[0].height);for(let ft=0,Nt=ie.length;ft<Nt;ft++)Ft=ie[ft],ce?it&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ft.width,Ft.height,It,se,Ft.data):e.texImage2D(n.TEXTURE_2D,ft,Gt,Ft.width,Ft.height,0,It,se,Ft.data);A.generateMipmaps=!1}else ce?(ee&&e.texStorage2D(n.TEXTURE_2D,Vt,Gt,gt.width,gt.height),it&&tt(A,gt,It,se)):e.texImage2D(n.TEXTURE_2D,0,Gt,gt.width,gt.height,0,It,se,gt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ce&&ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,Gt,ie[0].width,ie[0].height,gt.depth);for(let ft=0,Nt=ie.length;ft<Nt;ft++)if(Ft=ie[ft],A.format!==vi)if(It!==null)if(ce){if(it)if(A.layerUpdates.size>0){const Wt=bh(Ft.width,Ft.height,A.format,A.type);for(const vt of A.layerUpdates){const ne=Ft.data.subarray(vt*Wt/Ft.data.BYTES_PER_ELEMENT,(vt+1)*Wt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,vt,Ft.width,Ft.height,1,It,ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Ft.width,Ft.height,gt.depth,It,Ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Gt,Ft.width,Ft.height,gt.depth,0,Ft.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?it&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Ft.width,Ft.height,gt.depth,It,se,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Gt,Ft.width,Ft.height,gt.depth,0,It,se,Ft.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ce&&ee&&e.texStorage2D(n.TEXTURE_2D,Vt,Gt,ie[0].width,ie[0].height);for(let ft=0,Nt=ie.length;ft<Nt;ft++)Ft=ie[ft],A.format!==vi?It!==null?ce?it&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Ft.width,Ft.height,It,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Gt,Ft.width,Ft.height,0,Ft.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?it&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ft.width,Ft.height,It,se,Ft.data):e.texImage2D(n.TEXTURE_2D,ft,Gt,Ft.width,Ft.height,0,It,se,Ft.data)}else if(A.isDataArrayTexture)if(ce){if(ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,Gt,gt.width,gt.height,gt.depth),it)if(A.layerUpdates.size>0){const ft=bh(gt.width,gt.height,A.format,A.type);for(const Nt of A.layerUpdates){const Wt=gt.data.subarray(Nt*ft/gt.data.BYTES_PER_ELEMENT,(Nt+1)*ft/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Nt,gt.width,gt.height,1,It,se,Wt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,It,se,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,gt.width,gt.height,gt.depth,0,It,se,gt.data);else if(A.isData3DTexture)ce?(ee&&e.texStorage3D(n.TEXTURE_3D,Vt,Gt,gt.width,gt.height,gt.depth),it&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,It,se,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,gt.width,gt.height,gt.depth,0,It,se,gt.data);else if(A.isFramebufferTexture){if(ee)if(ce)e.texStorage2D(n.TEXTURE_2D,Vt,Gt,gt.width,gt.height);else{let ft=gt.width,Nt=gt.height;for(let Wt=0;Wt<Vt;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,Gt,ft,Nt,0,It,se,null),ft>>=1,Nt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),gt.parentNode!==ft){ft.appendChild(gt),h.add(A),ft.onpaint=Nt=>{const Wt=Nt.changedElements;for(const vt of h)Wt.includes(vt.image)&&(vt.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,gt);else{const Wt=n.RGBA,vt=n.RGBA,ne=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Wt,vt,ne,gt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ce&&ee){const ft=Ie(ie[0]);e.texStorage2D(n.TEXTURE_2D,Vt,Gt,ft.width,ft.height)}for(let ft=0,Nt=ie.length;ft<Nt;ft++)Ft=ie[ft],ce?it&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,It,se,Ft):e.texImage2D(n.TEXTURE_2D,ft,Gt,It,se,Ft);A.generateMipmaps=!1}else if(ce){if(ee){const ft=Ie(gt);e.texStorage2D(n.TEXTURE_2D,Vt,Gt,ft.width,ft.height)}it&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,se,gt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,It,se,gt);g(A)&&w(lt),Bt.__version=Dt.version,A.onUpdate&&A.onUpdate(A)}X.__version=A.version}function Yt(X,A,st){if(A.image.length!==6)return;const lt=Ot(X,A),mt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+st);const Dt=i.get(mt);if(mt.version!==Dt.__version||lt===!0){e.activeTexture(n.TEXTURE0+st);const Bt=Fe.getPrimaries(Fe.workingColorSpace),pt=A.colorSpace===ps?null:Fe.getPrimaries(A.colorSpace),gt=A.colorSpace===ps||Bt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const It=A.isCompressedTexture||A.image[0].isCompressedTexture,se=A.image[0]&&A.image[0].isDataTexture,Gt=[];for(let vt=0;vt<6;vt++)!It&&!se?Gt[vt]=p(A.image[vt],!0,s.maxCubemapSize):Gt[vt]=se?A.image[vt].image:A.image[vt],Gt[vt]=Qe(A,Gt[vt]);const Ft=Gt[0],ie=o.convert(A.format,A.colorSpace),ce=o.convert(A.type),ee=y(A.internalFormat,ie,ce,A.normalized,A.colorSpace),it=A.isVideoTexture!==!0,Vt=Dt.__version===void 0||lt===!0,ft=mt.dataReady;let Nt=L(A,Ft);xt(n.TEXTURE_CUBE_MAP,A);let Wt;if(It){it&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,ee,Ft.width,Ft.height);for(let vt=0;vt<6;vt++){Wt=Gt[vt].mipmaps;for(let ne=0;ne<Wt.length;ne++){const te=Wt[ne];A.format!==vi?ie!==null?it?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,0,0,te.width,te.height,ie,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,ee,te.width,te.height,0,te.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,0,0,te.width,te.height,ie,ce,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,ee,te.width,te.height,0,ie,ce,te.data)}}}else{if(Wt=A.mipmaps,it&&Vt){Wt.length>0&&Nt++;const vt=Ie(Gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,ee,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(se){it?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Gt[vt].width,Gt[vt].height,ie,ce,Gt[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ee,Gt[vt].width,Gt[vt].height,0,ie,ce,Gt[vt].data);for(let ne=0;ne<Wt.length;ne++){const Oe=Wt[ne].image[vt].image;it?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,0,0,Oe.width,Oe.height,ie,ce,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,ee,Oe.width,Oe.height,0,ie,ce,Oe.data)}}else{it?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ie,ce,Gt[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ee,ie,ce,Gt[vt]);for(let ne=0;ne<Wt.length;ne++){const te=Wt[ne];it?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,0,0,ie,ce,te.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,ee,ie,ce,te.image[vt])}}}g(A)&&w(n.TEXTURE_CUBE_MAP),Dt.__version=mt.version,A.onUpdate&&A.onUpdate(A)}X.__version=A.version}function Pt(X,A,st,lt,mt,Dt){const Bt=o.convert(st.format,st.colorSpace),pt=o.convert(st.type),gt=y(st.internalFormat,Bt,pt,st.normalized,st.colorSpace),It=i.get(A),se=i.get(st);if(se.__renderTarget=A,!It.__hasExternalTextures){const Gt=Math.max(1,A.width>>Dt),Ft=Math.max(1,A.height>>Dt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,Dt,gt,Gt,Ft,A.depth,0,Bt,pt,null):e.texImage2D(mt,Dt,gt,Gt,Ft,0,Bt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,X),Je(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,mt,se.__webglTexture,0,Ve(A)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,mt,se.__webglTexture,Dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(X,A,st){if(n.bindRenderbuffer(n.RENDERBUFFER,X),A.depthBuffer){const lt=A.depthTexture,mt=lt&&lt.isDepthTexture?lt.type:null,Dt=C(A.stencilBuffer,mt),Bt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Je(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(A),Dt,A.width,A.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(A),Dt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,X)}else{const lt=A.textures;for(let mt=0;mt<lt.length;mt++){const Dt=lt[mt],Bt=o.convert(Dt.format,Dt.colorSpace),pt=o.convert(Dt.type),gt=y(Dt.internalFormat,Bt,pt,Dt.normalized,Dt.colorSpace);Je(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(A),gt,A.width,A.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(A),gt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,gt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(X,A,st){const lt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,X),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const mt=i.get(A.depthTexture);if(mt.__renderTarget=A,(!mt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),lt){if(mt.__webglInit===void 0&&(mt.__webglInit=!0,A.depthTexture.addEventListener("dispose",k)),mt.__webglTexture===void 0){mt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),xt(n.TEXTURE_CUBE_MAP,A.depthTexture);const It=o.convert(A.depthTexture.format),se=o.convert(A.depthTexture.type);let Gt;A.depthTexture.format===ns?Gt=n.DEPTH_COMPONENT24:A.depthTexture.format===Is&&(Gt=n.DEPTH24_STENCIL8);for(let Ft=0;Ft<6;Ft++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Gt,A.width,A.height,0,It,se,null)}}else N(A.depthTexture,0);const Dt=mt.__webglTexture,Bt=Ve(A),pt=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+st:n.TEXTURE_2D,gt=A.depthTexture.format===Is?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===ns)Je(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,pt,Dt,0,Bt):n.framebufferTexture2D(n.FRAMEBUFFER,gt,pt,Dt,0);else if(A.depthTexture.format===Is)Je(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,pt,Dt,0,Bt):n.framebufferTexture2D(n.FRAMEBUFFER,gt,pt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(X){const A=i.get(X),st=X.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==X.depthTexture){const lt=X.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),lt){const mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,lt.removeEventListener("dispose",mt)};lt.addEventListener("dispose",mt),A.__depthDisposeCallback=mt}A.__boundDepthTexture=lt}if(X.depthTexture&&!A.__autoAllocateDepthBuffer)if(st)for(let lt=0;lt<6;lt++)pe(A.__webglFramebuffer[lt],X,lt);else{const lt=X.texture.mipmaps;lt&&lt.length>0?pe(A.__webglFramebuffer[0],X,0):pe(A.__webglFramebuffer,X,0)}else if(st){A.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[lt]),A.__webglDepthbuffer[lt]===void 0)A.__webglDepthbuffer[lt]=n.createRenderbuffer(),Qt(A.__webglDepthbuffer[lt],X,!1);else{const mt=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=A.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Dt)}}else{const lt=X.texture.mipmaps;if(lt&&lt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Qt(A.__webglDepthbuffer,X,!1);else{const mt=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Dt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(X,A,st){const lt=i.get(X);A!==void 0&&Pt(lt.__webglFramebuffer,X,X.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&ae(X)}function Le(X){const A=X.texture,st=i.get(X),lt=i.get(A);X.addEventListener("dispose",S);const mt=X.textures,Dt=X.isWebGLCubeRenderTarget===!0,Bt=mt.length>1;if(Bt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=A.version,r.memory.textures++),Dt){st.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(A.mipmaps&&A.mipmaps.length>0){st.__webglFramebuffer[pt]=[];for(let gt=0;gt<A.mipmaps.length;gt++)st.__webglFramebuffer[pt][gt]=n.createFramebuffer()}else st.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){st.__webglFramebuffer=[];for(let pt=0;pt<A.mipmaps.length;pt++)st.__webglFramebuffer[pt]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let pt=0,gt=mt.length;pt<gt;pt++){const It=i.get(mt[pt]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),r.memory.textures++)}if(X.samples>0&&Je(X)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let pt=0;pt<mt.length;pt++){const gt=mt[pt];st.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);const It=o.convert(gt.format,gt.colorSpace),se=o.convert(gt.type),Gt=y(gt.internalFormat,It,se,gt.normalized,gt.colorSpace,X.isXRRenderTarget===!0),Ft=Ve(X);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Gt,X.width,X.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,st.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),X.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(st.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),xt(n.TEXTURE_CUBE_MAP,A);for(let pt=0;pt<6;pt++)if(A.mipmaps&&A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)Pt(st.__webglFramebuffer[pt][gt],X,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else Pt(st.__webglFramebuffer[pt],X,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(A)&&w(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let pt=0,gt=mt.length;pt<gt;pt++){const It=mt[pt],se=i.get(It);let Gt=n.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(Gt=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Gt,se.__webglTexture),xt(Gt,It),Pt(st.__webglFramebuffer,X,It,n.COLOR_ATTACHMENT0+pt,Gt,0),g(It)&&w(Gt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(pt=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,lt.__webglTexture),xt(pt,A),A.mipmaps&&A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)Pt(st.__webglFramebuffer[gt],X,A,n.COLOR_ATTACHMENT0,pt,gt);else Pt(st.__webglFramebuffer,X,A,n.COLOR_ATTACHMENT0,pt,0);g(A)&&w(pt),e.unbindTexture()}X.depthBuffer&&ae(X)}function be(X){const A=X.textures;for(let st=0,lt=A.length;st<lt;st++){const mt=A[st];if(g(mt)){const Dt=R(X),Bt=i.get(mt).__webglTexture;e.bindTexture(Dt,Bt),w(Dt),e.unbindTexture()}}}const Me=[],De=[];function cn(X){if(X.samples>0){if(Je(X)===!1){const A=X.textures,st=X.width,lt=X.height;let mt=n.COLOR_BUFFER_BIT;const Dt=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(X),pt=A.length>1;if(pt)for(let It=0;It<A.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const gt=X.texture.mipmaps;gt&&gt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let It=0;It<A.length;It++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[It]);const se=i.get(A[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,st,lt,0,0,st,lt,mt,n.NEAREST),l===!0&&(Me.length=0,De.length=0,Me.push(n.COLOR_ATTACHMENT0+It),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&(Me.push(Dt),De.push(Dt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,De)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let It=0;It<A.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[It]);const se=i.get(A[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,se,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&l){const A=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ve(X){return Math.min(s.maxSamples,X.samples)}function Je(X){const A=i.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function et(X){const A=r.render.frame;c.get(X)!==A&&(c.set(X,A),X.update())}function Qe(X,A){const st=X.colorSpace,lt=X.format,mt=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||st!==za&&st!==ps&&(Fe.getTransfer(st)===We?(lt!==vi||mt!==ei)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",st)),A}function Ie(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(u.width=X.naturalWidth||X.width,u.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(u.width=X.displayWidth,u.height=X.displayHeight):(u.width=X.width,u.height=X.height),u}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.getTextureUnits=V,this.setTextureUnits=U,this.setTexture2D=N,this.setTexture2DArray=b,this.setTexture3D=I,this.setTextureCube=P,this.rebindTextures=ve,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=cn,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=Je,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Fy(n,t){function e(i,s=ps){let o;const r=Fe.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===Yu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ku)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ap)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sp)return n.BYTE;if(i===op)return n.SHORT;if(i===gr)return n.UNSIGNED_SHORT;if(i===qu)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===lp)return n.ALPHA;if(i===cp)return n.RGB;if(i===vi)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===Is)return n.DEPTH_STENCIL;if(i===up)return n.RED;if(i===Zu)return n.RED_INTEGER;if(i===Fs)return n.RG;if(i===Ju)return n.RG_INTEGER;if(i===ju)return n.RGBA_INTEGER;if(i===Ta||i===Aa||i===Ca||i===Ra)if(r===We)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ta)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ta)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oc||i===Fc||i===kc||i===Bc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Oc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Hc||i===Gc||i===Vc||i===Wc||i===ka||i===$c)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===zc||i===Hc)return r===We?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Gc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vc)return o.COMPRESSED_R11_EAC;if(i===Wc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return o.COMPRESSED_RG11_EAC;if(i===$c)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xc||i===qc||i===Yc||i===Kc||i===Zc||i===Jc||i===jc||i===Qc||i===tu||i===eu||i===nu||i===iu||i===su||i===ou)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Xc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===iu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===su)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ou)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ru||i===au||i===lu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===ru)return r===We?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===au)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cu||i===uu||i===Ba||i===du)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===cu)return o.COMPRESSED_RED_RGTC1_EXT;if(i===uu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ba)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===du)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`;class zy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Mp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new gn({vertexShader:ky,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hy extends Hs{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",p=new zy,g={},w=e.getContextAttributes();let R=null,y=null;const C=[],L=[],k=new re;let S=null,x=null;const M=new qn;M.viewport=new Ke;const F=new qn;F.viewport=new Ke;const O=[M,F],W=new Vg;let V=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let tt=C[K];return tt===void 0&&(tt=new Tl,C[K]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(K){let tt=C[K];return tt===void 0&&(tt=new Tl,C[K]=tt),tt.getGripSpace()},this.getHand=function(K){let tt=C[K];return tt===void 0&&(tt=new Tl,C[K]=tt),tt.getHandSpace()};function z(K){const tt=L.indexOf(K.inputSource);if(tt===-1)return;const Et=C[tt];Et!==void 0&&(Et.update(K.inputSource,K.frame,u||r),Et.dispatchEvent({type:K.type,data:K.inputSource}))}function T(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",N);for(let K=0;K<C.length;K++){const tt=L[K];tt!==null&&(L[K]=null,C[K].disconnect(tt))}V=null,U=null,p.reset();for(const K in g)delete g[K];if(t.setRenderTarget(R),f=null,d=null,h=null,s=null,y=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(k.width,k.height,!1),x!==null){const K=x.camera;K.fov=x.fov,K.zoom=x.zoom,K.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",T),s.addEventListener("inputsourceschange",N),w.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(k),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Yt=null,Pt=null;w.depth&&(Pt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=w.stencil?Is:ns,Yt=w.stencil?vr:Oi);const Qt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(Qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new An(d.textureWidth,d.textureHeight,{format:vi,type:ei,depthTexture:new Mr(d.textureWidth,d.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Et={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new An(f.framebufferWidth,f.framebufferHeight,{format:vi,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(K){for(let tt=0;tt<K.removed.length;tt++){const Et=K.removed[tt],Yt=L.indexOf(Et);Yt>=0&&(L[Yt]=null,C[Yt].disconnect(Et))}for(let tt=0;tt<K.added.length;tt++){const Et=K.added[tt];let Yt=L.indexOf(Et);if(Yt===-1){for(let Qt=0;Qt<C.length;Qt++)if(Qt>=L.length){L.push(Et),Yt=Qt;break}else if(L[Qt]===null){L[Qt]=Et,Yt=Qt;break}if(Yt===-1)break}const Pt=C[Yt];Pt&&Pt.connect(Et)}}const b=new q,I=new q;function P(K,tt,Et){b.setFromMatrixPosition(tt.matrixWorld),I.setFromMatrixPosition(Et.matrixWorld);const Yt=b.distanceTo(I),Pt=tt.projectionMatrix.elements,Qt=Et.projectionMatrix.elements,pe=Pt[14]/(Pt[10]-1),ae=Pt[14]/(Pt[10]+1),ve=(Pt[9]+1)/Pt[5],Le=(Pt[9]-1)/Pt[5],be=(Pt[8]-1)/Pt[0],Me=(Qt[8]+1)/Qt[0],De=pe*be,cn=pe*Me,Ve=Yt/(-be+Me),Je=Ve*-be;if(tt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Je),K.translateZ(Ve),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Pt[10]===-1)K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const et=pe+Ve,Qe=ae+Ve,Ie=De-Je,X=cn+(Yt-Je),A=ve*ae/Qe*et,st=Le*ae/Qe*et;K.projectionMatrix.makePerspective(Ie,X,A,st,et,Qe),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function j(K,tt){tt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(tt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let tt=K.near,Et=K.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(Et=p.depthFar)),W.near=F.near=M.near=tt,W.far=F.far=M.far=Et,(V!==W.near||U!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),V=W.near,U=W.far),W.layers.mask=K.layers.mask|6,M.layers.mask=W.layers.mask&-5,F.layers.mask=W.layers.mask&-3;const Yt=K.parent,Pt=W.cameras;j(W,Yt);for(let Qt=0;Qt<Pt.length;Qt++)j(Pt[Qt],Yt);Pt.length===2?P(W,M,F):W.projectionMatrix.copy(M.projectionMatrix),x===null&&K.isPerspectiveCamera&&(x={camera:K,fov:K.fov,zoom:K.zoom}),at(K,W,Yt)};function at(K,tt,Et){Et===null?K.matrix.copy(tt.matrixWorld):(K.matrix.copy(Et.matrixWorld),K.matrix.invert(),K.matrix.multiply(tt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(tt.projectionMatrix),K.projectionMatrixInverse.copy(tt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=To*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(K){return g[K]};let dt=null;function xt(K,tt){if(c=tt.getViewerPose(u||r),m=tt,c!==null){const Et=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Yt=!1;Et.length!==W.cameras.length&&(W.cameras.length=0,Yt=!0);for(let ae=0;ae<Et.length;ae++){const ve=Et[ae];let Le=null;if(f!==null)Le=f.getViewport(ve);else{const Me=h.getViewSubImage(d,ve);Le=Me.viewport,ae===0&&(t.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(y))}let be=O[ae];be===void 0&&(be=new qn,be.layers.enable(ae),be.viewport=new Ke,O[ae]=be),be.matrix.fromArray(ve.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(ve.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Le.x,Le.y,Le.width,Le.height),ae===0&&(W.matrix.copy(be.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Yt===!0&&W.cameras.push(be)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const ae=h.getDepthInformation(Et[0]);ae&&ae.isValid&&ae.texture&&p.init(ae,s.renderState)}if(Pt&&Pt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let ae=0;ae<Et.length;ae++){const ve=Et[ae].camera;if(ve){let Le=g[ve];Le||(Le=new Mp,g[ve]=Le);const be=h.getCameraImage(ve);Le.sourceTexture=be}}}}for(let Et=0;Et<C.length;Et++){const Yt=L[Et],Pt=C[Et];Yt!==null&&Pt!==void 0&&Pt.update(Yt,tt,u||r)}dt&&dt(K,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}const Ot=new Ap;Ot.setAnimationLoop(xt),this.setAnimationLoop=function(K){dt=K},this.dispose=function(){}}}const Gy=new Ze,Up=new Se;Up.set(-1,0,0,0,1,0,0,0,1);function Vy(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,bp(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,w,R,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(p,g):g.isMeshLambertMaterial?(o(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(p,g),h(p,g)):g.isMeshPhongMaterial?(o(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(o(p,g),m(p,g)):g.isMeshDepthMaterial?o(p,g):g.isMeshDistanceMaterial?(o(p,g),_(p,g)):g.isMeshNormalMaterial?o(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,w,R):g.isSpriteMaterial?u(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Zn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Zn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const w=t.get(g),R=w.envMap,y=w.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(y)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Up),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,R){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=R*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,w){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const w=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wy(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,C){const L=C.program;i.uniformBlockBinding(y,L)}function u(y,C){let L=s[y.id];L===void 0&&(p(y),L=c(y),s[y.id]=L,y.addEventListener("dispose",w));const k=C.program;i.updateUBOMapping(y,k);const S=t.render.frame;o[y.id]!==S&&(d(y),o[y.id]=S)}function c(y){const C=h();y.__bindingPointIndex=C;const L=n.createBuffer(),k=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,L),n.bufferData(n.UNIFORM_BUFFER,k,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,L),L}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return He("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const C=s[y.id],L=y.uniforms,k=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let S=0,x=L.length;S<x;S++){const M=L[S];if(Array.isArray(M))for(let F=0,O=M.length;F<O;F++)f(M[F],S,F,k);else f(M,S,0,k)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,C,L,k){if(_(y,C,L,k)===!0){const S=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let F=0;F<x.length;F++){const O=x[F],W=g(O);m(O,y.__data,M),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(M+=W.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function m(y,C,L){typeof y=="number"||typeof y=="boolean"?C[0]=y:y.isMatrix3?(C[0]=y.elements[0],C[1]=y.elements[1],C[2]=y.elements[2],C[3]=0,C[4]=y.elements[3],C[5]=y.elements[4],C[6]=y.elements[5],C[7]=0,C[8]=y.elements[6],C[9]=y.elements[7],C[10]=y.elements[8],C[11]=0):ArrayBuffer.isView(y)?C.set(new y.constructor(y.buffer,y.byteOffset,C.length)):y.toArray(C,L)}function _(y,C,L,k){const S=y.value,x=C+"_"+L;if(k[x]===void 0)return typeof S=="number"||typeof S=="boolean"?k[x]=S:ArrayBuffer.isView(S)?k[x]=S.slice():k[x]=S.clone(),!0;{const M=k[x];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return k[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function p(y){const C=y.uniforms;let L=0;const k=16;for(let x=0,M=C.length;x<M;x++){const F=Array.isArray(C[x])?C[x]:[C[x]];for(let O=0,W=F.length;O<W;O++){const V=F[O],U=Array.isArray(V.value)?V.value:[V.value];for(let z=0,T=U.length;z<T;z++){const N=U[z],b=g(N),I=L%k,P=I%b.boundary,j=I+P;L+=P,j!==0&&k-j<b.storage&&(L+=k-j),V.__data=new Float32Array(b.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=L,L+=b.storage}}}const S=L%k;return S>0&&(L+=k-S),y.__size=L,y.__cache={},this}function g(y){const C={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(C.boundary=4,C.storage=4):y.isVector2?(C.boundary=8,C.storage=8):y.isVector3||y.isColor?(C.boundary=16,C.storage=12):y.isVector4?(C.boundary=16,C.storage=16):y.isMatrix3?(C.boundary=48,C.storage=48):y.isMatrix4?(C.boundary=64,C.storage=64):y.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(C.boundary=16,C.storage=y.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",y),C}function w(y){const C=y.target;C.removeEventListener("dispose",w);const L=r.indexOf(C.__bindingPointIndex);r.splice(L,1),n.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function R(){for(const y in s)n.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:u,dispose:R}}const $y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function Xy(){return wi===null&&(wi=new bg($y,16,16,Fs,Un),wi.name="DFG_LUT",wi.minFilter=Mn,wi.magFilter=Mn,wi.wrapS=Ji,wi.wrapT=Ji,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class qy{constructor(t={}){const{canvas:e=Om(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ei}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const _=f,p=new Set([ju,Ju,Zu]),g=new Set([ei,Oi,gr,vr,Yu,Ku]),w=new Uint32Array(4),R=new Int32Array(4),y=new q;let C=null,L=null;const k=[],S=[];let x=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let F=!1,O=null,W=null,V=null,U=null;this._outputColorSpace=an;let z=0,T=0,N=null,b=-1,I=null;const P=new Ke,j=new Ke;let at=null;const dt=new Zt(0);let xt=0,Ot=e.width,K=e.height,tt=1,Et=null,Yt=null;const Pt=new Ke(0,0,Ot,K),Qt=new Ke(0,0,Ot,K);let pe=!1;const ae=new od;let ve=!1,Le=!1;const be=new Ze,Me=new q,De=new Ke,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function Je(){return N===null?tt:1}let et=i;function Qe(E,H){return e.getContext(E,H)}let Ie,X,A,st,lt,mt,Dt,Bt,pt,gt,It,se,Gt,Ft,ie,ce,ee,it,Vt,ft,Nt,Wt,vt;try{const E={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zu}`),e.addEventListener("webglcontextlost",Oe,!1),e.addEventListener("webglcontextrestored",Be,!1),e.addEventListener("webglcontextcreationerror",un,!1),et===null){const H="webgl2";if(et=Qe(H,E),et===null)throw Qe(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(E){throw e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Be,!1),e.removeEventListener("webglcontextcreationerror",un,!1),He("WebGLRenderer: "+E.message),E}function ne(){Ie=new X1(et),Ie.init(),Nt=new Fy(et,Ie),X=new O1(et,Ie,t,Nt),A=new Ny(et,Ie),X.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),W=et.createFramebuffer(),V=et.createFramebuffer(),U=et.createFramebuffer(),st=new K1(et),lt=new My,mt=new Oy(et,Ie,A,lt,X,Nt,st),Dt=new $1(M),Bt=new Jg(et),Wt=new U1(et,Bt),pt=new q1(et,Bt,st,Wt),gt=new J1(et,pt,Bt,Wt,st),it=new Z1(et,X,mt),ie=new F1(lt),It=new yy(M,Dt,Ie,X,Wt,ie),se=new Vy(M,lt),Gt=new Sy,Ft=new Ry(Ie),ee=new I1(M,Dt,A,gt,m,l),ce=new Uy(M,gt,X),vt=new Wy(et,st,X,A),Vt=new N1(et,Ie,st),ft=new Y1(et,Ie,st),st.programs=It.programs,M.capabilities=X,M.extensions=Ie,M.properties=lt,M.renderLists=Gt,M.shadowMap=ce,M.state=A,M.info=st}_!==ei&&(x=new Q1(_,e.width,e.height,a,s,o));const te=new Hy(M,et);this.xr=te,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){const E=Ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(E){E!==void 0&&(tt=E,this.setSize(Ot,K,!1))},this.getSize=function(E){return E.set(Ot,K)},this.setSize=function(E,H,Q=!0){if(te.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}Ot=E,K=H,e.width=Math.floor(E*tt),e.height=Math.floor(H*tt),Q===!0&&(e.style.width=E+"px",e.style.height=H+"px"),x!==null&&x.setSize(e.width,e.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(Ot*tt,K*tt).floor()},this.setDrawingBufferSize=function(E,H,Q){Ot=E,K=H,tt=Q,e.width=Math.floor(E*Q),e.height=Math.floor(H*Q),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(_===ei){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,H,Q,Z){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,H,Q,Z),A.viewport(P.copy(Pt).multiplyScalar(tt).round())},this.getScissor=function(E){return E.copy(Qt)},this.setScissor=function(E,H,Q,Z){E.isVector4?Qt.set(E.x,E.y,E.z,E.w):Qt.set(E,H,Q,Z),A.scissor(j.copy(Qt).multiplyScalar(tt).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(E){A.setScissorTest(pe=E)},this.setOpaqueSort=function(E){Et=E},this.setTransparentSort=function(E){Yt=E},this.getClearColor=function(E){return E.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,Q=!0){let Z=0;if(E){let J=!1;if(N!==null){const _t=N.texture.format;J=p.has(_t)}if(J){const _t=N.texture.type,Tt=g.has(_t),At=ee.getClearColor(),Lt=ee.getClearAlpha(),zt=At.r,le=At.g,bt=At.b;Tt?(w[0]=zt,w[1]=le,w[2]=bt,w[3]=Lt,et.clearBufferuiv(et.COLOR,0,w)):(R[0]=zt,R[1]=le,R[2]=bt,R[3]=Lt,et.clearBufferiv(et.COLOR,0,R))}else Z|=et.COLOR_BUFFER_BIT}H&&(Z|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&et.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Be,!1),e.removeEventListener("webglcontextcreationerror",un,!1),ee.dispose(),Gt.dispose(),Ft.dispose(),lt.dispose(),Dt.dispose(),gt.dispose(),Wt.dispose(),vt.dispose(),It.dispose(),te.dispose(),te.removeEventListener("sessionstart",Bi),te.removeEventListener("sessionend",Mi),ni.stop()};function Oe(E){E.preventDefault(),Ga("WebGLRenderer: Context Lost."),F=!0}function Be(){Ga("WebGLRenderer: Context Restored."),F=!1;const E=st.autoReset,H=ce.enabled,Q=ce.autoUpdate,Z=ce.needsUpdate,J=ce.type;ne(),st.autoReset=E,ce.enabled=H,ce.autoUpdate=Q,ce.needsUpdate=Z,ce.type=J}function un(E){He("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Cn(E){const H=E.target;H.removeEventListener("dispose",Cn),ki(H)}function ki(E){_s(E),lt.remove(E)}function _s(E){const H=lt.get(E).programs;H!==void 0&&(H.forEach(function(Q){It.releaseProgram(Q)}),E.isShaderMaterial&&It.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Q,Z,J,_t){H===null&&(H=cn);const Tt=J.isMesh&&J.matrixWorld.determinantAffine()<0,At=Ut(E,H,Q,Z,J);A.setMaterial(Z,Tt);let Lt=Q.index,zt=1;if(Z.wireframe===!0){if(Lt=pt.getWireframeAttribute(Q),Lt===void 0)return;zt=2}const le=Q.drawRange,bt=Q.attributes.position;let kt=le.start*zt,he=(le.start+le.count)*zt;_t!==null&&(kt=Math.max(kt,_t.start*zt),he=Math.min(he,(_t.start+_t.count)*zt)),Lt!==null?(kt=Math.max(kt,0),he=Math.min(he,Lt.count)):bt!=null&&(kt=Math.max(kt,0),he=Math.min(he,bt.count));const Pe=he-kt;if(Pe<0||Pe===1/0)return;Wt.setup(J,Z,At,Q,Lt);let Xt,ue=Vt;if(Lt!==null&&(Xt=Bt.get(Lt),ue=ft,ue.setIndex(Xt)),J.isMesh)Z.wireframe===!0?(A.setLineWidth(Z.wireframeLinewidth*Je()),ue.setMode(et.LINES)):ue.setMode(et.TRIANGLES);else if(J.isLine){let de=Z.linewidth;de===void 0&&(de=1),A.setLineWidth(de*Je()),J.isLineSegments?ue.setMode(et.LINES):J.isLineLoop?ue.setMode(et.LINE_LOOP):ue.setMode(et.LINE_STRIP)}else J.isPoints?ue.setMode(et.POINTS):J.isSprite&&ue.setMode(et.TRIANGLES);if(J.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))ue.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const de=J._multiDrawStarts,ut=J._multiDrawCounts,Jt=J._multiDrawCount,St=Lt?Bt.get(Lt).bytesPerElement:1,Re=lt.get(Z).currentProgram.getUniforms();for(let dn=0;dn<Jt;dn++)Re.setValue(et,"_gl_DrawID",dn),ue.render(de[dn]/St,ut[dn])}else if(J.isInstancedMesh)ue.renderInstances(kt,Pe,J.count);else if(Q.isInstancedBufferGeometry){const de=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ut=Math.min(Q.instanceCount,de);ue.renderInstances(kt,Pe,ut)}else ue.render(kt,Pe)};function Vs(E,H,Q,Z){O!==null&&E.isNodeMaterial&&O.setObject(Z,E),ve===!0&&ie.setState(E,Q,!1),E.transparent===!0&&E.side===ai&&E.forceSinglePass===!1?(E.side=Zn,E.needsUpdate=!0,Nn(E,H,Z),E.side=Ns,E.needsUpdate=!0,Nn(E,H,Z),E.side=ai):Nn(E,H,Z)}this.compile=function(E,H,Q=null){Q===null&&(Q=E),O!==null&&O.renderStart(E,H,Q),L=Ft.get(Q),L.init(H),S.push(L),Q.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(L.pushLight(J),J.castShadow&&L.pushShadow(J))}),E!==Q&&E.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(L.pushLight(J),J.castShadow&&L.pushShadow(J))}),L.setupLights(),O!==null&&O.updateLights(L.state.lightsArray),Le=this.localClippingEnabled,ve=ie.init(this.clippingPlanes,Le),ve===!0&&ie.setGlobalState(this.clippingPlanes,H),O!==null&&ce.render(L.state.shadowsArray,Q,H);const Z=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const _t=J.material;if(_t)if(Array.isArray(_t))for(let Tt=0;Tt<_t.length;Tt++){const At=_t[Tt];Vs(At,Q,H,J),Z.add(At)}else Vs(_t,Q,H,J),Z.add(_t)}),L=S.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(E,H,Q=null){const Z=this.compile(E,H,Q);return new Promise(J=>{function _t(){if(Z.forEach(function(Tt){const Lt=lt.get(Tt).currentProgram;(Lt===void 0||Lt.isReady())&&Z.delete(Tt)}),Z.size===0){J(E);return}setTimeout(_t,10)}Ie.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Vn=null;function xs(E){Vn&&Vn(E)}function Bi(){ni.stop()}function Mi(){ni.start()}const ni=new Ap;ni.setAnimationLoop(xs),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(E){Vn=E,te.setAnimationLoop(E),E===null?ni.stop():ni.start()},te.addEventListener("sessionstart",Bi),te.addEventListener("sessionend",Mi),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(E,H);const Q=te.enabled===!0&&te.isPresenting===!0,Z=x!==null&&(N===null||Q)&&x.begin(M,N);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(H),H=te.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,H,N),L=Ft.get(E,S.length),L.init(H),L.state.textureUnits=mt.getTextureUnits(),S.push(L),be.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ae.setFromProjectionMatrix(be,Di,H.reversedDepth),Le=this.localClippingEnabled,ve=ie.init(this.clippingPlanes,Le),C=Gt.get(E,k.length),C.init(),k.push(C),te.enabled===!0&&te.isPresenting===!0){const Tt=M.xr.getDepthSensingMesh();Tt!==null&&bi(Tt,H,-1/0,M.sortObjects)}bi(E,H,0,M.sortObjects),C.finish(),O!==null&&O.updateLights(L.state.lightsArray),M.sortObjects===!0&&C.sort(Et,Yt),Ve=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ve&&ee.addToRenderList(C,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ve===!0&&ie.beginShadows();const J=L.state.shadowsArray;if(ce.render(J,E,H),ve===!0&&ie.endShadows(),(Z&&x.hasRenderPass())===!1){const Tt=C.opaque,At=C.transmissive;if(L.setupLights(),H.isArrayCamera){const Lt=H.cameras;if(At.length>0)for(let zt=0,le=Lt.length;zt<le;zt++){const bt=Lt[zt];Hi(Tt,At,E,bt)}Ve&&ee.render(E);for(let zt=0,le=Lt.length;zt<le;zt++){const bt=Lt[zt];zi(C,E,bt,bt.viewport)}}else At.length>0&&Hi(Tt,At,E,H),Ve&&ee.render(E),zi(C,E,H)}N!==null&&T===0&&(mt.updateMultisampleRenderTarget(N),mt.updateRenderTargetMipmap(N)),Z&&x.end(M),E.isScene===!0&&E.onAfterRender(M,E,H),Wt.resetDefaultState(),b=-1,I=null,S.pop(),S.length>0?(L=S[S.length-1],mt.setTextureUnits(L.state.textureUnits),ve===!0&&ie.setGlobalState(M.clippingPlanes,L.state.camera)):L=null,k.pop(),k.length>0?C=k[k.length-1]:C=null,O!==null&&O.renderEnd()};function bi(E,H,Q,Z){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLightProbeGrid)L.pushLightProbeGrid(E);else if(E.isLight)L.pushLight(E),E.castShadow&&L.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(ae)){Z&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(be);const Tt=gt.update(E),At=E.material;At.visible&&C.push(E,Tt,At,Q,De.z,null,H)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(ae))){const Tt=gt.update(E),At=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),De.copy(Tt.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(be)),Array.isArray(At)){const Lt=Tt.groups;for(let zt=0,le=Lt.length;zt<le;zt++){const bt=Lt[zt],kt=At[bt.materialIndex];kt&&kt.visible&&C.push(E,Tt,kt,Q,De.z,bt,H)}}else At.visible&&C.push(E,Tt,At,Q,De.z,null,H)}}const _t=E.children;for(let Tt=0,At=_t.length;Tt<At;Tt++)bi(_t[Tt],H,Q,Z)}function zi(E,H,Q,Z){const{opaque:J,transmissive:_t,transparent:Tt}=E;L.setupLightsView(Q),ve===!0&&ie.setGlobalState(M.clippingPlanes,Q),Z&&A.viewport(P.copy(Z)),J.length>0&&ss(J,H,Q),_t.length>0&&ss(_t,H,Q),Tt.length>0&&ss(Tt,H,Q),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Hi(E,H,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[Z.id]===void 0){const kt=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[Z.id]=new An(1,1,{generateMipmaps:!0,type:kt?Un:ei,minFilter:Ds,samples:Math.max(4,X.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}const _t=L.state.transmissionRenderTarget[Z.id],Tt=Z.viewport||P;_t.setSize(Tt.z*M.transmissionResolutionScale,Tt.w*M.transmissionResolutionScale);const At=M.getRenderTarget(),Lt=M.getActiveCubeFace(),zt=M.getActiveMipmapLevel();M.setRenderTarget(_t),M.getClearColor(dt),xt=M.getClearAlpha(),xt<1&&M.setClearColor(16777215,.5),M.clear(),Ve&&ee.render(Q);const le=M.toneMapping;M.toneMapping=Ni;const bt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),L.setupLightsView(Z),ve===!0&&ie.setGlobalState(M.clippingPlanes,Z),ss(E,Q,Z),mt.updateMultisampleRenderTarget(_t),mt.updateRenderTargetMipmap(_t),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let he=0,Pe=H.length;he<Pe;he++){const Xt=H[he],{object:ue,geometry:de,material:ut,group:Jt}=Xt;if(ut.side===ai&&ue.layers.test(Z.layers)){const St=ut.side;ut.side=Zn,ut.needsUpdate=!0,ys(ue,Q,Z,de,ut,Jt),ut.side=St,ut.needsUpdate=!0,kt=!0}}kt===!0&&(mt.updateMultisampleRenderTarget(_t),mt.updateRenderTargetMipmap(_t))}M.setRenderTarget(At,Lt,zt),M.setClearColor(dt,xt),bt!==void 0&&(Z.viewport=bt),M.toneMapping=le}function ss(E,H,Q){const Z=H.isScene===!0?H.overrideMaterial:null;for(let J=0,_t=E.length;J<_t;J++){const Tt=E[J],{object:At,geometry:Lt,group:zt}=Tt;let le=Tt.material;le.allowOverride===!0&&Z!==null&&(le=Z),At.layers.test(Q.layers)&&ys(At,H,Q,Lt,le,zt)}}function ys(E,H,Q,Z,J,_t){O!==null&&J.isNodeMaterial&&O.setObject(E,J),E.onBeforeRender(M,H,Q,Z,J,_t),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(M,H,Q,Z,E,_t),J.transparent===!0&&J.side===ai&&J.forceSinglePass===!1?(J.side=Zn,J.needsUpdate=!0,M.renderBufferDirect(Q,H,Z,J,E,_t),J.side=Ns,J.needsUpdate=!0,M.renderBufferDirect(Q,H,Z,J,E,_t),J.side=ai):M.renderBufferDirect(Q,H,Z,J,E,_t),E.onAfterRender(M,H,Q,Z,J,_t)}function Nn(E,H,Q){H.isScene!==!0&&(H=cn);const Z=lt.get(E),J=L.state.lights,_t=L.state.shadowsArray,Tt=J.state.version,At=It.getParameters(E,J.state,_t,H,Q,L.state.lightProbeGridArray),Lt=It.getProgramCacheKey(At);let zt=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;const le=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=Dt.get(E.envMap||Z.environment,le),Z.envMapRotation=Z.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",Cn),zt=new Map,Z.programs=zt);let bt=zt.get(Lt);if(bt!==void 0){if(Z.currentProgram===bt&&Z.lightsStateVersion===Tt)return $(E,At),bt}else At.uniforms=It.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,Q,At),E.onBeforeCompile(At,M),bt=It.acquireProgram(At,Lt),zt.set(Lt,bt),Z.uniforms=At.uniforms;const kt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=ie.uniform),$(E,At),Z.needsLights=Mt(E),Z.lightsStateVersion=Tt,Z.needsLights&&(kt.ambientLightColor.value=J.state.ambient,kt.lightProbe.value=J.state.probe,kt.sunLights.value=J.state.sun,kt.sunLightShadows.value=J.state.sunShadow,kt.directionalLights.value=J.state.directional,kt.directionalLightShadows.value=J.state.directionalShadow,kt.spotLights.value=J.state.spot,kt.spotLightShadows.value=J.state.spotShadow,kt.rectAreaLights.value=J.state.rectArea,kt.ltc_1.value=J.state.rectAreaLTC1,kt.ltc_2.value=J.state.rectAreaLTC2,kt.pointLights.value=J.state.point,kt.pointLightShadows.value=J.state.pointShadow,kt.hemisphereLights.value=J.state.hemi,kt.sunShadowMatrix.value=J.state.sunShadowMatrix,kt.sunShadowCascade.value=J.state.sunShadowCascade,kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,kt.spotLightMatrix.value=J.state.spotLightMatrix,kt.spotLightMap.value=J.state.spotLightMap,kt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.lightProbeGrid=L.state.lightProbeGridArray.length>0,Z.currentProgram=bt,Z.uniformsList=null,bt}function B(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=Pa.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function $(E,H){const Q=lt.get(E);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function ht(E,H){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;y.setFromMatrixPosition(H.matrixWorld);for(let Q=0,Z=E.length;Q<Z;Q++){const J=E[Q];if(J.texture!==null&&J.boundingBox.containsPoint(y))return J}return null}function Ut(E,H,Q,Z,J){H.isScene!==!0&&(H=cn),mt.resetTextureUnits();const _t=H.fog,Tt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,At=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Fe.workingColorSpace,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,zt=Dt.get(Z.envMap||Tt,Lt),le=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,bt=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),kt=!!Q.morphAttributes.position,he=!!Q.morphAttributes.normal,Pe=!!Q.morphAttributes.color;let Xt=Ni;Z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Xt=M.toneMapping);const ue=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,de=ue!==void 0?ue.length:0,ut=lt.get(Z),Jt=L.state.lights;if(ve===!0&&(Le===!0||E!==I)){const me=E===I&&Z.id===b;ie.setState(Z,E,me)}let St=!1;Z.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==Jt.state.version||ut.outputColorSpace!==At||J.isBatchedMesh&&ut.batching===!1||!J.isBatchedMesh&&ut.batching===!0||J.isBatchedMesh&&ut.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ut.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ut.instancing===!1||!J.isInstancedMesh&&ut.instancing===!0||J.isSkinnedMesh&&ut.skinning===!1||!J.isSkinnedMesh&&ut.skinning===!0||J.isInstancedMesh&&ut.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ut.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ut.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ut.instancingMorph===!1&&J.morphTexture!==null||ut.envMap!==zt||Z.fog===!0&&ut.fog!==_t||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==ie.numPlanes||ut.numIntersection!==ie.numIntersection)||ut.vertexAlphas!==le||ut.vertexTangents!==bt||ut.morphTargets!==kt||ut.morphNormals!==he||ut.morphColors!==Pe||ut.toneMapping!==Xt||ut.morphTargetsCount!==de||!!ut.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(St=!0):(St=!0,ut.__version=Z.version);let Re=ut.currentProgram;St===!0&&(Re=Nn(Z,H,J),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,Re,ut));let dn=!1,we=!1,Ee=!1;const ge=Re.getUniforms(),ze=ut.uniforms;if(A.useProgram(Re.program)&&(dn=!0,we=!0,Ee=!0),Z.id!==b&&(b=Z.id,we=!0),ut.needsLights){const me=ht(L.state.lightProbeGridArray,J);ut.lightProbeGrid!==me&&(ut.lightProbeGrid=me,we=!0)}if(dn||I!==E){A.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ge.setValue(et,"projectionMatrix",E.projectionMatrix),ge.setValue(et,"viewMatrix",E.matrixWorldInverse);const je=ge.map.cameraPosition;je!==void 0&&je.setValue(et,Me.setFromMatrixPosition(E.matrixWorld)),X.logarithmicDepthBuffer&&ge.setValue(et,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ge.setValue(et,"isOrthographic",E.isOrthographicCamera===!0),I!==E&&(I=E,we=!0,Ee=!0)}if(ut.needsLights&&(Jt.state.sunShadowMap.length>0&&ge.setValue(et,"sunShadowMap",Jt.state.sunShadowMap,mt),Jt.state.directionalShadowMap.length>0&&ge.setValue(et,"directionalShadowMap",Jt.state.directionalShadowMap,mt),Jt.state.spotShadowMap.length>0&&ge.setValue(et,"spotShadowMap",Jt.state.spotShadowMap,mt),Jt.state.pointShadowMap.length>0&&ge.setValue(et,"pointShadowMap",Jt.state.pointShadowMap,mt)),J.isSkinnedMesh){ge.setOptional(et,J,"bindMatrix"),ge.setOptional(et,J,"bindMatrixInverse");const me=J.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),ge.setValue(et,"boneTexture",me.boneTexture,mt))}J.isBatchedMesh&&(ge.setOptional(et,J,"batchingTexture"),ge.setValue(et,"batchingTexture",J._matricesTexture,mt),ge.setOptional(et,J,"batchingIdTexture"),ge.setValue(et,"batchingIdTexture",J._indirectTexture,mt),ge.setOptional(et,J,"batchingColorTexture"),J._colorsTexture!==null&&ge.setValue(et,"batchingColorTexture",J._colorsTexture,mt));const en=Q.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&it.update(J,Q,Re),(we||ut.receiveShadow!==J.receiveShadow)&&(ut.receiveShadow=J.receiveShadow,ge.setValue(et,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(ze.envMapIntensity.value=H.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=Xy()),we){if(ge.setValue(et,"toneMappingExposure",M.toneMappingExposure),ut.needsLights&&wt(ze,Ee),_t&&Z.fog===!0&&se.refreshFogUniforms(ze,_t),se.refreshMaterialUniforms(ze,Z,tt,K,L.state.transmissionRenderTarget[E.id]),ut.needsLights&&ut.lightProbeGrid){const me=ut.lightProbeGrid;ze.probesSH.value=me.texture,ze.probesMin.value.copy(me.boundingBox.min),ze.probesMax.value.copy(me.boundingBox.max),ze.probesResolution.value.copy(me.resolution)}Pa.upload(et,B(ut),ze,mt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Pa.upload(et,B(ut),ze,mt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ge.setValue(et,"center",J.center),ge.setValue(et,"modelViewMatrix",J.modelViewMatrix),ge.setValue(et,"normalMatrix",J.normalMatrix),ge.setValue(et,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){const me=Z.uniformsGroups;for(let je=0,hn=me.length;je<hn;je++){const Wn=me[je];vt.update(Wn,Re),vt.bind(Wn,Re)}}return Re}function wt(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Mt(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(E,H,Q){const Z=lt.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),lt.get(E.texture).__webglTexture=H,lt.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){const Q=lt.get(E);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,Q=0){N=E,z=H,T=Q;let Z=null,J=!1,_t=!1;if(E){const At=lt.get(E);if(At.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(et.FRAMEBUFFER,At.__webglFramebuffer),P.copy(E.viewport),j.copy(E.scissor),at=E.scissorTest,A.viewport(P),A.scissor(j),A.setScissorTest(at),b=-1;return}else if(At.__webglFramebuffer===void 0)mt.setupRenderTarget(E);else if(At.__hasExternalTextures)mt.rebindTextures(E,lt.get(E.texture).__webglTexture,lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const le=E.depthTexture;if(At.__boundDepthTexture!==le){if(le!==null&&lt.has(le)&&(E.width!==le.image.width||E.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(E)}}const Lt=E.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(_t=!0);const zt=lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[H])?Z=zt[H][Q]:Z=zt[H],J=!0):E.samples>0&&mt.useMultisampledRTT(E)===!1?Z=lt.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?Z=zt[Q]:Z=zt,P.copy(E.viewport),j.copy(E.scissor),at=E.scissorTest}else P.copy(Pt).multiplyScalar(tt).floor(),j.copy(Qt).multiplyScalar(tt).floor(),at=pe;if(Q!==0&&(Z=W),A.bindFramebuffer(et.FRAMEBUFFER,Z)&&A.drawBuffers(E,Z),A.viewport(P),A.scissor(j),A.setScissorTest(at),J){const At=lt.get(E.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+H,At.__webglTexture,Q)}else if(_t){const At=H;for(let Lt=0;Lt<E.textures.length;Lt++){const zt=lt.get(E.textures[Lt]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+Lt,zt.__webglTexture,Q,At)}}else if(E!==null&&Q!==0){const At=lt.get(E.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,At.__webglTexture,Q)}b=-1};function Ct(E){const H=lt.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=X.textureFormatReadable(E.format),H.__typeReadable=X.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,Q,Z,J,_t,Tt,At=0){if(!(E&&E.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){A.bindFramebuffer(et.FRAMEBUFFER,Lt);try{const zt=E.textures[At],le=zt.format,bt=zt.type;E.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+At);const kt=Ct(zt);if(kt.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-Z&&Q>=0&&Q<=E.height-J&&et.readPixels(H,Q,Z,J,Nt.convert(le),Nt.convert(bt),_t)}finally{const zt=N!==null?lt.get(N).__webglFramebuffer:null;A.bindFramebuffer(et.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,H,Q,Z,J,_t,Tt,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt)if(H>=0&&H<=E.width-Z&&Q>=0&&Q<=E.height-J){A.bindFramebuffer(et.FRAMEBUFFER,Lt);const zt=E.textures[At],le=zt.format,bt=zt.type;E.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+At);const kt=Ct(zt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,he),et.bufferData(et.PIXEL_PACK_BUFFER,_t.byteLength,et.STREAM_READ),et.readPixels(H,Q,Z,J,Nt.convert(le),Nt.convert(bt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);const Pe=N!==null?lt.get(N).__webglFramebuffer:null;A.bindFramebuffer(et.FRAMEBUFFER,Pe);const Xt=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Fm(et,Xt,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,he),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,_t),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(he),et.deleteSync(Xt),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,Q=0){const Z=Math.pow(2,-Q),J=Math.floor(E.image.width*Z),_t=Math.floor(E.image.height*Z),Tt=H!==null?H.x:0,At=H!==null?H.y:0;mt.setTexture2D(E,0),et.copyTexSubImage2D(et.TEXTURE_2D,Q,0,0,Tt,At,J,_t),A.unbindTexture()},this.copyTextureToTexture=function(E,H,Q=null,Z=null,J=0,_t=0){let Tt,At,Lt,zt,le,bt,kt,he,Pe;const Xt=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(Q!==null)Tt=Q.max.x-Q.min.x,At=Q.max.y-Q.min.y,Lt=Q.isBox3?Q.max.z-Q.min.z:1,zt=Q.min.x,le=Q.min.y,bt=Q.isBox3?Q.min.z:0;else{const ze=Math.pow(2,-J);Tt=Math.floor(Xt.width*ze),At=Math.floor(Xt.height*ze),E.isDataArrayTexture?Lt=Xt.depth:E.isData3DTexture?Lt=Math.floor(Xt.depth*ze):Lt=1,zt=0,le=0,bt=0}Z!==null?(kt=Z.x,he=Z.y,Pe=Z.z):(kt=0,he=0,Pe=0);const ue=Nt.convert(H.format),de=Nt.convert(H.type);let ut;H.isData3DTexture?(mt.setTexture3D(H,0),ut=et.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(mt.setTexture2DArray(H,0),ut=et.TEXTURE_2D_ARRAY):(mt.setTexture2D(H,0),ut=et.TEXTURE_2D),A.activeTexture(et.TEXTURE0),A.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,H.flipY),A.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),A.pixelStorei(et.UNPACK_ALIGNMENT,H.unpackAlignment);const Jt=A.getParameter(et.UNPACK_ROW_LENGTH),St=A.getParameter(et.UNPACK_IMAGE_HEIGHT),Re=A.getParameter(et.UNPACK_SKIP_PIXELS),dn=A.getParameter(et.UNPACK_SKIP_ROWS),we=A.getParameter(et.UNPACK_SKIP_IMAGES);A.pixelStorei(et.UNPACK_ROW_LENGTH,Xt.width),A.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Xt.height),A.pixelStorei(et.UNPACK_SKIP_PIXELS,zt),A.pixelStorei(et.UNPACK_SKIP_ROWS,le),A.pixelStorei(et.UNPACK_SKIP_IMAGES,bt);const Ee=E.isDataArrayTexture||E.isData3DTexture,ge=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const ze=lt.get(E),en=lt.get(H),me=lt.get(ze.__renderTarget),je=lt.get(en.__renderTarget);A.bindFramebuffer(et.READ_FRAMEBUFFER,me.__webglFramebuffer),A.bindFramebuffer(et.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let hn=0;hn<Lt;hn++)Ee&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,lt.get(E).__webglTexture,J,bt+hn),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,lt.get(H).__webglTexture,_t,Pe+hn)),et.blitFramebuffer(zt,le,Tt,At,kt,he,Tt,At,et.DEPTH_BUFFER_BIT,et.NEAREST);A.bindFramebuffer(et.READ_FRAMEBUFFER,null),A.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||lt.has(E)){const ze=lt.get(E),en=lt.get(H);A.bindFramebuffer(et.READ_FRAMEBUFFER,V),A.bindFramebuffer(et.DRAW_FRAMEBUFFER,U);for(let me=0;me<Lt;me++)Ee?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ze.__webglTexture,J,bt+me):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,ze.__webglTexture,J),ge?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,en.__webglTexture,_t,Pe+me):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,en.__webglTexture,_t),J!==0?et.blitFramebuffer(zt,le,Tt,At,kt,he,Tt,At,et.COLOR_BUFFER_BIT,et.NEAREST):ge?et.copyTexSubImage3D(ut,_t,kt,he,Pe+me,zt,le,Tt,At):et.copyTexSubImage2D(ut,_t,kt,he,zt,le,Tt,At);A.bindFramebuffer(et.READ_FRAMEBUFFER,null),A.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else ge?E.isDataTexture||E.isData3DTexture?et.texSubImage3D(ut,_t,kt,he,Pe,Tt,At,Lt,ue,de,Xt.data):H.isCompressedArrayTexture?et.compressedTexSubImage3D(ut,_t,kt,he,Pe,Tt,At,Lt,ue,Xt.data):et.texSubImage3D(ut,_t,kt,he,Pe,Tt,At,Lt,ue,de,Xt):E.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,_t,kt,he,Tt,At,ue,de,Xt.data):E.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,_t,kt,he,Xt.width,Xt.height,ue,Xt.data):et.texSubImage2D(et.TEXTURE_2D,_t,kt,he,Tt,At,ue,de,Xt);A.pixelStorei(et.UNPACK_ROW_LENGTH,Jt),A.pixelStorei(et.UNPACK_IMAGE_HEIGHT,St),A.pixelStorei(et.UNPACK_SKIP_PIXELS,Re),A.pixelStorei(et.UNPACK_SKIP_ROWS,dn),A.pixelStorei(et.UNPACK_SKIP_IMAGES,we),_t===0&&H.generateMipmaps&&et.generateMipmap(ut),A.unbindTexture()},this.initRenderTarget=function(E){lt.get(E).__webglFramebuffer===void 0&&mt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?mt.setTextureCube(E,0):E.isData3DTexture?mt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?mt.setTexture2DArray(E,0):mt.setTexture2D(E,0),A.unbindTexture()},this.resetState=function(){z=0,T=0,N=null,A.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}}const Yy=30,Ky={"clear-night":{clouds:0},sunny:{clouds:0},exceptional:{clouds:.5},partlycloudy:{clouds:.45},cloudy:{clouds:1},fog:{clouds:1},windy:{clouds:.6},"windy-variant":{clouds:.8},rainy:{clouds:1,rain:.55},pouring:{clouds:1,rain:1},hail:{clouds:1,rain:.8},lightning:{clouds:1,storm:!0},"lightning-rainy":{clouds:1,rain:.8,storm:!0},snowy:{clouds:1,snow:.7},"snowy-rainy":{clouds:1,rain:.4,snow:.4}};function Zy(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=[[70,82,44],[118,64,56],[170,78,46],[205,90,32],[42,96,28],[140,92,44]];for(const[s,o,r]of e){const a=t.createRadialGradient(s,o,r*.15,s,o,r);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.6,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const i=new vs(n);return i.colorSpace=an,i}function Jy(n,{center:t,span:e,bounds:i,low:s=()=>!1,host:o=null}){const r=new ke;r.name="weather",n.add(r);const a=()=>{},l=Zy(),u=[],c=7;for(let b=0;b<c;b++){const I=new Ao({map:l,transparent:!0,depthWrite:!1,opacity:0,fog:!1}),P=new yr(I);P.raycast=a,P.renderOrder=2;const j=e*(.26+.14*(b*37%10)/10);P.scale.set(j,j*.5,1),P.userData={a:b/c*Math.PI*2+b%2*.3,r:e*(.62+.12*(b%3)),h:4.6+b%3*.9,rank:b*3%c},P.visible=!1,r.add(P),u.push(P)}const h=900,d=new Float32Array(h*6),f=new Float32Array(h*3);for(let b=0;b<h;b++)f[b*3]=Math.random(),f[b*3+1]=Math.random(),f[b*3+2]=Math.random();const m=new on;m.setAttribute("position",new Hn(d,3).setUsage(fu));const _=new xp({color:11454719,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),p=new Eg(m,_);p.frustumCulled=!1,p.raycast=a,p.visible=!1,p.renderOrder=3,r.add(p);let g=null;function w(){if(g||!o)return;const b=document.createElement("canvas");b.className="rain-flat",o.insertBefore(b,o.firstChild?.nextSibling||null),g={cvs:b,ctx:b.getContext("2d"),raf:0,last:0,drops:[]};for(let P=0;P<140;P++)g.drops.push({x:Math.random(),y:Math.random(),s:.7+Math.random()*.6});const I=P=>{if(g.raf=requestAnimationFrame(I),P-g.last<1e3/24)return;const j=Math.min(.1,(P-(g.last||P))/1e3);g.last=P;const{cvs:at,ctx:dt}=g,xt=Math.min(1.5,window.devicePixelRatio||1),Ot=at.clientWidth,K=at.clientHeight;(at.width!==Math.round(Ot*xt)||at.height!==Math.round(K*xt))&&(at.width=Math.round(Ot*xt),at.height=Math.round(K*xt)),dt.setTransform(xt,0,0,xt,0,0),dt.clearRect(0,0,Ot,K);const tt=(y.snow||0)>(y.rain||0),Et=Math.min(1,Math.max(y.rain||0,y.snow||0)),Yt=Math.round(g.drops.length*Et),Pt=M*.25;dt.strokeStyle=tt?"rgba(255,255,255,0.8)":`rgba(174,200,255,${.22+.18*L})`,dt.fillStyle="rgba(255,255,255,0.85)",dt.lineWidth=1,dt.beginPath();for(let Qt=0;Qt<Yt;Qt++){const pe=g.drops[Qt];pe.y+=j*(tt?.08:1.1)*pe.s,pe.x+=j*Pt*(tt?.3:1),pe.y>1&&(pe.y-=1,pe.x=Math.random()),pe.x>1?pe.x-=1:pe.x<0&&(pe.x+=1);const ae=pe.x*Ot+(tt?Math.sin(P/700+Qt)*6:0),ve=pe.y*K;tt?(dt.moveTo(ae+1.6,ve),dt.arc(ae,ve,1.6*pe.s,0,Math.PI*2)):(dt.moveTo(ae,ve),dt.lineTo(ae-Pt*14,ve-16*pe.s))}tt?dt.fill():dt.stroke()};g.raf=requestAnimationFrame(I)}function R(){g&&(cancelAnimationFrame(g.raf),g.cvs.remove(),g=null)}let y={clouds:0},C=0,L=1,k=0,S=6,x=3,M=.15,F=0,O=0,W=0,V=3;const U=e*.62;function z(b){const I=y.rain||0,P=y.snow||0,j=Math.round(h*Math.min(1,Math.max(I,P)));m.setDrawRange(0,j*2);const at=P>I?1.4:9,dt=P>I?.06:.32;for(let xt=0;xt<j;xt++){const Ot=xt*3,K=t.x-U+f[Ot]*U*2,tt=t.z-U+f[Ot+2]*U*2,Et=K>i.minX&&K<i.maxX&&tt>i.minZ&&tt<i.maxZ,Yt=S-(Et?x:k);f[Ot+1]=(f[Ot+1]+b*at/Yt)%1;const Pt=f[Ot+1],Qt=P>I?Math.sin(O*1.3+xt)*.12:0,pe=K+M*Pt*.6+Qt,ae=tt+F*Pt*.6,ve=S-Pt*Yt,Le=xt*6;d[Le]=pe,d[Le+1]=ve,d[Le+2]=ae,d[Le+3]=pe-M*dt*.6,d[Le+4]=ve+dt,d[Le+5]=ae-F*dt*.6}m.attributes.position.needsUpdate=!0,_.color.set(P>I?16777215:11454719),_.opacity=(P>I?.85:.38)*(.6+.4*L)}function T(){const b=new Zt("#5d6679").lerp(new Zt(y.rain||y.storm?"#c9ced8":"#ffffff"),L);u.forEach(I=>{const P=I.userData.rank<Math.round(C*c)?1:0;I.material.opacity=P*(.42+.3*L)*Math.min(1,C*1.6),I.material.color.copy(b),W>0&&I.material.color.lerp(new Zt("#ffffff"),W),I.visible=I.material.opacity>.01})}function N(){for(const b of u){const{a:I,r:P,h:j}=b.userData;b.position.set(t.x+Math.cos(I)*P,k+j,t.z+Math.sin(I)*P)}}return{root:r,set(b){y={clouds:0,...b?Ky[b.condition]||{}:{}};const I=Number(b?.windBearing),P=Math.min(1.2,(Number(b?.windSpeed)||10)/30);if(Number.isFinite(I)){const j=(I+180)*Math.PI/180;M=Math.sin(j)*P,F=-Math.cos(j)*P}this.refresh(),N(),T()},refresh(){const b=!!(y.rain||y.snow);p.visible=b&&!s(),p.visible&&z(0),b&&s()?w():R()},place(b,I){k=b.elevation,x=k+(b.wallHeight||3)+.05,S=x+3.5,L=I,N(),T(),p.visible&&z(0)},get overcast(){return y.clouds||0},get flash(){return W},get animating(){return p.visible||!!y.storm||Math.abs(C-(y.clouds||0))>.01||W>0},update(b){O+=b;let I=!1;const P=y.clouds||0;if(Math.abs(C-P)>.01?(C+=(P-C)*(1-Math.exp(-b*1.5)),I=!0):C!==P&&(C=P,I=!0),C>0)for(const j of u)j.userData.a+=b*.012;return y.storm&&(V-=b,V<=0&&(W=1,V=4+Math.random()*8)),W>0&&(W=Math.max(0,W-b*3.2),I=!0),C>0&&(N(),T()),p.visible&&(z(b),I=!0),I},dispose(){R(),l.dispose(),m.dispose(),_.dispose(),u.forEach(b=>b.material.dispose()),r.parent?.remove(r)}}}const jy=new URL("media/acs-tv.jpg",document.baseURI).href;class ll{constructor(){this.color=new Zt("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new Og().load(jy,t=>{try{const e=document.createElement("canvas");e.width=e.height=8;const i=e.getContext("2d");i.drawImage(t.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let u=0;u<s.length;u+=4)o+=s[u],r+=s[u+1],a+=s[u+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,an).multiplyScalar(2.2)}catch{}this.pending=!0,ll.onReady?.()}),this.texture.colorSpace=an}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const La={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Io{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Qy=new ol(-1,1,1,-1,0,1);class tM extends on{constructor(){super(),this.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ne([0,2,0,0,2,0],2))}}const eM=new tM;class cl{constructor(t){this._mesh=new fe(eM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Qy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class nM extends Io{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof gn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ks.clone(t.uniforms),this.material=new gn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new cl(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $h extends Io{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class iM extends Io{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class sM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new re);this._width=i.width,this._height=i.height,e=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nM(La),this.copyPass.material.blending=Ui,this.timer=new Wg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$h!==void 0&&(r instanceof $h?i=!0:r instanceof iM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class oM extends Io{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Zt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const rM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ro extends Io{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new re(t.x,t.y):new re(256,256),this.clearColor=new Zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new An(o,r,{type:Un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new An(o,r,{type:Un,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new An(o,r,{type:Un,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=rM;this.highPassUniforms=ks.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new re(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ks.clone(La.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:La.vertexShader,fragmentShader:La.fragmentShader,premultipliedAlpha:!0,blending:Oa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Zt,this._oldClearAlpha=1,this._basic=new ci,this._fsQuad=new cl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new re(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ro.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ro.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],l=r+1<t?e[r+1]:0,u=a+l;s.push((r*a+(r+1)*l)/u),o.push(u)}return new gn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new gn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ro.BlurDirectionX=new re(1,0);Ro.BlurDirectionY=new re(0,1);const ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class aM extends Io{constructor(){super(),this.isOutputPass=!0,this.uniforms=ks.clone(ca.uniforms),this.material=new Sp({name:ca.name,uniforms:this.uniforms,vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader}),this._fsQuad=new cl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Fe.getTransfer(this._outputColorSpace)===We&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$u?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Wu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Yo=new q;function ri(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Yo.copy(t),Yo[i]=0,Yo.normalize();const u=.5*r/(r+a),c=1-Yo.angleTo(n)/l;return Math.sign(Yo[e])===1?c*u:a/(r+a)+u+u*(1-c)}class fd extends Gn{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new q,u=new q,c=new q(t,e,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,_=new q,p=.5/r;for(let g=0,w=0;g<h.length;g+=3,w+=2)switch(l.fromArray(h,g),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),h[g+0]=c.x*Math.sign(l.x)+u.x*o,h[g+1]=c.y*Math.sign(l.y)+u.y*o,h[g+2]=c.z*Math.sign(l.z)+u.z*o,d[g+0]=u.x,d[g+1]=u.y,d[g+2]=u.z,Math.floor(g/m)){case 0:_.set(1,0,0),f[w+0]=ri(_,u,"z","y",o,i),f[w+1]=1-ri(_,u,"y","z",o,e);break;case 1:_.set(-1,0,0),f[w+0]=1-ri(_,u,"z","y",o,i),f[w+1]=1-ri(_,u,"y","z",o,e);break;case 2:_.set(0,1,0),f[w+0]=1-ri(_,u,"x","z",o,t),f[w+1]=ri(_,u,"z","x",o,i);break;case 3:_.set(0,-1,0),f[w+0]=1-ri(_,u,"x","z",o,t),f[w+1]=1-ri(_,u,"z","x",o,i);break;case 4:_.set(0,0,1),f[w+0]=1-ri(_,u,"x","y",o,t),f[w+1]=1-ri(_,u,"y","x",o,e);break;case 5:_.set(0,0,-1),f[w+0]=ri(_,u,"x","y",o,t),f[w+1]=1-ri(_,u,"y","x",o,e);break}}static fromJSON(t){return new fd(t.width,t.height,t.depth,t.segments,t.radius)}}const Xh=new Map,pd=new WeakSet,lM=n=>pd.has(n);function rt(n,{rough:t=.85,metal:e=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,t,e,i,s,o].join("|");let a=Xh.get(r);return a||(a=new yi({color:n,roughness:t,metalness:e}),i&&(a.emissive=new Zt(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),pd.add(a),Xh.set(r,a)),a}function nt(n,t,e,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,t,e)/2-.001)),r=o>.002?new fd(n,t,e,2,o):new Gn(n,t,e);return r.translate(0,t/2,0),new fe(r,i)}function oe(n,t,e,i,s=28){const o=new $n(n,t,e,s);return o.translate(0,e/2,0),new fe(o,i)}function G(n,t=0,e=0,i=0){return n.position.set(t,e,i),n}function gs(n){let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const qh=2.4;function Uo(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new vs(e);return i.wrapS=i.wrapT=Fa,i.colorSpace=an,i.anisotropy=8,i}function Bs(n,t){const e=new Zt(n),i={};return e.getHSL(i),e.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+t))),`#${e.getHexString()}`}function Yh(n){return Uo(1024,(t,e)=>{const i=gs(n.length*97+n.charCodeAt(3)),s=16,o=e/s;for(let r=0;r<s;r++){let a=-i()*e*.5;for(;a<e;){const l=e*(.35+i()*.35);t.fillStyle=Bs(n,(i()-.5)*.09),t.fillRect(a,r*o,l,o),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*o,1.5,o),t.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=r*o+i()*o;t.beginPath(),t.moveTo(a,c),t.lineTo(a+l,c+(i()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*o,e,1.5)}})}function Kh(n,t,e){return Uo(512,(i,s)=>{const o=gs(t*31+n.charCodeAt(2)),r=s/t;i.fillStyle=e,i.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)i.fillStyle=Bs(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function cM(){return Uo(512,(n,t)=>{const e=gs(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,t,t);const i=12,s=t/6,o=t/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<t+s;l+=s)n.fillStyle=Bs("#9b958c",(e()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function uM(){return Uo(512,(n,t)=>{const e=gs(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,t,t);for(let i=0;i<9e3;i++)n.fillStyle=Bs("#5d8a44",(e()-.5)*.18),n.fillRect(e()*t,e()*t,1.5,3)})}function dM(){return Uo(512,(n,t)=>{const e=gs(9091),i=2,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Bs("#ecebe7",(e()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+e()*.18})`,n.lineWidth=.6+e()*1.6;let l=o*s+e()*s,u=r*s;for(n.beginPath(),n.moveTo(l,u);u<(r+1)*s;)l+=(e()-.5)*34,u+=10+e()*18,n.lineTo(l,u);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,t),n.fillRect(0,o*s-.75,t,1.5)})}function hM(){return Uo(512,(n,t)=>{const e=gs(5150),i=4,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Bs("#6b7079",(e()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=Bs("#6b7079",(e()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+e()*s,r*s+e()*s,l?3:1,l?1:3)}}})}const Zh={marble:dM,carpet:hM,paving:cM,grass:uM,oak:()=>Yh("#c7a47c"),walnut:()=>Yh("#94705a"),tile:()=>Kh("#d5dade",4,"#aab0b8"),stone:()=>Kh("#a2a7ae",3,"#7c828b")},ua=new Map;function fM(n){const t=Zh[n]?n:"oak";return ua.has(t)||(ua.set(t,new yi({map:Zh[t](),roughness:t==="marble"?.28:t==="tile"||t==="stone"?.55:t==="grass"||t==="paving"||t==="carpet"?.95:.75})),pd.add(ua.get(t))),ua.get(t)}function pM(n,t){const e=new Fi(n.w,n.d);e.rotateX(-Math.PI/2),e.translate(n.x+n.w/2,0,n.z+n.d/2);const i=e.attributes.position,s=e.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/qh,i.getZ(r)/qh);const o=new fe(e,fM(t));return o.receiveShadow=!0,o}const yo=.2,Np=.1,Jh=.14,mo=1e-4,jh=.15,Qh=.05,mM=.28,Ko=n=>Math.round(n*1e3);function gM(n){const t=new Map,e=(a,l)=>{const u=`${a}:${Ko(l)}`;return t.has(u)||t.set(u,{axis:a,c:l,edges:[],openings:[]}),t.get(u)};for(const a of n.roomParts)e("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),e("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),e("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),e("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${Ko(a.from[1])}`:`z:${Ko(a.from[0])}`,c=t.get(u);if(!c)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of t.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[Ko(c.a),Ko(c.b)]))].sort((c,h)=>c-h).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const h=(l[c]+l[c+1])/2,d=a.edges.filter(_=>_.a<h&&h<_.b);if(!d.length||d.length>1&&d.every(_=>_.room===d[0].room))continue;const f={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},m=u[u.length-1];m&&Math.abs(m.b-f.a)<mo&&m.kind===f.kind&&m.inside===f.inside&&m.opening===f.opening?m.b=f.b:u.push(f)}u.forEach((c,h)=>{c.freeA=!(u[h-1]&&Math.abs(u[h-1].b-c.a)<mo),c.freeB=!(u[h+1]&&Math.abs(u[h+1].a-c.b)<mo)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?yo:Np)/2,r=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<mo&&u.a-mo<=a.c&&a.c<=u.b+mo);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function vM(n){const t=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,u,c,h,d,f]of a){const m=d==="h"?u:l;let _=[[d==="h"?l:u,d==="h"?c:h]];for(const p of n){if(!(d==="h"?f<0?Math.abs(p.z+p.d-m)<1e-6:Math.abs(p.z-m)<1e-6:f<0?Math.abs(p.x+p.w-m)<1e-6:Math.abs(p.x-m)<1e-6))continue;const[w,R]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];_=_.flatMap(([y,C])=>[[y,Math.min(C,w)],[Math.max(y,R),C]].filter(([L,k])=>k-L>1e-6))}for(const[p,g]of _)t.push(d==="h"?[p,m,g,m]:[m,p,m,g])}}return t}function _M(n,t=n.levels[0]){const e=new ke,i=[],s=t.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(M=>M.level===t.id),a=n.openings.filter(M=>M.level===t.id),{minX:l,minZ:u,maxX:c,maxZ:h}=t.bounds;if(t.elevation===0){const M=nt(c-l+.7,.3,h-u+.7,rt("#141927",{rough:.9}),{r:.12});G(M,(l+c)/2,-.305,(u+h)/2),M.receiveShadow=!0,e.add(M)}else{const M=rt("#1d2232",{rough:.9});for(const F of r){const O=nt(F.w+yo,Na-.01,F.d+yo,M,{r:0});G(O,F.x+F.w/2,-Na,F.z+F.d/2),O.receiveShadow=!0,e.add(O)}}for(const M of r){const F=pM(M,M.floor);F.userData={kind:"room",id:M.id},i.push(F),e.add(F)}const d=new ci({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:ai}),f=o+.06;for(const M of new Set(r.filter(F=>F.active===!1).map(F=>F.id))){const F=r.filter(O=>O.id===M);for(const O of F){const W=new fe(new Fi(O.w,O.d),d);W.rotation.x=-Math.PI/2,W.position.set(O.x+O.w/2,f+.002,O.z+O.d/2),W.renderOrder=5,e.add(W)}for(const[O,W,V,U]of vM(F)){const z=Math.hypot(V-O,U-W),T=new fe(new Fi(z,f),d);T.position.set((O+V)/2,f/2+.002,(W+U)/2),W===U?T.rotation.y=0:T.rotation.y=Math.PI/2,T.renderOrder=5,e.add(T)}}const m=rt(t.wallColor||"#e7e3db",{rough:.95}),_=rt("#262b3a",{rough:.8}),p=[m,m,_,m,m,m],g=new ci({colorWrite:!1,depthWrite:!1}),w=new yi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),R=rt("#2c3142",{rough:.6}),y=(M,F,O,W,V,U,z=p,T=e)=>{const N=O-F,b=M.axis==="x"?new Gn(N,V-W,U):new Gn(U,V-W,N),I=new fe(b,z),P=(F+O)/2;return I.position.set(M.axis==="x"?P:M.c,(W+V)/2,M.axis==="x"?M.c:P),I.castShadow=I.receiveShadow=!0,T.add(I),I},C=new Map,L=(M,F)=>{const O=`${M},${F}`;if(!C.has(O)){const W={nx:M,nz:F,tall:new ke,curb:new ke,near:null,up:1};e.add(W.tall,W.curb),C.set(O,W)}return C.get(O)},k=r.filter(M=>!M.outdoor);for(const M of gM({roomParts:k,openings:a})){const F=M.kind==="exterior",O=F?yo:Np,W=M.a-M.extA,V=M.b+M.extB,U=M.opening?.type;let z=e;if(F&&U!=="open"){const N=(b,I)=>{const P=y(M,W,V,b,I,O+.02,g,e);P.receiveShadow=!1};U==="window"?(N(0,M.opening.sill),N(Math.min(M.opening.head,s),s+.05)):N(0,s+.05)}if(F){const N=L(M.axis==="z"?-M.inside:0,M.axis==="x"?-M.inside:0);U!=="door"&&y(M,W,V,0,Jh,O,p,N.curb),z=N.tall}if(U==="door"||U==="open")continue;const T=F?s:o;if(U==="window"&&F){const{sill:N,head:b}=M.opening;y(M,W,V,0,N,O,p,z),y(M,W,V,Math.min(b,s),s,O,p,z);const I=y(M,W,V,N,b,.03,w,z);I.castShadow=!1;const P=.05,j=[[W,W+P,N,b],[V-P,V,N,b],[W,V,N,N+P],[W,V,b-P,b]];V-W>1.2&&j.push([(W+V)/2-P/2,(W+V)/2+P/2,N,b]);for(const[at,dt,xt,Ot]of j)y(M,at,dt,xt,Ot,.07,R,z);continue}U!=="window"&&(y(M,W,V,0,T,O,p,z),!F&&o<s&&(y(M,W,V,o,s,.04,g).receiveShadow=!1))}for(const M of k){const F=new fe(new Gn(M.w+yo,.06,M.d+yo),g);F.position.set(M.x+M.w/2,s+.03,M.z+M.d/2),F.castShadow=!0,e.add(F)}const S=Jh/s,x=M=>{const F=M.up===0;M.curb.visible=F,M.tall.visible=!F,M.tall.scale.y=S+(1-S)*M.up*M.up*(3-2*M.up)};return{group:e,floors:i,glass:w,view(M,F){for(const O of C.values()){const W=O.nx*M+O.nz*F;O.near===null?(O.near=W>jh,O.up=O.near?0:1,x(O)):O.near=W>jh+(O.near?-Qh:Qh)}},update(M){let F=!1,O=!1;for(const W of C.values()){const V=W.near?0:1;if(W.up===V)continue;const U=M/mM;W.up=V>W.up?Math.min(V,W.up+U):Math.max(V,W.up-U),x(W),W.up===V?O=!0:F=!0}return F?"moving":O?"stopped":null}}}const hs="#a98459",go="#5a4334",qi="#eceae5",vn="#1b1c21",vo="#9a9fa8",tn=(...n)=>{const t=new ke;return t.add(...n.flat().filter(Boolean)),t};function Da(n,t=.75){return`#${new Zt(n).multiplyScalar(t).getHexString()}`}function Ai(n,t,e,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(G(oe(o,o*.8,e,i,10),a*(n/2-s),0,l*(t/2-s)));return r}function tf(n,t,e,i){const s=rt(e,{rough:1}),o=rt(Da(e,.82),{rough:1}),r=.2,a=n-r*2,l=[...Ai(n,t,.1,rt(vn,{rough:.5}),.08),G(nt(n,.2,t,o,{r:.05}),0,.1,0),G(nt(a,.52,.24,o,{r:.09}),0,.3,-t/2+.12)];for(const c of[-1,1])l.push(G(nt(r,.36,t,o,{r:.08}),c*(n/2-r/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const h=-a/2+u*(c+.5);l.push(G(nt(u-.02,.17,t-.3,s,{r:.06}),h,.3,.1));const d=G(nt(u-.04,.36,.16,s,{r:.07}),h,.46,-t/2+.3);d.rotation.x=-.14,l.push(d)}return tn(l)}function da(n=vn){const t=rt(n,{rough:.7}),e=G(nt(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,tn(...Ai(.42,.42,.44,t,.04,.015),G(nt(.44,.05,.44,t,{r:.02}),0,.42,0),e)}const ef=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],nf=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],sf=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function ha({pose:n="stand",look:t=0,shirt:e,pants:i="#232a3a"}={}){const s=rt(e||ef[t%ef.length],{rough:.85}),o=rt(i,{rough:.85}),r=rt(nf[t%nf.length],{rough:.7}),a=rt(sf[t%sf.length],{rough:.9}),l=rt("#141414",{rough:.6}),u=new fe(new Ri(.105,18,14),r),c=new fe(new Ri(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new ke;return n==="sit"?(h.add(G(nt(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),G(nt(.3,.47,.12,o,{r:.04}),0,.02,.36),G(nt(.3,.05,.22,l,{r:.02}),0,0,.42),G(nt(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),G(nt(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),G(nt(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),G(nt(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),G(nt(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),G(nt(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),u.position.set(0,.49+.8,-.05)):(h.add(G(nt(.13,.82,.15,o,{r:.05}),-.085,.03,0),G(nt(.13,.82,.15,o,{r:.05}),.085,.03,0),G(nt(.14,.05,.26,l,{r:.02}),-.085,0,.04),G(nt(.14,.05,.26,l,{r:.02}),.085,0,.04),G(nt(.4,.6,.23,s,{r:.08}),0,.82,0),G(nt(.085,.58,.1,s,{r:.04}),-.245,.84,0),G(nt(.085,.58,.1,s,{r:.04}),.245,.84,0),G(nt(.08,.08,.08,r,{r:.03}),0,1.4,0)),u.position.set(0,1.56,0)),c.position.copy(u.position).add(new q(0,.012,-.012)),h.add(u,c),h}function xM(n){return[G(nt(n,.04,.65,rt(hs,{rough:.55}),{r:.012}),0,.72,0),...Ai(n,.65,.72,rt(vn),.06,.02),G(nt(.56,.34,.025,rt(vn,{rough:.3}),{r:.008}),0,.86,-.18),G(nt(.2,.1,.12,rt(vn),{r:.008}),0,.76,-.18)]}function Cs(n,t,e,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(G(nt(.008,t,.006,o,{r:0}),-n/2+n/s*a,e,i));return r}const Op={rug({size:n=[2,1.4],color:t="#3b4a66"}){const e=tn(G(nt(n[0],.016,n[1],rt(t,{rough:1}),{r:.006}),0,0,0),G(nt(n[0]-.24,.018,n[1]-.24,rt(Da(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:n=2.2,color:t="#8b93a7"}){const e=tf(n,.95,t,n>2?3:2),i=G(nt(.36,.36,.12,rt("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),e.add(i),e},armchair({color:n="#c28a5a"}){return tf(.92,.88,n,1)},coffeeTable({width:n=1.1}){const t=rt(hs,{rough:.6});return tn(G(nt(n,.04,.58,t,{r:.015}),0,.36,0),G(nt(n-.16,.02,.44,rt(vn,{rough:.5}),{r:.008}),0,.14,0),...Ai(n,.58,.36,rt(vn,{rough:.5}),.07,.015),G(nt(.24,.035,.17,rt("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),G(oe(.05,.04,.09,rt(qi,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const t=n*.84,e=t*.5625,i=new yi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return tn(G(nt(n,.36,.4,rt(go,{rough:.6}),{r:.015}),0,.1,0),...Ai(n,.4,.1,rt(vn),.08,.015),...Cs(n,.3,.13,.2,3,rt(vn)),G(nt(t+.03,e+.03,.035,rt(vn,{rough:.4}),{r:.008}),0,.72,-.15),G(nt(t-.02,e-.02,.01,i,{r:0}),0,.745,-.129),G(nt(.5,.07,.09,rt("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return tn(G(nt(n,.36,.4,rt(go,{rough:.6}),{r:.015}),0,.1,0),...Ai(n,.4,.1,rt(vn),.08,.015),...Cs(n,.3,.13,.2,3,rt(vn)))},sideboard({width:n=1.6}){return tn(...Ai(n,.42,.16,rt(vn),.07,.015),G(nt(n,.6,.42,rt(hs,{rough:.6}),{r:.015}),0,.16,0),...Cs(n,.54,.19,.21,4,rt(go)),G(oe(.07,.05,.26,rt("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),G(nt(.3,.05,.2,rt("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:t=6}){const i=rt("#b48d63",{rough:.55}),s=tn(G(nt(n,.05,.95,i,{r:.02}),0,.71,0),...Ai(n,.95,.71,rt(vn,{rough:.5}),.1,.028),G(oe(.16,.1,.07,rt(qi,{rough:.4})),0,.76,0)),o=Math.ceil(t/2);for(let r=0;r<t;r++){const a=r<o?1:-1,l=r<o?r:r-o,u=r<o?o:t-o,c=da("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:t=3}){const e=tn(G(nt(n-.12,.88,.62,rt("#39424f",{rough:.7}),{r:.015}),0,0,-.04),G(nt(n,.05,.86,rt("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<t;i++){const s=-n/2+n/t*(i+.5);e.add(tn(G(oe(.16,.16,.012,rt(vn,{rough:.4})),s,0,.62),G(oe(.015,.015,.64,rt(vo,{rough:.3,metal:.8}),10),s,0,.62),G(oe(.17,.15,.05,rt("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:n=3,upper:t=!0}){const e=rt("#e4e1da",{rough:.6}),i=rt("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=tn(G(nt(n,.86,.6,e,{r:.008}),0,0,0),...Cs(n,.78,.06,.3,s,i),G(nt(n+.02,.04,.63,rt("#33363d",{rough:.35}),{r:.008}),0,.86,.005),G(nt(.58,.012,.5,rt("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),G(nt(.5,.012,.38,rt(vo,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),G(oe(.015,.015,.24,rt(vo,{rough:.25,metal:.9}),10),n/4,.9,-.22));return t&&o.add(G(nt(n,.72,.35,e,{r:.008}),0,1.48,-.125),...Cs(n,.66,1.51,.05,s,i),G(nt(.7,.1,.42,rt("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=rt("#c5c9d0",{rough:.35,metal:.5});return tn(G(nt(.7,1.92,.68,n,{r:.025}),0,0,0),G(nt(.66,.008,.005,rt("#7c8088"),{r:0}),0,1.25,.34),G(nt(.02,.5,.03,rt("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),G(nt(.02,.4,.03,rt("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:t="#7f8fb5"}){const i=rt("#f1efea",{rough:1}),s=tn(G(nt(n+.1,.26,2.1+.04,rt(go,{rough:.7}),{r:.03}),0,.04,0),G(nt(n+.16,1.02,.1,rt(Da(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),G(nt(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),G(nt(n+.05,.13,2.1*.63,rt(t,{rough:1}),{r:.06}),0,.4,2.1*.17),G(nt(n+.06,.05,.3,rt(Da(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=G(nt(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return tn(G(nt(.46,.44,.4,rt(hs,{rough:.6}),{r:.015}),0,.06,0),...Ai(.46,.4,.06,rt(vn),.06,.014),G(nt(.4,.006,.005,rt(go),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const t=tn(...Ai(n,.45,.1,rt(vn),.06,.015),G(nt(n,.74,.45,rt(qi,{rough:.6}),{r:.015}),0,.1,0),G(oe(.09,.07,.18,rt("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let e=1;e<3;e++)t.add(G(nt(n-.06,.006,.005,rt("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:n=1.2}){const t=gs(Math.round(n*1e3)),e=[rt("#3f7d52",{rough:.9}),rt("#4f9462",{rough:.9}),rt("#35694a",{rough:.9})],i=tn(G(oe(.17,.12,.3,rt("#d7d0c4",{rough:.8})),0,0,0),G(oe(.15,.15,.02,rt("#3a2c22",{rough:1})),0,.285,0),G(oe(.015,.02,n*.55,rt("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),u=t()*Math.PI*2,c=new fe(new ld(.13+t()*.1,1),e[o%3]);c.position.set(Math.cos(u)*l*t(),a,Math.sin(u)*l*t()),c.scale.y=.75+t()*.3,i.add(c)}return i},vanity({width:n=1}){const t=new yi({color:"#b9c7dc",roughness:.12,metalness:.9});return tn(G(nt(n,.62,.48,rt(hs,{rough:.6}),{r:.012}),0,.2,0),...Cs(n,.56,.23,.24,2,rt(go)),G(nt(n+.03,.04,.5,rt(qi,{rough:.25}),{r:.012}),0,.82,0),G(oe(.19,.15,.1,rt(qi,{rough:.2})),0,.86,.02),G(oe(.012,.012,.2,rt(vo,{rough:.2,metal:.9}),10),0,.86,-.18),G(nt(n*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return tn(G(nt(1.7,.56,.78,rt(qi,{rough:.25}),{r:.1}),0,0,0),G(nt(1.5,.02,.58,rt("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),G(oe(.014,.014,.2,rt(vo,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=rt(qi,{rough:.25}),t=G(oe(.19,.13,.4,n),0,0,.1);t.scale.z=1.25;const e=G(oe(.2,.2,.03,n),0,.4,.1);return e.scale.z=1.25,tn(G(nt(.38,.78,.17,n,{r:.03}),0,0,-.24),t,e)},desk({width:n=1.4,staff:t=!1,look:e=0}){const i=da("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...xM(n),i];if(t){const o=ha({pose:"sit",look:e});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return tn(...s)},person({pose:n="stand",look:t=0,shirt:e,pants:i}){return n!=="sit"?ha({pose:n,look:t,shirt:e,pants:i}):tn(da("#2b2e37"),ha({pose:n,look:t,shirt:e,pants:i}))},wardrobe({width:n=1.6,height:t=2.1}){return tn(G(nt(n,t,.6,rt(qi,{rough:.6}),{r:.015}),0,0,0),...Cs(n,t-.08,.04,.3,Math.max(2,Math.round(n/.55)),rt("#b9b6ae")))},bookshelf({width:n=1,height:t=1.8}){const e=gs(Math.round(n*100+t*7)),i=rt(hs,{rough:.6}),s=tn(G(nt(n,t,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(G(nt(.03,t,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(t-.03)*(a/o);if(s.add(G(nt(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+e()*.04,h=.2+e()*.1;s.add(G(nt(c,h,.2,rt(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,e()<.12&&(u+=.12)}}return s},counter({width:n=2.4,depth:t=1.6,staff:e=!1,look:i=1}){const s=rt(qi,{rough:.45}),o=rt(hs,{rough:.5}),r=t/2,a=da("#2b2e37");return a.position.z=r-1,tn(G(nt(n,1.08,.1,s,{r:.02}),0,0,r-.05),G(nt(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),G(nt(.1,1.08,t,s,{r:.02}),-n/2+.05,0,0),G(nt(.1,1.08,t,s,{r:.02}),n/2-.05,0,0),G(nt(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),G(nt(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),G(nt(.5,.32,.025,rt(vn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...e?[G(ha({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:t=.9,height:e=1.78}){const i=t/2,s=rt("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return tn(G(nt(n,e-.09,t,rt("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),G(nt(n*.62,e*.17,.02,s,{r:.005}),0,e*.58,i+.012),G(nt(n*.7,.04,.16,rt(vo,{rough:.35,metal:.6}),{r:.01}),0,e*.47,i+.07),G(nt(n+.016,.09,t+.016,rt("#1f4e9c",{rough:.4}),{r:.02}),0,e-.09,0))},stairs({width:n=1,depth:t=2.8,height:e=2.9}){const i=Math.max(3,Math.round(e/.18)),s=e/i,o=t/i,r=rt("#d9d4cb",{rough:.9}),a=rt(hs,{rough:.6}),l=new ke;for(let f=0;f<i;f++){const m=t/2-o*(f+.5);l.add(G(nt(n,s*f+s-.03,o,r,{r:0}),0,0,m)),l.add(G(nt(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,m))}const u=rt(vn,{rough:.5}),c=Math.atan2(e,t),h=Math.hypot(e,t),d=G(nt(.04,.04,h,u,{r:.015}),n/2-.03,e/2+.9,0);d.rotation.x=c,l.add(d);for(const f of[.1,.5,.9])l.add(G(nt(.025,.9,.025,u,{r:0}),n/2-.03,e*f,t/2-t*f));return l}},$a=Object.keys(Op);function yM(n){const t=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"tvStand":return[t||1.5,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,n.depth||2.8];case"counter":return[t||2.4,n.depth||1.6];case"atm":return[t||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function MM(n){const t=new ke;for(const e of n){const i=Op[e.type];if(!i||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}const s=i(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=is.degToRad(e.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),t.add(s)}return t}const jl=n=>n==null?[]:Array.isArray(n)?n:[n],Ql=n=>n.split(".")[1]||"",bM=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),SM={s:1,sec:1,min:60,h:3600};function of(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const t=n.split(":").map(Number);return t.some(e=>!Number.isFinite(e))?null:t.length===3?t[0]*3600+t[1]*60+t[2]:t.length===2?t[0]*3600+t[1]*60:t[0]}if(typeof n=="object"){const t=e=>Number(n[e])||0;return t("days")*86400+t("hours")*3600+t("minutes")*60+t("seconds")+t("milliseconds")/1e3}return null}async function wM(n){const t=qe(),e=new Map;if(!t?.states)return e;const i=t.states,s=t.entities||{},o=new Map;for(const[p,g]of Object.entries(s))g?.device_id&&o.set(g.device_id,[...o.get(g.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>t.callWS?.({type:"automation/config",entity_id:p}).then(g=>[p,g?.config],()=>[p,null])));let h=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await t.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,m=p=>jl(p).map(f).filter(Boolean),_=(p,g)=>{const w=p.action??p.service;return typeof w=="string"&&/\.turn_off$/.test(w)?[...m(p.target?.entity_id),...m(p.entity_id),...m(p.data?.entity_id)].includes(g):p.type==="turn_off"&&f(p.entity_id)===g};for(const[p,g]of c){if(!g)continue;const w=jl(g.actions??g.action).filter(R=>R&&R.enabled!==!1);for(const R of jl(g.triggers??g.trigger)){if(!R||R.enabled===!1)continue;const y=R.trigger??R.platform;if(y==="state"&&String(R.to)==="on"||y==="device"&&R.type==="turned_on")for(const L of m(R.entity_id)){const k=w.findIndex(M=>_(M,L));if(k<0)continue;const S=of(R.for);let x=null;if(S)x={mode:"for",delay:S};else{const M=w.slice(0,k).filter(F=>F.delay!=null).reduce((F,O)=>F+(of(O.delay)??NaN),0);M>0&&(x={mode:"delay",delay:M})}x&&l.set(L,[...l.get(L)||[],{...x,automation:p,name:i[p]?.attributes?.friendly_name||g.alias||p}])}}}for(const p of n.lights){const g=p.link?.service==="homeassistant"?p.link.id:null;if(!g)continue;const w=r(g),R=Ql(g),y=(M,F)=>w.find(O=>a(O)===M)||(i[F]?F:null),C={entity:g,autos:l.get(g)||[]},L=y("auto_off_at",`sensor.${R}_auto_off_at`);L&&(C.tplink={at:L,enabled:y("auto_off_enabled",`switch.${R}_auto_off_enabled`),minutes:y("auto_off_minutes",`number.${R}_turn_off_in`)});const k=w.filter(M=>M.startsWith("number.")&&/timer|countdown/i.test(`${M} ${s[M]?.name||""}`)),S=(M,F)=>{let O=0;for(;O<M.length&&M[O]===F[O];)O++;return O},x=k.sort((M,F)=>S(Ql(F),R)-S(Ql(M),R))[0];x&&(C.countdown=x),(C.tplink||C.countdown||C.autos.length)&&e.set(p.id,C)}return e}function EM(n,t,e=Date.now(),i=new Map){const s=t[n.entity];if(!bM(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||t[n.tplink.enabled]?.state==="on")){const l=Date.parse(t[n.tplink.at]?.state),u=Number(t[n.tplink.minutes]?.state);l>e&&o.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=t[n.countdown],u=Number(l?.state)*(SM[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,h=i.get(n.countdown),d=h&&h.since===s.last_changed?Math.max(h.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>e&&o.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=t[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const h=Date.parse(u.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(c=h+l.delay*1e3)}c>e&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,u)=>l.ends-u.ends)[0],a=(r.ends-e)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function Fp(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function TM(n){n=Math.max(0,Math.ceil(n));const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return t?`${t}:${s(e)}:${s(i)}`:`${e}:${s(i)}`}function tc(n){const t=Math.floor(n/3600),e=Math.round(n%3600/60);return[t?`${t} h`:"",e?`${e} min`:""].filter(Boolean).join(" ")||"0 min"}function AM(n,{sources:t,tick:e},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await wM(n)}catch{s=new Map}r||t?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=qe()?.states;if(!c||!s.size)return;const h=new Map;for(const[d,f]of s){const m=EM(f,c,Date.now(),o);m&&h.set(d,m)}e?.(h)},i);return()=>{r=!0,clearInterval(u),clearInterval(l)}}const fa=128,CM=.024;function RM(){const n=document.createElement("canvas");n.width=n.height=fa;const t=n.getContext("2d"),e=new vs(n);e.colorSpace=an;const i=new yr(new Ao({map:e,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(CM),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=Fp(r.left),u=r.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const h=fa/2;return t.clearRect(0,0,fa,fa),t.beginPath(),t.arc(h,h,60,0,Math.PI*2),t.fillStyle="rgba(12, 16, 24, 0.82)",t.fill(),t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(h,h,50,0,Math.PI*2),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke(),t.beginPath(),t.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),t.strokeStyle=u?"#ff8a5c":"#ffc24d",t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,t.fillText(l,h,h-6),t.font="600 17px system-ui, sans-serif",t.globalAlpha=.7,t.fillText("off in",h,h+24),t.globalAlpha=1,e.needsUpdate=!0,!0}return{sprite:i,set:o}}const Zo=[[2200,new Zt("#ff9438")],[3e3,new Zt("#ffbd7a")],[4200,new Zt("#ffe2c2")],[6500,new Zt("#dfe9ff")]];function PM(n,t=new Zt){const e=Math.min(6500,Math.max(2200,n));for(let i=0;i<Zo.length-1;i++){const[s,o]=Zo[i],[r,a]=Zo[i+1];if(e<=r)return t.copy(o).lerp(a,(e-s)/(r-s))}return t.copy(Zo[Zo.length-1][1])}function Ia(n,t=new Zt){return n.color?t.set(n.color):PM(n.temp,t)}const Yi="#23262e";function Ue(){return new yi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function _o(n,t){const e=new Ep(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=n,e.userData.canShadow=!0,e}function rn(n,t,{shadow:e=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new sl(16777215,0,i,2);return r.position.set(s,t,o),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const LM={ceiling(n,t){const e=n.y??t-.14;return{parts:[G(oe(.012,.012,t-e-.05,rt(Yi),8),0,e+.05,0)],glow:[G(oe(.27,.27,.055,Ue(),40),0,e,0)],lights:[_o(n.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(n,t){const e=n.y??1.8,i=new fe(new Ri(.17,32,20),Ue());return i.position.set(0,e,0),{parts:[G(oe(.006,.006,t-e-.15,rt(Yi),6),0,e+.15,0),G(oe(.04,.05,.05,rt(Yi,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[i],lights:[_o(n.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(n,t){const e=n.y??t-.16,i=[-.32,0,.32].map(s=>G(oe(.055,.045,.1,Ue(),20),s,e-.05,0));return{parts:[G(nt(.95,.03,.05,rt(Yi,{rough:.5}),{r:.01}),0,e+.05,0)],glow:i,lights:[_o(n.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(n){const t=oe(.14,.19,.3,Ue(),32);return{parts:[G(oe(.15,.16,.025,rt(Yi,{rough:.4,metal:.5})),0,0,0),G(oe(.011,.011,1.3,rt(Yi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[G(t,0,1.28,0)],lights:[rn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const t=n.y??.5;return{parts:[G(oe(.065,.075,.02,rt(Yi,{rough:.4,metal:.5})),0,t,0),G(oe(.01,.01,.18,rt(Yi,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[G(oe(.085,.125,.17,Ue(),28),0,t+.18,0)],lights:[rn(n.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},strip(n){const t=n.y??1,e=n.length??1,i=Math.max(1,Math.round(e/1)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(rn((n.intensity??1.6)/i,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[G(nt(e,.022,.022,Ue(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}},chandelier(n,t){const e=n.y??t-.75,i=rt("#c9a25a",{rough:.28,metal:.85}),s=Ue(),o=[G(oe(.008,.008,t-e-.12,i,8),0,e+.12,0),G(oe(.07,.03,.06,i,20),0,t-.06,0),G(new fe(new Ri(.075,24,16),i),0,e+.05,0),G(oe(.02,.05,.12,i,16),0,e-.1,0)],r=new fe(new pi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(G(r,0,e-.02,0));const a=[],l=6;for(let u=0;u<l;u++){const c=u/l*Math.PI*2,h=Math.cos(c)*.4,d=Math.sin(c)*.4,f=nt(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-c,o.push(G(f,0,e+.03,0)),o.push(G(oe(.028,.02,.05,i,14),h,e+.03,d));const m=new fe(new Ri(.038,16,12),s);m.scale.y=1.35,a.push(G(m,h,e+.12,d))}for(let u=0;u<12;u++){const c=(u+.5)/12*Math.PI*2,h=new fe(new cd(.022),s);h.scale.y=1.8,a.push(G(h,Math.cos(c)*.4,e-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[rn(n.intensity??9,e+.05)],hit:[1,.9,1,e]}},sconce(n){const t=n.y??1.8,e=rt("#b8925a",{rough:.35,metal:.75});return{parts:[G(nt(.07,.16,.02,e,{r:.006}),0,t-.08,.11),G(nt(.03,.025,.07,e,{r:.004}),0,t-.012,.14)],glow:[G(oe(.05,.05,.2,Ue(),24),0,t-.1,.2)],lights:[rn(n.intensity??1.6,t+.14,{shadow:!1,distance:2.6,z:.2}),rn(n.intensity??1.6,t-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,t]}},mirror(n){const t=n.y??1.95,e=n.length??.8,i=Math.max(1,Math.round(e/.8)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(rn((n.intensity??2.2)/i,t-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[G(nt(e,.045,.04,rt("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,t-.0225,.12)],glow:[G(nt(e-.02,.014,.012,Ue(),{r:.004}),0,t-.04,.142)],lights:s,hit:[e+.2,.3,.4,t]}},track(n,t){const e=n.y??t-.03,i=n.length??2,s=rt("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[G(nt(i,.035,.045,s,{r:.006}),0,e-.035,0)],a=[];for(let c=0;c<o;c++){const h=-i/2+i/o*(c+.5);r.push(G(oe(.008,.008,.05,s,8),h,e-.085,0)),r.push(G(oe(.035,.04,.12,s,18),h,e-.2,0)),a.push(G(oe(.03,.03,.006,Ue(),18),h,e-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let c=0;c<l;c++){const h=-i/2+i/l*(c+.5),d=_o((n.intensity??18)/l,e-.22);d.position.x=h,d.target.position.x=h,c>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:r,glow:a,lights:u,hit:[i+.2,.4,.4,e-.15]}},linear(n,t){const e=n.y??t-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(rn((n.intensity??4)/s,e-.18,{shadow:!1,distance:4,x:a}))}return{parts:[G(nt(i,.02,.07,rt("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,e-.02,0)],glow:[G(nt(i-.02,.008,.05,Ue(),{r:.002}),0,e-.026,0)],lights:o,hit:[i+.2,.35,.4,e-.1]}},cove(n,t){const e=n.y??t-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(rn((n.intensity??2)/s,e+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[G(nt(i,.1,.035,rt("#ece9e2",{rough:.9}),{r:.004}),0,e,.05),G(nt(i,.02,.16,rt("#ece9e2",{rough:.9}),{r:.004}),0,e,-.03)],glow:[G(nt(i-.04,.012,.012,Ue(),{r:.003}),0,e+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,e]}},garden(n){const t=n.y??0,e=rt("#2b2e33",{rough:.55,metal:.35});return{parts:[G(oe(.05,.06,.5,e,20),0,t,0),G(oe(.075,.075,.025,e,24),0,t+.58,0)],glow:[G(oe(.052,.052,.08,Ue(),20),0,t+.5,0)],lights:[rn(n.intensity??1.4,t+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,t+.3]}},downlight(n,t){const e=n.y??t-.01;return{parts:[G(oe(.065,.065,.012,rt("#e9e9ea",{rough:.4}),28),0,e-.012,0)],glow:[G(oe(.047,.047,.006,Ue(),24),0,e-.017,0)],lights:[_o(n.intensity??8,e-.03)],hit:[.35,.3,.35,e-.08]}},pictureLight(n){const t=n.y??2,e=n.length??.6,i=rt("#b8925a",{rough:.3,metal:.8}),s=nt(.02,.02,.14,i,{r:.006});return{parts:[G(nt(.06,.08,.015,i,{r:.006}),0,t-.04,.11),G(s,0,t-.01,.18),G(nt(e,.03,.06,i,{r:.012}),0,t-.015,.26)],glow:[G(nt(e-.04,.006,.03,Ue(),{r:.002}),0,t-.021,.255)],lights:[rn(n.intensity??1.1,t-.15,{shadow:!1,distance:1.8,z:.2})],hit:[e+.2,.3,.4,t]}},stepLight(n){const t=n.y??.3;return{parts:[G(nt(.12,.07,.015,rt("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,t-.035,.11)],glow:[G(nt(.09,.012,.01,Ue(),{r:.003}),0,t-.026,.118)],lights:[rn(n.intensity??.6,t-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,t]}},uplight(n){const t=n.y??0;return{parts:[G(oe(.075,.075,.012,rt("#8d9299",{rough:.35,metal:.8}),28),0,t,0)],glow:[G(oe(.055,.055,.014,Ue(),24),0,t+.001,0)],lights:[rn(n.intensity??1.4,t+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,t+.1]}},lantern(n){const t=n.y??2.1,e=rt("#1f2125",{rough:.5,metal:.4}),i=oe(.01,.13,.08,e,4);return i.rotation.y=Math.PI/4,{parts:[G(nt(.06,.16,.02,e,{r:.006}),0,t-.08,.11),G(nt(.03,.03,.1,e,{r:.006}),0,t+.02,.16),G(nt(.17,.02,.17,e,{r:.004}),0,t-.3,.27),G(i,0,t-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>G(nt(.015,.26,.015,e,{r:0}),s*.078,t-.28,.27+o*.078))],glow:[G(nt(.13,.22,.13,Ue(),{r:.01}),0,t-.27,.27)],lights:[rn(n.intensity??1.8,t-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,t-.15]}},cluster(n,t){const e=n.y??t-.9,i=rt("#1d1f24",{rough:.5}),s=[G(oe(.12,.12,.025,i,28),0,t-.025,0)],o=[],r=Ue(),a=[0,.18,.08,.26,.12];return a.forEach((l,u)=>{const c=u/a.length*Math.PI*2,h=u===0?0:.17,d=Math.cos(c)*h,f=Math.sin(c)*h,m=e+.15-l;s.push(G(oe(.004,.004,t-m-.07,i,6),d,m+.07,f)),o.push(G(new fe(new Ri(.075,24,16),r),d,m,f))}),{parts:s,glow:o,lights:[rn(n.intensity??7,e)],hit:[.7,.8,.7,e]}},ring(n,t){const e=n.y??t-.8,i=(n.length??.8)/2,s=new fe(new pi(i,.022,12,96),Ue());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(G(oe(.003,.003,t-e,rt("#1d1f24"),6),Math.cos(a)*i,e,Math.sin(a)*i))}return{parts:o,glow:[G(s,0,e,0)],lights:[rn(n.intensity??7,e-.05)],hit:[i*2+.2,.4,i*2+.2,e]}},flood(n){const t=n.y??2.6,e=rt("#2a2c30",{rough:.45,metal:.5}),i=new ke;i.add(G(nt(.24,.17,.07,e,{r:.012}),0,-.085,0)),i.add(G(nt(.2,.13,.01,Ue(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,t-.05,.24);const s=i.children[1],o=_o(n.intensity??14,t-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[G(nt(.05,.05,.14,e,{r:.008}),0,t-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,t-.1]}},evCharger(n){const t=n.y??1.2,e=rt("#eceef0",{rough:.35}),i=rt("#18191d",{rough:.6}),s=new fe(new pi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new fe(new pi(.045,.008,8,40),Ue());return{parts:[G(nt(.24,.36,.1,e,{r:.03}),0,t-.18,.16),G(nt(.19,.3,.004,i,{r:.02}),0,t-.15,.211),G(s,.17,t-.06,.16),G(nt(.05,.09,.05,i,{r:.012}),.17,t-.24,.17)],glow:[G(o,0,t+.02,.215)],lights:[rn(.25,t,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,t-.05]}},car(n){if(n.body==="suv")return UM(n);const t=rt(n.paint||"#d6d9dc",{rough:.25,metal:.55}),e=rt("#1b2633",{rough:.08,metal:.4}),i=rt("#141518",{rough:.8}),s=rt("#b9bdc3",{rough:.3,metal:.85}),o=[G(nt(1.86,.5,4.6,t,{r:.16}),0,.2,0),G(nt(1.62,.5,2.5,e,{r:.22}),0,.64,-.25),G(nt(1.5,.06,2,t,{r:.03}),0,1.11,-.3),G(nt(1.7,.05,1.2,t,{r:.03}),0,.68,1.55),G(nt(1.66,.12,.04,rt("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),G(nt(1.66,.06,.04,rt("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const u of[-1,1]){const c=oe(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(G(c,l*.82,.34,u*1.45));const h=oe(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(G(h,l*.95,.34,u*1.45))}o.push(G(nt(.08,.06,.2,t,{r:.02}),l*.95,.78,.55))}const r=nt(.02,.09,.14,Ue(),{r:.01}),a=nt(1.2,.015,.02,Ue(),{r:.006});return{parts:o,glow:[G(r,-.935,.66,-1.5),G(a,0,.74,.7)],lights:[rn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,t){const e=n.length??2.4,i=n.y??t-.08,s=rt(n.color||"#d8cbb8",{rough:.95}),o=oe(.014,.014,e+.2,rt("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(e+.2)/2,0),o.rotation.z=Math.PI/2;const r=u=>{const c=new ke,h=8,d=e/2/h;for(let f=0;f<h;f++){const m=(f+.5)*d*-u;c.add(G(nt(d*1.08,i-.04,.025,s,{r:.008}),m,.02,.2+(f%2?.025:-.005)))}return c.position.x=u*e/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[G(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:u=>{const c=1-.82*u;a.scale.x=c,l.scale.x=c},hit:[e,i,.5,i/2]}},shutter(n){const t=n.length??1.4,e=n.y??2.25,i=n.drop??1.4,s=rt("#e6e4df",{rough:.5}),o=rt("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new ke;l.userData.anim=!0;const u=[];for(let h=0;h<a;h++){const d=G(nt(t,r-.008,.02,o,{r:.006}),0,e-.18-(h+1)*r,.2);u.push(d),l.add(d)}const c=G(nt(t,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[G(nt(t+.08,.18,.22,s,{r:.02}),0,e-.18,.21),G(nt(.03,i,.04,s,{r:.006}),-t/2-.015,e-.18-i,.2),G(nt(.03,i,.04,s,{r:.006}),t/2+.015,e-.18-i,.2),l],glow:[],lights:[],cover:h=>{const d=Math.round(a*(1-h));u.forEach((f,m)=>{f.visible=m<d}),c.position.y=e-.18-d*r-.035},hit:[t+.2,i+.2,.5,e-i/2]}},switch(n){const t=n.y??1.2;return{parts:[G(nt(.085,.125,.012,rt("#ecebe6",{rough:.5}),{r:.006}),0,t-.0625,.11)],glow:[G(nt(.032,.062,.014,Ue(),{r:.004}),0,t-.031,.12)],lights:[],hit:[.32,.34,.32,t]}},outlet(n){const t=n.y??.3,e=rt("#3a3d44",{rough:.6});return{parts:[G(nt(.075,.12,.012,rt("#ecebe6",{rough:.5}),{r:.006}),0,t-.06,.11),G(nt(.03,.028,.004,e,{r:.003}),0,t+.014,.118),G(nt(.03,.028,.004,e,{r:.003}),0,t-.042,.118)],glow:[G(nt(.012,.012,.006,Ue(),{r:.002}),.026,t+.042,.12)],lights:[],hit:[.3,.32,.3,t]}},ceilingFan(n,t){const e=n.y??t-.42,i=rt("#9aa0a8",{rough:.35,metal:.7}),s=new ke;for(let o=0;o<4;o++){const r=G(nt(.62,.012,.13,rt("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new ke;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=e+.08,{parts:[G(oe(.012,.012,t-e-.12,i,8),0,e+.12,0),G(oe(.11,.13,.1,i,24),0,e+.04,0),s],glow:n.hasLight===!1?[]:[G(new fe(new Ri(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Ue()),0,e+.04,0)],lights:n.hasLight===!1?[]:[rn(n.intensity??6,e-.1)],spin:s,hit:[1.2,.5,1.2,e+.05]}},floorFan(n){const t=n.y??0,e=t+.2,i=.16,s=rt("#1c1e22",{rough:.55}),o=rt("#2c3036",{rough:.45,metal:.3}),r=(_,p,g,w,R)=>{const y=new fe(_,p);return y.position.set(g,w,R),y},a=(_,p,g,w=o)=>r(new pi(_,p,6,48),w,0,e,g),l=r(new $n(i,i,.11,48,1,!0),s,0,e,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=ai;const u=_=>Array.from({length:8},(p,g)=>{const w=r(new $n(.0025,.0025,i*2-.01,4),o,0,e,_);return w.rotation.z=g*Math.PI/8,w}),c=r(new $n(.065,.075,.07,28),s,0,e,-.085);c.rotation.x=Math.PI/2;const h=r(new $n(.035,.035,.008,24),rt("#3a3e46",{rough:.4,metal:.4}),0,e,.06);h.rotation.x=Math.PI/2;const d=new ke;for(let _=0;_<3;_++){const p=new ke;p.add(G(nt(.12,.075,.006,rt("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=_*Math.PI*2/3,d.add(p)}d.position.set(0,e,.012);const f=_=>G(nt(.022,e-t+.01,.035,s,{r:.008}),_,t+.02,0),m=_=>{const p=r(new $n(.026,.026,.02,20),o,_,e,0);return p.rotation.z=Math.PI/2,p};return{parts:[G(nt(.38,.035,.2,s,{r:.016}),0,t,-.01),G(oe(.022,.022,.014,o,20),.12,t+.035,.05),f(-i-.014),f(i+.014),m(-i-.03),m(i+.03),l,c,h,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,e]}},fan(n){const t=rt(Yi,{rough:.5,metal:.3}),e=new ke;for(let i=0;i<3;i++){const s=new ke;s.add(G(nt(.16,.06,.01,rt("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,e.add(s)}return e.position.set(0,1.05,.08),{parts:[G(oe(.16,.18,.03,t,24),0,0,0),G(oe(.015,.015,.97,t,8),0,.03,0),G(oe(.07,.07,.12,t,20),0,1,0),G(new fe(new pi(.2,.008,6,40),t),0,1.05,.09),e],glow:[G(nt(.02,.02,.01,Ue()),0,.98,.07)],lights:[],spin:e,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const t=n.y??.95,e=n.length??1.25,i=new yi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new ll;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[G(nt(e+.03,e*.58,.04,rt("#15171c",{rough:.4}),{r:.01}),0,t-e*.29,0),...n.surface?[G(nt(.3,.02,.18,rt("#15171c",{rough:.4}),{r:.006}),0,t-e*.29-.03,.02),G(nt(.06,.03,.03,rt("#15171c",{rough:.4})),0,t-e*.29-.03,0)]:[]],glow:[G(nt(e,e*.55,.01,i,{r:.004}),0,t-e*.275,.022)],glowScale:s?.42:.3,lights:[rn(n.intensity??1.2,t,{shadow:!1,distance:3,z:.4})],hit:[e+.2,e*.65,.4,t]}},soundbar(n){const t=n.y??.55,e=n.length??1.2;return{parts:[G(nt(e,.065,.12,rt("#16181d",{rough:.55}),{r:.025}),0,t-.0325,0),G(nt(e-.04,.045,.004,rt("#23262d",{rough:.9}),{r:.01}),0,t-.022,.061)],glow:[G(nt(.05,.008,.004,Ue(),{r:.002}),e*.3,t-.014,.064)],lights:[],hit:[e+.2,.35,.4,t+.03]}},speaker(n){const t=n.y??.9,e=rt("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[G(oe(.11,.12,.02,e,20),0,0,0),G(oe(.012,.012,t-.1,e,8),0,.02,0)],G(nt(.14,.2,.13,e,{r:.015}),0,t-.1,0),G(oe(.045,.045,.006,rt("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,t-.03,.066),G(oe(.018,.018,.006,rt("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,t+.045,.066)],glow:[G(nt(.012,.012,.004,Ue()),.045,t+.08,.066)],lights:[],hit:[.4,t+.3,.4,(t+.3)/2]}},washer(n){return rf(n,"#9cc8ff")},fridge(){const n=rt("#c5c9d0",{rough:.35,metal:.5}),t=rt("#70747c",{metal:.7,rough:.3});return{parts:[G(nt(.7,1.92,.68,n,{r:.025}),0,0,0),G(nt(.66,.008,.005,rt("#7c8088"),{r:0}),0,1.25,.34),G(nt(.02,.5,.03,t,{r:.008}),-.26,1.34,.35),G(nt(.02,.4,.03,t,{r:.008}),-.26,.76,.35)],glow:[G(nt(.06,.02,.006,Ue(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return rf(n,"#ffc48a")},presence(n){const t=n.y??1;return{parts:[G(nt(.07,.05,.025,rt("#e9ebee",{rough:.5}),{r:.008}),0,t-.025,0)],glow:[G(nt(.012,.012,.004,Ue(),{r:.002}),.02,t+.008,.014)],lights:[],hit:[.35,.35,.35,t]}},bike(){const n=rt("#2b3038",{rough:.35,metal:.6}),t=rt("#15171b",{rough:.8}),e=rt("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(L,k,S=.022,x=n)=>{const M=new q(0,L[0],L[1]),F=new q(0,k[0],k[1]),O=new fe(new $n(S,S,M.distanceTo(F),12),x);return O.position.copy(M).add(F).multiplyScalar(.5),O.quaternion.setFromUnitVectors(new q(0,1,0),F.clone().sub(M).normalize()),O},a=L=>{const k=[],S=new fe(new pi(i,.03,10,48),t),x=new fe(new pi(i-.035,.011,8,48),e);for(const F of[S,x])F.rotation.y=Math.PI/2,F.position.set(0,s,L),k.push(F);for(let F=0;F<8;F++){const O=new fe(new $n(.003,.003,(i-.04)*2,4),e);O.rotation.x=F*Math.PI/8,O.position.set(0,s,L),k.push(O)}const M=new fe(new $n(.03,.03,.1,16),e);return M.rotation.z=Math.PI/2,M.position.set(0,s,L),k.push(M),k},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],h=[.7,.46],d=new fe(new $n(.075,.075,.07,24),rt("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-o);const f=new fe(new $n(.09,.09,.008,28),e);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const m=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,e);m.position.x=.07;const _=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],g=[Math.sin(_)*.06,-Math.cos(_)*.06],w=new fe(new Gn(.09,.4,.085),rt("#1d2026",{rough:.45}));w.rotation.x=_,w.position.set(0,p[0]+g[0]*.9,p[1]+g[1]*.9);const R=new fe(new Gn(.094,.16,.012),Ue());R.rotation.x=_,R.position.set(0,p[0]+g[0]*1.55,p[1]+g[1]*1.55);const y=G(nt(.15,.05,.26,t,{r:.02}),0,.93,-.28),C=new fe(new $n(.014,.014,.62,12),t);return C.rotation.z=Math.PI/2,C.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),d,f,m,w,y,C,r(l,h,.03),r(l,u,.024),r(u,c,.022),r(h,c,.03),r(l,[s,-o],.015),r([u[0]-.03,u[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(u,[.93,-.25],.014,e),r(c,[1.02,.34],.016)],glow:[R],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const t=n.length??.4,e=n.y??0;return{parts:[G(nt(t,t,t,rt("#c9ccd2",{rough:.6}),{r:.03}),0,e,0)],glow:[G(nt(.03,.03,.006,Ue()),t*.3,e+t*.8,t/2+.003)],lights:[],hit:[t+.2,t+.2,t+.2,e+t/2]}}};function rf(n,t){const o=rt("#eef0f2",{rough:.45}),r=rt("#b9bec7",{rough:.25,metal:.8}),a=rt("#2a2e36",{rough:.5}),l=new ke,u=new yi({color:"#1b2230",roughness:.15,emissive:t,emissiveIntensity:0}),c=G(new fe(new ad(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const f=G(nt(.025,.1,.01,rt("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),m=new ke;m.add(f),m.rotation.z=d*Math.PI*2/3,l.add(m)}l.position.set(0,.4,.6/2+.012);const h=new fe(new pi(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[G(nt(.6,.85,.6,o,{r:.03}),0,0,0),G(nt(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),G(oe(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[c,G(nt(.03,.012,.006,Ue(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Jo=null;function DM(){if(Jo)return Jo;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.strokeStyle="#ffffff",t.lineWidth=10,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),t.globalAlpha=.35,t.lineWidth=22,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),Jo=new vs(n),Jo.userData.shared=!0,Jo}const af=new Zt,lf={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class IM{constructor(t,e){this.cfg=t,this.id=t.id;const i=LM[t.type](t,e);this.group=new ke,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=is.degToRad(t.rot||0),this.model=new ke,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.spinOn=t.fanString!=="off",this.lightOn=!(t.type==="ceilingFan"&&t.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new yr(new Ao({map:DM(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],lf[t.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,lf[t.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring);for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new fe(new Gn(s,o,r),new ci),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Zt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:i=0}={}){const s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,Ia(t,this.goalColor),this.delay=i,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}bump(){this.pulse=1}setTimer(t){if(!t)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=RM(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=t.left;const e=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(t)||e}highlight(t=4){this.flash=t,this.ring.visible=!0}update(t){let e=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-t);const i=this.flash,s=Math.min(1,i/.4);this.ring.material.opacity=s*(.55+.45*Math.sin(i*9)),this.ring.scale.setScalar(.55+.12*Math.sin(i*9)),i===0&&(this.ring.visible=!1),e=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+t,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),e=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=t*9*this.level,e=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const i of this.lights)i.color.copy(this.movie.color);e=!0}return this.step(t)||e}step(t){if(this.delay>0)return this.delay-=t,!0;const e=1-Math.exp(-t*(this.coverFx?1.4:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const t=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);const e=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=e+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(af.set("#5b6b93")),s.color.copy(af.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function UM(n){const t=rt(n.paint||"#4a4f57",{rough:.22,metal:.6}),e=rt("#141c26",{rough:.06,metal:.45}),i=rt("#121316",{rough:.85}),s=rt("#2a2c31",{rough:.6}),o=rt("#c3c7cd",{rough:.28,metal:.85}),r=[G(nt(1.96,.2,4.7,s,{r:.06}),0,.26,0),G(nt(1.94,.62,4.74,t,{r:.12}),0,.42,0),G(nt(1.8,.6,2.9,e,{r:.08}),0,1.02,-.32),G(nt(1.84,.08,2.95,t,{r:.04}),0,1.6,-.32),G(nt(1.86,.05,1.55,t,{r:.03}),0,1,1.55),G(nt(1.86,.08,.05,rt("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),G(nt(1.3,.22,.04,i,{r:.03}),0,.6,2.37),G(nt(1.8,.07,.04,rt("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const u of[-1,1]){r.push(G(nt(.04,.04,2.4,o,{r:.015}),u*.78,1.66,-.32)),r.push(G(nt(.1,.08,.22,t,{r:.02}),u*1.02,1.08,.95));for(const c of[-1,1]){const h=oe(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(G(h,u*.86,.4,c*1.5));const d=oe(.27,.27,.02,o,22);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(G(d,u*1.01,.4,c*1.5)),r.push(G(nt(.06,.12,1.02,s,{r:.03}),u*.99,.78,c*1.5))}}const a=nt(.02,.09,.14,Ue(),{r:.01}),l=nt(1.4,.015,.02,Ue(),{r:.006});return{parts:r,glow:[G(a,-.985,.9,-1.6),G(l,0,1.04,.85)],lights:[rn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const cf=new xi,pa=new q;class kp extends Hg{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ne(t,3)),this.setAttribute("uv",new Ne(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new pu(e,6,1);return this.setAttribute("instanceStart",new Ii(i,3,0)),this.setAttribute("instanceEnd",new Ii(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new pu(e,6,1);return this.setAttribute("instanceColorStart",new Ii(i,3,0)),this.setAttribute("instanceColorEnd",new Ii(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ag(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),cf.setFromBufferAttribute(e),this.boundingBox.union(cf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lo),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)pa.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(pa)),pa.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(pa));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}qt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new re},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Yn.line={uniforms:ks.merge([qt.common,qt.fog,qt.line]),vertexShader:`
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
		`};class Bp extends gn{constructor(t){super({type:"LineMaterial",uniforms:ks.clone(Yn.line.uniforms),vertexShader:Yn.line.vertexShader,fragmentShader:Yn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const ec=new Ke,uf=new q,df=new q,bn=new Ke,Sn=new Ke,Ei=new Ke,nc=new q,ic=new Ze,wn=new Kg,hf=new q,ma=new xi,ga=new Lo,Ti=new Ke;let Pi,Us;function ff(n,t,e){return Ti.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Ti.multiplyScalar(1/Ti.w),Ti.x=Us/e.width,Ti.y=Us/e.height,Ti.applyMatrix4(n.projectionMatrixInverse),Ti.multiplyScalar(1/Ti.w),Math.abs(Math.max(Ti.x,Ti.y))}function NM(n,t){const e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){wn.start.fromBufferAttribute(s,a),wn.end.fromBufferAttribute(o,a),wn.applyMatrix4(e);const u=new q,c=new q;Pi.distanceSqToSegment(wn.start,wn.end,c,u),c.distanceTo(u)<Us*.5&&t.push({point:c,pointOnLine:u,distance:Pi.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function OM(n,t,e){const i=t.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),h=-t.near;Pi.at(1,Ei),Ei.w=1,Ei.applyMatrix4(t.matrixWorldInverse),Ei.applyMatrix4(i),Ei.multiplyScalar(1/Ei.w),Ei.x*=o.x/2,Ei.y*=o.y/2,Ei.z=0,nc.copy(Ei),ic.multiplyMatrices(t.matrixWorldInverse,r);for(let d=0,f=c;d<f;d++){if(bn.fromBufferAttribute(l,d),Sn.fromBufferAttribute(u,d),bn.w=1,Sn.w=1,bn.applyMatrix4(ic),Sn.applyMatrix4(ic),bn.z>h&&Sn.z>h)continue;if(bn.z>h){const R=bn.z-Sn.z,y=(bn.z-h)/R;bn.lerp(Sn,y)}else if(Sn.z>h){const R=Sn.z-bn.z,y=(Sn.z-h)/R;Sn.lerp(bn,y)}bn.applyMatrix4(i),Sn.applyMatrix4(i),bn.multiplyScalar(1/bn.w),Sn.multiplyScalar(1/Sn.w),bn.x*=o.x/2,bn.y*=o.y/2,Sn.x*=o.x/2,Sn.y*=o.y/2,wn.start.copy(bn),wn.start.z=0,wn.end.copy(Sn),wn.end.z=0;const _=wn.closestPointToPointParameter(nc,!0);wn.at(_,hf);const p=is.lerp(bn.z,Sn.z,_),g=p>=-1&&p<=1,w=nc.distanceTo(hf)<Us*.5;if(g&&w){wn.start.fromBufferAttribute(l,d),wn.end.fromBufferAttribute(u,d),wn.start.applyMatrix4(r),wn.end.applyMatrix4(r);const R=new q,y=new q;Pi.distanceSqToSegment(wn.start,wn.end,y,R),e.push({point:y,pointOnLine:R,distance:Pi.origin.distanceTo(y),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class pf extends fe{constructor(t=new kp,e=new Bp({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let r=0,a=0,l=e.count;r<l;r++,a+=2)uf.fromBufferAttribute(e,r),df.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+uf.distanceTo(df);const o=new pu(s,2,1);return t.setAttribute("instanceDistanceStart",new Ii(o,1,0)),t.setAttribute("instanceDistanceEnd",new Ii(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Pi=t.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Us=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),ga.copy(a.boundingSphere).applyMatrix4(r);let u;if(i)u=Us*.5;else{const h=Math.max(s.near,ga.distanceToPoint(Pi.origin));u=ff(s,h,l.resolution)}if(ga.radius+=u,Pi.intersectsSphere(ga)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ma.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=Us*.5;else{const h=Math.max(s.near,ma.distanceToPoint(Pi.origin));c=ff(s,h,l.resolution)}ma.expandByScalar(c),Pi.intersectsBox(ma)!==!1&&(i?NM(this,e):OM(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(ec),this.material.uniforms.resolution.value.set(ec.z,ec.w))}}const Bn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},sc={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},FM={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},zp={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},va=72,kM=2.5,mf=.02;class BM{constructor(t){this.cfg=t,this.id=t.id,this.group=new ke,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=zp[t.wall];const e=new ke;e.position.z=.1+.105;const i=rt("#f3f4f6",{rough:.35});this.led=new yi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=nt(.8,.012,.075,rt("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new ke,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new vs(this.canvas),this.tex.colorSpace=an;const s=rt("#fbfbfc",{rough:.18}),o=rt("#d9dce1",{rough:.5}),r=[];for(let u=0;u<7;u++)r.push(G(nt(.84,.004,.008,o,{r:0}),0,.145,-.075+u*.022));this.screen=new fe(new Fi(.1,.0375),new ci({map:this.tex,toneMapped:!1}));const a=t.type||"ac";a==="ac"?e.add(G(nt(.94,.29,.21,i,{r:.05}),0,-.145,0),G(nt(.9,.2,.012,s,{r:.006}),0,-.075,.104),G(nt(.82,.03,.09,rt("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),G(nt(.94,.006,.012,rt("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,G(nt(.115,.05,.004,rt("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),G(this.screen,.3,.005,.1135),G(nt(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,e,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),e.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(e),this.body=e,e.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new sl(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new kp;if(l.setPositions(new Float32Array(va*6)),l.setColors(new Float32Array(va*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(fu),this.flowCol.setUsage(fu),this.flow=new pf(l,new Bp({linewidth:2.4,vertexColors:!0,blending:Oa,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=mf-(t.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const c=new ke;c.rotation.y=u*Math.PI/2;const h=new pf(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,c.add(h),this.group.add(c),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=mf-(t.y+this.flow.position.y),this.seeds=Array.from({length:va},(u,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new fe(new Gn(1.2,.6,.6),new ci),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Zt(Bn.cool),this.goalColor=this.color.clone(),this.speed=sc.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(t,e,{shell:i,fascia:s,grille:o}){const r=rt("#2b2e34",{rough:.6});if(t==="cassette"){e.position.z=0,e.add(G(nt(.64,.035,.64,s,{r:.012}),0,-.035,0),G(nt(.38,.004,.38,o,{r:.004}),0,-.038,0),G(this.screen,.2,-.039,.2),G(nt(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=nt(.46,.006,.05,r,{r:.004}),u=new ke;u.rotation.y=a*Math.PI/2,u.add(G(l,0,-.04,.25)),e.add(u)}this.flapPivot.visible=!1}else if(t==="ducted"){e.position.z=.5,e.add(G(nt(1.2,.02,.16,s,{r:.006}),0,-.02,0),G(nt(1.12,.004,.1,r,{r:.002}),0,-.022,0),G(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)e.add(G(nt(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else t==="floor"&&(e.position.z=.1+.16,e.add(G(nt(.52,1.76,.3,i,{r:.05}),0,0,0),G(nt(.48,1.3,.012,s,{r:.01}),0,.08,.15),G(nt(.42,.2,.012,r,{r:.01}),0,1.42,.152),G(this.screen,0,1.2,.158),G(nt(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),e.add(this.flapPivot))}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(t){const e=`${t.on}|${t.mode}|${Math.round(t.target??0)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),t.on&&Number.isFinite(t.target)&&(i.fillStyle=`#${new Zt(Bn[t.mode]||Bn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(t.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.drawScreen(t),this.goal=t.on&&!t.idle?1:0,this.goalColor.set(Bn[t.mode]||Bn.cool),this.speed=sc[t.fan]??sc.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;const e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:FM[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=is.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const t=this.flowPos,e=this.flowCol,i=is.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,u=(c,h,d,f)=>{const m=kM*h,_=.36+.5*h,p=Math.sin(this.clock*1.6+c.wobble+h*5)*.035*h,g=-s*m-.35*h*h,w=Math.max(0,this.floorY-g);d[f]=c.u*(_+w*.5)+p,d[f+1]=g+w,d[f+2]=o*m+w*.6};for(let c=0;c<va;c++){const h=this.seeds[c],d=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,d-.085);u(h,d,t.array,c*6),u(h,f,t.array,c*6+3);const m=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;e.array[c*6]=r*m,e.array[c*6+1]=a*m,e.array[c*6+2]=l*m,e.array[c*6+3]=r*m*.1,e.array[c*6+4]=a*m*.1,e.array[c*6+5]=l*m*.1}t.needsUpdate=!0,e.needsUpdate=!0}}class zM{constructor(t){this.cfg=t,this.id=t.id,this.group=new ke,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=zp[t.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new vs(this.canvas),this.tex.colorSpace=an;const e=new ke;e.position.z=.11,this.led=new yi({color:"#30343c",emissive:"#000000",roughness:.4}),e.add(G(nt(.11,.14,.022,rt("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),G(new fe(new Fi(.084,.105),new ci({map:this.tex,toneMapped:!1})),0,.008,.0125),G(nt(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(e),this.body=e,e.userData.anim=!0,this.led.userData.live=!0,e.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new sl(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new fe(new Gn(.45,.45,.4),new ci),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Zt(Bn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(t){return t.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(t){const e=`${t.on}|${t.idle}|${t.mode}|${Math.round(t.target??0)}|${t.roomTemp==null?"":Math.round(t.roomTemp)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d"),s=`#${new Zt(Bn[t.mode]||Bn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=t.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(t.on?`${Math.round(t.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=t.on?s:"#5d6472",i.fillText(t.on?t.idle?`${t.mode} · idle`:t.mode:"",64,118),t.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(t.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.color.set(Bn[t.mode]||Bn.heat),this.draw(t),e&&(this.power=this.goal)}update(t){return this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const HM=n=>n.type==="thermostat"?new zM(n):new BM(n),Xa=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Ln=.04,GM=1/0,VM=.45,gf=.6;function vf(n,t,e,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(t*e);for(let a=0;a<3;a++){for(let l=0;l<e;l++){const u=l*t;let c=0;for(let h=0;h<=i&&h<t;h++)c+=o[u+h];for(let h=0;h<t;h++)r[u+h]=c/s,h+i+1<t&&(c+=o[u+h+i+1]),h-i>=0&&(c-=o[u+h-i])}for(let l=0;l<t;l++){let u=0;for(let c=0;c<=i&&c<e;c++)u+=r[c*t+l];for(let c=0;c<e;c++)o[c*t+l]=u/s,c+i+1<e&&(u+=r[(c+i+1)*t+l]),c-i>=0&&(u-=r[(c-i)*t+l])}}return o}const _f=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function WM(n,t,e){const i=new ke,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=e.bounds,u=Math.max(1,Math.ceil((a-o)/Ln)),c=Math.max(1,Math.ceil((l-r)/Ln)),h=n.roomParts.filter(C=>C.level===e.id),d=[...new Set(h.map(C=>C.id))],f=new Int16Array(u*c).fill(-1);for(const C of h){const L=d.indexOf(C.id),k=Math.max(0,Math.floor((C.x-o)/Ln)),S=Math.min(u,Math.ceil((C.x+C.w-o)/Ln)),x=Math.max(0,Math.floor((C.z-r)/Ln)),M=Math.min(c,Math.ceil((C.z+C.d-r)/Ln));for(let F=x;F<M;F++)f.fill(L,F*u+k,F*u+S)}const m=new Set(t.flatMap(C=>C.members)),_=n.lights.filter(C=>C.level===e.id&&!C.plate&&(m.has(C.id)||!C.dumb&&!C.device));if(!_.length)return{group:i,meshes:s};const p=_.map(C=>d.indexOf(C.room)),g=d.map((C,L)=>_.map((k,S)=>S).filter(k=>p[k]===L)),w=new Int16Array(u*c).fill(-1),R=new Float32Array(u*c).fill(1/0);for(let C=0;C<c;C++){const L=r+(C+.5)*Ln;for(let k=0;k<u;k++){const S=f[C*u+k];if(S<0)continue;const x=o+(k+.5)*Ln;let M=1/0,F=-1;for(const O of g[S]){const W=x-_[O].pos[0],V=L-_[O].pos[1],U=W*W+V*V;U<M&&(M=U,F=O)}w[C*u+k]=F,R[C*u+k]=Math.sqrt(M)}}const y=Math.max(1,Math.round(VM/Ln));return t.forEach((C,L)=>{const k=new Set(_.map((K,tt)=>C.members.includes(K.id)?tt:-1).filter(K=>K>=0));if(!k.size)return;const S=new Set([...k].map(K=>d.indexOf(_[K].room)));let x=0;const M=[...k];for(let K=0;K<M.length;K++)for(let tt=K+1;tt<M.length;tt++)x=Math.max(x,Math.hypot(_[M[K]].pos[0]-_[M[tt]].pos[0],_[M[K]].pos[1]-_[M[tt]].pos[1]));const F=Math.max(gf+.3,Math.min(GM,1.05*x/2)),O=new Float32Array(u*c);for(let K=0;K<u*c;K++)k.has(w[K])&&R[K]<F&&S.has(f[K])&&(O[K]=1);for(const K of k){const[tt,Et]=_[K].pos,Yt=Math.ceil(gf/Ln),Pt=Math.round((tt-o)/Ln),Qt=Math.round((Et-r)/Ln);for(let pe=Math.max(0,Qt-Yt);pe<Math.min(c,Qt+Yt+1);pe++)for(let ae=Math.max(0,Pt-Yt);ae<Math.min(u,Pt+Yt+1);ae++)(ae-Pt)**2+(pe-Qt)**2<=Yt*Yt&&S.has(f[pe*u+ae])&&(O[pe*u+ae]=1)}const W=new Float32Array(u*c);for(let K=0;K<u*c;K++)S.has(f[K])&&(W[K]=1);const V=vf(O,u,c,y),U=vf(W,u,c,y),z=new Float32Array(u*c);for(let K=0;K<u*c;K++)z[K]=W[K]&&U[K]>.001?V[K]/U[K]:0;const T=document.createElement("canvas");T.width=u,T.height=c;const N=T.getContext("2d"),b=N.createImageData(u,c),I=new Zt(C.color||Xa[L%Xa.length]),[P,j,at]=[I.r*255,I.g*255,I.b*255];for(let K=0;K<u*c;K++){const tt=z[K],Et=_f(.4,.5,tt),Yt=Et*(1-_f(.5,.62,tt)),Pt=Et*.32+Yt*.68;b.data[K*4]=P,b.data[K*4+1]=j,b.data[K*4+2]=at,b.data[K*4+3]=Math.round(Pt*255)}N.putImageData(b,0,0);const dt=new vs(T);dt.colorSpace=an;const xt=new fe(new Fi(u*Ln,c*Ln),new ci({map:dt,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));xt.rotation.x=-Math.PI/2,xt.position.set(o+u*Ln/2,.008+(t.length-L)*.002,r+c*Ln/2),xt.renderOrder=2+t.length-L;const Ot=new Uint8Array(u*c);for(let K=0;K<u*c;K++)Ot[K]=z[K]>.45?1:0;xt.userData={kind:"zone",id:C.id,level:0,goal:0,mask:Ot,W:u,H:c},i.add(xt),s.set(C.id,xt)}),{group:i,meshes:s}}const $M=4;function XM(){const n=new yi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),t=new fe(new rd(.16,.78,6,16),n);t.position.y=.16+.39+.04;const e=new fe(new Ri(.12,20,14),n);e.position.y=1.08+.12;const i=new ke;i.add(t,e);const s=new fe(new ud(.22,.3,40),new ci({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:ai}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new ke;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function qM(n,t){const e=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,u,c)=>l.find(h=>u>=h.x&&u<=h.x+h.w&&c>=h.z&&c<=h.z+h.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=XM();t(l.level)?.add(u.g),e.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new q,lying:!1})}function a(l,u){const{cfg:c}=l,h=s(c.room);if(u.inBed){const p=i.filter(g=>r(h,g.pos[0],g.pos[1])).sort((g,w)=>Math.hypot(g.pos[0]-c.pos[0],g.pos[1]-c.pos[1])-Math.hypot(w.pos[0]-c.pos[0],w.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=is.degToRad(p.rot||0),!0}l.lying=!1;const d=is.degToRad(c.rot||0);let f,m;if(Number.isFinite(u.distance)&&u.distance>0)f=c.pos[0]+Math.sin(d)*u.distance,m=c.pos[1]+Math.cos(d)*u.distance;else{const p=h[0];f=p?p.x+p.w/2:c.pos[0],m=p?p.z+p.d/2:c.pos[1]}let _=null;for(const p of h){const g=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),w=Math.min(Math.max(m,p.z+.3),p.z+p.d-.3),R=Math.hypot(g-f,w-m);(!_||R<_.d)&&(_={d:R,cx:g,cz:w})}return _&&(f=_.cx,m=_.cz),l.target.set(f,0,m),l.yaw=Math.atan2(c.pos[0]-f,c.pos[1]-m),!0}return{figures:e,set(l,u){const c=e.get(l);if(!c)return;c.state=u;const h=!o.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=h?1:0,h&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of e.values()){const h=1-Math.exp(-l*$M);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*h,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const Hp=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],YM=n=>Hp.some(t=>n[t]),KM=n=>n.userData?.live===!0;function Gp(n){return!KM(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function ZM(n){return Gp(n)?["bake",n.type,...Hp.map(t=>n[t]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function oc(n,{isScope:t=()=>!1,skip:e=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let f=d.parent;f;f=f.parent)if(f===n||t(f))return f;return n},s=(d,f)=>{for(let m=d;m&&m!==f;m=m.parent)if(!m.visible)return!1;return!0},o=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&o.push(d)});const r=new Map,a=[],l=[],u=new Ze;for(const d of o){if(t(d)||e(d)||d.userData.batched)continue;const f=i(d);if(!s(d,f))continue;const m=d.geometry;if(!m?.attributes?.position||m.attributes.position.itemSize!==3||m.isInstancedBufferGeometry)continue;const _=m.index?m.toNonIndexed():m.clone();l.push(_),_.attributes.normal||_.computeVertexNormals(),u.copy(f.matrixWorld).invert().multiply(d.matrixWorld),_.applyMatrix4(u);const p=u.determinant()<0,g=_.attributes.position.count,w=[].concat(d.material),R=Array.isArray(d.material)&&_.groups.length?_.groups:[{start:0,count:g,materialIndex:0}];let y=!1;for(const C of R){const L=w[C.materialIndex];if(!L)continue;const k=Math.min(C.count,g-C.start);if(k<=0)continue;const S=`${ZM(L)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;r.has(f)||r.set(f,new Map);const x=r.get(f);x.has(S)||x.set(S,{mat:L,bake:Gp(L),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),x.get(S).parts.push({g:_,start:C.start,count:k,color:L.color,vc:L.vertexColors,flip:p}),y=!0}y&&a.push(d)}const c=[],h=[];for(const[d,f]of r)for(const m of f.values()){const _=m.parts.reduce((x,M)=>x+M.count,0),p=YM(m.mat),g=new Float32Array(_*3),w=new Float32Array(_*3),R=p?new Float32Array(_*2):null,y=m.bake?new Float32Array(_*3):null;let C=0;for(const x of m.parts){const M=x.g.attributes.position,F=x.g.attributes.normal,O=x.g.attributes.uv,W=x.g.attributes.color;for(let V=0;V<x.count;V++){let U=x.start+V;if(x.flip){const T=V%3;T&&(U+=T===1?1:-1)}const z=C+V;if(g[z*3]=M.getX(U),g[z*3+1]=M.getY(U),g[z*3+2]=M.getZ(U),w[z*3]=F.getX(U),w[z*3+1]=F.getY(U),w[z*3+2]=F.getZ(U),R&&(R[z*2]=O?O.getX(U):0,R[z*2+1]=O?O.getY(U):0),y){let T=x.color.r,N=x.color.g,b=x.color.b;x.vc&&W&&(T*=W.getX(U),N*=W.getY(U),b*=W.getZ(U)),y[z*3]=T,y[z*3+1]=N,y[z*3+2]=b}}C+=x.count}const L=new on;L.setAttribute("position",new Hn(g,3)),L.setAttribute("normal",new Hn(w,3)),R&&L.setAttribute("uv",new Hn(R,2)),y&&L.setAttribute("color",new Hn(y,3)),L.computeBoundingSphere(),L.computeBoundingBox(),h.push(L);let k=m.mat;m.bake&&(k=m.mat.clone(),k.vertexColors=!0,k.color.setRGB(1,1,1),h.push(k));const S=new fe(L,k);S.castShadow=m.cast,S.receiveShadow=m.recv,S.renderOrder=m.order,S.layers.mask=m.layers,S.userData.batched=!0,m.mat.colorWrite===!1&&(S.userData.blocker=!0),S.matrixAutoUpdate=!1,d.add(S),c.push(S)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of h)d.dispose();c.length=0}}}const rc=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,JM=`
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
}`,jM=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,QM=`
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
}`,_a=(n,t,e={})=>new An(Math.max(1,n),Math.max(1,t),{type:Un,minFilter:Mn,magFilter:Mn,depthBuffer:!1,...e});class tb{constructor(t,{strength:e=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=t,this.samples=o,this.sceneA=_a(4,4,{depthBuffer:!0,samples:o}),this.sceneB=_a(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:_a(4,4),b:_a(4,4)})),this.down=new gn({uniforms:{tex:{value:null},texel:{value:new re},threshold:{value:i},knee:{value:s}},vertexShader:rc,fragmentShader:JM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new gn({uniforms:{tex:{value:null},dir:{value:new re}},vertexShader:rc,fragmentShader:jM,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new gn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:e},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:rc,fragmentShader:QM,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new cl(null)}setSize(t,e,i=!1){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(t,e),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(t/4),o=Math.ceil(e/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.quad.render(this.renderer)}startFade(t){if(!this.prev||!(t>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=t}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(t,e){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(t,e);const o=this.down.uniforms,r=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],h=u===0?this.scene:this.levels[u-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const t of this.levels)t.a.dispose(),t.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let _u=null;const xu={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},xf="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function eb(n,t,e,i){const s=n.indexOf(t);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(e,s),a=n.indexOf(xf,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+e.length,u=a+xf.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function nb({lightCull:n=!1,oneTapLampShadows:t=!1}={}){if(_u)return;_u={lightCull:n,oneTapLampShadows:t};const e=Ce;if(n){let i=e.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const u=eb(i,r,a,l);u?(i=u,xu[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}e.lights_fragment_begin=i}if(t){const i=e.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(e.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,xu.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const ib=()=>_u,yu="house3d.quality",sb=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function ob(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}}function rb(){try{const n=localStorage.getItem(yu);return n==="low"||n==="high"?n:null}catch{return null}}function ab(n){try{n==="low"||n==="high"?localStorage.setItem(yu,n):localStorage.removeItem(yu)}catch{}}function lb(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&ab(n==="auto"?null:n);const t=ob(),e=rb();if(e)return{low:e==="low",source:"pinned",gpu:t};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:sb.test(t)||i,source:"auto",gpu:t}}const ts=lb();console.info(`[house3d] quality: ${ts.low?"low":"high"} (${ts.source}; GPU: ${ts.gpu||"unknown"})`);const Vp="house3d:layout",md="house3d.gfx",Wp=n=>{try{return localStorage.getItem(n)}catch{return null}},gd=(n,t)=>{try{t==null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{}};function $p(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const t=Wp(Vp);return t==="split"||t==="stack"?t:null}function cb(n){gd(Vp,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const Xp={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},qp={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},ub=ts.low?{...Xp}:{...qp},Mu={low:{...Xp},full:{...qp}};function vd(){try{return JSON.parse(Wp(md)||"{}")||{}}catch{return{}}}const ti=()=>({...ub,...vd()});function bu(n){return gd(md,JSON.stringify({...vd(),...n})),ti()}function db(){return gd(md,null),ti()}const Yp=()=>Object.keys(vd()).length>0;function qa(){document.documentElement.classList.toggle("lowpower",!!ti().flatUI)}const hb="#0a0e1a",Fn=is.degToRad,xa=is.clamp,fb=6,pb=89,mb=.3,gb=1.2,ya=1,vb=.35;function Kp(n,t,e,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:u=null,level:c,background:h=hb,renderer:d=null,graphics:f=null}){const m={...ti(),...f};nb({lightCull:!!m.lightCull,oneTapLampShadows:!!m.fastShaders});const _=ib(),p=d||new qy({canvas:n,antialias:m.antialias,alpha:!1,powerPreference:"high-performance"}),g=new AbortController,w=(D,Y,ot={})=>n.addEventListener(D,Y,{...ot,signal:g.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,m.pixelRatio)),p.toneMapping=tl,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=rr,p.shadowMap.autoUpdate=!1;const R=new pg;R.background=new Zt(h);const y=new qn(24,1,.5,120),{minX:C,minZ:L,maxX:k,maxZ:S}=t.bounds,x=new q((C+k)/2,0,(L+S)/2),M=Math.max(k-C,S-L),F=new Map(t.levels.map(D=>[D.id,D]));let O=F.get(c)||t.levels[0];const W=t.camera.azimuth,V=t.camera.elevation,U=[];let z=null,T=3,N=!1;const b=new Map,I=new Map;let P=null;const j=.15;for(const D of t.levels){const Y=new ke;Y.position.y=D.elevation;const ot=_M(t,D),ct=MM(t.furniture.filter(yt=>yt.level===D.id));Y.add(ot.group,ct),R.add(Y),b.set(D.id,{group:Y,house:ot}),m.batch&&(U.push(oc(ot.group,{isScope:yt=>yt.parent===ot.group&&yt.isGroup})),U.push(oc(ct)))}const at=U.flatMap(D=>D.made.filter(Y=>Y.userData.blocker));for(const D of at)D.visible=!1;const dt=new Map,xt=qM(t,D=>b.get(D)?.group),Ot=[],K=[];for(const D of t.lights){const Y=new IM(D,F.get(D.level).wallHeight);dt.set(D.id,Y),b.get(D.level).group.add(Y.group);for(const ot of Y.lights)ot.userData.canShadow&&(ot.shadow.autoUpdate=!1,Ot.push(ot.shadow),K.push(ot))}const tt=[...dt.values()].filter(D=>D.movie);ll.onReady=()=>$e(2);const Et={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},Yt=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),Pt=()=>m.lampShadows?Math.max(0,Math.min(Yt,m.lampShadowCap??Yt)):0,Qt=D=>D.lights.some(Y=>Y.intensity>0);function pe(D){if(m.shadowMix!==!1)return null;if(z?.castShadow)return"SpotLight";for(const Y of D){const ot=Y.lights.find(ct=>ct.userData.canShadow);if(ot)return ot.type}return null}const ae=(D,Y)=>D.lights.some(ot=>ot.userData.canShadow&&(!Y||ot.type===Y));let ve=null;const Le=(D,Y)=>D.lights.find(ot=>ot.userData.canShadow&&(!Y||ot.type===Y))?.type;function be(D=!1){const Y=[...dt.values()].filter($t=>$t.cfg.level===O.id).sort(($t,Ht)=>(m.lightBudget?Qt(Ht)-Qt($t):0)||(Et[$t.cfg.type]??9)-(Et[Ht.cfg.type]??9)),ot=pe(Y);if(D&&ve&&ve.level===O.id&&ve.only===ot){const $t={...ve.counts},Ht=new Set,Kt=new Set,ye=Te=>{const Jn=Le(Te,ot);Jn&&$t[Jn]>0&&!Ht.has(Te)&&(Ht.add(Te),$t[Jn]--,Kt.add(Te.cfg.room))};for(const Te of Y)Kt.has(Te.cfg.room)||ye(Te);for(const Te of Y)ye(Te);for(const Te of dt.values()){const Jn=Ht.has(Te);for(const Fo of Te.lights)Fo.userData.canShadow&&(Fo.castShadow=Jn&&(!ot||Fo.type===ot))}return}const ct=[],yt=new Set;for(const $t of Y){if(ct.length>=Pt())break;ae($t,ot)&&!yt.has($t.cfg.room)&&(ct.push($t),yt.add($t.cfg.room))}for(const $t of Y){if(ct.length>=Pt())break;ae($t,ot)&&!ct.includes($t)&&ct.push($t)}for(const $t of dt.values()){const Ht=ct.includes($t);for(const Kt of $t.lights)Kt.userData.canShadow&&(Kt.castShadow=Ht&&(!ot||Kt.type===ot))}const jt={PointLight:0,SpotLight:0};for(const $t of ct){const Ht=Le($t,ot);Ht in jt&&jt[Ht]++}ve={level:O.id,only:ot,counts:jt}}const Me=new Map;for(const D of t.acs){const Y=HM(D);Me.set(D.id,Y),b.get(D.level).group.add(Y.group)}if(m.batch){const D=Y=>Y.userData?.anim===!0;for(const Y of[...dt.values(),...Me.values()])U.push(oc(Y.group,{isScope:D}))}let De=[];function cn(){for(const[D,{group:Y}]of b)Y.visible=F.get(D).elevation<=O.elevation;for(const D of[...dt.values(),...Me.values()])D.group.visible=D.cfg.level===O.id;De=[...[...dt.values()].filter(D=>D.group.visible).map(D=>D.hit),...[...Me.values()].filter(D=>D.group.visible).map(D=>D.hit),...b.get(O.id).house.floors],be(),et.target.position.set(x.x,O.elevation,x.z),P?.(),T=3}function Ve(D){const Y=Fn(W),ot=Math.sin(Y)*3.2+1.5,ct=Math.cos(Y)*3.2-1.5,yt=Fn(D-W),jt=Math.cos(yt),$t=Math.sin(yt);et.position.set(x.x+ot*jt+ct*$t,O.elevation+10,x.z+ct*jt-ot*$t)}const Je=new Fg(9348863,724503,.42);R.add(Je);const et=new _h(11124991,.6);et.castShadow=!1,et.shadow.mapSize.set(2048,2048);const Qe=et.shadow.camera;Qe.left=Qe.bottom=-M*.85,Qe.right=Qe.top=M*.85,Qe.near=1,Qe.far=30,cn(),et.shadow.bias=-8e-4,et.shadow.normalBias=.04,et.shadow.radius=4,R.add(et,et.target);const Ie=Fn(t.north||0),X=new q(Math.sin(Ie),0,-Math.cos(Ie)),A=new q(Math.cos(Ie),0,Math.sin(Ie)),st=new _h(16771010,0);st.castShadow=!0,z=st,st.shadow.mapSize.setScalar(m.sunDetail),Object.assign(st.shadow.camera,{left:-M*.85,bottom:-M*.85,right:M*.85,top:M*.85,near:1,far:40}),st.shadow.bias=-8e-4,st.shadow.normalBias=.04,st.shadow.radius=3,R.add(st,st.target);const lt=new Map;for(const D of t.openings){if(D.type!=="window")continue;const Y=D.from[1]===D.to[1],ot=Math.abs(Y?D.to[0]-D.from[0]:D.to[1]-D.from[1]),ct=[(D.from[0]+D.to[0])/2,(D.from[1]+D.to[1])/2],yt=(jt,$t)=>t.roomParts.find(Ht=>Ht.level===D.level&&jt>Ht.x&&jt<Ht.x+Ht.w&&$t>Ht.z&&$t<Ht.z+Ht.d);for(const jt of[1,-1]){const $t=Y?0:jt,Ht=Y?jt:0,Kt=yt(ct[0]-$t*.15,ct[1]-Ht*.15);!Kt||yt(ct[0]+$t*.15,ct[1]+Ht*.15)||(lt.has(Kt.id)||lt.set(Kt.id,[]),lt.get(Kt.id).push({nx:$t,nz:Ht,area:ot*Math.max(.3,(D.head??2.1)-(D.sill??.85)),level:D.level,mid:ct,len:ot,sill:D.sill??.85,head:D.head??2.1}))}}const mt=[];for(const[D,Y]of lt){const ot=t.roomParts.filter(ye=>ye.id===D),ct=Math.min(...ot.map(ye=>ye.x)),yt=Math.max(...ot.map(ye=>ye.x+ye.w)),jt=Math.min(...ot.map(ye=>ye.z)),$t=Math.max(...ot.map(ye=>ye.z+ye.d)),Ht=F.get(ot[0].level),Kt=new sl(16773596,0,Math.max(yt-ct,$t-jt)*1.3,1.4);Kt.position.set((ct+yt)/2,Ht.elevation+Ht.wallHeight*.75,(jt+$t)/2),R.add(Kt),mt.push({light:Kt,wins:Y,level:Ht.id})}const Dt=[];for(const D of lt.values())for(const Y of D){const ot=F.get(Y.level),ct=ot.elevation+(Y.sill+Y.head)/2,yt=new Ep(14674687,0,7,1.05,1,1.6);yt.position.set(Y.mid[0]+Y.nx*.25,ct,Y.mid[1]+Y.nz*.25),yt.target.position.set(Y.mid[0]-Y.nx*2.4,ot.elevation,Y.mid[1]-Y.nz*2.4),yt.castShadow=!1,yt.visible=m.windowLight,R.add(yt,yt.target),Dt.push({beam:yt,w:Y,level:ot.id})}const Bt=(D,Y=null)=>{const ot=document.createElement("canvas");ot.width=ot.height=128;const ct=ot.getContext("2d");if(Y)ct.fillStyle="rgba(10,14,24,.75)",ct.beginPath(),ct.arc(64,64,46,0,Math.PI*2),ct.fill(),ct.fillStyle=D,ct.font="bold 64px system-ui, sans-serif",ct.textAlign="center",ct.textBaseline="middle",ct.fillText(Y,64,68);else{const jt=ct.createRadialGradient(64,64,0,64,64,64);jt.addColorStop(0,D),jt.addColorStop(.25,D),jt.addColorStop(1,"rgba(255,200,120,0)"),ct.fillStyle=jt,ct.fillRect(0,0,128,128)}const yt=new vs(ot);return yt.colorSpace=an,yt},pt=new yr(new Ao({map:Bt("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));pt.scale.setScalar(M*.16),pt.visible=!1,R.add(pt);const gt=new yr(new Ao({map:Bt("#ff6b5a","N"),transparent:!0,depthWrite:!1}));gt.scale.setScalar(.9),R.add(gt);const It=Jy(R,{center:x,span:M,bounds:t.bounds,low:()=>!!m.batch,host:n.parentElement});let se=.42,Gt=0,Ft=null;function ie(){const D=new q(x.x,O.elevation,x.z);gt.position.copy(D).addScaledVector(X,M*.5+.45).setY(O.elevation+.35);const Y=Ft?Fn(Ft.elevation):-1,ot=Math.max(0,Math.sin(Y)),ct=Math.min(1,Math.max(0,Ft?Ft.elevation/25:0)),yt=Ft?Fn(Ft.azimuth):0,jt=X.clone().multiplyScalar(Math.cos(yt)).addScaledVector(A,Math.sin(yt)).multiplyScalar(Math.cos(Y)).setY(Math.sin(Y)).normalize();st.position.copy(D).addScaledVector(jt,18),st.target.position.copy(D);const $t=It.overcast;st.intensity=(ot>0?.6+2.6*ct:0)*(1-.7*$t);for(const Ht of mt){let Kt=0,ye=0;for(const Te of Ht.wins)Kt+=Te.area,ye+=Te.area*Math.max(0,Te.nx*jt.x+Te.nz*jt.z);Ht.light.intensity=ot>0&&Ht.level===O.id?ct*(.2*Kt+.8*ye*(1-.8*$t)):0,Ht.light.color.set("#dfe9ff").lerp(new Zt("#ffe2b8"),Math.min(1,ye/Math.max(Kt,.01)))}st.color.set("#ff9a52").lerp(new Zt("#fff3dc"),ct),et.intensity=.6*(1-ct),se=.42+.3*ct-.08*$t*ct,Je.intensity=se;for(const{beam:Ht,w:Kt,level:ye}of Dt){const Te=Math.max(0,Kt.nx*jt.x+Kt.nz*jt.z)*Math.cos(Y);Ht.intensity=ot>0&&ye===O.id?ct*Kt.area*(2.2+9*Te*(1-.85*$t)):0,Ht.color.set("#dfeaff").lerp(new Zt("#ffd7a0"),Math.min(1,Te*1.5))}for(const Ht of b.values()){const Kt=Ht.house.glass;Kt&&(Kt.emissive.set("#3d5fae").lerp(new Zt("#e6f0ff"),ct),Kt.emissiveIntensity=.5+1.1*ct,Kt.opacity=.22+.25*ct)}Je.color.set("#8ea6ff").lerp(new Zt("#bcd4ff"),ct).lerp(new Zt("#b9bfca"),.6*$t*ct),pt.visible=ot>0&&$t<.7,It.place(O,ct),pt.position.copy(D).addScaledVector(jt,M*1.15),pt.material.color.set("#ffb36b").lerp(new Zt("#ffffff"),ct)}ie(),P=ie;let ce=null,ee=null;function it(){if(ee){for(const D of ee.passes)D.dispose?.();ee.dispose(),ce?.dispose(),ee=null,ce=null}}function Vt(){ee||(ce=new An(4,4,{type:Un,samples:4}),ee=new sM(p,ce),ee.addPass(new oM(R,y)),ee.addPass(new Ro(new re(4,4),.34,.5,1)),ee.addPass(new aM),ee.setPixelRatio(p.getPixelRatio()),wt&&Mt&&ee.setSize(wt,Mt))}let ft=null;const Nt=new re;function Wt(){ft||(ft=new tb(p,{samples:m.glowSamples??0}),p.getDrawingBufferSize(Nt),ft.setSize(Nt.x,Nt.y))}const vt={PointLight:3,SpotLight:2},ne=4,te=8,Oe={PointLight:0,SpotLight:0},Be=new Set(Dt.map(D=>D.beam));let un=null,Cn=!1,ki="";const _s=D=>{for(let Y=D.parent;Y;Y=Y.parent)if(!Y.visible)return!1;return!0};function Vs(){if(un||(un=[],R.traverse(D=>{(D.isPointLight||D.isSpotLight)&&un.push(D)})),!m.lightBudget){if(Cn){for(const D of un)D.visible=Be.has(D)?m.windowLight:!0;Cn=!1}return}if(Cn=!0,m.shadowMix===!1&&z){const D=!!m.sunShadows&&z.intensity>0;z.castShadow!==D&&(z.castShadow=D,p.shadowMap.needsUpdate=!0)}if(m.lampShadows){const D=[...dt.values()].filter(Y=>Y.cfg.level===O.id&&Qt(Y)).map(Y=>Y.cfg.id).join(",")+`|sun:${!!z?.castShadow}`;if(D!==ki){ki=D;const Y=new Map(K.map(ct=>[ct,ct.castShadow]));be(!0);let ot=!1;for(const[ct,yt]of Y)ct.castShadow!==yt&&(ct.shadow.needsUpdate=!0,ot=!0);ot&&(p.shadowMap.needsUpdate=!0)}}for(const D of["PointLight","SpotLight"]){const Y=[],ot=[];for(const yt of un)if(yt.type===D){if(Be.has(yt)&&!m.windowLight){yt.visible=!1;continue}_s(yt)&&(yt.intensity>0||yt.castShadow?Y:ot).push(yt)}Y.length>Oe[D]&&(Oe[D]=Math.min(te,Math.max(vt[D],Math.ceil(Y.length/ne)*ne))),Oe[D]=Math.max(Oe[D],vt[D]),Y.sort((yt,jt)=>jt.castShadow-yt.castShadow||jt.intensity-yt.intensity);let ct=Oe[D];for(const yt of Y)yt.visible=ct>0,ct--;for(const yt of ot)yt.visible=ct>0,ct--}}let Vn=null,xs=[];const Bi={calls:0,tris:0},Mi=p.getContext();let ni=0,bi=0,zi=null;function Hi(){R.traverse(D=>{D.isLight&&D.shadow?.map&&(D.shadow.map.dispose(),D.shadow.map=null,D.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,T=3}function ss(D){if(D<ni)return;ni=D+2e3;const Y=Mi.getError();for(let ot=0;ot<8&&Mi.getError()!==Mi.NO_ERROR;ot++);if(Y!==Mi.INVALID_OPERATION&&Y!==Mi.OUT_OF_MEMORY){bi=0;return}bi++,bi===2?(console.warn(`[house3d] GL error ${Y} on every frame: freeing and rebuilding the shadow maps`),m.glowLite&&ee&&it(),Hi()):bi===4&&m.lampShadows&&(zi=`lamp shadows off for this session (GL error ${Y})`,console.warn(`[house3d] ${zi}`),m.lampShadows=!1,ki="",be(),Hi())}const ys=D=>{const Y=Vn?performance.now():0;Vn&&xs.push(Y),Vn&&p.info.reset(),Nn(D),ss(performance.now()),Vn&&(Vn.push(performance.now()-Y),Bi.calls=p.info.render.calls,Bi.tris=p.info.render.triangles)},Nn=D=>{Vs();const Y=at.length>0&&p.shadowMap.needsUpdate;if(Y)for(const ot of at)ot.visible=!0;if(m.glow?m.glowLite?(Wt(),ft.render(R,y)):(Vt(),ee.render(D)):p.render(R,y),Y)for(const ot of at)ot.visible=!1};let B=0;const $={az:W,el:V,dist:30,target:x.clone(),goal:{az:W,el:V,dist:30,target:x.clone()},zoom:1,focus:null,pan:new q,framed:x.clone()},ht={az:W,el:V,zoom:1,pan:new q},Ut=(D,Y)=>Y+((D-Y)%360+540)%360-180;let wt=1,Mt=1,Ct=0,E=0,H=0;const Q=new q,Z=new q,J=new q,_t=new q;function Tt(D,Y){const ot=Fn(D),ct=Fn(Y);_t.set(-Math.sin(ot)*Math.cos(ct),-Math.sin(ct),-Math.cos(ot)*Math.cos(ct)),Z.set(Math.cos(ot),0,-Math.sin(ot)),J.crossVectors(Z,_t)}function At(D,Y,ot,ct){Tt(Y,ot);const yt=D.getCenter(new q),jt=Math.max(.3,(Mt-Ct-E)/Mt),$t=Math.tan(Fn(y.fov/2))*ct*jt,Ht=Math.max(.4,(wt-H)/wt),Kt=Math.tan(Fn(y.fov/2))*y.aspect*ct*Ht;let ye=0;for(let Te=0;Te<8;Te++){Q.set(Te&1?D.max.x:D.min.x,Te&2?D.max.y:D.min.y,Te&4?D.max.z:D.min.z).sub(yt);const Jn=Q.dot(_t);ye=Math.max(ye,Math.abs(Q.dot(Z))/Kt-Jn,Math.abs(Q.dot(J))/$t-Jn)}return{dist:ye,center:yt}}function Lt(){const D=$.focus;let Y,ot=.96;const ct=O.elevation,yt=O.wallHeight;if(D?.kind==="room"){const Kt=t.rooms.find(ye=>ye.id===D.id);Y=new xi(new q(Kt.x,ct,Kt.z),new q(Kt.x+Kt.w,ct+yt*.75,Kt.z+Kt.d)),ot=.84}else if(D?.kind==="ac"){const Kt=Me.get(D.id),ye=Kt.group.getWorldPosition(new q),Te=new q(0,0,1).applyQuaternion(Kt.group.quaternion);Y=new xi().setFromCenterAndSize(new q(ye.x+Te.x*1.3,ct+1.25,ye.z+Te.z*1.3),new q(3.6,2.6,3.6)),ot=.92}else{const Kt=O.bounds;Y=new xi(new q(Kt.minX,ct,Kt.minZ),new q(Kt.maxX,ct+yt*.8,Kt.maxZ))}const{dist:jt,center:$t}=At(Y,$.goal.az,$.goal.el,ot);$.goal.dist=jt*$.zoom,$.framed.copy($t);const Ht=O.bounds;$.goal.target.copy($t).add($.pan),$.goal.target.x=xa($.goal.target.x,Ht.minX-ya,Ht.maxX+ya),$.goal.target.z=xa($.goal.target.z,Ht.minZ-ya,Ht.maxZ+ya),$.pan.subVectors($.goal.target,$t)}function zt(D,Y,ot){const ct=Fn($.goal.az),yt=2*ot*Math.tan(Fn(y.fov/2))/Mt,jt=-Y*yt/Math.max(vb,Math.sin(Fn($.goal.el)));return{x:Math.cos(ct)*D*yt-Math.sin(ct)*jt,z:-Math.sin(ct)*D*yt-Math.cos(ct)*jt}}let le=!1;function bt(){const D=Math.abs(Ut($.goal.az,W)-W)>1||Math.abs($.goal.el-V)>1||Math.abs($.zoom-1)>.01||$.pan.lengthSq()>.01;D!==le&&(le=D,l(D))}function kt(){$.focus?.kind!=="ac"&&(ht.az=$.goal.az,ht.el=$.goal.el),$.focus||(ht.zoom=$.zoom,ht.pan.copy($.pan)),bt()}function he(D,Y=!1){const ot=je||hn||performance.now()<Er,ct=Y?1:1-Math.exp(-D*(ot?28:5.5)),yt=$.goal,jt=Math.abs(yt.az-$.az)+Math.abs(yt.el-$.el)+Math.abs(yt.dist-$.dist)*2+$.target.distanceTo(yt.target)*4,$t=Mt/(2*Math.tan(Fn(y.fov)/2)),Ht=M*.5;B=(Fn(Math.abs(yt.az-$.az)+Math.abs(yt.el-$.el))*ct*Ht/$.dist+Math.abs(yt.dist-$.dist)*ct/$.dist*(Ht/$.dist)+$.target.distanceTo(yt.target)*ct/$.dist)*$t,$.az+=(yt.az-$.az)*ct,$.el+=(yt.el-$.el)*ct,$.dist+=(yt.dist-$.dist)*ct,$.target.lerp(yt.target,ct),Tt($.az,$.el),y.position.copy($.target).addScaledVector(_t,-$.dist),y.up.set(0,1,0),y.lookAt($.target);const Kt=M*1.2+8,ye=$.dist+Kt,Te=Math.max(.3,Math.min($.dist-Kt,$.dist*.5));(Math.abs(y.far-ye)>ye*.02||Math.abs(y.near-Te)>Te*.1)&&(y.far=ye,y.near=Te,y.updateProjectionMatrix());const Jn=Fn($.az);for(const{house:Fo}of b.values())Fo.view(Math.sin(Jn),Math.cos(Jn));return Ve($.az),jt>.002}function Pe(D){let Y=!1;for(const{house:ot}of b.values()){const ct=ot.update(D);ct&&(Y=!0),ct==="stopped"&&(N=!0)}return Y}function Xt(D={}){let Y=0;for(const[ot,ct]of dt)ct.apply(e.state.lights[ot],{...D,delay:D.stagger?.25+Y++*.06:0});for(const[ot,ct]of Me)ct.apply(e.state.acs[ot],D);$e()}const ue=e.on(D=>{D.type!=="tick"&&(D.type==="light"?dt.get(D.id).apply(e.state.lights[D.id]):D.type==="ac"?Me.get(D.id).apply(e.state.acs[D.id]):Xt(),$e())}),de=new Xg,ut=new re;let Jt=null,St=null;function Re(D,{zones:Y=!1}={}){const ot=n.getBoundingClientRect();ut.set((D.clientX-ot.left)/ot.width*2-1,-((D.clientY-ot.top)/ot.height)*2+1),de.setFromCamera(ut,y);const ct=de.intersectObjects(De,!1),yt=ct.find(jt=>jt.object.userData.kind!=="room");if(yt)return yt.object.userData;if(Y){const jt=[...I].filter(([Ht])=>Ht.startsWith(`${O.id}|`)).map(([,Ht])=>Ht);let $t=null;for(const Ht of de.intersectObjects(jt,!1)){const Kt=Ht.object.userData;if(!Kt.mask||!Ht.uv)continue;const ye=Math.min(Kt.W-1,Math.floor(Ht.uv.x*Kt.W)),Te=Math.min(Kt.H-1,Math.floor((1-Ht.uv.y)*Kt.H));Kt.mask[ye+Te*Kt.W]&&(!$t||Ht.object.renderOrder>$t.renderOrder)&&($t=Ht.object)}if($t)return{kind:"group",id:$t.userData.id,x:D.clientX-ot.left,y:D.clientY-ot.top}}return ct.length?ct[0].object.userData:null}const dn=36;function we(D){const Y=n.getBoundingClientRect(),ot=D.clientX-Y.left,ct=D.clientY-Y.top;ut.set(ot/Y.width*2-1,-(ct/Y.height)*2+1),de.setFromCamera(ut,y);const yt=new Map;for(const jt of de.intersectObjects(De,!1)){const $t=jt.object.userData;$t.kind!=="room"&&yt.set(`${$t.kind}|${$t.id}`,{kind:$t.kind,id:$t.id,d:0})}for(const jt of[...dt.values(),...Me.values()]){if(!jt.group.visible||(jt.anchor(Q).project(y),Q.z>1))continue;const $t=Math.hypot((Q.x*.5+.5)*wt-ot,(-Q.y*.5+.5)*Mt-ct),Ht=jt.hit.userData,Kt=`${Ht.kind}|${Ht.id}`;$t<dn&&(!yt.has(Kt)||yt.get(Kt).d>$t)&&yt.set(Kt,{kind:Ht.kind,id:Ht.id,d:$t})}return[...yt.values()].sort((jt,$t)=>jt.d-$t.d)}function Ee(D){return D?.kind==="light"?dt.get(D.id):D?.kind==="ac"?Me.get(D.id):null}function ge(D){const Y=Ee(D);return Y?(Y.anchor(Q).project(y),{x:(Q.x*.5+.5)*wt,y:(-Q.y*.5+.5)*Mt}):null}function ze(D,Y){for(const[ot,ct]of I)ot.endsWith(`|${D}`)&&(ct.userData.goal=Y?1:j)}function en(D){if(Jt?.kind===D?.kind&&Jt?.id===D?.id)return;const ot=Ee(Jt);ot&&(ot.hoverGoal=0),Jt?.kind==="group"&&ze(Jt.id,!1),Jt=D&&D.kind!=="room"?D:null;const ct=Ee(Jt);ct&&(ct.hoverGoal=1),Jt?.kind==="group"&&ze(Jt.id,!0),n.style.cursor=Jt?"pointer":St?.moved?"grabbing":"grab",i(Jt?{...Jt,...ge(Jt)}:null),$e()}const me=new Map;let je=null,hn=null,Wn=null,os=0,Er=0;const Ge=()=>{const[D,Y=D]=me.values();return[D,Y]},fn=()=>{const[D,Y]=Ge();return Math.max(1,Math.hypot(D.x-Y.x,D.y-Y.y))},ii=(D,Y)=>{const ot=n.getBoundingClientRect();return{x:D-ot.left-wt/2+H/2,y:Y-ot.top-Mt/2-(Ct-E)/2}},Ws=()=>{const[D,Y]=Ge();return ii((D.x+Y.x)/2,(D.y+Y.y)/2)},Ms=D=>{const Y=zt(D.x,D.y,$.goal.dist);return{x:$.goal.target.x+Y.x,z:$.goal.target.z+Y.z}};function $s(D,Y){const ot=zt(Y.x,Y.y,$.goal.dist);$.pan.set(D.x-ot.x-$.framed.x,0,D.z-ot.z-$.framed.z),Lt(),kt(),$e()}function bs(D,Y,ot){$.zoom=xa(D,mb,gb),Lt(),$s(Y,ot)}function ul(){je={fingers:Math.min(2,me.size),spread:fn(),zoom:$.zoom,spot:Ms(Ws())}}const h0=()=>bs(je.zoom*je.spread/fn(),je.spot,Ws());w("pointerdown",D=>{n.setPointerCapture(D.pointerId),me.set(D.pointerId,{x:D.clientX,y:D.clientY});const Y=D.pointerType==="mouse"&&(D.button===1||D.button===2||D.shiftKey);if(me.size===2||Y){ul(),St=null,en(null),Y&&(n.style.cursor="grabbing");return}if(me.size>2)return;St={x:D.clientX,y:D.clientY,az:$.goal.az,el:$.goal.el,moved:!1};const ot=o?Re(D,{zones:!0}):null,ct=r?we(D):[];if(ot&&ot.kind!=="room"||ct.length>1){const yt=St,jt={x:D.clientX,y:D.clientY};yt.hold=setTimeout(()=>{St!==yt||yt.moved||(yt.held=!0,ct.length>1?r(ct,jt,"hold"):(Ee(ot)?.bump?.(),o(ot)),$e())},450)}}),w("pointermove",D=>{if(me.has(D.pointerId)&&me.set(D.pointerId,{x:D.clientX,y:D.clientY}),je){me.size>=je.fingers&&h0();return}if(St){const Y=D.clientX-St.x,ot=D.clientY-St.y;!St.moved&&Math.hypot(Y,ot)>5&&(St.moved=!0,clearTimeout(St.hold),en(null),n.style.cursor="grabbing"),St.moved&&($.goal.az=St.az-Y*.35,$.goal.el=xa(St.el+ot*.3,fb,pb),Lt(),kt(),$e());return}en(Re(D,{zones:!0}))}),w("pointerup",D=>{if(me.delete(D.pointerId),je){me.size?me.size>=2&&ul():(je=null,n.style.cursor="grab");return}if(!St)return;const Y=St.moved||St.held;if(clearTimeout(St.hold),St=null,n.style.cursor="grab",Y)return;if(r){const ct=we(D);if(ct.length>1){r(ct,{x:D.clientX,y:D.clientY},"tap"),$e();return}}const ot=Re(D);if(!ot){s(null);return}ot.kind==="light"&&dt.get(ot.id).bump(),s(ot),$e()}),w("pointercancel",D=>{me.delete(D.pointerId),me.size?je&&me.size>=2&&ul():(je=null,n.style.cursor="grab"),St&&clearTimeout(St.hold),St=null}),w("contextmenu",D=>D.preventDefault()),w("pointerleave",()=>{St||en(null)}),w("wheel",D=>{D.preventDefault();const Y=D.ctrlKey||D.metaKey,ot=D.deltaMode===1||D.deltaX===0&&D.wheelDeltaY!==0&&D.wheelDeltaY%120===0;D.timeStamp-os>160&&(Wn=ot?"zoom":"pan"),os=D.timeStamp,Er=performance.now()+200;const ct=D.deltaMode===1?16:1;if(Y||Wn==="zoom"){const jt=ii(D.clientX,D.clientY);bs($.zoom*Math.exp(D.deltaY*ct*(Y?.0075:.0015)),Ms(jt),jt);return}const yt=zt(D.deltaX*ct,D.deltaY*ct,$.goal.dist);$.pan.x+=yt.x,$.pan.z+=yt.z,Lt(),kt(),$e()},{passive:!1}),w("gesturestart",D=>{if(me.size)return;D.preventDefault();const Y=ii(D.clientX,D.clientY);hn={zoom:$.zoom,spot:Ms(Y),m:Y}}),w("gesturechange",D=>{hn&&(D.preventDefault(),bs(hn.zoom/D.scale,hn.spot,hn.m))}),w("gestureend",()=>{hn=null}),n.style.cursor="grab";let ui=0,dl=0,Xs=0,No=!1,bd=W;function $e(D=2){Xs=Math.max(Xs,D),No&&!ui&&(dl=performance.now(),Ar=0,ui=requestAnimationFrame(fl))}let Tr=0,Ar=0;function f0(D){if(!(m.maxFps>0))return!1;const Y=1e3/m.maxFps;return Tr+=Ar?D-Ar:Y,Ar=D,Tr<Y-1.5?!0:(Tr=Math.min(Tr-Y,Y),!1)}const hl=.08,p0=.5,Oo=()=>Math.min(window.devicePixelRatio||1,m.pixelRatio),Sd=()=>m.motionPixelRatio>0?Math.min(Oo(),m.motionPixelRatio):Oo();let Cr=hl,qs=0;function wd(D,Y=!1,ot=!1){return!Y&&D===qs?!1:(qs=D,p.setPixelRatio(D),p.setSize(wt,Mt,!1),ee?.setPixelRatio(D),ee?.setSize(wt,Mt),ft&&(p.getDrawingBufferSize(Nt),ft.setSize(Nt.x,Nt.y,ot)),!0)}function fl(D){if(ui=0,f0(D)){No&&(ui=requestAnimationFrame(fl));return}const Y=Math.min(.05,(D-dl)/1e3);dl=D;let ot=he(Y);Cr=ot&&B>=p0||St?0:Cr+Y;const ct=tt.some(Ht=>Ht.movie.playing),yt=It.animating;yt&&(Gt+=Y,Gt>=1/Yy-.004&&(It.update(Gt)&&(ot=!0),Je.intensity=se+It.flash*1.8,Gt=0));const jt=Cr<hl||ct||yt&&m.batch?Sd():Oo(),$t=jt>qs&&qs>0&&m.sharpFade>0&&!!ft&&m.glow&&m.glowLite;wd(jt,!1,$t)&&(ot=!0,$t&&ft.startFade(m.sharpFade)),ft?.fading&&(ot=!0),ot=Pe(Y)||ot;for(const Ht of dt.values())ot=Ht.update(Y)||ot;for(const Ht of Me.values())ot=Ht.update(Y)||ot;ot=xt.update(Y)||ot;for(const Ht of I.values()){const Kt=Ht.material.opacity,ye=Ht.userData.goal;Math.abs(Kt-ye)>.005?(Ht.material.opacity=Kt+(ye-Kt)*(1-Math.exp(-Y*8)),ot=!0):Kt!==ye&&(Ht.material.opacity=ye,ot=!0)}if(T>0||!ot&&(N||Math.abs($.az-bd)>1)){if(T>0||N)for(const Ht of Ot)Ht.needsUpdate=!0;p.shadowMap.needsUpdate=!0,T=Math.max(0,T-1),N=!1,bd=$.az,ot=!0}(ot||Xs>0)&&(ys(Y),m0(D),Xs=Math.max(0,Xs-1),Jt&&ot&&i({...Jt,...ge(Jt)})),No&&(ot||Xs>0||It.animating||qs!==Oo()&&!tt.some(Ht=>Ht.movie.playing))&&(ui=requestAnimationFrame(fl))}let Ed=0,Td=!u;const pl=[];function m0(D){if(Td)return;const Y=D-Ed;if(Ed=D,Y>0&&Y<1e3&&pl.push(Y),pl.length<60)return;Td=!0;const ot=[...pl].sort((ct,yt)=>ct-yt)[30];ot>50&&u(Math.round(1e3/ot))}function Rr(){const D=n.getBoundingClientRect();!D.width||!D.height||(wt=D.width,Mt=D.height,wd(Cr<hl?Sd():Oo(),!0),y.aspect=wt/Mt,y.setViewOffset(wt,Mt,H/2,-(Ct-E)/2,wt,Mt),y.updateProjectionMatrix(),Lt(),$e(3))}const Pr={lights:dt,acs:Me,zoneMeshes:I,get camera(){return y},setInsets(D,Y,ot=0){Ct=D,E=Y,H=ot,Rr()},resize:Rr,get level(){return O.id},setLevel(D){const Y=F.get(D);!Y||Y===O||(O=Y,cn(),$.focus&&Cd($.focus)!==O.id&&($.focus=null),Ve($.az),Lt(),kt(),$e(4),a(O.id))},focus(D){const Y=D&&Cd(D);Y&&Y!==O.id&&Pr.setLevel(Y),$.focus=D,$.zoom=D?1:ht.zoom,D?$.pan.set(0,0,0):$.pan.copy(ht.pan),$.goal.az=Ut(D?.kind==="ac"?Ad(Me.get(D.id).cfg):ht.az,$.goal.az),$.goal.el=D?.kind==="ac"?30:ht.el,Lt(),bt(),$e()},setTimers(D){let Y=!1;for(const[ot,ct]of dt)Y=ct.setTimer(D.get(ot)||null)||Y;Y&&$e(2)},setPresence(D,Y){xt.set(D,Y),dt.get(D)?.apply({on:!!(Y?.present||Y?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),$e(3)},setGraphics(D){const Y=m.batch;if(Object.assign(m,D),m.batch!==Y&&It.refresh(),("pixelRatio"in D||"motionPixelRatio"in D)&&Rr(),("glow"in D||"glowLite"in D)&&m.glow&&(m.glowLite?Wt():Vt()),"glowSamples"in D&&ft&&(ft.dispose(),ft=null),m.glowLite&&ee&&it(),"shadowMix"in D&&m.shadowMix!==!1&&(st.castShadow=m.sunShadows),"lampShadows"in D||"lampShadowCap"in D||"lightBudget"in D||"shadowMix"in D){ki="",be();for(const ot of Ot)ot.needsUpdate=!0}if("sunShadows"in D&&(st.castShadow=m.sunShadows),"sunDetail"in D&&(st.shadow.mapSize.setScalar(m.sunDetail),st.shadow.map?.dispose(),st.shadow.map=null),"windowLight"in D)for(const{beam:ot}of Dt)ot.visible=m.windowLight;return T=3,p.shadowMap.needsUpdate=!0,$e(4),"antialias"in D&&D.antialias!==p.getContextAttributes()?.antialias||"batch"in D&&!!D.batch!=!!Y||"fastShaders"in D&&!!D.fastShaders!==_.oneTapLampShadows||"lightCull"in D&&!!D.lightCull!==_.lightCull},get graphics(){return{...m,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(wt),Math.round(Mt)],fault:zi}},measure(D=3){return new Promise(Y=>{const ot=$.goal.az;let ct=0;const yt=performance.now(),jt=$t=>{ct++,$.goal.az=ot+($t-yt)/1e3*40,Lt(),$e(2),$t-yt<D*1e3?requestAnimationFrame(jt):($.goal.az=ot,Lt(),$e(3),Y(Math.round(ct/($t-yt)*1e4)/10))};requestAnimationFrame(jt)})},bench(D=4){return new Promise(Y=>{const ot=$.goal.az;Vn=[],xs=[],p.info.autoReset=!1;const ct=performance.now(),yt=($t,Ht)=>{const Kt=[...$t].sort((ye,Te)=>ye-Te);return Kt.length?Math.round(Kt[Math.min(Kt.length-1,Math.floor(Kt.length*Ht))]*10)/10:null},jt=$t=>{if($.goal.az=ot+($t-ct)/1e3*40,Lt(),$e(2),$t-ct<D*1e3){requestAnimationFrame(jt);return}const Ht=Vn,Kt=xs,ye=Kt.slice(1).map((Te,Jn)=>Te-Kt[Jn]);Vn=null,p.info.autoReset=!0,$.goal.az=ot,Lt(),$e(3),Y({fps:Math.round(Kt.length/(($t-ct)/1e3)*10)/10,frameMed:yt(ye,.5),frameP90:yt(ye,.9),frameP99:yt(ye,.99),maxFps:m.maxFps||0,cpuMed:yt(Ht,.5),cpuP90:yt(Ht,.9),calls:Bi.calls,tris:Bi.tris,programs:p.info.programs?.length,lights:un?.filter(Te=>Te.visible&&_s(Te)).length??null,fastShaders:{...xu},renderPixelRatio:qs,graphics:Pr.graphics})};requestAnimationFrame(jt)})},setBackground(D){R.background?.isColor?R.background.set(D):R.background=new Zt(D),$e(2)},setWeather(D){It.set(D),ie(),$e(3)},setSun(D){Ft=D&&Number.isFinite(D.azimuth)&&Number.isFinite(D.elevation)?D:null,ie(),T=2,$e(3)},setGroups(D){for(const Y of I.values())Y.parent?.remove(Y),Y.material.map?.dispose(),Y.material.dispose(),Y.geometry.dispose();I.clear();for(const Y of t.levels){const{group:ot,meshes:ct}=WM(t,D,Y);b.get(Y.id).group.add(ot);for(const[yt,jt]of ct)jt.userData.goal=j,jt.material.opacity=j,I.set(`${Y.id}|${yt}`,jt)}$e(3)},showGroup(D,Y){for(const[ot,ct]of I)ot.endsWith(`|${D}`)&&(ct.userData.goal=Y?1:j);$e()},highlight(D,Y){const ot=dt.get(D);return ot?(ot.cfg.level!==O.id&&Pr.setLevel(ot.cfg.level),ot.highlight(Y),$e(),!0):!1},resetView(){ht.az=W,ht.el=V,ht.zoom=1,ht.pan.set(0,0,0),$.zoom=1,$.pan.set(0,0,0),$.goal.az=Ut($.focus?.kind==="ac"?Ad(Me.get($.focus.id).cfg):W,$.goal.az),$.goal.el=$.focus?.kind==="ac"?30:V,Lt(),bt(),$e()},intro(){Xt({instant:!0});for(const D of dt.values())D.level=0,D.write();for(const D of Me.values())D.power=0;Xt({stagger:!0}),Lt(),$.az=$.goal.az-16,$.el=$.goal.el+9,$.dist=$.goal.dist*1.28,$.target.copy($.goal.target),$e(4)},setRunning(D){No=D,D?$e(4):ui&&(cancelAnimationFrame(ui),ui=0)},renderer:p,dispose({keepRenderer:D=!1}={}){ue(),g.abort(),No=!1,ui&&cancelAnimationFrame(ui),ui=0,It.dispose(),it(),ce?.dispose(),ft?.dispose();for(const ct of U)ct.dispose();if(!D){p.dispose(),p.forceContextLoss();return}const Y=new Set,ot=ct=>{ct&&!Y.has(ct)&&(Y.add(ct),ct.dispose())};R.traverse(ct=>{ot(ct.geometry);for(const yt of[].concat(ct.material||[]))if(!lM(yt)){for(const jt of Object.values(yt))jt?.isTexture&&!jt.userData.shared&&ot(jt);ot(yt)}ct.isLight&&ct.shadow?.map&&ct.shadow.dispose()}),R.environment?.isTexture&&ot(R.environment),R.background?.isTexture&&ot(R.background)},settle(D=6){for(let Y=0;Y<D;Y+=.05){he(.05),Pe(.05);for(const ot of dt.values())ot.update(.05);for(const ot of Me.values())ot.update(.05)}for(const Y of Ot)Y.needsUpdate=!0;p.shadowMap.needsUpdate=!0,ys(0)}},Ad=D=>W+(_b[D.wall]??0);function Cd(D){return D.kind==="room"?t.rooms.find(Y=>Y.id===D.id)?.level:(D.kind==="ac"?Me:dt).get(D.id)?.cfg.level}return Xt({instant:!0}),Rr(),he(0,!0),Pr}const _b={north:-14,west:14,south:0,east:0};function v(n,t,...e){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),t&&(t instanceof Node||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(const[r,a]of Object.entries(t||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,u]of Object.entries(a))o.style.setProperty(l,u);else o.setAttribute(r,a===!0?"":a);for(const r of e.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const zn=(n,t,e)=>Math.min(e,Math.max(t,n));function sr({min:n,max:t,step:e=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=e}){const u=v("div.slider-fill"),c=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},u,c),d=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const m=w=>{f=w,_(),a(f)},_=()=>{d.style.setProperty("--p",String(zn((f-n)/(t-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=w=>{const R=h.getBoundingClientRect(),y=R.height,C=zn((w.clientX-R.left-y/2)/(R.width-y),0,1),L=n+C*(t-n);return zn(Math.round(L/e)*e,n,t)};h.addEventListener("pointerdown",w=>{h.setPointerCapture(w.pointerId),d.classList.add("dragging");const R=p(w);R!==f&&m(R)}),h.addEventListener("pointermove",w=>{if(!d.classList.contains("dragging"))return;const R=p(w);R!==f&&m(R)});const g=()=>d.classList.remove("dragging");return h.addEventListener("pointerup",g),h.addEventListener("pointercancel",g),_(),{el:d,set(w){w!==f&&!d.classList.contains("dragging")&&(f=w,_())}}}function xb(n,t,e,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(t.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of e){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=t.getBoundingClientRect(),h=s.offsetWidth,d=s.offsetHeight,f=c.top-u.top<d+16,m=zn(c.right-u.left-h,10,u.width-h-10);s.style.left=`${m}px`,s.style.top=f?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const _=zn((c.left+c.width/2-u.left-m)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function yb(n){const t=parseInt(String(n).replace("#",""),16);if(Number.isNaN(t))return null;const e=(t>>16&255)/255,i=(t>>8&255)/255,s=(t&255)/255,o=Math.max(e,i,s),r=o-Math.min(e,i,s);let a=0;return r>0&&(o===e?a=(i-s)/r%6:o===i?a=(s-e)/r+2:a=(e-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function ac(n,t,e=1){const i=s=>{const o=(s+n/60)%6;return Math.round((e-e*t*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const lc=.12;function Mb({value:n,onInput:t}){const e=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},e);let s=!1;const o=(u,c,h)=>{i.classList.remove("empty"),e.style.left=`${u*100}%`,e.style.top=`${c*100}%`,e.style.background=h},r=u=>{const c=u&&yb(u);if(!c){i.classList.add("empty");return}o(c.h/360,zn((1-c.s)/(1-lc),0,1),ac(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),h=zn((u.clientX-c.left)/c.width,0,1),d=zn((u.clientY-c.top)/c.height,0,1),f=ac(Math.min(359.9,h*360),1-d*(1-lc),1);o(h,d,f),t(f)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const h=zn((parseFloat(e.style.left)||0)/100+c[0],0,1),d=zn((parseFloat(e.style.top)||0)/100+c[1],0,1),f=ac(Math.min(359.9,h*360),1-d*(1-lc),1);o(h,d,f),t(f)}),r(n),{el:i,set(u){s||r(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=Zp(s);i.appendChild(o)}),i},Sb=(n,t={})=>{const i={...bb,...t};return Zp(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cc=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uc=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yf=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mf=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bf=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sf=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZS=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t2=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e2=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n2=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i2=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s2=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o2=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r2=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a2=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l2=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c2=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wf=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u2=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d2=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h2=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f2=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p2=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m2=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g2=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ef=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v2=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _2=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x2=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y2=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M2=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b2=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S2=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w2=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E2=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T2=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A2=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P2=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tf=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L2=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D2=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I2=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U2=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],Af={wxCloud:eS,wxCloudSun:tS,wxCloudMoon:Jb,wxRain:jb,wxDrizzle:qb,wxStorm:Zb,wxSnow:Qb,wxFog:Yb,wxHail:Kb,wxArrow:zS,wxGauge:mS,wxWind:M2,pin:US,power:YS,sun:Ef,sofa:c2,film:cS,moon:BS,door:oS,ceiling:MS,pendant:TS,spots:yf,floor:SS,table:bS,strip:wf,chandelier:gS,sconce:ES,track:d2,linear:Mf,cove:VS,mirror:KS,garden:dS,downlight:$b,pictureLight:pS,stepLight:fS,uplight:v2,lantern:wS,cluster:Tb,ring:b2,flood:Ef,utensils:A2,pencil:$S,wand:P2,car:Ob,evCharger:lS,curtain:GS,shutter:Ib,cool:l2,heat:uS,dry:aS,fan:uc,auto:JS,wind:L2,leaf:RS,down:kb,back:Bb,plus:qS,minus:Mf,thermo:x2,sliders:r2,check:Fb,home:_S,settings:n2,ac:Eb,folder:hS,plug:bf,dim:g2,bright:m2,tv:w2,bed:Lb,palette:HS,sparkles:wf,close:D2,shield:i2,link:PS,copy:iS,chat:FS,book:Ub,terminal:_2,rotate:jS,globe:vS,laptop:AS,clock:Xb,box:cc,download:rS,undo:E2,activity:wb,key:yS,external:Rb,camera:Nb,stop:p2,homeassistant:xS,phone:a2,radar:Sf,ok:Wb,alert:Vb,next:zb,unlink:T2,spinner:DS,bridge:t2,bulb:yf,list:LS,trash:S2,fit:e2,redo:ZS,map:NS,opening:sS,furniture:Cb,layers:CS,stairs:Gb,rotateCw:QS,zoomIn:I2,zoomOut:U2,split:f2,duplicate:nS,window:Ab,room:h2,switch:y2,outlet:bf,ceilingFan:uc,speaker:u2,soundbar:Pb,appliance:cc,washer:Tf,dryer:Tf,fridge:cc,maximize:OS,minimize:kS,lock:IS,presence:Sf,bike:Db,floorFan:uc,volume:C2,muted:R2,play:XS,pause:WS,skipBack:s2,skipFwd:o2,up:Hb};function Rt(n,t=18,e=1.8){const i=Sb(Af[n]||Af.sparkles);return i.setAttribute("width",t),i.setAttribute("height",t),i.setAttribute("stroke-width",e),i.classList.add("icon"),i}const Su="house3d.theme",zs={acs:{name:"ACS",swatch:["#F47B2A","#C52551","#FBB31A"],accent:"#F47B2A",accentRgb:"244, 123, 42",accentHi:"#FFA56B",accent2:"#C52551",accent3:"#FBB31A",bg:"#0e0b0a",panelRgb:"26, 19, 16",mood:"#2c1509",body:["#7a4a2c","#5c2234","#1b1513"],muted:"rgba(246, 236, 228, 0.6)",faint:"rgba(246, 236, 228, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},crimson:{name:"ACS Crimson",swatch:["#E0446E","#F47B2A","#2b0d17"],accent:"#D93A64",accentRgb:"217, 58, 100",accentHi:"#FF86A6",accent2:"#F47B2A",accent3:"#FBB31A",bg:"#0f090b",panelRgb:"28, 15, 20",mood:"#2e0c18",body:["#6e2a3c","#6a3a22","#1a1215"],muted:"rgba(246, 232, 236, 0.6)",faint:"rgba(246, 232, 236, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},midnight:{name:"Midnight",swatch:["#3d8bff","#17274f","#ffb46b"],accent:"#3d8bff",accentRgb:"61, 139, 255",accentHi:"#6fb0ff",accent2:"#2f7cf6",accent3:"#ffb46b",bg:"#0a0e1a",panelRgb:"14, 18, 30",mood:"#17274f",body:["#5b6f8f","#6e5a4a","#2b3140"],muted:"rgba(222, 230, 247, 0.58)",faint:"rgba(222, 230, 247, 0.34)",display:null},emerald:{name:"Emerald",swatch:["#22b573","#0d2a1d","#f3c969"],accent:"#1fa868",accentRgb:"31, 168, 104",accentHi:"#6fe3a8",accent2:"#0f7a4a",accent3:"#f3c969",bg:"#070f0c",panelRgb:"12, 22, 18",mood:"#0c2a1d",body:["#2f6a52","#5a5a34","#121a17"],muted:"rgba(226, 244, 236, 0.58)",faint:"rgba(226, 244, 236, 0.34)",display:null},royal:{name:"Royal",swatch:["#8b5cf6","#24164a","#f0abfc"],accent:"#7c4dff",accentRgb:"124, 77, 255",accentHi:"#b49bff",accent2:"#5b2fd6",accent3:"#f0abfc",bg:"#0b0915",panelRgb:"20, 15, 36",mood:"#23154a",body:["#4e3d8a","#6a3a5c","#16131f"],muted:"rgba(234, 228, 250, 0.58)",faint:"rgba(234, 228, 250, 0.34)",display:null}},_d="acs";let wu=_d;const Eu=new Set;function Tu(){try{return localStorage.getItem(Su)}catch{return null}}function Jp(){const n=Tu();return zs[n]?n:zs[wu]?wu:_d}function Au(){return zs[Jp()]}function N2(n){return Eu.add(n),()=>Eu.delete(n)}let Cf=!1;function O2(){if(Cf)return;Cf=!0;const n=document.createElement("link");n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&display=swap",document.head.appendChild(n)}function xd(){const n=Jp(),t=zs[n],e=document.documentElement.style;document.documentElement.dataset.theme=n,e.setProperty("--accent",t.accent),e.setProperty("--accent-rgb",t.accentRgb),e.setProperty("--accent-hi",t.accentHi),e.setProperty("--accent-2",t.accent2),e.setProperty("--accent-3",t.accent3),e.setProperty("--bg",t.bg),e.setProperty("--panel-rgb",t.panelRgb),e.setProperty("--mood-idle",t.mood),e.setProperty("--muted",t.muted),e.setProperty("--faint",t.faint),e.setProperty("--body-a",t.body[0]),e.setProperty("--body-b",t.body[1]),e.setProperty("--body-c",t.body[2]),t.display?(O2(),e.setProperty("--f-display",t.display)):e.removeProperty("--f-display");for(const i of Eu)i(t,n);return t}function F2(n){return wu=zs[n]?n:_d,xd()}function Rf(n){try{n&&zs[n]?localStorage.setItem(Su,n):localStorage.removeItem(Su)}catch{}return xd()}const Cu="house3d:kiosk",Ru="house3d-kiosk",k2=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,B2=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function jp(){try{const t=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=t?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:t,root:i}}catch{return{}}}function Pf(n,t){if(!n||n.getElementById(Ru))return!!n;const e=document.createElement("style");return e.id=Ru,e.textContent=t,n.appendChild(e),!0}function Lf(n){n?.getElementById(Ru)?.remove()}const yd=()=>{try{return localStorage.getItem(Cu)==="1"}catch{return!1}};function Qp(){const{main:n,root:t}=jp(),e=Pf(n,k2),i=Pf(t,B2);return e&&i}function t0(){const{main:n,root:t}=jp();Lf(n),Lf(t)}function z2(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function H2(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function G2(){const n=!yd();try{n?localStorage.setItem(Cu,"1"):localStorage.removeItem(Cu)}catch{}return n?(z2(),{on:n,ok:Qp()}):(t0(),H2(),{on:n,ok:!0})}function V2(){if(yd()){let n=0;const t=setInterval(()=>{(Qp()||++n>20)&&clearInterval(t)},250)}window.addEventListener("pagehide",t0)}const sn=(n,...t)=>n.replaceChildren(...t.flat(1/0).filter(e=>e!=null&&e!==!1)),dc="house3d_auto_",W2=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],hc=n=>String(Math.abs(n)).padStart(2,"0"),br=n=>JSON.parse(JSON.stringify(n??null)),Ye=n=>n==null?[]:Array.isArray(n)?n:[n],Ki=n=>String(n||"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase());let _i=null,Ma=null;function Pu(){return _i?Promise.resolve(_i):Ma||(Ma=(async()=>{const n=qe(),t=_=>new Promise(p=>{let g=!1;n.connection.subscribeMessage(w=>{g||(g=!0,p(w))},{type:_}).then(w=>setTimeout(()=>w(),1e3)).catch(()=>p({})),setTimeout(()=>{g||(g=!0,p({}))},5e3)}),e=async _=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:_}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([t("trigger_platforms/subscribe"),t("condition_platforms/subscribe"),e("triggers"),e("conditions"),e("services"),e("title")]),u=_=>l[`component.${_}.title`]||Ki(_),c={...o,...r,...a},h=(_,p,g)=>{const[w,R]=p.split(".");return c[`component.${w}.${_}.${R}.${g}`]},d=Object.entries(i).map(([_,p])=>({key:_,kind:"smart",group:u(_.split(".")[0]),name:h("triggers",_,"name")||Ki(_.split(".")[1]),desc:h("triggers",_,"description")||"",def:p,field:g=>h("triggers",_,`fields.${g}.name`)||Ki(g)})),f=Object.entries(s).map(([_,p])=>({key:_,kind:"smart",group:u(_.split(".")[0]),name:h("conditions",_,"name")||Ki(_.split(".")[1]),desc:h("conditions",_,"description")||"",def:p,field:g=>h("conditions",_,`fields.${g}.name`)||Ki(g)})),m=[];for(const[_,p]of Object.entries(n.services))for(const[g,w]of Object.entries(p)){const R=`${_}.${g}`;m.push({key:R,kind:"service",group:u(_),name:h("services",R,"name")||w.name||Ki(g),desc:h("services",R,"description")||w.description||"",def:w,field:y=>h("services",R,`fields.${y}.name`)||w.fields?.[y]?.name||Ki(y)})}return _i={triggers:d,conditions:f,actions:m,domainName:u},_i})(),Ma)}function Md(){const n=qe(),t=e=>{const i=n.entities?.[e],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(e=>({id:e.entity_id,domain:e.entity_id.split(".")[0],name:e.attributes.friendly_name||e.entity_id,area:t(e.entity_id),dc:e.attributes.device_class||"",unit:e.attributes.unit_of_measurement||""})).sort((e,i)=>(e.area+e.name).localeCompare(i.area+i.name))}const Ya=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function e0(n){const t=Ye(n).filter(Boolean);return t.length?e=>t.some(i=>(!i.domain||Ye(i.domain).includes(e.domain))&&(!i.device_class||Ye(i.device_class).includes(e.dc))):()=>!0}function wr(n,t,{multi:e=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=Md().filter(i);let r=e?Ye(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),u=v("div.au-chips"),c=()=>{sn(u,...(e?r:r?[r]:[]).map(d=>v("span.au-chip",Ya(o.find(f=>f.id===d))||d,v("button",{"aria-label":"Remove",onclick:()=>{r=e?r.filter(f=>f!==d):null,c(),t(r)}},"×")))),a.hidden=!e&&!!r},h=()=>{const d=a.value.trim().toLowerCase(),f=(d?o.filter(m=>`${m.area} ${m.name} ${m.id}`.toLowerCase().includes(d)):o).slice(0,d?10:6);sn(l,...f.map(m=>v("button.au-opt",{onmousedown:_=>_.preventDefault(),onclick:()=>{r=e?[...new Set([...r,m.id])]:m.id,a.value="",sn(l),c(),t(r)}},v("b",m.name),v("small",m.area||m.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>sn(l),150)),c(),v("div.au-picker",u,a,l)}const In=(n,t,e)=>{const i=v("div.disp-seg"),s=()=>sn(i,...n.map(([o,r])=>v(`button.pill${t()===o?".on":""}`,{onclick:()=>{e(o),s()}},r)));return s(),i},es=(n,t,{min:e,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:e,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>t(a.target.value===""?void 0:Number(a.target.value))}),Ls=(n,t,e="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:e,oninput:s=>t(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:e,oninput:s=>t(s.target.value)});function Ka(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const t=String(n).trim().startsWith("-"),[e,i,s]=String(n).replace("-","").split(":").map(Number);return(t?-1:1)*((e||0)*3600+(i||0)*60+(s||0))}const $2=n=>`${n<0?"-":""}${hc(Math.floor(Math.abs(n)/3600))}:${hc(Math.floor(Math.abs(n)%3600/60))}:${hc(Math.abs(n)%60)}`;function ur(n,t,{signed:e=!1}={}){const i=Ka(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>t($2((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",e?In([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,es(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),es(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),es(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function Sr(n,t,e=3){const i=v("textarea.rt-input.au-text.au-json",{rows:e,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){t(void 0),i.classList.remove("bad");return}try{t(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function Za(n,t,e){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",es(t(),e,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return In([[!0,"Yes"],[!1,"No"]],()=>!!t(),e);case"text":case"state":case"theme":case"conversation_agent":return Ls(t(),e,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(t()||"").slice(0,8),oninput:r=>e(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:t()||"",oninput:r=>e(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(t()||"").replace(" ","T").slice(0,16),oninput:r=>e(`${r.target.value.replace("T"," ")}:00`)});case"duration":return ur(t(),e,{signed:o.mode==="offset"});case"select":{const r=Ye(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,Ki(a)]);if(o.multiple){const a=()=>Ye(t()),l=v("div.disp-seg"),u=()=>sn(l,...r.map(([c,h])=>v(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const d=a();e(d.includes(c)?d.filter(f=>f!==c):[...d,c]),u()}},h)));return u(),l}return r.length<=8?In(r,t,e):v("select.rt-input",{onchange:a=>e(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:t()===a},l)))}case"automation_behavior":return o.mode==="condition"?In([["any","Any one of them"],["all","All of them"]],()=>t()||"any",e):In([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>t()||"each",e);case"entity":return wr(t(),e,{multi:!!o.multiple,filter:e0(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Ye(t()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const u=l.target.value;e([1,3,5].map(c=>parseInt(u.slice(c,c+2),16)))}})}case"color_temp":return v("div.au-line",es(t(),e,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Ye(o.unit_of_measurement),a=t()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return t()||e(a),v("div.au-line",In([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,e({...a})}),es(a.value?.number,l=>{a.value={...a.value,number:l},e({...a})},{width:90}),r.length>1?In(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},e({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return Sr(t(),e)}}function X2(n,t,e){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",e(r),a.required?null:v("small"," optional")),Za(a.selector,()=>t[r],l=>{l===void 0||l===""?delete t[r]:t[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,u]of Object.entries(a.fields))s.push([l,u]);continue}a.required||t[r]!==void 0?(t[r]===void 0&&a.default!==void 0&&(t[r]=br(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>t[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},Rt("sliders",13),`More options (${s.length})`);for(const[l,u]of s)r.append(o(l,u));i.append(a,r)}return i}const n0=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],i0=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],s0=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],q2={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function Y2(n,t){const e=n==="trigger"?_i.triggers:n==="condition"?_i.conditions:_i.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?n0:n==="condition"?i0:s0).map(p=>({...p,group:i,kind:"classic"})),...e],r=q2[n].map(p=>o.find(g=>g.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,g)=>p===i?-1:g===i?1:p.localeCompare(g));let l=null;const u=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=v("div.au-groups"),h=v("div.au-cat");let d=null;const f=p=>{d.remove(),t(p)},m=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),_=()=>{const p=u.value.trim().toLowerCase();sn(c,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,_()}},"Popular"),a.map(w=>v(`button.pill${l===w?".on":""}`,{onclick:()=>{l=w,u.value="",_()}},w)));const g=p?o.filter(w=>`${w.name} ${w.desc} ${w.group} ${w.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(w=>w.group===l):r;sn(h,g.length?g.map(m):v("div.au-note","Nothing found"))};u.addEventListener("input",_),d=v("div.au-overlay",{onclick:p=>{p.target===d&&d.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>d.remove()},Rt("close",15))),u,c,h)),_(),document.body.append(d),u.focus()}function K2(n,t){if(t.kind==="classic")return t.make();const e={};for(const[s,o]of Object.entries(t.def.fields||{}))o.required&&o.default!==void 0&&(e[s]=br(o.default));if(n==="action"){const s={action:t.key};return t.def.target&&(s.target={entity_id:[]}),Object.keys(e).length&&(s.data=e),s}const i={[n]:t.key};return t.def.target&&(i.target={entity_id:[]}),i.options=e,i}function Z2(n,t){if(n==="action"){const o=t.action||t.service;if(o){const l=_i.actions.find(u=>u.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in t)||(t.condition?"condition":"");return{title:s0.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const e=t[n]||t.platform,i=(n==="trigger"?_i.triggers:_i.conditions).find(o=>o.key===e);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&e==="state"&&Ye(t.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?n0:i0).find(o=>o.key===e)?.name||Ki(e),sub:"Classic",classic:e}}const ba=new WeakSet,J2=n=>{const t=Ye(n.target?.entity_id??n.entity_id);if(!t.length)return"";const e=qe()?.states||{},i=s=>e[s]?.attributes?.friendly_name||s;return t.length===1?i(t[0]):`${i(t[0])} +${t.length-1}`};function mi(n,t){const e=v("div.au-steps"),i=(o,r)=>{const a=Z2(n,o),l=o.enabled===!1,u=ba.has(o),c=J2(o),h=()=>{u?ba.delete(o):ba.add(o),s()};return v(`div.au-step${l?".off":""}${u?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:u?"Open":"Fold",onclick:h},Rt(u?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{t.splice(r-1,0,t.splice(r,1)[0]),s()}},Rt("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},Rt(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{t.splice(r+1,0,br(o)),s()}},Rt("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{t.splice(r,1),s(),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},Rt("close",13)))),u?null:o0(n,o,a))};function s(){sn(e,t.map(i),v("button.pill.au-add",{onclick:async()=>{await Pu(),Y2(n,o=>{t.forEach(a=>ba.add(a));const r=K2(n,o);t.push(r),s(),requestAnimationFrame(()=>e.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},Rt("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),e}function j2(n,t){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),wr(Ye(n.target.entity_id),e=>{n.target.entity_id=e},{multi:!0,filter:e0(t?.entity),placeholder:"Add devices… (search by room or name)"}))}const Ja=(n,t)=>{if(t){for(const e of Object.keys(n))delete n[e];Object.assign(n,t)}};function o0(n,t,e){if(e.it){const i=n==="action"?t.data||={}:t.options||={};return v("div.au-fields",e.it.def.target?j2(t,e.it.def.target):null,X2(e.it.def.fields,i,e.it.field))}if(n==="trigger")switch(e.classic){case"time":return v("div.au-field",v("label","At"),Za({time:{}},()=>t.at,i=>{t.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),In([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>t.hours==="/1"?"hour":t.minutes,i=>{i==="hour"?(t.hours="/1",t.minutes=0):(delete t.hours,t.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),wr(Ye(t.entity_id),i=>{t.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),Ls(t.from,i=>{i?t.from=i:delete t.from},"any"),v("span","To"),Ls(t.to,i=>{i?t.to=i:delete t.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),ur(t.for,i=>{Ka(i)?t.for=i:delete t.for})));case"numeric_state":return r0(t);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),Ls(Ye(t.command).join(`
`),i=>{t.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return In([["start","Starts"],["shutdown","Shuts down"]],()=>t.event,i=>{t.event=i});case"template":return v("div.au-field",v("label","Template"),Ls(t.value_template,i=>{t.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return Sr(t,i=>Ja(t,i),4)}if(n==="condition"||e.block==="condition")return Q2(t);switch(e.block){case"delay":return v("div.au-field",v("label","Wait for"),ur(t.delay,i=>{t.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),mi("trigger",t.wait_for_trigger=Ye(t.wait_for_trigger)),v("div.au-field",v("label","Give up after"),ur(t.timeout,i=>{Ka(i)?t.timeout=i:delete t.timeout})),v("div.au-field",v("label","If it gives up"),In([[!0,"Carry on"],[!1,"Stop"]],()=>t.continue_on_timeout!==!1,i=>{t.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),mi("condition",t.if=Ye(t.if)),v("div.au-sub","Then"),mi("action",t.then=Ye(t.then)),v("div.au-sub","Else (optional)"),mi("action",t.else=Ye(t.else)));case"repeat":{const i=t.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>sn(o,s()==="count"?v("div.au-line",v("span","Times"),es(i.count,a=>{i.count=a||1},{min:1,width:70})):mi("condition",i[s()]=Ye(i[s()])));return r(),v("div.au-fields",In([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),mi("action",i.sequence=Ye(i.sequence)))}case"parallel":return mi("action",t.parallel=Ye(t.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),Ls(t.stop,i=>{t.stop=i}));default:return Sr(t,i=>Ja(t,i),4)}}function r0(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),wr(Ye(n.entity_id),t=>{n.entity_id=t},{multi:!0,filter:t=>["sensor","number","input_number","climate"].includes(t.domain)})),v("div.au-line",v("span","Above"),es(n.above,t=>{t===void 0?delete n.above:n.above=t}),v("span","Below"),es(n.below,t=>{t===void 0?delete n.below:n.below=t})))}function Q2(n){const t=n.condition;if(t==="state"&&Ye(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(t==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),wr(Ye(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),In([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),ur(n.for,i=>{Ka(i)?n.for=i:delete n.for})));if(t==="numeric_state")return r0(n);if(t==="time"){const i=()=>Ye(n.weekday),s=v("div.disp-seg"),o=()=>sn(s,...W2.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(u=>u!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),Za({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),Za({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(t==="and"||t==="or"||t==="not")return mi("condition",n.conditions=Ye(n.conditions));if(t==="template")return v("div.au-field",v("label","Template"),Ls(n.value_template,i=>{n.value_template=i},"",!0));if(t==="sun")return v("div.au-line",v("span","After"),In([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),In([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const e=_i.conditions.find(i=>i.key===t);return e?o0("condition",n,{it:e}):Sr(n,i=>Ja(n,i),4)}function tw(){const n=Md(),t=n.filter(l=>l.domain==="light"),e=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(qe()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=t.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=e&&(t.find(l=>l.area&&l.area===e.area)||t[0]);return[t[0]&&{title:`Tell me when ${Ya(t[0])} turns on`,cfg:{alias:`${t[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[t[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${Ya(t[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${e.area||e.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[e.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},t.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}}]}},t.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const a0=()=>Object.keys(qe()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function ew(n){const t=qe(),e=a0();if(!e)throw new Error("no-ai");const i=Md().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${Ya(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(t.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await t.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:e},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function nw(n,t){const e=qe();if(!e?.callApi||!e.user?.is_admin){sn(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}Pu();function i(){sn(t.headSlot);const o=Object.values(e.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(dc)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(dc)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),u=v("button.pill.primary",{onclick:()=>h()},Rt("sparkles",14),"Make it"),c=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){t.toast("Write your idea first");return}if(!a0()){sn(c,Rt("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}u.disabled=!0,sn(c,Rt("spinner",14),v("span","Thinking…"));try{const m=await ew(f);sn(c),t.toast("Here is a draft: check it, then Save"),s(m,null)}catch(m){sn(c,Rt("alert",14),v("span",`The AI could not make it: ${m?.message||m}. Try saying it differently, or build it below.`))}finally{u.disabled=!1}}const d=(f,m)=>{const _=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",Rt("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",_?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{e.callService("automation","trigger",{entity_id:f.entity_id}),t.toast("Running")}},Rt("play",15)),v(`button.round${_?".on":""}`,{title:_?"Turn off":"Turn on",onclick:async()=>{await e.callService("automation",_?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},Rt("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await e.callApi("GET",`config/automation/config/${p}`),p)}catch{t.toast("This one is in YAML: edit it in Home Assistant")}}},Rt("pencil",15)):null,m?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await e.callApi("DELETE",`config/automation/config/${p}`),t.toast("Deleted"),setTimeout(i,600))}},Rt("trash",15)):null)};sn(n,v("div.au-ai",l,v("div.au-ai-row",u,v("button.pill",{onclick:()=>s(null,null)},Rt("plus",14),"Build step by step"))),c,v("div.field-label",v("span","Ideas")),v("div.au-ideas",tw().map(f=>v("button.au-idea-btn",{onclick:()=>s(br(f.cfg),null)},Rt("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>d(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>d(f,!1))):null)}async function s(o,r){sn(n,v("div.au-note",Rt("spinner",14)," Loading Home Assistant’s triggers and actions…")),await Pu();const a=o?br(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Ye(a.triggers??a.trigger),delete a.trigger,a.conditions=Ye(a.conditions??a.condition),delete a.condition,a.actions=Ye(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),u=v("div.au-editor");let c=!1;const h=()=>{if(c){sn(u,Sr(a,R=>Ja(a,R),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),m=v("div.field-label.au-sec",v("span","2 · And if (optional)")),_=v("div.field-label.au-sec",v("span","3 · Then do")),p=R=>R.scrollIntoView({block:"start",behavior:"smooth"}),g=v("div.au-jump"),w=()=>sn(g,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(m)},"And if"),v("button.pill",{onclick:()=>p(_)},"Then do"));w(),u.addEventListener("au-changed",w),sn(u,g,f,mi("trigger",a.triggers),m,mi("condition",a.conditions),_,mi("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),In([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,R=>{a.mode=R}))};async function d(){if(!String(a.alias||"").trim()){t.toast("Give it a name"),l.focus();return}if(!a.triggers.length){t.toast("Add at least one trigger (When)");return}if(!a.actions.length){t.toast("Add at least one action (Then do)");return}const f=await e.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),m=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(m){t.toast(`Check “${m==="triggers"?"When":m==="conditions"?"And if":"Then do"}”: ${f[m].error}`);return}const _=r||`${dc}${Date.now().toString(36)}`;try{await e.callApi("POST",`config/automation/config/${_}`,{...a,id:_,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),t.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){t.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}sn(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),In([[!1,"Simple"],[!0,"JSON"]],()=>c,f=>{c=f,h()})),u,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:d},Rt("check",15),"Save"))),sn(t.headSlot,v("button.pill.primary.rt-save-top",{onclick:d},Rt("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&u.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const fc=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),iw=["sun","moon","bed","sofa","film","utensils","door","sparkles"],Lu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],sw=[-60,-30,-15,0,15,30,60],ow=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function l0(n){if(!n||n.kind==="none")return"Button only";const t=!n.days||n.days.length===7?"every day":Lu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${t}`;const e=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${e} · ${t}`}function rw(n,t){const e={};for(const[i,s]of Object.entries(n)){const o=t.lightCfg.get(i),r=o&&Kn(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?e[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?e[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:e[r]={state:s.on?"on":"off"}}return e}function aw(n){if(!n||n.kind==="none")return null;const t=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,e=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:t(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[e],conditions:i}}async function Df(n,t,{remove:e=!1}={}){const i=qe();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(e)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=rw(n.lights,t);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=aw(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${l0(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function If(){return structuredClone(await Kf()||await ku())}function lw(n,t,e,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=e.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const u=v("div.disp-seg.rt-tabs"),c=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([R,y])=>v(`button.pill${l===R?".on":""}`,{onclick:()=>{l=R,c(),h()}},y))),h=()=>l==="autos"?nw(s,{toast:e.toast,headSlot:r}):p(),d=[a,u,s],f=n.lights.filter(R=>!R.dumb&&!(R.plate&&!Kn(R))),m=new Map(n.rooms.map(R=>[R.id,R.name])),_=new Map;for(const R of f)_.has(R.room)||_.set(R.room,[]),_.get(R.room).push(R);function p(){r.replaceChildren();const R=n.scenes;fc(s,v("button.pill.primary.rt-new",{onclick:()=>{g(null)}},Rt("plus",15),"New scene"),R.length?v("div.rt-list",R.map(y=>v("div.rt-row",v("span.rt-ic",Rt(y.icon,18)),v("div.rt-txt",v("b",y.name),v("small",y.routine?l0(y.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{t.applyScene(y.id),e.toast(`${y.name} on`)}},Rt("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>g(y)},Rt("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>w(y)},Rt("trash",15))))):null,v("div.sheet-note",Rt("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function g(R){const y=R?structuredClone({...R,routine:R.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},C=y.routine.when;C.days||=Lu.map(([N])=>N),C.at||="22:30",C.offset??=0;const L=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:y.name,oninput:N=>{y.name=N.target.value}}),k=v("div.disp-seg"),S=()=>k.replaceChildren(...iw.map(N=>v(`button.pill.rt-icon${y.icon===N?".on":""}`,{onclick:()=>{y.icon=N,S()}},Rt(N,16)))),x=v("div.rt-devices"),M=()=>x.replaceChildren(...[..._].map(([N,b])=>v("div.rt-room",v("div.rt-room-head",v("b",m.get(N)||N),v("button.pill",{onclick:()=>{for(const I of b)y.lights[I.id]={on:!0,...I.capabilities.includes("brightness")?{brightness:1}:{}};M()}},"All on"),v("button.pill",{onclick:()=>{for(const I of b)y.lights[I.id]={on:!1};M()}},"All off"),v("button.pill",{onclick:()=>{for(const I of b)delete y.lights[I.id];M()}},"Not in scene")),b.map(I=>{const P=y.lights[I.id],j=P?P.on?"on":"off":"skip",at=xt=>{xt==="skip"?delete y.lights[I.id]:xt==="off"?y.lights[I.id]={on:!1}:y.lights[I.id]={on:!0,...I.capabilities.includes("brightness")?{brightness:P?.brightness??1}:{}},M()},dt=j==="on"&&I.capabilities.includes("brightness")?sr({min:5,max:100,step:1,value:Math.round((P.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:xt=>{y.lights[I.id].brightness=xt/100}}).el:null;return v(`div.rt-dev${j!=="skip"?".picked":""}`,{"data-id":I.id},v("div.rt-dev-top",v("span.rt-dev-ic",Rt(I.type,15)),v("span.rt-dev-name",I.name,Kn(I)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([xt,Ot])=>v(`button.pill${j===xt?".on":""}`,{onclick:()=>at(xt)},Ot)))),dt)})))),F=v("div.disp-seg"),O=v("div.rt-when"),W=()=>{F.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([b,I])=>v(`button.pill${C.kind===b?".on":""}`,{onclick:()=>{C.kind=b,W()}},I)));const N=v("div.disp-seg",Lu.map(([b,I])=>v(`button.pill${C.days.includes(b)?".on":""}`,{onclick:()=>{C.days=C.days.includes(b)?C.days.filter(P=>P!==b):[...C.days,b],C.days.length||(C.days=[b]),W()}},I)));fc(O,C.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:C.at,oninput:b=>{C.at=b.target.value||"22:30"}}):null,C.kind==="sunset"||C.kind==="sunrise"?v("div.disp-seg",sw.map(b=>v(`button.pill${C.offset===b?".on":""}`,{onclick:()=>{C.offset=b,W()}},b===0?"On time":`${b>0?"+":"−"}${Math.abs(b)} min`))):null,C.kind!=="none"?v("div.field-label",v("span","Days")):null,C.kind!=="none"?N:null)},V=new Set(f.map(N=>N.id)),U=t.on(N=>{if(!x.isConnected){U();return}if(N.type!=="light"||!V.has(N.id))return;const b=f.find(j=>j.id===N.id),I=t.state.lights[N.id];y.lights[N.id]=I.on?{on:!0,...b.capabilities.includes("brightness")&&I.brightness!=null?{brightness:I.brightness}:{}}:{on:!1},M();const P=x.querySelector(`[data-id="${CSS.escape(N.id)}"]`);P&&(P.scrollIntoView({block:"nearest",behavior:"smooth"}),P.classList.add("flash"),setTimeout(()=>P.classList.remove("flash"),900))}),z=v("button.pill.primary",{onclick:()=>T()},Rt("check",15),"Save");async function T(){if(!y.name.trim()){e.toast("Give the scene a name"),L.focus();return}if(!Object.keys(y.lights).length){e.toast("Pick at least one light (On or Off)");return}z.disabled=!0;try{const N=await If();N.scenes||=[],y.name=y.name.trim(),y.id||=`${ow(y.name)}_${Math.random().toString(36).slice(2,6)}`;const b={id:y.id,name:y.name,icon:y.icon,lights:y.lights,routine:{when:{...C}}};C.kind==="none"&&(b.routine.when={kind:"none"});const I=N.scenes.findIndex(j=>j.id===y.id);I>=0?N.scenes[I]={...N.scenes[I],...b}:N.scenes.push(b);const P=await Df(b,t);await wc(N),e.toast(P.skipped?"Saved in House 3D (Home Assistant automations need an admin)":P.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${P.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(N){z.disabled=!1,e.toast(`Could not save: ${N?.message||N}`)}}fc(s,v("div.field-label",v("span","Name")),L,v("div.field-label",v("span","Icon")),k,v("div.field-label",v("span","Lights")),v("div.rt-tip",Rt("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{y.lights={};for(const N of f){const b=t.state.lights[N.id];b?.on&&(y.lights[N.id]={on:!0,...N.capabilities.includes("brightness")&&b.brightness!=null?{brightness:b.brightness}:{}})}M(),e.toast(Object.keys(y.lights).length?`${Object.keys(y.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const N of f)y.lights[N.id]={on:!1};M()}},"Everything off"),v("button.pill",{onclick:()=>{y.lights={},M()}},"Clear")),x,v("div.field-label",v("span","When")),F,O,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),z)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>T()},Rt("check",15),"Save")),S(),M(),W(),L.focus()}async function w(R){if(confirm(`Delete “${R.name}”? Its Home Assistant scene and automation go too.`))try{const y=await If();y.scenes=(y.scenes||[]).filter(C=>C.id!==R.id),await Df(R,t,{remove:!0}),await wc(y),e.toast(`${R.name} deleted`),setTimeout(()=>location.reload(),700)}catch(y){e.toast(`Could not delete: ${y?.message||y}`)}}return c(),h(),{nodes:d,update(){}}}const pc={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},cw={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},uw={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},Uf=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],dw="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",Nf="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",hw="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",jo=new Zt("#17274f"),fw=["curtain","shutter","car","evCharger","bike"],pw=n=>!n.device&&!n.plate&&!fw.includes(n.type),Ps=new Zt,mc=n=>`#${n.getHexString()}`;function gc(n,t){if(n.type==="bike"||n.type==="car")return t.on?"Charging":"Not charging";if(n.type==="evCharger")return t.on?"Charging":"Idle";if(n.cover)return t.on?n.capabilities.includes("brightness")?`Open ${Math.round(t.brightness*100)}%`:"Open":"Closed";if(!t.on)return"Off";if(n.type==="ceilingFan"){const e=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return e&&i?"On · light and fan":e?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(t.brightness*100)}%`:"On"}function mw(n,t){const e=zn((n-t.min)/(t.max-t.min),0,1);return Ps.set("#1c4fc0").lerp(new Zt("#8a3d12"),e).clone()}function gw(n,t,e,{onFocus:i,onMenu:s,onSunMode:o=null}){jo.set(Au().mood);const{state:r}=e,a={room:"all",sheet:null,level:t.levels[0].id};let l=null;const u=new Map(t.rooms.map(B=>[B.id,B.name])),c=t.lights.filter(B=>!B.plate&&!B.dumb&&!B.device);let h=new Map,d=new Map;const f=[];function m(B,$){const ht=B.members.filter(Ut=>e.lightCfg.get(Ut)?.critical);if(!ht.length){g.toggle(B,$);return}for(const Ut of B.members)ht.includes(Ut)||e.setLight(Ut,{on:$});Qt(`${B.name}: left ${ht.map(Ut=>e.lightCfg.get(Ut).name).join(", ")} as it is (critical)`)}let _=0;const p=B=>(B?.link?.id||"").startsWith("media_player.");let g=null,w=new Map;const R=new Map(t.rooms.map(B=>[B.id,B.level])),y=t.levels.length>1,C=v("canvas",{tabindex:-1}),L=v("div.tooltip"),k=v("div.home-sub"),S=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:gt},Rt("power",21,2.2)),x=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(x)},Rt("settings",17)),M=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(M,"scan")},Rt("camera",17)),F=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(F,"kiosk")},Rt(yd()?"minimize":"maximize",17)),O=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>vt({kind:"routines",tab:"autos"})},Rt("wand",17)),W={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},V=v("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function U(B){const[$,ht]=W[B]||W.auto;V.title=ht,V.dataset.mode=B,V.replaceChildren(Rt($,17))}U("auto");const z=v("div.weather",{hidden:!0}),T={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},N={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},b=["N","NE","E","SE","S","SW","W","NW"],I=(B,$=0)=>Number.isFinite(Number(B))?Number(B).toFixed($):null;function P(B){if(!B||t.showWeather===!1){z.hidden=!0;return}z.hidden=!1;const $=I(B.temperature),ht=I(B.windSpeed),Ut=Number.isFinite(Number(B.windBearing))?b[Math.round(Number(B.windBearing)/45)%8]:"",wt=Rt("wxArrow",12,2.2);Ut&&(wt.style.transform=`rotate(${(Number(B.windBearing)+180)%360}deg)`);const Mt=(t.city||B.city||"").trim(),Ct=[Mt?v("span.wx-city",{title:"City"},Rt("pin",13),Mt):null,v("span.wx-now",Rt(T[B.condition]||"wxCloud",17),v("b",$!=null?`${$}°`:"–"),v("span.wx-cond",N[B.condition]||B.condition)),ht!=null?v("span.wx-item",{title:"Wind"},Rt("wind",14),`${ht} ${B.windUnit}`,Ut?v("span.wx-dir",wt,Ut):null):null,I(B.humidity)!=null?v("span.wx-item",{title:"Humidity"},Rt("dry",14),`${I(B.humidity)}%`):null].filter(Boolean);z.replaceChildren(...Ct),z.classList.toggle("stale",!!B.stale),z.title=B.stale?`Weather service not answering. Last reading ${new Date(B.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:B.name?`Weather: ${B.name}`:"Weather"}const j=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(j,"layout")},Rt("split",17)),at=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(at,"agent")},Rt("sparkles",13,2.2),v("span","AI")),dt=v("div.scenes"),xt=v("div.groups");xt.style.display="none";const Ot=v("div.rooms"),K=v("span.title"),tt=v("div.grid"),Et=v("section.panel",dt,xt,Ot,v("div.list-head",K,v("button.pill",{onclick:()=>pt(!0)},"All on"),v("button.pill",{onclick:()=>pt(!1)},"All off")),v("div.devices",tt));t.hideRoomList&&Et.classList.add("no-list");const Yt=v("section.sheet.hidden");Yt.inert=!0;const Pt=v("div.panel-toast");function Qt(B,$=null){Pt.replaceChildren(...$?[v("span.toast-ai",Rt("sparkles",13,2.2),$),v("span",B)]:[B]),Pt.classList.toggle("ai",!!$),Pt.classList.add("show"),clearTimeout(Pt.timer),Pt.timer=setTimeout(()=>Pt.classList.remove("show"),3200)}const pe=v("div.confirm.hidden"),ae=v("div.ring.hidden"),ve=new Map,Le=v("div.floors",{role:"group","aria-label":"Floors",hidden:!y},t.levels.map(B=>{const $=v("span.count.zero","0"),ht=v("button.floor",{"aria-label":B.name,onclick:()=>{mt(B.id)}},v("span",B.name),$);return ve.set(B.id,{b:ht,count:$}),ht})),be=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},Rt("fit",15,2)),Me=v("div.card-clip",v("div.stage",C,Le,be),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>X()},Rt("home",17)),v("div",v("div.home-name",t.name),k)),at,F,j,M,V,O,x,S),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),z,L,Et,Yt,Pt,pe,ae),De=v("div.card.booting",v("div.notch"),Me);n.replaceChildren(De);const cn=new Map;for(const B of t.scenes){const $=v("button.scene",{onclick:()=>{e.applyScene(B.id)}},Rt(B.icon,19),B.name);cn.set(B.id,$),dt.append($)}dt.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{vt({kind:"routines"})}},Rt("plus",19),"New"));const Ve="house3d:room",Je=120*1e3,et=()=>{try{return localStorage.getItem(Ve)||null}catch{return null}},Qe=B=>{try{B?localStorage.setItem(Ve,B):localStorage.removeItem(Ve)}catch{}};let Ie=Date.now();for(const B of["pointerdown","keydown","wheel"])n.addEventListener(B,()=>{Ie=Date.now()},{capture:!0,passive:!0});function X(){a.sheet&&ne(),a.room!=="all"&&lt("all"),l?.resetView()}function A(){const B=et();B&&st.has(B)&&a.room!==B&&lt(B)}setInterval(()=>{!a.sheet&&et()&&Date.now()-Ie>Je&&A()},15e3);const st=new Map;for(const B of[{id:"all",name:"All"},...t.rooms.filter($=>!$.hidden&&$.active!==!1)]){const $=v("span.count.zero","0"),ht=v("button.room",{onclick:()=>{lt(B.id)}},B.name,$);st.set(B.id,{b:ht,count:$}),Ot.append(ht)}function lt(B){B!=="all"&&!st.has(B)||(a.room===B&&(B="all"),a.room=B,Nt(),Nn(),st.get(B).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(B==="all"?null:{kind:"room",id:B}))}function mt(B){a.room!=="all"&&R.get(a.room)!==B&&(a.room="all",Nt()),l?.setLevel(B),Dt(B)}function Dt(B){a.level!==B&&(a.level=B,y&&a.room==="all"&&Nt(),Nn())}function Bt(B){return a.room==="all"||B.room===a.room}function pt(B){if(a.room==="all"){e.setAllLights(B);return}for(const $ of c)$.room===a.room&&!$.critical&&e.setLight($.id,{on:B})}function gt(){if(Object.values(r.lights).some($=>$.on)||Object.values(r.acs).some($=>$.on)){e.setAllLights(!1);for(const $ of Object.keys(r.acs))e.acCfg.get($).critical||e.setAC($,{on:!1})}else e.setAllLights(!0)}const It=new Map;function se(B){const $=B.capabilities.includes("brightness"),ht=()=>B.capabilities.length>0||p(B)||h.has(B.id),Ut=v("div.tile-sub"),wt=Xn?null:v("button.tile-more",{"aria-label":`${B.name} settings`,onclick:H=>{H.stopPropagation(),vt({kind:"light",id:B.id})}},Rt("sliders",15)),Mt=v(`div.tile${$?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":B.name},v("div.bubble",Rt(B.plate||B.device||B.capabilities.length?B.type:"plug",19)),v("div.tile-text",v("div.tile-name",B.name),Ut),B.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Rt("lock",14,2.2)):null,wt,v("div.tile-level"));let Ct=null;Mt.addEventListener("pointerdown",H=>{if(H.target.closest(".tile-more")||H.button!==0)return;Mt.setPointerCapture(H.pointerId);const Q=r.lights[B.id];Ct={x:H.clientX,y:H.clientY,start:Q.on?Q.brightness:0,moved:!1,step:null},Mt.classList.add("pressed"),Xn&&ht()&&(Ct.hold=setTimeout(()=>{!Ct||Ct.moved||(Ct=null,Mt.classList.remove("pressed"),vt({kind:"light",id:B.id}))},420))}),Mt.addEventListener("pointermove",H=>{if(!Ct)return;const Q=H.clientX-Ct.x;if(Math.hypot(Q,H.clientY-Ct.y)>8&&clearTimeout(Ct.hold),!Ct.moved&&$&&Math.abs(Q)>6&&Math.abs(Q)>Math.abs(H.clientY-Ct.y)&&(Ct.moved=!0,Mt.classList.add("dragging")),Ct.moved){const Z=zn(Ct.start+Q/Mt.clientWidth,0,1),J=Math.round(Z*20);J!==Ct.step&&(Ct.step,Ct.step=J),e.setLight(B.id,Z<.04?{on:!1}:{on:!0,brightness:Z})}});const E=H=>{if(!Ct)return;const Q=!Ct.moved&&H.type==="pointerup";clearTimeout(Ct.hold),Ct=null,Mt.classList.remove("pressed","dragging"),Q&&ee(B.id)};return Mt.addEventListener("pointerup",E),Mt.addEventListener("pointercancel",E),Mt.addEventListener("keydown",H=>{(H.key===" "||H.key==="Enter")&&(H.preventDefault(),ee(B.id))}),{el:Mt,cfg:B,kind:"light",update(){const H=r.lights[B.id];Mt.classList.toggle("on",H.on),Mt.style.setProperty("--c",mc(Ia(H,Ps))),Mt.style.setProperty("--level",H.on?String(H.brightness):"0");const Q=d.get(B.id),Z=Q?`${gc(B,H)} · off in ${Fp(Q.left)}`:gc(B,H);Ut.textContent=a.room==="all"&&!Xn?`${Z} · ${u.get(B.room)}`:Z,Mt.classList.toggle("timing",!!Q),wt&&(wt.hidden=!ht())}}}function Gt(B){const $=v("div.tile-sub"),ht=v("div.value"),Ut=v("div.bubble"),wt=E=>H=>{H.stopPropagation();const Q=r.acs[B.id];e.setAC(B.id,{on:!0,target:Q.target+E})},Mt=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":B.name,onclick:()=>vt({kind:"ac",id:B.id})},Ut,v("div.tile-text",v("div.tile-name",B.name),$),B.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Rt("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:wt(-1)},Rt("minus",15,2.2)),ht,v("button",{"aria-label":"Warmer",onclick:wt(1)},Rt("plus",15,2.2))),v("button.mini-power",{"aria-label":`${B.name} power`,onclick:E=>{E.stopPropagation();const H=!r.acs[B.id].on;ft(B,H,()=>{e.setAC(B.id,{on:H})})}},Rt("power",16,2.2)));Mt.addEventListener("keydown",E=>{E.key==="Enter"&&vt({kind:"ac",id:B.id})});let Ct=null;return{el:Mt,cfg:B,kind:"ac",update(){const E=r.acs[B.id];Mt.classList.toggle("on",E.on),Mt.classList.toggle("idle",E.on&&E.idle),Mt.style.setProperty("--c",Bn[E.mode]),Ct!==E.mode&&(Ut.replaceChildren(Rt(B.type==="thermostat"?"thermo":E.mode,19)),Ct=E.mode),ht.textContent=`${E.target}°`,$.textContent=`${E.on?E.idle?"Idle":pc[E.mode]:"Off"} · Room ${E.roomTemp.toFixed(Xn?0:1)}°`}}}for(const B of t.acs)It.set(B.id,Gt(B));const Ft=new Set(t.lights.filter(B=>Kn(B)).map(B=>B.id)),ie=new Set(t.lights.filter(B=>B.plate).map(B=>B.id)),ce=B=>B.plate?Ft.has(B.id):B.dumb?Ft.has(B.poweredBy)&&ie.has(B.poweredBy):!0;for(const B of t.lights)ce(B)&&It.set(B.id,se(B));function ee(B){const $=e.lightCfg.get(B);ft($,!r.lights[B].on,()=>{l?.lights.get(B)?.bump(),e.toggleLight(B)})}const it=B=>["tv","soundbar"].includes(B?.type)||(B?.link?.id||"").startsWith("media_player."),Vt=(B,$)=>B?.confirm===!0||it(B)&&B?.confirm!==!1||!$&&B?.confirmOff===!0;function ft(B,$,ht){if(!Vt(B,$)){ht();return}const Ut=()=>{pe.classList.add("hidden"),pe.replaceChildren()};pe.replaceChildren(v("div.confirm-box",v("div.confirm-title",`Turn ${B.name} ${$?"on":"off"}?`),v("div.confirm-actions",v("button.pill",{onclick:Ut},"Cancel"),v("button.pill.primary",{onclick:()=>{Ut(),ht()}},$?"Turn on":"Turn off")))),pe.classList.remove("hidden"),pe.onclick=wt=>{wt.target===pe&&Ut()}}function Nt(){const B=[];let $=0;const ht=wt=>{wt.el.style.setProperty("--i",$++),B.push(wt.el)},Ut=[...t.levels].sort((wt,Mt)=>(Mt.id===a.level)-(wt.id===a.level));for(const wt of Ut){const Mt=B.length;for(const Ct of t.rooms){if(Ct.level!==wt.id||a.room!=="all"&&Ct.id!==a.room)continue;const E=[...It.values()].filter(H=>H.cfg.room===Ct.id);E.length&&(a.room==="all"&&B.push(v("div.group-label",Ct.name)),E.filter(H=>H.kind==="ac").forEach(ht),E.filter(H=>H.kind==="light").forEach(ht))}y&&a.room==="all"&&B.length>Mt&&B.splice(Mt,0,v("div.level-label",wt.name))}B.length?Xn&&t.lights.some(wt=>wt.capabilities.length&&Bt(wt))&&B.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):B.push(v("div.group-label","No devices in this room yet")),tt.replaceChildren(...B),tt.parentElement.scrollTop=0}let Wt=null;function vt(B){a.sheet=B,B.kind==="group"&&g?.show(w.get(B.id),!0),Wt=B.kind==="routines"?lw(t,e,{sheetHead:te,toast:Qt,close:ne},{tab:B.tab||"scenes"}):B.kind==="display"?un():B.kind==="ac"?Be(B.id):B.kind==="group"?ni(B.id):p(e.lightCfg.get(B.id))?Mi(B.id):zi(B.id),clearInterval(_),Wt.live&&(_=setInterval(()=>Wt?.update(),1e3)),Yt.replaceChildren(...Wt.nodes),Et.classList.add("hidden"),Yt.classList.remove("hidden"),document.documentElement.classList.add("sheet-open"),Et.inert=!0,Yt.inert=!1,De.classList.add("detail"),Hi(),B.kind!=="display"&&B.kind!=="routines"&&i(B.kind==="ac"?B:{kind:"room",id:e.lightCfg.get(B.kind==="group"?w.get(B.id).members[0]:B.id).room}),Nn()}function ne(){return a.sheet?(clearInterval(_),a.sheet.kind==="group"&&g?.show(w.get(a.sheet.id),!1),a.sheet=null,Wt=null,Yt.classList.add("hidden"),document.documentElement.classList.remove("sheet-open"),Et.classList.remove("hidden"),Et.inert=!1,Yt.inert=!0,De.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),Nn(),!0):!1}function te(B,$,ht){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:ne},Rt("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",B),$),ht)}function Oe(B){const $=v("span.num"),ht=v("div.big",$,v("small",B));let Ut=null;return{el:ht,set(wt,Mt){ht.classList.toggle("off",Mt),wt!==Ut&&(Ut!==null&&($.classList.remove("tick-up","tick-down"),$.offsetWidth,$.classList.add(wt>Ut?"tick-up":"tick-down")),$.textContent=wt,Ut=wt)}}}function Be(B){const $=e.acCfg.get(B),ht=()=>r.acs[B],Ut=bt=>e.setAC(B,bt),wt=e.acCfg.get(B),Mt=v("div.sheet-sub"),Ct=v("button.round.power",{"aria-label":"Power",onclick:()=>{const bt=!ht().on;ft(wt,bt,()=>{Ut({on:bt})})}},Rt("power",21,2.2)),E=Oe("°C"),H=v("button.toggle-chip",{onclick:()=>{Ut({eco:!ht().eco})}},Rt("leaf",17),"Eco Mode",v("span.switch")),Q=sr({min:$.min,max:$.max,value:ht().target,gradient:dw,labels:[`${$.min}°`,`${$.max}°`],onInput:bt=>Ut({on:!0,target:bt})}),Z=()=>e.acFeatures(B),J=(bt,kt,he,Pe,Xt)=>{const ue=v("div.option-value");let de=v("span");const ut=v("button.option",{onclick:()=>{ut.classList.add("open"),xb(Me,ut,Pe().map(St=>({label:he[St],selected:ht()[bt]===St,icon:ht()[bt]===St?Rt("check",16,2.4):null,action:()=>{Ut(bt==="mode"?{on:!0,mode:St}:{[bt]:St})}})),{onClose:()=>ut.classList.remove("open")})}},de,v("span.corner",Rt("down",15,2.2)),v("div.option-label",kt),ue);let Jt=null;return{el:ut,update(){ue.textContent=he[ht()[bt]];const St=Xt||ht().mode;if(Jt!==St){const Re=Rt(St,24,1.6);de.replaceWith(Re),de=Re,Jt=St}}}},_t=J("mode","Mode",pc,()=>Z().modes,null),Tt=J("fan",Xn?"Fan":"Fan speed",cw,()=>Z().fans,"fan"),At=J("swing","Airflow",uw,()=>j0,"wind"),Lt=v("div.option-value"),zt=v("button.option",{onclick:()=>{Ut({sleep:!ht().sleep})}},Rt("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),Lt),le=v("div.options",_t.el,Tt.el,zt,At.el);return{nodes:[te($.name,Mt,Ct),v("div.readout",E.el,H),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{Ut({on:!0,target:ht().target-1})}},Rt("minus",18,2.2)),Q.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{Ut({on:!0,target:ht().target+1})}},Rt("plus",18,2.2))),le],update(){const bt=ht(),kt=Z(),he=[[_t.el,kt.modes.length>0],[Tt.el,kt.fans.length>0],[zt,kt.sleep],[At.el,kt.swing]];for(const[Pe,Xt]of he)Pe.hidden=!Xt;H.hidden=!kt.eco,le.style.gridTemplateColumns=`repeat(${he.filter(([,Pe])=>Pe).length||1}, 1fr)`,Ct.classList.toggle("on",bt.on),Mt.replaceChildren(Rt("thermo",14),"Room ",v("b",`${bt.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:bt.on?Bn[bt.mode]:"rgba(255,255,255,.25)",boxShadow:bt.on&&!bt.idle?`0 0 8px ${Bn[bt.mode]}`:"none"}})),E.set(bt.target,!bt.on),Q.set(bt.target),H.classList.toggle("on",bt.eco),_t.update(),Tt.update(),At.update(),zt.classList.toggle("active",bt.sleep),Lt.textContent=bt.sleep?"On":"Off"}}}function un(){const B=v("div.sheet-sub"),$=()=>l?l.graphics:ti();let ht=null;const Ut=ut=>{bu(ut),qa(),l?.setGraphics(ut)&&Qt("This one takes effect after a refresh (button below)"),de.update()},wt=(ut,Jt,St)=>{const Re=v("div.disp-seg");return{el:Re,draw:()=>Re.replaceChildren(...ut.map(([we,Ee])=>v(`button.pill${Jt()===we?".on":""}`,{onclick:()=>{St(we)}},Ee)))}},Mt=(()=>{const ut=v("button.disp-toggle",{onclick:()=>{Ut({maxFps:($().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:ut,draw:()=>ut.classList.toggle("on",($().maxFps||0)>0)}})(),Ct=(ut,Jt,St)=>{const Re=v("button.disp-toggle",{onclick:()=>{Ut({[ut]:!$()[ut]})}},v("span.disp-knob"),v("span",v("b",Jt),St?v("small",St):null));return{el:Re,draw:()=>Re.classList.toggle("on",!!$()[ut])}},E=(()=>{const ut=v("div.theme-row");return{el:ut,draw:()=>ut.replaceChildren(v(`button.theme-pick.theme-home${Tu()?"":".on"}`,{onclick:()=>{Rf(null),de.update()}},v("span.theme-sw",v("i",{style:{background:"linear-gradient(135deg,#555,#222)"}})),v("span","Home default")),...Object.entries(zs).map(([St,Re])=>v(`button.theme-pick${Tu()===St?".on":""}`,{onclick:()=>{Rf(St),de.update()}},v("span.theme-sw",...Re.swatch.map(dn=>v("i",{style:{background:dn}}))),v("span",Re.name))))}})(),H=wt([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],$p,ut=>{cb(ut),de.update()}),Q=wt([[null,"Whole home"],...[...st.keys()].filter(ut=>ut!=="all").map(ut=>[ut,u.get(ut)])],et,ut=>{Qe(ut),ut&&A(),de.update()}),Z=wt([["low","Low power"],["full","Full"],["device","Device default"]],()=>Yp()?Object.entries(Mu).find(([,ut])=>Object.entries(ut).every(([Jt,St])=>ti()[Jt]===St))?.[0]||null:"device",ut=>{const Jt=ut==="device"?db():bu(Mu[ut]);qa(),l?.setGraphics({...Jt})&&Qt("This one takes effect after a refresh (button below)"),de.update()}),J=wt([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ti().pixelRatio,ut=>Ut({pixelRatio:ut})),_t=wt([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ti().motionPixelRatio>0?ti().motionPixelRatio:null,ut=>Ut({motionPixelRatio:ut})),Tt=wt([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ti().sharpFade??0,ut=>Ut({sharpFade:ut})),At=wt([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ti().sunDetail,ut=>Ut({sunDetail:ut})),Lt=wt([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ti().lampShadowCap,ut=>Ut({lampShadowCap:ut})),zt=wt([[0,"Off"],[4,"4×"]],()=>ti().glowSamples,ut=>Ut({glowSamples:ut})),le=[Mt,Ct("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Ct("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Ct("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Ct("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Ct("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],bt=[Ct("glow","Glow","bloom around lit lamps"),Ct("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Ct("sunShadows","Sun shadows"),Ct("windowLight","Window light","soft daylight beams"),Ct("antialias","Smooth edges","MSAA; after a refresh"),Ct("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],kt=v("span.disp-fps","—"),he=v("p.timer-note.disp-note.disp-fault"),Pe=v("button.pill",{onclick:async()=>{l&&(Pe.disabled=!0,kt.textContent="measuring for 4 s…",ht=l.bench?await l.bench(4):{fps:await l.measure(3)},Pe.disabled=!1,de.update())}},Rt("activity",14),"Benchmark"),Xt=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Rt("rotate",14),"Refresh dashboard (load updates)"),de={nodes:[te("Display",B,null),v("div.field-label",v("span","Theme")),E.el,v("div.field-label",v("span","Layout")),H.el,v("div.field-label",v("span","Room on this device")),Q.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),Z.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),J.el,v("div.field-label",v("span","Resolution while moving")),_t.el,v("div.field-label",v("span","Sharpen after moving")),Tt.el,v("div.disp-toggles",bt.map(ut=>ut.el)),v("div.field-label",v("span","Sun shadow detail")),At.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",le.map(ut=>ut.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),Lt.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),zt.el,v("div.disp-row",Pe,kt),he,Xt,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const ut=$();E.draw(),H.draw(),Q.draw(),Z.draw(),J.draw(),_t.draw(),Tt.draw(),At.draw(),Lt.draw(),zt.draw();for(const Re of[...bt,...le])Re.draw();B.replaceChildren(`${ts.gpu||"GPU unknown"} · started ${ts.low?"low power":"full"} (${ts.source})`),he.hidden=!ut.fault,he.textContent=ut.fault?`Graphics fallback: ${ut.fault}. Refresh to try again.`:"";const Jt=ut.size?`${ut.size[0]}×${ut.size[1]}`:"",St=ht;kt.textContent=St==null?`drawing ${Jt} at ${ut.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${St.fps} fps`,St.frameP90!=null?`p90 ${St.frameP90} ms`:null,St.calls!=null?`${St.calls} draws`:null,St.cpuMed!=null?`CPU ${St.cpuMed} ms`:null,St.renderPixelRatio?`while moving at ${St.renderPixelRatio}× (${Jt})`:`${Jt} at ${ut.drawnPixelRatio}×`,St.fastShaders?`fast shaders ${Object.values(St.fastShaders).filter(Boolean).length}/${Object.keys(St.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return de}const Cn={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},ki=B=>B?.tvColour?{...B.tvColour}:{...Cn},_s=B=>B?.tvColour?t.lights.find($=>$.id===B.tvColour.light&&$.follow):t.lights.find($=>$.follow),Vs=()=>t.lights.filter(B=>(B.capabilities||[]).includes("color")&&B.link?.service==="homeassistant"&&String(B.link.id||"").startsWith("light.")),Vn=B=>!!nn(`script.lamp_step_${String(B).split(".")[1]}`)||/KAJPLATS/i.test(Dd(B));function xs(B){let $=!1;for(const ht of t.lights){if(ht.type!=="tv")continue;const Ut=_s(ht),wt=nn(ki(ht).target)?.state;if(!(!Ut||!wt)){if(wt===B.link?.id)return Ut.follow;Ut.id===B.id&&($=!0)}}return $?null:B.follow||null}function Bi(B){const $=ki(B);if(!nn($.interval)&&!nn($.band))return null;const ht=_s(B),Ut=(Xt,ue)=>rs("input_number","set_value",{value:ue},Xt).catch(de=>Qt(de.message||String(de))),wt=Xt=>t.lights.find(ue=>ue.link?.id===Xt)?.name||nn(Xt)?.attributes?.friendly_name||Xt,Mt=()=>nn($.target)?nn($.target).state:null,Ct=v("b"),E=ht?v("button.disp-toggle",{onclick:Xt=>{Xt.currentTarget.classList.toggle("on"),rs("input_boolean","toggle",{},ht.follow).catch(ue=>Qt(ue.message||String(ue)))}},v("span.disp-knob"),v("span",Ct,v("small","takes the colour of the top of the screen"))):null,H=async Xt=>{const ue=nn($.target)?.attributes?.options||[];try{ue.includes(Xt)||await rs("input_select","set_options",{options:[...ue,Xt]},$.target),await rs("input_select","select_option",{option:Xt},$.target)}catch(de){Qt(de.message||String(de))}},Q=v("div.field-label",v("span","Light that follows")),Z=v("div.tv-target");let J=null;const _t=()=>{const Xt=Mt();Q.style.display=Z.style.display=Xt==null?"none":"";const ue=Vs(),de=JSON.stringify([Xt,ue.map(Jt=>[Jt.id,Jt.name])]);if(Xt==null||de===J)return;J=de;const ut=ue.filter((Jt,St)=>ue.findIndex(Re=>Re.link.id===Jt.link.id)===St).map(Jt=>[Jt.link.id,Jt.name]);if(ut.some(([Jt])=>Jt===Xt)||ut.push([Xt,wt(Xt)]),ut.length<=4)Z.replaceChildren(v("div.disp-seg",...ut.map(([Jt,St])=>v(`button.pill${Jt===Xt?".on":""}`,{onclick:()=>{H(Jt)}},St))));else{const Jt=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>H(Jt.value)},...ut.map(([St,Re])=>v("option",{value:St},Re)));Jt.value=Xt,Z.replaceChildren(Jt)}},Tt=(Xt,ue)=>{const de=v("div.disp-seg");let ut=null;return{row:de,draw:()=>{const St=Number(nn(Xt)?.state);St!==ut&&(ut=St,de.replaceChildren(...ue.map(([Re,dn])=>v(`button.pill${St===Re?".on":""}`,{onclick:()=>{Ut(Xt,Re)}},dn))))}}},At=Tt($.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Lt=Tt($.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),zt=Tt($.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),le=v("div.field-label",v("span","Fade")),bt=v("p.timer-note","This lamp can’t fade; steps only."),kt=v("span"),he=v("span");return{el:v("div.tv-colour",E,Q,Z,v("div.field-label",v("span","Colour sampled every"),kt),At.row,v("div.field-label",v("span","Top band of the picture"),he),Lt.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){E?.classList.toggle("on",nn(ht.follow)?.state==="on");const Xt=Mt();E&&(Ct.textContent=`${Xt?wt(Xt):ht.name} follows the picture`),_t();const ue=!!(Xt&&nn($.fade)),de=ue&&!Vn(Xt);le.style.display=zt.row.style.display=de?"":"none",bt.style.display=ue&&!de?"":"none",ue&&!de&&(bt.textContent=/KAJPLATS/i.test(Dd(Xt))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),de&&zt.draw(),At.draw(),Lt.draw();const ut=Number(nn($.interval)?.state),Jt=Number(nn($.band)?.state);kt.textContent=Number.isFinite(ut)?ut===0?"as fast as it can":`${ut} s + sampling`:"—",he.textContent=Number.isFinite(Jt)?`top ${Jt} %`:"—"}}}function Mi(B){const $=e.lightCfg.get(B),ht=$.link.id,Ut=()=>nn(ht),wt=(we,Ee)=>Dr(ht,we,Ee).catch(ge=>Qt(`${$.name}: ${ge.message||ge.code||ge}`)),Mt=v("div.sheet-sub"),Ct=v("button.round.power",{"aria-label":"Power",onclick:()=>ee(B)},Rt("power",21,2.2)),E=Oe("%"),H=[te($.name,Mt,Ct),v("div.readout",E.el)];let Q=0;const Z=sr({min:0,max:100,value:Math.round((Ut()?.attributes?.volume_level??0)*100),gradient:Nf,detent:5,onInput:we=>{Q=Date.now(),E.set(we,!1),clearTimeout(Z.t),Z.t=setTimeout(()=>wt("volume_set",{volume_level:we/100}),150)}}),J=v("button.round",{"aria-label":"Mute",onclick:()=>{wt("volume_mute",{is_volume_muted:!Ut()?.attributes?.is_volume_muted})}},Rt("speaker",18)),_t=v("div.slider-row",J,Z.el,v("button.round",{"aria-label":"Louder",onclick:()=>{wt("volume_up")}},Rt("plus",18))),Tt=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>wt("media_previous_track")},Rt("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{wt("media_play_pause")}},Rt("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>wt("media_next_track")},Rt("skipFwd",18,2.2))),At=Tt.children[1],Lt=v("select.media-select",{onchange:()=>wt("select_source",{source:Lt.value})}),zt=v("select.media-select",{onchange:()=>wt("select_sound_mode",{sound_mode:zt.value})}),le=v("label.media-field",v("span","Input"),Lt),bt=v("label.media-field",v("span","Sound mode"),zt),kt=v("div.sheet-note");let he=null,Pe=null,Xt=null,ue=null,de=null,ut=null;if($.remote||$.volumeScript){const we=Ge=>rs("remote","send_command",{command:Ge},$.remote).catch(fn=>Qt(`Remote: ${fn.message||fn.code||fn}`)),Ee=Ge=>($.volumeScript?rs("script",$.volumeScript.replace(/^script\./,""),{steps:Ge}):Dr(ht,Ge>0?"volume_up":"volume_down")).catch(fn=>Qt(`Volume: ${fn.message||fn.code||fn}`)),ge=(Ge,fn,ii,Ws="")=>{let Ms=0;const $s=()=>{clearInterval(Ms),Ms=0};return v(`button.round${Ws}`,{"aria-label":Ge,onpointerdown:bs=>{bs.preventDefault(),ii(),$s(),Ms=setInterval(ii,260)},onpointerup:$s,onpointerleave:$s,onpointercancel:$s,oncontextmenu:bs=>bs.preventDefault()},fn)},ze=(Ge,fn,ii,Ws="")=>v(`button.round${Ws}`,{"aria-label":Ge,onclick:()=>{ii()}},fn);Pe=$.volumeScript?t.lights.find(Ge=>Ge.type==="soundbar"&&Ge.room===$.room&&Ge.link?.service==="homeassistant"&&Ge.link.id.startsWith("media_player."))?.link.id||null:ht;const en=Pe;Xt=v("div.vol-track",v("i.vol-fill")),ue=v("span.vol-pct",""),de=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{en&&Dr(en,"volume_mute",{is_volume_muted:!nn(en)?.attributes?.is_volume_muted}).catch(Ge=>Qt(`Mute: ${Ge.message||Ge.code||Ge}`))}},Rt("volume",20,2));let me=null;const je=Ge=>{const fn=Xt.getBoundingClientRect();return zn(1-(Ge.clientY-fn.top)/fn.height,0,1)},hn=Ge=>{Q=Date.now(),Xt.style.setProperty("--v",String(Ge)),ue.textContent=`${Math.round(Ge*100)}%`};Xt.addEventListener("pointerdown",Ge=>{!en||nn(en)?.attributes?.volume_level==null||(Ge.preventDefault(),Xt.setPointerCapture(Ge.pointerId),me=!0,hn(je(Ge)))}),Xt.addEventListener("pointermove",Ge=>{me&&hn(je(Ge))});const Wn=Ge=>{if(!me)return;me=null;const fn=je(Ge);hn(fn),Dr(en,"volume_set",{volume_level:Math.round(fn*100)/100}).catch(ii=>Qt(`Volume: ${ii.message||ii.code||ii}`))};Xt.addEventListener("pointerup",Wn),Xt.addEventListener("pointercancel",()=>{me=null});const os=$.remote?v("div.dpad-ring",ge("Up",Rt("up",26,2.4),()=>we("DPAD_UP"),".arrow.up"),ge("Left",Rt("back",26,2.4),()=>we("DPAD_LEFT"),".arrow.left"),ge("Right",Rt("next",26,2.4),()=>we("DPAD_RIGHT"),".arrow.right"),ge("Down",Rt("down",26,2.4),()=>we("DPAD_DOWN"),".arrow.down"),ze("OK",v("span","OK"),()=>we("DPAD_CENTER"),".ok")):null;ut=$.remote?ze("Play or pause",Rt("play",20,2.2),()=>we("MEDIA_PLAY_PAUSE")):null;const Er=$.remote?v("div.remote-keys",ze("Back",Rt("undo",20,2.2),()=>we("BACK")),ze("Home",Rt("home",20,2),()=>we("HOME")),ut):null;he=v("div.remote-body",v("div.remote-main",os,Er),v("div.vol-pill",de,ge("Volume up",Rt("plus",20,2.4),()=>Ee(1),".vol-key"),Xt,ge("Volume down",Rt("minus",20,2.4),()=>Ee(-1),".vol-key"),ue))}const Jt=$.type==="tv"?Bi($):null,St=v("div.field-label",v("span","Volume")),Re=v("div.field-label",v("span","Playback"));H.push(...he?[v("div.field-label",v("span","Remote")),he]:[],St,_t,Re,Tt,...Jt?[v("div.field-label",v("span","Backlight from the picture")),Jt.el]:[],le,bt,kt);const dn=(we,Ee,ge)=>{const ze=JSON.stringify(Ee);we.dataset.key!==ze&&(we.dataset.key=ze,we.replaceChildren(...Ee.map(en=>v("option",{value:en},en)))),ge!=null&&document.activeElement!==we&&(we.value=ge)};return{nodes:H,live:!0,update(){const we=Ut(),Ee=we?.attributes||{},ge=r.lights[B].on;Ct.classList.toggle("on",ge);const ze=[Ee.app_name,Ee.media_title].filter(Boolean).join(" · ");Mt.replaceChildren(u.get($.room)," · ",v("b",we?we.state==="unavailable"?"Offline":we.state[0].toUpperCase()+we.state.slice(1):"Not found"),ze?` · ${ze}`:"");const me=Ee.volume_level!=null&&!$.volumeScript&&!he;_t.style.display=St.style.display=me?"":"none",me&&Date.now()-Q>2500&&(Z.set(Math.round(Ee.volume_level*100)),E.set(Math.round(Ee.volume_level*100),!ge||Ee.is_volume_muted)),me||E.set(ge?100:0,!ge),H[1].style.display=he?"none":"",J.classList.toggle("on",!!Ee.is_volume_muted);const je=we?.state==="playing";At.replaceChildren(Rt(je?"pause":"play",20,2.2)),ut?.replaceChildren(Rt(je?"pause":"play",20,2.2));const hn=["playing","paused","buffering"].includes(we?.state)||!!Ee.media_title;if(Re.style.display=Tt.style.display=hn?"":"none",Xt){const Wn=Pe?nn(Pe)?.attributes||{}:{},os=Wn.volume_level!=null;Xt.classList.toggle("unknown",!os),os&&Date.now()-Q>2500&&(Xt.style.setProperty("--v",String(Wn.volume_level)),ue.textContent=Wn.is_volume_muted?"muted":`${Math.round(Wn.volume_level*100)}%`),os||(ue.textContent=""),de.replaceChildren(Rt(Wn.is_volume_muted?"muted":"volume",20,2)),de.classList.toggle("on",!!Wn.is_volume_muted)}le.style.display=Array.isArray(Ee.source_list)&&Ee.source_list.length?"":"none",Array.isArray(Ee.source_list)&&dn(Lt,Ee.source_list,Ee.source),bt.style.display=Array.isArray(Ee.sound_mode_list)&&Ee.sound_mode_list.length?"":"none",Array.isArray(Ee.sound_mode_list)&&dn(zt,Ee.sound_mode_list,Ee.sound_mode),kt.textContent=we?`${ht}${Ee.source?` · input ${Ee.source}`:""}`:`${ht} is not in Home Assistant right now`,Jt?.update()}}}function ni(B){const $=w.get(B),ht=$.members.filter(Mt=>r.lights[Mt]),Ut=[...new Set(ht.flatMap(Mt=>e.lightCfg.get(Mt).capabilities))],wt=()=>r.lights[ht.find(Mt=>r.lights[Mt].on)||ht[0]];return zi(ht[0],{name:$.name,caps:Ut,s:wt,set:Mt=>{for(const Ct of ht)e.setLight(Ct,Mt)},toggle:()=>{const Mt=!ht.some(Ct=>r.lights[Ct].on);m($,Mt)},sub:()=>{const Mt=ht.filter(Ct=>r.lights[Ct].on).length;return[`Group · ${ht.length} lamps`," · ",v("b",Mt?`${Mt} on`:"Off")]}})}function bi(B){const $=h.get(B);if(!$)return null;const ht=v("span.timer-text"),Ut=v("i"),wt=(Z,J,_t,Tt)=>rs(Z,J,_t,Tt).catch(At=>Qt(At.message||String(At))),Mt=[v("div.timer-line",Rt("clock",15,2.2),ht),v("div.timer-bar",Ut)];let Ct=null,E=null;const H=$.tplink;if(H?.enabled||H?.minutes){const Z=[];if(H.enabled&&(Ct=v("button.disp-toggle.timer-auto",{onclick:()=>{wt("switch","toggle",{},H.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),Z.push(Ct)),H.minutes){E=v("span.timer-mins");const J=_t=>()=>{const Tt=nn(H.minutes),At=Tt?.attributes||{},Lt=Math.min(At.max??1440,Math.max(At.min??1,(Number(Tt?.state)||0)+_t));wt("number","set_value",{value:Lt},H.minutes)};Z.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:J(-15)},Rt("minus",16,2.4)),E,v("button.round",{"aria-label":"15 minutes more",onclick:J(15)},Rt("plus",16,2.4))))}Mt.push(...Z)}if($.countdown){const Z=()=>nn($.countdown),J=()=>({s:1,sec:1,min:60,h:3600})[Z()?.attributes?.unit_of_measurement]||1,_t=Tt=>()=>{wt("number","set_value",{value:Math.round(Tt/J())},$.countdown)};Mt.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:_t(1800)},"30 min"),v("button.pill",{onclick:_t(3600)},"1 h"),v("button.pill",{onclick:_t(2*3600)},"2 h"),v("button.pill",{onclick:_t(0)},"Cancel")))}for(const Z of $.autos)Mt.push(v("p.timer-note",`“${Z.name}” switches it off ${tc(Z.delay)} after it comes on.`));const Q=v("div.timer-box",...Mt);return{el:Q,update(){const Z=d.get(B);if(Q.classList.toggle("running",!!Z),Z)ht.replaceChildren("Turns off in ",v("b",TM(Z.left)),v("span.timer-how",` · ${Z.how}`)),Ut.style.width=`${Math.max(0,Math.min(100,Z.left/Z.total*100))}%`;else{const J=H?.enabled?nn(H.enabled)?.state==="on":!!H,_t=Number(nn(H?.minutes)?.state);ht.replaceChildren(H&&J&&_t>0?`Auto-off ${tc(_t*60)} after it comes on`:$.autos.length?"Switched off by an automation after a while":H&&!J?"Auto-off is off":"No timer running"),Ut.style.width="0%"}if(Ct?.classList.toggle("on",nn(H.enabled)?.state==="on"),E){const J=Number(nn(H.minutes)?.state);E.textContent=Number.isFinite(J)?`after ${tc(J*60)}`:"—"}}}}function zi(B,$=null){const ht=$?{...e.lightCfg.get(B),name:$.name,capabilities:$.caps}:e.lightCfg.get(B),Ut=$?$.s:()=>r.lights[B],wt=$?$.set:bt=>e.setLight(B,bt),Mt=ht.capabilities,Ct=v("div.sheet-sub"),E=v("button.round.power",{"aria-label":"Power",onclick:()=>$?$.toggle():ee(B)},Rt("power",21,2.2)),H=Oe("%"),Q=[te(ht.name,Ct,E),v("div.readout",H.el)],Z={};Mt.includes("brightness")&&(Z.brightness=sr({min:5,max:100,value:Math.round(Ut().brightness*100),gradient:Nf,detent:5,onInput:bt=>wt({on:!0,brightness:bt/100})}),Q.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{wt({on:!0,brightness:Ut().brightness-.1})}},Rt("dim",18)),Z.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{wt({on:!0,brightness:Ut().brightness+.1})}},Rt("bright",18)))));let J=null;Mt.includes("temp")&&(J=v("span"),Z.temp=sr({min:2200,max:6500,step:100,value:Ut().temp,gradient:hw,compact:!0,detent:500,onInput:bt=>wt({on:!0,temp:bt})}),Q.push(v("div.field-label",v("span","Colour temperature"),J),v("div.slider-row",Z.temp.el)));let _t=null;const Tt=$?null:xs(ht);Tt&&(_t=v("button.disp-toggle.follow",{onclick:()=>{_t.classList.toggle("on"),rs("input_boolean","toggle",{},Tt).catch(bt=>Qt(bt.message||String(bt)))}},v("span.disp-knob"),v("span",v("b",ht.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),Q.push(_t));const At=$?null:bi(B);At&&Q.push(At.el);let Lt=[],zt=null,le=null;return Mt.includes("color")?(le=v("span"),zt=Mb({value:Ut().color,onInput:bt=>wt({on:!0,color:bt})}),Lt=Uf.map(bt=>v("button.swatch",{"aria-label":`Colour ${bt}`,vars:{"--sw":bt},onclick:()=>{wt({on:!0,color:bt})}})),Q.push(v("div.field-label",v("span","Colour"),le),zt.el,v("div.swatches",Lt))):Q.push(v("div.sheet-note",Rt(ht.type,20),`${u.get(ht.room)} · drag across a light tile to dim it, or ${Xn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:Q,live:!!_t,update(){const bt=Ut();E.classList.toggle("on",bt.on),_t&&_t.classList.toggle("on",nn(Tt)?.state==="on"),At?.update(),$?Ct.replaceChildren(...$.sub()):Ct.replaceChildren(u.get(ht.room)," · ",v("b",bt.on?"On":"Off")),H.set(Mt.includes("brightness")?Math.round(bt.brightness*100):bt.on?100:0,!bt.on),Z.brightness?.set(Math.round(bt.brightness*100)),Z.temp?.set(bt.temp),J&&(J.textContent=bt.color?"—":`${bt.temp} K`),Lt.forEach((kt,he)=>kt.classList.toggle("selected",bt.color?.toLowerCase()===Uf[he])),zt?.set(bt.color),le&&(le.textContent=bt.color?bt.color.toUpperCase():"White")}}}function Hi(){L.classList.remove("show")}function ss(B){if(!B){Hi();return}let $,ht,Ut,wt;if(B.kind==="light"){const Mt=e.lightCfg.get(B.id),Ct=r.lights[B.id];$=Mt.name,ht=gc(Mt,Ct),Ut=Ct.on,wt=mc(Ia(Ct,Ps))}else if(B.kind==="group"){const Mt=w.get(B.id);if(!Mt){Hi();return}const Ct=Mt.members.filter(E=>r.lights[E]?.on).length;$=Mt.name,ht=`${Ct}/${Mt.members.length} on · hold for controls`,Ut=Ct>0,wt=Mt.color||"#7fb0ff"}else{const Mt=e.acCfg.get(B.id),Ct=r.acs[B.id];$=Mt.name,ht=Ct.on?`${Ct.idle?"Idle":pc[Ct.mode]} ${Ct.target}°`:"Off",Ut=Ct.on&&!Ct.idle,wt=Bn[Ct.mode]}L.replaceChildren(v("i.dot"),$,v("span",ht)),L.classList.toggle("on",Ut),L.style.setProperty("--dot",wt),L.style.left=`${zn(B.x,70,De.clientWidth-70)}px`,L.style.top=`${Math.max(64,B.y)}px`,L.classList.add("show")}function ys(){if(a.sheet?.kind==="ac"){const ht=r.acs[a.sheet.id];return ht.on?ht.mode==="cool"||ht.mode==="heat"||ht.mode==="auto"?mw(ht.target,e.acCfg.get(a.sheet.id)):new Zt(Bn[ht.mode]).multiplyScalar(.38):jo.clone().multiplyScalar(.8)}const B=new Zt(0,0,0);let $=0;for(const ht of t.lights){const Ut=r.lights[ht.id];if(!Ut.on||!pw(ht))continue;const wt=ht.capabilities.includes("brightness")?Ut.brightness:1;Ia(Ut,Ps),B.r+=Ps.r*wt,B.g+=Ps.g*wt,B.b+=Ps.b*wt,$+=wt}return $?(B.multiplyScalar(.42/$),jo.clone().lerp(B,zn($/3.5,.25,.8))):jo.clone()}function Nn(){const B=c.map(E=>r.lights[E.id]),$=B.filter(E=>E.on).length,ht=Object.values(r.acs).filter(E=>E.on),Ut=$>0||ht.length>0;k.replaceChildren(v("span.hs-count",v("span.live",{style:Ut?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",$?`${$} of ${B.length}`:"No")),v("span.hs-label",`lights on${ht.length?` · AC ${ht[0].target}°`:""}`)),S.classList.toggle("on",Ut);for(const[E,H]of cn)H.classList.toggle("active",e.sceneActive(E));for(const[E,{b:H,count:Q}]of st){H.classList.toggle("active",a.room===E);const Z=c.filter(J=>(E==="all"||J.room===E)&&r.lights[J.id].on).length;Q.textContent=Z,Q.classList.toggle("zero",Z===0||E==="all")}for(const[E,{b:H,count:Q}]of ve){H.classList.toggle("active",a.level===E),H.setAttribute("aria-pressed",String(a.level===E));const Z=c.filter(J=>J.level===E&&r.lights[J.id].on).length;Q.textContent=Z,Q.classList.toggle("zero",Z===0)}const wt=c.filter(Bt),Mt=wt.filter(E=>r.lights[E.id].on).length;K.replaceChildren(v("b",a.room==="all"?"Whole home":u.get(a.room)),` · ${Mt} of ${wt.length} on`);for(const E of It.values())E.update();for(const E of f)E();Wt?.update();const Ct=mc(ys());De.style.setProperty("--mood",Ct)}return e.on(()=>Nn()),window.addEventListener("keydown",B=>{B.key==="Escape"&&!ne()&&s(null,"escape")}),Nt(),Nn(),{canvas:C,card:De,attach(B){l=B,De.classList.remove("booting"),Dt(B.level),A()},setTimerSources(B){h=B;for(const $ of B.keys())It.get($)?.update()},setTimers(B){const $=new Set([...d.keys(),...B.keys()]);d=B;for(const ht of $)It.get(ht)?.update();a.sheet?.kind==="light"&&($.has(a.sheet.id)||h.has(a.sheet.id))&&Wt?.update()},levelShown:Dt,viewMoved(B){be.classList.toggle("show",B)},showTooltip:ss,openSheet:vt,closeSheet:ne,selectRoom:lt,toggleLight:ee,get room(){return a.room},setNotch(B){De.style.setProperty("--notch-x",`${B}px`)},setAgentLive(B){at.hidden=!B},relayout(){De.classList.remove("relayout"),De.offsetWidth,De.classList.add("relayout"),clearTimeout(De.relayoutTimer),De.relayoutTimer=setTimeout(()=>De.classList.remove("relayout"),600)},setGroups(B,$){f.length=0,g=$,w=new Map(B.map(ht=>[ht.id,ht])),xt.replaceChildren(...B.map(ht=>{const Ut=v("span.group-dot",{style:{background:ht.color}}),wt=v("span.group-n");let Mt=0,Ct=!1;const E=v("button.group",{title:`${ht.name}: ${ht.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Ct){Ct=!1;return}const H=!ht.members.some(Q=>r.lights[Q]?.on);m(ht,H),$.show(ht,!0),setTimeout(()=>$.show(ht,!1),1600)},onpointerdown:()=>{Ct=!1,Mt=setTimeout(()=>{Ct=!0,vt({kind:"group",id:ht.id})},450)},onpointerup:()=>clearTimeout(Mt),onpointercancel:()=>clearTimeout(Mt),onpointerenter:()=>$.show(ht,!0),onpointerleave:()=>{clearTimeout(Mt),a.sheet?.id!==ht.id&&$.show(ht,!1)},oncontextmenu:H=>H.preventDefault()},Ut,v("span.group-name",ht.name),wt);return f.push(()=>{const H=ht.members.filter(Q=>r.lights[Q]?.on).length;E.classList.toggle("on",H>0),wt.textContent=`${H}/${ht.members.length}`}),E})),xt.style.display=B.length?"":"none",Nn()},confirmPower:ft,setKioskIcon(B){F.replaceChildren(Rt(B?"minimize":"maximize",17))},choose(B,$,ht,{onHover:Ut=()=>{}}={}){const wt=De.getBoundingClientRect(),Mt=$.x-wt.left,Ct=$.y-wt.top,E=B.length,H=E<=2?62:E<=4?74:88,Q=()=>{ae.classList.add("hidden"),ae.replaceChildren(),Ut(null)},Z=B.slice(0,8).map((J,_t)=>{const Tt=J.kind==="ac"?e.acCfg.get(J.id):e.lightCfg.get(J.id),At=-Math.PI/2+_t*2*Math.PI/Math.min(E,8),Lt=J.kind==="ac"?r.acs[J.id]?.on:r.lights[J.id]?.on,zt=(Tt?.name||J.id).length>16?`${(Tt?.name||J.id).slice(0,15)}…`:Tt?.name||J.id;return v(`button.ring-item${Lt?".on":""}`,{style:{left:`${Mt+Math.cos(At)*H}px`,top:`${Ct+Math.sin(At)*H}px`},onclick:le=>{le.stopPropagation(),Q(),ht(J)},onpointerenter:()=>Ut(J),onpointerleave:()=>Ut(null)},v("span.ring-icon",Rt(J.kind==="ac"?Tt?.type==="thermostat"?"thermo":"ac":Tt?.type||"bulb",17)),v("span.ring-name",zt))});ae.replaceChildren(v("div.ring-dot",{style:{left:`${Mt}px`,top:`${Ct}px`}}),...Z),ae.classList.remove("hidden"),ae.onpointerdown=J=>{J.target===ae&&Q()}},toast:Qt,setSunMode:U,setWeather:P,themeChanged(){jo.set(Au().mood),Nn()},anchorMenu:Me}}const Du=["sun","sofa","film","moon","door","bed","tv","sparkles"],Iu=["north","south","east","west"],vw=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],Of=["id","name","room","type","pos","y","rot","length","capabilities","color"],Ff=["id","name","room","wall","pos","y","min","max"];class c0 extends Error{}const xe=n=>{throw new c0(n)},Zi=n=>typeof n=="number"&&Number.isFinite(n),ja=n=>Array.isArray(n)&&n.length===2&&n.every(Zi),Ci=n=>Math.round(n*100)/100,dr=(n,t)=>Object.fromEntries(Object.entries(n||{}).filter(([e])=>t.includes(e)));function _w(n){const t=structuredClone(n);for(const e of[t.lights||[],t.acs||[]])for(const i of e)if(pr.some(s=>i[s])){for(const s of pr)delete i[s];i.linked=!0}return t}function xw(n,t){for(const e of["lights","acs"]){const i=new Map((t[e]||[]).map(s=>[s.id,dr(s,pr)]));for(const s of n[e]||[]){delete s.linked;for(const o of pr)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function Ua(n,t){(!n||typeof n!="object")&&xe(`${t}: a furniture item must be an object`),$a.includes(n.type)||xe(`${t}: unknown furniture type "${n.type}". Use one of: ${$a.join(", ")}`),ja(n.pos)||xe(`${t}: "pos" must be [x, z] in metres (the centre of the piece)`);const e=dr(n,vw);e.pos=e.pos.map(Ci),e.rot!=null&&(Zi(e.rot)||xe(`${t}: "rot" must be a number of degrees`),e.rot=Math.round(e.rot));for(const i of["width","height","depth"])e[i]!=null&&!(Zi(e[i])&&e[i]>.1&&e[i]<12)&&xe(`${t}: "${i}" must be metres between 0.1 and 12`);e.size!=null&&!(ja(e.size)&&e.size.every(i=>i>.1&&i<15))&&xe(`${t}: "size" must be [width, depth] in metres`),e.color!=null&&!/^#[0-9a-f]{6}$/i.test(e.color)&&xe(`${t}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])e[i]!=null&&!(Number.isInteger(e[i])&&e[i]>=0&&e[i]<=12)&&xe(`${t}: "${i}" must be a whole number 0–12`);return e.upper!=null&&(e.upper=!!e.upper),e.rot===0&&delete e.rot,e}function hr(n,[t,e],i){const s=Fu(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&t>=o.rect[0]-.01&&t<=o.rect[0]+o.rect[2]+.01&&e>=o.rect[1]-.01&&e<=o.rect[1]+o.rect[3]+.01)}const Uu=(n,t)=>t?.level??Fu(n)[0].id,vc=(n,t,e)=>Uu(n,t)===Uu(n,e);function Rs(n,t,e){const i=n.findIndex(s=>s.id===t);return i<0&&xe(`There is no ${e} with id "${t}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function kf(n,t){return Array.isArray(n)&&n.length===4&&n.every(Zi)&&n[2]>.3&&n[3]>.3||xe(`${t}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Ci)}function yw(n,t){(!Array.isArray(t)||!t.length)&&xe('"operations" must be a non-empty list');const e=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])e[c]=e[c]||[];const i=e.furniture.length,s=e.openings.length,o=new Set,r=new Set,a=[],l=[],u=(c,h)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&xe(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&xe(`${h}: furniture #${c.index} is already removed in this edit`),c.index);return t.forEach((c,h)=>{const d=`Operation ${h+1} (${c?.op})`;switch((!c||typeof c!="object")&&xe(`Operation ${h+1} must be an object`),c.op){case"set_home":{c.name!=null&&(e.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(Zi(c.outdoorTemp)||xe(`${d}: outdoorTemp must be a number`),e.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(Zi(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||xe(`${d}: wallHeight must be 1.8–6 m`),e.wallHeight=c.wallHeight),c.camera!=null&&(e.camera={...e.camera,...dr(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&xe(`${d}: "id" must be a short word like "office"`),e.rooms.some(m=>m.id===c.id)&&xe(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!er.includes(c.floor)&&xe(`${d}: "floor" must be one of ${er.join(", ")}`);const f={id:c.id,name:String(c.name||c.id),rect:kf(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(f.level=String(c.level)),e.rooms.push(f),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const f=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&xe(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(e.levels)||!e.levels.length){e.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const p of e[_])p.level??="ground"}let m=e.levels.find(_=>_.id===c.id);f&&m&&xe(`${d}: a floor "${c.id}" already exists`),!f&&!m&&xe(`${d}: there is no floor "${c.id}". Floors: ${e.levels.map(_=>_.id).join(", ")}`),f&&(m={id:c.id,name:String(c.name||c.id)},c.below?e.levels.unshift(m):e.levels.push(m)),c.name!=null&&(m.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(Zi(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||xe(`${d}: wallHeight must be 1.8–6 m`),m.wallHeight=c.wallHeight),l.push(`${f?"added":"changed"} floor ${m.name}`);break}case"update_room":{const f=e.rooms[Rs(e.rooms,c.id,"room")];if(c.name!=null&&(f.name=String(c.name)),c.rect!=null){const m=kf(c.rect,d),[_,p]=[m[0]-f.rect[0],m[1]-f.rect[1]];if(c.moveContents!==!1&&(_||p)){const g=w=>hr({rooms:[f]},w);for(const w of e.furniture)vc(e,w,f)&&g(w.pos)&&(w.pos=[Ci(w.pos[0]+_),Ci(w.pos[1]+p)]);for(const w of[...e.lights,...e.acs])w.room===f.id&&(w.pos=[Ci(w.pos[0]+_),Ci(w.pos[1]+p)])}f.rect=m}c.floor!=null&&(er.includes(c.floor)||xe(`${d}: "floor" must be one of ${er.join(", ")}`),f.floor=c.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=Rs(e.rooms,c.id,"room");[...e.lights,...e.acs].filter(p=>p.room===c.id).some(Kn)&&xe(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const _=e.rooms[f];e.furniture.forEach((p,g)=>{g<i&&vc(e,p,_)&&hr({rooms:[_]},p.pos)&&o.add(g)}),e.lights=e.lights.filter(p=>p.room!==c.id),e.acs=e.acs.filter(p=>p.room!==c.id),e.rooms.splice(f,1),l.push(`removed room ${_.name}`);break}case"furnish_room":{const f=e.rooms[Rs(e.rooms,c.room,"room")];Array.isArray(c.items)||xe(`${d}: "items" must be a list of furniture`),e.furniture.forEach((m,_)=>{_<i&&Array.isArray(m.pos)&&vc(e,m,f)&&hr({rooms:[f]},m.pos)?.id===f.id&&o.add(_)}),c.items.forEach((m,_)=>a.push(Ua(f.level&&!m?.level?{...m,level:f.level}:m,`${d}, item ${_+1}`))),l.push(`refurnished ${f.name} (${c.items.length} pieces)`);break}case"add_furniture":{const f=c.items||[c.item];f.forEach((m,_)=>a.push(Ua(m,`${d}, item ${_+1}`))),l.push(`added ${f.map(m=>m.type).join(", ")}`);break}case"update_furniture":{const f=u(c,d);e.furniture[f]=Ua({...e.furniture[f],...c.set||{}},d),l.push(`changed ${e.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=u(c,d);o.add(f),l.push(`removed ${e.furniture[f].type} #${f}`);break}case"add_opening":{const f=c.type||"door";["door","window","open"].includes(f)||xe(`${d}: "type" must be door, window or open`),(!ja(c.from)||!ja(c.to))&&xe(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&xe(`${d}: an opening must be horizontal or vertical`);const m={type:f,from:c.from.map(Ci),to:c.to.map(Ci)};c.level!=null&&(m.level=String(c.level)),f==="window"&&(Zi(c.sill)&&(m.sill=c.sill),Zi(c.head)&&(m.head=c.head)),e.openings.push(m),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&xe(`${d}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${e.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const f=c.op==="add_light",m=f?e.lights:e.acs,_=dr(c,f?Of:Ff);(typeof _.id!="string"||!_.id)&&xe(`${d}: "id" is required, e.g. "living.reading"`),[...e.lights,...e.acs].some(p=>p.id===_.id)&&xe(`${d}: id "${_.id}" is taken`),f&&!Ac.includes(_.type)&&xe(`${d}: "type" must be one of ${Ac.join(", ")}`),!f&&!Iu.includes(_.wall)&&xe(`${d}: "wall" must be one of ${Iu.join(", ")}`),m.push(_),l.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=c.op==="update_light",m=f?e.lights:e.acs,_=Rs(m,c.id,f?"light":"AC"),p=dr(c.set,(f?Of:Ff).filter(g=>g!=="id"));(pr.some(g=>c.set?.[g])||c.set?.linked!=null)&&xe(`${d}: links to real devices are made in the editor, not here`),Object.assign(m[_],p),l.push(`changed ${m[_].name||m[_].id}`);break}case"remove_light":case"remove_ac":{const f=c.op==="remove_light",m=f?e.lights:e.acs,_=Rs(m,c.id,f?"light":"AC");Kn(m[_])&&xe(`${d}: "${m[_].name}" is a real device; unlink it in the editor before removing it`);const[p]=m.splice(_,1);for(const g of e.scenes)delete g[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=c.op==="add_scene",m=f?c:{...e.scenes[Rs(e.scenes,c.id,"scene")],...c.set||{}};f&&e.scenes.some(p=>p.id===c.id)&&xe(`${d}: a scene "${c.id}" already exists`),(typeof m.id!="string"||!m.id)&&xe(`${d}: "id" is required`),m.icon!=null&&!Du.includes(m.icon)&&xe(`${d}: "icon" must be one of ${Du.join(", ")}`);const _={id:m.id,name:String(m.name||m.id),icon:m.icon||"sparkles",lights:m.lights||{},acs:m.acs||{}};for(const[p,g]of Object.entries(_.lights))p!=="*"&&!e.lights.some(w=>w.id===p)&&xe(`${d}: unknown light "${p}"`),g.brightness!=null&&!(g.brightness>0&&g.brightness<=1)&&xe(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(_.acs))p!=="*"&&!e.acs.some(g=>g.id===p)&&xe(`${d}: unknown AC "${p}"`);f?e.scenes.push(_):e.scenes[e.scenes.findIndex(p=>p.id===c.id)]=_,l.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=Rs(e.scenes,c.id,"scene");l.push(`removed scene ${e.scenes[f].name}`),e.scenes.splice(f,1);break}default:xe(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),e.furniture=e.furniture.filter((c,h)=>!o.has(h)).concat(a),e.openings=e.openings.filter((c,h)=>!r.has(h)),{plan:e,changes:l,warnings:u0(e)}}function u0(n){try{Bu(structuredClone(n))}catch(e){xe(e.message)}const t=[];n.furniture.forEach((e,i)=>{$a.includes(e.type)||xe(`Furniture #${i} has unknown type "${e.type}"`),hr(n,e.pos,Uu(n,e))||t.push(`furniture #${i} (${e.type}) stands outside every room of its floor`)});for(const e of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===e.room);i&&hr({rooms:[i]},e.pos)?.id!==i.id&&t.push(`${e.name||e.id} is outside its room "${i.name}"`)}return t}function Mw(n,t){(!t||typeof t!="object"||!Array.isArray(t.rooms))&&xe('"plan" must be a floor plan object with a "rooms" list');const e=xw(structuredClone(t),n);e.furniture=(e.furniture||[]).map((s,o)=>Ua(s,`Furniture #${o}`)),n.version!=null&&e.version==null&&(e.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Kn(s)&&![...e.lights||[],...e.acs||[]].some(o=>o.id===s.id));return i.length&&xe(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:e,warnings:u0(e)}}const bw={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function _c(){return $a.map(n=>{const[t,e]=yM({type:n});return{type:n,footprint:[Ci(t),Ci(e)],about:bw[n]||n}})}const Qo={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},tr={warm:2700,neutral:4e3,cool:6500},Sa=(n,t,e)=>Math.min(e,Math.max(t,n)),Bf=n=>`${Math.round(n*100)}%`;class Nu extends Error{}const Dn=n=>{throw new Nu(n)};function Sw({store:n,config:t,raw:e,render:i,onAction:s}){const{state:o}=n,r=new Map(t.rooms.map(T=>[T.id,T.name]));function a(T){const N=T.capabilities;return N.length?[N.includes("brightness")&&"dims",N.includes("temp")&&"white temperature",N.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(T,N=o.lights[T.id]){if(!N.on)return"off";const b=["on"];return T.capabilities.includes("brightness")&&b.push(Bf(N.brightness)),N.color&&T.capabilities.includes("color")?b.push(`colour ${N.color}`):T.capabilities.includes("temp")&&b.push(`${N.temp} K`),b.join(", ")}function u(T,N=o.acs[T.id]){const b=`room ${N.roomTemp.toFixed(1)}°C`;return N.on?`on, ${N.mode}, target ${N.target}°C, fan ${N.fan} (${b})`:`off (${b})`}const c=T=>({id:T.id,name:T.name,room:T.room,type:T.type,abilities:T.capabilities,real:Kn(T),...o.lights[T.id],brightness:Math.round(o.lights[T.id].brightness*100)}),h=T=>({id:T.id,name:T.name,room:T.room,real:Kn(T),min:T.min,max:T.max,modes:n.acFeatures(T.id).modes,fans:n.acFeatures(T.id).fans,on:o.acs[T.id].on,target:o.acs[T.id].target,mode:o.acs[T.id].mode,fan:o.acs[T.id].fan,roomTemp:o.acs[T.id].roomTemp});function d(){const T=t.lights.filter(P=>o.lights[P.id].on).length,N=t.acs.filter(P=>o.acs[P.id].on).length,b=t.scenes.find(P=>P.id===o.scene),I=[`Home "${t.name}": ${t.rooms.length} rooms, ${t.lights.length} lights (${T} on), ${t.acs.length} air conditioners (${N} running).${b?` Active scene: ${b.name}.`:""}`];for(const P of t.rooms){const j=t.lights.filter(dt=>dt.room===P.id),at=t.acs.filter(dt=>dt.room===P.id);if(!j.length&&!at.length){I.push("",`${P.name} [${P.id}] — no devices`);continue}I.push("",`${P.name} [${P.id}]`);for(const dt of j)I.push(`  • ${dt.name} [${dt.id}] — light (${dt.type}; ${a(dt)}): ${l(dt)}`);for(const dt of at)I.push(`  • ${dt.name} [${dt.id}] — air conditioner (${dt.min}–${dt.max}°C): ${u(dt)}`)}return t.scenes.length&&I.push("",`Scenes: ${t.scenes.map(P=>`${P.name} [${P.id}]`).join(", ")}`),I.join(`
`)}function f(){return{home:t.name,scene:o.scene,rooms:t.rooms.map(T=>({id:T.id,name:T.name,lights:t.lights.filter(N=>N.room===T.id).map(c),acs:t.acs.filter(N=>N.room===T.id).map(h)})),scenes:t.scenes.map(T=>({id:T.id,name:T.name}))}}const m=T=>String(T).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(T,N,b){T==null&&Dn(`Say which ${b} to change: ids, room ids, names, or "all".`);const I=Array.isArray(T)?T:[T];I.length||Dn(`The list of ${b} is empty.`);const P=new Set;for(const j of I){const at=m(j);if(at==="all"||at==="*"||at==="everything"){for(const tt of N)P.add(tt);continue}const dt=N.find(tt=>tt.id===j);if(dt){P.add(dt);continue}const xt=t.rooms.find(tt=>tt.id===j||m(tt.name)===at);if(xt){const tt=N.filter(Et=>Et.room===xt.id);tt.length||Dn(`${xt.name} has no ${b}.`);for(const Et of tt)P.add(Et);continue}const Ot=N.filter(tt=>m(tt.name)===at||m(`${r.get(tt.room)} ${tt.name}`)===at);if(Ot.length===1){P.add(Ot[0]);continue}const K=N.filter(tt=>m(`${r.get(tt.room)} ${tt.name} ${tt.id}`).includes(at));if((Ot.length>1||K.length>1)&&Dn(`"${j}" matches several ${b}: ${(Ot.length>1?Ot:K).map(tt=>`${tt.name} [${tt.id}]`).join(", ")}. Use an id.`),K.length===1){P.add(K[0]);continue}Dn(`No ${b.replace(/s$/,"")} matches "${j}". Known: ${N.map(tt=>`${tt.name} [${tt.id}]`).join(", ")}.`)}return[...P]}function p(T){const N=m(T);if(Qo[N])return Qo[N];const b=String(T).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(b)?b.toLowerCase():(Dn(`Colour "${T}" is not understood. Use #rrggbb or one of ${Object.keys(Qo).join(", ")}.`),null)}function g(T){const N=_(T.lights??T.targets??T.target,t.lights,"lights"),b=[],I=[];for(const P of N){const j=P.capabilities,at={};if(T.on!=null&&(at.on=!!T.on),T.brightness!=null){const dt=Number(T.brightness);Number.isFinite(dt)||Dn('"brightness" is a percentage, 1–100.'),j.includes("brightness")?(at.brightness=Sa(dt>1||dt===0?dt/100:dt,.05,1),at.on??=!0):b.push(`${P.name} cannot dim.`)}T.white!=null&&T.color_temperature==null&&(T.color_temperature=tr[m(T.white)]??Dn('"white" is warm, neutral or cool.')),T.color_temperature!=null&&(j.includes("temp")?(at.temp=Sa(Number(T.color_temperature),2200,6500),at.color=null,at.on??=!0):b.push(`${P.name} has no adjustable white.`)),T.color!=null&&(j.includes("color")?(at.color=p(T.color),at.on??=!0):b.push(`${P.name} cannot change colour.`)),T.toggle&&(at.on=!o.lights[P.id].on),Object.keys(at).length&&(n.setLight(P.id,at),I.push(P))}return!I.length&&!b.length&&Dn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:I,notes:b}}function w(T){const N=_(T.acs??T.targets??T.target,t.acs,"air conditioners"),b=[],I=[];for(const P of N){const j=n.acFeatures(P.id),at={};if(T.temperature!=null){const dt=Math.round(Number(T.temperature));Number.isFinite(dt)||Dn('"temperature" is in °C.'),(dt<P.min||dt>P.max)&&b.push(`${P.name} goes from ${P.min} to ${P.max}°C; set to ${Sa(dt,P.min,P.max)}.`),at.target=Sa(dt,P.min,P.max)}T.mode!=null&&(j.modes.includes(T.mode)||Dn(`${P.name} modes: ${j.modes.join(", ")}.`),at.mode=T.mode),T.fan!=null&&(j.fans.includes(T.fan)||Dn(`${P.name} fan speeds: ${j.fans.join(", ")}.`),at.fan=T.fan),T.on!=null?at.on=!!T.on:Object.keys(at).length&&(at.on=!0),Object.keys(at).length&&(n.setAC(P.id,at),I.push(P))}return I.length||Dn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:I,notes:b}}function R(T){const N=m(T.scene??""),b=t.scenes.find(I=>I.id===T.scene||m(I.name)===N);return b||Dn(`No scene "${T.scene}". Scenes: ${t.scenes.map(I=>`${I.name} [${I.id}]`).join(", ")||"none"}.`),n.applyScene(b.id),b}function y(T,N,b){return[...T.map(P=>b==="light"?`${r.get(P.room)} · ${P.name}: ${l(P)}`:`${r.get(P.room)} · ${P.name}: ${u(P)}`),...N].join(`
`)}function C(T,N){const b=T.map(j=>j.name),I=b.length>3?`${b.length} ${N==="light"?"lights":"ACs"}`:b.join(", ");if(N==="light"){const j=T.filter(Ot=>o.lights[Ot.id].on).length,at=j===T.length?"On":j===0?"Off":"Set",dt=o.lights[T[0].id],xt=T.length===1&&dt.on&&T[0].capabilities.includes("brightness")?` · ${Bf(dt.brightness)}`:"";return`${at}: ${I}${xt}`}const P=o.acs[T[0].id];return P.on?`${I} → ${P.target}° ${P.mode}`:`Off: ${I}`}const L={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},k={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:_c().map(T=>T.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},S=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:L,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(tr)},color:{type:"string",description:`#rrggbb or ${Object.keys(Qo).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const{changed:N,notes:b}=g(T);return{text:y(N,b,"light")||b.join(`
`),summary:N.length?C(N,"light"):b[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...L,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Jf},fan:{type:"string",enum:jf}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const{changed:N,notes:b}=w(T);return{text:y(N,b,"ac"),summary:C(N,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const N=R(T),b=t.lights.filter(I=>o.lights[I.id].on);return{text:`Scene "${N.name}" is on. Lights on now: ${b.map(I=>`${I.name} (${l(I)})`).join(", ")||"none"}.`,summary:`Scene · ${N.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const T=_w(e),N=(T.furniture||[]).map((b,I)=>({index:I,...b}));return{text:`${zf}

Furniture catalogue (type — default [width, depth] in m — notes):
`+_c().map(b=>`  ${b.type} — [${b.footprint.join(", ")}] — ${b.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...T,furniture:N},null,1)}`,data:{plan:{...T,furniture:N},catalogue:_c()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:er,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:k},item:k,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Ac.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:Iu},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Du},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(T){const{plan:N,changes:b,warnings:I}=yw(e,T.operations);return{text:`Saved: ${b.join("; ")}. The 3D model on the user's screen is updating now.`+(I.length?`
Check: ${I.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:T.note||ww(b.join(", ")),savePlan:N}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(T){const N=typeof T.plan=="string"?JSON.parse(T.plan):T.plan;for(const P of N?.furniture||[])delete P.index;const{plan:b,warnings:I}=Mw(e,N);return{text:"Saved. The 3D model on the user's screen is updating now."+(I.length?`
Check: ${I.join("; ")}.`:""),summary:T.note||"Replaced the floor plan",savePlan:b}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(T){T.room&&!t.rooms.some(P=>P.id===T.room)&&Dn(`No room "${T.room}".`);const N=await i?.(T.room||null);N||Dn("The 3D view cannot draw right now.");const[b,I]=N.split(",");return{image:{data:I,mimeType:b.slice(5).split(";")[0]},text:`The 3D model${T.room?` of ${r.get(T.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],x=(T,N)=>T.group==="read"||T.group==="control"&&N?.control!==!1||T.group==="edit"&&N?.edit!==!1;function M(T){return S.filter(N=>x(N,T)).map(({name:N,title:b,description:I,inputSchema:P,annotations:j})=>({name:N,title:b,description:I,inputSchema:P,annotations:j}))}async function F(T,N,b,I){const P=S.find(j=>j.name===T);if(!P)return O(`Unknown tool "${T}". Tools: ${M(b).map(j=>j.name).join(", ")}.`,`Unknown tool ${T}`);if(!x(P,b))return O(`The owner of this home has not allowed ${P.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${P.title}`);try{const j=await P.run(N||{});P.group==="control"&&s?.({client:I,summary:j.summary});const at=[];j.image&&at.push({type:"image",...j.image}),at.push({type:"text",text:j.text});const dt={content:at,isError:!1,summary:j.summary,quiet:j.quiet||!1};return j.data&&(dt.structuredContent=j.data),j.savePlan&&(dt.savePlan=j.savePlan),j.undo&&(dt.undo=!0),dt}catch(j){return!(j instanceof Nu)&&!(j instanceof c0)&&!(j instanceof SyntaxError)&&console.error(j),O(j.message,`${P.title} failed: ${j.message.length>80?`${j.message.slice(0,78)}…`:j.message}`)}}function O(T,N){return{content:[{type:"text",text:`Error: ${T}`}],isError:!0,summary:N}}function W(T,N,b,I){const[P,j,at,dt]=T,xt=(K,tt)=>({text:`${K}

${V(N)}`,summary:tt,ok:!0}),Ot=(K,tt=400)=>({text:`Not done: ${K}

The guide with every link: ${N}`,status:tt,ok:!1,summary:`Link refused: ${K}`});try{if(P==="state"||!P)return{text:`${d()}

${V(N)}`,summary:"Looked at the home",ok:!0};if(b?.control===!1)return Ot("the owner has not allowed controlling devices through this link.",403);let K;if(P==="light"){const tt={lights:[j]};if(at==="on"||at==="off")tt.on=at==="on";else if(at==="toggle")tt.toggle=!0;else if(at==="brightness")tt.brightness=Number(dt);else if(tr[at])tt.color_temperature=tr[at];else if(at==="kelvin")tt.color_temperature=Number(dt);else if(at==="color")tt.color=dt;else return Ot(`unknown light action "${at}".`);return K=g(tt),s?.({client:I,summary:C(K.changed,"light")}),xt(`Done.
${y(K.changed,K.notes,"light")}`,C(K.changed,"light"))}if(P==="ac"){const tt={acs:[j]};if(at==="on"||at==="off")tt.on=at==="on";else if(at==="temp")tt.temperature=Number(dt);else if(at==="mode")tt.mode=dt;else if(at==="fan")tt.fan=dt;else return Ot(`unknown AC action "${at}".`);return K=w(tt),s?.({client:I,summary:C(K.changed,"ac")}),xt(`Done.
${y(K.changed,K.notes,"ac")}`,C(K.changed,"ac"))}if(P==="scene"){const tt=R({scene:j});return s?.({client:I,summary:`Scene · ${tt.name}`}),xt(`Done. Scene "${tt.name}" is on.`,`Scene · ${tt.name}`)}if(P==="room"||P==="all"){const tt=P==="room"?j:"all",[Et,Yt]=P==="room"?[at,dt]:[j,at];if(P==="all"&&Et==="off"){n.setAllLights(!1);for(const Pt of t.acs)n.setAC(Pt.id,{on:!1});return s?.({client:I,summary:"Everything off"}),xt("Done. Every light and air conditioner is off.","Everything off")}if(Et==="lights"&&(Yt==="on"||Yt==="off")){K=g({lights:[tt],on:Yt==="on"});const Pt=`${Yt==="on"?"On":"Off"}: ${tt==="all"?"all lights":`${r.get(tt)||tt} lights`}`;return s?.({client:I,summary:Pt}),xt(`Done.
${y(K.changed,K.notes,"light")}`,Pt)}if(Et==="acs"&&(Yt==="on"||Yt==="off")){K=w({acs:[tt],on:Yt==="on"});const Pt=`${Yt==="on"?"On":"Off"}: ${tt==="all"?"all ACs":`${r.get(tt)||tt} ACs`}`;return s?.({client:I,summary:Pt}),xt(`Done.
${y(K.changed,K.notes,"ac")}`,Pt)}}return Ot(`"${T.join("/")}" is not an action link.`,404)}catch(K){return K instanceof Nu||console.error(K),Ot(K.message)}}const V=T=>`The home now:
${d()}

All actions: ${T}`;function U(T){const N=[T?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",T?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${N.length?` and ${N.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(T?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function z(T,N){const b=N?.control!==!1,I=N?.edit!==!1,P=[];if(P.push(`# House Control — ${t.name}`,""),P.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),P.push("## Rules",""),P.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),P.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),P.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),P.push("- Air conditioners may be infrared: the state below is what was last sent to them."),b||P.push("- The owner made this link read-only for devices: you can look, but not switch anything."),P.push(""),P.push("## How to act",""),P.push("Use the first of these that you can:",""),P.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${T}/mcp\` (Streamable HTTP, no sign-in). Tools: ${M(N).map(j=>j.name).join(", ")}.`),P.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${T}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${T}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${T}/api/tools\`; OpenAPI: \`${T}/openapi.json\`.`),P.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${T}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),P.push(""),P.push("## The home right now","","```",d(),"```",""),P.push(`Fresh state at any time: ${T}/do/state`,""),b){P.push("## Action links",""),P.push("### Everything"),P.push(`- All lights on: ${T}/do/all/lights/on`),P.push(`- All lights off: ${T}/do/all/lights/off`),t.acs.length&&P.push(`- Every air conditioner off: ${T}/do/all/acs/off`),P.push(`- Everything off (lights and air conditioners): ${T}/do/all/off`);for(const j of t.scenes)P.push(`- Scene "${j.name}": ${T}/do/scene/${encodeURIComponent(j.id)}`);for(const j of t.rooms){const at=t.lights.filter(xt=>xt.room===j.id),dt=t.acs.filter(xt=>xt.room===j.id);if(!(!at.length&&!dt.length)){P.push("",`### ${j.name}`),at.length>1&&P.push(`- All ${j.name} lights: on ${T}/do/room/${j.id}/lights/on · off ${T}/do/room/${j.id}/lights/off`);for(const xt of at){const Ot=`${T}/do/light/${encodeURIComponent(xt.id)}`,K=[`on ${Ot}/on`,`off ${Ot}/off`];if(xt.capabilities.includes("brightness"))for(const tt of[10,30,50,75,100])K.push(`${tt}% ${Ot}/brightness/${tt}`);if(xt.capabilities.includes("temp"))for(const tt of Object.keys(tr))K.push(`${tt} white ${Ot}/${tt}`);if(xt.capabilities.includes("color"))for(const tt of Object.keys(Qo))K.push(`${tt} ${Ot}/color/${tt}`);P.push(`- ${xt.name} [${l(xt)}]: ${K.join(" · ")}`)}for(const xt of dt){const Ot=`${T}/do/ac/${encodeURIComponent(xt.id)}`,K=n.acFeatures(xt.id),tt=[];for(let Et=Math.max(xt.min,17);Et<=Math.min(xt.max,28);Et++)tt.push(`${Et}° ${Ot}/temp/${Et}`);P.push(`- ${xt.name} [${u(xt)}]: on ${Ot}/on · off ${Ot}/off`),P.push(`  - temperature (switches it on): ${tt.join(" · ")}`),P.push(`  - mode: ${K.modes.map(Et=>`${Et} ${Ot}/mode/${Et}`).join(" · ")}`),P.push(`  - fan: ${K.fans.map(Et=>`${Et} ${Ot}/fan/${Et}`).join(" · ")}`)}}}P.push("")}if(I){P.push("## Changing the home itself (the 3D model)",""),P.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),P.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${T}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),P.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),P.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),P.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const j=t.rooms[0]?.id||"living";P.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${j}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),P.push(zf,"")}return P.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),P.join(`
`)}return{async handle(T){const{op:N,permissions:b,base:I,client:P}=T;switch(N){case"tools":return{tools:M(b)};case"call":return F(T.tool,T.arguments,b,P);case"guide":return{text:z(I,b)};case"instructions":return{text:U(b)};case"link":return W(T.path||[],I,b,P);default:return{error:`Unknown request ${N}`}}}}}const ww=n=>n.charAt(0).toUpperCase()+n.slice(1),zf=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,Ew=720,Hf=360,Gf=480,Tw=600;function Aw(n,t,e,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(Gf,Math.max(Hf,n/2));return{kind:"split",start:n-s,end:n-s}}if(e&&e.width>0&&e.height>e.width)return{kind:"split",start:e.x,end:e.x+e.width};if(e&&e.height>0)return{kind:"table",start:e.y,end:e.y+e.height};if(n>=Ew&&n>t*.8){const s=Math.min(Gf,Math.max(Hf,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=Tw&&t>n?{kind:"stack",start:Math.round(t/2)}:{kind:"stack",start:null}}const Cw=(n,t)=>n&&t&&n.kind===t.kind&&n.start===t.start&&n.end===t.end;function Rw(n,t,e){const{kind:i,id:s}=e;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:e.on??!n.state.lights[s].on});break;case"room":{const o=t.lights.filter(a=>a.room===s).map(a=>a.id),r=e.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(e.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:e.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(e.target)&&n.setAC(s,{target:e.target});break;default:return!1}return!0}const Pw=900;let xc=0,Vf=0;function Lw(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Wf(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function $f(n,t){try{const e=t.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new e(t,{bubbles:!0}))}catch{}}const yc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function Dw(){const n=Lw();if(n){for(const t of["pointerdown","pointermove","keydown"])window.addEventListener(t,e=>{const i=performance.now();if(Wf(n)){$f(n,t),xc=i+Pw,yc(e);return}if(i<xc){yc(e);return}t!=="pointermove"&&i-Vf>1e3&&(Vf=i,$f(n,t))},{capture:!0,passive:!1});for(const t of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(t,e=>{(performance.now()<xc||Wf(n))&&yc(e)},{capture:!0,passive:!1})}}xd();qa();const Mc=[62,50],bo=document.getElementById("app");Xn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const t=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));Xn&&t&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${t}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function bc(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),t=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),t}function Iw(n,t){const e=new URL(location.href);e.searchParams.set("mode",n),t&&e.searchParams.set("room",t),location.href=e.toString()}function Uw(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function fr(n,t){console.error(t),bo.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(t?.message||t)))),String(t?.message||t)}async function Nw(){let n,t;try{t=await ku(),n=Bu(structuredClone(t))}catch(b){fr("Could not open this home",b);return}F2(n.theme);const e=em(n);R0(n);const i=[...n.lights,...n.acs].some(Kn);if(!e.restored&&!i){const b=n.scenes.find(I=>I.id==="cozy")||n.scenes[1]||n.scenes[0];b&&e.applyScene(b.id),n.acs[0]&&e.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=gw(bo,n,e,{onFocus:b=>s?.focus(b),onSunMode:()=>f(),onMenu:(b,I)=>{if(I!=="escape"){if(I!=="agent")if(I==="scan")Iw("scan",o.room!=="all"?o.room:null);else if(I==="kiosk"){const{on:P,ok:j}=G2();o.setKioskIcon(P),o.toast(j?P?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else I==="layout"?o.openSheet({kind:"display"}):Uw()}}});try{let b=function(P){if(P.kind==="ac"||P.kind==="group"){o.openSheet({kind:P.kind,id:P.id});return}const j=e.lightCfg.get(P.id);if(j.dumb||j.plate&&!Kn(j)){I(P);return}o.openSheet({kind:"light",id:P.id})},I=function(P){if(P)if(P.kind==="light"){const j=e.lightCfg.get(P.id);if(!n.explainSwitches&&(j.dumb||j.plate&&!Kn(j))){const at=j.dumb&&j.poweredBy?e.lightCfg.get(j.poweredBy):null,dt=at?at.id:P.id;o.confirmPower(e.lightCfg.get(dt),!e.state.lights[dt]?.on,()=>{e.toggleLight(dt);for(const xt of n.lights)xt.poweredBy===dt&&s.highlight(xt.id,2)});return}if(j.dumb){const at=j.poweredBy&&e.lightCfg.get(j.poweredBy);at&&s.highlight(at.id),o.toast(at?`${j.name} is powered by ${at.name}${Kn(at)?"":" (a plain switch)"}`:`${j.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(j.plate&&!Kn(j)){s.highlight(j.id,2);const at=n.lights.filter(dt=>dt.poweredBy===j.id).map(dt=>dt.name);o.toast(`${j.name} is a plain switch${at.length?` for ${at.join(", ")}`:""}`);for(const dt of n.lights)dt.poweredBy===j.id&&s.highlight(dt.id,2);return}o.confirmPower(j,!e.state.lights[P.id].on,()=>{e.toggleLight(P.id);for(const at of n.lights)at.poweredBy===P.id&&s.highlight(at.id,2)})}else P.kind==="ac"?o.openSheet(P):P.kind==="room"&&o.selectRoom(P.id)};s=Kp(o.canvas,n,e,{background:Au().bg,level:Ow(n),onLevel(P){o.levelShown(P);try{localStorage.setItem(d0(n),P)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:P=>{if(ts.low||ts.source==="pinned"||Yp())return;const j=bu(Mu.low);s?.setGraphics({...j}),qa(),o.toast(`Switched to Low power for smooth motion on this device (${P} fps). Display settings change it back.`)},onPick:P=>I(P),onAmbiguous:(P,j,at)=>o.choose(P,j,dt=>at==="hold"?b(dt):I(dt),{onHover:dt=>{dt?.kind==="light"&&s.highlight(dt.id,1.2)}}),onHold:P=>b(P)})}catch(b){fr("3D view failed to start",b);return}o.attach(s),V2(),k0(n,(b,I)=>s.setPresence(b,I));let r=new Map;AM(n,{sources(b){o.setTimerSources(b);const I=new Map;for(const[P,j]of b)I.set(j.entity,[...I.get(j.entity)||[],P]);r=new Map;for(const P of I.values()){const j=P.filter(at=>!n.lights.find(dt=>dt.id===at)?.plate);for(const at of j.length?j:P)r.set(at,!0)}},tick(b){o.setTimers(b),s.setTimers(new Map([...b].filter(([I])=>r.has(I))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",u={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let c="auto";try{const b=localStorage.getItem(l);(b==="day"||b==="night")&&(c=b)}catch{}let h=null;function d(){a||(s.setSun(c==="auto"?h:u[c]),o.setSunMode(c))}function f(){c={auto:"day",day:"night",night:"auto"}[c];try{c==="auto"?localStorage.removeItem(l):localStorage.setItem(l,c)}catch{}d()}if(N2(b=>{s?.setBackground?.(b.bg),o.themeChanged?.()}),(n.showWeather!==!1||n.weatherFx!==!1)&&F0(b=>{o.setWeather(b),n.weatherFx!==!1&&s.setWeather(b&&!b.stale?b:null)},{entity:n.weather||null}),a){const[b,I]=a.split(",").map(Number);s.setSun({azimuth:b,elevation:I})}else O0(b=>{h=b,c==="auto"&&s.setSun(b)}),d();const m=U0(n).map((b,I)=>({...b,color:Xa[I%Xa.length]}));m.length&&(s.setGroups(m),o.setGroups(m,{toggle:(b,I)=>N0(b.id,I).catch(P=>o.toast(`${b.name}: ${P.message||P}`)),show:(b,I)=>s.showGroup(b.id,I)}));const _=document.documentElement,[p,g,w,R]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let y=window.__HOUSE_BOOT__?.fold||(R?{x:p,y:g,width:w,height:R}:null),C=null,L=innerWidth>=600;function k(){if(!Xn)return;const b=Aw(innerWidth,innerHeight,y,$p()),I=innerWidth>=600;if(C&&I&&!L&&s.intro(),L=I,Cw(C,b))return;const P=C&&C.kind!==b.kind;C=b,_.classList.toggle("split",b.kind==="split"),_.classList.toggle("table",b.kind==="table");for(const[j,at]of[["--split-start",b.start],["--split-end",b.end]])at==null?_.style.removeProperty(j):_.style.setProperty(j,`${Math.round(at)}px`);P&&(o.relayout(),W())}si.setFold=b=>{y=b||null,k()},window.addEventListener("house3d:layout",k),window.addEventListener("resize",k),k();const S=n.levels.length>1?44:0,x=n.hideRoomList===!0;_.classList.toggle("no-list",x);const M=n.scenesDock;_.dataset.dock=M;let F=0;function O(){let b=0;try{const I=window.frameElement;if(I){const P=window.parent.visualViewport?.height||window.parent.innerHeight;b=Math.max(0,Math.min(innerHeight*.5,Math.round(I.getBoundingClientRect().bottom-P)))}}catch{}b!==F&&(F=b,document.documentElement.style.setProperty("--frame-cut",`${b}px`),W())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(O)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(O)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(O),{capture:!0,passive:!0})}catch{}function W(){const b=Xn?50+bc():Mc[0],I=innerWidth<600;x&&I?s.setInsets(bc()+140,S+86+F):x&&M==="top"?s.setInsets(b+84,S):x&&M==="bottomRight"?s.setInsets(b,S+90):x?s.setInsets(b,S,M==="rail"?84:112):Xn?s.setInsets(50+bc(),(C?.kind==="stack"?36:0)+S):s.setInsets(Mc[0],Mc[1]+S)}W(),O(),setTimeout(O,800),new ResizeObserver(()=>{O(),Xn?W():s.resize()}).observe(o.canvas);const V=()=>{s.setRunning(!0),s.intro()},U=()=>{s.setRunning(!1)};if(si.shown=V,si.hidden=()=>{U(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},si.setNotch=b=>o.setNotch(b),Xn){let b=null;window.addEventListener("pointerdown",I=>{const P=C?.kind==="split"?C.end:0;b=I.clientX>=P&&I.clientX-P<28?{x:I.clientX,y:I.clientY}:null},!0),window.addEventListener("pointerup",I=>{const P=b&&I.clientX-b.x>56&&Math.abs(I.clientY-b.y)<80;b=null,P&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{b=null},!0)}si.applyRemote=b=>e.applyRemote(b),e.onSettled=L0,D0(b=>e.applyRemote(b)),si.adopt=b=>e.adopt(b),si.share=()=>e.share(),si.widget=b=>{e.source="Widget";try{for(const I of[].concat(b))Rw(e,n,I)}finally{e.source=null}},si.openDevice=b=>{e.acCfg.has(b)?o.openSheet({kind:"ac",id:b}):e.lightCfg.has(b)?o.openSheet({kind:"light",id:b}):n.rooms.some(I=>I.id===b)&&(o.closeSheet(),o.selectRoom(b))};const z=Sw({store:e,config:n,raw:t,render:b=>Fw(n,e,b),onAction:({client:b,summary:I})=>{I&&o.toast(I,b||"AI")}});si.agent=async b=>{e.source=b.client||"AI";try{return JSON.stringify(await z.handle(b))}finally{e.source=null}},si.agentLive=b=>o.setAgentLive(!!b),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,si.openAtLogin=b=>{},e.onDeviceError=(b,I)=>{const P=e.lightCfg.get(b)?.name||e.acCfg.get(b)?.name||b;o.toast(`${P}: ${I}`)};const T=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?U():T());for(const b of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(b,T,{passive:!0});const N=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");e.acCfg.has(N)?o.openSheet({kind:"ac",id:N}):e.lightCfg.has(N)&&o.openSheet({kind:"light",id:N}),V(),e.summary(),window.__house={store:e,world:s,panel:o,config:n}}const d0=n=>`house.level:${n.name}`;function Ow(n){try{return localStorage.getItem(d0(n))}catch{return null}}async function Fw(n,t,e){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=Kp(i,n,t,{onHover(){},onPick(){}}),o.setInsets(0,0),e&&o.focus({kind:"room",id:e}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}Dw();const wa=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";wa==="editor"?(document.documentElement.classList.add("mode-editor"),Lr(()=>import("./editor-B1OtLdcb.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(bo)).catch(n=>fr("Editor failed to start",n))):wa==="scan"?(document.documentElement.classList.add("mode-scan"),Lr(()=>import("./scan-4L4Xvxdq.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(bo)).catch(n=>fr("Scan page failed to start",n))):wa==="agent"?Lr(()=>import("./console-CQCoZCnF.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(bo)).catch(n=>fr("AI Access failed to start",n)):wa==="island"?(document.documentElement.classList.add("mode-island"),Lr(()=>import("./island-Ie3yKrA1.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(bo)).catch(n=>console.error(n))):Nw();export{F2 as A,Au as B,Zt as C,em as D,Ia as E,$a as F,Bw as L,Bn as M,ts as Q,Ud as R,zw as S,zs as T,H0 as W,J0 as a,Gw as b,Zf as c,ku as d,Fu as e,Xn as f,qe as g,v as h,Rt as i,Kn as j,Kp as k,K0 as l,yM as m,Bu as n,V0 as o,zn as p,si as q,W0 as r,Y0 as s,Vw as t,Ww as u,rb as v,ab as w,er as x,Ac as y,Hw as z};

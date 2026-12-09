const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-D4NpV6kH.js","./editor-CQM_qTBO.css","./scan-Ctw3zD5Y.js","./scan-DrPONqNR.css","./console-D-QtPb77.js","./console-keppEKOa.css","./island-CgY3Fbsl.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const T0="modulepreload",A0=function(n,t){return new URL(n,t).href},Od={},Nr=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=r(e.map(c=>{if(c=A0(c,i),c in Od)return;Od[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const p=a[_];if(p.href===c&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":T0,h||(m.as="script"),m.crossOrigin="",m.href=c,u&&m.setAttribute("nonce",u),document.head.appendChild(m),h)return new Promise((_,p)=>{m.addEventListener("load",_),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},Wu="homeassistant";function Xe(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Da=(n,t,e)=>Math.min(e,Math.max(t,n)),C0=(n,t,e)=>"#"+[n,t,e].map(i=>Math.round(Da(i,0,255)).toString(16).padStart(2,"0")).join(""),R0=n=>{const t=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!t)return null;const e=parseInt(t[1],16);return[e>>16&255,e>>8&255,e&255]},al=n=>!n||n.state==="unavailable"||n.state==="unknown";function ep(n=[]){const t={};for(const[e,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(t[e]=s)}return t}const P0=["auto","low","medium","high","turbo"],L0={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function np(n=[]){const t={};for(const[e,i]of Object.entries(L0)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(t[e]=s)}return t}function D0(n){if(al(n))return null;const t=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(t.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:Da(s,.05,1)}:{on:!1}}if(n.entity_id?.startsWith("valve."))return{on:["open","opening"].includes(n.state)};if(n.entity_id?.startsWith("sensor.")){const i=Number(n.state);return Number.isFinite(i)?{on:i>=1200,value:i}:null}const e={on:n.state==="on"};return n.state==="on"&&Number.isFinite(t.brightness)&&(e.brightness=Da(t.brightness/255,.05,1)),t.color_mode==="color_temp"&&Number.isFinite(t.color_temp_kelvin)?(e.temp=Da(t.color_temp_kelvin,2200,6500),e.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(t.color_mode)&&Array.isArray(t.rgb_color)&&(e.color=C0(...t.rgb_color)),e}function I0(n){if(al(n))return null;const t=n.attributes||{},e=ep(t.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(t.hvac_action==="idle"||t.hvac_action==="off");const s=Object.entries(e).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(t.temperature)?i.target=t.temperature:Number.isFinite(t.target_temp_low)&&Number.isFinite(t.target_temp_high)&&(i.target=Math.round((t.target_temp_low+t.target_temp_high)/2)),Number.isFinite(t.current_temperature)&&(i.roomTemp=t.current_temperature);const o=np(t.fan_modes),r=Object.entries(o).find(([,c])=>c===t.fan_mode)?.[0];r&&(i.fan=r);const a=t.swing_modes||[];t.swing_mode&&a.length&&(i.swing=t.swing_mode==="off"?"off":"swing");const l=t.preset_modes||[];l.includes("sleep")&&(i.sleep=t.preset_mode==="sleep"),l.includes("eco")&&(i.eco=t.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>e[c]),fans:P0.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function U0(n){if(al(n))return null;const t=Number(n.state);return Number.isFinite(t)?n.attributes?.unit_of_measurement==="°F"?(t-32)*5/9:t:null}const Fd="script.light_soft_fade",N0=.6;function O0([n,t,e]){const i=Math.max(n,t,e)/255,s=Math.min(n,t,e)/255,o=i-s,[r,a,l]=[n/255,t/255,e/255];let u=0;return o>0&&(u=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(u*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function F0(n,t,e,i){const s=t?.attributes||{},o={};if(e)o.hs=O0(e);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(t?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(t?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:t?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function k0(n,t,e,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(d,f={},m=o)=>[m,d,{...r,...f}];if(o==="valve")return typeof t.on!="boolean"?[]:[a(t.on?"open_valve":"close_valve")];if(o==="binary_sensor"||o==="sensor")return[];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player"||o==="siren")return typeof t.on!="boolean"?[]:[a(t.on?"turn_on":"turn_off")];if(o==="cover")return t.on===!1?[a("close_cover")]:Number.isFinite(t.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(t.brightness*100)})]:t.on===!0||Number.isFinite(t.brightness)?[a("open_cover")]:[];if(o==="light"){if(t.on===!1)return[a("turn_off")];const d={};Number.isFinite(t.brightness)&&(d.brightness_pct=Math.round(t.brightness*100)),Number.isFinite(t.temp)&&(d.color_temp_kelvin=Math.round(t.temp));const f=R0(t.color);if(f&&(d.rgb_color=f),!Object.keys(d).length&&t.on!==!0)return[];const m=Object.keys(d).length&&s?.[Fd]?F0(t,i,f,e):null;return m?[["script","turn_on",{entity_id:Fd,variables:{lights:n,to:m,seconds:N0}}]]:[a("turn_on",d)]}if(o!=="climate")return[];const l=i?.attributes||{},u=ep(l.hvac_modes),c=np(l.fan_modes),h=[];if(t.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(t.on===!0||t.mode){const d=!i||i.state==="off",f=Number.isFinite(e?.roomTemp)&&Number.isFinite(e?.target)&&e.roomTemp<e.target?"heat":"cool",m=t.mode||(d?f:e?.mode)||f,_=u[m]||Object.values(u)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(t.target)&&h.push(a("set_temperature",{temperature:t.target})),t.fan&&c[t.fan]&&h.push(a("set_fan_mode",{fan_mode:c[t.fan]})),t.swing&&h.push(a("set_swing_mode",{swing_mode:t.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof t[d]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:t[d]?d:"none"}));return h}const ur=new Map;function B0(n){ur.clear();const t=e=>e?.service===Wu&&e.id?e.id:null;for(const e of n.lights)t(e.link)&&ur.set(e.id,{kind:"light",entity:e.link.id});for(const e of n.acs)(t(e.link)||t(e.sensor))&&ur.set(e.id,{kind:"ac",entity:t(e.link),sensor:t(e.sensor)})}async function z0({id:n,patch:t,state:e}){const i=ur.get(n),s=Xe();if(!i?.entity||!s)return;const o=k0(i.entity,t,e,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:u,...c}=l;await s.callService(r,a,c,{entity_id:u})}}const ip=new Set,H0=n=>{ip.add(n)};function G0(n,{interval:t=250}={}){const e=new Map;let i=!0;const s=()=>{const r=Xe();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of ur){const h=c.entity?r.states[c.entity]:null,d=c.sensor?r.states[c.sensor]:null,f=e.get(u);if(ip.delete(u)||i||!f||f.s!==h||f.t!==d)if(e.set(u,{s:h,t:d}),c.kind==="light"){const p=D0(h);p&&(a.lights[u]=p,l=!0)}else{const p=h?I0(h):null,g=p?{...p.ac}:{},w=U0(d);w!=null&&(g.roomTemp=w),Object.keys(g).length&&(a.acs[u]=g,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,t);return()=>clearInterval(o)}function V0(){const n=Xe();if(!n)return[];const t=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},e=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:Wu,id:i,name:a.friendly_name||i,room:t(i),online:!al(s)};if(r==="light"){const u=a.supported_color_modes||[],c=[];u.some(h=>h!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&c.push("color"),e.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))e.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const u=a.supported_features&4?["brightness"]:[];e.push({...l,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else r==="media_player"?e.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="valve"||r==="siren"?e.push({...l,kind:"light",capabilities:[],detail:r==="valve"?`valve · ${a.device_class||"open/close"}`:"siren"}):r==="binary_sensor"&&["moisture","gas","smoke","carbon_monoxide","safety","problem"].includes(a.device_class)?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class} sensor`}):r==="sensor"&&(a.device_class==="carbon_dioxide"||/ppm/i.test(a.unit_of_measurement||""))?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class||"air"} sensor · ${a.unit_of_measurement||""}`}):r==="climate"?e.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&e.push({...l,kind:"sensor",detail:"temperature sensor"})}return e.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const Pc="house3d-data";async function sp(){const n=Xe();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:Pc}))?.house3d_plan||null}catch{return null}}async function Lc(n){const t=Xe();if(!t?.callWS)throw new Error("Open this page from Home Assistant to save");if(!t.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let e=null;try{e=(await t.callWS({type:"lovelace/config",url_path:Pc}))?.house3d_plan||null}catch{}await t.callWS({type:"lovelace/config/save",url_path:Pc,config:{views:[],house3d_plan:n,house3d_plan_prev:e,saved:new Date().toISOString(),by:t.user?.name||null}})}function W0(n){const t=Xe();if(!t)return[];const e=new Map;for(const o of n.lights)o.link?.service===Wu&&o.link.id&&e.set(o.link.id,[...e.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=t.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(t.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>e.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function $0(n,t){const e=Xe();if(!e)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await e.callService(i,t?"turn_on":"turn_off",{},{entity_id:n})}function X0(n,{interval:t=5e3}={}){let e=null;const i=()=>{const o=Xe()?.states?.["sun.sun"];!o||o===e||(e=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,t);return()=>clearInterval(s)}function kd(){const n=Xe()?.config||{},t=(n.location_name||"").trim();if(t&&!/^(home|my home|house)$/i.test(t))return t;const e=n.time_zone||"";return e.includes("/")?e.split("/").pop().replace(/_/g," "):""}function q0(n,{entity:t=null,interval:e=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const d=Xe()?.states||{};return t&&d[t]?t:Object.keys(d).find(f=>f.startsWith("weather."))||null},l=()=>{const d=r&&Xe()?.states?.[r];if(!d){n(null);return}if(d.state==="unavailable"||d.state==="unknown"){let _=null;try{_=JSON.parse(localStorage.getItem("house3d.lastWeather")||"null")}catch{}n(_&&Date.now()-_.at<12*36e5?{..._,stale:!0,city:kd()}:null);return}const f=d.attributes||{},m={entity:r,condition:d.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:kd()};try{localStorage.setItem("house3d.lastWeather",JSON.stringify({...m,at:Date.now()}))}catch{}n(m)},u=async()=>{const d=Xe()?.connection;if(!(!d||!r||o))try{o=await d.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},c=()=>{const d=a();if(d!==r){r=d;try{o?.()}catch{}o=null,s=null,u()}const f=r&&Xe()?.states?.[r];f!==i&&(i=f,l())};c();const h=setInterval(c,e);return()=>{clearInterval(h);try{o?.()}catch{}}}const nn=n=>Xe()?.states?.[n]||null;function Bd(n){const t=Xe();return t?.devices?.[t?.entities?.[n]?.device_id]?.model||""}async function Or(n,t,e={}){const i=Xe();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",t,e,{entity_id:n})}async function ps(n,t,e={},i=null){const s=Xe();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,t,e,i?{entity_id:i}:void 0)}function Y0(n,t,{interval:e=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=Xe()?.states;if(l)for(const u of i){const c=l[u.distance];let h=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?h/=100:d==="mm"?h/=1e3:d==="ft"&&(h*=.3048);const f={present:o(l[u.presence]),moving:o(l[u.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[u.inBed])},m=JSON.stringify(f);s.get(u.id)!==m&&(s.set(u.id,m),t(u.id,f))}};r();const a=setInterval(r,e);return()=>clearInterval(a)}const Dc=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","leak","gas","co2","valve","siren"],K0=["switch","outlet"],Z0=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],Qw=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],J0=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter","gas","co2","valve","siren"],j0=["curtain","shutter"],Q0=n=>Z0.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(t=>t==="color"||t==="temp"),tm=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},zd=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter","leak","gas","co2","valve","siren"],op=["leak","gas","co2"],em=[...op,"valve","siren"],nm={switch:1.2,outlet:.3},Fr={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},im={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},sm={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},Hd={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function om([n,t],e=[],i=null){let s=null;for(const o of e){if(!(o.type in Fr)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??sm[o.type])+.04,a=im[o.type]+.04,l=(o.rot||0)*Math.PI/180,u=n-o.pos[0],c=t-o.pos[1],h=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(d)>a/2)continue;const f=typeof Fr[o.type]=="function"?Fr[o.type](o):Fr[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function Gd([n,t],e,i=[]){const s=(l,u)=>e.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),o=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of e){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,h,d,f,[m,_],p]of u)for(let g=c+.1;g<=h-.1+1e-6;g+=a){const[w,P]=f==="x"?[g,d]:[d,g];if(s(w+m*.06,P+_*.06)||o(w,P))continue;const M=Math.hypot(n-w,t-P);(!r||M<r.d)&&(r={d:M,pos:[Math.round(w*1e3)/1e3,Math.round(P*1e3)/1e3],rot:p})}}return r}const Vd=["north","south","east","west"];class Ic extends Error{}const Uc=Dc,xr=["tuya","link","sensor"];function rm(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Un=n=>!!rm(n),tE={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},rr=["oak","walnut","tile","stone","marble","carpet","paving","grass"],Ga=.3;function $u(n){const t=Array.isArray(n?.levels)?n.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:"Ground floor"}]}async function Xu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await sp();if(i)return i}const t=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",e=await fetch(`./plans/${t}.json`,{cache:"no-cache"});if(!e.ok)throw new Ic(`Plan "${t}" not found (HTTP ${e.status})`);try{return await e.json()}catch(i){throw new Ic(`Plan "${t}" is not valid JSON: ${i.message}`)}}async function eE(){return qu(await Xu())}function hn(n,t){if(!n)throw new Ic(t)}const kr=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function qu(n){hn(n&&typeof n=="object","Plan must be a JSON object"),hn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const t=new Set,e=(y,b)=>{hn(typeof y=="string"&&y,`${b} is missing an "id"`),hn(!t.has(y),`Duplicate id "${y}"`),t.add(y)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=$u(n).map(y=>{hn(!s.has(y.id),`Duplicate floor id "${y.id}"`),s.add(y.id);const b=Number.isFinite(y.wallHeight)&&y.wallHeight>0?y.wallHeight:i,B={id:y.id,name:y.name||y.id,wallHeight:b,elevation:o,wallColor:[y.wallColor,n.wallColor].find(k=>typeof k=="string"&&/^#[0-9a-f]{6}$/i.test(k))||null};return o+=b+Ga,B}),a=r[0].id,l=(y,b)=>y.level==null?a:(hn(s.has(y.level),`${b} is on unknown floor "${y.level}"`),y.level),u=[],c=n.rooms.map(y=>{e(y.id,"A room"),hn(Array.isArray(y.rect)&&y.rect.length===4&&y.rect.every(Number.isFinite),`Room "${y.id}" needs "rect": [x, z, width, depth]`);const[b,B,k,V]=y.rect;return hn(k>0&&V>0,`Room "${y.id}" has an empty rect`),{id:y.id,partOf:y.partOf||null,name:y.name||y.id,x:b,z:B,w:k,d:V,floor:y.floor||"oak",level:l(y,`Room "${y.id}"`),hidden:y.hidden===!0,active:y.active!==!1,showHuman:y.showHuman!==!1,outdoor:y.outdoor===!0}}),h=new Map(c.filter(y=>!y.partOf).map(y=>[y.id,y]));for(const y of c){const b=y.partOf?h.get(y.partOf):y;hn(b,`Room "${y.id}" is part of unknown room "${y.partOf}"`),u.push({id:b.id,part:y.id,name:b.name,x:y.x,z:y.z,w:y.w,d:y.d,floor:y.partOf?b.floor:y.floor,level:b.level,active:b.active,outdoor:b.outdoor})}const d=[...h.values()].map(y=>{const b=u.filter(U=>U.id===y.id),B=Math.min(...b.map(U=>U.x)),k=Math.min(...b.map(U=>U.z)),V=Math.max(...b.map(U=>U.x+U.w)),W=Math.max(...b.map(U=>U.z+U.d));return{id:y.id,name:y.name,x:B,z:k,w:V-B,d:W-k,floor:y.floor,level:y.level,hidden:y.hidden,active:y.active,showHuman:y.showHuman}}),f=new Set(d.map(y=>y.id)),m=new Map(c.map(y=>[y.id,y.partOf||y.id])),_=new Map(d.map(y=>[y.id,y.level])),p=(n.openings||[]).map((y,b)=>(hn(kr(y.from)&&kr(y.to),`Opening #${b+1} needs "from" and "to" points`),hn(y.from[0]===y.to[0]||y.from[1]===y.to[1],`Opening #${b+1} must be axis-aligned`),{type:y.type||"door",from:y.from,to:y.to,sill:y.sill??.85,head:y.head??2.1,level:l(y,`Opening #${b+1}`)})),g=(n.lights||[]).map(y=>{const b={...y,room:m.get(y.room)??y.room};return e(b.id,"A light"),hn(f.has(b.room),`Light "${b.id}" refers to unknown room "${b.room}"`),hn(Dc.includes(b.type),`Light "${b.id}" has unknown type "${b.type}" (use ${Dc.join(", ")})`),hn(kr(b.pos),`Light "${b.id}" needs "pos": [x, z]`),{...b,name:b.name||b.id,rot:b.rot||0,capabilities:b.capabilities||[],level:_.get(b.room),...P(b)}}),w=new Set(g.map(y=>y.id));for(const y of g)hn(!y.poweredBy||w.has(y.poweredBy),`"${y.id}" is powered by unknown "${y.poweredBy}"`),hn(y.poweredBy!==y.id,`"${y.id}" cannot power itself`);function P(y){const b=K0.includes(y.type),B=!!(y.link?.id||y.tuya?.deviceId),k=j0.includes(y.type),V={plate:b,dumb:!b&&!k&&!B&&(!!y.poweredBy||zd.includes(y.type)),device:zd.includes(y.type),poweredBy:y.poweredBy||null};if(b){V.capabilities=[];const W=Gd(y.pos,u.filter(U=>U.id===y.room),p);W&&W.d<.6&&(V.pos=W.pos,V.rot=W.rot),V.y=y.y??nm[y.type]}if(J0.includes(y.type)){const W=Gd(y.pos,u.filter(U=>U.id===y.room),p);W&&W.d<.6&&(V.pos=W.pos,V.rot=W.rot)}if((V.dumb||V.device)&&!k&&(V.capabilities=[]),k&&(V.cover=!0),y.type==="tv"&&(V.color=y.color||"#7fb0ff"),y.type==="washer"&&(V.color=y.color||"#9cc8ff"),y.type==="dryer"&&(V.color=y.color||"#ffb27a"),y.type==="bike"&&(V.color=y.color||"#5dff9a"),(y.type==="car"||y.type==="evCharger")&&(V.color=y.color||"#4dff9a"),y.type==="leak"&&(V.color="#3fa0ff"),y.type==="gas"&&(V.color="#ff3b2f"),y.type==="valve"&&(V.color=y.medium==="gas"?"#ffd24a":"#4dd2ff"),y.type==="siren"&&(V.color="#ff2020"),em.includes(y.type)&&(V.safety=y.type),Hd[y.type]&&y.ySnap!==!1){const W=om(y.pos,n.furniture||[],y.level);W&&(V.surface=W,V.y=Math.round((W.top+Hd[y.type](y))*1e3)/1e3)}return V}const M=(n.acs||[]).map(y=>{const b={...y,room:m.get(y.room)??y.room};e(b.id,"An AC"),hn(f.has(b.room),`AC "${b.id}" refers to unknown room "${b.room}"`),hn(kr(b.pos),`AC "${b.id}" needs "pos": [x, z]`),hn(Vd.includes(b.wall),`AC "${b.id}" needs "wall": one of ${Vd.join(", ")}`);const B=["thermostat","cassette","ducted","floor"].includes(b.type)?b.type:"ac",k=n.wallHeight??2.6,V={thermostat:1.5,cassette:k,ducted:k,floor:0,ac:2.2}[B];return{...b,name:b.name||b.id,type:B,y:b.y??V,min:b.min??16,max:b.max??30,level:_.get(b.room)}}),C=(n.scenes||[]).map(y=>(hn(typeof y.id=="string"&&y.id,'A scene is missing an "id"'),{id:y.id,name:y.name||y.id,icon:y.icon||"sun",lights:y.lights||{},acs:y.acs||{},toggle:y.toggle===!0,routine:y.routine||null})),L=(n.furniture||[]).map((y,b)=>{const B=l(y,`Furniture #${b+1}`),k=r.find(V=>V.id===B).wallHeight;return y.type==="stairs"&&y.height==null?{...y,level:B,height:k+Ga}:{...y,level:B}}),z=y=>({minX:Math.min(...y.map(b=>b.x)),minZ:Math.min(...y.map(b=>b.z)),maxX:Math.max(...y.map(b=>b.x+b.w)),maxZ:Math.max(...y.map(b=>b.z+b.d))}),E=z(d);for(const y of r){const b=d.filter(B=>B.level===y.id);y.bounds=b.length?z(b):E}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,theme:typeof n.theme=="string"?n.theme:null,showWeather:n.showWeather!==!1,weatherFx:n.weatherFx!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:d,roomParts:u,openings:p,furniture:L,lights:g,acs:M,scenes:C,bounds:E}}const nE=!1,Wd=new URLSearchParams(location.search),am=Wd.get("platform")||(Wd.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),$n=am==="ios",rp=()=>!!Xe();function iE(){}function sE(){}const oi=window.house=window.house||{};async function lm(n,t={}){if(n==="command")return z0(t);if(n==="services.info")return{homeassistant:{connected:rp(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:V0(),errors:{}};if(n==="savePlan")return await Lc(t.config),{ok:!0};throw new Error("Not available in Home Assistant")}const $d="house-control:state:v1",ap=["cool","heat","dry","fan","auto"],lp=["auto","low","medium","high","turbo"],cm=["swing","l1","l2","l3","l4","l5","off"],Sl=(n,t,e)=>Math.min(e,Math.max(t,n));function um(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const cp=n=>!n.plate&&!n.dumb&&!n.device,wl=n=>cp(n)&&!n.critical;function dm(n,t){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(t-2,27),idle:!1}}function hm(n){const t=new Set,e=new Map(n.lights.map(U=>[U.id,U])),i=new Map(n.acs.map(U=>[U.id,U])),s={lights:{},acs:{},scene:null};for(const U of n.lights)s.lights[U.id]=um(U);for(const U of n.acs)s.acs[U.id]=dm(U,n.outdoorTemp);const o={};let r=!1;try{const U=JSON.parse(localStorage.getItem($d)||"null");for(const H of n.lights)H.type==="valve"&&!(U?.lights||{})[H.id]&&(s.lights[H.id].on=!0);if(U&&U.home===n.name){for(const[H,T]of Object.entries(U.lights||{}))s.lights[H]&&Object.assign(s.lights[H],T);for(const[H,T]of Object.entries(U.acs||{}))s.acs[H]&&Object.assign(s.acs[H],T);for(const[H,T]of Object.entries(U.features||{}))s.acs[H]&&(o[H]=T);s.scene=U.scene||null,r=!0}}catch{}for(const U of n.lights)Q0(U)&&Object.assign(s.lights[U.id],tm(U));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem($d,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const u=n.lights.filter(U=>U.dumb&&U.poweredBy);function c(){for(const U of u)s.lights[U.id].on=!!s.lights[U.poweredBy]?.on}function h(U){c();for(const H of t)H(U);U.type!=="tick"&&(l(),V(),U.adopted||(s.lights,s.acs,s.scene,U.source??W.source,void 0))}const d={light:300,ac:900},f=new Map,m={light:2500,ac:6e3},_=new Map,p=U=>typeof U=="string"&&/^#[0-9a-f]{6}$/i.test(U)?[1,3,5].map(H=>parseInt(U.slice(H,H+2),16)):null,g=(U,H,T)=>{if(U===H)return!0;if(typeof U=="number"&&typeof H=="number")return Math.abs(U-H)<(T==="temp"?60:T==="target"?.5:.015);const O=p(U),S=p(H);return!!(O&&S&&O.every((I,R)=>Math.abs(I-S[R])<=8))};function w(U,H){const T=_.get(U)||{want:{},timer:0};Object.assign(T.want,H),clearTimeout(T.timer),T.timer=0,_.set(U,T)}function P(U,H){const T=_.get(H);T&&(clearTimeout(T.timer),T.timer=setTimeout(()=>{_.get(H)===T&&_.delete(H),W.onSettled?.(H)},m[U]))}function M(U,H){const T=_.get(U);if(!T)return H;const O={};for(const[S,I]of Object.entries(H))S in T.want?g(I,T.want[S],S)&&(delete T.want[S],O[S]=I):O[S]=I;return O}function C(U,H,T){if(!rp())return Promise.resolve();const O=U==="light"?s.lights[H]:s.acs[H],S=lm("command",{id:H,patch:T,state:{...O}});return Promise.race([S,new Promise(I=>setTimeout(I,2e4))])}function L(U,H,T,O){const S=f.get(H);if(S){S.pending={...S.pending,...T},S.before={...O,...S.before};return}const I={pending:null,before:null};f.set(H,I),z(U,H,T,O,I)}function z(U,H,T,O,S){const I=performance.now();C(U,H,T).catch(R=>E(U,H,T,O,S,R)).then(()=>setTimeout(()=>{if(!S.pending){f.delete(H),P(U,H);return}const[R,j]=[S.pending,S.before];S.pending=S.before=null,z(U,H,R,j,S)},Math.max(0,d[U]-(performance.now()-I))))}function E(U,H,T,O,S,I){const R=U==="light"?s.lights[H]:s.acs[H];let j=!1;for(const at of I.detail?.failed||Object.keys(T))if(at in T){if(S.pending&&at in S.pending){S.before[at]=O[at];continue}R[at]===T[at]&&(R[at]=O[at],j=!0)}j&&h({type:U,id:H,reverted:!0}),W.onDeviceError?.(H,I.message)}function y(U,H){const T=e.get(U).capabilities,O={};return"on"in H&&(O.on=!!H.on),"brightness"in H&&T.includes("brightness")&&(O.brightness=Sl(H.brightness,.05,1)),"temp"in H&&T.includes("temp")&&(O.temp=Sl(H.temp,2200,6500),O.color=null),"color"in H&&T.includes("color")&&(O.color=H.color),"value"in H&&(O.value=Number.isFinite(H.value)?H.value:null),O}function b(U,H,{remote:T=!1}={}){const O=s.lights[U];if(!O)return!1;const S=y(U,H),I=Object.fromEntries(Object.entries(S).filter(([j,at])=>O[j]!==at));if(!T&&e.get(U).tuya?.sceneSwitch&&"on"in S&&(I.on=S.on),!Object.keys(I).length)return!1;const R=Object.fromEntries(Object.keys(I).map(j=>[j,O[j]]));return Object.assign(O,S),T||(w(U,I),L("light",U,I,R)),!0}function B(U,H,{remote:T=!1}={}){const O=s.acs[U],S=i.get(U);if(!O)return!1;const I={...H};"target"in I&&(I.target=Sl(Math.round(I.target),S.min,S.max)),!T&&I.on===!0&&!O.on&&(I.idle=!1);const R=Object.fromEntries(Object.entries(I).filter(([It,J])=>O[It]!==J));if(!Object.keys(R).length)return!1;const j=Object.fromEntries(Object.keys(R).map(It=>[It,O[It]]));Object.assign(O,I);const{roomTemp:at,idle:ht,...Mt}=R;return!T&&Object.keys(Mt).length&&(w(U,Mt),L("ac",U,Mt,j)),!0}function k(U,H="lights"){const T=U[H]||{},O=Object.keys(H==="lights"?s.lights:s.acs),S=I=>H==="lights"?wl(e.get(I))?T["*"]?.on:void 0:i.get(I)?.critical?void 0:T["*"]?.on;return O.filter(I=>(T[I]?.on??S(I))===!0)}function V(){const U=Object.entries(s.lights).filter(([T])=>cp(e.get(T))).map(([,T])=>T),H=Object.entries(s.acs).filter(([,T])=>T.on);return{lightsOn:U.filter(T=>T.on).length,lightsTotal:U.length,acOn:H.length,acTarget:H.length?H[0][1].target:null,acMode:H.length?H[0][1].mode:null}}const W={state:s,config:n,restored:r,lightCfg:e,acCfg:i,summary:V,onDeviceError:null,source:null,acFeatures(U){return o[U]||{modes:ap,fans:lp,sleep:!0,eco:!0,swing:!0}},on(U){return t.add(U),()=>t.delete(U)},setLight(U,H){const T=e.get(U);if(T?.dumb&&T.poweredBy){"on"in H&&W.setLight(T.poweredBy,{on:H.on});return}if(T?.circuit&&!H.solo){let O=!1;const S={};for(const I of["on","brightness"])I in H&&(S[I]=H[I]);for(const I of e.values())I.circuit!==T.circuit||I.dumb||(O=b(I.id,I.id===U?H:S)||O);O&&(s.scene=null,h({type:"bulk"}));return}b(U,H)&&(s.scene=null,h({type:"light",id:U}))},toggleLight(U){W.setLight(U,{on:!s.lights[U].on})},setAllLights(U){let H=!1;for(const T of Object.keys(s.lights))wl(e.get(T))&&(H=b(T,{on:U})||H);H&&(s.scene=null,h({type:"bulk"}))},setAC(U,H){B(U,H)&&h({type:"ac",id:U})},sceneActive(U){const H=n.scenes.find(T=>T.id===U);return H?.toggle?k(H).some(T=>s.lights[T]?.on):s.scene===U},applyScene(U){const H=n.scenes.find(T=>T.id===U);if(H){if(H.toggle&&W.sceneActive(U)){for(const T of k(H))b(T,{on:!1});for(const T of k(H,"acs"))B(T,{on:!1});s.scene===U&&(s.scene=null),h({type:"bulk"});return}for(const T of Object.keys(s.lights)){if(e.get(T).dumb)continue;const O={...wl(e.get(T))?H.lights["*"]||{}:{},...H.lights[T]||{}};!("color"in O)&&"temp"in O&&(O.color=null),b(T,O)}for(const T of Object.keys(s.acs)){const O={...i.get(T).critical?{}:H.acs["*"]||{},...H.acs[T]||{}};Object.keys(O).length&&B(T,O)}s.scene=U,h({type:"bulk",scene:U})}},share(){s.lights,s.acs,s.scene},adopt(U){let H=!1;for(const[O,S]of Object.entries(U.lights||{}))H=b(O,S,{remote:!0})||H;for(const[O,S]of Object.entries(U.acs||{}))H=B(O,S,{remote:!0})||H;const T=U.scene??null;T!==s.scene&&(s.scene=T,H=!0),H&&h({type:"bulk",remote:!0,adopted:!0,source:U.source||null})},applyRemote(U){let H=!1;for(const[T,O]of Object.entries(U.lights||{}))H=b(T,M(T,O),{remote:!0})||H;for(const[T,O]of Object.entries(U.acs||{}))H=B(T,M(T,O),{remote:!0})||H;for(const[T,O]of Object.entries(U.features||{}))!s.acs[T]||JSON.stringify(o[T])===JSON.stringify(O)||(o[T]=O,H=!0);H&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let U=!1;for(const[H,T]of Object.entries(s.acs)){const O=i.get(H);if(O.tuya?.sensorId||O.sensor?.id||O.link?.id)continue;const S=Math.min(n.outdoorTemp-2,27),I=T.on&&T.mode!=="fan"?T.target:S,R=T.on?.2:.1,j=Math.abs(I-T.roomTemp)<=R?I:T.roomTemp+Math.sign(I-T.roomTemp)*R;j!==T.roomTemp&&(T.roomTemp=Math.round(j*10)/10,U=!0)}if(U){for(const H of t)H({type:"tick"});l()}},3e3),W}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yu="186",fm=0,Xd=1,pm=2,dr=1,mm=2,ar=3,Vs=0,Yn=1,li=2,ki=0,hr=1,Va=2,qd=3,Yd=4,gm=5,wo=100,vm=101,_m=102,xm=103,ym=104,Mm=200,bm=201,Sm=202,wm=203,up=204,dp=205,Em=206,Tm=207,Am=208,Cm=209,Rm=210,Pm=211,Lm=212,Dm=213,Im=214,Nc=0,Oc=1,Fc=2,yr=3,kc=4,Bc=5,zc=6,Hc=7,hp=0,Um=1,Nm=2,Bi=0,Ku=1,Zu=2,Ju=3,ll=4,ju=5,Qu=6,td=7,fp=300,Ws=301,Po=302,El=303,Tl=304,cl=306,Wa=1e3,es=1001,Gc=1002,Tn=1003,Om=1004,Br=1005,Mn=1006,Al=1007,zs=1008,ni=1009,pp=1010,mp=1011,Mr=1012,ed=1013,zi=1014,Ni=1015,Nn=1016,nd=1017,id=1018,br=1020,gp=35902,vp=35899,_p=1021,xp=1022,yi=1023,rs=1026,Hs=1027,yp=1028,sd=1029,$s=1030,od=1031,rd=1033,Ia=33776,Ua=33777,Na=33778,Oa=33779,Vc=35840,Wc=35841,$c=35842,Xc=35843,qc=36196,Yc=37492,Kc=37496,Zc=37488,Jc=37489,$a=37490,jc=37491,Qc=37808,tu=37809,eu=37810,nu=37811,iu=37812,su=37813,ou=37814,ru=37815,au=37816,lu=37817,cu=37818,uu=37819,du=37820,hu=37821,fu=36492,pu=36494,mu=36495,gu=36283,vu=36284,Xa=36285,_u=36286,Fm=3200,xu=0,km=1,Ss="",an="srgb",qa="srgb-linear",Ya="linear",Ve="srgb",Cl=7680,Bm=519,zm=512,Hm=513,Gm=514,ad=515,Vm=516,Wm=517,ld=518,$m=519,Mp=35044,yu=35048,Kd="300 es",Oi=2e3,Sr=2001;function Xm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qm(){const n=wr("canvas");return n.style.display="block",n}const Zd={};function Ka(...n){const t="THREE."+n.shift();console.log(t,...n)}function bp(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _e(...n){n=bp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function He(...n){n=bp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Co(...n){const t=n.join(" ");t in Zd||(Zd[t]=!0,_e(...n))}function Ym(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Km={[Nc]:Oc,[Fc]:zc,[kc]:Hc,[yr]:Bc,[Oc]:Nc,[zc]:Fc,[Hc]:kc,[Bc]:yr};class Zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jd=1234567;const fr=Math.PI/180,Lo=180/Math.PI;function ns(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function Pe(n,t,e){return Math.max(t,Math.min(e,n))}function cd(n,t){return(n%t+t)%t}function Zm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Jm(n,t,e){return n!==t?(e-n)/(t-n):0}function pr(n,t,e){return(1-e)*n+e*t}function jm(n,t,e,i){return pr(n,t,1-Math.exp(-e*i))}function Qm(n,t=1){return t-Math.abs(cd(n,t*2)-t)}function tg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function eg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ng(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ig(n,t){return n+Math.random()*(t-n)}function sg(n){return n*(.5-Math.random())}function og(n){n!==void 0&&(Jd=n);let t=Jd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rg(n){return n*fr}function ag(n){return n*Lo}function lg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function cg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ug(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dg(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),u=o((t+i)/2),c=r((t+i)/2),h=o((t-i)/2),d=r((t-i)/2),f=o((i-t)/2),m=r((i-t)/2);switch(s){case"XYX":n.set(a*c,l*h,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*f,a*u);break;case"YXY":n.set(l*f,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*f,a*c,a*u);break;default:_e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function $e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const as={DEG2RAD:fr,RAD2DEG:Lo,generateUUID:ns,clamp:Pe,euclideanModulo:cd,mapLinear:Zm,inverseLerp:Jm,lerp:pr,damp:jm,pingpong:Qm,smoothstep:tg,smootherstep:eg,randInt:ng,randFloat:ig,randFloatSpread:sg,seededRandom:og,degToRad:rg,radToDeg:ag,isPowerOfTwo:lg,ceilPowerOfTwo:cg,floorPowerOfTwo:ug,setQuaternionFromProperEuler:dg,normalize:$e,denormalize:xi};class ie{static{ie.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class No{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],u=i[s+1],c=i[s+2],h=i[s+3],d=o[r+0],f=o[r+1],m=o[r+2],_=o[r+3];if(h!==_||l!==d||u!==f||c!==m){let p=l*d+u*f+c*m+h*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){const w=Math.acos(p),P=Math.sin(w);g=Math.sin(g*w)/P,a=Math.sin(a*w)/P,l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+_*a}else{l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+_*a;const w=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=w,u*=w,c*=w,h*=w}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],h=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return t[e]=a*m+c*h+l*f-u*d,t[e+1]=l*m+c*d+u*h-a*f,t[e+2]=u*m+c*f+a*d-l*h,t[e+3]=c*m-a*h-l*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),h=a(o/2),d=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"YXZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"ZXY":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"ZYX":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"YZX":this._x=d*c*h+u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h-d*f*m;break;case"XZY":this._x=d*c*h-u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h+d*f*m;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-u)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-u)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=i*c+r*a+s*u-o*l,this._y=s*c+r*l+o*a-i*u,this._z=o*c+r*u+i*l-s*a,this._w=r*c-i*a-s*l-o*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{static{K.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,u=2*(r*s-a*i),c=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*u+r*h-a*c,this.y=i+l*c+a*u-o*h,this.z=s+l*h+o*c-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rl.copy(this).projectOnVector(t),this.sub(Rl)}reflect(t){return this.sub(Rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rl=new K,jd=new No;class Te{static{Te.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,u)}set(t,e,i,s,o,r,a,l,u){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],f=i[5],m=i[8],_=s[0],p=s[3],g=s[6],w=s[1],P=s[4],M=s[7],C=s[2],L=s[5],z=s[8];return o[0]=r*_+a*w+l*C,o[3]=r*p+a*P+l*L,o[6]=r*g+a*M+l*z,o[1]=u*_+c*w+h*C,o[4]=u*p+c*P+h*L,o[7]=u*g+c*M+h*z,o[2]=d*_+f*w+m*C,o[5]=d*p+f*P+m*L,o[8]=d*g+f*M+m*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*r*c-e*a*u-i*o*c+i*a*l+s*o*u-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*r-a*u,d=a*l-c*o,f=u*o-r*l,m=e*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*u-c*i)*_,t[2]=(a*i-s*r)*_,t[3]=d*_,t[4]=(c*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-u*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*r+u*a)+r+t,-s*u,s*l,-s*(-u*r+l*a)+a+e,0,0,1),this}scale(t,e){return Co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(t,e)),this}rotate(t){return Co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-t)),this}translate(t,e){return Co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pl=new Te,Qd=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hg(){const n={enabled:!0,workingColorSpace:qa,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ve&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ve&&(s.r=Ro(s.r),s.g=Ro(s.g),s.b=Ro(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Co("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Co("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qa]:{primaries:t,whitePoint:i,transfer:Ya,toXYZ:Qd,fromXYZ:th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:Ve,toXYZ:Qd,fromXYZ:th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}const Be=hg();function is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Qs;class fg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Qs===void 0&&(Qs=wr("canvas")),Qs.width=t.width,Qs.height=t.height;const s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Qs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=is(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(is(e[i]/255)*255):e[i]=is(e[i]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pg=0;class ud{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ll(s[r].image)):o.push(Ll(s[r]))}else o=Ll(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}let mg=0;const Dl=new K;class An extends Zs{constructor(t=An.DEFAULT_IMAGE,e=An.DEFAULT_MAPPING,i=es,s=es,o=Mn,r=zs,a=yi,l=ni,u=An.DEFAULT_ANISOTROPY,c=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=ns(),this.name="",this.source=new ud(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wa:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case Gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wa:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case Gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=fp;An.DEFAULT_ANISOTROPY=1;class Ze{static{Ze.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const P=(u+1)/2,M=(f+1)/2,C=(g+1)/2,L=(c+d)/4,z=(h+_)/4,E=(m+p)/4;return P>M&&P>C?P<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(P),s=L/i,o=z/i):M>C?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=L/s,o=E/s):C<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),i=z/o,s=E/o),this.set(i,s,o,e),this}let w=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(d-c)*(d-c));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(h-_)/w,this.z=(d-c)/w,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gg extends Zs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:i.depth},o=new An(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ud(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends gg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Sp extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vg extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Je{static{Je.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p)}set(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=u,g[6]=c,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/to.setFromMatrixColumn(t,0).length(),o=1/to.setFromMatrixColumn(t,1).length(),r=1/to.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const d=r*c,f=r*h,m=a*c,_=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=f+m*u,e[5]=d-_*u,e[9]=-a*l,e[2]=_-d*u,e[6]=m+f*u,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,f=l*h,m=u*c,_=u*h;e[0]=d+_*a,e[4]=m*a-f,e[8]=r*u,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,f=l*h,m=u*c,_=u*h;e[0]=d-_*a,e[4]=-r*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*c,e[9]=_-d*a,e[2]=-r*u,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,f=r*h,m=a*c,_=a*h;e[0]=l*c,e[4]=m*u-f,e[8]=d*u+_,e[1]=l*h,e[5]=_*u+d,e[9]=f*u-m,e[2]=-u,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*u,m=a*l,_=a*u;e[0]=l*c,e[4]=_-d*h,e[8]=m*h+f,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-u*c,e[6]=f*h+m,e[10]=d-_*h}else if(t.order==="XZY"){const d=r*l,f=r*u,m=a*l,_=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=d*h+_,e[5]=r*c,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*c,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_g,t,xg)}lookAt(t,e,i){const s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ms.crossVectors(i,Qn),ms.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ms.crossVectors(i,Qn)),ms.normalize(),zr.crossVectors(Qn,ms),s[0]=ms.x,s[4]=zr.x,s[8]=Qn.x,s[1]=ms.y,s[5]=zr.y,s[9]=Qn.y,s[2]=ms.z,s[6]=zr.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],f=i[13],m=i[2],_=i[6],p=i[10],g=i[14],w=i[3],P=i[7],M=i[11],C=i[15],L=s[0],z=s[4],E=s[8],y=s[12],b=s[1],B=s[5],k=s[9],V=s[13],W=s[2],U=s[6],H=s[10],T=s[14],O=s[3],S=s[7],I=s[11],R=s[15];return o[0]=r*L+a*b+l*W+u*O,o[4]=r*z+a*B+l*U+u*S,o[8]=r*E+a*k+l*H+u*I,o[12]=r*y+a*V+l*T+u*R,o[1]=c*L+h*b+d*W+f*O,o[5]=c*z+h*B+d*U+f*S,o[9]=c*E+h*k+d*H+f*I,o[13]=c*y+h*V+d*T+f*R,o[2]=m*L+_*b+p*W+g*O,o[6]=m*z+_*B+p*U+g*S,o[10]=m*E+_*k+p*H+g*I,o[14]=m*y+_*V+p*T+g*R,o[3]=w*L+P*b+M*W+C*O,o[7]=w*z+P*B+M*U+C*S,o[11]=w*E+P*k+M*H+C*I,o[15]=w*y+P*V+M*T+C*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],w=l*f-u*d,P=a*f-u*h,M=a*d-l*h,C=r*f-u*c,L=r*d-l*c,z=r*h-a*c;return e*(_*w-p*P+g*M)-i*(m*w-p*C+g*L)+s*(m*P-_*C+g*z)-o*(m*M-_*L+p*z)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],u=t[6],c=t[10];return e*(r*c-a*u)-i*(o*c-a*l)+s*(o*u-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],w=e*a-i*r,P=e*l-s*r,M=e*u-o*r,C=i*l-s*a,L=i*u-o*a,z=s*u-o*l,E=c*_-h*m,y=c*p-d*m,b=c*g-f*m,B=h*p-d*_,k=h*g-f*_,V=d*g-f*p,W=w*V-P*k+M*B+C*b-L*y+z*E;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/W;return t[0]=(a*V-l*k+u*B)*U,t[1]=(s*k-i*V-o*B)*U,t[2]=(_*z-p*L+g*C)*U,t[3]=(d*L-h*z-f*C)*U,t[4]=(l*b-r*V-u*y)*U,t[5]=(e*V-s*b+o*y)*U,t[6]=(p*M-m*z-g*P)*U,t[7]=(c*z-d*M+f*P)*U,t[8]=(r*k-a*b+u*E)*U,t[9]=(i*b-e*k-o*E)*U,t[10]=(m*L-_*M+g*w)*U,t[11]=(h*M-c*L-f*w)*U,t[12]=(a*y-r*B-l*E)*U,t[13]=(e*B-i*y+s*E)*U,t[14]=(_*P-m*C-p*w)*U,t[15]=(c*C-h*P+d*w)*U,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,u=o*r,c=o*a;return this.set(u*r+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*r,0,u*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,u=o+o,c=r+r,h=a+a,d=o*u,f=o*c,m=o*h,_=r*c,p=r*h,g=a*h,w=l*u,P=l*c,M=l*h,C=i.x,L=i.y,z=i.z;return s[0]=(1-(_+g))*C,s[1]=(f+M)*C,s[2]=(m-P)*C,s[3]=0,s[4]=(f-M)*L,s[5]=(1-(d+g))*L,s[6]=(p+w)*L,s[7]=0,s[8]=(m+P)*z,s[9]=(p-w)*z,s[10]=(1-(d+_))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=to.set(s[0],s[1],s[2]).length();const a=to.set(s[4],s[5],s[6]).length(),l=to.set(s[8],s[9],s[10]).length();o<0&&(r=-r),pi.copy(this);const u=1/r,c=1/a,h=1/l;return pi.elements[0]*=u,pi.elements[1]*=u,pi.elements[2]*=u,pi.elements[4]*=c,pi.elements[5]*=c,pi.elements[6]*=c,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,e.setFromRotationMatrix(pi),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=Oi,l=!1){const u=this.elements,c=2*o/(e-t),h=2*o/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let m,_;if(l)m=o/(r-o),_=r*o/(r-o);else if(a===Oi)m=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===Sr)m=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Oi,l=!1){const u=this.elements,c=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let m,_;if(l)m=1/(r-o),_=r/(r-o);else if(a===Oi)m=-2/(r-o),_=-(r+o)/(r-o);else if(a===Sr)m=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const to=new K,pi=new Je,_g=new K(0,0,0),xg=new K(1,1,1),ms=new K,zr=new K,Qn=new K,eh=new Je,nh=new No;class ws{constructor(t=0,e=0,i=0,s=ws.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nh.setFromEuler(this),this.setFromQuaternion(nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ws.DEFAULT_ORDER="XYZ";let dd=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yg=0;const ih=new K,eo=new No,Xi=new Je,Hr=new K,Vo=new K,Mg=new K,bg=new No,sh=new K(1,0,0),oh=new K(0,1,0),rh=new K(0,0,1),ah={type:"added"},Sg={type:"removed"},no={type:"childadded",child:null},Il={type:"childremoved",child:null};class un extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const t=new K,e=new ws,i=new No,s=new K(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Te}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(sh,t)}rotateY(t){return this.rotateOnAxis(oh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return ih.copy(t).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sh,t)}translateY(t){return this.translateOnAxis(oh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hr.copy(t):Hr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Vo,Hr,this.up):Xi.lookAt(Hr,Vo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),eo.setFromRotationMatrix(Xi),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(He("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),no.child=t,this.dispatchEvent(no),no.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sg),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),no.child=t,this.dispatchEvent(no),no.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,Mg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,bg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),u=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}un.DEFAULT_UP=new K(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Fe extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wg={type:"move"};class Ul{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),g=this._getHandJoint(u,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,m=.005;u.inputState.pinching&&d>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Nl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class qt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=i,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Be.workingColorSpace){if(t=cd(t,1),e=Pe(e,0,1),i=Pe(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Nl(r,o,t+1/3),this.g=Nl(r,o,t),this.b=Nl(r,o,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function i(o){o!==void 0&&parseFloat(o)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const i=wp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=Ro(t.r),this.g=Ro(t.g),this.b=Ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Be.workingToColorSpace(Pn.copy(this),t),Math.round(Pe(Pn.r*255,0,255))*65536+Math.round(Pe(Pn.g*255,0,255))*256+Math.round(Pe(Pn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(Pn.copy(this),e);const i=Pn.r,s=Pn.g,o=Pn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,u;const c=(a+r)/2;if(a===r)l=0,u=0;else{const h=r-a;switch(u=c<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=an){Be.workingToColorSpace(Pn.copy(this),t);const e=Pn.r,i=Pn.g,s=Pn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(Gr);const i=pr(gs.h,Gr.h,e),s=pr(gs.s,Gr.s,e),o=pr(gs.l,Gr.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new qt;qt.NAMES=wp;class Eg extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ws,this.environmentIntensity=1,this.environmentRotation=new ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const mi=new K,qi=new K,Ol=new K,Yi=new K,io=new K,so=new K,lh=new K,Fl=new K,kl=new K,Bl=new K,zl=new Ze,Hl=new Ze,Gl=new Ze;class ci{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),mi.subVectors(t,e),s.cross(mi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){mi.subVectors(s,e),qi.subVectors(i,e),Ol.subVectors(t,e);const r=mi.dot(mi),a=mi.dot(qi),l=mi.dot(Ol),u=qi.dot(qi),c=qi.dot(Ol),h=r*u-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(u*l-a*c)*d,m=(r*c-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Yi.x),l.addScaledVector(r,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return zl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),zl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,i),Gl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(zl,o.x),r.addScaledVector(Hl,o.y),r.addScaledVector(Gl,o.z),r}static isFrontFacing(t,e,i,s){return mi.subVectors(i,e),qi.subVectors(t,e),mi.cross(qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),mi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return ci.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;io.subVectors(s,i),so.subVectors(o,i),Fl.subVectors(t,i);const l=io.dot(Fl),u=so.dot(Fl);if(l<=0&&u<=0)return e.copy(i);kl.subVectors(t,s);const c=io.dot(kl),h=so.dot(kl);if(c>=0&&h<=c)return e.copy(s);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(io,r);Bl.subVectors(t,o);const f=io.dot(Bl),m=so.dot(Bl);if(m>=0&&f<=m)return e.copy(o);const _=f*u-l*m;if(_<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(i).addScaledVector(so,a);const p=c*m-f*h;if(p<=0&&h-c>=0&&f-m>=0)return lh.subVectors(o,s),a=(h-c)/(h-c+(f-m)),e.copy(s).addScaledVector(lh,a);const g=1/(p+_+d);return r=_*g,a=d*g,e.copy(i).addScaledVector(io,r).addScaledVector(so,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class bi{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,gi):gi.fromBufferAttribute(o,r),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vr.copy(i.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wo),Wr.subVectors(this.max,Wo),oo.subVectors(t.a,Wo),ro.subVectors(t.b,Wo),ao.subVectors(t.c,Wo),vs.subVectors(ro,oo),_s.subVectors(ao,ro),Ls.subVectors(oo,ao);let e=[0,-vs.z,vs.y,0,-_s.z,_s.y,0,-Ls.z,Ls.y,vs.z,0,-vs.x,_s.z,0,-_s.x,Ls.z,0,-Ls.x,-vs.y,vs.x,0,-_s.y,_s.x,0,-Ls.y,Ls.x,0];return!Vl(e,oo,ro,ao,Wr)||(e=[1,0,0,0,1,0,0,0,1],!Vl(e,oo,ro,ao,Wr))?!1:($r.crossVectors(vs,_s),e=[$r.x,$r.y,$r.z],Vl(e,oo,ro,ao,Wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ki=[new K,new K,new K,new K,new K,new K,new K,new K],gi=new K,Vr=new bi,oo=new K,ro=new K,ao=new K,vs=new K,_s=new K,Ls=new K,Wo=new K,Wr=new K,$r=new K,Ds=new K;function Vl(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Ds.fromArray(n,o);const a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=t.dot(Ds),u=e.dot(Ds),c=i.dot(Ds);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const fn=new K,Xr=new ie;let Tg=0;class Gn extends Zs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mp,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=xi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array),o=$e(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class Ep extends Gn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Tp extends Gn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ke extends Gn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Ag=new bi,$o=new K,Wl=new K;class Oo{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ag.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);const e=$o.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($o,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(Wl)),this.expandByPoint($o.copy(t.center).sub(Wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Cg=0;const ri=new Je,$l=new un,lo=new K,ti=new bi,Xo=new bi,yn=new K;class rn extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xm(t)?Tp:Ep)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Te().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,i){return ri.makeTranslation(t,e,i),this.applyMatrix4(ri),this}scale(t,e,i){return ri.makeScale(t,e,i),this.applyMatrix4(ri),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ke(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];ti.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const i=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(ti.min,Xo.min),ti.expandByPoint(yn),yn.addVectors(ti.max,Xo.max),ti.expandByPoint(yn)):(ti.expandByPoint(Xo.min),ti.expandByPoint(Xo.max))}ti.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)yn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(yn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)yn.fromBufferAttribute(a,u),l&&(lo.fromBufferAttribute(t,u),yn.add(lo)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new K,l[E]=new K;const u=new K,c=new K,h=new K,d=new ie,f=new ie,m=new ie,_=new K,p=new K;function g(E,y,b){u.fromBufferAttribute(i,E),c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),d.fromBufferAttribute(o,E),f.fromBufferAttribute(o,y),m.fromBufferAttribute(o,b),c.sub(u),h.sub(u),f.sub(d),m.sub(d);const B=1/(f.x*m.y-m.x*f.y);isFinite(B)&&(_.copy(c).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(B),p.copy(h).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(B),a[E].add(_),a[y].add(_),a[b].add(_),l[E].add(p),l[y].add(p),l[b].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let E=0,y=w.length;E<y;++E){const b=w[E],B=b.start,k=b.count;for(let V=B,W=B+k;V<W;V+=3)g(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const P=new K,M=new K,C=new K,L=new K;function z(E){C.fromBufferAttribute(s,E),L.copy(C);const y=a[E];P.copy(y),P.sub(C.multiplyScalar(C.dot(y))).normalize(),M.crossVectors(L,y);const B=M.dot(l[E])<0?-1:1;r.setXYZW(E,P.x,P.y,P.z,B)}for(let E=0,y=w.length;E<y;++E){const b=w[E],B=b.start,k=b.count;for(let V=B,W=B+k;V<W;V+=3)z(t.getX(V+0)),z(t.getX(V+1)),z(t.getX(V+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Gn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new K,o=new K,r=new K,a=new K,l=new K,u=new K,c=new K,h=new K;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let g=0;g<c;g++)d[m++]=u[f++]}return new Gn(d,c,h)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new rn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=t(l,i);e.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const u=i[l];t.data.attributes[l]=u.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(e))}const o=t.morphAttributes;for(const u in o){const c=[],h=o[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,c=r.length;u<c;u++){const h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ap{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mp,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const Fn=new K;class Fi{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=xi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array),o=$e(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fi(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Xl=new K,Rg=new K,Pg=new Te;class bs{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Xl.subVectors(i,e).cross(Rg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(Xl),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Pg.getNormalMatrix(t),s=this.coplanarPoint(Xl).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Lg=0;class Js extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=hr,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=up,this.blendDst=dp,this.blendEquation=wo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new bs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ie().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Xs extends Js{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let co;const qo=new K,uo=new K,ho=new K,fo=new ie,Yo=new ie,Cp=new Je,qr=new K,Ko=new K,Yr=new K,ch=new ie,ql=new ie,uh=new ie;class Do extends un{constructor(t=new Xs){if(super(),this.isSprite=!0,this.type="Sprite",co===void 0){co=new rn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ap(e,5);co.setIndex([0,1,2,0,2,3]),co.setAttribute("position",new Fi(i,3,0,!1)),co.setAttribute("uv",new Fi(i,2,3,!1))}this.geometry=co,this.material=t,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),Cp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ho.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&uo.multiplyScalar(-ho.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;Kr(qr.set(-.5,-.5,0),ho,r,uo,s,o),Kr(Ko.set(.5,-.5,0),ho,r,uo,s,o),Kr(Yr.set(.5,.5,0),ho,r,uo,s,o),ch.set(0,0),ql.set(1,0),uh.set(1,1);let a=t.ray.intersectTriangle(qr,Ko,Yr,!1,qo);if(a===null&&(Kr(Ko.set(-.5,.5,0),ho,r,uo,s,o),ql.set(0,1),a=t.ray.intersectTriangle(qr,Yr,Ko,!1,qo),a===null))return;const l=t.ray.origin.distanceTo(qo);l<t.near||l>t.far||e.push({distance:l,point:qo.clone(),uv:ci.getInterpolation(qo,qr,Ko,Yr,ch,ql,uh,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Kr(n,t,e,i,s,o){fo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Yo.x=o*fo.x-s*fo.y,Yo.y=s*fo.x+o*fo.y):Yo.copy(fo),n.copy(t),n.x+=Yo.x,n.y+=Yo.y,n.applyMatrix4(Cp)}const Zi=new K,Yl=new K,Zr=new K,Jr=new K;class hd{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Yl.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),Jr.copy(this.origin).sub(Yl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Zr),a=Jr.dot(this.direction),l=-Jr.dot(Zr),u=Jr.lengthSq(),c=Math.abs(1-r*r);let h,d,f,m;if(c>0)if(h=r*l-a,d=r*a-l,m=o*c,h>=0)if(d>=-m)if(d<=m){const _=1/c;h*=_,d*=_,f=h*(h+r*d+2*a)+d*(r*h+d+2*l)+u}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+u):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yl).addScaledVector(Zr,d),f}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);const i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(i=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),c>=0?(o=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(o=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=t.x-r.x,d=t.y-r.y,f=t.z-r.z,m=e.x-r.x,_=e.y-r.y,p=e.z-r.z,g=i.x-r.x,w=i.y-r.y,P=i.z-r.z,M=Math.abs(l),C=Math.abs(u),L=Math.abs(c);let z,E,y,b,B,k,V,W,U,H,T,O;if(M>=C&&M>=L?(y=l,k=h,U=m,O=g,l>=0?(z=u,E=c,b=d,B=f,V=_,W=p,H=w,T=P):(z=c,E=u,b=f,B=d,V=p,W=_,H=P,T=w)):C>=L?(y=u,k=d,U=_,O=w,u>=0?(z=c,E=l,b=f,B=h,V=p,W=m,H=P,T=g):(z=l,E=c,b=h,B=f,V=m,W=p,H=g,T=P)):(y=c,k=f,U=p,O=P,c>=0?(z=l,E=u,b=h,B=d,V=m,W=_,H=g,T=w):(z=u,E=l,b=d,B=h,V=_,W=m,H=w,T=g)),y===0)return null;const S=z/y,I=E/y,R=1/y,j=b-S*k,at=B-I*k,ht=V-S*U,Mt=W-I*U,It=H-S*O,J=T-I*O,tt=It*Mt-J*ht,wt=j*J-at*It,Vt=ht*at-Mt*j;if(s){if(tt<0||wt<0||Vt<0)return null}else if((tt<0||wt<0||Vt<0)&&(tt>0||wt>0||Vt>0))return null;const At=tt+wt+Vt;if(At===0)return null;const ue=R*(tt*k+wt*U+Vt*O);return(At>0?ue<0:ue>0)?null:this.at(ue/At,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ui extends Js{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const dh=new Je,Is=new hd,jr=new Oo,hh=new K,Qr=new K,ta=new K,ea=new K,Kl=new K,na=new K,fh=new K,ia=new K;class ce extends un{constructor(t=new rn,e=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){na.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const c=a[l],h=o[l];c!==0&&(Kl.fromBufferAttribute(h,t),r?na.addScaledVector(Kl,c):na.addScaledVector(Kl.sub(e),c))}e.add(na)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(o),Is.copy(t.ray).recast(t.near),!(jr.containsPoint(Is.origin)===!1&&(Is.intersectSphere(jr,hh)===null||Is.origin.distanceToSquared(hh)>(t.far-t.near)**2))&&(dh.copy(o).invert(),Is.copy(t.ray).applyMatrix4(dh),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,c=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=r[p.materialIndex],w=Math.max(p.start,f.start),P=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=w,C=P;M<C;M+=3){const L=a.getX(M),z=a.getX(M+1),E=a.getX(M+2);s=sa(this,g,t,i,u,c,h,L,z,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const w=a.getX(p),P=a.getX(p+1),M=a.getX(p+2);s=sa(this,r,t,i,u,c,h,w,P,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=r[p.materialIndex],w=Math.max(p.start,f.start),P=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=w,C=P;M<C;M+=3){const L=M,z=M+1,E=M+2;s=sa(this,g,t,i,u,c,h,L,z,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const w=p,P=p+1,M=p+2;s=sa(this,r,t,i,u,c,h,w,P,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Dg(n,t,e,i,s,o,r,a){let l;if(t.side===Yn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===Vs,a),l===null)return null;ia.copy(a),ia.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(ia);return u<e.near||u>e.far?null:{distance:u,point:ia.clone(),object:n}}function sa(n,t,e,i,s,o,r,a,l,u){n.getVertexPosition(a,Qr),n.getVertexPosition(l,ta),n.getVertexPosition(u,ea);const c=Dg(n,t,e,i,Qr,ta,ea,fh);if(c){const h=new K;ci.getBarycoord(fh,Qr,ta,ea,h),s&&(c.uv=ci.getInterpolatedAttribute(s,a,l,u,h,new ie)),o&&(c.uv1=ci.getInterpolatedAttribute(o,a,l,u,h,new ie)),r&&(c.normal=ci.getInterpolatedAttribute(r,a,l,u,h,new K),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new K,materialIndex:0};ci.getNormal(Qr,ta,ea,d.normal),c.face=d,c.barycoord=h}return c}class Ig extends An{constructor(t=null,e=1,i=1,s,o,r,a,l,u=Tn,c=Tn,h,d){super(null,r,a,l,u,c,s,o,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Us=new Oo,Ug=new ie(.5,.5),oa=new K;class fd{constructor(t=new bs,e=new bs,i=new bs,s=new bs,o=new bs,r=new bs){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],u=o[3],c=o[4],h=o[5],d=o[6],f=o[7],m=o[8],_=o[9],p=o[10],g=o[11],w=o[12],P=o[13],M=o[14],C=o[15];if(s[0].setComponents(u-r,f-c,g-m,C-w).normalize(),s[1].setComponents(u+r,f+c,g+m,C+w).normalize(),s[2].setComponents(u+a,f+h,g+_,C+P).normalize(),s[3].setComponents(u-a,f-h,g-_,C-P).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(u-l,f-d,g-p,C-M).normalize();else if(s[4].setComponents(u-l,f-d,g-p,C-M).normalize(),e===Oi)s[5].setComponents(u+l,f+d,g+p,C+M).normalize();else if(e===Sr)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);const e=Ug.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rp extends Js{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Za=new K,Ja=new K,ph=new Je,Zo=new hd,ra=new Oo,Zl=new K,mh=new K;class Ng extends un{constructor(t=new rn,e=new Rp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)Za.fromBufferAttribute(e,s-1),Ja.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Za.distanceTo(Ja);t.setAttribute("lineDistance",new ke(i,1))}else _e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ra.radius+=o,t.ray.intersectsSphere(ra)===!1)return;ph.copy(s).invert(),Zo.copy(t.ray).applyMatrix4(ph);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=u){const g=c.getX(_),w=c.getX(_+1),P=aa(this,t,Zo,l,g,w,_);P&&e.push(P)}if(this.isLineLoop){const _=c.getX(m-1),p=c.getX(f),g=aa(this,t,Zo,l,_,p,m-1);g&&e.push(g)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=u){const g=aa(this,t,Zo,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){const _=aa(this,t,Zo,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function aa(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(Za.fromBufferAttribute(a,s),Ja.fromBufferAttribute(a,o),e.distanceSqToSegment(Za,Ja,Zl,mh)>i)return;Zl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Zl);if(!(u<t.near||u>t.far))return{distance:u,point:mh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const gh=new K,vh=new K;class Og extends Ng{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)gh.fromBufferAttribute(e,s),vh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gh.distanceTo(vh);t.setAttribute("lineDistance",new ke(i,1))}else _e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Pp extends An{constructor(t=[],e=Ws,i,s,o,r,a,l,u,c){super(t,e,i,s,o,r,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ls extends An{constructor(t,e,i,s,o,r,a,l,u){super(t,e,i,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Er extends An{constructor(t,e,i=zi,s,o,r,a=Tn,l=Tn,u,c=rs,h=1){if(c!==rs&&c!==Hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,o,r,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ud(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Fg extends Er{constructor(t,e=zi,i=Ws,s,o,r=Tn,a=Tn,l,u=rs){const c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,s,o,r,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Lp extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vn extends rn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],c=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2));function m(_,p,g,w,P,M,C,L,z,E,y){const b=M/z,B=C/E,k=M/2,V=C/2,W=L/2,U=z+1,H=E+1;let T=0,O=0;const S=new K;for(let I=0;I<H;I++){const R=I*B-V;for(let j=0;j<U;j++){const at=j*b-k;S[_]=at*w,S[p]=R*P,S[g]=W,u.push(S.x,S.y,S.z),S[_]=0,S[p]=0,S[g]=L>0?1:-1,c.push(S.x,S.y,S.z),h.push(j/z),h.push(1-I/E),T+=1}}for(let I=0;I<E;I++)for(let R=0;R<z;R++){const j=d+R+U*I,at=d+R+U*(I+1),ht=d+(R+1)+U*(I+1),Mt=d+(R+1)+U*I;l.push(j,at,Mt),l.push(at,ht,Mt),O+=6}a.addGroup(f,O,y),f+=O,d+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class pd extends rn{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],u=[],c=e/2,h=Math.PI/2*t,d=e,f=2*h+d,m=i*2+o,_=s+1,p=new K,g=new K;for(let w=0;w<=m;w++){let P=0,M=0,C=0,L=0;if(w<=i){const y=w/i,b=y*Math.PI/2;M=-c-t*Math.cos(b),C=t*Math.sin(b),L=-t*Math.cos(b),P=y*h}else if(w<=i+o){const y=(w-i)/o;M=-c+y*e,C=t,L=0,P=h+y*d}else{const y=(w-i-o)/i,b=y*Math.PI/2;M=c+t*Math.sin(b),C=t*Math.cos(b),L=t*Math.sin(b),P=h+d+y*h}const z=Math.max(0,Math.min(1,P/f));let E=0;w===0?E=.5/s:w===m&&(E=-.5/s);for(let y=0;y<=s;y++){const b=y/s,B=b*Math.PI*2,k=Math.sin(B),V=Math.cos(B);g.x=-C*V,g.y=M,g.z=C*k,a.push(g.x,g.y,g.z),p.set(-C*V,L,C*k),p.normalize(),l.push(p.x,p.y,p.z),u.push(b+E,z)}if(w>0){const y=(w-1)*_;for(let b=0;b<s;b++){const B=y+b,k=y+b+1,V=w*_+b,W=w*_+b+1;r.push(B,k,V),r.push(k,W,V)}}}this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pd(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ul extends rn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],u=new K,c=new ie;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=i+h/e*s;u.x=t*Math.cos(f),u.y=t*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wn extends rn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const c=[],h=[],d=[],f=[];let m=0;const _=[],p=i/2;let g=0;w(),r===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(c),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(f,2));function w(){const M=new K,C=new K;let L=0;const z=(e-t)/i;for(let E=0;E<=o;E++){const y=[],b=E/o,B=b*(e-t)+t;for(let k=0;k<=s;k++){const V=k/s,W=V*l+a,U=Math.sin(W),H=Math.cos(W);C.x=B*U,C.y=-b*i+p,C.z=B*H,h.push(C.x,C.y,C.z),M.set(U,z,H).normalize(),d.push(M.x,M.y,M.z),f.push(V,1-b),y.push(m++)}_.push(y)}for(let E=0;E<s;E++)for(let y=0;y<o;y++){const b=_[y][E],B=_[y+1][E],k=_[y+1][E+1],V=_[y][E+1];(t>0||y!==0)&&(c.push(b,B,V),L+=3),(e>0||y!==o-1)&&(c.push(B,k,V),L+=3)}u.addGroup(g,L,0),g+=L}function P(M){const C=m,L=new ie,z=new K;let E=0;const y=M===!0?t:e,b=M===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),m++;const B=m;for(let k=0;k<=s;k++){const W=k/s*l+a,U=Math.cos(W),H=Math.sin(W);z.x=y*H,z.y=p*b,z.z=y*U,h.push(z.x,z.y,z.z),d.push(0,b,0),L.x=U*.5+.5,L.y=H*.5*b+.5,f.push(L.x,L.y),m++}for(let k=0;k<s;k++){const V=C+k,W=B+k;M===!0?c.push(W,W+1,V):c.push(W+1,W,V),E+=3}u.addGroup(g,E,M===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dl extends rn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),u(i),c(),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(o.slice(),3)),this.setAttribute("uv",new ke(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const P=new K,M=new K,C=new K;for(let L=0;L<e.length;L+=3)f(e[L+0],P),f(e[L+1],M),f(e[L+2],C),l(P,M,C,w)}function l(w,P,M,C){const L=C+1,z=[];for(let E=0;E<=L;E++){z[E]=[];const y=w.clone().lerp(M,E/L),b=P.clone().lerp(M,E/L),B=L-E;for(let k=0;k<=B;k++)k===0&&E===L?z[E][k]=y:z[E][k]=y.clone().lerp(b,k/B)}for(let E=0;E<L;E++)for(let y=0;y<2*(L-E)-1;y++){const b=Math.floor(y/2);y%2===0?(d(z[E][b+1]),d(z[E+1][b]),d(z[E][b])):(d(z[E][b+1]),d(z[E+1][b+1]),d(z[E+1][b]))}}function u(w){const P=new K;for(let M=0;M<o.length;M+=3)P.x=o[M+0],P.y=o[M+1],P.z=o[M+2],P.normalize().multiplyScalar(w),o[M+0]=P.x,o[M+1]=P.y,o[M+2]=P.z}function c(){const w=new K;for(let P=0;P<o.length;P+=3){w.x=o[P+0],w.y=o[P+1],w.z=o[P+2];const M=p(w)/2/Math.PI+.5,C=g(w)/Math.PI+.5;r.push(M,1-C)}m(),h()}function h(){for(let w=0;w<r.length;w+=6){const P=r[w+0],M=r[w+2],C=r[w+4],L=Math.max(P,M,C),z=Math.min(P,M,C);L>.9&&z<.1&&(P<.2&&(r[w+0]+=1),M<.2&&(r[w+2]+=1),C<.2&&(r[w+4]+=1))}}function d(w){o.push(w.x,w.y,w.z)}function f(w,P){const M=w*3;P.x=t[M+0],P.y=t[M+1],P.z=t[M+2]}function m(){const w=new K,P=new K,M=new K,C=new K,L=new ie,z=new ie,E=new ie;for(let y=0,b=0;y<o.length;y+=9,b+=6){w.set(o[y+0],o[y+1],o[y+2]),P.set(o[y+3],o[y+4],o[y+5]),M.set(o[y+6],o[y+7],o[y+8]),L.set(r[b+0],r[b+1]),z.set(r[b+2],r[b+3]),E.set(r[b+4],r[b+5]),C.copy(w).add(P).add(M).divideScalar(3);const B=p(C);_(L,b+0,w,B),_(z,b+2,P,B),_(E,b+4,M,B)}}function _(w,P,M,C){C<0&&w.x===1&&(r[P]=w.x-1),M.x===0&&M.z===0&&(r[P]=C/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dl(t.vertices,t.indices,t.radius,t.detail)}}class md extends dl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new md(t.radius,t.detail)}}class gd extends dl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gd(t.radius,t.detail)}}class Hi extends rn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,h=t/a,d=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<c;g++){const w=g*d-r;for(let P=0;P<u;P++){const M=P*h-o;m.push(M,-w,0),_.push(0,0,1),p.push(P/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){const P=w+u*g,M=w+u*(g+1),C=w+1+u*(g+1),L=w+1+u*g;f.push(P,M,L),f.push(M,C,L)}this.setIndex(f),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.width,t.height,t.widthSegments,t.heightSegments)}}class vd extends rn{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let h=t;const d=(e-t)/s,f=new K,m=new ie;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const g=o+p/i*r;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),u.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,c.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){const p=_*(i+1);for(let g=0;g<i;g++){const w=g+p,P=w,M=w+i+1,C=w+i+2,L=w+1;a.push(P,M,L),a.push(M,C,L)}}this.setIndex(a),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ii extends rn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let u=0;const c=[],h=new K,d=new K,f=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){const w=[],P=g/i,M=r+P*a,C=t*Math.cos(M),L=Math.sqrt(t*t-C*C);let z=0;g===0&&r===0?z=.5/e:g===i&&l===Math.PI&&(z=-.5/e);for(let E=0;E<=e;E++){const y=E/e,b=s+y*o;h.x=-L*Math.cos(b),h.y=C,h.z=L*Math.sin(b),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(y+z,1-P),w.push(u++)}c.push(w)}for(let g=0;g<i;g++)for(let w=0;w<e;w++){const P=c[g][w+1],M=c[g][w],C=c[g+1][w],L=c[g+1][w+1];(g!==0||r>0)&&f.push(P,M,L),(g!==i-1||l<Math.PI)&&f.push(M,C,L)}this.setIndex(f),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vi extends rn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],h=[],d=new K,f=new K,m=new K;for(let _=0;_<=i;_++){const p=r+_/i*a;for(let g=0;g<=s;g++){const w=g/s*o;f.x=(t+e*Math.cos(p))*Math.cos(w),f.y=(t+e*Math.cos(p))*Math.sin(w),f.z=e*Math.sin(p),u.push(f.x,f.y,f.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),m.subVectors(f,d).normalize(),c.push(m.x,m.y,m.z),h.push(g/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const g=(s+1)*_+p-1,w=(s+1)*(_-1)+p-1,P=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(g,w,M),l.push(w,P,M)}this.setIndex(l),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class kg extends rn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new K,o=new K;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const h=l[u],d=h.start,f=h.count;for(let m=d,_=d+f;m<_;m+=3)for(let p=0;p<3;p++){const g=a.getX(m+p),w=a.getX(m+(p+1)%3);s.fromBufferAttribute(r,g),o.fromBufferAttribute(r,w),_h(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,h=3*a+(u+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,h),_h(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new ke(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function _h(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Io(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(xh(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(xh(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Bn(n){const t={};for(let e=0;e<n.length;e++){const i=Io(n[e]);for(const s in i)t[s]=i[s]}return t}function xh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Dp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}const qs={clone:Io,merge:Bn};var zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends Js{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Io(t.uniforms),this.uniformsGroups=Bg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new K().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Ip extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class di extends Js{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gg extends Js{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vg extends Js{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(yh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!yh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function yh(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Wg{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,o===!1&&s.onStart!==void 0&&s.onStart(c,r,a),o=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){const h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){const f=u[h],m=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const $g=new Wg;class _d{constructor(t){this.manager=t!==void 0?t:$g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}_d.DEFAULT_MATERIAL_NAME="__DEFAULT";const po=new WeakMap;class Xg extends _d{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Jl.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let h=po.get(r);h===void 0&&(h=[],po.set(r,h)),h.push({onLoad:e,onError:s})}return r}const a=wr("img");function l(){c(),e&&e(this);const h=po.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}po.delete(this),o.manager.itemEnd(t)}function u(h){c(),s&&s(h),Jl.remove(`image:${t}`);const d=po.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(h)}po.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Jl.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class qg extends _d{constructor(t){super(t)}load(t,e,i,s){const o=new An,r=new Xg(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class hl extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Yg extends hl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const jl=new Je,Mh=new K,bh=new K;class xd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fd,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(jl,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,u=s?s.y/o.y:0;t.coordinateSystem===Sr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),e.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const la=new K,ca=new No,Ai=new K;let Up=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(la,ca,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const xs=new K,Sh=new ie,wh=new ie;class Xn extends Up{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Sh,wh),e.subVectors(wh,Sh)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Kg extends xd{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Lo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Np extends hl{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Kg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Zg extends xd{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}}class fl extends hl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class pl extends Up{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Jg extends xd{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eh extends hl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Jg}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class jg extends rn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const mo=-90,go=1;class Qg extends un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xn(mo,go,t,e);s.layers=this.layers,this.add(s);const o=new Xn(mo,go,t,e);o.layers=this.layers,this.add(o);const r=new Xn(mo,go,t,e);r.layers=this.layers,this.add(r);const a=new Xn(mo,go,t,e);a.layers=this.layers,this.add(a);const l=new Xn(mo,go,t,e);l.layers=this.layers,this.add(l);const u=new Xn(mo,go,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const u of e)this.remove(u);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class tv extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class ev{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=nv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function nv(){this._document.hidden===!1&&this.reset()}class Mu extends Ap{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const Th=new Je;class iv{constructor(t,e,i=0,s=1/0){this.ray=new hd(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new dd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):He("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(t,e=!0,i=[]){return bu(t,this,i,e),i.sort(Ah),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)bu(t[s],this,i,e);return i.sort(Ah),i}}function Ah(n,t){return n.distance-t.distance}function bu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)bu(o[r],t,e,!0)}}class Op{static{Op.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}}const Ch=new K,ua=new K,vo=new K,_o=new K,Ql=new K,sv=new K,ov=new K;class rv{constructor(t=new K,e=new K){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ch.subVectors(t,this.start),ua.subVectors(this.end,this.start);const i=ua.dot(ua);if(i===0)return 0;let o=ua.dot(Ch)/i;return e&&(o=Pe(o,0,1)),o}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=sv,i=ov){const s=10000000000000001e-32;let o,r;const a=this.start,l=t.start,u=this.end,c=t.end;vo.subVectors(u,a),_o.subVectors(c,l),Ql.subVectors(a,l);const h=vo.dot(vo),d=_o.dot(_o),f=_o.dot(Ql);if(h<=s&&d<=s)return e.copy(a),i.copy(l),e.sub(i),e.dot(e);if(h<=s)o=0,r=f/d,r=Pe(r,0,1);else{const m=vo.dot(Ql);if(d<=s)r=0,o=Pe(-m/h,0,1);else{const _=vo.dot(_o),p=h*d-_*_;p!==0?o=Pe((_*f-m*d)/p,0,1):o=0,r=(_*o+f)/d,r<0?(r=0,o=Pe(-m/h,0,1)):r>1&&(r=1,o=Pe((_-m)/h,0,1))}}return e.copy(a).addScaledVector(vo,o),i.copy(l).addScaledVector(_o,r),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Rh(n,t,e,i){const s=av(i);switch(e){case _p:return n*t;case yp:return n*t/s.components*s.byteLength;case sd:return n*t/s.components*s.byteLength;case $s:return n*t*2/s.components*s.byteLength;case od:return n*t*2/s.components*s.byteLength;case xp:return n*t*3/s.components*s.byteLength;case yi:return n*t*4/s.components*s.byteLength;case rd:return n*t*4/s.components*s.byteLength;case Ia:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Na:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:case Xc:return Math.max(n,16)*Math.max(t,8)/4;case Vc:case $c:return Math.max(n,8)*Math.max(t,8)/2;case qc:case Yc:case Zc:case Jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kc:case $a:case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case eu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case iu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case su:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ou:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ru:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case au:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case du:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fu:case pu:case mu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gu:case vu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xa:case _u:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function av(n){switch(n){case ni:case pp:return{byteLength:1,components:1};case Mr:case mp:case Nn:return{byteLength:2,components:1};case nd:case id:return{byteLength:2,components:4};case zi:case ed:case Ni:return{byteLength:4,components:1};case gp:case vp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yu}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fp(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function lv(n){const t=new WeakMap;function e(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uv=`#ifdef USE_ALPHAHASH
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
#endif`,dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mv=`#ifdef USE_AOMAP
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
#endif`,gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vv=`#ifdef USE_BATCHING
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
#endif`,_v=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bv=`#ifdef USE_IRIDESCENCE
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
#endif`,Sv=`#ifdef USE_BUMPMAP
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
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dv=`#define PI 3.141592653589793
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
} // validated`,Iv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uv=`vec3 transformedNormal = objectNormal;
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
#endif`,Nv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",zv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zv=`#ifdef USE_GRADIENTMAP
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
}`,Jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r_=`PhysicalMaterial material;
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
#endif`,a_=`uniform sampler2D dfgLUT;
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
}`,l_=`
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
#endif`,c_=`#if defined( RE_IndirectDiffuse )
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
#endif`,u_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,h_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,__=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x_=`#if defined( USE_POINTS_UV )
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
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`#ifdef USE_MORPHTARGETS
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
#endif`,T_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D_=`#ifdef USE_NORMALMAP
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
#endif`,I_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y_=`float getShadowMask() {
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z_=`#ifdef USE_SKINNING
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
#endif`,J_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,Q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u1=`uniform sampler2D t2D;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,g1=`#if DEPTH_PACKING == 3200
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
}`,v1=`#define DISTANCE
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
}`,_1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,w1=`uniform vec3 diffuse;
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
}`,E1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,A1=`#define MATCAP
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
}`,C1=`#define MATCAP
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
}`,R1=`#define NORMAL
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
}`,P1=`#define NORMAL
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
}`,L1=`#define PHONG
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
}`,D1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,U1=`#define STANDARD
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
}`,N1=`#define TOON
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
}`,O1=`#define TOON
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
}`,F1=`uniform float size;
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
}`,k1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,z1=`uniform vec3 color;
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
}`,H1=`uniform float rotation;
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
}`,G1=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:cv,alphahash_pars_fragment:uv,alphamap_fragment:dv,alphamap_pars_fragment:hv,alphatest_fragment:fv,alphatest_pars_fragment:pv,aomap_fragment:mv,aomap_pars_fragment:gv,batching_pars_vertex:vv,batching_vertex:_v,begin_vertex:xv,beginnormal_vertex:yv,bsdfs:Mv,iridescence_fragment:bv,bumpmap_pars_fragment:Sv,clipping_planes_fragment:wv,clipping_planes_pars_fragment:Ev,clipping_planes_pars_vertex:Tv,clipping_planes_vertex:Av,color_fragment:Cv,color_pars_fragment:Rv,color_pars_vertex:Pv,color_vertex:Lv,common:Dv,cube_uv_reflection_fragment:Iv,defaultnormal_vertex:Uv,displacementmap_pars_vertex:Nv,displacementmap_vertex:Ov,emissivemap_fragment:Fv,emissivemap_pars_fragment:kv,colorspace_fragment:Bv,colorspace_pars_fragment:zv,envmap_fragment:Hv,envmap_common_pars_fragment:Gv,envmap_pars_fragment:Vv,envmap_pars_vertex:Wv,envmap_physical_pars_fragment:e_,envmap_vertex:$v,fog_vertex:Xv,fog_pars_vertex:qv,fog_fragment:Yv,fog_pars_fragment:Kv,gradientmap_pars_fragment:Zv,lightmap_pars_fragment:Jv,lights_lambert_fragment:jv,lights_lambert_pars_fragment:Qv,lights_pars_begin:t_,lights_toon_fragment:n_,lights_toon_pars_fragment:i_,lights_phong_fragment:s_,lights_phong_pars_fragment:o_,lights_physical_fragment:r_,lights_physical_pars_fragment:a_,lights_fragment_begin:l_,lights_fragment_maps:c_,lights_fragment_end:u_,lightprobes_pars_fragment:d_,logdepthbuf_fragment:h_,logdepthbuf_pars_fragment:f_,logdepthbuf_pars_vertex:p_,logdepthbuf_vertex:m_,map_fragment:g_,map_pars_fragment:v_,map_particle_fragment:__,map_particle_pars_fragment:x_,metalnessmap_fragment:y_,metalnessmap_pars_fragment:M_,morphinstance_vertex:b_,morphcolor_vertex:S_,morphnormal_vertex:w_,morphtarget_pars_vertex:E_,morphtarget_vertex:T_,normal_fragment_begin:A_,normal_fragment_maps:C_,normal_pars_fragment:R_,normal_pars_vertex:P_,normal_vertex:L_,normalmap_pars_fragment:D_,clearcoat_normal_fragment_begin:I_,clearcoat_normal_fragment_maps:U_,clearcoat_pars_fragment:N_,iridescence_pars_fragment:O_,opaque_fragment:F_,packing:k_,premultiplied_alpha_fragment:B_,project_vertex:z_,dithering_fragment:H_,dithering_pars_fragment:G_,roughnessmap_fragment:V_,roughnessmap_pars_fragment:W_,shadowmap_pars_fragment:$_,shadowmap_pars_vertex:X_,shadowmap_vertex:q_,shadowmask_pars_fragment:Y_,skinbase_vertex:K_,skinning_pars_vertex:Z_,skinning_vertex:J_,skinnormal_vertex:j_,specularmap_fragment:Q_,specularmap_pars_fragment:t1,tonemapping_fragment:e1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:s1,uv_pars_fragment:o1,uv_pars_vertex:r1,uv_vertex:a1,worldpos_vertex:l1,background_vert:c1,background_frag:u1,backgroundCube_vert:d1,backgroundCube_frag:h1,cube_vert:f1,cube_frag:p1,depth_vert:m1,depth_frag:g1,distance_vert:v1,distance_frag:_1,equirect_vert:x1,equirect_frag:y1,linedashed_vert:M1,linedashed_frag:b1,meshbasic_vert:S1,meshbasic_frag:w1,meshlambert_vert:E1,meshlambert_frag:T1,meshmatcap_vert:A1,meshmatcap_frag:C1,meshnormal_vert:R1,meshnormal_frag:P1,meshphong_vert:L1,meshphong_frag:D1,meshphysical_vert:I1,meshphysical_frag:U1,meshtoon_vert:N1,meshtoon_frag:O1,points_vert:F1,points_frag:k1,shadow_vert:B1,shadow_frag:z1,sprite_vert:H1,sprite_frag:G1},Ht={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new K},probesMax:{value:new K},probesResolution:{value:new K}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},qn={basic:{uniforms:Bn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Bn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Bn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Bn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Bn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new qt(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Bn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Bn([Ht.points,Ht.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Bn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Bn([Ht.common,Ht.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Bn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Bn([Ht.sprite,Ht.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:Bn([Ht.common,Ht.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:Bn([Ht.lights,Ht.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};qn.physical={uniforms:Bn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};const da={r:0,b:0,g:0},V1=new Je,kp=new Te;kp.set(-1,0,0,0,1,0,0,0,1);function W1(n,t,e,i,s,o){const r=new qt(0);let a=s===!0?0:1,l,u,c=null,h=0,d=null;function f(w){let P=w.isScene===!0?w.background:null;if(P&&P.isTexture){const M=w.backgroundBlurriness>0;P=t.get(P,M)}return P}function m(w){let P=!1;const M=f(w);M===null?p(r,a):M&&M.isColor&&(p(M,1),P=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,P){const M=f(P);M&&(M.isCubeTexture||M.mapping===cl)?(u===void 0&&(u=new ce(new Vn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Io(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,L,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(kp),u.material.toneMapped=Be.getTransfer(M.colorSpace)!==Ve,(c!==M||h!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=M,h=M.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ce(new Hi(2,2),new pn({name:"BackgroundMaterial",uniforms:Io(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=Be.getTransfer(M.colorSpace)!==Ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,P){w.getRGB(da,Dp(n)),e.buffers.color.setClear(da.r,da.g,da.b,P,o)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,P=1){r.set(w),a=P,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,p(r,a)},render:m,addToRenderList:_,dispose:g}}function $1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(B,k,V,W,U){let H=!1;const T=h(B,W,V,k);o!==T&&(o=T,u(o.object)),H=f(B,W,V,U),H&&m(B,W,V,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,M(B,k,V,W),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function u(B){return n.bindVertexArray(B)}function c(B){return n.deleteVertexArray(B)}function h(B,k,V,W){const U=W.wireframe===!0;let H=i[k.id];H===void 0&&(H={},i[k.id]=H);const T=B.isInstancedMesh===!0?B.id:0;let O=H[T];O===void 0&&(O={},H[T]=O);let S=O[V.id];S===void 0&&(S={},O[V.id]=S);let I=S[U];return I===void 0&&(I=d(l()),S[U]=I),I}function d(B){const k=[],V=[],W=[];for(let U=0;U<e;U++)k[U]=0,V[U]=0,W[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:W,object:B,attributes:{},index:null}}function f(B,k,V,W){const U=o.attributes,H=k.attributes;let T=0;const O=V.getAttributes();for(const S in O)if(O[S].location>=0){const R=U[S];let j=H[S];if(j===void 0&&(S==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),S==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),R===void 0||R.attribute!==j||j&&R.data!==j.data)return!0;T++}return o.attributesNum!==T||o.index!==W}function m(B,k,V,W){const U={},H=k.attributes;let T=0;const O=V.getAttributes();for(const S in O)if(O[S].location>=0){let R=H[S];R===void 0&&(S==="instanceMatrix"&&B.instanceMatrix&&(R=B.instanceMatrix),S==="instanceColor"&&B.instanceColor&&(R=B.instanceColor));const j={};j.attribute=R,R&&R.data&&(j.data=R.data),U[S]=j,T++}o.attributes=U,o.attributesNum=T,o.index=W}function _(){const B=o.newAttributes;for(let k=0,V=B.length;k<V;k++)B[k]=0}function p(B){g(B,0)}function g(B,k){const V=o.newAttributes,W=o.enabledAttributes,U=o.attributeDivisors;V[B]=1,W[B]===0&&(n.enableVertexAttribArray(B),W[B]=1),U[B]!==k&&(n.vertexAttribDivisor(B,k),U[B]=k)}function w(){const B=o.newAttributes,k=o.enabledAttributes;for(let V=0,W=k.length;V<W;V++)k[V]!==B[V]&&(n.disableVertexAttribArray(V),k[V]=0)}function P(B,k,V,W,U,H,T){T===!0?n.vertexAttribIPointer(B,k,V,U,H):n.vertexAttribPointer(B,k,V,W,U,H)}function M(B,k,V,W){_();const U=W.attributes,H=V.getAttributes(),T=k.defaultAttributeValues;for(const O in H){const S=H[O];if(S.location>=0){let I=U[O];if(I===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(I=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(I=B.instanceColor)),I!==void 0){const R=I.normalized,j=I.itemSize,at=t.get(I);if(at===void 0)continue;const ht=at.buffer,Mt=at.type,It=at.bytesPerElement,J=Mt===n.INT||Mt===n.UNSIGNED_INT||I.gpuType===ed;if(I.isInterleavedBufferAttribute){const tt=I.data,wt=tt.stride,Vt=I.offset;if(tt.isInstancedInterleavedBuffer){for(let At=0;At<S.locationSize;At++)g(S.location+At,tt.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let At=0;At<S.locationSize;At++)p(S.location+At);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let At=0;At<S.locationSize;At++)P(S.location+At,j/S.locationSize,Mt,R,wt*It,(Vt+j/S.locationSize*At)*It,J)}else{if(I.isInstancedBufferAttribute){for(let tt=0;tt<S.locationSize;tt++)g(S.location+tt,I.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let tt=0;tt<S.locationSize;tt++)p(S.location+tt);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let tt=0;tt<S.locationSize;tt++)P(S.location+tt,j/S.locationSize,Mt,R,j*It,j/S.locationSize*tt*It,J)}}else if(T!==void 0){const R=T[O];if(R!==void 0)switch(R.length){case 2:n.vertexAttrib2fv(S.location,R);break;case 3:n.vertexAttrib3fv(S.location,R);break;case 4:n.vertexAttrib4fv(S.location,R);break;default:n.vertexAttrib1fv(S.location,R)}}}}w()}function C(){y();for(const B in i){const k=i[B];for(const V in k){const W=k[V];for(const U in W){const H=W[U];for(const T in H)c(H[T].object),delete H[T];delete W[U]}}delete i[B]}}function L(B){if(i[B.id]===void 0)return;const k=i[B.id];for(const V in k){const W=k[V];for(const U in W){const H=W[U];for(const T in H)c(H[T].object),delete H[T];delete W[U]}}delete i[B.id]}function z(B){for(const k in i){const V=i[k];for(const W in V){const U=V[W];if(U[B.id]===void 0)continue;const H=U[B.id];for(const T in H)c(H[T].object),delete H[T];delete U[B.id]}}}function E(B){for(const k in i){const V=i[k],W=B.isInstancedMesh===!0?B.id:0,U=V[W];if(U!==void 0){for(const H in U){const T=U[H];for(const O in T)c(T[O].object),delete T[O];delete U[H]}delete V[W],Object.keys(V).length===0&&delete i[k]}}}function y(){b(),r=!0,o!==s&&(o=s,u(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfObject:E,releaseStatesOfProgram:z,initAttributes:_,enableAttribute:p,disableUnusedAttributes:w}}function X1(n,t,e){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),e.update(u,i,c))}function a(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];e.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function q1(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(z){return!(z!==yi&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(z){const E=z===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==ni&&z!==Ni&&!E&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const c=l(u);c!==u&&(_e("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:M,maxSamples:C,samples:L}}function Y1(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new bs,a=new Te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){e=c(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||o&&!p)o?c(null):u();else{const w=o?0:i,P=w*4;let M=g.clippingState||null;l.value=M,M=c(m,d,P,f);for(let C=0;C!==P;++C)M[C]=e[C];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,d,f,m){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=f+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let P=0,M=f;P!==_;++P,M+=4)r.copy(h[P]).applyMatrix4(w,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const To=4,K1=6,Z1=20,J1=256,Jo=new pl,Ph=new qt;let tc=null,ec=0,nc=0,ic=!1;const j1=new K,Ns=new K;class Lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=j1}=o;tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Po?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Nn,format:yi,colorSpace:qa,depthBuffer:!1},s=Dh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dh(t,e,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Q1(o)),this._blurMaterial=ex(o,t,e),this._ggxMaterial=tx(o,t,e)}return s}_compileMaterial(t){const e=new ce(new rn,t);this._renderer.compile(e,Jo)}_sceneToCubeUV(t,e,i,s,o){const l=new Xn(90,1,e,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ph),h.toneMapping=Bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ce(new Vn,new ui({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let g=!1;const w=t.background;w?w.isColor&&(p.color.copy(w),t.background=null,g=!0):(p.color.copy(Ph),g=!0);for(let P=0;P<6;P++){const M=P%3;M===0?(l.up.set(0,u[P],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[P],o.y,o.z)):M===1?(l.up.set(0,0,u[P]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[P],o.z)):(l.up.set(0,u[P],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[P]));const C=this._cubeSize;xo(s,M*C,P>2?C:0,C,C),h.setRenderTarget(s),g&&h.render(_,l),h.render(t,l)}h.toneMapping=f,h.autoClear=d,t.background=w}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ws||t.mapping===Po;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;xo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Jo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),h=Math.sqrt(u*u-c*c),d=u*1.25,f=h*d,{_lodMax:m}=this,_=this._sizeLods[i],p=3*_*(i>m-To?i-m+To:0),g=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,xo(o,p,g,3*_,2*_),s.setRenderTarget(o),s.render(a,Jo),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=m-i,xo(t,p,g,3*_,2*_),s.setRenderTarget(t),s.render(a,Jo)}_blur(t,e,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,r),this._blurPass(o,t,i,i,r)}_blurPass(t,e,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=t.texture,u.sigma.value=o,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],h=3*c*(s>this._lodMax-To?s-this._lodMax+To:0),d=4*(this._cubeSize-c);xo(e,h,d,3*c,2*c),r.setRenderTarget(e),r.render(l,Jo)}}function Q1(n){const t=[],e=[];let i=n;const s=n-To+1+K1;for(let o=0;o<s;o++){const r=Math.pow(2,i);t.push(r);const a=1/(r-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],h=6,d=6,f=3,m=new Float32Array(f*d*h),_=new Float32Array(f*d*h);for(let g=0;g<h;g++){const w=g%3*2/3-1,P=g>2?0:-1,M=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];m.set(M,f*d*g);for(let C=0;C<d;C++){const L=c[C*2]*2-1,z=c[C*2+1]*2-1;g===0?Ns.set(1,z,L):g===1?Ns.set(-L,1,-z):g===2?Ns.set(-L,z,1):g===3?Ns.set(-1,z,-L):g===4?Ns.set(-L,-1,z):Ns.set(L,z,-1),Ns.toArray(_,(g*d+C)*f)}}const p=new rn;p.setAttribute("position",new Gn(m,f)),p.setAttribute("outputDirection",new Gn(_,f)),e.push(new ce(p,null)),i>To&&i--}return{lodMeshes:e,sizeLods:t}}function Dh(n,t,e){const i=new Cn(n,t,e);return i.texture.mapping=cl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function tx(n,t,e){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:J1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ml(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function ex(n,t,e){return new pn({name:"SphericalGaussianBlur",defines:{SAMPLES:Z1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ml(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Ih(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Uh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function ml(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Bp extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Pp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),o=new pn({name:"CubemapFromEquirect",uniforms:Io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:ki});o.uniforms.tEquirect.value=e;const r=new ce(s,o),a=e.minFilter;return e.minFilter===zs&&(e.minFilter=Mn),new Qg(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}function nx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===El||f===Tl)if(t.has(d)){const m=t.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new Bp(m.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",u),a(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,m=f===El||f===Tl,_=f===Ws||f===Po;if(m||_){let p=e.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Lh(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const w=d.image;return m&&w&&w.height>0||_&&w&&l(w)?(i===null&&(i=new Lh(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,f){return f===El?d.mapping=Ws:f===Tl&&(d.mapping=Po),d}function l(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function u(d){const f=d.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function ix(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Co("WebGLRenderer: "+i+" extension not supported."),s}}}function sx(n,t,e,i){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,m=h.attributes.position;let _=0;if(m===void 0)return;if(f!==null){const w=f.array;_=f.version;for(let P=0,M=w.length;P<M;P+=3){const C=w[P+0],L=w[P+1],z=w[P+2];d.push(C,L,L,z,z,C)}}else{const w=m.array;_=m.version;for(let P=0,M=w.length/3-1;P<M;P+=3){const C=P+0,L=P+1,z=P+2;d.push(C,L,L,z,z,C)}}const p=new(m.count>=65535?Tp:Ep)(d,1);p.version=_;const g=o.get(h);g&&t.remove(g),o.set(h,p)}function c(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function ox(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*r),e.update(d,i,1)}function u(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,o,h*r,f),e.update(d,i,f))}function c(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function rx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:He("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ax(n,t,e){const i=new WeakMap,s=new Ze;function o(r,a,l){const u=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let y=function(){z.dispose(),i.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let P=0;f===!0&&(P=1),m===!0&&(P=2),_===!0&&(P=3);let M=a.attributes.position.count*P,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const L=new Float32Array(M*C*4*h),z=new Sp(L,M,C,h);z.type=Ni,z.needsUpdate=!0;const E=P*4;for(let b=0;b<h;b++){const B=p[b],k=g[b],V=w[b],W=M*C*4*b;for(let U=0;U<B.count;U++){const H=U*E;f===!0&&(s.fromBufferAttribute(B,U),L[W+H+0]=s.x,L[W+H+1]=s.y,L[W+H+2]=s.z,L[W+H+3]=0),m===!0&&(s.fromBufferAttribute(k,U),L[W+H+4]=s.x,L[W+H+5]=s.y,L[W+H+6]=s.z,L[W+H+7]=0),_===!0&&(s.fromBufferAttribute(V,U),L[W+H+8]=s.x,L[W+H+9]=s.y,L[W+H+10]=s.z,L[W+H+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:z,size:new ie(M,C)},i.set(a,d),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function lx(n,t,e,i,s){let o=new WeakMap;function r(u){const c=s.render.frame,h=u.geometry,d=t.get(u,h);if(o.get(d)!==c&&(t.update(d),o.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==c&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return d}function a(){o=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const cx={[Ku]:"LINEAR_TONE_MAPPING",[Zu]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[ll]:"ACES_FILMIC_TONE_MAPPING",[Qu]:"AGX_TONE_MAPPING",[td]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function ux(n,t,e,i,s,o){const r=new Cn(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new rn;u.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ke([0,2,0,0,2,0],2));const c=new Ip({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ce(u,c),d=new pl(-1,1,1,-1,0,1);let f=null,m=null,_=!1,p,g=null,w=[],P=!1;this.setSize=function(M,C){r.setSize(M,C),a!==null&&a.setSize(M,C),l!==null&&l.setSize(M,C);for(let L=0;L<w.length;L++){const z=w[L];z.setSize&&z.setSize(M,C)}},this.setEffects=function(M){w=M,P=w.length>0&&w[0].isRenderPass===!0;const C=r.width,L=r.height;w.length>0&&a===null&&(a=new Cn(C,L,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(C,L,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));for(let z=0;z<w.length;z++){const E=w[z];E.setSize&&E.setSize(C,L)}},this.begin=function(M,C){if(_||M.toneMapping===Bi&&w.length===0)return!1;if(g=C,C!==null){const L=C.width,z=C.height;(r.width!==L||r.height!==z)&&this.setSize(L,z)}return P===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=Bi,!0},this.hasRenderPass=function(){return P},this.end=function(M,C){M.toneMapping=p,_=!0;let L=r,z=a;for(let E=0;E<w.length;E++){const y=w[E];y.enabled!==!1&&(y.render(M,z,L,C),y.needsSwap!==!1&&(L=z,z=z===a?l:a))}if(f!==M.outputColorSpace||m!==M.toneMapping){f=M.outputColorSpace,m=M.toneMapping,c.defines={},Be.getTransfer(f)===Ve&&(c.defines.SRGB_TRANSFER="");const E=cx[m];E&&(c.defines[E]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(g),M.render(h,d),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const zp=new An,Su=new Er(1,1),Hp=new Sp,Gp=new vg,Vp=new Pp,Nh=[],Oh=[],Fh=new Float32Array(16),kh=new Float32Array(9),Bh=new Float32Array(4);function Fo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Nh[s];if(o===void 0&&(o=new Float32Array(s),Nh[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function vn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gl(n,t){let e=Oh[t];e===void 0&&(e=new Int32Array(t),Oh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function dx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),vn(e,t)}}function fx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),vn(e,t)}}function px(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),vn(e,t)}}function mx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,i))return;Bh.set(i),n.uniformMatrix2fv(this.addr,!1,Bh),vn(e,i)}}function gx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,i))return;kh.set(i),n.uniformMatrix3fv(this.addr,!1,kh),vn(e,i)}}function vx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,i))return;Fh.set(i),n.uniformMatrix4fv(this.addr,!1,Fh),vn(e,i)}}function _x(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),vn(e,t)}}function yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),vn(e,t)}}function Mx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),vn(e,t)}}function bx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),vn(e,t)}}function wx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),vn(e,t)}}function Ex(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),vn(e,t)}}function Tx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Su.compareFunction=e.isReversedDepthBuffer()?ld:ad,o=Su):o=zp,e.setTexture2D(t||o,s)}function Ax(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gp,s)}function Cx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Vp,s)}function Rx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hp,s)}function Px(n){switch(n){case 5126:return dx;case 35664:return hx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return vx;case 5124:case 35670:return _x;case 35667:case 35671:return xx;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return bx;case 36294:return Sx;case 36295:return wx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Rx}}function Lx(n,t){n.uniform1fv(this.addr,t)}function Dx(n,t){const e=Fo(t,this.size,2);n.uniform2fv(this.addr,e)}function Ix(n,t){const e=Fo(t,this.size,3);n.uniform3fv(this.addr,e)}function Ux(n,t){const e=Fo(t,this.size,4);n.uniform4fv(this.addr,e)}function Nx(n,t){const e=Fo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ox(n,t){const e=Fo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Fx(n,t){const e=Fo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function kx(n,t){n.uniform1iv(this.addr,t)}function Bx(n,t){n.uniform2iv(this.addr,t)}function zx(n,t){n.uniform3iv(this.addr,t)}function Hx(n,t){n.uniform4iv(this.addr,t)}function Gx(n,t){n.uniform1uiv(this.addr,t)}function Vx(n,t){n.uniform2uiv(this.addr,t)}function Wx(n,t){n.uniform3uiv(this.addr,t)}function $x(n,t){n.uniform4uiv(this.addr,t)}function Xx(n,t,e){const i=this.cache,s=t.length,o=gl(e,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Su:r=zp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function qx(n,t,e){const i=this.cache,s=t.length,o=gl(e,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Gp,o[r])}function Yx(n,t,e){const i=this.cache,s=t.length,o=gl(e,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Vp,o[r])}function Kx(n,t,e){const i=this.cache,s=t.length,o=gl(e,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Hp,o[r])}function Zx(n){switch(n){case 5126:return Lx;case 35664:return Dx;case 35665:return Ix;case 35666:return Ux;case 35674:return Nx;case 35675:return Ox;case 35676:return Fx;case 5124:case 35670:return kx;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return Hx;case 5125:return Gx;case 36294:return Vx;case 36295:return Wx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Kx}}class Jx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Px(e.type)}}class jx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zx(e.type)}}class Qx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const sc=/(\w+)(\])?(\[|\.)?/g;function zh(n,t){n.seq.push(t),n.map[t.id]=t}function ty(n,t,e){const i=n.name,s=i.length;for(sc.lastIndex=0;;){const o=sc.exec(i),r=sc.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){zh(e,u===void 0?new Jx(a,n,t):new jx(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Qx(a),zh(e,h)),e=h}}}class Fa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);ty(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Hh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const ey=37297;let ny=0;function iy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Gh=new Te;function sy(n){Be._getMatrix(Gh,Be.workingColorSpace,n);const t=`mat3( ${Gh.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(n)){case Ya:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+iy(n.getShaderSource(t),a)}else return o}function oy(n,t){const e=sy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const ry={[Ku]:"Linear",[Zu]:"Reinhard",[Ju]:"Cineon",[ll]:"ACESFilmic",[Qu]:"AgX",[td]:"Neutral",[ju]:"Custom"};function ay(n,t){const e=ry[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ha=new K;function ly(){Be.getLuminanceCoefficients(ha);const n=ha.x.toFixed(4),t=ha.y.toFixed(4),e=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function uy(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function lr(n){return n!==""}function Wh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $h(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(n){return n.replace(hy,py)}const fy=new Map;function py(n,t){let e=Le[t];if(e===void 0){const i=fy.get(t);if(i!==void 0)e=Le[i],_e('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return wu(e)}const my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(n){return n.replace(my,gy)}function gy(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function qh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const vy={[dr]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function _y(n){return vy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xy={[Ws]:"ENVMAP_TYPE_CUBE",[Po]:"ENVMAP_TYPE_CUBE",[cl]:"ENVMAP_TYPE_CUBE_UV"};function yy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":xy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const My={[Po]:"ENVMAP_MODE_REFRACTION"};function by(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":My[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sy={[hp]:"ENVMAP_BLENDING_MULTIPLY",[Um]:"ENVMAP_BLENDING_MIX",[Nm]:"ENVMAP_BLENDING_ADD"};function wy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ey(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ty(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=_y(e),u=yy(e),c=by(e),h=wy(e),d=Ey(e),f=cy(e),m=uy(o),_=s.createProgram();let p,g,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lr).join(`
`),g.length>0&&(g+=`
`)):(p=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),g=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Le.tonemapping_pars_fragment:"",e.toneMapping!==Bi?ay("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,oy("linearToOutputTexel",e.outputColorSpace),ly(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),r=wu(r),r=Wh(r,e),r=$h(r,e),a=wu(a),a=Wh(a,e),a=$h(a,e),r=Xh(r),a=Xh(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const P=w+p+r,M=w+g+a,C=Hh(s,s.VERTEX_SHADER,P),L=Hh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,C),s.attachShader(_,L),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function z(B){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(C)||"",W=s.getShaderInfoLog(L)||"",U=k.trim(),H=V.trim(),T=W.trim();let O=!0,S=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,L);else{const I=Vh(s,C,"vertex"),R=Vh(s,L,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+U+`
`+I+`
`+R)}else U!==""?_e("WebGLProgram: Program Info Log:",U):(H===""||T==="")&&(S=!1);S&&(B.diagnostics={runnable:O,programLog:U,vertexShader:{log:H,prefix:p},fragmentShader:{log:T,prefix:g}})}s.deleteShader(C),s.deleteShader(L),E=new Fa(s,_),y=dy(s,_)}let E;this.getUniforms=function(){return E===void 0&&z(this),E};let y;this.getAttributes=function(){return y===void 0&&z(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,ey)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ny++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=L,this}let Ay=0;class Cy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ry(t),e.set(t,i)),i}}class Ry{constructor(t){this.id=Ay++,this.code=t,this.usedTimes=0}}function Py(n){return n===$s||n===$a||n===Xa}function Ly(n,t,e,i,s,o){const r=new dd,a=new Cy,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(E){return l.add(E),E===0?"uv":`uv${E}`}function _(E,y,b,B,k,V){const W=B.fog,U=k.geometry,H=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,T=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,O=t.get(E.envMap||H,T),S=O&&O.mapping===cl?O.image.height:null,I=f[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&_e("WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const R=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=R!==void 0?R.length:0;let at=0;U.morphAttributes.position!==void 0&&(at=1),U.morphAttributes.normal!==void 0&&(at=2),U.morphAttributes.color!==void 0&&(at=3);let ht,Mt,It,J;if(I){const Ne=qn[I];ht=Ne.vertexShader,Mt=Ne.fragmentShader}else{ht=E.vertexShader,Mt=E.fragmentShader;const Ne=a.getVertexShaderStage(E),Ie=a.getFragmentShaderStage(E);a.update(E,Ne,Ie),It=Ne.id,J=Ie.id}const tt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Vt=k.isInstancedMesh===!0,At=k.isBatchedMesh===!0,ue=!!E.map,ge=!!E.matcap,se=!!O,de=!!E.aoMap,we=!!E.lightMap,ae=!!E.bumpMap&&E.wireframe===!1,ve=!!E.normalMap,Ge=!!E.displacementMap,dn=!!E.emissiveMap,qe=!!E.metalnessMap,Ye=!!E.roughnessMap,et=E.anisotropy>0,De=E.clearcoat>0,Ue=E.dispersion>0,X=E.retroreflectivity>0,A=E.iridescence>0,st=E.sheen>0,ct=E.transmission>0,pt=et&&!!E.anisotropyMap,Ct=De&&!!E.clearcoatMap,Ot=De&&!!E.clearcoatNormalMap,ft=De&&!!E.clearcoatRoughnessMap,vt=A&&!!E.iridescenceMap,Pt=A&&!!E.iridescenceThicknessMap,jt=st&&!!E.sheenColorMap,Ft=st&&!!E.sheenRoughnessMap,Lt=!!E.specularMap,te=!!E.specularColorMap,ee=!!E.specularIntensityMap,oe=ct&&!!E.transmissionMap,nt=ct&&!!E.thicknessMap,kt=!!E.gradientMap,mt=!!E.alphaMap,Nt=E.alphaTest>0,Gt=!!E.alphaHash,yt=!!E.extensions;let re=Bi;E.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(re=n.toneMapping);const ne={shaderID:I,shaderType:E.type,shaderName:E.name,vertexShader:ht,fragmentShader:Mt,defines:E.defines,customVertexShaderID:It,customFragmentShaderID:J,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:At,batchingColor:At&&k._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&k.instanceColor!==null,instancingMorph:Vt&&k.morphTexture!==null,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:ue,matcap:ge,envMap:se,envMapMode:se&&O.mapping,envMapCubeUVHeight:S,aoMap:de,lightMap:we,bumpMap:ae,normalMap:ve,displacementMap:Ge,emissiveMap:dn,normalMapObjectSpace:ve&&E.normalMapType===km,normalMapTangentSpace:ve&&E.normalMapType===xu,packedNormalMap:ve&&E.normalMapType===xu&&Py(E.normalMap.format),metalnessMap:qe,roughnessMap:Ye,anisotropy:et,anisotropyMap:pt,clearcoat:De,clearcoatMap:Ct,clearcoatNormalMap:Ot,clearcoatRoughnessMap:ft,dispersion:Ue,retroreflection:X,iridescence:A,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:st,sheenColorMap:jt,sheenRoughnessMap:Ft,specularMap:Lt,specularColorMap:te,specularIntensityMap:ee,transmission:ct,transmissionMap:oe,thicknessMap:nt,gradientMap:kt,opaque:E.transparent===!1&&E.blending===hr&&E.alphaToCoverage===!1,alphaMap:mt,alphaTest:Nt,alphaHash:Gt,combine:E.combine,mapUv:ue&&m(E.map.channel),aoMapUv:de&&m(E.aoMap.channel),lightMapUv:we&&m(E.lightMap.channel),bumpMapUv:ae&&m(E.bumpMap.channel),normalMapUv:ve&&m(E.normalMap.channel),displacementMapUv:Ge&&m(E.displacementMap.channel),emissiveMapUv:dn&&m(E.emissiveMap.channel),metalnessMapUv:qe&&m(E.metalnessMap.channel),roughnessMapUv:Ye&&m(E.roughnessMap.channel),anisotropyMapUv:pt&&m(E.anisotropyMap.channel),clearcoatMapUv:Ct&&m(E.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&m(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&m(E.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&m(E.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&m(E.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&m(E.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&m(E.sheenRoughnessMap.channel),specularMapUv:Lt&&m(E.specularMap.channel),specularColorMapUv:te&&m(E.specularColorMap.channel),specularIntensityMapUv:ee&&m(E.specularIntensityMap.channel),transmissionMapUv:oe&&m(E.transmissionMap.channel),thicknessMapUv:nt&&m(E.thicknessMap.channel),alphaMapUv:mt&&m(E.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ve||et),vertexNormals:!!U.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(ue||mt),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||U.attributes.normal===void 0&&ve===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:wt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:at,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:ue&&E.map.isVideoTexture===!0&&Be.getTransfer(E.map.colorSpace)===Ve,decodeVideoTextureEmissive:dn&&E.emissiveMap.isVideoTexture===!0&&Be.getTransfer(E.emissiveMap.colorSpace)===Ve,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===li,flipSided:E.side===Yn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:yt&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&E.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const b in E.defines)y.push(b),y.push(E.defines[b]);return E.isRawShaderMaterial===!1&&(g(y,E),w(y,E),y.push(n.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function g(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numSunLights),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numSunLightShadows),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function w(E,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),E.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),E.push(r.mask)}function P(E){const y=f[E.type];let b;if(y){const B=qn[y];b=qs.clone(B.uniforms)}else b=E.uniforms;return b}function M(E,y){let b=c.get(y);return b!==void 0?++b.usedTimes:(b=new Ty(n,y,E,s),u.push(b),c.set(y,b)),b}function C(E){if(--E.usedTimes===0){const y=u.indexOf(E);u[y]=u[u.length-1],u.pop(),c.delete(E.cacheKey),E.destroy()}}function L(E){a.remove(E)}function z(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:P,acquireProgram:M,releaseProgram:C,releaseShaderCache:L,programs:u,dispose:z}}function Dy(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Iy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Yh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kh(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,p,g){let w=n[t];return w===void 0?(w={id:d.id,object:d,geometry:f,material:m,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},n[t]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=m,w.materialVariant=r(d),w.groupOrder=_,w.renderOrder=d.renderOrder,w.z=p,w.group=g),t++,w}function l(d,f,m,_,p,g,w){w.reversedDepth===!0&&(p=-p);const P=a(d,f,m,_,p,g);m.transmission>0?i.push(P):m.transparent===!0?s.push(P):e.push(P)}function u(d,f,m,_,p,g){const w=a(d,f,m,_,p,g);m.transmission>0?i.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function c(d,f){e.length>1&&e.sort(d||Iy),i.length>1&&i.sort(f||Yh),s.length>1&&s.sort(f||Yh)}function h(){for(let d=t,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:u,finish:h,sort:c}}function Uy(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Kh,n.set(i,[r])):s>=o.length?(r=new Kh,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ny(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new qt};break;case"SpotLight":e={position:new K,direction:new K,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function Oy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Fy=0;function ky(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function By(n){const t=new Ny,e=Oy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new K);const s=new K,o=new Je,r=new Je;function a(u){let c=0,h=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,w=0,P=0,M=0,C=0,L=0,z=0,E=0,y=0,b=0;u.sort(ky);for(let k=0,V=u.length;k<V;k++){const W=u[k],U=W.color,H=W.intensity,T=W.distance;let O=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===$s?O=W.shadow.map.texture:O=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)c+=U.r*H,h+=U.g*H,d+=U.b*H;else if(W.isLightProbe){for(let S=0;S<9;S++)i.probe[S].addScaledVector(W.sh.coefficients[S],H);b++}else if(W.isSunLight){const S=t.get(W);if(S.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const I=W.shadow,R=e.get(W);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),i.sunShadow[m]=R,i.sunShadowMap[m]=O;const j=I.getViewportCount();for(let at=0;at<j;at++)i.sunShadowMatrix[_+at]=I.getMatrix(at),i.sunShadowCascade[_+at]=I._cascadeData[at];_+=j,m++}i.sun[f]=S,f++}else if(W.isDirectionalLight){const S=t.get(W);if(S.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const I=W.shadow,R=e.get(W);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,i.directionalShadow[p]=R,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=W.shadow.matrix,C++}i.directional[p]=S,p++}else if(W.isSpotLight){const S=t.get(W);S.position.setFromMatrixPosition(W.matrixWorld),S.color.copy(U).multiplyScalar(H),S.distance=T,S.coneCos=Math.cos(W.angle),S.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),S.decay=W.decay,i.spot[w]=S;const I=W.shadow;if(W.map&&(i.spotLightMap[E]=W.map,E++,I.updateMatrices(W),W.castShadow&&y++),i.spotLightMatrix[w]=I.matrix,W.castShadow){const R=e.get(W);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,i.spotShadow[w]=R,i.spotShadowMap[w]=O,z++}w++}else if(W.isRectAreaLight){const S=t.get(W);S.color.copy(U).multiplyScalar(H),S.halfWidth.set(W.width*.5,0,0),S.halfHeight.set(0,W.height*.5,0),i.rectArea[P]=S,P++}else if(W.isPointLight){const S=t.get(W);if(S.color.copy(W.color).multiplyScalar(W.intensity),S.distance=W.distance,S.decay=W.decay,W.castShadow){const I=W.shadow,R=e.get(W);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,R.shadowCameraNear=I.camera.near,R.shadowCameraFar=I.camera.far,i.pointShadow[g]=R,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=W.shadow.matrix,L++}i.point[g]=S,g++}else if(W.isHemisphereLight){const S=t.get(W);S.skyColor.copy(W.color).multiplyScalar(H),S.groundColor.copy(W.groundColor).multiplyScalar(H),i.hemi[M]=S,M++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_FLOAT_1,i.rectAreaLTC2=Ht.LTC_FLOAT_2):(i.rectAreaLTC1=Ht.LTC_HALF_1,i.rectAreaLTC2=Ht.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const B=i.hash;(B.sunLength!==f||B.directionalLength!==p||B.pointLength!==g||B.spotLength!==w||B.rectAreaLength!==P||B.hemiLength!==M||B.numSunShadows!==m||B.numDirectionalShadows!==C||B.numPointShadows!==L||B.numSpotShadows!==z||B.numSpotMaps!==E||B.numLightProbes!==b)&&(i.sun.length=f,i.directional.length=p,i.spot.length=w,i.rectArea.length=P,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=z,i.spotShadowMap.length=z,i.spotLightMatrix.length=z+E-y,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,B.sunLength=f,B.directionalLength=p,B.pointLength=g,B.spotLength=w,B.rectAreaLength=P,B.hemiLength=M,B.numSunShadows=m,B.numDirectionalShadows=C,B.numPointShadows=L,B.numSpotShadows=z,B.numSpotMaps=E,B.numLightProbes=b,i.version=Fy++)}function l(u,c){let h=0,d=0,f=0,m=0,_=0,p=0;const g=c.matrixWorldInverse;for(let w=0,P=u.length;w<P;w++){const M=u[w];if(M.isSunLight){const C=i.sun[h];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),h++}else if(M.isDirectionalLight){const C=i.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(M.isSpotLight){const C=i.spot[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const C=i.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),r.identity(),o.copy(M.matrixWorld),o.premultiply(g),r.extractRotation(o),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){const C=i.point[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const C=i.hemi[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Zh(n){const t=new By(n),e=[],i=[],s=[];function o(d){h.camera=d,e.length=0,i.length=0,s.length=0}function r(d){e.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){t.setup(e)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function zy(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Zh(n),t.set(s,[a])):o>=r.length?(a=new Zh(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`,Vy=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Wy=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Jh=new Je,jo=new K,oc=new K;function $y(n,t,e){let i=new fd;const s=new ie,o=new ie,r=new Ze,a=new Gg,l=new Vg,u={},c=e.maxTextureSize,h={[Vs]:Yn,[Yn]:Vs,[li]:li},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Hy,fragmentShader:Gy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new rn;m.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ce(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let g=this.type;this.render=function(L,z,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;this.type===mm&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);const y=n.getRenderTarget(),b=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ki),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const V=g!==this.type;V&&z.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(U=>U.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,U=L.length;W<U;W++){const H=L[W],T=H.shadow;if(T===void 0){_e("WebGLShadowMap:",H,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);const O=T.getFrameExtents();s.multiply(O),o.copy(T.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/O.x),s.x=o.x*O.x,T.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/O.y),s.y=o.y*O.y,T.mapSize.y=o.y));const S=n.state.buffers.depth.getReversed();if(T.camera._reversedDepth=S,T.map===null||V===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===ar){if(H.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new Cn(s.x,s.y,{format:$s,type:Nn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),T.map.texture.name=H.name+".shadowMap",T.map.depthTexture=new Er(s.x,s.y,Ni),T.map.depthTexture.name=H.name+".shadowMapDepth",T.map.depthTexture.format=rs,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Tn,T.map.depthTexture.magFilter=Tn}else H.isPointLight?(T.map=new Bp(s.x),T.map.depthTexture=new Fg(s.x,zi)):(T.map=new Cn(s.x,s.y),T.map.depthTexture=new Er(s.x,s.y,zi)),T.map.depthTexture.name=H.name+".shadowMap",T.map.depthTexture.format=rs,this.type===dr?(T.map.depthTexture.compareFunction=S?ld:ad,T.map.depthTexture.minFilter=Mn,T.map.depthTexture.magFilter=Mn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Tn,T.map.depthTexture.magFilter=Tn);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);const I=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();H.isPointLight!==!0&&T.updateMatrices(H,E);for(let R=0;R<I;R++){const j=T.getCamera(R);if(H.isPointLight){const at=T.camera,ht=T.matrix,Mt=H.distance||at.far;Mt!==at.far&&(at.far=Mt,at.updateProjectionMatrix()),jo.setFromMatrixPosition(H.matrixWorld),at.position.copy(jo),oc.copy(at.position),oc.add(Vy[R]),at.up.copy(Wy[R]),at.lookAt(oc),at.updateMatrixWorld(),ht.makeTranslation(-jo.x,-jo.y,-jo.z),Jh.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),T._frustum.setFromProjectionMatrix(Jh,at.coordinateSystem,at.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)n.setRenderTarget(T.map,R),n.clear();else{R===0&&(n.setRenderTarget(T.map),n.clear());const at=T.getViewport(R);r.set(o.x*at.x,o.y*at.y,o.x*at.z,o.y*at.w),k.viewport(r)}i=T.getFrustum(R),M(z,E,j,H,this.type)}T.isPointLightShadow!==!0&&this.type===ar&&w(T,E),T.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(y,b,B)};function w(L,z){const E=t.update(_);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null?L.mapPass=new Cn(s.x,s.y,{format:$s,type:Nn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),d.uniforms.shadow_pass.value=L.map.depthTexture,d.uniforms.resolution.value.set(L.map.width,L.map.height),d.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(z,null,E,d,_,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(z,null,E,f,_,null)}function P(L,z,E,y){let b=null;const B=E.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)b=B;else if(b=E.isPointLight===!0?l:a,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const k=b.uuid,V=z.uuid;let W=u[k];W===void 0&&(W={},u[k]=W);let U=W[V];U===void 0&&(U=b.clone(),W[V]=U,z.addEventListener("dispose",C)),b=U}if(b.visible=z.visible,b.wireframe=z.wireframe,y===ar?b.side=z.shadowSide!==null?z.shadowSide:z.side:b.side=z.shadowSide!==null?z.shadowSide:h[z.side],b.alphaMap=z.alphaMap,b.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,b.map=z.map,b.clipShadows=z.clipShadows,b.clippingPlanes=z.clippingPlanes,b.clipIntersection=z.clipIntersection,b.displacementMap=z.displacementMap,b.displacementScale=z.displacementScale,b.displacementBias=z.displacementBias,b.wireframeLinewidth=z.wireframeLinewidth,b.linewidth=z.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=n.properties.get(b);k.light=E}return b}function M(L,z,E,y,b){if(L.visible===!1)return;if(L.layers.test(z.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===ar)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,L.matrixWorld);const V=t.update(L),W=L.material;if(Array.isArray(W)){const U=V.groups;for(let H=0,T=U.length;H<T;H++){const O=U[H],S=W[O.materialIndex];if(S&&S.visible){const I=P(L,S,y,b);L.onBeforeShadow(n,L,z,E,V,I,O),n.renderBufferDirect(E,null,V,I,L,O),L.onAfterShadow(n,L,z,E,V,I,O)}}}else if(W.visible){const U=P(L,W,y,b);L.onBeforeShadow(n,L,z,E,V,U,null),n.renderBufferDirect(E,null,V,U,L,null),L.onAfterShadow(n,L,z,E,V,U,null)}}const k=L.children;for(let V=0,W=k.length;V<W;V++)M(k[V],z,E,y,b)}function C(L){L.target.removeEventListener("dispose",C);for(const E in u){const y=u[E],b=L.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function Xy(n,t){function e(){let nt=!1;const kt=new Ze;let mt=null;const Nt=new Ze(0,0,0,0);return{setMask:function(Gt){mt!==Gt&&!nt&&(n.colorMask(Gt,Gt,Gt,Gt),mt=Gt)},setLocked:function(Gt){nt=Gt},setClear:function(Gt,yt,re,ne,Ne){Ne===!0&&(Gt*=ne,yt*=ne,re*=ne),kt.set(Gt,yt,re,ne),Nt.equals(kt)===!1&&(n.clearColor(Gt,yt,re,ne),Nt.copy(kt))},reset:function(){nt=!1,mt=null,Nt.set(-1,0,0,0)}}}function i(){let nt=!1,kt=!1,mt=null,Nt=null,Gt=null;return{setReversed:function(yt){if(kt!==yt){const re=t.get("EXT_clip_control");yt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),kt=yt;const ne=Gt;Gt=null,this.setClear(ne)}},getReversed:function(){return kt},setTest:function(yt){yt?tt(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(yt){mt!==yt&&!nt&&(n.depthMask(yt),mt=yt)},setFunc:function(yt){if(kt&&(yt=Km[yt]),Nt!==yt){switch(yt){case Nc:n.depthFunc(n.NEVER);break;case Oc:n.depthFunc(n.ALWAYS);break;case Fc:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case kc:n.depthFunc(n.EQUAL);break;case Bc:n.depthFunc(n.GEQUAL);break;case zc:n.depthFunc(n.GREATER);break;case Hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=yt}},setLocked:function(yt){nt=yt},setClear:function(yt){Gt!==yt&&(Gt=yt,kt&&(yt=1-yt),n.clearDepth(yt))},reset:function(){nt=!1,mt=null,Nt=null,Gt=null,kt=!1}}}function s(){let nt=!1,kt=null,mt=null,Nt=null,Gt=null,yt=null,re=null,ne=null,Ne=null;return{setTest:function(Ie){nt||(Ie?tt(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(Ie){kt!==Ie&&!nt&&(n.stencilMask(Ie),kt=Ie)},setFunc:function(Ie,Qe,on){(mt!==Ie||Nt!==Qe||Gt!==on)&&(n.stencilFunc(Ie,Qe,on),mt=Ie,Nt=Qe,Gt=on)},setOp:function(Ie,Qe,on){(yt!==Ie||re!==Qe||ne!==on)&&(n.stencilOp(Ie,Qe,on),yt=Ie,re=Qe,ne=on)},setLocked:function(Ie){nt=Ie},setClear:function(Ie){Ne!==Ie&&(n.clearStencil(Ie),Ne=Ie)},reset:function(){nt=!1,kt=null,mt=null,Nt=null,Gt=null,yt=null,re=null,ne=null,Ne=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},h={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,w=null,P=null,M=null,C=null,L=null,z=null,E=new qt(0,0,0),y=0,b=!1,B=null,k=null,V=null,W=null,U=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let T=!1,O=0;const S=n.getParameter(n.VERSION);S.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(S)[1]),T=O>=1):S.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(S)[1]),T=O>=2);let I=null,R={};const j=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),ht=new Ze().fromArray(j),Mt=new Ze().fromArray(at);function It(nt,kt,mt,Nt){const Gt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(nt,yt),n.texParameteri(nt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(nt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<mt;re++)nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?n.texImage3D(kt,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,Gt):n.texImage2D(kt+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Gt);return yt}const J={};J[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),r.setFunc(yr),ae(!1),ve(Xd),tt(n.CULL_FACE),de(ki);function tt(nt){c[nt]!==!0&&(n.enable(nt),c[nt]=!0)}function wt(nt){c[nt]!==!1&&(n.disable(nt),c[nt]=!1)}function Vt(nt,kt){return d[nt]!==kt?(n.bindFramebuffer(nt,kt),d[nt]=kt,nt===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=kt),nt===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=kt),!0):!1}function At(nt,kt){let mt=m,Nt=!1;if(nt){mt=f.get(kt),mt===void 0&&(mt=[],f.set(kt,mt));const Gt=nt.textures;if(mt.length!==Gt.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,re=Gt.length;yt<re;yt++)mt[yt]=n.COLOR_ATTACHMENT0+yt;mt.length=Gt.length,Nt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(mt)}function ue(nt){return _!==nt?(n.useProgram(nt),_=nt,!0):!1}const ge={[wo]:n.FUNC_ADD,[vm]:n.FUNC_SUBTRACT,[_m]:n.FUNC_REVERSE_SUBTRACT};ge[xm]=n.MIN,ge[ym]=n.MAX;const se={[Mm]:n.ZERO,[bm]:n.ONE,[Sm]:n.SRC_COLOR,[up]:n.SRC_ALPHA,[Rm]:n.SRC_ALPHA_SATURATE,[Am]:n.DST_COLOR,[Em]:n.DST_ALPHA,[wm]:n.ONE_MINUS_SRC_COLOR,[dp]:n.ONE_MINUS_SRC_ALPHA,[Cm]:n.ONE_MINUS_DST_COLOR,[Tm]:n.ONE_MINUS_DST_ALPHA,[Pm]:n.CONSTANT_COLOR,[Lm]:n.ONE_MINUS_CONSTANT_COLOR,[Dm]:n.CONSTANT_ALPHA,[Im]:n.ONE_MINUS_CONSTANT_ALPHA};function de(nt,kt,mt,Nt,Gt,yt,re,ne,Ne,Ie){if(nt===ki){p===!0&&(wt(n.BLEND),p=!1);return}if(p===!1&&(tt(n.BLEND),p=!0),nt!==gm){if(nt!==g||Ie!==b){if((w!==wo||C!==wo)&&(n.blendEquation(n.FUNC_ADD),w=wo,C=wo),Ie)switch(nt){case hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Va:n.blendFunc(n.ONE,n.ONE);break;case qd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:He("WebGLState: Invalid blending: ",nt);break}else switch(nt){case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Va:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qd:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yd:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",nt);break}P=null,M=null,L=null,z=null,E.set(0,0,0),y=0,g=nt,b=Ie}return}Gt=Gt||kt,yt=yt||mt,re=re||Nt,(kt!==w||Gt!==C)&&(n.blendEquationSeparate(ge[kt],ge[Gt]),w=kt,C=Gt),(mt!==P||Nt!==M||yt!==L||re!==z)&&(n.blendFuncSeparate(se[mt],se[Nt],se[yt],se[re]),P=mt,M=Nt,L=yt,z=re),(ne.equals(E)===!1||Ne!==y)&&(n.blendColor(ne.r,ne.g,ne.b,Ne),E.copy(ne),y=Ne),g=nt,b=!1}function we(nt,kt){nt.side===li?wt(n.CULL_FACE):tt(n.CULL_FACE);let mt=nt.side===Yn;kt&&(mt=!mt),ae(mt),nt.blending===hr&&nt.transparent===!1?de(ki):de(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),r.setFunc(nt.depthFunc),r.setTest(nt.depthTest),r.setMask(nt.depthWrite),o.setMask(nt.colorWrite);const Nt=nt.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),dn(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(nt){B!==nt&&(nt?n.frontFace(n.CW):n.frontFace(n.CCW),B=nt)}function ve(nt){nt!==fm?(tt(n.CULL_FACE),nt!==k&&(nt===Xd?n.cullFace(n.BACK):nt===pm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),k=nt}function Ge(nt){nt!==V&&(T&&n.lineWidth(nt),V=nt)}function dn(nt,kt,mt){nt?(tt(n.POLYGON_OFFSET_FILL),(W!==kt||U!==mt)&&(W=kt,U=mt,r.getReversed()&&(kt=-kt),n.polygonOffset(kt,mt))):wt(n.POLYGON_OFFSET_FILL)}function qe(nt){nt?tt(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function Ye(nt){nt===void 0&&(nt=n.TEXTURE0+H-1),I!==nt&&(n.activeTexture(nt),I=nt)}function et(nt,kt,mt){mt===void 0&&(I===null?mt=n.TEXTURE0+H-1:mt=I);let Nt=R[mt];Nt===void 0&&(Nt={type:void 0,texture:void 0},R[mt]=Nt),(Nt.type!==nt||Nt.texture!==kt)&&(I!==mt&&(n.activeTexture(mt),I=mt),n.bindTexture(nt,kt||J[nt]),Nt.type=nt,Nt.texture=kt)}function De(){const nt=R[I];nt!==void 0&&nt.type!==void 0&&(n.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Ue(){try{n.compressedTexImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function A(){try{n.texSubImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function st(){try{n.texSubImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function pt(){try{n.compressedTexSubImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function Ct(){try{n.texStorage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function Ot(){try{n.texStorage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function ft(){try{n.texImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function vt(){try{n.texImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function Pt(nt){return h[nt]!==void 0?h[nt]:n.getParameter(nt)}function jt(nt,kt){h[nt]!==kt&&(n.pixelStorei(nt,kt),h[nt]=kt)}function Ft(nt){ht.equals(nt)===!1&&(n.scissor(nt.x,nt.y,nt.z,nt.w),ht.copy(nt))}function Lt(nt){Mt.equals(nt)===!1&&(n.viewport(nt.x,nt.y,nt.z,nt.w),Mt.copy(nt))}function te(nt,kt){let mt=u.get(kt);mt===void 0&&(mt=new WeakMap,u.set(kt,mt));let Nt=mt.get(nt);Nt===void 0&&(Nt=n.getUniformBlockIndex(kt,nt.name),mt.set(nt,Nt))}function ee(nt,kt){const Nt=u.get(kt).get(nt);l.get(kt)!==Nt&&(n.uniformBlockBinding(kt,Nt,nt.__bindingPointIndex),l.set(kt,Nt))}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},I=null,R={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,w=null,P=null,M=null,C=null,L=null,z=null,E=new qt(0,0,0),y=0,b=!1,B=null,k=null,V=null,W=null,U=null,ht.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:tt,disable:wt,bindFramebuffer:Vt,drawBuffers:At,useProgram:ue,setBlending:de,setMaterial:we,setFlipSided:ae,setCullFace:ve,setLineWidth:Ge,setPolygonOffset:dn,setScissorTest:qe,activeTexture:Ye,bindTexture:et,unbindTexture:De,compressedTexImage2D:Ue,compressedTexImage3D:X,texImage2D:ft,texImage3D:vt,pixelStorei:jt,getParameter:Pt,updateUBOMapping:te,uniformBlockBinding:ee,texStorage2D:Ct,texStorage3D:Ot,texSubImage2D:A,texSubImage3D:st,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:Ft,viewport:Lt,reset:oe}}function qy(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ie,c=new WeakMap,h=new Set;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(X,A){return m?new OffscreenCanvas(X,A):wr("canvas")}function p(X,A,st){let ct=1;const pt=Ue(X);if((pt.width>st||pt.height>st)&&(ct=st/Math.max(pt.width,pt.height)),ct<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){const Ct=Math.floor(ct*pt.width),Ot=Math.floor(ct*pt.height);d===void 0&&(d=_(Ct,Ot));const ft=A?_(Ct,Ot):d;return ft.width=Ct,ft.height=Ot,ft.getContext("2d").drawImage(X,0,0,Ct,Ot),_e("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Ct+"x"+Ot+")."),ft}else return"data"in X&&_e("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),X;return X}function g(X){return X.generateMipmaps}function w(X){n.generateMipmap(X)}function P(X){return X.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?n.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(X,A,st,ct,pt,Ct=!1){if(X!==null){if(n[X]!==void 0)return n[X];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let Ot;ct&&(Ot=t.get("EXT_texture_norm16"),Ot||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=A;if(A===n.RED&&(st===n.FLOAT&&(ft=n.R32F),st===n.HALF_FLOAT&&(ft=n.R16F),st===n.UNSIGNED_BYTE&&(ft=n.R8),st===n.UNSIGNED_SHORT&&Ot&&(ft=Ot.R16_EXT),st===n.SHORT&&Ot&&(ft=Ot.R16_SNORM_EXT)),A===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.R8UI),st===n.UNSIGNED_SHORT&&(ft=n.R16UI),st===n.UNSIGNED_INT&&(ft=n.R32UI),st===n.BYTE&&(ft=n.R8I),st===n.SHORT&&(ft=n.R16I),st===n.INT&&(ft=n.R32I)),A===n.RG&&(st===n.FLOAT&&(ft=n.RG32F),st===n.HALF_FLOAT&&(ft=n.RG16F),st===n.UNSIGNED_BYTE&&(ft=n.RG8),st===n.UNSIGNED_SHORT&&Ot&&(ft=Ot.RG16_EXT),st===n.SHORT&&Ot&&(ft=Ot.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.RG8UI),st===n.UNSIGNED_SHORT&&(ft=n.RG16UI),st===n.UNSIGNED_INT&&(ft=n.RG32UI),st===n.BYTE&&(ft=n.RG8I),st===n.SHORT&&(ft=n.RG16I),st===n.INT&&(ft=n.RG32I)),A===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.RGB8UI),st===n.UNSIGNED_SHORT&&(ft=n.RGB16UI),st===n.UNSIGNED_INT&&(ft=n.RGB32UI),st===n.BYTE&&(ft=n.RGB8I),st===n.SHORT&&(ft=n.RGB16I),st===n.INT&&(ft=n.RGB32I)),A===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(ft=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(ft=n.RGBA16UI),st===n.UNSIGNED_INT&&(ft=n.RGBA32UI),st===n.BYTE&&(ft=n.RGBA8I),st===n.SHORT&&(ft=n.RGBA16I),st===n.INT&&(ft=n.RGBA32I)),A===n.RGB&&(st===n.UNSIGNED_SHORT&&Ot&&(ft=Ot.RGB16_EXT),st===n.SHORT&&Ot&&(ft=Ot.RGB16_SNORM_EXT),st===n.UNSIGNED_INT_5_9_9_9_REV&&(ft=n.RGB9_E5),st===n.UNSIGNED_INT_10F_11F_11F_REV&&(ft=n.R11F_G11F_B10F)),A===n.RGBA){const vt=Ct?Ya:Be.getTransfer(pt);st===n.FLOAT&&(ft=n.RGBA32F),st===n.HALF_FLOAT&&(ft=n.RGBA16F),st===n.UNSIGNED_BYTE&&(ft=vt===Ve?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT&&Ot&&(ft=Ot.RGBA16_EXT),st===n.SHORT&&Ot&&(ft=Ot.RGBA16_SNORM_EXT),st===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function C(X,A){let st;return X?A===null||A===zi||A===br?st=n.DEPTH24_STENCIL8:A===Ni?st=n.DEPTH32F_STENCIL8:A===Mr&&(st=n.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zi||A===br?st=n.DEPTH_COMPONENT24:A===Ni?st=n.DEPTH_COMPONENT32F:A===Mr&&(st=n.DEPTH_COMPONENT16),st}function L(X,A){return g(X)===!0||X.isFramebufferTexture&&X.minFilter!==Tn&&X.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:X.mipmaps!==void 0&&X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?A.mipmaps.length:1}function z(X){const A=X.target;A.removeEventListener("dispose",z),y(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&h.delete(A)}function E(X){const A=X.target;A.removeEventListener("dispose",E),B(A)}function y(X){const A=i.get(X);if(A.__webglInit===void 0)return;const st=X.source,ct=f.get(st);if(ct){const pt=ct[A.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&b(X),Object.keys(ct).length===0&&f.delete(st)}i.remove(X)}function b(X){const A=i.get(X);n.deleteTexture(A.__webglTexture);const st=X.source,ct=f.get(st);delete ct[A.__cacheKey],r.memory.textures--}function B(X){const A=i.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),i.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(A.__webglFramebuffer[ct]))for(let pt=0;pt<A.__webglFramebuffer[ct].length;pt++)n.deleteFramebuffer(A.__webglFramebuffer[ct][pt]);else n.deleteFramebuffer(A.__webglFramebuffer[ct]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ct])}else{if(Array.isArray(A.__webglFramebuffer))for(let ct=0;ct<A.__webglFramebuffer.length;ct++)n.deleteFramebuffer(A.__webglFramebuffer[ct]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ct=0;ct<A.__webglColorRenderbuffer.length;ct++)A.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ct]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const st=X.textures;for(let ct=0,pt=st.length;ct<pt;ct++){const Ct=i.get(st[ct]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),r.memory.textures--),i.remove(st[ct])}i.remove(X)}let k=0;function V(){k=0}function W(){return k}function U(X){k=X}function H(){const X=k;return X>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,X}function T(X){const A=[];return A.push(X.wrapS),A.push(X.wrapT),A.push(X.wrapR||0),A.push(X.magFilter),A.push(X.minFilter),A.push(X.anisotropy),A.push(X.internalFormat),A.push(X.format),A.push(X.type),A.push(X.generateMipmaps),A.push(X.premultiplyAlpha),A.push(X.flipY),A.push(X.unpackAlignment),A.push(X.colorSpace),A.join()}function O(X,A){const st=i.get(X);if(X.isVideoTexture&&et(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&st.__version!==X.version){const ct=X.image;if(ct===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(st,X,A);return}}else X.isExternalTexture&&(st.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+A)}function S(X,A){const st=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&st.__version!==X.version){wt(st,X,A);return}else X.isExternalTexture&&(st.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+A)}function I(X,A){const st=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&st.__version!==X.version){wt(st,X,A);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+A)}function R(X,A){const st=i.get(X);if(X.isCubeDepthTexture!==!0&&X.version>0&&st.__version!==X.version){Vt(st,X,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+A)}const j={[Wa]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[Gc]:n.MIRRORED_REPEAT},at={[Tn]:n.NEAREST,[Om]:n.NEAREST_MIPMAP_NEAREST,[Br]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Al]:n.LINEAR_MIPMAP_NEAREST,[zs]:n.LINEAR_MIPMAP_LINEAR},ht={[zm]:n.NEVER,[$m]:n.ALWAYS,[Hm]:n.LESS,[ad]:n.LEQUAL,[Gm]:n.EQUAL,[ld]:n.GEQUAL,[Vm]:n.GREATER,[Wm]:n.NOTEQUAL};function Mt(X,A){if(A.type===Ni&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Mn||A.magFilter===Al||A.magFilter===Br||A.magFilter===zs||A.minFilter===Mn||A.minFilter===Al||A.minFilter===Br||A.minFilter===zs)&&_e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(X,n.TEXTURE_WRAP_S,j[A.wrapS]),n.texParameteri(X,n.TEXTURE_WRAP_T,j[A.wrapT]),(X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY)&&n.texParameteri(X,n.TEXTURE_WRAP_R,j[A.wrapR]),n.texParameteri(X,n.TEXTURE_MAG_FILTER,at[A.magFilter]),n.texParameteri(X,n.TEXTURE_MIN_FILTER,at[A.minFilter]),A.compareFunction&&(n.texParameteri(X,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(X,n.TEXTURE_COMPARE_FUNC,ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Tn||A.minFilter!==Br&&A.minFilter!==zs||A.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(X,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function It(X,A){let st=!1;X.__webglInit===void 0&&(X.__webglInit=!0,A.addEventListener("dispose",z));const ct=A.source;let pt=f.get(ct);pt===void 0&&(pt={},f.set(ct,pt));const Ct=T(A);if(Ct!==X.__cacheKey){pt[Ct]===void 0&&(pt[Ct]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,st=!0),pt[Ct].usedTimes++;const Ot=pt[X.__cacheKey];Ot!==void 0&&(pt[X.__cacheKey].usedTimes--,Ot.usedTimes===0&&b(A)),X.__cacheKey=Ct,X.__webglTexture=pt[Ct].texture}return st}function J(X,A,st){return Math.floor(Math.floor(X/st)/A)}function tt(X,A,st,ct){const Ct=X.updateRanges;if(Ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,st,ct,A.data);else{Ct.sort((jt,Ft)=>jt.start-Ft.start);let Ot=0;for(let jt=1;jt<Ct.length;jt++){const Ft=Ct[Ot],Lt=Ct[jt],te=Ft.start+Ft.count,ee=J(Lt.start,A.width,4),oe=J(Ft.start,A.width,4);Lt.start<=te+1&&ee===oe&&J(Lt.start+Lt.count-1,A.width,4)===ee?Ft.count=Math.max(Ft.count,Lt.start+Lt.count-Ft.start):(++Ot,Ct[Ot]=Lt)}Ct.length=Ot+1;const ft=e.getParameter(n.UNPACK_ROW_LENGTH),vt=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let jt=0,Ft=Ct.length;jt<Ft;jt++){const Lt=Ct[jt],te=Math.floor(Lt.start/4),ee=Math.ceil(Lt.count/4),oe=te%A.width,nt=Math.floor(te/A.width),kt=ee,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),e.pixelStorei(n.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(n.TEXTURE_2D,0,oe,nt,kt,mt,st,ct,A.data)}X.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ft),e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function wt(X,A,st){let ct=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ct=n.TEXTURE_3D);const pt=It(X,A),Ct=A.source;e.bindTexture(ct,X.__webglTexture,n.TEXTURE0+st);const Ot=i.get(Ct);if(Ct.version!==Ot.__version||pt===!0){if(e.activeTexture(n.TEXTURE0+st),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const mt=Be.getPrimaries(Be.workingColorSpace),Nt=A.colorSpace===Ss?null:Be.getPrimaries(A.colorSpace),Gt=A.colorSpace===Ss||mt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let vt=p(A.image,!1,s.maxTextureSize);vt=De(A,vt);const Pt=o.convert(A.format,A.colorSpace),jt=o.convert(A.type);let Ft=M(A.internalFormat,Pt,jt,A.normalized,A.colorSpace,A.isVideoTexture);Mt(ct,A);let Lt;const te=A.mipmaps,ee=A.isVideoTexture!==!0,oe=Ot.__version===void 0||pt===!0,nt=Ct.dataReady,kt=L(A,vt);if(A.isDepthTexture)Ft=C(A.format===Hs,A.type),oe&&(ee?e.texStorage2D(n.TEXTURE_2D,1,Ft,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,vt.width,vt.height,0,Pt,jt,null));else if(A.isDataTexture)if(te.length>0){ee&&oe&&e.texStorage2D(n.TEXTURE_2D,kt,Ft,te[0].width,te[0].height);for(let mt=0,Nt=te.length;mt<Nt;mt++)Lt=te[mt],ee?nt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Lt.width,Lt.height,Pt,jt,Lt.data):e.texImage2D(n.TEXTURE_2D,mt,Ft,Lt.width,Lt.height,0,Pt,jt,Lt.data);A.generateMipmaps=!1}else ee?(oe&&e.texStorage2D(n.TEXTURE_2D,kt,Ft,vt.width,vt.height),nt&&tt(A,vt,Pt,jt)):e.texImage2D(n.TEXTURE_2D,0,Ft,vt.width,vt.height,0,Pt,jt,vt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ee&&oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,Ft,te[0].width,te[0].height,vt.depth);for(let mt=0,Nt=te.length;mt<Nt;mt++)if(Lt=te[mt],A.format!==yi)if(Pt!==null)if(ee){if(nt)if(A.layerUpdates.size>0){const Gt=Rh(Lt.width,Lt.height,A.format,A.type);for(const yt of A.layerUpdates){const re=Lt.data.subarray(yt*Gt/Lt.data.BYTES_PER_ELEMENT,(yt+1)*Gt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,yt,Lt.width,Lt.height,1,Pt,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Lt.width,Lt.height,vt.depth,Pt,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,Ft,Lt.width,Lt.height,vt.depth,0,Lt.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Lt.width,Lt.height,vt.depth,Pt,jt,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,Ft,Lt.width,Lt.height,vt.depth,0,Pt,jt,Lt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ee&&oe&&e.texStorage2D(n.TEXTURE_2D,kt,Ft,te[0].width,te[0].height);for(let mt=0,Nt=te.length;mt<Nt;mt++)Lt=te[mt],A.format!==yi?Pt!==null?ee?nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,Ft,Lt.width,Lt.height,0,Lt.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?nt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Lt.width,Lt.height,Pt,jt,Lt.data):e.texImage2D(n.TEXTURE_2D,mt,Ft,Lt.width,Lt.height,0,Pt,jt,Lt.data)}else if(A.isDataArrayTexture)if(ee){if(oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,Ft,vt.width,vt.height,vt.depth),nt)if(A.layerUpdates.size>0){const mt=Rh(vt.width,vt.height,A.format,A.type);for(const Nt of A.layerUpdates){const Gt=vt.data.subarray(Nt*mt/vt.data.BYTES_PER_ELEMENT,(Nt+1)*mt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Nt,vt.width,vt.height,1,Pt,jt,Gt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Pt,jt,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,vt.width,vt.height,vt.depth,0,Pt,jt,vt.data);else if(A.isData3DTexture)ee?(oe&&e.texStorage3D(n.TEXTURE_3D,kt,Ft,vt.width,vt.height,vt.depth),nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Pt,jt,vt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,vt.width,vt.height,vt.depth,0,Pt,jt,vt.data);else if(A.isFramebufferTexture){if(oe)if(ee)e.texStorage2D(n.TEXTURE_2D,kt,Ft,vt.width,vt.height);else{let mt=vt.width,Nt=vt.height;for(let Gt=0;Gt<kt;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,Ft,mt,Nt,0,Pt,jt,null),mt>>=1,Nt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const mt=n.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),vt.parentNode!==mt){mt.appendChild(vt),h.add(A),mt.onpaint=Nt=>{const Gt=Nt.changedElements;for(const yt of h)Gt.includes(yt.image)&&(yt.needsUpdate=!0)},mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,vt);else{const Gt=n.RGBA,yt=n.RGBA,re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Gt,yt,re,vt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ee&&oe){const mt=Ue(te[0]);e.texStorage2D(n.TEXTURE_2D,kt,Ft,mt.width,mt.height)}for(let mt=0,Nt=te.length;mt<Nt;mt++)Lt=te[mt],ee?nt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Pt,jt,Lt):e.texImage2D(n.TEXTURE_2D,mt,Ft,Pt,jt,Lt);A.generateMipmaps=!1}else if(ee){if(oe){const mt=Ue(vt);e.texStorage2D(n.TEXTURE_2D,kt,Ft,mt.width,mt.height)}nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,jt,vt)}else e.texImage2D(n.TEXTURE_2D,0,Ft,Pt,jt,vt);g(A)&&w(ct),Ot.__version=Ct.version,A.onUpdate&&A.onUpdate(A)}X.__version=A.version}function Vt(X,A,st){if(A.image.length!==6)return;const ct=It(X,A),pt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+st);const Ct=i.get(pt);if(pt.version!==Ct.__version||ct===!0){e.activeTexture(n.TEXTURE0+st);const Ot=Be.getPrimaries(Be.workingColorSpace),ft=A.colorSpace===Ss?null:Be.getPrimaries(A.colorSpace),vt=A.colorSpace===Ss||Ot===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Pt=A.isCompressedTexture||A.image[0].isCompressedTexture,jt=A.image[0]&&A.image[0].isDataTexture,Ft=[];for(let yt=0;yt<6;yt++)!Pt&&!jt?Ft[yt]=p(A.image[yt],!0,s.maxCubemapSize):Ft[yt]=jt?A.image[yt].image:A.image[yt],Ft[yt]=De(A,Ft[yt]);const Lt=Ft[0],te=o.convert(A.format,A.colorSpace),ee=o.convert(A.type),oe=M(A.internalFormat,te,ee,A.normalized,A.colorSpace),nt=A.isVideoTexture!==!0,kt=Ct.__version===void 0||ct===!0,mt=pt.dataReady;let Nt=L(A,Lt);Mt(n.TEXTURE_CUBE_MAP,A);let Gt;if(Pt){nt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,oe,Lt.width,Lt.height);for(let yt=0;yt<6;yt++){Gt=Ft[yt].mipmaps;for(let re=0;re<Gt.length;re++){const ne=Gt[re];A.format!==yi?te!==null?nt?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,0,0,ne.width,ne.height,te,ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,oe,ne.width,ne.height,0,ne.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,0,0,ne.width,ne.height,te,ee,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re,oe,ne.width,ne.height,0,te,ee,ne.data)}}}else{if(Gt=A.mipmaps,nt&&kt){Gt.length>0&&Nt++;const yt=Ue(Ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,oe,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(jt){nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Ft[yt].width,Ft[yt].height,te,ee,Ft[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,oe,Ft[yt].width,Ft[yt].height,0,te,ee,Ft[yt].data);for(let re=0;re<Gt.length;re++){const Ne=Gt[re].image[yt].image;nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,0,0,Ne.width,Ne.height,te,ee,Ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,oe,Ne.width,Ne.height,0,te,ee,Ne.data)}}else{nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,te,ee,Ft[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,oe,te,ee,Ft[yt]);for(let re=0;re<Gt.length;re++){const ne=Gt[re];nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,0,0,te,ee,ne.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,re+1,oe,te,ee,ne.image[yt])}}}g(A)&&w(n.TEXTURE_CUBE_MAP),Ct.__version=pt.version,A.onUpdate&&A.onUpdate(A)}X.__version=A.version}function At(X,A,st,ct,pt,Ct){const Ot=o.convert(st.format,st.colorSpace),ft=o.convert(st.type),vt=M(st.internalFormat,Ot,ft,st.normalized,st.colorSpace),Pt=i.get(A),jt=i.get(st);if(jt.__renderTarget=A,!Pt.__hasExternalTextures){const Ft=Math.max(1,A.width>>Ct),Lt=Math.max(1,A.height>>Ct);pt===n.TEXTURE_3D||pt===n.TEXTURE_2D_ARRAY?e.texImage3D(pt,Ct,vt,Ft,Lt,A.depth,0,Ot,ft,null):e.texImage2D(pt,Ct,vt,Ft,Lt,0,Ot,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,X),Ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,pt,jt.__webglTexture,0,qe(A)):(pt===n.TEXTURE_2D||pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,pt,jt.__webglTexture,Ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(X,A,st){if(n.bindRenderbuffer(n.RENDERBUFFER,X),A.depthBuffer){const ct=A.depthTexture,pt=ct&&ct.isDepthTexture?ct.type:null,Ct=C(A.stencilBuffer,pt),Ot=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe(A),Ct,A.width,A.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe(A),Ct,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,X)}else{const ct=A.textures;for(let pt=0;pt<ct.length;pt++){const Ct=ct[pt],Ot=o.convert(Ct.format,Ct.colorSpace),ft=o.convert(Ct.type),vt=M(Ct.internalFormat,Ot,ft,Ct.normalized,Ct.colorSpace);Ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe(A),vt,A.width,A.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe(A),vt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,vt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(X,A,st){const ct=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,X),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pt=i.get(A.depthTexture);if(pt.__renderTarget=A,(!pt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ct){if(pt.__webglInit===void 0&&(pt.__webglInit=!0,A.depthTexture.addEventListener("dispose",z)),pt.__webglTexture===void 0){pt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,A.depthTexture);const Pt=o.convert(A.depthTexture.format),jt=o.convert(A.depthTexture.type);let Ft;A.depthTexture.format===rs?Ft=n.DEPTH_COMPONENT24:A.depthTexture.format===Hs&&(Ft=n.DEPTH24_STENCIL8);for(let Lt=0;Lt<6;Lt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Ft,A.width,A.height,0,Pt,jt,null)}}else O(A.depthTexture,0);const Ct=pt.__webglTexture,Ot=qe(A),ft=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+st:n.TEXTURE_2D,vt=A.depthTexture.format===Hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===rs)Ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,ft,Ct,0,Ot):n.framebufferTexture2D(n.FRAMEBUFFER,vt,ft,Ct,0);else if(A.depthTexture.format===Hs)Ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,ft,Ct,0,Ot):n.framebufferTexture2D(n.FRAMEBUFFER,vt,ft,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(X){const A=i.get(X),st=X.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==X.depthTexture){const ct=X.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ct){const pt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ct.removeEventListener("dispose",pt)};ct.addEventListener("dispose",pt),A.__depthDisposeCallback=pt}A.__boundDepthTexture=ct}if(X.depthTexture&&!A.__autoAllocateDepthBuffer)if(st)for(let ct=0;ct<6;ct++)ge(A.__webglFramebuffer[ct],X,ct);else{const ct=X.texture.mipmaps;ct&&ct.length>0?ge(A.__webglFramebuffer[0],X,0):ge(A.__webglFramebuffer,X,0)}else if(st){A.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ct]),A.__webglDepthbuffer[ct]===void 0)A.__webglDepthbuffer[ct]=n.createRenderbuffer(),ue(A.__webglDepthbuffer[ct],X,!1);else{const pt=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=A.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,Ct)}}else{const ct=X.texture.mipmaps;if(ct&&ct.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ue(A.__webglDepthbuffer,X,!1);else{const pt=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,Ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(X,A,st){const ct=i.get(X);A!==void 0&&At(ct.__webglFramebuffer,X,X.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&se(X)}function we(X){const A=X.texture,st=i.get(X),ct=i.get(A);X.addEventListener("dispose",E);const pt=X.textures,Ct=X.isWebGLCubeRenderTarget===!0,Ot=pt.length>1;if(Ot||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=A.version,r.memory.textures++),Ct){st.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0){st.__webglFramebuffer[ft]=[];for(let vt=0;vt<A.mipmaps.length;vt++)st.__webglFramebuffer[ft][vt]=n.createFramebuffer()}else st.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){st.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)st.__webglFramebuffer[ft]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let ft=0,vt=pt.length;ft<vt;ft++){const Pt=i.get(pt[ft]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),r.memory.textures++)}if(X.samples>0&&Ye(X)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let ft=0;ft<pt.length;ft++){const vt=pt[ft];st.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[ft]);const Pt=o.convert(vt.format,vt.colorSpace),jt=o.convert(vt.type),Ft=M(vt.internalFormat,Pt,jt,vt.normalized,vt.colorSpace,X.isXRRenderTarget===!0),Lt=qe(X);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Ft,X.width,X.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,st.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),X.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(st.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)At(st.__webglFramebuffer[ft][vt],X,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,vt);else At(st.__webglFramebuffer[ft],X,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(A)&&w(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let ft=0,vt=pt.length;ft<vt;ft++){const Pt=pt[ft],jt=i.get(Pt);let Ft=n.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(Ft=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ft,jt.__webglTexture),Mt(Ft,Pt),At(st.__webglFramebuffer,X,Pt,n.COLOR_ATTACHMENT0+ft,Ft,0),g(Pt)&&w(Ft)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(ft=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,ct.__webglTexture),Mt(ft,A),A.mipmaps&&A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)At(st.__webglFramebuffer[vt],X,A,n.COLOR_ATTACHMENT0,ft,vt);else At(st.__webglFramebuffer,X,A,n.COLOR_ATTACHMENT0,ft,0);g(A)&&w(ft),e.unbindTexture()}X.depthBuffer&&se(X)}function ae(X){const A=X.textures;for(let st=0,ct=A.length;st<ct;st++){const pt=A[st];if(g(pt)){const Ct=P(X),Ot=i.get(pt).__webglTexture;e.bindTexture(Ct,Ot),w(Ct),e.unbindTexture()}}}const ve=[],Ge=[];function dn(X){if(X.samples>0){if(Ye(X)===!1){const A=X.textures,st=X.width,ct=X.height;let pt=n.COLOR_BUFFER_BIT;const Ct=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(X),ft=A.length>1;if(ft)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const vt=X.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(pt|=n.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(pt|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Pt]);const jt=i.get(A[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,jt,0)}n.blitFramebuffer(0,0,st,ct,0,0,st,ct,pt,n.NEAREST),l===!0&&(ve.length=0,Ge.length=0,ve.push(n.COLOR_ATTACHMENT0+Pt),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&(ve.push(Ct),Ge.push(Ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Pt]);const jt=i.get(A[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&l){const A=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function qe(X){return Math.min(s.maxSamples,X.samples)}function Ye(X){const A=i.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function et(X){const A=r.render.frame;c.get(X)!==A&&(c.set(X,A),X.update())}function De(X,A){const st=X.colorSpace,ct=X.format,pt=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||st!==qa&&st!==Ss&&(Be.getTransfer(st)===Ve?(ct!==yi||pt!==ni)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",st)),A}function Ue(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(u.width=X.naturalWidth||X.width,u.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(u.width=X.displayWidth,u.height=X.displayHeight):(u.width=X.width,u.height=X.height),u}this.allocateTextureUnit=H,this.resetTextureUnits=V,this.getTextureUnits=W,this.setTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=S,this.setTexture3D=I,this.setTextureCube=R,this.rebindTextures=de,this.setupRenderTarget=we,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Ye,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Yy(n,t){function e(i,s=Ss){let o;const r=Be.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===nd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===id)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pp)return n.BYTE;if(i===mp)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===ed)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===_p)return n.ALPHA;if(i===xp)return n.RGB;if(i===yi)return n.RGBA;if(i===rs)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===yp)return n.RED;if(i===sd)return n.RED_INTEGER;if(i===$s)return n.RG;if(i===od)return n.RG_INTEGER;if(i===rd)return n.RGBA_INTEGER;if(i===Ia||i===Ua||i===Na||i===Oa)if(r===Ve)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ia)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ia)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vc||i===Wc||i===$c||i===Xc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Vc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$c)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qc||i===Yc||i===Kc||i===Zc||i===Jc||i===$a||i===jc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===qc||i===Yc)return r===Ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Kc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zc)return o.COMPRESSED_R11_EAC;if(i===Jc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===$a)return o.COMPRESSED_RG11_EAC;if(i===jc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qc||i===tu||i===eu||i===nu||i===iu||i===su||i===ou||i===ru||i===au||i===lu||i===cu||i===uu||i===du||i===hu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Qc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tu)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eu)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nu)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===iu)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===su)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ou)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ru)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===au)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lu)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cu)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uu)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===du)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hu)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fu||i===pu||i===mu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===fu)return r===Ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gu||i===vu||i===Xa||i===_u)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===gu)return o.COMPRESSED_RED_RGTC1_EXT;if(i===vu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_u)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zy=`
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

}`;class Jy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Lp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new pn({vertexShader:Ky,fragmentShader:Zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jy extends Zs{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",p=new Jy,g={},w=e.getContextAttributes();let P=null,M=null;const C=[],L=[],z=new ie;let E=null,y=null;const b=new Xn;b.viewport=new Ze;const B=new Xn;B.viewport=new Ze;const k=[b,B],V=new tv;let W=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=C[J];return tt===void 0&&(tt=new Ul,C[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=C[J];return tt===void 0&&(tt=new Ul,C[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=C[J];return tt===void 0&&(tt=new Ul,C[J]=tt),tt.getHandSpace()};function H(J){const tt=L.indexOf(J.inputSource);if(tt===-1)return;const wt=C[tt];wt!==void 0&&(wt.update(J.inputSource,J.frame,u||r),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function T(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",O);for(let J=0;J<C.length;J++){const tt=L[J];tt!==null&&(L[J]=null,C[J].disconnect(tt))}W=null,U=null,p.reset();for(const J in g)delete g[J];if(t.setRenderTarget(P),f=null,d=null,h=null,s=null,M=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(z.width,z.height,!1),y!==null){const J=y.camera;J.fov=y.fov,J.zoom=y.zoom,J.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",T),s.addEventListener("inputsourceschange",O),w.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(z),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Vt=null,At=null;w.depth&&(At=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=w.stencil?Hs:rs,Vt=w.stencil?br:zi);const ue={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Cn(d.textureWidth,d.textureHeight,{format:yi,type:ni,depthTexture:new Er(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const wt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Cn(f.framebufferWidth,f.framebufferHeight,{format:yi,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(J){for(let tt=0;tt<J.removed.length;tt++){const wt=J.removed[tt],Vt=L.indexOf(wt);Vt>=0&&(L[Vt]=null,C[Vt].disconnect(wt))}for(let tt=0;tt<J.added.length;tt++){const wt=J.added[tt];let Vt=L.indexOf(wt);if(Vt===-1){for(let ue=0;ue<C.length;ue++)if(ue>=L.length){L.push(wt),Vt=ue;break}else if(L[ue]===null){L[ue]=wt,Vt=ue;break}if(Vt===-1)break}const At=C[Vt];At&&At.connect(wt)}}const S=new K,I=new K;function R(J,tt,wt){S.setFromMatrixPosition(tt.matrixWorld),I.setFromMatrixPosition(wt.matrixWorld);const Vt=S.distanceTo(I),At=tt.projectionMatrix.elements,ue=wt.projectionMatrix.elements,ge=At[14]/(At[10]-1),se=At[14]/(At[10]+1),de=(At[9]+1)/At[5],we=(At[9]-1)/At[5],ae=(At[8]-1)/At[0],ve=(ue[8]+1)/ue[0],Ge=ge*ae,dn=ge*ve,qe=Vt/(-ae+ve),Ye=qe*-ae;if(tt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ye),J.translateZ(qe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),At[10]===-1)J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const et=ge+qe,De=se+qe,Ue=Ge-Ye,X=dn+(Vt-Ye),A=de*se/De*et,st=we*se/De*et;J.projectionMatrix.makePerspective(Ue,X,A,st,et,De),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function j(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let tt=J.near,wt=J.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),V.near=B.near=b.near=tt,V.far=B.far=b.far=wt,(W!==V.near||U!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),W=V.near,U=V.far),V.layers.mask=J.layers.mask|6,b.layers.mask=V.layers.mask&-5,B.layers.mask=V.layers.mask&-3;const Vt=J.parent,At=V.cameras;j(V,Vt);for(let ue=0;ue<At.length;ue++)j(At[ue],Vt);At.length===2?R(V,b,B):V.projectionMatrix.copy(b.projectionMatrix),y===null&&J.isPerspectiveCamera&&(y={camera:J,fov:J.fov,zoom:J.zoom}),at(J,V,Vt)};function at(J,tt,wt){wt===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Lo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(J){return g[J]};let ht=null;function Mt(J,tt){if(c=tt.getViewerPose(u||r),m=tt,c!==null){const wt=c.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Vt=!1;wt.length!==V.cameras.length&&(V.cameras.length=0,Vt=!0);for(let se=0;se<wt.length;se++){const de=wt[se];let we=null;if(f!==null)we=f.getViewport(de);else{const ve=h.getViewSubImage(d,de);we=ve.viewport,se===0&&(t.setRenderTargetTextures(M,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(M))}let ae=k[se];ae===void 0&&(ae=new Xn,ae.layers.enable(se),ae.viewport=new Ze,k[se]=ae),ae.matrix.fromArray(de.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(de.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(we.x,we.y,we.width,we.height),se===0&&(V.matrix.copy(ae.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Vt===!0&&V.cameras.push(ae)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const se=h.getDepthInformation(wt[0]);se&&se.isValid&&se.texture&&p.init(se,s.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let se=0;se<wt.length;se++){const de=wt[se].camera;if(de){let we=g[de];we||(we=new Lp,g[de]=we);const ae=h.getCameraImage(de);we.sourceTexture=ae}}}}for(let wt=0;wt<C.length;wt++){const Vt=L[wt],At=C[wt];Vt!==null&&At!==void 0&&At.update(Vt,tt,u||r)}ht&&ht(J,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}const It=new Fp;It.setAnimationLoop(Mt),this.setAnimationLoop=function(J){ht=J},this.dispose=function(){}}}const Qy=new Je,Wp=new Te;Wp.set(-1,0,0,0,1,0,0,0,1);function tM(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Dp(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,w,P,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(p,g):g.isMeshLambertMaterial?(o(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(p,g),h(p,g)):g.isMeshPhongMaterial?(o(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(o(p,g),m(p,g)):g.isMeshDepthMaterial?o(p,g):g.isMeshDistanceMaterial?(o(p,g),_(p,g)):g.isMeshNormalMaterial?o(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,w,P):g.isSpriteMaterial?u(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Yn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Yn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const w=t.get(g),P=w.envMap,M=w.envMapRotation;P&&(p.envMap.value=P,p.envMapRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,w,P){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=P*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,w){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const w=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,C){const L=C.program;i.uniformBlockBinding(M,L)}function u(M,C){let L=s[M.id];L===void 0&&(p(M),L=c(M),s[M.id]=L,M.addEventListener("dispose",w));const z=C.program;i.updateUBOMapping(M,z);const E=t.render.frame;o[M.id]!==E&&(d(M),o[M.id]=E)}function c(M){const C=h();M.__bindingPointIndex=C;const L=n.createBuffer(),z=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,L),n.bufferData(n.UNIFORM_BUFFER,z,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,L),L}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return He("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const C=s[M.id],L=M.uniforms,z=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let E=0,y=L.length;E<y;E++){const b=L[E];if(Array.isArray(b))for(let B=0,k=b.length;B<k;B++)f(b[B],E,B,z);else f(b,E,0,z)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,C,L,z){if(_(M,C,L,z)===!0){const E=M.__offset,y=M.value;if(Array.isArray(y)){let b=0;for(let B=0;B<y.length;B++){const k=y[B],V=g(k);m(k,M.__data,b),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(b+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function m(M,C,L){typeof M=="number"||typeof M=="boolean"?C[0]=M:M.isMatrix3?(C[0]=M.elements[0],C[1]=M.elements[1],C[2]=M.elements[2],C[3]=0,C[4]=M.elements[3],C[5]=M.elements[4],C[6]=M.elements[5],C[7]=0,C[8]=M.elements[6],C[9]=M.elements[7],C[10]=M.elements[8],C[11]=0):ArrayBuffer.isView(M)?C.set(new M.constructor(M.buffer,M.byteOffset,C.length)):M.toArray(C,L)}function _(M,C,L,z){const E=M.value,y=C+"_"+L;if(z[y]===void 0)return typeof E=="number"||typeof E=="boolean"?z[y]=E:ArrayBuffer.isView(E)?z[y]=E.slice():z[y]=E.clone(),!0;{const b=z[y];if(typeof E=="number"||typeof E=="boolean"){if(b!==E)return z[y]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(b.equals(E)===!1)return b.copy(E),!0}}return!1}function p(M){const C=M.uniforms;let L=0;const z=16;for(let y=0,b=C.length;y<b;y++){const B=Array.isArray(C[y])?C[y]:[C[y]];for(let k=0,V=B.length;k<V;k++){const W=B[k],U=Array.isArray(W.value)?W.value:[W.value];for(let H=0,T=U.length;H<T;H++){const O=U[H],S=g(O),I=L%z,R=I%S.boundary,j=I+R;L+=R,j!==0&&z-j<S.storage&&(L+=z-j),W.__data=new Float32Array(S.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=L,L+=S.storage}}}const E=L%z;return E>0&&(L+=z-E),M.__size=L,M.__cache={},this}function g(M){const C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=48,C.storage=48):M.isMatrix4?(C.boundary=64,C.storage=64):M.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(C.boundary=16,C.storage=M.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",M),C}function w(M){const C=M.target;C.removeEventListener("dispose",w);const L=r.indexOf(C.__bindingPointIndex);r.splice(L,1),n.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function P(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:u,dispose:P}}const nM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ci=null;function iM(){return Ci===null&&(Ci=new Ig(nM,16,16,$s,Nn),Ci.name="DFG_LUT",Ci.minFilter=Mn,Ci.magFilter=Mn,Ci.wrapS=es,Ci.wrapT=es,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}class sM{constructor(t={}){const{canvas:e=qm(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ni}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const _=f,p=new Set([rd,od,sd]),g=new Set([ni,zi,Mr,br,nd,id]),w=new Uint32Array(4),P=new Int32Array(4),M=new K;let C=null,L=null;const z=[],E=[];let y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let B=!1,k=null,V=null,W=null,U=null;this._outputColorSpace=an;let H=0,T=0,O=null,S=-1,I=null;const R=new Ze,j=new Ze;let at=null;const ht=new qt(0);let Mt=0,It=e.width,J=e.height,tt=1,wt=null,Vt=null;const At=new Ze(0,0,It,J),ue=new Ze(0,0,It,J);let ge=!1;const se=new fd;let de=!1,we=!1;const ae=new Je,ve=new K,Ge=new Ze,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Ye(){return O===null?tt:1}let et=i;function De(x,N){return e.getContext(x,N)}let Ue,X,A,st,ct,pt,Ct,Ot,ft,vt,Pt,jt,Ft,Lt,te,ee,oe,nt,kt,mt,Nt,Gt,yt;try{const x={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yu}`),e.addEventListener("webglcontextlost",Ne,!1),e.addEventListener("webglcontextrestored",Ie,!1),e.addEventListener("webglcontextcreationerror",Qe,!1),et===null){const N="webgl2";if(et=De(N,x),et===null)throw De(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(x){throw e.removeEventListener("webglcontextlost",Ne,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",Qe,!1),He("WebGLRenderer: "+x.message),x}function re(){Ue=new ix(et),Ue.init(),Nt=new Yy(et,Ue),X=new q1(et,Ue,t,Nt),A=new Xy(et,Ue),X.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),V=et.createFramebuffer(),W=et.createFramebuffer(),U=et.createFramebuffer(),st=new rx(et),ct=new Dy,pt=new qy(et,Ue,A,ct,X,Nt,st),Ct=new nx(b),Ot=new lv(et),Gt=new $1(et,Ot),ft=new sx(et,Ot,st,Gt),vt=new lx(et,ft,Ot,Gt,st),nt=new ax(et,X,pt),te=new Y1(ct),Pt=new Ly(b,Ct,Ue,X,Gt,te),jt=new tM(b,ct),Ft=new Uy,Lt=new zy(Ue),oe=new W1(b,Ct,A,vt,m,l),ee=new $y(b,vt,X),yt=new eM(et,st,X,A),kt=new X1(et,Ue,st),mt=new ox(et,Ue,st),st.programs=Pt.programs,b.capabilities=X,b.extensions=Ue,b.properties=ct,b.renderLists=Ft,b.shadowMap=ee,b.state=A,b.info=st}_!==ni&&(y=new ux(_,e.width,e.height,a,s,o));const ne=new jy(b,et);this.xr=ne,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){const x=Ue.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Ue.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(x){x!==void 0&&(tt=x,this.setSize(It,J,!1))},this.getSize=function(x){return x.set(It,J)},this.setSize=function(x,N,$=!0){if(ne.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}It=x,J=N,e.width=Math.floor(x*tt),e.height=Math.floor(N*tt),$===!0&&(e.style.width=x+"px",e.style.height=N+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,x,N)},this.getDrawingBufferSize=function(x){return x.set(It*tt,J*tt).floor()},this.setDrawingBufferSize=function(x,N,$){It=x,J=N,tt=$,e.width=Math.floor(x*$),e.height=Math.floor(N*$),this.setViewport(0,0,x,N)},this.setEffects=function(x){if(_===ni){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let N=0;N<x.length;N++)if(x[N].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(R)},this.getViewport=function(x){return x.copy(At)},this.setViewport=function(x,N,$,q){x.isVector4?At.set(x.x,x.y,x.z,x.w):At.set(x,N,$,q),A.viewport(R.copy(At).multiplyScalar(tt).round())},this.getScissor=function(x){return x.copy(ue)},this.setScissor=function(x,N,$,q){x.isVector4?ue.set(x.x,x.y,x.z,x.w):ue.set(x,N,$,q),A.scissor(j.copy(ue).multiplyScalar(tt).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(x){A.setScissorTest(ge=x)},this.setOpaqueSort=function(x){wt=x},this.setTransparentSort=function(x){Vt=x},this.getClearColor=function(x){return x.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(x=!0,N=!0,$=!0){let q=0;if(x){let Y=!1;if(O!==null){const rt=O.texture.format;Y=p.has(rt)}if(Y){const rt=O.texture.type,ut=g.has(rt),lt=oe.getClearColor(),gt=oe.getClearAlpha(),_t=lt.r,Tt=lt.g,Wt=lt.b;ut?(w[0]=_t,w[1]=Tt,w[2]=Wt,w[3]=gt,et.clearBufferuiv(et.COLOR,0,w)):(P[0]=_t,P[1]=Tt,P[2]=Wt,P[3]=gt,et.clearBufferiv(et.COLOR,0,P))}else q|=et.COLOR_BUFFER_BIT}N&&(q|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&et.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),k=x},this.dispose=function(){e.removeEventListener("webglcontextlost",Ne,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",Qe,!1),oe.dispose(),Ft.dispose(),Lt.dispose(),ct.dispose(),Ct.dispose(),vt.dispose(),Gt.dispose(),yt.dispose(),Pt.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Gi),ne.removeEventListener("sessionend",hi),Kn.stop()};function Ne(x){x.preventDefault(),Ka("WebGLRenderer: Context Lost."),B=!0}function Ie(){Ka("WebGLRenderer: Context Restored."),B=!1;const x=st.autoReset,N=ee.enabled,$=ee.autoUpdate,q=ee.needsUpdate,Y=ee.type;re(),st.autoReset=x,ee.enabled=N,ee.autoUpdate=$,ee.needsUpdate=q,ee.type=Y}function Qe(x){He("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function on(x){const N=x.target;N.removeEventListener("dispose",on),ii(N)}function ii(x){Si(x),ct.remove(x)}function Si(x){const N=ct.get(x).programs;N!==void 0&&(N.forEach(function($){Pt.releaseProgram($)}),x.isShaderMaterial&&Pt.releaseShaderCache(x))}this.renderBufferDirect=function(x,N,$,q,Y,rt){N===null&&(N=dn);const ut=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,lt=Ps(x,N,$,q,Y);A.setMaterial(q,ut);let gt=$.index,_t=1;if(q.wireframe===!0){if(gt=ft.getWireframeAttribute($),gt===void 0)return;_t=2}const Tt=$.drawRange,Wt=$.attributes.position;let Et=Tt.start*_t,le=(Tt.start+Tt.count)*_t;rt!==null&&(Et=Math.max(Et,rt.start*_t),le=Math.min(le,(rt.start+rt.count)*_t)),gt!==null?(Et=Math.max(Et,0),le=Math.min(le,gt.count)):Wt!=null&&(Et=Math.max(Et,0),le=Math.min(le,Wt.count));const Ee=le-Et;if(Ee<0||Ee===1/0)return;Gt.setup(Y,q,lt,$,gt);let pe,xe=kt;if(gt!==null&&(pe=Ot.get(gt),xe=mt,xe.setIndex(pe)),Y.isMesh)q.wireframe===!0?(A.setLineWidth(q.wireframeLinewidth*Ye()),xe.setMode(et.LINES)):xe.setMode(et.TRIANGLES);else if(Y.isLine){let Ut=q.linewidth;Ut===void 0&&(Ut=1),A.setLineWidth(Ut*Ye()),Y.isLineSegments?xe.setMode(et.LINES):Y.isLineLoop?xe.setMode(et.LINE_LOOP):xe.setMode(et.LINE_STRIP)}else Y.isPoints?xe.setMode(et.POINTS):Y.isSprite&&xe.setMode(et.TRIANGLES);if(Y.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))xe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ut=Y._multiDrawStarts,Rt=Y._multiDrawCounts,he=Y._multiDrawCount,$t=gt?Ot.get(gt).bytesPerElement:1,Qt=ct.get(q).currentProgram.getUniforms();for(let Ae=0;Ae<he;Ae++)Qt.setValue(et,"_gl_DrawID",Ae),xe.render(Ut[Ae]/$t,Rt[Ae])}else if(Y.isInstancedMesh)xe.renderInstances(Et,Ee,Y.count);else if($.isInstancedBufferGeometry){const Ut=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Rt=Math.min($.instanceCount,Ut);xe.renderInstances(Et,Ee,Rt)}else xe.render(Et,Ee)};function cs(x,N,$,q){k!==null&&x.isNodeMaterial&&k.setObject(q,x),de===!0&&te.setState(x,$,!1),x.transparent===!0&&x.side===li&&x.forceSinglePass===!1?(x.side=Yn,x.needsUpdate=!0,hs(x,N,q),x.side=Vs,x.needsUpdate=!0,hs(x,N,q),x.side=li):hs(x,N,q)}this.compile=function(x,N,$=null){$===null&&($=x),k!==null&&k.renderStart(x,N,$),L=Lt.get($),L.init(N),E.push(L),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(L.pushLight(Y),Y.castShadow&&L.pushShadow(Y))}),x!==$&&x.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(L.pushLight(Y),Y.castShadow&&L.pushShadow(Y))}),L.setupLights(),k!==null&&k.updateLights(L.state.lightsArray),we=this.localClippingEnabled,de=te.init(this.clippingPlanes,we),de===!0&&te.setGlobalState(this.clippingPlanes,N),k!==null&&ee.render(L.state.shadowsArray,$,N);const q=new Set;return x.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const rt=Y.material;if(rt)if(Array.isArray(rt))for(let ut=0;ut<rt.length;ut++){const lt=rt[ut];cs(lt,$,N,Y),q.add(lt)}else cs(rt,$,N,Y),q.add(rt)}),L=E.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(x,N,$=null){const q=this.compile(x,N,$);return new Promise(Y=>{function rt(){if(q.forEach(function(ut){const gt=ct.get(ut).currentProgram;(gt===void 0||gt.isReady())&&q.delete(ut)}),q.size===0){Y(x);return}setTimeout(rt,10)}Ue.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Wn=null;function Ts(x){Wn&&Wn(x)}function Gi(){Kn.stop()}function hi(){Kn.start()}const Kn=new Fp;Kn.setAnimationLoop(Ts),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(x){Wn=x,ne.setAnimationLoop(x),x===null?Kn.stop():Kn.start()},ne.addEventListener("sessionstart",Gi),ne.addEventListener("sessionend",hi),this.render=function(x,N){if(N!==void 0&&N.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(x,N);const $=ne.enabled===!0&&ne.isPresenting===!0,q=y!==null&&(O===null||$)&&y.begin(b,O);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),x.isScene===!0&&x.onBeforeRender(b,x,N,O),L=Lt.get(x,E.length),L.init(N),L.state.textureUnits=pt.getTextureUnits(),E.push(L),ae.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),se.setFromProjectionMatrix(ae,Oi,N.reversedDepth),we=this.localClippingEnabled,de=te.init(this.clippingPlanes,we),C=Ft.get(x,z.length),C.init(),z.push(C),ne.enabled===!0&&ne.isPresenting===!0){const ut=b.xr.getDepthSensingMesh();ut!==null&&wi(ut,N,-1/0,b.sortObjects)}wi(x,N,0,b.sortObjects),C.finish(),k!==null&&k.updateLights(L.state.lightsArray),b.sortObjects===!0&&C.sort(wt,Vt),qe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,qe&&oe.addToRenderList(C,x),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),de===!0&&te.beginShadows();const Y=L.state.shadowsArray;if(ee.render(Y,x,N),de===!0&&te.endShadows(),(q&&y.hasRenderPass())===!1){const ut=C.opaque,lt=C.transmissive;if(L.setupLights(),N.isArrayCamera){const gt=N.cameras;if(lt.length>0)for(let _t=0,Tt=gt.length;_t<Tt;_t++){const Wt=gt[_t];As(ut,lt,x,Wt)}qe&&oe.render(x);for(let _t=0,Tt=gt.length;_t<Tt;_t++){const Wt=gt[_t];us(C,x,Wt,Wt.viewport)}}else lt.length>0&&As(ut,lt,x,N),qe&&oe.render(x),us(C,x,N)}O!==null&&T===0&&(pt.updateMultisampleRenderTarget(O),pt.updateRenderTargetMipmap(O)),q&&y.end(b),x.isScene===!0&&x.onAfterRender(b,x,N),Gt.resetDefaultState(),S=-1,I=null,E.pop(),E.length>0?(L=E[E.length-1],pt.setTextureUnits(L.state.textureUnits),de===!0&&te.setGlobalState(b.clippingPlanes,L.state.camera)):L=null,z.pop(),z.length>0?C=z[z.length-1]:C=null,k!==null&&k.renderEnd()};function wi(x,N,$,q){if(x.visible===!1)return;if(x.layers.test(N.layers)){if(x.isGroup)$=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(N);else if(x.isLightProbeGrid)L.pushLightProbeGrid(x);else if(x.isLight)L.pushLight(x),x.castShadow&&L.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||x.intersectsFrustum(se)){q&&Ge.setFromMatrixPosition(x.matrixWorld).applyMatrix4(ae);const ut=vt.update(x),lt=x.material;lt.visible&&C.push(x,ut,lt,$,Ge.z,null,N)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||x.intersectsFrustum(se))){const ut=vt.update(x),lt=x.material;if(q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ge.copy(x.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ge.copy(ut.boundingSphere.center)),Ge.applyMatrix4(x.matrixWorld).applyMatrix4(ae)),Array.isArray(lt)){const gt=ut.groups;for(let _t=0,Tt=gt.length;_t<Tt;_t++){const Wt=gt[_t],Et=lt[Wt.materialIndex];Et&&Et.visible&&C.push(x,ut,Et,$,Ge.z,Wt,N)}}else lt.visible&&C.push(x,ut,lt,$,Ge.z,null,N)}}const rt=x.children;for(let ut=0,lt=rt.length;ut<lt;ut++)wi(rt[ut],N,$,q)}function us(x,N,$,q){const{opaque:Y,transmissive:rt,transparent:ut}=x;L.setupLightsView($),de===!0&&te.setGlobalState(b.clippingPlanes,$),q&&A.viewport(R.copy(q)),Y.length>0&&ds(Y,N,$),rt.length>0&&ds(rt,N,$),ut.length>0&&ds(ut,N,$),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function As(x,N,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[q.id]===void 0){const Et=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[q.id]=new Cn(1,1,{generateMipmaps:!0,type:Et?Nn:ni,minFilter:zs,samples:Math.max(4,X.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}const rt=L.state.transmissionRenderTarget[q.id],ut=q.viewport||R;rt.setSize(ut.z*b.transmissionResolutionScale,ut.w*b.transmissionResolutionScale);const lt=b.getRenderTarget(),gt=b.getActiveCubeFace(),_t=b.getActiveMipmapLevel();b.setRenderTarget(rt),b.getClearColor(ht),Mt=b.getClearAlpha(),Mt<1&&b.setClearColor(16777215,.5),b.clear(),qe&&oe.render($);const Tt=b.toneMapping;b.toneMapping=Bi;const Wt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),L.setupLightsView(q),de===!0&&te.setGlobalState(b.clippingPlanes,q),ds(x,$,q),pt.updateMultisampleRenderTarget(rt),pt.updateRenderTargetMipmap(rt),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let le=0,Ee=N.length;le<Ee;le++){const pe=N[le],{object:xe,geometry:Ut,material:Rt,group:he}=pe;if(Rt.side===li&&xe.layers.test(q.layers)){const $t=Rt.side;Rt.side=Yn,Rt.needsUpdate=!0,Cs(xe,$,q,Ut,Rt,he),Rt.side=$t,Rt.needsUpdate=!0,Et=!0}}Et===!0&&(pt.updateMultisampleRenderTarget(rt),pt.updateRenderTargetMipmap(rt))}b.setRenderTarget(lt,gt,_t),b.setClearColor(ht,Mt),Wt!==void 0&&(q.viewport=Wt),b.toneMapping=Tt}function ds(x,N,$){const q=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,rt=x.length;Y<rt;Y++){const ut=x[Y],{object:lt,geometry:gt,group:_t}=ut;let Tt=ut.material;Tt.allowOverride===!0&&q!==null&&(Tt=q),lt.layers.test($.layers)&&Cs(lt,N,$,gt,Tt,_t)}}function Cs(x,N,$,q,Y,rt){k!==null&&Y.isNodeMaterial&&k.setObject(x,Y),x.onBeforeRender(b,N,$,q,Y,rt),x.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),Y.onBeforeRender(b,N,$,q,x,rt),Y.transparent===!0&&Y.side===li&&Y.forceSinglePass===!1?(Y.side=Yn,Y.needsUpdate=!0,b.renderBufferDirect($,N,q,Y,x,rt),Y.side=Vs,Y.needsUpdate=!0,b.renderBufferDirect($,N,q,Y,x,rt),Y.side=li):b.renderBufferDirect($,N,q,Y,x,rt),x.onAfterRender(b,N,$,q,Y,rt)}function hs(x,N,$){N.isScene!==!0&&(N=dn);const q=ct.get(x),Y=L.state.lights,rt=L.state.shadowsArray,ut=Y.state.version,lt=Pt.getParameters(x,Y.state,rt,N,$,L.state.lightProbeGridArray),gt=Pt.getProgramCacheKey(lt);let _t=q.programs;q.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,q.fog=N.fog;const Tt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;q.envMap=Ct.get(x.envMap||q.environment,Tt),q.envMapRotation=q.environment!==null&&x.envMap===null?N.environmentRotation:x.envMapRotation,_t===void 0&&(x.addEventListener("dispose",on),_t=new Map,q.programs=_t);let Wt=_t.get(gt);if(Wt!==void 0){if(q.currentProgram===Wt&&q.lightsStateVersion===ut)return xt(x,lt),Wt}else lt.uniforms=Pt.getUniforms(x),k!==null&&x.isNodeMaterial&&k.build(x,$,lt),x.onBeforeCompile(lt,b),Wt=Pt.acquireProgram(lt,gt),_t.set(gt,Wt),q.uniforms=lt.uniforms;const Et=q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Et.clippingPlanes=te.uniform),xt(x,lt),q.needsLights=je(x),q.lightsStateVersion=ut,q.needsLights&&(Et.ambientLightColor.value=Y.state.ambient,Et.lightProbe.value=Y.state.probe,Et.sunLights.value=Y.state.sun,Et.sunLightShadows.value=Y.state.sunShadow,Et.directionalLights.value=Y.state.directional,Et.directionalLightShadows.value=Y.state.directionalShadow,Et.spotLights.value=Y.state.spot,Et.spotLightShadows.value=Y.state.spotShadow,Et.rectAreaLights.value=Y.state.rectArea,Et.ltc_1.value=Y.state.rectAreaLTC1,Et.ltc_2.value=Y.state.rectAreaLTC2,Et.pointLights.value=Y.state.point,Et.pointLightShadows.value=Y.state.pointShadow,Et.hemisphereLights.value=Y.state.hemi,Et.sunShadowMatrix.value=Y.state.sunShadowMatrix,Et.sunShadowCascade.value=Y.state.sunShadowCascade,Et.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Et.spotLightMatrix.value=Y.state.spotLightMatrix,Et.spotLightMap.value=Y.state.spotLightMap,Et.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.lightProbeGrid=L.state.lightProbeGridArray.length>0,q.currentProgram=Wt,q.uniformsList=null,Wt}function Rs(x){if(x.uniformsList===null){const N=x.currentProgram.getUniforms();x.uniformsList=Fa.seqWithValue(N.seq,x.uniforms)}return x.uniformsList}function xt(x,N){const $=ct.get(x);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function _n(x,N){if(x.length===0)return null;if(x.length===1)return x[0].texture!==null?x[0]:null;M.setFromMatrixPosition(N.matrixWorld);for(let $=0,q=x.length;$<q;$++){const Y=x[$];if(Y.texture!==null&&Y.boundingBox.containsPoint(M))return Y}return null}function Ps(x,N,$,q,Y){N.isScene!==!0&&(N=dn),pt.resetTextureUnits();const rt=N.fog,ut=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?N.environment:null,lt=O===null?b.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Be.workingColorSpace,gt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,_t=Ct.get(q.envMap||ut,gt),Tt=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Wt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Et=!!$.morphAttributes.position,le=!!$.morphAttributes.normal,Ee=!!$.morphAttributes.color;let pe=Bi;q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(pe=b.toneMapping);const xe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ut=xe!==void 0?xe.length:0,Rt=ct.get(q),he=L.state.lights;if(de===!0&&(we===!0||x!==I)){const me=x===I&&q.id===S;te.setState(q,x,me)}let $t=!1;q.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==he.state.version||Rt.outputColorSpace!==lt||Y.isBatchedMesh&&Rt.batching===!1||!Y.isBatchedMesh&&Rt.batching===!0||Y.isBatchedMesh&&Rt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Rt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Rt.instancing===!1||!Y.isInstancedMesh&&Rt.instancing===!0||Y.isSkinnedMesh&&Rt.skinning===!1||!Y.isSkinnedMesh&&Rt.skinning===!0||Y.isInstancedMesh&&Rt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Rt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Rt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Rt.instancingMorph===!1&&Y.morphTexture!==null||Rt.envMap!==_t||q.fog===!0&&Rt.fog!==rt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==te.numPlanes||Rt.numIntersection!==te.numIntersection)||Rt.vertexAlphas!==Tt||Rt.vertexTangents!==Wt||Rt.morphTargets!==Et||Rt.morphNormals!==le||Rt.morphColors!==Ee||Rt.toneMapping!==pe||Rt.morphTargetsCount!==Ut||!!Rt.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&($t=!0):($t=!0,Rt.__version=q.version);let Qt=Rt.currentProgram;$t===!0&&(Qt=hs(q,N,Y),k&&q.isNodeMaterial&&k.onUpdateProgram(q,Qt,Rt));let Ae=!1,Me=!1,Dt=!1;const Kt=Qt.getUniforms(),Zt=Rt.uniforms;if(A.useProgram(Qt.program)&&(Ae=!0,Me=!0,Dt=!0),q.id!==S&&(S=q.id,Me=!0),Rt.needsLights){const me=_n(L.state.lightProbeGridArray,Y);Rt.lightProbeGrid!==me&&(Rt.lightProbeGrid=me,Me=!0)}if(Ae||I!==x){A.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Kt.setValue(et,"projectionMatrix",x.projectionMatrix),Kt.setValue(et,"viewMatrix",x.matrixWorldInverse);const fe=Kt.map.cameraPosition;fe!==void 0&&fe.setValue(et,ve.setFromMatrixPosition(x.matrixWorld)),X.logarithmicDepthBuffer&&Kt.setValue(et,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Kt.setValue(et,"isOrthographic",x.isOrthographicCamera===!0),I!==x&&(I=x,Me=!0,Dt=!0)}if(Rt.needsLights&&(he.state.sunShadowMap.length>0&&Kt.setValue(et,"sunShadowMap",he.state.sunShadowMap,pt),he.state.directionalShadowMap.length>0&&Kt.setValue(et,"directionalShadowMap",he.state.directionalShadowMap,pt),he.state.spotShadowMap.length>0&&Kt.setValue(et,"spotShadowMap",he.state.spotShadowMap,pt),he.state.pointShadowMap.length>0&&Kt.setValue(et,"pointShadowMap",he.state.pointShadowMap,pt)),Y.isSkinnedMesh){Kt.setOptional(et,Y,"bindMatrix"),Kt.setOptional(et,Y,"bindMatrixInverse");const me=Y.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),Kt.setValue(et,"boneTexture",me.boneTexture,pt))}Y.isBatchedMesh&&(Kt.setOptional(et,Y,"batchingTexture"),Kt.setValue(et,"batchingTexture",Y._matricesTexture,pt),Kt.setOptional(et,Y,"batchingIdTexture"),Kt.setValue(et,"batchingIdTexture",Y._indirectTexture,pt),Kt.setOptional(et,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Kt.setValue(et,"batchingColorTexture",Y._colorsTexture,pt));const Oe=$.morphAttributes;if((Oe.position!==void 0||Oe.normal!==void 0||Oe.color!==void 0)&&nt.update(Y,$,Qt),(Me||Rt.receiveShadow!==Y.receiveShadow)&&(Rt.receiveShadow=Y.receiveShadow,Kt.setValue(et,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&N.environment!==null&&(Zt.envMapIntensity.value=N.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=iM()),Me){if(Kt.setValue(et,"toneMappingExposure",b.toneMappingExposure),Rt.needsLights&&xn(Zt,Dt),rt&&q.fog===!0&&jt.refreshFogUniforms(Zt,rt),jt.refreshMaterialUniforms(Zt,q,tt,J,L.state.transmissionRenderTarget[x.id]),Rt.needsLights&&Rt.lightProbeGrid){const me=Rt.lightProbeGrid;Zt.probesSH.value=me.texture,Zt.probesMin.value.copy(me.boundingBox.min),Zt.probesMax.value.copy(me.boundingBox.max),Zt.probesResolution.value.copy(me.resolution)}Fa.upload(et,Rs(Rt),Zt,pt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Fa.upload(et,Rs(Rt),Zt,pt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Kt.setValue(et,"center",Y.center),Kt.setValue(et,"modelViewMatrix",Y.modelViewMatrix),Kt.setValue(et,"normalMatrix",Y.normalMatrix),Kt.setValue(et,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const me=q.uniformsGroups;for(let fe=0,Se=me.length;fe<Se;fe++){const en=me[fe];yt.update(en,Qt),yt.bind(en,Qt)}}return Qt}function xn(x,N){x.ambientLightColor.needsUpdate=N,x.lightProbe.needsUpdate=N,x.sunLights.needsUpdate=N,x.sunLightShadows.needsUpdate=N,x.directionalLights.needsUpdate=N,x.directionalLightShadows.needsUpdate=N,x.pointLights.needsUpdate=N,x.pointLightShadows.needsUpdate=N,x.spotLights.needsUpdate=N,x.spotLightShadows.needsUpdate=N,x.rectAreaLights.needsUpdate=N,x.hemisphereLights.needsUpdate=N}function je(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(x,N,$){const q=ct.get(x);q.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ct.get(x.texture).__webglTexture=N,ct.get(x.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,N){const $=ct.get(x);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(x,N=0,$=0){O=x,H=N,T=$;let q=null,Y=!1,rt=!1;if(x){const lt=ct.get(x);if(lt.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(et.FRAMEBUFFER,lt.__webglFramebuffer),R.copy(x.viewport),j.copy(x.scissor),at=x.scissorTest,A.viewport(R),A.scissor(j),A.setScissorTest(at),S=-1;return}else if(lt.__webglFramebuffer===void 0)pt.setupRenderTarget(x);else if(lt.__hasExternalTextures)pt.rebindTextures(x,ct.get(x.texture).__webglTexture,ct.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Tt=x.depthTexture;if(lt.__boundDepthTexture!==Tt){if(Tt!==null&&ct.has(Tt)&&(x.width!==Tt.image.width||x.height!==Tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(x)}}const gt=x.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(rt=!0);const _t=ct.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(_t[N])?q=_t[N][$]:q=_t[N],Y=!0):x.samples>0&&pt.useMultisampledRTT(x)===!1?q=ct.get(x).__webglMultisampledFramebuffer:Array.isArray(_t)?q=_t[$]:q=_t,R.copy(x.viewport),j.copy(x.scissor),at=x.scissorTest}else R.copy(At).multiplyScalar(tt).floor(),j.copy(ue).multiplyScalar(tt).floor(),at=ge;if($!==0&&(q=V),A.bindFramebuffer(et.FRAMEBUFFER,q)&&A.drawBuffers(x,q),A.viewport(R),A.scissor(j),A.setScissorTest(at),Y){const lt=ct.get(x.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+N,lt.__webglTexture,$)}else if(rt){const lt=N;for(let gt=0;gt<x.textures.length;gt++){const _t=ct.get(x.textures[gt]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+gt,_t.__webglTexture,$,lt)}}else if(x!==null&&$!==0){const lt=ct.get(x.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,lt.__webglTexture,$)}S=-1};function F(x){const N=ct.get(x);return(N.__readFormat!==x.format||N.__readType!==x.type)&&(N.__readFormat=x.format,N.__readType=x.type,N.__formatReadable=X.textureFormatReadable(x.format),N.__typeReadable=X.textureTypeReadable(x.type)),N}this.readRenderTargetPixels=function(x,N,$,q,Y,rt,ut,lt=0){if(!(x&&x.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=ct.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt){A.bindFramebuffer(et.FRAMEBUFFER,gt);try{const _t=x.textures[lt],Tt=_t.format,Wt=_t.type;x.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+lt);const Et=F(_t);if(Et.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=x.width-q&&$>=0&&$<=x.height-Y&&et.readPixels(N,$,q,Y,Nt.convert(Tt),Nt.convert(Wt),rt)}finally{const _t=O!==null?ct.get(O).__webglFramebuffer:null;A.bindFramebuffer(et.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(x,N,$,q,Y,rt,ut,lt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=ct.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt)if(N>=0&&N<=x.width-q&&$>=0&&$<=x.height-Y){A.bindFramebuffer(et.FRAMEBUFFER,gt);const _t=x.textures[lt],Tt=_t.format,Wt=_t.type;x.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+lt);const Et=F(_t);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const le=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,le),et.bufferData(et.PIXEL_PACK_BUFFER,rt.byteLength,et.STREAM_READ),et.readPixels(N,$,q,Y,Nt.convert(Tt),Nt.convert(Wt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);const Ee=O!==null?ct.get(O).__webglFramebuffer:null;A.bindFramebuffer(et.FRAMEBUFFER,Ee);const pe=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Ym(et,pe,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,le),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,rt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(le),et.deleteSync(pe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,N=null,$=0){const q=Math.pow(2,-$),Y=Math.floor(x.image.width*q),rt=Math.floor(x.image.height*q),ut=N!==null?N.x:0,lt=N!==null?N.y:0;pt.setTexture2D(x,0),et.copyTexSubImage2D(et.TEXTURE_2D,$,0,0,ut,lt,Y,rt),A.unbindTexture()},this.copyTextureToTexture=function(x,N,$=null,q=null,Y=0,rt=0){let ut,lt,gt,_t,Tt,Wt,Et,le,Ee;const pe=x.isCompressedTexture?x.mipmaps[rt]:x.image;if($!==null)ut=$.max.x-$.min.x,lt=$.max.y-$.min.y,gt=$.isBox3?$.max.z-$.min.z:1,_t=$.min.x,Tt=$.min.y,Wt=$.isBox3?$.min.z:0;else{const Zt=Math.pow(2,-Y);ut=Math.floor(pe.width*Zt),lt=Math.floor(pe.height*Zt),x.isDataArrayTexture?gt=pe.depth:x.isData3DTexture?gt=Math.floor(pe.depth*Zt):gt=1,_t=0,Tt=0,Wt=0}q!==null?(Et=q.x,le=q.y,Ee=q.z):(Et=0,le=0,Ee=0);const xe=Nt.convert(N.format),Ut=Nt.convert(N.type);let Rt;N.isData3DTexture?(pt.setTexture3D(N,0),Rt=et.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(pt.setTexture2DArray(N,0),Rt=et.TEXTURE_2D_ARRAY):(pt.setTexture2D(N,0),Rt=et.TEXTURE_2D),A.activeTexture(et.TEXTURE0),A.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(et.UNPACK_ALIGNMENT,N.unpackAlignment);const he=A.getParameter(et.UNPACK_ROW_LENGTH),$t=A.getParameter(et.UNPACK_IMAGE_HEIGHT),Qt=A.getParameter(et.UNPACK_SKIP_PIXELS),Ae=A.getParameter(et.UNPACK_SKIP_ROWS),Me=A.getParameter(et.UNPACK_SKIP_IMAGES);A.pixelStorei(et.UNPACK_ROW_LENGTH,pe.width),A.pixelStorei(et.UNPACK_IMAGE_HEIGHT,pe.height),A.pixelStorei(et.UNPACK_SKIP_PIXELS,_t),A.pixelStorei(et.UNPACK_SKIP_ROWS,Tt),A.pixelStorei(et.UNPACK_SKIP_IMAGES,Wt);const Dt=x.isDataArrayTexture||x.isData3DTexture,Kt=N.isDataArrayTexture||N.isData3DTexture;if(x.isDepthTexture){const Zt=ct.get(x),Oe=ct.get(N),me=ct.get(Zt.__renderTarget),fe=ct.get(Oe.__renderTarget);A.bindFramebuffer(et.READ_FRAMEBUFFER,me.__webglFramebuffer),A.bindFramebuffer(et.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Se=0;Se<gt;Se++)Dt&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ct.get(x).__webglTexture,Y,Wt+Se),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ct.get(N).__webglTexture,rt,Ee+Se)),et.blitFramebuffer(_t,Tt,ut,lt,Et,le,ut,lt,et.DEPTH_BUFFER_BIT,et.NEAREST);A.bindFramebuffer(et.READ_FRAMEBUFFER,null),A.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(Y!==0||x.isRenderTargetTexture||ct.has(x)){const Zt=ct.get(x),Oe=ct.get(N);A.bindFramebuffer(et.READ_FRAMEBUFFER,W),A.bindFramebuffer(et.DRAW_FRAMEBUFFER,U);for(let me=0;me<gt;me++)Dt?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Zt.__webglTexture,Y,Wt+me):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Zt.__webglTexture,Y),Kt?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Oe.__webglTexture,rt,Ee+me):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Oe.__webglTexture,rt),Y!==0?et.blitFramebuffer(_t,Tt,ut,lt,Et,le,ut,lt,et.COLOR_BUFFER_BIT,et.NEAREST):Kt?et.copyTexSubImage3D(Rt,rt,Et,le,Ee+me,_t,Tt,ut,lt):et.copyTexSubImage2D(Rt,rt,Et,le,_t,Tt,ut,lt);A.bindFramebuffer(et.READ_FRAMEBUFFER,null),A.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Kt?x.isDataTexture||x.isData3DTexture?et.texSubImage3D(Rt,rt,Et,le,Ee,ut,lt,gt,xe,Ut,pe.data):N.isCompressedArrayTexture?et.compressedTexSubImage3D(Rt,rt,Et,le,Ee,ut,lt,gt,xe,pe.data):et.texSubImage3D(Rt,rt,Et,le,Ee,ut,lt,gt,xe,Ut,pe):x.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,rt,Et,le,ut,lt,xe,Ut,pe.data):x.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,rt,Et,le,pe.width,pe.height,xe,pe.data):et.texSubImage2D(et.TEXTURE_2D,rt,Et,le,ut,lt,xe,Ut,pe);A.pixelStorei(et.UNPACK_ROW_LENGTH,he),A.pixelStorei(et.UNPACK_IMAGE_HEIGHT,$t),A.pixelStorei(et.UNPACK_SKIP_PIXELS,Qt),A.pixelStorei(et.UNPACK_SKIP_ROWS,Ae),A.pixelStorei(et.UNPACK_SKIP_IMAGES,Me),rt===0&&N.generateMipmaps&&et.generateMipmap(Rt),A.unbindTexture()},this.initRenderTarget=function(x){ct.get(x).__webglFramebuffer===void 0&&pt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?pt.setTextureCube(x,0):x.isData3DTexture?pt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?pt.setTexture2DArray(x,0):pt.setTexture2D(x,0),A.unbindTexture()},this.resetState=function(){H=0,T=0,O=null,A.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}}const oM=30,rM={"clear-night":{clouds:0},sunny:{clouds:0},exceptional:{clouds:.5},partlycloudy:{clouds:.45},cloudy:{clouds:1},fog:{clouds:1},windy:{clouds:.6},"windy-variant":{clouds:.8},rainy:{clouds:1,rain:.55},pouring:{clouds:1,rain:1},hail:{clouds:1,rain:.8},lightning:{clouds:1,storm:!0},"lightning-rainy":{clouds:1,rain:.8,storm:!0},snowy:{clouds:1,snow:.7},"snowy-rainy":{clouds:1,rain:.4,snow:.4}};function aM(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=[[70,82,44],[118,64,56],[170,78,46],[205,90,32],[42,96,28],[140,92,44]];for(const[s,o,r]of e){const a=t.createRadialGradient(s,o,r*.15,s,o,r);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.6,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const i=new ls(n);return i.colorSpace=an,i}function lM(n,{center:t,span:e,bounds:i,low:s=()=>!1,host:o=null}){const r=new Fe;r.name="weather",n.add(r);const a=()=>{},l=aM(),u=[],c=7;for(let S=0;S<c;S++){const I=new Xs({map:l,transparent:!0,depthWrite:!1,opacity:0,fog:!1}),R=new Do(I);R.raycast=a,R.renderOrder=2;const j=e*(.26+.14*(S*37%10)/10);R.scale.set(j,j*.5,1),R.userData={a:S/c*Math.PI*2+S%2*.3,r:e*(.62+.12*(S%3)),h:4.6+S%3*.9,rank:S*3%c},R.visible=!1,r.add(R),u.push(R)}const h=900,d=new Float32Array(h*6),f=new Float32Array(h*3);for(let S=0;S<h;S++)f[S*3]=Math.random(),f[S*3+1]=Math.random(),f[S*3+2]=Math.random();const m=new rn;m.setAttribute("position",new Gn(d,3).setUsage(yu));const _=new Rp({color:11454719,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),p=new Og(m,_);p.frustumCulled=!1,p.raycast=a,p.visible=!1,p.renderOrder=3,r.add(p);let g=null;function w(){if(g||!o)return;const S=document.createElement("canvas");S.className="rain-flat",o.insertBefore(S,o.firstChild?.nextSibling||null),g={cvs:S,ctx:S.getContext("2d"),raf:0,last:0,drops:[]};for(let R=0;R<140;R++)g.drops.push({x:Math.random(),y:Math.random(),s:.7+Math.random()*.6});const I=R=>{if(g.raf=requestAnimationFrame(I),R-g.last<1e3/24)return;const j=Math.min(.1,(R-(g.last||R))/1e3);g.last=R;const{cvs:at,ctx:ht}=g,Mt=Math.min(1.5,window.devicePixelRatio||1),It=at.clientWidth,J=at.clientHeight;(at.width!==Math.round(It*Mt)||at.height!==Math.round(J*Mt))&&(at.width=Math.round(It*Mt),at.height=Math.round(J*Mt)),ht.setTransform(Mt,0,0,Mt,0,0),ht.clearRect(0,0,It,J);const tt=(M.snow||0)>(M.rain||0),wt=Math.min(1,Math.max(M.rain||0,M.snow||0)),Vt=Math.round(g.drops.length*wt),At=b*.25;ht.strokeStyle=tt?"rgba(255,255,255,0.8)":`rgba(174,200,255,${.22+.18*L})`,ht.fillStyle="rgba(255,255,255,0.85)",ht.lineWidth=1,ht.beginPath();for(let ue=0;ue<Vt;ue++){const ge=g.drops[ue];ge.y+=j*(tt?.08:1.1)*ge.s,ge.x+=j*At*(tt?.3:1),ge.y>1&&(ge.y-=1,ge.x=Math.random()),ge.x>1?ge.x-=1:ge.x<0&&(ge.x+=1);const se=ge.x*It+(tt?Math.sin(R/700+ue)*6:0),de=ge.y*J;tt?(ht.moveTo(se+1.6,de),ht.arc(se,de,1.6*ge.s,0,Math.PI*2)):(ht.moveTo(se,de),ht.lineTo(se-At*14,de-16*ge.s))}tt?ht.fill():ht.stroke()};g.raf=requestAnimationFrame(I)}function P(){g&&(cancelAnimationFrame(g.raf),g.cvs.remove(),g=null)}let M={clouds:0},C=0,L=1,z=0,E=6,y=3,b=.15,B=0,k=0,V=0,W=3;const U=e*.62;function H(S){const I=M.rain||0,R=M.snow||0,j=Math.round(h*Math.min(1,Math.max(I,R)));m.setDrawRange(0,j*2);const at=R>I?1.4:9,ht=R>I?.06:.32;for(let Mt=0;Mt<j;Mt++){const It=Mt*3,J=t.x-U+f[It]*U*2,tt=t.z-U+f[It+2]*U*2,wt=J>i.minX&&J<i.maxX&&tt>i.minZ&&tt<i.maxZ,Vt=E-(wt?y:z);f[It+1]=(f[It+1]+S*at/Vt)%1;const At=f[It+1],ue=R>I?Math.sin(k*1.3+Mt)*.12:0,ge=J+b*At*.6+ue,se=tt+B*At*.6,de=E-At*Vt,we=Mt*6;d[we]=ge,d[we+1]=de,d[we+2]=se,d[we+3]=ge-b*ht*.6,d[we+4]=de+ht,d[we+5]=se-B*ht*.6}m.attributes.position.needsUpdate=!0,_.color.set(R>I?16777215:11454719),_.opacity=(R>I?.85:.38)*(.6+.4*L)}function T(){const S=new qt("#5d6679").lerp(new qt(M.rain||M.storm?"#c9ced8":"#ffffff"),L);u.forEach(I=>{const R=I.userData.rank<Math.round(C*c)?1:0;I.material.opacity=R*(.42+.3*L)*Math.min(1,C*1.6),I.material.color.copy(S),V>0&&I.material.color.lerp(new qt("#ffffff"),V),I.visible=I.material.opacity>.01})}function O(){for(const S of u){const{a:I,r:R,h:j}=S.userData;S.position.set(t.x+Math.cos(I)*R,z+j,t.z+Math.sin(I)*R)}}return{root:r,set(S){M={clouds:0,...S?rM[S.condition]||{}:{}};const I=Number(S?.windBearing),R=Math.min(1.2,(Number(S?.windSpeed)||10)/30);if(Number.isFinite(I)){const j=(I+180)*Math.PI/180;b=Math.sin(j)*R,B=-Math.cos(j)*R}this.refresh(),O(),T()},refresh(){const S=!!(M.rain||M.snow);p.visible=S&&!s(),p.visible&&H(0),S&&s()?w():P()},place(S,I){z=S.elevation,y=z+(S.wallHeight||3)+.05,E=y+3.5,L=I,O(),T(),p.visible&&H(0)},get overcast(){return M.clouds||0},get flash(){return V},get animating(){return p.visible||!!M.storm||Math.abs(C-(M.clouds||0))>.01||V>0},update(S){k+=S;let I=!1;const R=M.clouds||0;if(Math.abs(C-R)>.01?(C+=(R-C)*(1-Math.exp(-S*1.5)),I=!0):C!==R&&(C=R,I=!0),C>0)for(const j of u)j.userData.a+=S*.012;return M.storm&&(W-=S,W<=0&&(V=1,W=4+Math.random()*8)),V>0&&(V=Math.max(0,V-S*3.2),I=!0),C>0&&(O(),T()),p.visible&&(H(S),I=!0),I},dispose(){P(),l.dispose(),m.dispose(),_.dispose(),u.forEach(S=>S.material.dispose()),r.parent?.remove(r)}}}const cM=new URL("media/acs-tv.jpg",document.baseURI).href;class vl{constructor(){this.color=new qt("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new qg().load(cM,t=>{try{const e=document.createElement("canvas");e.width=e.height=8;const i=e.getContext("2d");i.drawImage(t.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let u=0;u<s.length;u+=4)o+=s[u],r+=s[u+1],a+=s[u+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,an).multiplyScalar(2.2)}catch{}this.pending=!0,vl.onReady?.()}),this.texture.colorSpace=an}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ko{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const uM=new pl(-1,1,1,-1,0,1);class dM extends rn{constructor(){super(),this.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ke([0,2,0,0,2,0],2))}}const hM=new dM;class _l{constructor(t){this._mesh=new ce(hM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,uM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class fM extends ko{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof pn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qs.clone(t.uniforms),this.material=new pn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new _l(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class jh extends ko{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class pM extends ko{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class mM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ie);this._width=i.width,this._height=i.height,e=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fM(ka),this.copyPass.material.blending=ki,this.timer=new ev}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}jh!==void 0&&(r instanceof jh?i=!0:r instanceof pM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gM extends ko{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const vM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Uo extends ko{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ie(t.x,t.y):new ie(256,256),this.clearColor=new qt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(o,r,{type:Nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Cn(o,r,{type:Nn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Cn(o,r,{type:Nn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=vM;this.highPassUniforms=qs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ie(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qs.clone(ka.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader,premultipliedAlpha:!0,blending:Va,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qt,this._oldClearAlpha=1,this._basic=new ui,this._fsQuad=new _l(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ie(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Uo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Uo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],l=r+1<t?e[r+1]:0,u=a+l;s.push((r*a+(r+1)*l)/u),o.push(u)}return new pn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new pn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Uo.BlurDirectionX=new ie(1,0);Uo.BlurDirectionY=new ie(0,1);const fa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class _M extends ko{constructor(){super(),this.isOutputPass=!0,this.uniforms=qs.clone(fa.uniforms),this.material=new Ip({name:fa.name,uniforms:this.uniforms,vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader}),this._fsQuad=new _l(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Be.getTransfer(this._outputColorSpace)===Ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ku?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ju?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===td?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ju&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Qo=new K;function ai(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Qo.copy(t),Qo[i]=0,Qo.normalize();const u=.5*r/(r+a),c=1-Qo.angleTo(n)/l;return Math.sign(Qo[e])===1?c*u:a/(r+a)+u+u*(1-c)}class yd extends Vn{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new K,u=new K,c=new K(t,e,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,_=new K,p=.5/r;for(let g=0,w=0;g<h.length;g+=3,w+=2)switch(l.fromArray(h,g),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),h[g+0]=c.x*Math.sign(l.x)+u.x*o,h[g+1]=c.y*Math.sign(l.y)+u.y*o,h[g+2]=c.z*Math.sign(l.z)+u.z*o,d[g+0]=u.x,d[g+1]=u.y,d[g+2]=u.z,Math.floor(g/m)){case 0:_.set(1,0,0),f[w+0]=ai(_,u,"z","y",o,i),f[w+1]=1-ai(_,u,"y","z",o,e);break;case 1:_.set(-1,0,0),f[w+0]=1-ai(_,u,"z","y",o,i),f[w+1]=1-ai(_,u,"y","z",o,e);break;case 2:_.set(0,1,0),f[w+0]=1-ai(_,u,"x","z",o,t),f[w+1]=ai(_,u,"z","x",o,i);break;case 3:_.set(0,-1,0),f[w+0]=1-ai(_,u,"x","z",o,t),f[w+1]=1-ai(_,u,"z","x",o,i);break;case 4:_.set(0,0,1),f[w+0]=1-ai(_,u,"x","y",o,t),f[w+1]=1-ai(_,u,"y","x",o,e);break;case 5:_.set(0,0,-1),f[w+0]=ai(_,u,"x","y",o,t),f[w+1]=1-ai(_,u,"y","x",o,e);break}}static fromJSON(t){return new yd(t.width,t.height,t.depth,t.segments,t.radius)}}const Qh=new Map,Md=new WeakSet,xM=n=>Md.has(n);function it(n,{rough:t=.85,metal:e=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,t,e,i,s,o].join("|");let a=Qh.get(r);return a||(a=new di({color:n,roughness:t,metalness:e}),i&&(a.emissive=new qt(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),Md.add(a),Qh.set(r,a)),a}function Q(n,t,e,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,t,e)/2-.001)),r=o>.002?new yd(n,t,e,2,o):new Vn(n,t,e);return r.translate(0,t/2,0),new ce(r,i)}function Jt(n,t,e,i,s=28){const o=new wn(n,t,e,s);return o.translate(0,e/2,0),new ce(o,i)}function G(n,t=0,e=0,i=0){return n.position.set(t,e,i),n}function Es(n){let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const tf=2.4;function Bo(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new ls(e);return i.wrapS=i.wrapT=Wa,i.colorSpace=an,i.anisotropy=8,i}function Ys(n,t){const e=new qt(n),i={};return e.getHSL(i),e.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+t))),`#${e.getHexString()}`}function ef(n){return Bo(1024,(t,e)=>{const i=Es(n.length*97+n.charCodeAt(3)),s=16,o=e/s;for(let r=0;r<s;r++){let a=-i()*e*.5;for(;a<e;){const l=e*(.35+i()*.35);t.fillStyle=Ys(n,(i()-.5)*.09),t.fillRect(a,r*o,l,o),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*o,1.5,o),t.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=r*o+i()*o;t.beginPath(),t.moveTo(a,c),t.lineTo(a+l,c+(i()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*o,e,1.5)}})}function nf(n,t,e){return Bo(512,(i,s)=>{const o=Es(t*31+n.charCodeAt(2)),r=s/t;i.fillStyle=e,i.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)i.fillStyle=Ys(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function yM(){return Bo(512,(n,t)=>{const e=Es(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,t,t);const i=12,s=t/6,o=t/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<t+s;l+=s)n.fillStyle=Ys("#9b958c",(e()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function MM(){return Bo(512,(n,t)=>{const e=Es(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,t,t);for(let i=0;i<9e3;i++)n.fillStyle=Ys("#5d8a44",(e()-.5)*.18),n.fillRect(e()*t,e()*t,1.5,3)})}function bM(){return Bo(512,(n,t)=>{const e=Es(9091),i=2,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ys("#ecebe7",(e()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+e()*.18})`,n.lineWidth=.6+e()*1.6;let l=o*s+e()*s,u=r*s;for(n.beginPath(),n.moveTo(l,u);u<(r+1)*s;)l+=(e()-.5)*34,u+=10+e()*18,n.lineTo(l,u);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,t),n.fillRect(0,o*s-.75,t,1.5)})}function SM(){return Bo(512,(n,t)=>{const e=Es(5150),i=4,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ys("#6b7079",(e()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=Ys("#6b7079",(e()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+e()*s,r*s+e()*s,l?3:1,l?1:3)}}})}const sf={marble:bM,carpet:SM,paving:yM,grass:MM,oak:()=>ef("#c7a47c"),walnut:()=>ef("#94705a"),tile:()=>nf("#d5dade",4,"#aab0b8"),stone:()=>nf("#a2a7ae",3,"#7c828b")},pa=new Map;function wM(n){const t=sf[n]?n:"oak";return pa.has(t)||(pa.set(t,new di({map:sf[t](),roughness:t==="marble"?.28:t==="tile"||t==="stone"?.55:t==="grass"||t==="paving"||t==="carpet"?.95:.75})),Md.add(pa.get(t))),pa.get(t)}function EM(n,t){const e=new Hi(n.w,n.d);e.rotateX(-Math.PI/2),e.translate(n.x+n.w/2,0,n.z+n.d/2);const i=e.attributes.position,s=e.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/tf,i.getZ(r)/tf);const o=new ce(e,wM(t));return o.receiveShadow=!0,o}const Eo=.2,$p=.1,of=.14,yo=1e-4,rf=.15,af=.05,TM=.28,tr=n=>Math.round(n*1e3);function AM(n){const t=new Map,e=(a,l)=>{const u=`${a}:${tr(l)}`;return t.has(u)||t.set(u,{axis:a,c:l,edges:[],openings:[]}),t.get(u)};for(const a of n.roomParts)e("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),e("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),e("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),e("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${tr(a.from[1])}`:`z:${tr(a.from[0])}`,c=t.get(u);if(!c)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of t.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[tr(c.a),tr(c.b)]))].sort((c,h)=>c-h).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const h=(l[c]+l[c+1])/2,d=a.edges.filter(_=>_.a<h&&h<_.b);if(!d.length||d.length>1&&d.every(_=>_.room===d[0].room))continue;const f={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},m=u[u.length-1];m&&Math.abs(m.b-f.a)<yo&&m.kind===f.kind&&m.inside===f.inside&&m.opening===f.opening?m.b=f.b:u.push(f)}u.forEach((c,h)=>{c.freeA=!(u[h-1]&&Math.abs(u[h-1].b-c.a)<yo),c.freeB=!(u[h+1]&&Math.abs(u[h+1].a-c.b)<yo)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?Eo:$p)/2,r=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<yo&&u.a-yo<=a.c&&a.c<=u.b+yo);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function CM(n){const t=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,u,c,h,d,f]of a){const m=d==="h"?u:l;let _=[[d==="h"?l:u,d==="h"?c:h]];for(const p of n){if(!(d==="h"?f<0?Math.abs(p.z+p.d-m)<1e-6:Math.abs(p.z-m)<1e-6:f<0?Math.abs(p.x+p.w-m)<1e-6:Math.abs(p.x-m)<1e-6))continue;const[w,P]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];_=_.flatMap(([M,C])=>[[M,Math.min(C,w)],[Math.max(M,P),C]].filter(([L,z])=>z-L>1e-6))}for(const[p,g]of _)t.push(d==="h"?[p,m,g,m]:[m,p,m,g])}}return t}function RM(n,t=n.levels[0]){const e=new Fe,i=[],s=t.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(b=>b.level===t.id),a=n.openings.filter(b=>b.level===t.id),{minX:l,minZ:u,maxX:c,maxZ:h}=t.bounds;if(t.elevation===0){const b=Q(c-l+.7,.3,h-u+.7,it("#141927",{rough:.9}),{r:.12});G(b,(l+c)/2,-.305,(u+h)/2),b.receiveShadow=!0,e.add(b)}else{const b=it("#1d2232",{rough:.9});for(const B of r){const k=Q(B.w+Eo,Ga-.01,B.d+Eo,b,{r:0});G(k,B.x+B.w/2,-Ga,B.z+B.d/2),k.receiveShadow=!0,e.add(k)}}for(const b of r){const B=EM(b,b.floor);B.userData={kind:"room",id:b.id},i.push(B),e.add(B)}const d=new ui({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:li}),f=o+.06;for(const b of new Set(r.filter(B=>B.active===!1).map(B=>B.id))){const B=r.filter(k=>k.id===b);for(const k of B){const V=new ce(new Hi(k.w,k.d),d);V.rotation.x=-Math.PI/2,V.position.set(k.x+k.w/2,f+.002,k.z+k.d/2),V.renderOrder=5,e.add(V)}for(const[k,V,W,U]of CM(B)){const H=Math.hypot(W-k,U-V),T=new ce(new Hi(H,f),d);T.position.set((k+W)/2,f/2+.002,(V+U)/2),V===U?T.rotation.y=0:T.rotation.y=Math.PI/2,T.renderOrder=5,e.add(T)}}const m=it(t.wallColor||"#e7e3db",{rough:.95}),_=it("#262b3a",{rough:.8}),p=[m,m,_,m,m,m],g=new ui({colorWrite:!1,depthWrite:!1}),w=new di({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),P=it("#2c3142",{rough:.6}),M=(b,B,k,V,W,U,H=p,T=e)=>{const O=k-B,S=b.axis==="x"?new Vn(O,W-V,U):new Vn(U,W-V,O),I=new ce(S,H),R=(B+k)/2;return I.position.set(b.axis==="x"?R:b.c,(V+W)/2,b.axis==="x"?b.c:R),I.castShadow=I.receiveShadow=!0,T.add(I),I},C=new Map,L=(b,B)=>{const k=`${b},${B}`;if(!C.has(k)){const V={nx:b,nz:B,tall:new Fe,curb:new Fe,near:null,up:1};e.add(V.tall,V.curb),C.set(k,V)}return C.get(k)},z=r.filter(b=>!b.outdoor);for(const b of AM({roomParts:z,openings:a})){const B=b.kind==="exterior",k=B?Eo:$p,V=b.a-b.extA,W=b.b+b.extB,U=b.opening?.type;let H=e;if(B&&U!=="open"){const O=(S,I)=>{const R=M(b,V,W,S,I,k+.02,g,e);R.receiveShadow=!1};U==="window"?(O(0,b.opening.sill),O(Math.min(b.opening.head,s),s+.05)):O(0,s+.05)}if(B){const O=L(b.axis==="z"?-b.inside:0,b.axis==="x"?-b.inside:0);U!=="door"&&M(b,V,W,0,of,k,p,O.curb),H=O.tall}if(U==="door"||U==="open")continue;const T=B?s:o;if(U==="window"&&B){const{sill:O,head:S}=b.opening;M(b,V,W,0,O,k,p,H),M(b,V,W,Math.min(S,s),s,k,p,H);const I=M(b,V,W,O,S,.03,w,H);I.castShadow=!1;const R=.05,j=[[V,V+R,O,S],[W-R,W,O,S],[V,W,O,O+R],[V,W,S-R,S]];W-V>1.2&&j.push([(V+W)/2-R/2,(V+W)/2+R/2,O,S]);for(const[at,ht,Mt,It]of j)M(b,at,ht,Mt,It,.07,P,H);continue}U!=="window"&&(M(b,V,W,0,T,k,p,H),!B&&o<s&&(M(b,V,W,o,s,.04,g).receiveShadow=!1))}for(const b of z){const B=new ce(new Vn(b.w+Eo,.06,b.d+Eo),g);B.position.set(b.x+b.w/2,s+.03,b.z+b.d/2),B.castShadow=!0,e.add(B)}const E=of/s,y=b=>{const B=b.up===0;b.curb.visible=B,b.tall.visible=!B,b.tall.scale.y=E+(1-E)*b.up*b.up*(3-2*b.up)};return{group:e,floors:i,glass:w,view(b,B){for(const k of C.values()){const V=k.nx*b+k.nz*B;k.near===null?(k.near=V>rf,k.up=k.near?0:1,y(k)):k.near=V>rf+(k.near?-af:af)}},update(b){let B=!1,k=!1;for(const V of C.values()){const W=V.near?0:1;if(V.up===W)continue;const U=b/TM;V.up=W>V.up?Math.min(W,V.up+U):Math.max(W,V.up-U),y(V),V.up===W?k=!0:B=!0}return B?"moving":k?"stopped":null}}}const Ms="#a98459",Mo="#5a4334",Ji="#eceae5",mn="#1b1c21",bo="#9a9fa8",tn=(...n)=>{const t=new Fe;return t.add(...n.flat().filter(Boolean)),t};function Ba(n,t=.75){return`#${new qt(n).multiplyScalar(t).getHexString()}`}function Li(n,t,e,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(G(Jt(o,o*.8,e,i,10),a*(n/2-s),0,l*(t/2-s)));return r}function lf(n,t,e,i){const s=it(e,{rough:1}),o=it(Ba(e,.82),{rough:1}),r=.2,a=n-r*2,l=[...Li(n,t,.1,it(mn,{rough:.5}),.08),G(Q(n,.2,t,o,{r:.05}),0,.1,0),G(Q(a,.52,.24,o,{r:.09}),0,.3,-t/2+.12)];for(const c of[-1,1])l.push(G(Q(r,.36,t,o,{r:.08}),c*(n/2-r/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const h=-a/2+u*(c+.5);l.push(G(Q(u-.02,.17,t-.3,s,{r:.06}),h,.3,.1));const d=G(Q(u-.04,.36,.16,s,{r:.07}),h,.46,-t/2+.3);d.rotation.x=-.14,l.push(d)}return tn(l)}function ma(n=mn){const t=it(n,{rough:.7}),e=G(Q(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,tn(...Li(.42,.42,.44,t,.04,.015),G(Q(.44,.05,.44,t,{r:.02}),0,.42,0),e)}const cf=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],uf=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],df=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function ga({pose:n="stand",look:t=0,shirt:e,pants:i="#232a3a"}={}){const s=it(e||cf[t%cf.length],{rough:.85}),o=it(i,{rough:.85}),r=it(uf[t%uf.length],{rough:.7}),a=it(df[t%df.length],{rough:.9}),l=it("#141414",{rough:.6}),u=new ce(new Ii(.105,18,14),r),c=new ce(new Ii(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new Fe;return n==="sit"?(h.add(G(Q(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),G(Q(.3,.47,.12,o,{r:.04}),0,.02,.36),G(Q(.3,.05,.22,l,{r:.02}),0,0,.42),G(Q(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),G(Q(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),G(Q(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),G(Q(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),G(Q(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),G(Q(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),u.position.set(0,.49+.8,-.05)):(h.add(G(Q(.13,.82,.15,o,{r:.05}),-.085,.03,0),G(Q(.13,.82,.15,o,{r:.05}),.085,.03,0),G(Q(.14,.05,.26,l,{r:.02}),-.085,0,.04),G(Q(.14,.05,.26,l,{r:.02}),.085,0,.04),G(Q(.4,.6,.23,s,{r:.08}),0,.82,0),G(Q(.085,.58,.1,s,{r:.04}),-.245,.84,0),G(Q(.085,.58,.1,s,{r:.04}),.245,.84,0),G(Q(.08,.08,.08,r,{r:.03}),0,1.4,0)),u.position.set(0,1.56,0)),c.position.copy(u.position).add(new K(0,.012,-.012)),h.add(u,c),h}function PM(n){return[G(Q(n,.04,.65,it(Ms,{rough:.55}),{r:.012}),0,.72,0),...Li(n,.65,.72,it(mn),.06,.02),G(Q(.56,.34,.025,it(mn,{rough:.3}),{r:.008}),0,.86,-.18),G(Q(.2,.1,.12,it(mn),{r:.008}),0,.76,-.18)]}function Os(n,t,e,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(G(Q(.008,t,.006,o,{r:0}),-n/2+n/s*a,e,i));return r}const Xp={rug({size:n=[2,1.4],color:t="#3b4a66"}){const e=tn(G(Q(n[0],.016,n[1],it(t,{rough:1}),{r:.006}),0,0,0),G(Q(n[0]-.24,.018,n[1]-.24,it(Ba(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:n=2.2,color:t="#8b93a7"}){const e=lf(n,.95,t,n>2?3:2),i=G(Q(.36,.36,.12,it("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),e.add(i),e},armchair({color:n="#c28a5a"}){return lf(.92,.88,n,1)},coffeeTable({width:n=1.1}){const t=it(Ms,{rough:.6});return tn(G(Q(n,.04,.58,t,{r:.015}),0,.36,0),G(Q(n-.16,.02,.44,it(mn,{rough:.5}),{r:.008}),0,.14,0),...Li(n,.58,.36,it(mn,{rough:.5}),.07,.015),G(Q(.24,.035,.17,it("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),G(Jt(.05,.04,.09,it(Ji,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const t=n*.84,e=t*.5625,i=new di({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return tn(G(Q(n,.36,.4,it(Mo,{rough:.6}),{r:.015}),0,.1,0),...Li(n,.4,.1,it(mn),.08,.015),...Os(n,.3,.13,.2,3,it(mn)),G(Q(t+.03,e+.03,.035,it(mn,{rough:.4}),{r:.008}),0,.72,-.15),G(Q(t-.02,e-.02,.01,i,{r:0}),0,.745,-.129),G(Q(.5,.07,.09,it("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return tn(G(Q(n,.36,.4,it(Mo,{rough:.6}),{r:.015}),0,.1,0),...Li(n,.4,.1,it(mn),.08,.015),...Os(n,.3,.13,.2,3,it(mn)))},sideboard({width:n=1.6}){return tn(...Li(n,.42,.16,it(mn),.07,.015),G(Q(n,.6,.42,it(Ms,{rough:.6}),{r:.015}),0,.16,0),...Os(n,.54,.19,.21,4,it(Mo)),G(Jt(.07,.05,.26,it("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),G(Q(.3,.05,.2,it("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:t=6}){const i=it("#b48d63",{rough:.55}),s=tn(G(Q(n,.05,.95,i,{r:.02}),0,.71,0),...Li(n,.95,.71,it(mn,{rough:.5}),.1,.028),G(Jt(.16,.1,.07,it(Ji,{rough:.4})),0,.76,0)),o=Math.ceil(t/2);for(let r=0;r<t;r++){const a=r<o?1:-1,l=r<o?r:r-o,u=r<o?o:t-o,c=ma("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:t=3}){const e=tn(G(Q(n-.12,.88,.62,it("#39424f",{rough:.7}),{r:.015}),0,0,-.04),G(Q(n,.05,.86,it("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<t;i++){const s=-n/2+n/t*(i+.5);e.add(tn(G(Jt(.16,.16,.012,it(mn,{rough:.4})),s,0,.62),G(Jt(.015,.015,.64,it(bo,{rough:.3,metal:.8}),10),s,0,.62),G(Jt(.17,.15,.05,it("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:n=3,upper:t=!0}){const e=it("#e4e1da",{rough:.6}),i=it("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=tn(G(Q(n,.86,.6,e,{r:.008}),0,0,0),...Os(n,.78,.06,.3,s,i),G(Q(n+.02,.04,.63,it("#33363d",{rough:.35}),{r:.008}),0,.86,.005),G(Q(.58,.012,.5,it("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),G(Q(.5,.012,.38,it(bo,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),G(Jt(.015,.015,.24,it(bo,{rough:.25,metal:.9}),10),n/4,.9,-.22));return t&&o.add(G(Q(n,.72,.35,e,{r:.008}),0,1.48,-.125),...Os(n,.66,1.51,.05,s,i),G(Q(.7,.1,.42,it("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=it("#c5c9d0",{rough:.35,metal:.5});return tn(G(Q(.7,1.92,.68,n,{r:.025}),0,0,0),G(Q(.66,.008,.005,it("#7c8088"),{r:0}),0,1.25,.34),G(Q(.02,.5,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),G(Q(.02,.4,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:t="#7f8fb5"}){const i=it("#f1efea",{rough:1}),s=tn(G(Q(n+.1,.26,2.1+.04,it(Mo,{rough:.7}),{r:.03}),0,.04,0),G(Q(n+.16,1.02,.1,it(Ba(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),G(Q(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),G(Q(n+.05,.13,2.1*.63,it(t,{rough:1}),{r:.06}),0,.4,2.1*.17),G(Q(n+.06,.05,.3,it(Ba(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=G(Q(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return tn(G(Q(.46,.44,.4,it(Ms,{rough:.6}),{r:.015}),0,.06,0),...Li(.46,.4,.06,it(mn),.06,.014),G(Q(.4,.006,.005,it(Mo),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const t=tn(...Li(n,.45,.1,it(mn),.06,.015),G(Q(n,.74,.45,it(Ji,{rough:.6}),{r:.015}),0,.1,0),G(Jt(.09,.07,.18,it("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let e=1;e<3;e++)t.add(G(Q(n-.06,.006,.005,it("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:n=1.2}){const t=Es(Math.round(n*1e3)),e=[it("#3f7d52",{rough:.9}),it("#4f9462",{rough:.9}),it("#35694a",{rough:.9})],i=tn(G(Jt(.17,.12,.3,it("#d7d0c4",{rough:.8})),0,0,0),G(Jt(.15,.15,.02,it("#3a2c22",{rough:1})),0,.285,0),G(Jt(.015,.02,n*.55,it("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),u=t()*Math.PI*2,c=new ce(new md(.13+t()*.1,1),e[o%3]);c.position.set(Math.cos(u)*l*t(),a,Math.sin(u)*l*t()),c.scale.y=.75+t()*.3,i.add(c)}return i},vanity({width:n=1}){const t=new di({color:"#b9c7dc",roughness:.12,metalness:.9});return tn(G(Q(n,.62,.48,it(Ms,{rough:.6}),{r:.012}),0,.2,0),...Os(n,.56,.23,.24,2,it(Mo)),G(Q(n+.03,.04,.5,it(Ji,{rough:.25}),{r:.012}),0,.82,0),G(Jt(.19,.15,.1,it(Ji,{rough:.2})),0,.86,.02),G(Jt(.012,.012,.2,it(bo,{rough:.2,metal:.9}),10),0,.86,-.18),G(Q(n*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return tn(G(Q(1.7,.56,.78,it(Ji,{rough:.25}),{r:.1}),0,0,0),G(Q(1.5,.02,.58,it("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),G(Jt(.014,.014,.2,it(bo,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=it(Ji,{rough:.25}),t=G(Jt(.19,.13,.4,n),0,0,.1);t.scale.z=1.25;const e=G(Jt(.2,.2,.03,n),0,.4,.1);return e.scale.z=1.25,tn(G(Q(.38,.78,.17,n,{r:.03}),0,0,-.24),t,e)},desk({width:n=1.4,staff:t=!1,look:e=0}){const i=ma("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...PM(n),i];if(t){const o=ga({pose:"sit",look:e});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return tn(...s)},person({pose:n="stand",look:t=0,shirt:e,pants:i}){return n!=="sit"?ga({pose:n,look:t,shirt:e,pants:i}):tn(ma("#2b2e37"),ga({pose:n,look:t,shirt:e,pants:i}))},wardrobe({width:n=1.6,height:t=2.1}){return tn(G(Q(n,t,.6,it(Ji,{rough:.6}),{r:.015}),0,0,0),...Os(n,t-.08,.04,.3,Math.max(2,Math.round(n/.55)),it("#b9b6ae")))},bookshelf({width:n=1,height:t=1.8}){const e=Es(Math.round(n*100+t*7)),i=it(Ms,{rough:.6}),s=tn(G(Q(n,t,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(G(Q(.03,t,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(t-.03)*(a/o);if(s.add(G(Q(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+e()*.04,h=.2+e()*.1;s.add(G(Q(c,h,.2,it(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,e()<.12&&(u+=.12)}}return s},counter({width:n=2.4,depth:t=1.6,staff:e=!1,look:i=1}){const s=it(Ji,{rough:.45}),o=it(Ms,{rough:.5}),r=t/2,a=ma("#2b2e37");return a.position.z=r-1,tn(G(Q(n,1.08,.1,s,{r:.02}),0,0,r-.05),G(Q(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),G(Q(.1,1.08,t,s,{r:.02}),-n/2+.05,0,0),G(Q(.1,1.08,t,s,{r:.02}),n/2-.05,0,0),G(Q(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),G(Q(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),G(Q(.5,.32,.025,it(mn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...e?[G(ga({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:t=.9,height:e=1.78}){const i=t/2,s=it("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return tn(G(Q(n,e-.09,t,it("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),G(Q(n*.62,e*.17,.02,s,{r:.005}),0,e*.58,i+.012),G(Q(n*.7,.04,.16,it(bo,{rough:.35,metal:.6}),{r:.01}),0,e*.47,i+.07),G(Q(n+.016,.09,t+.016,it("#1f4e9c",{rough:.4}),{r:.02}),0,e-.09,0))},stairs({width:n=1,depth:t=2.8,height:e=2.9}){const i=Math.max(3,Math.round(e/.18)),s=e/i,o=t/i,r=it("#d9d4cb",{rough:.9}),a=it(Ms,{rough:.6}),l=new Fe;for(let f=0;f<i;f++){const m=t/2-o*(f+.5);l.add(G(Q(n,s*f+s-.03,o,r,{r:0}),0,0,m)),l.add(G(Q(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,m))}const u=it(mn,{rough:.5}),c=Math.atan2(e,t),h=Math.hypot(e,t),d=G(Q(.04,.04,h,u,{r:.015}),n/2-.03,e/2+.9,0);d.rotation.x=c,l.add(d);for(const f of[.1,.5,.9])l.add(G(Q(.025,.9,.025,u,{r:0}),n/2-.03,e*f,t/2-t*f));return l}},ja=Object.keys(Xp);function LM(n){const t=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"tvStand":return[t||1.5,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,n.depth||2.8];case"counter":return[t||2.4,n.depth||1.6];case"atm":return[t||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function DM(n){const t=new Fe;for(const e of n){const i=Xp[e.type];if(!i||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}const s=i(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=as.degToRad(e.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),t.add(s)}return t}const rc=n=>n==null?[]:Array.isArray(n)?n:[n],ac=n=>n.split(".")[1]||"",IM=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),UM={s:1,sec:1,min:60,h:3600};function hf(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const t=n.split(":").map(Number);return t.some(e=>!Number.isFinite(e))?null:t.length===3?t[0]*3600+t[1]*60+t[2]:t.length===2?t[0]*3600+t[1]*60:t[0]}if(typeof n=="object"){const t=e=>Number(n[e])||0;return t("days")*86400+t("hours")*3600+t("minutes")*60+t("seconds")+t("milliseconds")/1e3}return null}async function NM(n){const t=Xe(),e=new Map;if(!t?.states)return e;const i=t.states,s=t.entities||{},o=new Map;for(const[p,g]of Object.entries(s))g?.device_id&&o.set(g.device_id,[...o.get(g.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>t.callWS?.({type:"automation/config",entity_id:p}).then(g=>[p,g?.config],()=>[p,null])));let h=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await t.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,m=p=>rc(p).map(f).filter(Boolean),_=(p,g)=>{const w=p.action??p.service;return typeof w=="string"&&/\.turn_off$/.test(w)?[...m(p.target?.entity_id),...m(p.entity_id),...m(p.data?.entity_id)].includes(g):p.type==="turn_off"&&f(p.entity_id)===g};for(const[p,g]of c){if(!g)continue;const w=rc(g.actions??g.action).filter(P=>P&&P.enabled!==!1);for(const P of rc(g.triggers??g.trigger)){if(!P||P.enabled===!1)continue;const M=P.trigger??P.platform;if(M==="state"&&String(P.to)==="on"||M==="device"&&P.type==="turned_on")for(const L of m(P.entity_id)){const z=w.findIndex(b=>_(b,L));if(z<0)continue;const E=hf(P.for);let y=null;if(E)y={mode:"for",delay:E};else{const b=w.slice(0,z).filter(B=>B.delay!=null).reduce((B,k)=>B+(hf(k.delay)??NaN),0);b>0&&(y={mode:"delay",delay:b})}y&&l.set(L,[...l.get(L)||[],{...y,automation:p,name:i[p]?.attributes?.friendly_name||g.alias||p}])}}}for(const p of n.lights){const g=p.link?.service==="homeassistant"?p.link.id:null;if(!g)continue;const w=r(g),P=ac(g),M=(b,B)=>w.find(k=>a(k)===b)||(i[B]?B:null),C={entity:g,autos:l.get(g)||[]},L=M("auto_off_at",`sensor.${P}_auto_off_at`);L&&(C.tplink={at:L,enabled:M("auto_off_enabled",`switch.${P}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${P}_turn_off_in`)});const z=w.filter(b=>b.startsWith("number.")&&/timer|countdown/i.test(`${b} ${s[b]?.name||""}`)),E=(b,B)=>{let k=0;for(;k<b.length&&b[k]===B[k];)k++;return k},y=z.sort((b,B)=>E(ac(B),P)-E(ac(b),P))[0];y&&(C.countdown=y),(C.tplink||C.countdown||C.autos.length)&&e.set(p.id,C)}return e}function OM(n,t,e=Date.now(),i=new Map){const s=t[n.entity];if(!IM(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||t[n.tplink.enabled]?.state==="on")){const l=Date.parse(t[n.tplink.at]?.state),u=Number(t[n.tplink.minutes]?.state);l>e&&o.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=t[n.countdown],u=Number(l?.state)*(UM[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,h=i.get(n.countdown),d=h&&h.since===s.last_changed?Math.max(h.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>e&&o.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=t[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const h=Date.parse(u.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(c=h+l.delay*1e3)}c>e&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,u)=>l.ends-u.ends)[0],a=(r.ends-e)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function qp(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function FM(n){n=Math.max(0,Math.ceil(n));const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return t?`${t}:${s(e)}:${s(i)}`:`${e}:${s(i)}`}function lc(n){const t=Math.floor(n/3600),e=Math.round(n%3600/60);return[t?`${t} h`:"",e?`${e} min`:""].filter(Boolean).join(" ")||"0 min"}function kM(n,{sources:t,tick:e},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await NM(n)}catch{s=new Map}r||t?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=Xe()?.states;if(!c||!s.size)return;const h=new Map;for(const[d,f]of s){const m=OM(f,c,Date.now(),o);m&&h.set(d,m)}e?.(h)},i);return()=>{r=!0,clearInterval(u),clearInterval(l)}}const va=128,BM=.024;function zM(){const n=document.createElement("canvas");n.width=n.height=va;const t=n.getContext("2d"),e=new ls(n);e.colorSpace=an;const i=new Do(new Xs({map:e,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(BM),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=qp(r.left),u=r.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const h=va/2;return t.clearRect(0,0,va,va),t.beginPath(),t.arc(h,h,60,0,Math.PI*2),t.fillStyle="rgba(12, 16, 24, 0.82)",t.fill(),t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(h,h,50,0,Math.PI*2),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke(),t.beginPath(),t.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),t.strokeStyle=u?"#ff8a5c":"#ffc24d",t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,t.fillText(l,h,h-6),t.font="600 17px system-ui, sans-serif",t.globalAlpha=.7,t.fillText("off in",h,h+24),t.globalAlpha=1,e.needsUpdate=!0,!0}return{sprite:i,set:o}}const _a=192,ys=72,ff=.03,Yp=1200,Qa=n=>n==null?"none":n<800?"good":n<1200?"fair":n<2e3?"poor":"bad",Eu={none:"#8d96a8",good:"#3ccf7a",fair:"#f3c13a",poor:"#ff8a2a",bad:"#ff3b3b"};function HM(n="ppm"){const t=document.createElement("canvas");t.width=_a,t.height=ys;const e=t.getContext("2d"),i=new ls(t);i.colorSpace=an;const s=new Do(new Xs({map:i,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));s.scale.set(ff*(_a/ys),ff,1),s.renderOrder=11,s.visible=!1,s.raycast=()=>{};let o="";function r(a){const l=Number.isFinite(a);if(s.visible=l,!l)return;const u=`${Math.round(a)}`;if(u===o)return;o=u;const c=Eu[Qa(a)];e.clearRect(0,0,_a,ys),e.fillStyle="rgba(12, 14, 20, 0.84)",e.beginPath(),e.roundRect(4,6,_a-8,ys-12,(ys-12)/2),e.fill(),e.fillStyle=c,e.beginPath(),e.arc(30,ys/2,9,0,Math.PI*2),e.fill(),e.fillStyle="#fff",e.textBaseline="middle",e.font="700 30px system-ui, sans-serif",e.fillText(u,48,ys/2+1);const h=e.measureText(u).width;e.font="600 18px system-ui, sans-serif",e.globalAlpha=.7,e.fillText(n,54+h,ys/2+3),e.globalAlpha=1,i.needsUpdate=!0}return{sprite:s,set:r}}const er=[[2200,new qt("#ff9438")],[3e3,new qt("#ffbd7a")],[4200,new qt("#ffe2c2")],[6500,new qt("#dfe9ff")]];function GM(n,t=new qt){const e=Math.min(6500,Math.max(2200,n));for(let i=0;i<er.length-1;i++){const[s,o]=er[i],[r,a]=er[i+1];if(e<=r)return t.copy(o).lerp(a,(e-s)/(r-s))}return t.copy(er[er.length-1][1])}function za(n,t=new qt){return n.color?t.set(n.color):GM(n.temp,t)}const ji="#23262e";function Re(){return new di({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function So(n,t){const e=new Np(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=n,e.userData.canShadow=!0,e}function cn(n,t,{shadow:e=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new fl(16777215,0,i,2);return r.position.set(s,t,o),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const VM={ceiling(n,t){const e=n.y??t-.14;return{parts:[G(Jt(.012,.012,t-e-.05,it(ji),8),0,e+.05,0)],glow:[G(Jt(.27,.27,.055,Re(),40),0,e,0)],lights:[So(n.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(n,t){const e=n.y??1.8,i=new ce(new Ii(.17,32,20),Re());return i.position.set(0,e,0),{parts:[G(Jt(.006,.006,t-e-.15,it(ji),6),0,e+.15,0),G(Jt(.04,.05,.05,it(ji,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[i],lights:[So(n.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(n,t){const e=n.y??t-.16,i=[-.32,0,.32].map(s=>G(Jt(.055,.045,.1,Re(),20),s,e-.05,0));return{parts:[G(Q(.95,.03,.05,it(ji,{rough:.5}),{r:.01}),0,e+.05,0)],glow:i,lights:[So(n.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(n){const t=Jt(.14,.19,.3,Re(),32);return{parts:[G(Jt(.15,.16,.025,it(ji,{rough:.4,metal:.5})),0,0,0),G(Jt(.011,.011,1.3,it(ji,{rough:.4,metal:.5}),8),0,.02,0)],glow:[G(t,0,1.28,0)],lights:[cn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const t=n.y??.5;return{parts:[G(Jt(.065,.075,.02,it(ji,{rough:.4,metal:.5})),0,t,0),G(Jt(.01,.01,.18,it(ji,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[G(Jt(.085,.125,.17,Re(),28),0,t+.18,0)],lights:[cn(n.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},strip(n){const t=n.y??1,e=n.length??1,i=Math.max(1,Math.round(e/1)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(cn((n.intensity??1.6)/i,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[G(Q(e,.022,.022,Re(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}},chandelier(n,t){const e=n.y??t-.75,i=it("#c9a25a",{rough:.28,metal:.85}),s=Re(),o=[G(Jt(.008,.008,t-e-.12,i,8),0,e+.12,0),G(Jt(.07,.03,.06,i,20),0,t-.06,0),G(new ce(new Ii(.075,24,16),i),0,e+.05,0),G(Jt(.02,.05,.12,i,16),0,e-.1,0)],r=new ce(new vi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(G(r,0,e-.02,0));const a=[],l=6;for(let u=0;u<l;u++){const c=u/l*Math.PI*2,h=Math.cos(c)*.4,d=Math.sin(c)*.4,f=Q(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-c,o.push(G(f,0,e+.03,0)),o.push(G(Jt(.028,.02,.05,i,14),h,e+.03,d));const m=new ce(new Ii(.038,16,12),s);m.scale.y=1.35,a.push(G(m,h,e+.12,d))}for(let u=0;u<12;u++){const c=(u+.5)/12*Math.PI*2,h=new ce(new gd(.022),s);h.scale.y=1.8,a.push(G(h,Math.cos(c)*.4,e-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[cn(n.intensity??9,e+.05)],hit:[1,.9,1,e]}},sconce(n){const t=n.y??1.8,e=it("#b8925a",{rough:.35,metal:.75});return{parts:[G(Q(.07,.16,.02,e,{r:.006}),0,t-.08,.11),G(Q(.03,.025,.07,e,{r:.004}),0,t-.012,.14)],glow:[G(Jt(.05,.05,.2,Re(),24),0,t-.1,.2)],lights:[cn(n.intensity??1.6,t+.14,{shadow:!1,distance:2.6,z:.2}),cn(n.intensity??1.6,t-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,t]}},mirror(n){const t=n.y??1.95,e=n.length??.8,i=Math.max(1,Math.round(e/.8)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(cn((n.intensity??2.2)/i,t-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[G(Q(e,.045,.04,it("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,t-.0225,.12)],glow:[G(Q(e-.02,.014,.012,Re(),{r:.004}),0,t-.04,.142)],lights:s,hit:[e+.2,.3,.4,t]}},track(n,t){const e=n.y??t-.03,i=n.length??2,s=it("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[G(Q(i,.035,.045,s,{r:.006}),0,e-.035,0)],a=[];for(let c=0;c<o;c++){const h=-i/2+i/o*(c+.5);r.push(G(Jt(.008,.008,.05,s,8),h,e-.085,0)),r.push(G(Jt(.035,.04,.12,s,18),h,e-.2,0)),a.push(G(Jt(.03,.03,.006,Re(),18),h,e-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let c=0;c<l;c++){const h=-i/2+i/l*(c+.5),d=So((n.intensity??18)/l,e-.22);d.position.x=h,d.target.position.x=h,c>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:r,glow:a,lights:u,hit:[i+.2,.4,.4,e-.15]}},linear(n,t){const e=n.y??t-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(cn((n.intensity??4)/s,e-.18,{shadow:!1,distance:4,x:a}))}return{parts:[G(Q(i,.02,.07,it("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,e-.02,0)],glow:[G(Q(i-.02,.008,.05,Re(),{r:.002}),0,e-.026,0)],lights:o,hit:[i+.2,.35,.4,e-.1]}},cove(n,t){const e=n.y??t-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(cn((n.intensity??2)/s,e+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[G(Q(i,.1,.035,it("#ece9e2",{rough:.9}),{r:.004}),0,e,.05),G(Q(i,.02,.16,it("#ece9e2",{rough:.9}),{r:.004}),0,e,-.03)],glow:[G(Q(i-.04,.012,.012,Re(),{r:.003}),0,e+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,e]}},garden(n){const t=n.y??0,e=it("#2b2e33",{rough:.55,metal:.35});return{parts:[G(Jt(.05,.06,.5,e,20),0,t,0),G(Jt(.075,.075,.025,e,24),0,t+.58,0)],glow:[G(Jt(.052,.052,.08,Re(),20),0,t+.5,0)],lights:[cn(n.intensity??1.4,t+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,t+.3]}},downlight(n,t){const e=n.y??t-.01;return{parts:[G(Jt(.065,.065,.012,it("#e9e9ea",{rough:.4}),28),0,e-.012,0)],glow:[G(Jt(.047,.047,.006,Re(),24),0,e-.017,0)],lights:[So(n.intensity??8,e-.03)],hit:[.35,.3,.35,e-.08]}},pictureLight(n){const t=n.y??2,e=n.length??.6,i=it("#b8925a",{rough:.3,metal:.8}),s=Q(.02,.02,.14,i,{r:.006});return{parts:[G(Q(.06,.08,.015,i,{r:.006}),0,t-.04,.11),G(s,0,t-.01,.18),G(Q(e,.03,.06,i,{r:.012}),0,t-.015,.26)],glow:[G(Q(e-.04,.006,.03,Re(),{r:.002}),0,t-.021,.255)],lights:[cn(n.intensity??1.1,t-.15,{shadow:!1,distance:1.8,z:.2})],hit:[e+.2,.3,.4,t]}},stepLight(n){const t=n.y??.3;return{parts:[G(Q(.12,.07,.015,it("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,t-.035,.11)],glow:[G(Q(.09,.012,.01,Re(),{r:.003}),0,t-.026,.118)],lights:[cn(n.intensity??.6,t-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,t]}},uplight(n){const t=n.y??0;return{parts:[G(Jt(.075,.075,.012,it("#8d9299",{rough:.35,metal:.8}),28),0,t,0)],glow:[G(Jt(.055,.055,.014,Re(),24),0,t+.001,0)],lights:[cn(n.intensity??1.4,t+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,t+.1]}},lantern(n){const t=n.y??2.1,e=it("#1f2125",{rough:.5,metal:.4}),i=Jt(.01,.13,.08,e,4);return i.rotation.y=Math.PI/4,{parts:[G(Q(.06,.16,.02,e,{r:.006}),0,t-.08,.11),G(Q(.03,.03,.1,e,{r:.006}),0,t+.02,.16),G(Q(.17,.02,.17,e,{r:.004}),0,t-.3,.27),G(i,0,t-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>G(Q(.015,.26,.015,e,{r:0}),s*.078,t-.28,.27+o*.078))],glow:[G(Q(.13,.22,.13,Re(),{r:.01}),0,t-.27,.27)],lights:[cn(n.intensity??1.8,t-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,t-.15]}},cluster(n,t){const e=n.y??t-.9,i=it("#1d1f24",{rough:.5}),s=[G(Jt(.12,.12,.025,i,28),0,t-.025,0)],o=[],r=Re(),a=[0,.18,.08,.26,.12];return a.forEach((l,u)=>{const c=u/a.length*Math.PI*2,h=u===0?0:.17,d=Math.cos(c)*h,f=Math.sin(c)*h,m=e+.15-l;s.push(G(Jt(.004,.004,t-m-.07,i,6),d,m+.07,f)),o.push(G(new ce(new Ii(.075,24,16),r),d,m,f))}),{parts:s,glow:o,lights:[cn(n.intensity??7,e)],hit:[.7,.8,.7,e]}},ring(n,t){const e=n.y??t-.8,i=(n.length??.8)/2,s=new ce(new vi(i,.022,12,96),Re());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(G(Jt(.003,.003,t-e,it("#1d1f24"),6),Math.cos(a)*i,e,Math.sin(a)*i))}return{parts:o,glow:[G(s,0,e,0)],lights:[cn(n.intensity??7,e-.05)],hit:[i*2+.2,.4,i*2+.2,e]}},flood(n){const t=n.y??2.6,e=it("#2a2c30",{rough:.45,metal:.5}),i=new Fe;i.add(G(Q(.24,.17,.07,e,{r:.012}),0,-.085,0)),i.add(G(Q(.2,.13,.01,Re(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,t-.05,.24);const s=i.children[1],o=So(n.intensity??14,t-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[G(Q(.05,.05,.14,e,{r:.008}),0,t-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,t-.1]}},evCharger(n){const t=n.y??1.2,e=it("#eceef0",{rough:.35}),i=it("#18191d",{rough:.6}),s=new ce(new vi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new ce(new vi(.045,.008,8,40),Re());return{parts:[G(Q(.24,.36,.1,e,{r:.03}),0,t-.18,.16),G(Q(.19,.3,.004,i,{r:.02}),0,t-.15,.211),G(s,.17,t-.06,.16),G(Q(.05,.09,.05,i,{r:.012}),.17,t-.24,.17)],glow:[G(o,0,t+.02,.215)],lights:[cn(.25,t,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,t-.05]}},car(n){if(n.body==="suv")return XM(n);const t=it(n.paint||"#d6d9dc",{rough:.25,metal:.55}),e=it("#1b2633",{rough:.08,metal:.4}),i=it("#141518",{rough:.8}),s=it("#b9bdc3",{rough:.3,metal:.85}),o=[G(Q(1.86,.5,4.6,t,{r:.16}),0,.2,0),G(Q(1.62,.5,2.5,e,{r:.22}),0,.64,-.25),G(Q(1.5,.06,2,t,{r:.03}),0,1.11,-.3),G(Q(1.7,.05,1.2,t,{r:.03}),0,.68,1.55),G(Q(1.66,.12,.04,it("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),G(Q(1.66,.06,.04,it("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const u of[-1,1]){const c=Jt(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(G(c,l*.82,.34,u*1.45));const h=Jt(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(G(h,l*.95,.34,u*1.45))}o.push(G(Q(.08,.06,.2,t,{r:.02}),l*.95,.78,.55))}const r=Q(.02,.09,.14,Re(),{r:.01}),a=Q(1.2,.015,.02,Re(),{r:.006});return{parts:o,glow:[G(r,-.935,.66,-1.5),G(a,0,.74,.7)],lights:[cn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,t){const e=n.length??2.4,i=n.y??t-.08,s=it(n.color||"#d8cbb8",{rough:.95}),o=Jt(.014,.014,e+.2,it("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(e+.2)/2,0),o.rotation.z=Math.PI/2;const r=u=>{const c=new Fe,h=8,d=e/2/h;for(let f=0;f<h;f++){const m=(f+.5)*d*-u;c.add(G(Q(d*1.08,i-.04,.025,s,{r:.008}),m,.02,.2+(f%2?.025:-.005)))}return c.position.x=u*e/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[G(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:u=>{const c=1-.82*u;a.scale.x=c,l.scale.x=c},hit:[e,i,.5,i/2]}},shutter(n){const t=n.length??1.4,e=n.y??2.25,i=n.drop??1.4,s=it("#e6e4df",{rough:.5}),o=it("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new Fe;l.userData.anim=!0;const u=[];for(let h=0;h<a;h++){const d=G(Q(t,r-.008,.02,o,{r:.006}),0,e-.18-(h+1)*r,.2);u.push(d),l.add(d)}const c=G(Q(t,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[G(Q(t+.08,.18,.22,s,{r:.02}),0,e-.18,.21),G(Q(.03,i,.04,s,{r:.006}),-t/2-.015,e-.18-i,.2),G(Q(.03,i,.04,s,{r:.006}),t/2+.015,e-.18-i,.2),l],glow:[],lights:[],cover:h=>{const d=Math.round(a*(1-h));u.forEach((f,m)=>{f.visible=m<d}),c.position.y=e-.18-d*r-.035},hit:[t+.2,i+.2,.5,e-i/2]}},switch(n){const t=n.y??1.2;return{parts:[G(Q(.085,.125,.012,it("#ecebe6",{rough:.5}),{r:.006}),0,t-.0625,.11)],glow:[G(Q(.032,.062,.014,Re(),{r:.004}),0,t-.031,.12)],lights:[],hit:[.32,.34,.32,t]}},outlet(n){const t=n.y??.3,e=it("#3a3d44",{rough:.6});return{parts:[G(Q(.075,.12,.012,it("#ecebe6",{rough:.5}),{r:.006}),0,t-.06,.11),G(Q(.03,.028,.004,e,{r:.003}),0,t+.014,.118),G(Q(.03,.028,.004,e,{r:.003}),0,t-.042,.118)],glow:[G(Q(.012,.012,.006,Re(),{r:.002}),.026,t+.042,.12)],lights:[],hit:[.3,.32,.3,t]}},ceilingFan(n,t){const e=n.y??t-.42,i=it("#9aa0a8",{rough:.35,metal:.7}),s=new Fe;for(let o=0;o<4;o++){const r=G(Q(.62,.012,.13,it("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Fe;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=e+.08,{parts:[G(Jt(.012,.012,t-e-.12,i,8),0,e+.12,0),G(Jt(.11,.13,.1,i,24),0,e+.04,0),s],glow:n.hasLight===!1?[]:[G(new ce(new Ii(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Re()),0,e+.04,0)],lights:n.hasLight===!1?[]:[cn(n.intensity??6,e-.1)],spin:s,hit:[1.2,.5,1.2,e+.05]}},floorFan(n){const t=n.y??0,e=t+.2,i=.16,s=it("#1c1e22",{rough:.55}),o=it("#2c3036",{rough:.45,metal:.3}),r=(_,p,g,w,P)=>{const M=new ce(_,p);return M.position.set(g,w,P),M},a=(_,p,g,w=o)=>r(new vi(_,p,6,48),w,0,e,g),l=r(new wn(i,i,.11,48,1,!0),s,0,e,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=li;const u=_=>Array.from({length:8},(p,g)=>{const w=r(new wn(.0025,.0025,i*2-.01,4),o,0,e,_);return w.rotation.z=g*Math.PI/8,w}),c=r(new wn(.065,.075,.07,28),s,0,e,-.085);c.rotation.x=Math.PI/2;const h=r(new wn(.035,.035,.008,24),it("#3a3e46",{rough:.4,metal:.4}),0,e,.06);h.rotation.x=Math.PI/2;const d=new Fe;for(let _=0;_<3;_++){const p=new Fe;p.add(G(Q(.12,.075,.006,it("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=_*Math.PI*2/3,d.add(p)}d.position.set(0,e,.012);const f=_=>G(Q(.022,e-t+.01,.035,s,{r:.008}),_,t+.02,0),m=_=>{const p=r(new wn(.026,.026,.02,20),o,_,e,0);return p.rotation.z=Math.PI/2,p};return{parts:[G(Q(.38,.035,.2,s,{r:.016}),0,t,-.01),G(Jt(.022,.022,.014,o,20),.12,t+.035,.05),f(-i-.014),f(i+.014),m(-i-.03),m(i+.03),l,c,h,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,e]}},fan(n){const t=it(ji,{rough:.5,metal:.3}),e=new Fe;for(let i=0;i<3;i++){const s=new Fe;s.add(G(Q(.16,.06,.01,it("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,e.add(s)}return e.position.set(0,1.05,.08),{parts:[G(Jt(.16,.18,.03,t,24),0,0,0),G(Jt(.015,.015,.97,t,8),0,.03,0),G(Jt(.07,.07,.12,t,20),0,1,0),G(new ce(new vi(.2,.008,6,40),t),0,1.05,.09),e],glow:[G(Q(.02,.02,.01,Re()),0,.98,.07)],lights:[],spin:e,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const t=n.y??.95,e=n.length??1.25,i=new di({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new vl;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[G(Q(e+.03,e*.58,.04,it("#15171c",{rough:.4}),{r:.01}),0,t-e*.29,0),...n.surface?[G(Q(.3,.02,.18,it("#15171c",{rough:.4}),{r:.006}),0,t-e*.29-.03,.02),G(Q(.06,.03,.03,it("#15171c",{rough:.4})),0,t-e*.29-.03,0)]:[]],glow:[G(Q(e,e*.55,.01,i,{r:.004}),0,t-e*.275,.022)],glowScale:s?.42:.3,lights:[cn(n.intensity??1.2,t,{shadow:!1,distance:3,z:.4})],hit:[e+.2,e*.65,.4,t]}},soundbar(n){const t=n.y??.55,e=n.length??1.2;return{parts:[G(Q(e,.065,.12,it("#16181d",{rough:.55}),{r:.025}),0,t-.0325,0),G(Q(e-.04,.045,.004,it("#23262d",{rough:.9}),{r:.01}),0,t-.022,.061)],glow:[G(Q(.05,.008,.004,Re(),{r:.002}),e*.3,t-.014,.064)],lights:[],hit:[e+.2,.35,.4,t+.03]}},speaker(n){const t=n.y??.9,e=it("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[G(Jt(.11,.12,.02,e,20),0,0,0),G(Jt(.012,.012,t-.1,e,8),0,.02,0)],G(Q(.14,.2,.13,e,{r:.015}),0,t-.1,0),G(Jt(.045,.045,.006,it("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,t-.03,.066),G(Jt(.018,.018,.006,it("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,t+.045,.066)],glow:[G(Q(.012,.012,.004,Re()),.045,t+.08,.066)],lights:[],hit:[.4,t+.3,.4,(t+.3)/2]}},washer(n){return pf(n,"#9cc8ff")},fridge(){const n=it("#c5c9d0",{rough:.35,metal:.5}),t=it("#70747c",{metal:.7,rough:.3});return{parts:[G(Q(.7,1.92,.68,n,{r:.025}),0,0,0),G(Q(.66,.008,.005,it("#7c8088"),{r:0}),0,1.25,.34),G(Q(.02,.5,.03,t,{r:.008}),-.26,1.34,.35),G(Q(.02,.4,.03,t,{r:.008}),-.26,.76,.35)],glow:[G(Q(.06,.02,.006,Re(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return pf(n,"#ffc48a")},presence(n){const t=n.y??1;return{parts:[G(Q(.07,.05,.025,it("#e9ebee",{rough:.5}),{r:.008}),0,t-.025,0)],glow:[G(Q(.012,.012,.004,Re(),{r:.002}),.02,t+.008,.014)],lights:[],hit:[.35,.35,.35,t]}},leak(){const n=it("#eef0f2",{rough:.45}),t=new ce(new ul(.5,40),new di({color:"#2f8fff",emissive:"#0a3a8a",roughness:.05,metalness:.2,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.rotation.x=-Math.PI/2,t.position.y=.03,t.visible=!1,t.userData.anim=!0,t.material.userData.live=!0,{parts:[G(Jt(.045,.05,.024,n),0,0,0),t],glow:[G(Jt(.012,.012,.004,Re(),16),0,.024,0)],lights:[],hit:[.35,.25,.35,.05],fx:e=>{t.visible=e>.01,t.material.opacity=.55*Math.min(1,e*1.5),t.scale.setScalar(.25+.75*e)}}},gas(n){const t=n.y??2.1,e=it("#eceef0",{rough:.4}),i=it("#b9bec6",{rough:.6});return{parts:[G(Q(.1,.13,.045,e,{r:.012}),0,t-.065,.13),G(Q(.06,.05,.004,i,{r:.004}),0,t-.045,.153)],glow:[G(Q(.016,.016,.006,Re(),{r:.003}),0,t+.03,.153)],lights:[],hit:[.35,.38,.35,t]}},co2(n){const t=n.y??1.5;return{parts:[G(Q(.11,.11,.03,it("#f1f2f4",{rough:.4}),{r:.014}),0,t-.055,.12),G(Q(.075,.045,.003,it("#1b1e24",{rough:.3}),{r:.004}),0,t-.005,.136)],glow:[G(Q(.06,.012,.004,Re(),{r:.002}),0,t-.04,.136)],lights:[],hit:[.35,.35,.35,t],readout:!0}},valve(n){const t=n.y??.5,e=n.medium==="gas",i=.18,s=it(e?"#c9a227":"#a7b0ba",{rough:.3,metal:.85}),o=it("#c8a050",{rough:.28,metal:.9}),r=it(e?"#f2c230":"#2f7fd8",{rough:.4}),a=(g,w,P,M=20)=>{const C=new ce(new wn(g,g,w,M),P);return C.rotation.z=Math.PI/2,C},l=a(.03,.9,s);l.position.set(0,t,i);const u=a(.07,.16,o,24);u.position.set(0,t,i);const c=a(.05,.04,o,6);c.position.set(-.1,t,i);const h=a(.05,.04,o,6);h.position.set(.1,t,i);const d=new ce(new wn(.018,.018,.07,12),o);d.position.set(0,t+.1,i);const f=new Fe;f.position.set(0,t+.14,i);const m=new ce(new wn(.036,.036,.035,20),r),_=Q(.34,.03,.06,r,{r:.012});_.position.set(.15,-.015,0);const p=Q(.12,.045,.075,it("#1d2026",{rough:.8}),{r:.018});return p.position.set(.27,-.022,0),f.add(m,_,p),f.userData.anim=!0,{parts:[l,c,h,u,d,f],glow:[G(Jt(.014,.014,.006,Re(),16),0,t+.158,i)],lights:[],hit:[.6,.45,.5,t+.05],fx:g=>{f.rotation.y=-(1-g)*Math.PI/2},slow:!0}},siren(n){const t=n.y??2.5,e=it("#e9ebee",{rough:.45}),i=Re();return{parts:[G(Q(.22,.26,.08,e,{r:.03}),0,t-.13,.14),G(Q(.16,.1,.01,it("#2b2e35",{rough:.7}),{r:.01}),0,t-.1,.183)],glow:[G(Q(.18,.06,.05,i,{r:.02}),0,t+.06,.15)],lights:[],hit:[.5,.5,.45,t],strobe:!0}},bike(){const n=it("#2b3038",{rough:.35,metal:.6}),t=it("#15171b",{rough:.8}),e=it("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(L,z,E=.022,y=n)=>{const b=new K(0,L[0],L[1]),B=new K(0,z[0],z[1]),k=new ce(new wn(E,E,b.distanceTo(B),12),y);return k.position.copy(b).add(B).multiplyScalar(.5),k.quaternion.setFromUnitVectors(new K(0,1,0),B.clone().sub(b).normalize()),k},a=L=>{const z=[],E=new ce(new vi(i,.03,10,48),t),y=new ce(new vi(i-.035,.011,8,48),e);for(const B of[E,y])B.rotation.y=Math.PI/2,B.position.set(0,s,L),z.push(B);for(let B=0;B<8;B++){const k=new ce(new wn(.003,.003,(i-.04)*2,4),e);k.rotation.x=B*Math.PI/8,k.position.set(0,s,L),z.push(k)}const b=new ce(new wn(.03,.03,.1,16),e);return b.rotation.z=Math.PI/2,b.position.set(0,s,L),z.push(b),z},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],h=[.7,.46],d=new ce(new wn(.075,.075,.07,24),it("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-o);const f=new ce(new wn(.09,.09,.008,28),e);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const m=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,e);m.position.x=.07;const _=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],g=[Math.sin(_)*.06,-Math.cos(_)*.06],w=new ce(new Vn(.09,.4,.085),it("#1d2026",{rough:.45}));w.rotation.x=_,w.position.set(0,p[0]+g[0]*.9,p[1]+g[1]*.9);const P=new ce(new Vn(.094,.16,.012),Re());P.rotation.x=_,P.position.set(0,p[0]+g[0]*1.55,p[1]+g[1]*1.55);const M=G(Q(.15,.05,.26,t,{r:.02}),0,.93,-.28),C=new ce(new wn(.014,.014,.62,12),t);return C.rotation.z=Math.PI/2,C.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),d,f,m,w,M,C,r(l,h,.03),r(l,u,.024),r(u,c,.022),r(h,c,.03),r(l,[s,-o],.015),r([u[0]-.03,u[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(u,[.93,-.25],.014,e),r(c,[1.02,.34],.016)],glow:[P],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const t=n.length??.4,e=n.y??0;return{parts:[G(Q(t,t,t,it("#c9ccd2",{rough:.6}),{r:.03}),0,e,0)],glow:[G(Q(.03,.03,.006,Re()),t*.3,e+t*.8,t/2+.003)],lights:[],hit:[t+.2,t+.2,t+.2,e+t/2]}}};function pf(n,t){const o=it("#eef0f2",{rough:.45}),r=it("#b9bec7",{rough:.25,metal:.8}),a=it("#2a2e36",{rough:.5}),l=new Fe,u=new di({color:"#1b2230",roughness:.15,emissive:t,emissiveIntensity:0}),c=G(new ce(new ul(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const f=G(Q(.025,.1,.01,it("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),m=new Fe;m.add(f),m.rotation.z=d*Math.PI*2/3,l.add(m)}l.position.set(0,.4,.6/2+.012);const h=new ce(new vi(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[G(Q(.6,.85,.6,o,{r:.03}),0,0,0),G(Q(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),G(Jt(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[c,G(Q(.03,.012,.006,Re(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let nr=null;function WM(){if(nr)return nr;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.strokeStyle="#ffffff",t.lineWidth=10,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),t.globalAlpha=.35,t.lineWidth=22,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),nr=new ls(n),nr.userData.shared=!0,nr}const mf=new qt,xa={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class $M{constructor(t,e){this.cfg=t,this.id=t.id;const i=VM[t.type](t,e);this.group=new Fe,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=as.degToRad(t.rot||0),this.model=new Fe,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.fx=i.fx||null,this.slow=!!i.slow,this.strobe=!!i.strobe,this.alarm=["leak","gas","co2","siren"].includes(t.type),this.alarmClock=0,this.spinOn=t.fanString!=="off",this.lightOn=!(t.type==="ceilingFan"&&t.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Do(new Xs({map:WM(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],xa[t.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,xa[t.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring),this.readout=i.readout?HM("ppm"):null,this.readout&&(this.readout.sprite.position.set(0,i.hit[3]+.5,xa[t.type]??.12),this.group.add(this.readout.sprite)),this.tag=null,this.tag&&(this.tag.sprite.position.set(0,i.hit[3]+.3,xa[t.type]??.12),this.group.add(this.tag.sprite));for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new ce(new Vn(s,o,r),new ui),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new qt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:i=0}={}){if(this.readout){const o=Number.isFinite(t.value)?t.value:this.cfg.link?.id?null:t.on?1480:620;this.readout.set(o),this.co2Alarm=(o??0)>=Yp,t={...t,value:o,on:o!=null,color:Eu[Qa(o)]}}this.tag&&this.paintTag(t);const s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,za(t,this.goalColor),this.delay=i,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}paintTag(t){const e=this.cfg.type,i={leak:"#1f6fd1",gas:"#d9480f",co2:"#2b2f38",valve:this.cfg.medium==="gas"?"#c79a00":"#1f7fd1",siren:"#b3261e"}[e];let s;e==="valve"?s=t.on?"#3ccf7a":"#ff3b3b":e==="siren"?s=t.on?"#ff3b3b":"rgba(255,255,255,0.55)":e==="co2"?s=Eu[Qa(Number.isFinite(t.value)?t.value:t.on?1500:null)]:s=t.on?"#ff3b3b":"#3ccf7a",this.tag.set(s,e==="valve"&&!t.on?"#4a4f58":i),this.readout&&Number.isFinite(t.value)?this.tag.sprite.visible=!1:this.tag.sprite.visible=!0}bump(){this.pulse=1}setTimer(t){if(!t)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=zM(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=t.left;const e=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(t)||e}highlight(t=4){this.flash=t,this.ring.visible=!0}update(t){let e=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-t);const s=this.flash,o=Math.min(1,s/.4);this.ring.material.opacity=o*(.55+.45*Math.sin(s*9)),this.ring.scale.setScalar(.55+.12*Math.sin(s*9)),s===0&&(this.ring.visible=!1),e=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+t,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),e=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.alarm&&this.goal>.5&&(this.cfg.type!=="co2"||this.co2Alarm)){this.alarmClock+=t;const s=this.alarmClock;if(this.flash||(this.ring.visible=!0,this.ring.material.color.set("#ff3030"),this.ring.material.opacity=.45+.45*Math.abs(Math.sin(s*4)),this.ring.scale.setScalar(.7+.35*(s*1.3%1))),this.strobe){const o=s*2.5%1<.35;for(const r of this.glow)r.emissive.set(o?"#ff1a1a":"#330000"),r.emissiveIntensity=o?4:.3}e=!0}else this.alarmClock&&(this.alarmClock=0,this.flash||(this.ring.visible=!1,this.ring.material.color.set("#59a8ff")),this.write(),e=!0);if(this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=t*9*this.level,e=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const s of this.lights)s.color.copy(this.movie.color);e=!0}return this.step(t)||e}step(t){if(this.delay>0)return this.delay-=t,!0;const e=1-Math.exp(-t*(this.coverFx||this.slow?1.4:this.fx?2:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const t=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);const e=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=e+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(mf.set("#5b6b93")),s.color.copy(mf.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level),this.fx&&this.fx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function XM(n){const t=it(n.paint||"#4a4f57",{rough:.22,metal:.6}),e=it("#141c26",{rough:.06,metal:.45}),i=it("#121316",{rough:.85}),s=it("#2a2c31",{rough:.6}),o=it("#c3c7cd",{rough:.28,metal:.85}),r=[G(Q(1.96,.2,4.7,s,{r:.06}),0,.26,0),G(Q(1.94,.62,4.74,t,{r:.12}),0,.42,0),G(Q(1.8,.6,2.9,e,{r:.08}),0,1.02,-.32),G(Q(1.84,.08,2.95,t,{r:.04}),0,1.6,-.32),G(Q(1.86,.05,1.55,t,{r:.03}),0,1,1.55),G(Q(1.86,.08,.05,it("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),G(Q(1.3,.22,.04,i,{r:.03}),0,.6,2.37),G(Q(1.8,.07,.04,it("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const u of[-1,1]){r.push(G(Q(.04,.04,2.4,o,{r:.015}),u*.78,1.66,-.32)),r.push(G(Q(.1,.08,.22,t,{r:.02}),u*1.02,1.08,.95));for(const c of[-1,1]){const h=Jt(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(G(h,u*.86,.4,c*1.5));const d=Jt(.27,.27,.02,o,22);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(G(d,u*1.01,.4,c*1.5)),r.push(G(Q(.06,.12,1.02,s,{r:.03}),u*.99,.78,c*1.5))}}const a=Q(.02,.09,.14,Re(),{r:.01}),l=Q(1.4,.015,.02,Re(),{r:.006});return{parts:r,glow:[G(a,-.985,.9,-1.6),G(l,0,1.04,.85)],lights:[cn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const gf=new bi,ya=new K;class Kp extends jg{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new ke(t,3)),this.setAttribute("uv",new ke(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Mu(e,6,1);return this.setAttribute("instanceStart",new Fi(i,3,0)),this.setAttribute("instanceEnd",new Fi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Mu(e,6,1);return this.setAttribute("instanceColorStart",new Fi(i,3,0)),this.setAttribute("instanceColorEnd",new Fi(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new kg(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),gf.setFromBufferAttribute(e),this.boundingBox.union(gf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oo),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)ya.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(ya)),ya.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(ya));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Ht.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ie},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};qn.line={uniforms:qs.merge([Ht.common,Ht.fog,Ht.line]),vertexShader:`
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
		`};class Zp extends pn{constructor(t){super({type:"LineMaterial",uniforms:qs.clone(qn.line.uniforms),vertexShader:qn.line.vertexShader,fragmentShader:qn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const cc=new Ze,vf=new K,_f=new K,bn=new Ze,Sn=new Ze,Ri=new Ze,uc=new K,dc=new Je,En=new rv,xf=new K,Ma=new bi,ba=new Oo,Pi=new Ze;let Ui,Gs;function yf(n,t,e){return Pi.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Pi.multiplyScalar(1/Pi.w),Pi.x=Gs/e.width,Pi.y=Gs/e.height,Pi.applyMatrix4(n.projectionMatrixInverse),Pi.multiplyScalar(1/Pi.w),Math.abs(Math.max(Pi.x,Pi.y))}function qM(n,t){const e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){En.start.fromBufferAttribute(s,a),En.end.fromBufferAttribute(o,a),En.applyMatrix4(e);const u=new K,c=new K;Ui.distanceSqToSegment(En.start,En.end,c,u),c.distanceTo(u)<Gs*.5&&t.push({point:c,pointOnLine:u,distance:Ui.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function YM(n,t,e){const i=t.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),h=-t.near;Ui.at(1,Ri),Ri.w=1,Ri.applyMatrix4(t.matrixWorldInverse),Ri.applyMatrix4(i),Ri.multiplyScalar(1/Ri.w),Ri.x*=o.x/2,Ri.y*=o.y/2,Ri.z=0,uc.copy(Ri),dc.multiplyMatrices(t.matrixWorldInverse,r);for(let d=0,f=c;d<f;d++){if(bn.fromBufferAttribute(l,d),Sn.fromBufferAttribute(u,d),bn.w=1,Sn.w=1,bn.applyMatrix4(dc),Sn.applyMatrix4(dc),bn.z>h&&Sn.z>h)continue;if(bn.z>h){const P=bn.z-Sn.z,M=(bn.z-h)/P;bn.lerp(Sn,M)}else if(Sn.z>h){const P=Sn.z-bn.z,M=(Sn.z-h)/P;Sn.lerp(bn,M)}bn.applyMatrix4(i),Sn.applyMatrix4(i),bn.multiplyScalar(1/bn.w),Sn.multiplyScalar(1/Sn.w),bn.x*=o.x/2,bn.y*=o.y/2,Sn.x*=o.x/2,Sn.y*=o.y/2,En.start.copy(bn),En.start.z=0,En.end.copy(Sn),En.end.z=0;const _=En.closestPointToPointParameter(uc,!0);En.at(_,xf);const p=as.lerp(bn.z,Sn.z,_),g=p>=-1&&p<=1,w=uc.distanceTo(xf)<Gs*.5;if(g&&w){En.start.fromBufferAttribute(l,d),En.end.fromBufferAttribute(u,d),En.start.applyMatrix4(r),En.end.applyMatrix4(r);const P=new K,M=new K;Ui.distanceSqToSegment(En.start,En.end,M,P),e.push({point:M,pointOnLine:P,distance:Ui.origin.distanceTo(M),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class Mf extends ce{constructor(t=new Kp,e=new Zp({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let r=0,a=0,l=e.count;r<l;r++,a+=2)vf.fromBufferAttribute(e,r),_f.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+vf.distanceTo(_f);const o=new Mu(s,2,1);return t.setAttribute("instanceDistanceStart",new Fi(o,1,0)),t.setAttribute("instanceDistanceEnd",new Fi(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Ui=t.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Gs=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),ba.copy(a.boundingSphere).applyMatrix4(r);let u;if(i)u=Gs*.5;else{const h=Math.max(s.near,ba.distanceToPoint(Ui.origin));u=yf(s,h,l.resolution)}if(ba.radius+=u,Ui.intersectsSphere(ba)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Ma.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=Gs*.5;else{const h=Math.max(s.near,Ma.distanceToPoint(Ui.origin));c=yf(s,h,l.resolution)}Ma.expandByScalar(c),Ui.intersectsBox(Ma)!==!1&&(i?qM(this,e):YM(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(cc),this.material.uniforms.resolution.value.set(cc.z,cc.w))}}const zn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},hc={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},KM={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},Jp={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Sa=72,ZM=2.5,bf=.02;class JM{constructor(t){this.cfg=t,this.id=t.id,this.group=new Fe,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=Jp[t.wall];const e=new Fe;e.position.z=.1+.105;const i=it("#f3f4f6",{rough:.35});this.led=new di({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=Q(.8,.012,.075,it("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Fe,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new ls(this.canvas),this.tex.colorSpace=an;const s=it("#fbfbfc",{rough:.18}),o=it("#d9dce1",{rough:.5}),r=[];for(let u=0;u<7;u++)r.push(G(Q(.84,.004,.008,o,{r:0}),0,.145,-.075+u*.022));this.screen=new ce(new Hi(.1,.0375),new ui({map:this.tex,toneMapped:!1}));const a=t.type||"ac";a==="ac"?e.add(G(Q(.94,.29,.21,i,{r:.05}),0,-.145,0),G(Q(.9,.2,.012,s,{r:.006}),0,-.075,.104),G(Q(.82,.03,.09,it("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),G(Q(.94,.006,.012,it("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,G(Q(.115,.05,.004,it("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),G(this.screen,.3,.005,.1135),G(Q(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,e,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),e.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(e),this.body=e,e.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new fl(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new Kp;if(l.setPositions(new Float32Array(Sa*6)),l.setColors(new Float32Array(Sa*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(yu),this.flowCol.setUsage(yu),this.flow=new Mf(l,new Zp({linewidth:2.4,vertexColors:!0,blending:Va,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=bf-(t.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const c=new Fe;c.rotation.y=u*Math.PI/2;const h=new Mf(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,c.add(h),this.group.add(c),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=bf-(t.y+this.flow.position.y),this.seeds=Array.from({length:Sa},(u,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new ce(new Vn(1.2,.6,.6),new ui),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new qt(zn.cool),this.goalColor=this.color.clone(),this.speed=hc.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(t,e,{shell:i,fascia:s,grille:o}){const r=it("#2b2e34",{rough:.6});if(t==="cassette"){e.position.z=0,e.add(G(Q(.64,.035,.64,s,{r:.012}),0,-.035,0),G(Q(.38,.004,.38,o,{r:.004}),0,-.038,0),G(this.screen,.2,-.039,.2),G(Q(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=Q(.46,.006,.05,r,{r:.004}),u=new Fe;u.rotation.y=a*Math.PI/2,u.add(G(l,0,-.04,.25)),e.add(u)}this.flapPivot.visible=!1}else if(t==="ducted"){e.position.z=.5,e.add(G(Q(1.2,.02,.16,s,{r:.006}),0,-.02,0),G(Q(1.12,.004,.1,r,{r:.002}),0,-.022,0),G(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)e.add(G(Q(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else t==="floor"&&(e.position.z=.1+.16,e.add(G(Q(.52,1.76,.3,i,{r:.05}),0,0,0),G(Q(.48,1.3,.012,s,{r:.01}),0,.08,.15),G(Q(.42,.2,.012,r,{r:.01}),0,1.42,.152),G(this.screen,0,1.2,.158),G(Q(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),e.add(this.flapPivot))}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(t){const e=`${t.on}|${t.mode}|${Math.round(t.target??0)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),t.on&&Number.isFinite(t.target)&&(i.fillStyle=`#${new qt(zn[t.mode]||zn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(t.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.drawScreen(t),this.goal=t.on&&!t.idle?1:0,this.goalColor.set(zn[t.mode]||zn.cool),this.speed=hc[t.fan]??hc.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;const e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:KM[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=as.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const t=this.flowPos,e=this.flowCol,i=as.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,u=(c,h,d,f)=>{const m=ZM*h,_=.36+.5*h,p=Math.sin(this.clock*1.6+c.wobble+h*5)*.035*h,g=-s*m-.35*h*h,w=Math.max(0,this.floorY-g);d[f]=c.u*(_+w*.5)+p,d[f+1]=g+w,d[f+2]=o*m+w*.6};for(let c=0;c<Sa;c++){const h=this.seeds[c],d=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,d-.085);u(h,d,t.array,c*6),u(h,f,t.array,c*6+3);const m=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;e.array[c*6]=r*m,e.array[c*6+1]=a*m,e.array[c*6+2]=l*m,e.array[c*6+3]=r*m*.1,e.array[c*6+4]=a*m*.1,e.array[c*6+5]=l*m*.1}t.needsUpdate=!0,e.needsUpdate=!0}}class jM{constructor(t){this.cfg=t,this.id=t.id,this.group=new Fe,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=Jp[t.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new ls(this.canvas),this.tex.colorSpace=an;const e=new Fe;e.position.z=.11,this.led=new di({color:"#30343c",emissive:"#000000",roughness:.4}),e.add(G(Q(.11,.14,.022,it("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),G(new ce(new Hi(.084,.105),new ui({map:this.tex,toneMapped:!1})),0,.008,.0125),G(Q(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(e),this.body=e,e.userData.anim=!0,this.led.userData.live=!0,e.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new fl(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new ce(new Vn(.45,.45,.4),new ui),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new qt(zn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(t){return t.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(t){const e=`${t.on}|${t.idle}|${t.mode}|${Math.round(t.target??0)}|${t.roomTemp==null?"":Math.round(t.roomTemp)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d"),s=`#${new qt(zn[t.mode]||zn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=t.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(t.on?`${Math.round(t.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=t.on?s:"#5d6472",i.fillText(t.on?t.idle?`${t.mode} · idle`:t.mode:"",64,118),t.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(t.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.color.set(zn[t.mode]||zn.heat),this.draw(t),e&&(this.power=this.goal)}update(t){return this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const QM=n=>n.type==="thermostat"?new jM(n):new JM(n),tl=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Ln=.04,tb=1/0,eb=.45,Sf=.6;function wf(n,t,e,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(t*e);for(let a=0;a<3;a++){for(let l=0;l<e;l++){const u=l*t;let c=0;for(let h=0;h<=i&&h<t;h++)c+=o[u+h];for(let h=0;h<t;h++)r[u+h]=c/s,h+i+1<t&&(c+=o[u+h+i+1]),h-i>=0&&(c-=o[u+h-i])}for(let l=0;l<t;l++){let u=0;for(let c=0;c<=i&&c<e;c++)u+=r[c*t+l];for(let c=0;c<e;c++)o[c*t+l]=u/s,c+i+1<e&&(u+=r[(c+i+1)*t+l]),c-i>=0&&(u-=r[(c-i)*t+l])}}return o}const Ef=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function nb(n,t,e){const i=new Fe,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=e.bounds,u=Math.max(1,Math.ceil((a-o)/Ln)),c=Math.max(1,Math.ceil((l-r)/Ln)),h=n.roomParts.filter(C=>C.level===e.id),d=[...new Set(h.map(C=>C.id))],f=new Int16Array(u*c).fill(-1);for(const C of h){const L=d.indexOf(C.id),z=Math.max(0,Math.floor((C.x-o)/Ln)),E=Math.min(u,Math.ceil((C.x+C.w-o)/Ln)),y=Math.max(0,Math.floor((C.z-r)/Ln)),b=Math.min(c,Math.ceil((C.z+C.d-r)/Ln));for(let B=y;B<b;B++)f.fill(L,B*u+z,B*u+E)}const m=new Set(t.flatMap(C=>C.members)),_=n.lights.filter(C=>C.level===e.id&&!C.plate&&(m.has(C.id)||!C.dumb&&!C.device));if(!_.length)return{group:i,meshes:s};const p=_.map(C=>d.indexOf(C.room)),g=d.map((C,L)=>_.map((z,E)=>E).filter(z=>p[z]===L)),w=new Int16Array(u*c).fill(-1),P=new Float32Array(u*c).fill(1/0);for(let C=0;C<c;C++){const L=r+(C+.5)*Ln;for(let z=0;z<u;z++){const E=f[C*u+z];if(E<0)continue;const y=o+(z+.5)*Ln;let b=1/0,B=-1;for(const k of g[E]){const V=y-_[k].pos[0],W=L-_[k].pos[1],U=V*V+W*W;U<b&&(b=U,B=k)}w[C*u+z]=B,P[C*u+z]=Math.sqrt(b)}}const M=Math.max(1,Math.round(eb/Ln));return t.forEach((C,L)=>{const z=new Set(_.map((J,tt)=>C.members.includes(J.id)?tt:-1).filter(J=>J>=0));if(!z.size)return;const E=new Set([...z].map(J=>d.indexOf(_[J].room)));let y=0;const b=[...z];for(let J=0;J<b.length;J++)for(let tt=J+1;tt<b.length;tt++)y=Math.max(y,Math.hypot(_[b[J]].pos[0]-_[b[tt]].pos[0],_[b[J]].pos[1]-_[b[tt]].pos[1]));const B=Math.max(Sf+.3,Math.min(tb,1.05*y/2)),k=new Float32Array(u*c);for(let J=0;J<u*c;J++)z.has(w[J])&&P[J]<B&&E.has(f[J])&&(k[J]=1);for(const J of z){const[tt,wt]=_[J].pos,Vt=Math.ceil(Sf/Ln),At=Math.round((tt-o)/Ln),ue=Math.round((wt-r)/Ln);for(let ge=Math.max(0,ue-Vt);ge<Math.min(c,ue+Vt+1);ge++)for(let se=Math.max(0,At-Vt);se<Math.min(u,At+Vt+1);se++)(se-At)**2+(ge-ue)**2<=Vt*Vt&&E.has(f[ge*u+se])&&(k[ge*u+se]=1)}const V=new Float32Array(u*c);for(let J=0;J<u*c;J++)E.has(f[J])&&(V[J]=1);const W=wf(k,u,c,M),U=wf(V,u,c,M),H=new Float32Array(u*c);for(let J=0;J<u*c;J++)H[J]=V[J]&&U[J]>.001?W[J]/U[J]:0;const T=document.createElement("canvas");T.width=u,T.height=c;const O=T.getContext("2d"),S=O.createImageData(u,c),I=new qt(C.color||tl[L%tl.length]),[R,j,at]=[I.r*255,I.g*255,I.b*255];for(let J=0;J<u*c;J++){const tt=H[J],wt=Ef(.4,.5,tt),Vt=wt*(1-Ef(.5,.62,tt)),At=wt*.32+Vt*.68;S.data[J*4]=R,S.data[J*4+1]=j,S.data[J*4+2]=at,S.data[J*4+3]=Math.round(At*255)}O.putImageData(S,0,0);const ht=new ls(T);ht.colorSpace=an;const Mt=new ce(new Hi(u*Ln,c*Ln),new ui({map:ht,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Mt.rotation.x=-Math.PI/2,Mt.position.set(o+u*Ln/2,.008+(t.length-L)*.002,r+c*Ln/2),Mt.renderOrder=2+t.length-L;const It=new Uint8Array(u*c);for(let J=0;J<u*c;J++)It[J]=H[J]>.45?1:0;Mt.userData={kind:"zone",id:C.id,level:0,goal:0,mask:It,W:u,H:c},i.add(Mt),s.set(C.id,Mt)}),{group:i,meshes:s}}const ib=4;function sb(){const n=new di({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),t=new ce(new pd(.16,.78,6,16),n);t.position.y=.16+.39+.04;const e=new ce(new Ii(.12,20,14),n);e.position.y=1.08+.12;const i=new Fe;i.add(t,e);const s=new ce(new vd(.22,.3,40),new ui({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:li}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Fe;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function ob(n,t){const e=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,u,c)=>l.find(h=>u>=h.x&&u<=h.x+h.w&&c>=h.z&&c<=h.z+h.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=sb();t(l.level)?.add(u.g),e.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new K,lying:!1})}function a(l,u){const{cfg:c}=l,h=s(c.room);if(u.inBed){const p=i.filter(g=>r(h,g.pos[0],g.pos[1])).sort((g,w)=>Math.hypot(g.pos[0]-c.pos[0],g.pos[1]-c.pos[1])-Math.hypot(w.pos[0]-c.pos[0],w.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=as.degToRad(p.rot||0),!0}l.lying=!1;const d=as.degToRad(c.rot||0);let f,m;if(Number.isFinite(u.distance)&&u.distance>0)f=c.pos[0]+Math.sin(d)*u.distance,m=c.pos[1]+Math.cos(d)*u.distance;else{const p=h[0];f=p?p.x+p.w/2:c.pos[0],m=p?p.z+p.d/2:c.pos[1]}let _=null;for(const p of h){const g=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),w=Math.min(Math.max(m,p.z+.3),p.z+p.d-.3),P=Math.hypot(g-f,w-m);(!_||P<_.d)&&(_={d:P,cx:g,cz:w})}return _&&(f=_.cx,m=_.cz),l.target.set(f,0,m),l.yaw=Math.atan2(c.pos[0]-f,c.pos[1]-m),!0}return{figures:e,set(l,u){const c=e.get(l);if(!c)return;c.state=u;const h=!o.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=h?1:0,h&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of e.values()){const h=1-Math.exp(-l*ib);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*h,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const jp=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],rb=n=>jp.some(t=>n[t]),ab=n=>n.userData?.live===!0;function Qp(n){return!ab(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function lb(n){return Qp(n)?["bake",n.type,...jp.map(t=>n[t]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function fc(n,{isScope:t=()=>!1,skip:e=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let f=d.parent;f;f=f.parent)if(f===n||t(f))return f;return n},s=(d,f)=>{for(let m=d;m&&m!==f;m=m.parent)if(!m.visible)return!1;return!0},o=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&o.push(d)});const r=new Map,a=[],l=[],u=new Je;for(const d of o){if(t(d)||e(d)||d.userData.batched)continue;const f=i(d);if(!s(d,f))continue;const m=d.geometry;if(!m?.attributes?.position||m.attributes.position.itemSize!==3||m.isInstancedBufferGeometry)continue;const _=m.index?m.toNonIndexed():m.clone();l.push(_),_.attributes.normal||_.computeVertexNormals(),u.copy(f.matrixWorld).invert().multiply(d.matrixWorld),_.applyMatrix4(u);const p=u.determinant()<0,g=_.attributes.position.count,w=[].concat(d.material),P=Array.isArray(d.material)&&_.groups.length?_.groups:[{start:0,count:g,materialIndex:0}];let M=!1;for(const C of P){const L=w[C.materialIndex];if(!L)continue;const z=Math.min(C.count,g-C.start);if(z<=0)continue;const E=`${lb(L)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;r.has(f)||r.set(f,new Map);const y=r.get(f);y.has(E)||y.set(E,{mat:L,bake:Qp(L),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),y.get(E).parts.push({g:_,start:C.start,count:z,color:L.color,vc:L.vertexColors,flip:p}),M=!0}M&&a.push(d)}const c=[],h=[];for(const[d,f]of r)for(const m of f.values()){const _=m.parts.reduce((y,b)=>y+b.count,0),p=rb(m.mat),g=new Float32Array(_*3),w=new Float32Array(_*3),P=p?new Float32Array(_*2):null,M=m.bake?new Float32Array(_*3):null;let C=0;for(const y of m.parts){const b=y.g.attributes.position,B=y.g.attributes.normal,k=y.g.attributes.uv,V=y.g.attributes.color;for(let W=0;W<y.count;W++){let U=y.start+W;if(y.flip){const T=W%3;T&&(U+=T===1?1:-1)}const H=C+W;if(g[H*3]=b.getX(U),g[H*3+1]=b.getY(U),g[H*3+2]=b.getZ(U),w[H*3]=B.getX(U),w[H*3+1]=B.getY(U),w[H*3+2]=B.getZ(U),P&&(P[H*2]=k?k.getX(U):0,P[H*2+1]=k?k.getY(U):0),M){let T=y.color.r,O=y.color.g,S=y.color.b;y.vc&&V&&(T*=V.getX(U),O*=V.getY(U),S*=V.getZ(U)),M[H*3]=T,M[H*3+1]=O,M[H*3+2]=S}}C+=y.count}const L=new rn;L.setAttribute("position",new Gn(g,3)),L.setAttribute("normal",new Gn(w,3)),P&&L.setAttribute("uv",new Gn(P,2)),M&&L.setAttribute("color",new Gn(M,3)),L.computeBoundingSphere(),L.computeBoundingBox(),h.push(L);let z=m.mat;m.bake&&(z=m.mat.clone(),z.vertexColors=!0,z.color.setRGB(1,1,1),h.push(z));const E=new ce(L,z);E.castShadow=m.cast,E.receiveShadow=m.recv,E.renderOrder=m.order,E.layers.mask=m.layers,E.userData.batched=!0,m.mat.colorWrite===!1&&(E.userData.blocker=!0),E.matrixAutoUpdate=!1,d.add(E),c.push(E)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of h)d.dispose();c.length=0}}}const pc=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,cb=`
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
}`,ub=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,db=`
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
}`,wa=(n,t,e={})=>new Cn(Math.max(1,n),Math.max(1,t),{type:Nn,minFilter:Mn,magFilter:Mn,depthBuffer:!1,...e});class hb{constructor(t,{strength:e=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=t,this.samples=o,this.sceneA=wa(4,4,{depthBuffer:!0,samples:o}),this.sceneB=wa(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:wa(4,4),b:wa(4,4)})),this.down=new pn({uniforms:{tex:{value:null},texel:{value:new ie},threshold:{value:i},knee:{value:s}},vertexShader:pc,fragmentShader:cb,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new pn({uniforms:{tex:{value:null},dir:{value:new ie}},vertexShader:pc,fragmentShader:ub,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new pn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:e},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:pc,fragmentShader:db,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new _l(null)}setSize(t,e,i=!1){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(t,e),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(t/4),o=Math.ceil(e/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.quad.render(this.renderer)}startFade(t){if(!this.prev||!(t>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=t}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(t,e){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(t,e);const o=this.down.uniforms,r=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],h=u===0?this.scene:this.levels[u-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const t of this.levels)t.a.dispose(),t.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Tu=null;const Au={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Tf="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function fb(n,t,e,i){const s=n.indexOf(t);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(e,s),a=n.indexOf(Tf,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+e.length,u=a+Tf.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function pb({lightCull:n=!1,oneTapLampShadows:t=!1}={}){if(Tu)return;Tu={lightCull:n,oneTapLampShadows:t};const e=Le;if(n){let i=e.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const u=fb(i,r,a,l);u?(i=u,Au[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}e.lights_fragment_begin=i}if(t){const i=e.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(e.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Au.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const mb=()=>Tu,Cu="house3d.quality",gb=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function vb(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}}function _b(){try{const n=localStorage.getItem(Cu);return n==="low"||n==="high"?n:null}catch{return null}}function xb(n){try{n==="low"||n==="high"?localStorage.setItem(Cu,n):localStorage.removeItem(Cu)}catch{}}function yb(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&xb(n==="auto"?null:n);const t=vb(),e=_b();if(e)return{low:e==="low",source:"pinned",gpu:t};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:gb.test(t)||i,source:"auto",gpu:t}}const ss=yb();console.info(`[house3d] quality: ${ss.low?"low":"high"} (${ss.source}; GPU: ${ss.gpu||"unknown"})`);const t0="house3d:layout",bd="house3d.gfx",e0=n=>{try{return localStorage.getItem(n)}catch{return null}},Sd=(n,t)=>{try{t==null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{}};function n0(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const t=e0(t0);return t==="split"||t==="stack"?t:null}function Mb(n){Sd(t0,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const i0={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},s0={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},bb=ss.low?{...i0}:{...s0},Ru={low:{...i0},full:{...s0}};function wd(){try{return JSON.parse(e0(bd)||"{}")||{}}catch{return{}}}const ei=()=>({...bb,...wd()});function Pu(n){return Sd(bd,JSON.stringify({...wd(),...n})),ei()}function Sb(){return Sd(bd,null),ei()}const o0=()=>Object.keys(wd()).length>0;function el(){document.documentElement.classList.toggle("lowpower",!!ei().flatUI)}const wb="#0a0e1a",kn=as.degToRad,Ea=as.clamp,Eb=6,Tb=89,Ab=.3,Cb=1.2,Ta=1,Rb=.35;function r0(n,t,e,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:u=null,level:c,background:h=wb,renderer:d=null,graphics:f=null}){const m={...ei(),...f};pb({lightCull:!!m.lightCull,oneTapLampShadows:!!m.fastShaders});const _=mb(),p=d||new sM({canvas:n,antialias:m.antialias,alpha:!1,powerPreference:"high-performance"}),g=new AbortController,w=(D,Z,ot={})=>n.addEventListener(D,Z,{...ot,signal:g.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,m.pixelRatio)),p.toneMapping=ll,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=dr,p.shadowMap.autoUpdate=!1;const P=new Eg;P.background=new qt(h);const M=new Xn(24,1,.5,120),{minX:C,minZ:L,maxX:z,maxZ:E}=t.bounds,y=new K((C+z)/2,0,(L+E)/2),b=Math.max(z-C,E-L),B=new Map(t.levels.map(D=>[D.id,D]));let k=B.get(c)||t.levels[0];const V=t.camera.azimuth,W=t.camera.elevation,U=[];let H=null,T=3,O=!1;const S=new Map,I=new Map;let R=null;const j=.15;for(const D of t.levels){const Z=new Fe;Z.position.y=D.elevation;const ot=RM(t,D),dt=DM(t.furniture.filter(bt=>bt.level===D.id));Z.add(ot.group,dt),P.add(Z),S.set(D.id,{group:Z,house:ot}),m.batch&&(U.push(fc(ot.group,{isScope:bt=>bt.parent===ot.group&&bt.isGroup})),U.push(fc(dt)))}const at=U.flatMap(D=>D.made.filter(Z=>Z.userData.blocker));for(const D of at)D.visible=!1;const ht=new Map,Mt=ob(t,D=>S.get(D)?.group),It=[],J=[];for(const D of t.lights){const Z=new $M(D,B.get(D.level).wallHeight);ht.set(D.id,Z),S.get(D.level).group.add(Z.group);for(const ot of Z.lights)ot.userData.canShadow&&(ot.shadow.autoUpdate=!1,It.push(ot.shadow),J.push(ot))}const tt=[...ht.values()].filter(D=>D.movie);vl.onReady=()=>We(2);const wt={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},Vt=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),At=()=>m.lampShadows?Math.max(0,Math.min(Vt,m.lampShadowCap??Vt)):0,ue=D=>D.lights.some(Z=>Z.intensity>0);function ge(D){if(m.shadowMix!==!1)return null;if(H?.castShadow)return"SpotLight";for(const Z of D){const ot=Z.lights.find(dt=>dt.userData.canShadow);if(ot)return ot.type}return null}const se=(D,Z)=>D.lights.some(ot=>ot.userData.canShadow&&(!Z||ot.type===Z));let de=null;const we=(D,Z)=>D.lights.find(ot=>ot.userData.canShadow&&(!Z||ot.type===Z))?.type;function ae(D=!1){const Z=[...ht.values()].filter(zt=>zt.cfg.level===k.id).sort((zt,Bt)=>(m.lightBudget?ue(Bt)-ue(zt):0)||(wt[zt.cfg.type]??9)-(wt[Bt.cfg.type]??9)),ot=ge(Z);if(D&&de&&de.level===k.id&&de.only===ot){const zt={...de.counts},Bt=new Set,Xt=new Set,be=Ce=>{const jn=we(Ce,ot);jn&&zt[jn]>0&&!Bt.has(Ce)&&(Bt.add(Ce),zt[jn]--,Xt.add(Ce.cfg.room))};for(const Ce of Z)Xt.has(Ce.cfg.room)||be(Ce);for(const Ce of Z)be(Ce);for(const Ce of ht.values()){const jn=Bt.has(Ce);for(const Go of Ce.lights)Go.userData.canShadow&&(Go.castShadow=jn&&(!ot||Go.type===ot))}return}const dt=[],bt=new Set;for(const zt of Z){if(dt.length>=At())break;se(zt,ot)&&!bt.has(zt.cfg.room)&&(dt.push(zt),bt.add(zt.cfg.room))}for(const zt of Z){if(dt.length>=At())break;se(zt,ot)&&!dt.includes(zt)&&dt.push(zt)}for(const zt of ht.values()){const Bt=dt.includes(zt);for(const Xt of zt.lights)Xt.userData.canShadow&&(Xt.castShadow=Bt&&(!ot||Xt.type===ot))}const Yt={PointLight:0,SpotLight:0};for(const zt of dt){const Bt=we(zt,ot);Bt in Yt&&Yt[Bt]++}de={level:k.id,only:ot,counts:Yt}}const ve=new Map;for(const D of t.acs){const Z=QM(D);ve.set(D.id,Z),S.get(D.level).group.add(Z.group)}if(m.batch){const D=Z=>Z.userData?.anim===!0;for(const Z of[...ht.values(),...ve.values()])U.push(fc(Z.group,{isScope:D}))}let Ge=[];function dn(){for(const[D,{group:Z}]of S)Z.visible=B.get(D).elevation<=k.elevation;for(const D of[...ht.values(),...ve.values()])D.group.visible=D.cfg.level===k.id;Ge=[...[...ht.values()].filter(D=>D.group.visible).map(D=>D.hit),...[...ve.values()].filter(D=>D.group.visible).map(D=>D.hit),...S.get(k.id).house.floors],ae(),et.target.position.set(y.x,k.elevation,y.z),R?.(),T=3}function qe(D){const Z=kn(V),ot=Math.sin(Z)*3.2+1.5,dt=Math.cos(Z)*3.2-1.5,bt=kn(D-V),Yt=Math.cos(bt),zt=Math.sin(bt);et.position.set(y.x+ot*Yt+dt*zt,k.elevation+10,y.z+dt*Yt-ot*zt)}const Ye=new Yg(9348863,724503,.42);P.add(Ye);const et=new Eh(11124991,.6);et.castShadow=!1,et.shadow.mapSize.set(2048,2048);const De=et.shadow.camera;De.left=De.bottom=-b*.85,De.right=De.top=b*.85,De.near=1,De.far=30,dn(),et.shadow.bias=-8e-4,et.shadow.normalBias=.04,et.shadow.radius=4,P.add(et,et.target);const Ue=kn(t.north||0),X=new K(Math.sin(Ue),0,-Math.cos(Ue)),A=new K(Math.cos(Ue),0,Math.sin(Ue)),st=new Eh(16771010,0);st.castShadow=!0,H=st,st.shadow.mapSize.setScalar(m.sunDetail),Object.assign(st.shadow.camera,{left:-b*.85,bottom:-b*.85,right:b*.85,top:b*.85,near:1,far:40}),st.shadow.bias=-8e-4,st.shadow.normalBias=.04,st.shadow.radius=3,P.add(st,st.target);const ct=new Map;for(const D of t.openings){if(D.type!=="window")continue;const Z=D.from[1]===D.to[1],ot=Math.abs(Z?D.to[0]-D.from[0]:D.to[1]-D.from[1]),dt=[(D.from[0]+D.to[0])/2,(D.from[1]+D.to[1])/2],bt=(Yt,zt)=>t.roomParts.find(Bt=>Bt.level===D.level&&Yt>Bt.x&&Yt<Bt.x+Bt.w&&zt>Bt.z&&zt<Bt.z+Bt.d);for(const Yt of[1,-1]){const zt=Z?0:Yt,Bt=Z?Yt:0,Xt=bt(dt[0]-zt*.15,dt[1]-Bt*.15);!Xt||bt(dt[0]+zt*.15,dt[1]+Bt*.15)||(ct.has(Xt.id)||ct.set(Xt.id,[]),ct.get(Xt.id).push({nx:zt,nz:Bt,area:ot*Math.max(.3,(D.head??2.1)-(D.sill??.85)),level:D.level,mid:dt,len:ot,sill:D.sill??.85,head:D.head??2.1}))}}const pt=[];for(const[D,Z]of ct){const ot=t.roomParts.filter(be=>be.id===D),dt=Math.min(...ot.map(be=>be.x)),bt=Math.max(...ot.map(be=>be.x+be.w)),Yt=Math.min(...ot.map(be=>be.z)),zt=Math.max(...ot.map(be=>be.z+be.d)),Bt=B.get(ot[0].level),Xt=new fl(16773596,0,Math.max(bt-dt,zt-Yt)*1.3,1.4);Xt.position.set((dt+bt)/2,Bt.elevation+Bt.wallHeight*.75,(Yt+zt)/2),P.add(Xt),pt.push({light:Xt,wins:Z,level:Bt.id})}const Ct=[];for(const D of ct.values())for(const Z of D){const ot=B.get(Z.level),dt=ot.elevation+(Z.sill+Z.head)/2,bt=new Np(14674687,0,7,1.05,1,1.6);bt.position.set(Z.mid[0]+Z.nx*.25,dt,Z.mid[1]+Z.nz*.25),bt.target.position.set(Z.mid[0]-Z.nx*2.4,ot.elevation,Z.mid[1]-Z.nz*2.4),bt.castShadow=!1,bt.visible=m.windowLight,P.add(bt,bt.target),Ct.push({beam:bt,w:Z,level:ot.id})}const Ot=(D,Z=null)=>{const ot=document.createElement("canvas");ot.width=ot.height=128;const dt=ot.getContext("2d");if(Z)dt.fillStyle="rgba(10,14,24,.75)",dt.beginPath(),dt.arc(64,64,46,0,Math.PI*2),dt.fill(),dt.fillStyle=D,dt.font="bold 64px system-ui, sans-serif",dt.textAlign="center",dt.textBaseline="middle",dt.fillText(Z,64,68);else{const Yt=dt.createRadialGradient(64,64,0,64,64,64);Yt.addColorStop(0,D),Yt.addColorStop(.25,D),Yt.addColorStop(1,"rgba(255,200,120,0)"),dt.fillStyle=Yt,dt.fillRect(0,0,128,128)}const bt=new ls(ot);return bt.colorSpace=an,bt},ft=new Do(new Xs({map:Ot("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));ft.scale.setScalar(b*.16),ft.visible=!1,P.add(ft);const vt=new Do(new Xs({map:Ot("#ff6b5a","N"),transparent:!0,depthWrite:!1}));vt.scale.setScalar(.9),P.add(vt);const Pt=lM(P,{center:y,span:b,bounds:t.bounds,low:()=>!!m.batch,host:n.parentElement});let jt=.42,Ft=0,Lt=null;function te(){const D=new K(y.x,k.elevation,y.z);vt.position.copy(D).addScaledVector(X,b*.5+.45).setY(k.elevation+.35);const Z=Lt?kn(Lt.elevation):-1,ot=Math.max(0,Math.sin(Z)),dt=Math.min(1,Math.max(0,Lt?Lt.elevation/25:0)),bt=Lt?kn(Lt.azimuth):0,Yt=X.clone().multiplyScalar(Math.cos(bt)).addScaledVector(A,Math.sin(bt)).multiplyScalar(Math.cos(Z)).setY(Math.sin(Z)).normalize();st.position.copy(D).addScaledVector(Yt,18),st.target.position.copy(D);const zt=Pt.overcast;st.intensity=(ot>0?.6+2.6*dt:0)*(1-.7*zt);for(const Bt of pt){let Xt=0,be=0;for(const Ce of Bt.wins)Xt+=Ce.area,be+=Ce.area*Math.max(0,Ce.nx*Yt.x+Ce.nz*Yt.z);Bt.light.intensity=ot>0&&Bt.level===k.id?dt*(.2*Xt+.8*be*(1-.8*zt)):0,Bt.light.color.set("#dfe9ff").lerp(new qt("#ffe2b8"),Math.min(1,be/Math.max(Xt,.01)))}st.color.set("#ff9a52").lerp(new qt("#fff3dc"),dt),et.intensity=.6*(1-dt),jt=.42+.3*dt-.08*zt*dt,Ye.intensity=jt;for(const{beam:Bt,w:Xt,level:be}of Ct){const Ce=Math.max(0,Xt.nx*Yt.x+Xt.nz*Yt.z)*Math.cos(Z);Bt.intensity=ot>0&&be===k.id?dt*Xt.area*(2.2+9*Ce*(1-.85*zt)):0,Bt.color.set("#dfeaff").lerp(new qt("#ffd7a0"),Math.min(1,Ce*1.5))}for(const Bt of S.values()){const Xt=Bt.house.glass;Xt&&(Xt.emissive.set("#3d5fae").lerp(new qt("#e6f0ff"),dt),Xt.emissiveIntensity=.5+1.1*dt,Xt.opacity=.22+.25*dt)}Ye.color.set("#8ea6ff").lerp(new qt("#bcd4ff"),dt).lerp(new qt("#b9bfca"),.6*zt*dt),ft.visible=ot>0&&zt<.7,Pt.place(k,dt),ft.position.copy(D).addScaledVector(Yt,b*1.15),ft.material.color.set("#ffb36b").lerp(new qt("#ffffff"),dt)}te(),R=te;let ee=null,oe=null;function nt(){if(oe){for(const D of oe.passes)D.dispose?.();oe.dispose(),ee?.dispose(),oe=null,ee=null}}function kt(){oe||(ee=new Cn(4,4,{type:Nn,samples:4}),oe=new mM(p,ee),oe.addPass(new gM(P,M)),oe.addPass(new Uo(new ie(4,4),.34,.5,1)),oe.addPass(new _M),oe.setPixelRatio(p.getPixelRatio()),xn&&je&&oe.setSize(xn,je))}let mt=null;const Nt=new ie;function Gt(){mt||(mt=new hb(p,{samples:m.glowSamples??0}),p.getDrawingBufferSize(Nt),mt.setSize(Nt.x,Nt.y))}const yt={PointLight:3,SpotLight:2},re=4,ne=8,Ne={PointLight:0,SpotLight:0},Ie=new Set(Ct.map(D=>D.beam));let Qe=null,on=!1,ii="";const Si=D=>{for(let Z=D.parent;Z;Z=Z.parent)if(!Z.visible)return!1;return!0};function cs(){if(Qe||(Qe=[],P.traverse(D=>{(D.isPointLight||D.isSpotLight)&&Qe.push(D)})),!m.lightBudget){if(on){for(const D of Qe)D.visible=Ie.has(D)?m.windowLight:!0;on=!1}return}if(on=!0,m.shadowMix===!1&&H){const D=!!m.sunShadows&&H.intensity>0;H.castShadow!==D&&(H.castShadow=D,p.shadowMap.needsUpdate=!0)}if(m.lampShadows){const D=[...ht.values()].filter(Z=>Z.cfg.level===k.id&&ue(Z)).map(Z=>Z.cfg.id).join(",")+`|sun:${!!H?.castShadow}`;if(D!==ii){ii=D;const Z=new Map(J.map(dt=>[dt,dt.castShadow]));ae(!0);let ot=!1;for(const[dt,bt]of Z)dt.castShadow!==bt&&(dt.shadow.needsUpdate=!0,ot=!0);ot&&(p.shadowMap.needsUpdate=!0)}}for(const D of["PointLight","SpotLight"]){const Z=[],ot=[];for(const bt of Qe)if(bt.type===D){if(Ie.has(bt)&&!m.windowLight){bt.visible=!1;continue}Si(bt)&&(bt.intensity>0||bt.castShadow?Z:ot).push(bt)}Z.length>Ne[D]&&(Ne[D]=Math.min(ne,Math.max(yt[D],Math.ceil(Z.length/re)*re))),Ne[D]=Math.max(Ne[D],yt[D]),Z.sort((bt,Yt)=>Yt.castShadow-bt.castShadow||Yt.intensity-bt.intensity);let dt=Ne[D];for(const bt of Z)bt.visible=dt>0,dt--;for(const bt of ot)bt.visible=dt>0,dt--}}let Wn=null,Ts=[];const Gi={calls:0,tris:0},hi=p.getContext();let Kn=0,wi=0,us=null;function As(){P.traverse(D=>{D.isLight&&D.shadow?.map&&(D.shadow.map.dispose(),D.shadow.map=null,D.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,T=3}function ds(D){if(D<Kn)return;Kn=D+2e3;const Z=hi.getError();for(let ot=0;ot<8&&hi.getError()!==hi.NO_ERROR;ot++);if(Z!==hi.INVALID_OPERATION&&Z!==hi.OUT_OF_MEMORY){wi=0;return}wi++,wi===2?(console.warn(`[house3d] GL error ${Z} on every frame: freeing and rebuilding the shadow maps`),m.glowLite&&oe&&nt(),As()):wi===4&&m.lampShadows&&(us=`lamp shadows off for this session (GL error ${Z})`,console.warn(`[house3d] ${us}`),m.lampShadows=!1,ii="",ae(),As())}const Cs=D=>{const Z=Wn?performance.now():0;Wn&&Ts.push(Z),Wn&&p.info.reset(),hs(D),ds(performance.now()),Wn&&(Wn.push(performance.now()-Z),Gi.calls=p.info.render.calls,Gi.tris=p.info.render.triangles)},hs=D=>{cs();const Z=at.length>0&&p.shadowMap.needsUpdate;if(Z)for(const ot of at)ot.visible=!0;if(m.glow?m.glowLite?(Gt(),mt.render(P,M)):(kt(),oe.render(D)):p.render(P,M),Z)for(const ot of at)ot.visible=!1};let Rs=0;const xt={az:V,el:W,dist:30,target:y.clone(),goal:{az:V,el:W,dist:30,target:y.clone()},zoom:1,focus:null,pan:new K,framed:y.clone()},_n={az:V,el:W,zoom:1,pan:new K},Ps=(D,Z)=>Z+((D-Z)%360+540)%360-180;let xn=1,je=1,F=0,x=0,N=0;const $=new K,q=new K,Y=new K,rt=new K;function ut(D,Z){const ot=kn(D),dt=kn(Z);rt.set(-Math.sin(ot)*Math.cos(dt),-Math.sin(dt),-Math.cos(ot)*Math.cos(dt)),q.set(Math.cos(ot),0,-Math.sin(ot)),Y.crossVectors(q,rt)}function lt(D,Z,ot,dt){ut(Z,ot);const bt=D.getCenter(new K),Yt=Math.max(.3,(je-F-x)/je),zt=Math.tan(kn(M.fov/2))*dt*Yt,Bt=Math.max(.4,(xn-N)/xn),Xt=Math.tan(kn(M.fov/2))*M.aspect*dt*Bt;let be=0;for(let Ce=0;Ce<8;Ce++){$.set(Ce&1?D.max.x:D.min.x,Ce&2?D.max.y:D.min.y,Ce&4?D.max.z:D.min.z).sub(bt);const jn=$.dot(rt);be=Math.max(be,Math.abs($.dot(q))/Xt-jn,Math.abs($.dot(Y))/zt-jn)}return{dist:be,center:bt}}function gt(){const D=xt.focus;let Z,ot=.96;const dt=k.elevation,bt=k.wallHeight;if(D?.kind==="room"){const Xt=t.rooms.find(be=>be.id===D.id);Z=new bi(new K(Xt.x,dt,Xt.z),new K(Xt.x+Xt.w,dt+bt*.75,Xt.z+Xt.d)),ot=.84}else if(D?.kind==="ac"){const Xt=ve.get(D.id),be=Xt.group.getWorldPosition(new K),Ce=new K(0,0,1).applyQuaternion(Xt.group.quaternion);Z=new bi().setFromCenterAndSize(new K(be.x+Ce.x*1.3,dt+1.25,be.z+Ce.z*1.3),new K(3.6,2.6,3.6)),ot=.92}else{const Xt=k.bounds;Z=new bi(new K(Xt.minX,dt,Xt.minZ),new K(Xt.maxX,dt+bt*.8,Xt.maxZ))}const{dist:Yt,center:zt}=lt(Z,xt.goal.az,xt.goal.el,ot);xt.goal.dist=Yt*xt.zoom,xt.framed.copy(zt);const Bt=k.bounds;xt.goal.target.copy(zt).add(xt.pan),xt.goal.target.x=Ea(xt.goal.target.x,Bt.minX-Ta,Bt.maxX+Ta),xt.goal.target.z=Ea(xt.goal.target.z,Bt.minZ-Ta,Bt.maxZ+Ta),xt.pan.subVectors(xt.goal.target,zt)}function _t(D,Z,ot){const dt=kn(xt.goal.az),bt=2*ot*Math.tan(kn(M.fov/2))/je,Yt=-Z*bt/Math.max(Rb,Math.sin(kn(xt.goal.el)));return{x:Math.cos(dt)*D*bt-Math.sin(dt)*Yt,z:-Math.sin(dt)*D*bt-Math.cos(dt)*Yt}}let Tt=!1;function Wt(){const D=Math.abs(Ps(xt.goal.az,V)-V)>1||Math.abs(xt.goal.el-W)>1||Math.abs(xt.zoom-1)>.01||xt.pan.lengthSq()>.01;D!==Tt&&(Tt=D,l(D))}function Et(){xt.focus?.kind!=="ac"&&(_n.az=xt.goal.az,_n.el=xt.goal.el),xt.focus||(_n.zoom=xt.zoom,_n.pan.copy(xt.pan)),Wt()}function le(D,Z=!1){const ot=fe||Se||performance.now()<Jn,dt=Z?1:1-Math.exp(-D*(ot?28:5.5)),bt=xt.goal,Yt=Math.abs(bt.az-xt.az)+Math.abs(bt.el-xt.el)+Math.abs(bt.dist-xt.dist)*2+xt.target.distanceTo(bt.target)*4,zt=je/(2*Math.tan(kn(M.fov)/2)),Bt=b*.5;Rs=(kn(Math.abs(bt.az-xt.az)+Math.abs(bt.el-xt.el))*dt*Bt/xt.dist+Math.abs(bt.dist-xt.dist)*dt/xt.dist*(Bt/xt.dist)+xt.target.distanceTo(bt.target)*dt/xt.dist)*zt,xt.az+=(bt.az-xt.az)*dt,xt.el+=(bt.el-xt.el)*dt,xt.dist+=(bt.dist-xt.dist)*dt,xt.target.lerp(bt.target,dt),ut(xt.az,xt.el),M.position.copy(xt.target).addScaledVector(rt,-xt.dist),M.up.set(0,1,0),M.lookAt(xt.target);const Xt=b*1.2+8,be=xt.dist+Xt,Ce=Math.max(.3,Math.min(xt.dist-Xt,xt.dist*.5));(Math.abs(M.far-be)>be*.02||Math.abs(M.near-Ce)>Ce*.1)&&(M.far=be,M.near=Ce,M.updateProjectionMatrix());const jn=kn(xt.az);for(const{house:Go}of S.values())Go.view(Math.sin(jn),Math.cos(jn));return qe(xt.az),Yt>.002}function Ee(D){let Z=!1;for(const{house:ot}of S.values()){const dt=ot.update(D);dt&&(Z=!0),dt==="stopped"&&(O=!0)}return Z}function pe(D={}){let Z=0;for(const[ot,dt]of ht)dt.apply(e.state.lights[ot],{...D,delay:D.stagger?.25+Z++*.06:0});for(const[ot,dt]of ve)dt.apply(e.state.acs[ot],D);We()}const xe=e.on(D=>{D.type!=="tick"&&(D.type==="light"?ht.get(D.id).apply(e.state.lights[D.id]):D.type==="ac"?ve.get(D.id).apply(e.state.acs[D.id]):pe(),We())}),Ut=new iv,Rt=new ie;let he=null,$t=null;function Qt(D,{zones:Z=!1}={}){const ot=n.getBoundingClientRect();Rt.set((D.clientX-ot.left)/ot.width*2-1,-((D.clientY-ot.top)/ot.height)*2+1),Ut.setFromCamera(Rt,M);const dt=Ut.intersectObjects(Ge,!1),bt=dt.find(Yt=>Yt.object.userData.kind!=="room");if(bt)return bt.object.userData;if(Z){const Yt=[...I].filter(([Bt])=>Bt.startsWith(`${k.id}|`)).map(([,Bt])=>Bt);let zt=null;for(const Bt of Ut.intersectObjects(Yt,!1)){const Xt=Bt.object.userData;if(!Xt.mask||!Bt.uv)continue;const be=Math.min(Xt.W-1,Math.floor(Bt.uv.x*Xt.W)),Ce=Math.min(Xt.H-1,Math.floor((1-Bt.uv.y)*Xt.H));Xt.mask[be+Ce*Xt.W]&&(!zt||Bt.object.renderOrder>zt.renderOrder)&&(zt=Bt.object)}if(zt)return{kind:"group",id:zt.userData.id,x:D.clientX-ot.left,y:D.clientY-ot.top}}return dt.length?dt[0].object.userData:null}const Ae=36;function Me(D){const Z=n.getBoundingClientRect(),ot=D.clientX-Z.left,dt=D.clientY-Z.top;Rt.set(ot/Z.width*2-1,-(dt/Z.height)*2+1),Ut.setFromCamera(Rt,M);const bt=new Map;for(const Yt of Ut.intersectObjects(Ge,!1)){const zt=Yt.object.userData;zt.kind!=="room"&&bt.set(`${zt.kind}|${zt.id}`,{kind:zt.kind,id:zt.id,d:0})}for(const Yt of[...ht.values(),...ve.values()]){if(!Yt.group.visible||(Yt.anchor($).project(M),$.z>1))continue;const zt=Math.hypot(($.x*.5+.5)*xn-ot,(-$.y*.5+.5)*je-dt),Bt=Yt.hit.userData,Xt=`${Bt.kind}|${Bt.id}`;zt<Ae&&(!bt.has(Xt)||bt.get(Xt).d>zt)&&bt.set(Xt,{kind:Bt.kind,id:Bt.id,d:zt})}return[...bt.values()].sort((Yt,zt)=>Yt.d-zt.d)}function Dt(D){return D?.kind==="light"?ht.get(D.id):D?.kind==="ac"?ve.get(D.id):null}function Kt(D){const Z=Dt(D);return Z?(Z.anchor($).project(M),{x:($.x*.5+.5)*xn,y:(-$.y*.5+.5)*je}):null}function Zt(D,Z){for(const[ot,dt]of I)ot.endsWith(`|${D}`)&&(dt.userData.goal=Z?1:j)}function Oe(D){if(he?.kind===D?.kind&&he?.id===D?.id)return;const ot=Dt(he);ot&&(ot.hoverGoal=0),he?.kind==="group"&&Zt(he.id,!1),he=D&&D.kind!=="room"?D:null;const dt=Dt(he);dt&&(dt.hoverGoal=1),he?.kind==="group"&&Zt(he.id,!0),n.style.cursor=he?"pointer":$t?.moved?"grabbing":"grab",i(he?{...he,...Kt(he)}:null),We()}const me=new Map;let fe=null,Se=null,en=null,Zn=0,Jn=0;const si=()=>{const[D,Z=D]=me.values();return[D,Z]},Vi=()=>{const[D,Z]=si();return Math.max(1,Math.hypot(D.x-Z.x,D.y-Z.y))},Wi=(D,Z)=>{const ot=n.getBoundingClientRect();return{x:D-ot.left-xn/2+N/2,y:Z-ot.top-je/2-(F-x)/2}},fi=()=>{const[D,Z]=si();return Wi((D.x+Z.x)/2,(D.y+Z.y)/2)},$i=D=>{const Z=_t(D.x,D.y,xt.goal.dist);return{x:xt.goal.target.x+Z.x,z:xt.goal.target.z+Z.z}};function xl(D,Z){const ot=_t(Z.x,Z.y,xt.goal.dist);xt.pan.set(D.x-ot.x-xt.framed.x,0,D.z-ot.z-xt.framed.z),gt(),Et(),We()}function ze(D,Z,ot){xt.zoom=Ea(D,Ab,Cb),gt(),xl(Z,ot)}function ln(){fe={fingers:Math.min(2,me.size),spread:Vi(),zoom:xt.zoom,spot:$i(fi())}}const Ei=()=>ze(fe.zoom*fe.spread/Vi(),fe.spot,fi());w("pointerdown",D=>{n.setPointerCapture(D.pointerId),me.set(D.pointerId,{x:D.clientX,y:D.clientY});const Z=D.pointerType==="mouse"&&(D.button===1||D.button===2||D.shiftKey);if(me.size===2||Z){ln(),$t=null,Oe(null),Z&&(n.style.cursor="grabbing");return}if(me.size>2)return;$t={x:D.clientX,y:D.clientY,az:xt.goal.az,el:xt.goal.el,moved:!1};const ot=o?Qt(D,{zones:!0}):null,dt=r?Me(D):[];if(ot&&ot.kind!=="room"||dt.length>1){const bt=$t,Yt={x:D.clientX,y:D.clientY};bt.hold=setTimeout(()=>{$t!==bt||bt.moved||(bt.held=!0,dt.length>1?r(dt,Yt,"hold"):(Dt(ot)?.bump?.(),o(ot)),We())},450)}}),w("pointermove",D=>{if(me.has(D.pointerId)&&me.set(D.pointerId,{x:D.clientX,y:D.clientY}),fe){me.size>=fe.fingers&&Ei();return}if($t){const Z=D.clientX-$t.x,ot=D.clientY-$t.y;!$t.moved&&Math.hypot(Z,ot)>5&&($t.moved=!0,clearTimeout($t.hold),Oe(null),n.style.cursor="grabbing"),$t.moved&&(xt.goal.az=$t.az-Z*.35,xt.goal.el=Ea($t.el+ot*.3,Eb,Tb),gt(),Et(),We());return}Oe(Qt(D,{zones:!0}))}),w("pointerup",D=>{if(me.delete(D.pointerId),fe){me.size?me.size>=2&&ln():(fe=null,n.style.cursor="grab");return}if(!$t)return;const Z=$t.moved||$t.held;if(clearTimeout($t.hold),$t=null,n.style.cursor="grab",Z)return;if(r){const dt=Me(D);if(dt.length>1){r(dt,{x:D.clientX,y:D.clientY},"tap"),We();return}}const ot=Qt(D);if(!ot){s(null);return}ot.kind==="light"&&ht.get(ot.id).bump(),s(ot),We()}),w("pointercancel",D=>{me.delete(D.pointerId),me.size?fe&&me.size>=2&&ln():(fe=null,n.style.cursor="grab"),$t&&clearTimeout($t.hold),$t=null}),w("contextmenu",D=>D.preventDefault()),w("pointerleave",()=>{$t||Oe(null)}),w("wheel",D=>{D.preventDefault();const Z=D.ctrlKey||D.metaKey,ot=D.deltaMode===1||D.deltaX===0&&D.wheelDeltaY!==0&&D.wheelDeltaY%120===0;D.timeStamp-Zn>160&&(en=ot?"zoom":"pan"),Zn=D.timeStamp,Jn=performance.now()+200;const dt=D.deltaMode===1?16:1;if(Z||en==="zoom"){const Yt=Wi(D.clientX,D.clientY);ze(xt.zoom*Math.exp(D.deltaY*dt*(Z?.0075:.0015)),$i(Yt),Yt);return}const bt=_t(D.deltaX*dt,D.deltaY*dt,xt.goal.dist);xt.pan.x+=bt.x,xt.pan.z+=bt.z,gt(),Et(),We()},{passive:!1}),w("gesturestart",D=>{if(me.size)return;D.preventDefault();const Z=Wi(D.clientX,D.clientY);Se={zoom:xt.zoom,spot:$i(Z),m:Z}}),w("gesturechange",D=>{Se&&(D.preventDefault(),ze(Se.zoom/D.scale,Se.spot,Se.m))}),w("gestureend",()=>{Se=null}),n.style.cursor="grab";let On=0,fs=0,Ti=0,zo=!1,Rd=V;function We(D=2){Ti=Math.max(Ti,D),zo&&!On&&(fs=performance.now(),Lr=0,On=requestAnimationFrame(Ml))}let Pr=0,Lr=0;function S0(D){if(!(m.maxFps>0))return!1;const Z=1e3/m.maxFps;return Pr+=Lr?D-Lr:Z,Lr=D,Pr<Z-1.5?!0:(Pr=Math.min(Pr-Z,Z),!1)}const yl=.08,w0=.5,Ho=()=>Math.min(window.devicePixelRatio||1,m.pixelRatio),Pd=()=>m.motionPixelRatio>0?Math.min(Ho(),m.motionPixelRatio):Ho();let Dr=yl,js=0;function Ld(D,Z=!1,ot=!1){return!Z&&D===js?!1:(js=D,p.setPixelRatio(D),p.setSize(xn,je,!1),oe?.setPixelRatio(D),oe?.setSize(xn,je),mt&&(p.getDrawingBufferSize(Nt),mt.setSize(Nt.x,Nt.y,ot)),!0)}function Ml(D){if(On=0,S0(D)){zo&&(On=requestAnimationFrame(Ml));return}const Z=Math.min(.05,(D-fs)/1e3);fs=D;let ot=le(Z);Dr=ot&&Rs>=w0||$t?0:Dr+Z;const dt=tt.some(Bt=>Bt.movie.playing),bt=Pt.animating;bt&&(Ft+=Z,Ft>=1/oM-.004&&(Pt.update(Ft)&&(ot=!0),Ye.intensity=jt+Pt.flash*1.8,Ft=0));const Yt=Dr<yl||dt||bt&&m.batch?Pd():Ho(),zt=Yt>js&&js>0&&m.sharpFade>0&&!!mt&&m.glow&&m.glowLite;Ld(Yt,!1,zt)&&(ot=!0,zt&&mt.startFade(m.sharpFade)),mt?.fading&&(ot=!0),ot=Ee(Z)||ot;for(const Bt of ht.values())ot=Bt.update(Z)||ot;for(const Bt of ve.values())ot=Bt.update(Z)||ot;ot=Mt.update(Z)||ot;for(const Bt of I.values()){const Xt=Bt.material.opacity,be=Bt.userData.goal;Math.abs(Xt-be)>.005?(Bt.material.opacity=Xt+(be-Xt)*(1-Math.exp(-Z*8)),ot=!0):Xt!==be&&(Bt.material.opacity=be,ot=!0)}if(T>0||!ot&&(O||Math.abs(xt.az-Rd)>1)){if(T>0||O)for(const Bt of It)Bt.needsUpdate=!0;p.shadowMap.needsUpdate=!0,T=Math.max(0,T-1),O=!1,Rd=xt.az,ot=!0}(ot||Ti>0)&&(Cs(Z),E0(D),Ti=Math.max(0,Ti-1),he&&ot&&i({...he,...Kt(he)})),zo&&(ot||Ti>0||Pt.animating||js!==Ho()&&!tt.some(Bt=>Bt.movie.playing))&&(On=requestAnimationFrame(Ml))}let Dd=0,Id=!u;const bl=[];function E0(D){if(Id)return;const Z=D-Dd;if(Dd=D,Z>0&&Z<1e3&&bl.push(Z),bl.length<60)return;Id=!0;const ot=[...bl].sort((dt,bt)=>dt-bt)[30];ot>50&&u(Math.round(1e3/ot))}function Ir(){const D=n.getBoundingClientRect();!D.width||!D.height||(xn=D.width,je=D.height,Ld(Dr<yl?Pd():Ho(),!0),M.aspect=xn/je,M.setViewOffset(xn,je,N/2,-(F-x)/2,xn,je),M.updateProjectionMatrix(),gt(),We(3))}const Ur={lights:ht,acs:ve,zoneMeshes:I,get camera(){return M},setInsets(D,Z,ot=0){F=D,x=Z,N=ot,Ir()},resize:Ir,get level(){return k.id},setLevel(D){const Z=B.get(D);!Z||Z===k||(k=Z,dn(),xt.focus&&Nd(xt.focus)!==k.id&&(xt.focus=null),qe(xt.az),gt(),Et(),We(4),a(k.id))},focus(D){const Z=D&&Nd(D);Z&&Z!==k.id&&Ur.setLevel(Z),xt.focus=D,xt.zoom=D?1:_n.zoom,D?xt.pan.set(0,0,0):xt.pan.copy(_n.pan),xt.goal.az=Ps(D?.kind==="ac"?Ud(ve.get(D.id).cfg):_n.az,xt.goal.az),xt.goal.el=D?.kind==="ac"?30:_n.el,gt(),Wt(),We()},setTimers(D){let Z=!1;for(const[ot,dt]of ht)Z=dt.setTimer(D.get(ot)||null)||Z;Z&&We(2)},setPresence(D,Z){Mt.set(D,Z),ht.get(D)?.apply({on:!!(Z?.present||Z?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),We(3)},setGraphics(D){const Z=m.batch;if(Object.assign(m,D),m.batch!==Z&&Pt.refresh(),("pixelRatio"in D||"motionPixelRatio"in D)&&Ir(),("glow"in D||"glowLite"in D)&&m.glow&&(m.glowLite?Gt():kt()),"glowSamples"in D&&mt&&(mt.dispose(),mt=null),m.glowLite&&oe&&nt(),"shadowMix"in D&&m.shadowMix!==!1&&(st.castShadow=m.sunShadows),"lampShadows"in D||"lampShadowCap"in D||"lightBudget"in D||"shadowMix"in D){ii="",ae();for(const ot of It)ot.needsUpdate=!0}if("sunShadows"in D&&(st.castShadow=m.sunShadows),"sunDetail"in D&&(st.shadow.mapSize.setScalar(m.sunDetail),st.shadow.map?.dispose(),st.shadow.map=null),"windowLight"in D)for(const{beam:ot}of Ct)ot.visible=m.windowLight;return T=3,p.shadowMap.needsUpdate=!0,We(4),"antialias"in D&&D.antialias!==p.getContextAttributes()?.antialias||"batch"in D&&!!D.batch!=!!Z||"fastShaders"in D&&!!D.fastShaders!==_.oneTapLampShadows||"lightCull"in D&&!!D.lightCull!==_.lightCull},get graphics(){return{...m,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(xn),Math.round(je)],fault:us}},measure(D=3){return new Promise(Z=>{const ot=xt.goal.az;let dt=0;const bt=performance.now(),Yt=zt=>{dt++,xt.goal.az=ot+(zt-bt)/1e3*40,gt(),We(2),zt-bt<D*1e3?requestAnimationFrame(Yt):(xt.goal.az=ot,gt(),We(3),Z(Math.round(dt/(zt-bt)*1e4)/10))};requestAnimationFrame(Yt)})},bench(D=4){return new Promise(Z=>{const ot=xt.goal.az;Wn=[],Ts=[],p.info.autoReset=!1;const dt=performance.now(),bt=(zt,Bt)=>{const Xt=[...zt].sort((be,Ce)=>be-Ce);return Xt.length?Math.round(Xt[Math.min(Xt.length-1,Math.floor(Xt.length*Bt))]*10)/10:null},Yt=zt=>{if(xt.goal.az=ot+(zt-dt)/1e3*40,gt(),We(2),zt-dt<D*1e3){requestAnimationFrame(Yt);return}const Bt=Wn,Xt=Ts,be=Xt.slice(1).map((Ce,jn)=>Ce-Xt[jn]);Wn=null,p.info.autoReset=!0,xt.goal.az=ot,gt(),We(3),Z({fps:Math.round(Xt.length/((zt-dt)/1e3)*10)/10,frameMed:bt(be,.5),frameP90:bt(be,.9),frameP99:bt(be,.99),maxFps:m.maxFps||0,cpuMed:bt(Bt,.5),cpuP90:bt(Bt,.9),calls:Gi.calls,tris:Gi.tris,programs:p.info.programs?.length,lights:Qe?.filter(Ce=>Ce.visible&&Si(Ce)).length??null,fastShaders:{...Au},renderPixelRatio:js,graphics:Ur.graphics})};requestAnimationFrame(Yt)})},setBackground(D){P.background?.isColor?P.background.set(D):P.background=new qt(D),We(2)},setWeather(D){Pt.set(D),te(),We(3)},setSun(D){Lt=D&&Number.isFinite(D.azimuth)&&Number.isFinite(D.elevation)?D:null,te(),T=2,We(3)},setGroups(D){for(const Z of I.values())Z.parent?.remove(Z),Z.material.map?.dispose(),Z.material.dispose(),Z.geometry.dispose();I.clear();for(const Z of t.levels){const{group:ot,meshes:dt}=nb(t,D,Z);S.get(Z.id).group.add(ot);for(const[bt,Yt]of dt)Yt.userData.goal=j,Yt.material.opacity=j,I.set(`${Z.id}|${bt}`,Yt)}We(3)},showGroup(D,Z){for(const[ot,dt]of I)ot.endsWith(`|${D}`)&&(dt.userData.goal=Z?1:j);We()},highlight(D,Z){const ot=ht.get(D);return ot?(ot.cfg.level!==k.id&&Ur.setLevel(ot.cfg.level),ot.highlight(Z),We(),!0):!1},resetView(){_n.az=V,_n.el=W,_n.zoom=1,_n.pan.set(0,0,0),xt.zoom=1,xt.pan.set(0,0,0),xt.goal.az=Ps(xt.focus?.kind==="ac"?Ud(ve.get(xt.focus.id).cfg):V,xt.goal.az),xt.goal.el=xt.focus?.kind==="ac"?30:W,gt(),Wt(),We()},intro(){pe({instant:!0});for(const D of ht.values())D.level=0,D.write();for(const D of ve.values())D.power=0;pe({stagger:!0}),gt(),xt.az=xt.goal.az-16,xt.el=xt.goal.el+9,xt.dist=xt.goal.dist*1.28,xt.target.copy(xt.goal.target),We(4)},setRunning(D){zo=D,D?We(4):On&&(cancelAnimationFrame(On),On=0)},renderer:p,dispose({keepRenderer:D=!1}={}){xe(),g.abort(),zo=!1,On&&cancelAnimationFrame(On),On=0,Pt.dispose(),nt(),ee?.dispose(),mt?.dispose();for(const dt of U)dt.dispose();if(!D){p.dispose(),p.forceContextLoss();return}const Z=new Set,ot=dt=>{dt&&!Z.has(dt)&&(Z.add(dt),dt.dispose())};P.traverse(dt=>{ot(dt.geometry);for(const bt of[].concat(dt.material||[]))if(!xM(bt)){for(const Yt of Object.values(bt))Yt?.isTexture&&!Yt.userData.shared&&ot(Yt);ot(bt)}dt.isLight&&dt.shadow?.map&&dt.shadow.dispose()}),P.environment?.isTexture&&ot(P.environment),P.background?.isTexture&&ot(P.background)},settle(D=6){for(let Z=0;Z<D;Z+=.05){le(.05),Ee(.05);for(const ot of ht.values())ot.update(.05);for(const ot of ve.values())ot.update(.05)}for(const Z of It)Z.needsUpdate=!0;p.shadowMap.needsUpdate=!0,Cs(0)}},Ud=D=>V+(Pb[D.wall]??0);function Nd(D){return D.kind==="room"?t.rooms.find(Z=>Z.id===D.id)?.level:(D.kind==="ac"?ve:ht).get(D.id)?.cfg.level}return pe({instant:!0}),Ir(),le(0,!0),Ur}const Pb={north:-14,west:14,south:0,east:0};function v(n,t,...e){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),t&&(t instanceof Node||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(const[r,a]of Object.entries(t||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,u]of Object.entries(a))o.style.setProperty(l,u);else o.setAttribute(r,a===!0?"":a);for(const r of e.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const Hn=(n,t,e)=>Math.min(e,Math.max(t,n));function cr({min:n,max:t,step:e=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=e}){const u=v("div.slider-fill"),c=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},u,c),d=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const m=w=>{f=w,_(),a(f)},_=()=>{d.style.setProperty("--p",String(Hn((f-n)/(t-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=w=>{const P=h.getBoundingClientRect(),M=P.height,C=Hn((w.clientX-P.left-M/2)/(P.width-M),0,1),L=n+C*(t-n);return Hn(Math.round(L/e)*e,n,t)};h.addEventListener("pointerdown",w=>{h.setPointerCapture(w.pointerId),d.classList.add("dragging");const P=p(w);P!==f&&m(P)}),h.addEventListener("pointermove",w=>{if(!d.classList.contains("dragging"))return;const P=p(w);P!==f&&m(P)});const g=()=>d.classList.remove("dragging");return h.addEventListener("pointerup",g),h.addEventListener("pointercancel",g),_(),{el:d,set(w){w!==f&&!d.classList.contains("dragging")&&(f=w,_())}}}function Lb(n,t,e,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(t.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of e){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=t.getBoundingClientRect(),h=s.offsetWidth,d=s.offsetHeight,f=c.top-u.top<d+16,m=Hn(c.right-u.left-h,10,u.width-h-10);s.style.left=`${m}px`,s.style.top=f?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const _=Hn((c.left+c.width/2-u.left-m)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function Db(n){const t=parseInt(String(n).replace("#",""),16);if(Number.isNaN(t))return null;const e=(t>>16&255)/255,i=(t>>8&255)/255,s=(t&255)/255,o=Math.max(e,i,s),r=o-Math.min(e,i,s);let a=0;return r>0&&(o===e?a=(i-s)/r%6:o===i?a=(s-e)/r+2:a=(e-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function mc(n,t,e=1){const i=s=>{const o=(s+n/60)%6;return Math.round((e-e*t*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const gc=.12;function Ib({value:n,onInput:t}){const e=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},e);let s=!1;const o=(u,c,h)=>{i.classList.remove("empty"),e.style.left=`${u*100}%`,e.style.top=`${c*100}%`,e.style.background=h},r=u=>{const c=u&&Db(u);if(!c){i.classList.add("empty");return}o(c.h/360,Hn((1-c.s)/(1-gc),0,1),mc(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),h=Hn((u.clientX-c.left)/c.width,0,1),d=Hn((u.clientY-c.top)/c.height,0,1),f=mc(Math.min(359.9,h*360),1-d*(1-gc),1);o(h,d,f),t(f)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const h=Hn((parseFloat(e.style.left)||0)/100+c[0],0,1),d=Hn((parseFloat(e.style.top)||0)/100+c[1],0,1),f=mc(Math.min(359.9,h*360),1-d*(1-gc),1);o(h,d,f),t(f)}),r(n),{el:i,set(u){s||r(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a0=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=a0(s);i.appendChild(o)}),i},Nb=(n,t={})=>{const i={...Ub,...t};return a0(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Af=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vc=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t2=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e2=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n2=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i2=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s2=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o2=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r2=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a2=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l2=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c2=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u2=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d2=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h2=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f2=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p2=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m2=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g2=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v2=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _2=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x2=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y2=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _c=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M2=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cf=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b2=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S2=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w2=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E2=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T2=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A2=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C2=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R2=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P2=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L2=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D2=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I2=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U2=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N2=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O2=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F2=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k2=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B2=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z2=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rf=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H2=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G2=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V2=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W2=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $2=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X2=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q2=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y2=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K2=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pf=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z2=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J2=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j2=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q2=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lf=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Df=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const If=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nf=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],Of={wxCloud:h2,wxCloudSun:d2,wxCloudMoon:l2,wxRain:c2,wxDrizzle:s2,wxStorm:a2,wxSnow:u2,wxFog:o2,wxHail:r2,wxArrow:J2,wxGauge:T2,wxWind:IS,pin:$2,power:oS,sun:Uf,sofa:MS,film:M2,moon:Z2,door:g2,ceiling:D2,pendant:F2,spots:Rf,floor:U2,table:I2,strip:If,chandelier:A2,sconce:O2,track:SS,linear:Pf,cove:tS,mirror:rS,garden:b2,downlight:n2,pictureLight:E2,stepLight:w2,uplight:RS,lantern:N2,cluster:Fb,ring:US,flood:Uf,utensils:zS,pencil:nS,wand:VS,car:qb,evCharger:y2,curtain:Q2,shutter:Wb,cool:yS,heat:Cf,dry:x2,fan:_c,auto:lS,wind:WS,leaf:z2,down:Kb,back:Zb,plus:sS,minus:Pf,thermo:LS,sliders:_S,check:Yb,home:R2,settings:fS,ac:Af,folder:S2,plug:Lf,dim:CS,bright:AS,tv:FS,bed:Gb,palette:j2,sparkles:If,close:$S,shield:pS,link:H2,copy:p2,chat:Y2,book:$b,terminal:PS,rotate:cS,globe:C2,laptop:k2,clock:i2,box:vc,download:v2,undo:kS,activity:Ob,key:L2,external:zb,camera:Xb,stop:TS,homeassistant:P2,phone:xS,radar:Df,ok:e2,alert:t2,next:Jb,unlink:BS,spinner:V2,bridge:dS,bulb:Rf,list:G2,trash:NS,fit:hS,redo:aS,map:X2,opening:m2,furniture:Bb,layers:B2,stairs:Qb,rotateCw:uS,zoomIn:qS,zoomOut:YS,split:ES,duplicate:f2,window:kb,room:wS,switch:DS,outlet:Lf,ceilingFan:_c,speaker:bS,soundbar:Hb,appliance:vc,washer:Nf,dryer:Nf,fridge:vc,maximize:q2,minimize:K2,lock:W2,presence:Df,bike:Vb,floorFan:_c,leak:_2,gas:Cf,co2:Af,valve:XS,siren:mS,warning:OS,volume:HS,muted:GS,play:iS,pause:eS,skipBack:gS,skipFwd:vS,up:jb};function St(n,t=18,e=1.8){const i=Nb(Of[n]||Of.sparkles);return i.setAttribute("width",t),i.setAttribute("height",t),i.setAttribute("stroke-width",e),i.classList.add("icon"),i}const Lu="house3d.theme",Ks={acs:{name:"ACS",swatch:["#F47B2A","#C52551","#FBB31A"],accent:"#F47B2A",accentRgb:"244, 123, 42",accentHi:"#FFA56B",accent2:"#C52551",accent3:"#FBB31A",bg:"#0e0b0a",panelRgb:"26, 19, 16",mood:"#2c1509",body:["#7a4a2c","#5c2234","#1b1513"],muted:"rgba(246, 236, 228, 0.6)",faint:"rgba(246, 236, 228, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},crimson:{name:"ACS Crimson",swatch:["#E0446E","#F47B2A","#2b0d17"],accent:"#D93A64",accentRgb:"217, 58, 100",accentHi:"#FF86A6",accent2:"#F47B2A",accent3:"#FBB31A",bg:"#0f090b",panelRgb:"28, 15, 20",mood:"#2e0c18",body:["#6e2a3c","#6a3a22","#1a1215"],muted:"rgba(246, 232, 236, 0.6)",faint:"rgba(246, 232, 236, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},midnight:{name:"Midnight",swatch:["#3d8bff","#17274f","#ffb46b"],accent:"#3d8bff",accentRgb:"61, 139, 255",accentHi:"#6fb0ff",accent2:"#2f7cf6",accent3:"#ffb46b",bg:"#0a0e1a",panelRgb:"14, 18, 30",mood:"#17274f",body:["#5b6f8f","#6e5a4a","#2b3140"],muted:"rgba(222, 230, 247, 0.58)",faint:"rgba(222, 230, 247, 0.34)",display:null},emerald:{name:"Emerald",swatch:["#22b573","#0d2a1d","#f3c969"],accent:"#1fa868",accentRgb:"31, 168, 104",accentHi:"#6fe3a8",accent2:"#0f7a4a",accent3:"#f3c969",bg:"#070f0c",panelRgb:"12, 22, 18",mood:"#0c2a1d",body:["#2f6a52","#5a5a34","#121a17"],muted:"rgba(226, 244, 236, 0.58)",faint:"rgba(226, 244, 236, 0.34)",display:null},royal:{name:"Royal",swatch:["#8b5cf6","#24164a","#f0abfc"],accent:"#7c4dff",accentRgb:"124, 77, 255",accentHi:"#b49bff",accent2:"#5b2fd6",accent3:"#f0abfc",bg:"#0b0915",panelRgb:"20, 15, 36",mood:"#23154a",body:["#4e3d8a","#6a3a5c","#16131f"],muted:"rgba(234, 228, 250, 0.58)",faint:"rgba(234, 228, 250, 0.34)",display:null}},Ed="acs";let Du=Ed;const Iu=new Set;function Uu(){try{return localStorage.getItem(Lu)}catch{return null}}function l0(){const n=Uu();return Ks[n]?n:Ks[Du]?Du:Ed}function Nu(){return Ks[l0()]}function KS(n){return Iu.add(n),()=>Iu.delete(n)}let Ff=!1;function ZS(){if(Ff)return;Ff=!0;const n=document.createElement("link");n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&display=swap",document.head.appendChild(n)}function Td(){const n=l0(),t=Ks[n],e=document.documentElement.style;document.documentElement.dataset.theme=n,e.setProperty("--accent",t.accent),e.setProperty("--accent-rgb",t.accentRgb),e.setProperty("--accent-hi",t.accentHi),e.setProperty("--accent-2",t.accent2),e.setProperty("--accent-3",t.accent3),e.setProperty("--bg",t.bg),e.setProperty("--panel-rgb",t.panelRgb),e.setProperty("--mood-idle",t.mood),e.setProperty("--muted",t.muted),e.setProperty("--faint",t.faint),e.setProperty("--body-a",t.body[0]),e.setProperty("--body-b",t.body[1]),e.setProperty("--body-c",t.body[2]),t.display?(ZS(),e.setProperty("--f-display",t.display)):e.removeProperty("--f-display");for(const i of Iu)i(t,n);return t}function JS(n){return Du=Ks[n]?n:Ed,Td()}function kf(n){try{n&&Ks[n]?localStorage.setItem(Lu,n):localStorage.removeItem(Lu)}catch{}return Td()}const Ou="house3d:kiosk",Fu="house3d-kiosk",jS=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,QS=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function c0(){try{const t=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=t?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:t,root:i}}catch{return{}}}function Bf(n,t){if(!n||n.getElementById(Fu))return!!n;const e=document.createElement("style");return e.id=Fu,e.textContent=t,n.appendChild(e),!0}function zf(n){n?.getElementById(Fu)?.remove()}const Ad=()=>{try{return localStorage.getItem(Ou)==="1"}catch{return!1}};function u0(){const{main:n,root:t}=c0(),e=Bf(n,jS),i=Bf(t,QS);return e&&i}function d0(){const{main:n,root:t}=c0();zf(n),zf(t)}function tw(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function ew(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function nw(){const n=!Ad();try{n?localStorage.setItem(Ou,"1"):localStorage.removeItem(Ou)}catch{}return n?(tw(),{on:n,ok:u0()}):(d0(),ew(),{on:n,ok:!0})}function iw(){if(Ad()){let n=0;const t=setInterval(()=>{(u0()||++n>20)&&clearInterval(t)},250)}window.addEventListener("pagehide",d0)}const sn=(n,...t)=>n.replaceChildren(...t.flat(1/0).filter(e=>e!=null&&e!==!1)),xc="house3d_auto_",sw=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],yc=n=>String(Math.abs(n)).padStart(2,"0"),Tr=n=>JSON.parse(JSON.stringify(n??null)),Ke=n=>n==null?[]:Array.isArray(n)?n:[n],Qi=n=>String(n||"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase());let Mi=null,Aa=null;function ku(){return Mi?Promise.resolve(Mi):Aa||(Aa=(async()=>{const n=Xe(),t=_=>new Promise(p=>{let g=!1;n.connection.subscribeMessage(w=>{g||(g=!0,p(w))},{type:_}).then(w=>setTimeout(()=>w(),1e3)).catch(()=>p({})),setTimeout(()=>{g||(g=!0,p({}))},5e3)}),e=async _=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:_}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([t("trigger_platforms/subscribe"),t("condition_platforms/subscribe"),e("triggers"),e("conditions"),e("services"),e("title")]),u=_=>l[`component.${_}.title`]||Qi(_),c={...o,...r,...a},h=(_,p,g)=>{const[w,P]=p.split(".");return c[`component.${w}.${_}.${P}.${g}`]},d=Object.entries(i).map(([_,p])=>({key:_,kind:"smart",group:u(_.split(".")[0]),name:h("triggers",_,"name")||Qi(_.split(".")[1]),desc:h("triggers",_,"description")||"",def:p,field:g=>h("triggers",_,`fields.${g}.name`)||Qi(g)})),f=Object.entries(s).map(([_,p])=>({key:_,kind:"smart",group:u(_.split(".")[0]),name:h("conditions",_,"name")||Qi(_.split(".")[1]),desc:h("conditions",_,"description")||"",def:p,field:g=>h("conditions",_,`fields.${g}.name`)||Qi(g)})),m=[];for(const[_,p]of Object.entries(n.services))for(const[g,w]of Object.entries(p)){const P=`${_}.${g}`;m.push({key:P,kind:"service",group:u(_),name:h("services",P,"name")||w.name||Qi(g),desc:h("services",P,"description")||w.description||"",def:w,field:M=>h("services",P,`fields.${M}.name`)||w.fields?.[M]?.name||Qi(M)})}return Mi={triggers:d,conditions:f,actions:m,domainName:u},Mi})(),Aa)}function Cd(){const n=Xe(),t=e=>{const i=n.entities?.[e],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(e=>({id:e.entity_id,domain:e.entity_id.split(".")[0],name:e.attributes.friendly_name||e.entity_id,area:t(e.entity_id),dc:e.attributes.device_class||"",unit:e.attributes.unit_of_measurement||""})).sort((e,i)=>(e.area+e.name).localeCompare(i.area+i.name))}const nl=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function h0(n){const t=Ke(n).filter(Boolean);return t.length?e=>t.some(i=>(!i.domain||Ke(i.domain).includes(e.domain))&&(!i.device_class||Ke(i.device_class).includes(e.dc))):()=>!0}function Cr(n,t,{multi:e=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=Cd().filter(i);let r=e?Ke(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),u=v("div.au-chips"),c=()=>{sn(u,...(e?r:r?[r]:[]).map(d=>v("span.au-chip",nl(o.find(f=>f.id===d))||d,v("button",{"aria-label":"Remove",onclick:()=>{r=e?r.filter(f=>f!==d):null,c(),t(r)}},"×")))),a.hidden=!e&&!!r},h=()=>{const d=a.value.trim().toLowerCase(),f=(d?o.filter(m=>`${m.area} ${m.name} ${m.id}`.toLowerCase().includes(d)):o).slice(0,d?10:6);sn(l,...f.map(m=>v("button.au-opt",{onmousedown:_=>_.preventDefault(),onclick:()=>{r=e?[...new Set([...r,m.id])]:m.id,a.value="",sn(l),c(),t(r)}},v("b",m.name),v("small",m.area||m.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>sn(l),150)),c(),v("div.au-picker",u,a,l)}const In=(n,t,e)=>{const i=v("div.disp-seg"),s=()=>sn(i,...n.map(([o,r])=>v(`button.pill${t()===o?".on":""}`,{onclick:()=>{e(o),s()}},r)));return s(),i},os=(n,t,{min:e,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:e,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>t(a.target.value===""?void 0:Number(a.target.value))}),Bs=(n,t,e="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:e,oninput:s=>t(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:e,oninput:s=>t(s.target.value)});function il(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const t=String(n).trim().startsWith("-"),[e,i,s]=String(n).replace("-","").split(":").map(Number);return(t?-1:1)*((e||0)*3600+(i||0)*60+(s||0))}const ow=n=>`${n<0?"-":""}${yc(Math.floor(Math.abs(n)/3600))}:${yc(Math.floor(Math.abs(n)%3600/60))}:${yc(Math.abs(n)%60)}`;function mr(n,t,{signed:e=!1}={}){const i=il(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>t(ow((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",e?In([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,os(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),os(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),os(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function Ar(n,t,e=3){const i=v("textarea.rt-input.au-text.au-json",{rows:e,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){t(void 0),i.classList.remove("bad");return}try{t(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function sl(n,t,e){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",os(t(),e,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return In([[!0,"Yes"],[!1,"No"]],()=>!!t(),e);case"text":case"state":case"theme":case"conversation_agent":return Bs(t(),e,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(t()||"").slice(0,8),oninput:r=>e(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:t()||"",oninput:r=>e(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(t()||"").replace(" ","T").slice(0,16),oninput:r=>e(`${r.target.value.replace("T"," ")}:00`)});case"duration":return mr(t(),e,{signed:o.mode==="offset"});case"select":{const r=Ke(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,Qi(a)]);if(o.multiple){const a=()=>Ke(t()),l=v("div.disp-seg"),u=()=>sn(l,...r.map(([c,h])=>v(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const d=a();e(d.includes(c)?d.filter(f=>f!==c):[...d,c]),u()}},h)));return u(),l}return r.length<=8?In(r,t,e):v("select.rt-input",{onchange:a=>e(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:t()===a},l)))}case"automation_behavior":return o.mode==="condition"?In([["any","Any one of them"],["all","All of them"]],()=>t()||"any",e):In([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>t()||"each",e);case"entity":return Cr(t(),e,{multi:!!o.multiple,filter:h0(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Ke(t()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const u=l.target.value;e([1,3,5].map(c=>parseInt(u.slice(c,c+2),16)))}})}case"color_temp":return v("div.au-line",os(t(),e,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Ke(o.unit_of_measurement),a=t()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return t()||e(a),v("div.au-line",In([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,e({...a})}),os(a.value?.number,l=>{a.value={...a.value,number:l},e({...a})},{width:90}),r.length>1?In(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},e({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return Ar(t(),e)}}function rw(n,t,e){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",e(r),a.required?null:v("small"," optional")),sl(a.selector,()=>t[r],l=>{l===void 0||l===""?delete t[r]:t[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,u]of Object.entries(a.fields))s.push([l,u]);continue}a.required||t[r]!==void 0?(t[r]===void 0&&a.default!==void 0&&(t[r]=Tr(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>t[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},St("sliders",13),`More options (${s.length})`);for(const[l,u]of s)r.append(o(l,u));i.append(a,r)}return i}const f0=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],p0=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],m0=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],aw={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function lw(n,t){const e=n==="trigger"?Mi.triggers:n==="condition"?Mi.conditions:Mi.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?f0:n==="condition"?p0:m0).map(p=>({...p,group:i,kind:"classic"})),...e],r=aw[n].map(p=>o.find(g=>g.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,g)=>p===i?-1:g===i?1:p.localeCompare(g));let l=null;const u=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=v("div.au-groups"),h=v("div.au-cat");let d=null;const f=p=>{d.remove(),t(p)},m=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),_=()=>{const p=u.value.trim().toLowerCase();sn(c,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,_()}},"Popular"),a.map(w=>v(`button.pill${l===w?".on":""}`,{onclick:()=>{l=w,u.value="",_()}},w)));const g=p?o.filter(w=>`${w.name} ${w.desc} ${w.group} ${w.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(w=>w.group===l):r;sn(h,g.length?g.map(m):v("div.au-note","Nothing found"))};u.addEventListener("input",_),d=v("div.au-overlay",{onclick:p=>{p.target===d&&d.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>d.remove()},St("close",15))),u,c,h)),_(),document.body.append(d),u.focus()}function cw(n,t){if(t.kind==="classic")return t.make();const e={};for(const[s,o]of Object.entries(t.def.fields||{}))o.required&&o.default!==void 0&&(e[s]=Tr(o.default));if(n==="action"){const s={action:t.key};return t.def.target&&(s.target={entity_id:[]}),Object.keys(e).length&&(s.data=e),s}const i={[n]:t.key};return t.def.target&&(i.target={entity_id:[]}),i.options=e,i}function uw(n,t){if(n==="action"){const o=t.action||t.service;if(o){const l=Mi.actions.find(u=>u.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in t)||(t.condition?"condition":"");return{title:m0.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const e=t[n]||t.platform,i=(n==="trigger"?Mi.triggers:Mi.conditions).find(o=>o.key===e);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&e==="state"&&Ke(t.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?f0:p0).find(o=>o.key===e)?.name||Qi(e),sub:"Classic",classic:e}}const Ca=new WeakSet,dw=n=>{const t=Ke(n.target?.entity_id??n.entity_id);if(!t.length)return"";const e=Xe()?.states||{},i=s=>e[s]?.attributes?.friendly_name||s;return t.length===1?i(t[0]):`${i(t[0])} +${t.length-1}`};function _i(n,t){const e=v("div.au-steps"),i=(o,r)=>{const a=uw(n,o),l=o.enabled===!1,u=Ca.has(o),c=dw(o),h=()=>{u?Ca.delete(o):Ca.add(o),s()};return v(`div.au-step${l?".off":""}${u?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:u?"Open":"Fold",onclick:h},St(u?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{t.splice(r-1,0,t.splice(r,1)[0]),s()}},St("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},St(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{t.splice(r+1,0,Tr(o)),s()}},St("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{t.splice(r,1),s(),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},St("close",13)))),u?null:g0(n,o,a))};function s(){sn(e,t.map(i),v("button.pill.au-add",{onclick:async()=>{await ku(),lw(n,o=>{t.forEach(a=>Ca.add(a));const r=cw(n,o);t.push(r),s(),requestAnimationFrame(()=>e.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},St("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),e}function hw(n,t){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),Cr(Ke(n.target.entity_id),e=>{n.target.entity_id=e},{multi:!0,filter:h0(t?.entity),placeholder:"Add devices… (search by room or name)"}))}const ol=(n,t)=>{if(t){for(const e of Object.keys(n))delete n[e];Object.assign(n,t)}};function g0(n,t,e){if(e.it){const i=n==="action"?t.data||={}:t.options||={};return v("div.au-fields",e.it.def.target?hw(t,e.it.def.target):null,rw(e.it.def.fields,i,e.it.field))}if(n==="trigger")switch(e.classic){case"time":return v("div.au-field",v("label","At"),sl({time:{}},()=>t.at,i=>{t.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),In([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>t.hours==="/1"?"hour":t.minutes,i=>{i==="hour"?(t.hours="/1",t.minutes=0):(delete t.hours,t.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),Cr(Ke(t.entity_id),i=>{t.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),Bs(t.from,i=>{i?t.from=i:delete t.from},"any"),v("span","To"),Bs(t.to,i=>{i?t.to=i:delete t.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),mr(t.for,i=>{il(i)?t.for=i:delete t.for})));case"numeric_state":return v0(t);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),Bs(Ke(t.command).join(`
`),i=>{t.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return In([["start","Starts"],["shutdown","Shuts down"]],()=>t.event,i=>{t.event=i});case"template":return v("div.au-field",v("label","Template"),Bs(t.value_template,i=>{t.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return Ar(t,i=>ol(t,i),4)}if(n==="condition"||e.block==="condition")return fw(t);switch(e.block){case"delay":return v("div.au-field",v("label","Wait for"),mr(t.delay,i=>{t.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),_i("trigger",t.wait_for_trigger=Ke(t.wait_for_trigger)),v("div.au-field",v("label","Give up after"),mr(t.timeout,i=>{il(i)?t.timeout=i:delete t.timeout})),v("div.au-field",v("label","If it gives up"),In([[!0,"Carry on"],[!1,"Stop"]],()=>t.continue_on_timeout!==!1,i=>{t.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),_i("condition",t.if=Ke(t.if)),v("div.au-sub","Then"),_i("action",t.then=Ke(t.then)),v("div.au-sub","Else (optional)"),_i("action",t.else=Ke(t.else)));case"repeat":{const i=t.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>sn(o,s()==="count"?v("div.au-line",v("span","Times"),os(i.count,a=>{i.count=a||1},{min:1,width:70})):_i("condition",i[s()]=Ke(i[s()])));return r(),v("div.au-fields",In([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),_i("action",i.sequence=Ke(i.sequence)))}case"parallel":return _i("action",t.parallel=Ke(t.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),Bs(t.stop,i=>{t.stop=i}));default:return Ar(t,i=>ol(t,i),4)}}function v0(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),Cr(Ke(n.entity_id),t=>{n.entity_id=t},{multi:!0,filter:t=>["sensor","number","input_number","climate"].includes(t.domain)})),v("div.au-line",v("span","Above"),os(n.above,t=>{t===void 0?delete n.above:n.above=t}),v("span","Below"),os(n.below,t=>{t===void 0?delete n.below:n.below=t})))}function fw(n){const t=n.condition;if(t==="state"&&Ke(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(t==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),Cr(Ke(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),In([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),mr(n.for,i=>{il(i)?n.for=i:delete n.for})));if(t==="numeric_state")return v0(n);if(t==="time"){const i=()=>Ke(n.weekday),s=v("div.disp-seg"),o=()=>sn(s,...sw.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(u=>u!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),sl({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),sl({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(t==="and"||t==="or"||t==="not")return _i("condition",n.conditions=Ke(n.conditions));if(t==="template")return v("div.au-field",v("label","Template"),Bs(n.value_template,i=>{n.value_template=i},"",!0));if(t==="sun")return v("div.au-line",v("span","After"),In([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),In([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const e=Mi.conditions.find(i=>i.key===t);return e?g0("condition",n,{it:e}):Ar(n,i=>ol(n,i),4)}function pw(){const n=Cd(),t=n.filter(l=>l.domain==="light"),e=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(Xe()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=t.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=e&&(t.find(l=>l.area&&l.area===e.area)||t[0]);return[t[0]&&{title:`Tell me when ${nl(t[0])} turns on`,cfg:{alias:`${t[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[t[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${nl(t[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${e.area||e.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[e.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},t.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}}]}},t.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const _0=()=>Object.keys(Xe()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function mw(n){const t=Xe(),e=_0();if(!e)throw new Error("no-ai");const i=Cd().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${nl(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(t.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await t.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:e},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function gw(n,t){const e=Xe();if(!e?.callApi||!e.user?.is_admin){sn(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}ku();function i(){sn(t.headSlot);const o=Object.values(e.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(xc)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(xc)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),u=v("button.pill.primary",{onclick:()=>h()},St("sparkles",14),"Make it"),c=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){t.toast("Write your idea first");return}if(!_0()){sn(c,St("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}u.disabled=!0,sn(c,St("spinner",14),v("span","Thinking…"));try{const m=await mw(f);sn(c),t.toast("Here is a draft: check it, then Save"),s(m,null)}catch(m){sn(c,St("alert",14),v("span",`The AI could not make it: ${m?.message||m}. Try saying it differently, or build it below.`))}finally{u.disabled=!1}}const d=(f,m)=>{const _=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",St("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",_?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{e.callService("automation","trigger",{entity_id:f.entity_id}),t.toast("Running")}},St("play",15)),v(`button.round${_?".on":""}`,{title:_?"Turn off":"Turn on",onclick:async()=>{await e.callService("automation",_?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},St("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await e.callApi("GET",`config/automation/config/${p}`),p)}catch{t.toast("This one is in YAML: edit it in Home Assistant")}}},St("pencil",15)):null,m?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await e.callApi("DELETE",`config/automation/config/${p}`),t.toast("Deleted"),setTimeout(i,600))}},St("trash",15)):null)};sn(n,v("div.au-ai",l,v("div.au-ai-row",u,v("button.pill",{onclick:()=>s(null,null)},St("plus",14),"Build step by step"))),c,v("div.field-label",v("span","Ideas")),v("div.au-ideas",pw().map(f=>v("button.au-idea-btn",{onclick:()=>s(Tr(f.cfg),null)},St("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>d(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>d(f,!1))):null)}async function s(o,r){sn(n,v("div.au-note",St("spinner",14)," Loading Home Assistant’s triggers and actions…")),await ku();const a=o?Tr(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Ke(a.triggers??a.trigger),delete a.trigger,a.conditions=Ke(a.conditions??a.condition),delete a.condition,a.actions=Ke(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),u=v("div.au-editor");let c=!1;const h=()=>{if(c){sn(u,Ar(a,P=>ol(a,P),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),m=v("div.field-label.au-sec",v("span","2 · And if (optional)")),_=v("div.field-label.au-sec",v("span","3 · Then do")),p=P=>P.scrollIntoView({block:"start",behavior:"smooth"}),g=v("div.au-jump"),w=()=>sn(g,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(m)},"And if"),v("button.pill",{onclick:()=>p(_)},"Then do"));w(),u.addEventListener("au-changed",w),sn(u,g,f,_i("trigger",a.triggers),m,_i("condition",a.conditions),_,_i("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),In([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,P=>{a.mode=P}))};async function d(){if(!String(a.alias||"").trim()){t.toast("Give it a name"),l.focus();return}if(!a.triggers.length){t.toast("Add at least one trigger (When)");return}if(!a.actions.length){t.toast("Add at least one action (Then do)");return}const f=await e.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),m=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(m){t.toast(`Check “${m==="triggers"?"When":m==="conditions"?"And if":"Then do"}”: ${f[m].error}`);return}const _=r||`${xc}${Date.now().toString(36)}`;try{await e.callApi("POST",`config/automation/config/${_}`,{...a,id:_,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),t.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){t.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}sn(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),In([[!1,"Simple"],[!0,"JSON"]],()=>c,f=>{c=f,h()})),u,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:d},St("check",15),"Save"))),sn(t.headSlot,v("button.pill.primary.rt-save-top",{onclick:d},St("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&u.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const Mc=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),vw=["sun","moon","bed","sofa","film","utensils","door","sparkles"],Bu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],_w=[-60,-30,-15,0,15,30,60],xw=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function x0(n){if(!n||n.kind==="none")return"Button only";const t=!n.days||n.days.length===7?"every day":Bu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${t}`;const e=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${e} · ${t}`}function yw(n,t){const e={};for(const[i,s]of Object.entries(n)){const o=t.lightCfg.get(i),r=o&&Un(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?e[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?e[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:e[r]={state:s.on?"on":"off"}}return e}function Mw(n){if(!n||n.kind==="none")return null;const t=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,e=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:t(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[e],conditions:i}}async function Hf(n,t,{remove:e=!1}={}){const i=Xe();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(e)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=yw(n.lights,t);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=Mw(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${x0(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function Gf(){return structuredClone(await sp()||await Xu())}function bw(n,t,e,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=e.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const u=v("div.disp-seg.rt-tabs"),c=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([P,M])=>v(`button.pill${l===P?".on":""}`,{onclick:()=>{l=P,c(),h()}},M))),h=()=>l==="autos"?gw(s,{toast:e.toast,headSlot:r}):p(),d=[a,u,s],f=n.lights.filter(P=>!P.dumb&&!(P.plate&&!Un(P))),m=new Map(n.rooms.map(P=>[P.id,P.name])),_=new Map;for(const P of f)_.has(P.room)||_.set(P.room,[]),_.get(P.room).push(P);function p(){r.replaceChildren();const P=n.scenes;Mc(s,v("button.pill.primary.rt-new",{onclick:()=>{g(null)}},St("plus",15),"New scene"),P.length?v("div.rt-list",P.map(M=>v("div.rt-row",v("span.rt-ic",St(M.icon,18)),v("div.rt-txt",v("b",M.name),v("small",M.routine?x0(M.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{t.applyScene(M.id),e.toast(`${M.name} on`)}},St("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>g(M)},St("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>w(M)},St("trash",15))))):null,v("div.sheet-note",St("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function g(P){const M=P?structuredClone({...P,routine:P.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},C=M.routine.when;C.days||=Bu.map(([O])=>O),C.at||="22:30",C.offset??=0;const L=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:O=>{M.name=O.target.value}}),z=v("div.disp-seg"),E=()=>z.replaceChildren(...vw.map(O=>v(`button.pill.rt-icon${M.icon===O?".on":""}`,{onclick:()=>{M.icon=O,E()}},St(O,16)))),y=v("div.rt-devices"),b=()=>y.replaceChildren(...[..._].map(([O,S])=>v("div.rt-room",v("div.rt-room-head",v("b",m.get(O)||O),v("button.pill",{onclick:()=>{for(const I of S)M.lights[I.id]={on:!0,...I.capabilities.includes("brightness")?{brightness:1}:{}};b()}},"All on"),v("button.pill",{onclick:()=>{for(const I of S)M.lights[I.id]={on:!1};b()}},"All off"),v("button.pill",{onclick:()=>{for(const I of S)delete M.lights[I.id];b()}},"Not in scene")),S.map(I=>{const R=M.lights[I.id],j=R?R.on?"on":"off":"skip",at=Mt=>{Mt==="skip"?delete M.lights[I.id]:Mt==="off"?M.lights[I.id]={on:!1}:M.lights[I.id]={on:!0,...I.capabilities.includes("brightness")?{brightness:R?.brightness??1}:{}},b()},ht=j==="on"&&I.capabilities.includes("brightness")?cr({min:5,max:100,step:1,value:Math.round((R.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:Mt=>{M.lights[I.id].brightness=Mt/100}}).el:null;return v(`div.rt-dev${j!=="skip"?".picked":""}`,{"data-id":I.id},v("div.rt-dev-top",v("span.rt-dev-ic",St(I.type,15)),v("span.rt-dev-name",I.name,Un(I)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([Mt,It])=>v(`button.pill${j===Mt?".on":""}`,{onclick:()=>at(Mt)},It)))),ht)})))),B=v("div.disp-seg"),k=v("div.rt-when"),V=()=>{B.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([S,I])=>v(`button.pill${C.kind===S?".on":""}`,{onclick:()=>{C.kind=S,V()}},I)));const O=v("div.disp-seg",Bu.map(([S,I])=>v(`button.pill${C.days.includes(S)?".on":""}`,{onclick:()=>{C.days=C.days.includes(S)?C.days.filter(R=>R!==S):[...C.days,S],C.days.length||(C.days=[S]),V()}},I)));Mc(k,C.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:C.at,oninput:S=>{C.at=S.target.value||"22:30"}}):null,C.kind==="sunset"||C.kind==="sunrise"?v("div.disp-seg",_w.map(S=>v(`button.pill${C.offset===S?".on":""}`,{onclick:()=>{C.offset=S,V()}},S===0?"On time":`${S>0?"+":"−"}${Math.abs(S)} min`))):null,C.kind!=="none"?v("div.field-label",v("span","Days")):null,C.kind!=="none"?O:null)},W=new Set(f.map(O=>O.id)),U=t.on(O=>{if(!y.isConnected){U();return}if(O.type!=="light"||!W.has(O.id))return;const S=f.find(j=>j.id===O.id),I=t.state.lights[O.id];M.lights[O.id]=I.on?{on:!0,...S.capabilities.includes("brightness")&&I.brightness!=null?{brightness:I.brightness}:{}}:{on:!1},b();const R=y.querySelector(`[data-id="${CSS.escape(O.id)}"]`);R&&(R.scrollIntoView({block:"nearest",behavior:"smooth"}),R.classList.add("flash"),setTimeout(()=>R.classList.remove("flash"),900))}),H=v("button.pill.primary",{onclick:()=>T()},St("check",15),"Save");async function T(){if(!M.name.trim()){e.toast("Give the scene a name"),L.focus();return}if(!Object.keys(M.lights).length){e.toast("Pick at least one light (On or Off)");return}H.disabled=!0;try{const O=await Gf();O.scenes||=[],M.name=M.name.trim(),M.id||=`${xw(M.name)}_${Math.random().toString(36).slice(2,6)}`;const S={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...C}}};C.kind==="none"&&(S.routine.when={kind:"none"});const I=O.scenes.findIndex(j=>j.id===M.id);I>=0?O.scenes[I]={...O.scenes[I],...S}:O.scenes.push(S);const R=await Hf(S,t);await Lc(O),e.toast(R.skipped?"Saved in House 3D (Home Assistant automations need an admin)":R.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${R.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(O){H.disabled=!1,e.toast(`Could not save: ${O?.message||O}`)}}Mc(s,v("div.field-label",v("span","Name")),L,v("div.field-label",v("span","Icon")),z,v("div.field-label",v("span","Lights")),v("div.rt-tip",St("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{M.lights={};for(const O of f){const S=t.state.lights[O.id];S?.on&&(M.lights[O.id]={on:!0,...O.capabilities.includes("brightness")&&S.brightness!=null?{brightness:S.brightness}:{}})}b(),e.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const O of f)M.lights[O.id]={on:!1};b()}},"Everything off"),v("button.pill",{onclick:()=>{M.lights={},b()}},"Clear")),y,v("div.field-label",v("span","When")),B,k,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),H)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>T()},St("check",15),"Save")),E(),b(),V(),L.focus()}async function w(P){if(confirm(`Delete “${P.name}”? Its Home Assistant scene and automation go too.`))try{const M=await Gf();M.scenes=(M.scenes||[]).filter(C=>C.id!==P.id),await Hf(P,t,{remove:!0}),await Lc(M),e.toast(`${P.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){e.toast(`Could not delete: ${M?.message||M}`)}}return c(),h(),{nodes:d,update(){}}}const Sw={none:"",good:"Good",fair:"Fair",poor:"Poor",bad:"Bad"},bc={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},ww={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},Ew={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},Vf=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],Tw="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",Wf="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",Aw="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",ir=new qt("#17274f"),Cw=["curtain","shutter","car","evCharger","bike"],Rw=n=>!n.device&&!n.plate&&!Cw.includes(n.type),ks=new qt,Sc=n=>`#${n.getHexString()}`;function Ra(n,t){if(n.type==="bike"||n.type==="car")return t.on?"Charging":"Not charging";if(n.type==="evCharger")return t.on?"Charging":"Idle";if(n.cover)return t.on?n.capabilities.includes("brightness")?`Open ${Math.round(t.brightness*100)}%`:"Open":"Closed";if(n.type==="leak")return t.on?"Water detected":"Dry";if(n.type==="gas")return t.on?"Gas detected":"Clear";if(n.type==="co2")return Number.isFinite(t.value)?`${Math.round(t.value)} ppm · ${Sw[Qa(t.value)]}`:t.on?"High (test)":"No reading";if(n.type==="valve")return t.on?"Open":"Closed";if(n.type==="siren")return t.on?"Sounding":"Silent";if(!t.on)return"Off";if(n.type==="ceilingFan"){const e=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return e&&i?"On · light and fan":e?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(t.brightness*100)}%`:"On"}function Pw(n,t){const e=Hn((n-t.min)/(t.max-t.min),0,1);return ks.set("#1c4fc0").lerp(new qt("#8a3d12"),e).clone()}function Lw(n,t,e,{onFocus:i,onMenu:s,onSunMode:o=null}){ir.set(Nu().mood);const{state:r}=e,a={room:"all",sheet:null,level:t.levels[0].id};let l=null;const u=new Map(t.rooms.map(F=>[F.id,F.name])),c=t.lights.filter(F=>!F.plate&&!F.dumb&&!F.device);let h=new Map,d=new Map;const f=[];function m(F,x){const N=F.members.filter($=>e.lightCfg.get($)?.critical);if(!N.length){g.toggle(F,x);return}for(const $ of F.members)N.includes($)||e.setLight($,{on:x});ae(`${F.name}: left ${N.map($=>e.lightCfg.get($).name).join(", ")} as it is (critical)`)}let _=0;const p=F=>(F?.link?.id||"").startsWith("media_player.");let g=null,w=new Map;const P=new Map(t.rooms.map(F=>[F.id,F.level])),M=t.levels.length>1,C=v("canvas",{tabindex:-1}),L=v("div.tooltip"),z=v("div.home-sub"),E=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:te},St("power",21,2.2)),y=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(y)},St("settings",17)),b=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(b,"scan")},St("camera",17)),B=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(B,"kiosk")},St(Ad()?"minimize":"maximize",17)),k=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>on({kind:"routines",tab:"autos"})},St("wand",17)),V={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},W=v("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function U(F){const[x,N]=V[F]||V.auto;W.title=N,W.dataset.mode=F,W.replaceChildren(St(x,17))}U("auto");const H=v("div.alarms",{hidden:!0,role:"alert"});let T="";const O=F=>u.get(F.room)||"";function S(F,x){const N=t.lights.filter(q=>q.type==="valve"&&q.medium==="gas"==(x==="gas")),$=N.filter(q=>q.room===F.room);return $.length?$:N}function I(){const F=[];for(const $ of t.lights){if(!$.safety||$.type==="valve")continue;const q=r.lights[$.id];q?.on&&($.type==="co2"&&Number.isFinite(q.value)&&q.value<Yp||F.push($))}const x=F.map($=>$.id).join("|")+"#"+t.lights.filter($=>$.type==="valve").map($=>r.lights[$.id].on?1:0).join("")+"#"+F.map($=>Math.round(r.lights[$.id].value||0)).join(",");if(x===T)return;F.some($=>!T.split("#")[0].split("|").includes($.id)),T=x,H.hidden=!F.length,document.documentElement.classList.toggle("alarming",F.length>0);const N=($,q)=>{const Y=S($,q);if(!Y.length)return v("span.al-note",`No ${q} valve on the plan`);const rt=Y.filter(ut=>r.lights[ut.id].on);return rt.length?v("button.al-act",{onclick:()=>{for(const ut of rt)e.setLight(ut.id,{on:!1}),l?.highlight(ut.id,4)}},St("valve",15,2.2),`Close ${q} valve`):v("span.al-done",St("ok",14,2.4),`${q==="gas"?"Gas":"Water"} valve closed`)};H.replaceChildren(...F.map($=>{const q=r.lights[$.id],Y=Un($)?"":" (test)",[rt,ut,lt]=$.type==="leak"?["leak",`Water leak · ${O($)}${Y}`,N($,"water")]:$.type==="gas"?["gas",`Gas leak · ${O($)}${Y}`,N($,"gas")]:$.type==="co2"?["co2",`CO₂ ${Number.isFinite(q.value)?`${Math.round(q.value)} ppm`:"high"} · ${O($)}${Y}`,v("span.al-note","Open a window")]:["siren",`${$.name} sounding${Y}`,v("button.al-act",{onclick:()=>{e.setLight($.id,{on:!1})}},"Stop")];return v(`div.al-item.al-${$.type}`,v("button.al-what",{onclick:()=>{vt($.room),l?.highlight($.id,5)}},v("span.al-icon",St(rt,17,2.2)),v("b",ut)),lt)}))}const R=v("div.weather",{hidden:!0}),j={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},at={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},ht=["N","NE","E","SE","S","SW","W","NW"],Mt=(F,x=0)=>Number.isFinite(Number(F))?Number(F).toFixed(x):null;function It(F){if(!F||t.showWeather===!1){R.hidden=!0;return}R.hidden=!1;const x=Mt(F.temperature),N=Mt(F.windSpeed),$=Number.isFinite(Number(F.windBearing))?ht[Math.round(Number(F.windBearing)/45)%8]:"",q=St("wxArrow",12,2.2);$&&(q.style.transform=`rotate(${(Number(F.windBearing)+180)%360}deg)`);const Y=(t.city||F.city||"").trim(),rt=[Y?v("span.wx-city",{title:"City"},St("pin",13),Y):null,v("span.wx-now",St(j[F.condition]||"wxCloud",17),v("b",x!=null?`${x}°`:"–"),v("span.wx-cond",at[F.condition]||F.condition)),N!=null?v("span.wx-item",{title:"Wind"},St("wind",14),`${N} ${F.windUnit}`,$?v("span.wx-dir",q,$):null):null,Mt(F.humidity)!=null?v("span.wx-item",{title:"Humidity"},St("dry",14),`${Mt(F.humidity)}%`):null].filter(Boolean);R.replaceChildren(...rt),R.classList.toggle("stale",!!F.stale),R.title=F.stale?`Weather service not answering. Last reading ${new Date(F.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:F.name?`Weather: ${F.name}`:"Weather"}const J=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(J,"layout")},St("split",17)),tt=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(tt,"agent")},St("sparkles",13,2.2),v("span","AI")),wt=v("div.scenes"),Vt=v("div.groups");Vt.style.display="none";const At=v("div.rooms"),ue=v("span.title"),ge=v("div.grid"),se=v("section.panel",wt,Vt,At,v("div.list-head",ue,v("button.pill",{onclick:()=>Lt(!0)},"All on"),v("button.pill",{onclick:()=>Lt(!1)},"All off")),v("div.devices",ge));t.hideRoomList&&se.classList.add("no-list");const de=v("section.sheet.hidden");de.inert=!0;const we=v("div.panel-toast");function ae(F,x=null){we.replaceChildren(...x?[v("span.toast-ai",St("sparkles",13,2.2),x),v("span",F)]:[F]),we.classList.toggle("ai",!!x),we.classList.add("show"),clearTimeout(we.timer),we.timer=setTimeout(()=>we.classList.remove("show"),3200)}const ve=v("div.confirm.hidden"),Ge=v("div.ring.hidden"),dn=new Map,qe=v("div.floors",{role:"group","aria-label":"Floors",hidden:!M},t.levels.map(F=>{const x=v("span.count.zero","0"),N=v("button.floor",{"aria-label":F.name,onclick:()=>{Pt(F.id)}},v("span",F.name),x);return dn.set(F.id,{b:N,count:x}),N})),Ye=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},St("fit",15,2)),et=v("div.card-clip",v("div.stage",C,qe,Ye),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>Ct()},St("home",17)),v("div",v("div.home-name",t.name),z)),tt,B,J,b,W,k,y,E),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),R,H,L,se,de,we,ve,Ge),De=v("div.card.booting",v("div.notch"),et);n.replaceChildren(De);const Ue=new Map;for(const F of t.scenes){const x=v("button.scene",{onclick:()=>{e.applyScene(F.id)}},St(F.icon,19),F.name);Ue.set(F.id,x),wt.append(x)}wt.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{on({kind:"routines"})}},St("plus",19),"New"));const X="house3d:room",A=120*1e3,st=()=>{try{return localStorage.getItem(X)||null}catch{return null}},ct=F=>{try{F?localStorage.setItem(X,F):localStorage.removeItem(X)}catch{}};let pt=Date.now();for(const F of["pointerdown","keydown","wheel"])n.addEventListener(F,()=>{pt=Date.now()},{capture:!0,passive:!0});function Ct(){a.sheet&&ii(),a.room!=="all"&&vt("all"),l?.resetView()}function Ot(){const F=st();F&&ft.has(F)&&a.room!==F&&vt(F)}setInterval(()=>{!a.sheet&&st()&&Date.now()-pt>A&&Ot()},15e3);const ft=new Map;for(const F of[{id:"all",name:"All"},...t.rooms.filter(x=>!x.hidden&&x.active!==!1)]){const x=v("span.count.zero","0"),N=v("button.room",{onclick:()=>{vt(F.id)}},F.name,x);ft.set(F.id,{b:N,count:x}),At.append(N)}function vt(F){F!=="all"&&!ft.has(F)||(a.room===F&&(F="all"),a.room=F,Ie(),je(),ft.get(F).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(F==="all"?null:{kind:"room",id:F}))}function Pt(F){a.room!=="all"&&P.get(a.room)!==F&&(a.room="all",Ie()),l?.setLevel(F),jt(F)}function jt(F){a.level!==F&&(a.level=F,M&&a.room==="all"&&Ie(),je())}function Ft(F){return a.room==="all"||F.room===a.room}function Lt(F){if(a.room==="all"){e.setAllLights(F);return}for(const x of c)x.room===a.room&&!x.critical&&e.setLight(x.id,{on:F})}function te(){if(c.some(x=>r.lights[x.id].on)||Object.values(r.acs).some(x=>x.on)){e.setAllLights(!1);for(const x of Object.keys(r.acs))e.acCfg.get(x).critical||e.setAC(x,{on:!1})}else e.setAllLights(!0)}const ee=new Map;function oe(F){const x=F.capabilities.includes("brightness"),N=()=>F.capabilities.length>0||p(F)||h.has(F.id),$=v("div.tile-sub"),q=$n?null:v("button.tile-more",{"aria-label":`${F.name} settings`,onclick:lt=>{lt.stopPropagation(),on({kind:"light",id:F.id})}},St("sliders",15)),Y=v(`div.tile${x?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":F.name},v("div.bubble",St(F.plate||F.device||F.capabilities.length?F.type:"plug",19)),v("div.tile-text",v("div.tile-name",F.name),$),F.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},St("lock",14,2.2)):null,q,v("div.tile-level"));let rt=null;Y.addEventListener("pointerdown",lt=>{if(lt.target.closest(".tile-more")||lt.button!==0)return;Y.setPointerCapture(lt.pointerId);const gt=r.lights[F.id];rt={x:lt.clientX,y:lt.clientY,start:gt.on?gt.brightness:0,moved:!1,step:null},Y.classList.add("pressed"),$n&&N()&&(rt.hold=setTimeout(()=>{!rt||rt.moved||(rt=null,Y.classList.remove("pressed"),on({kind:"light",id:F.id}))},420))}),Y.addEventListener("pointermove",lt=>{if(!rt)return;const gt=lt.clientX-rt.x;if(Math.hypot(gt,lt.clientY-rt.y)>8&&clearTimeout(rt.hold),!rt.moved&&x&&Math.abs(gt)>6&&Math.abs(gt)>Math.abs(lt.clientY-rt.y)&&(rt.moved=!0,Y.classList.add("dragging")),rt.moved){const _t=Hn(rt.start+gt/Y.clientWidth,0,1),Tt=Math.round(_t*20);Tt!==rt.step&&(rt.step,rt.step=Tt),e.setLight(F.id,_t<.04?{on:!1}:{on:!0,brightness:_t})}});const ut=lt=>{if(!rt)return;const gt=!rt.moved&&lt.type==="pointerup";clearTimeout(rt.hold),rt=null,Y.classList.remove("pressed","dragging"),gt&&yt(F.id)};return Y.addEventListener("pointerup",ut),Y.addEventListener("pointercancel",ut),Y.addEventListener("keydown",lt=>{(lt.key===" "||lt.key==="Enter")&&(lt.preventDefault(),yt(F.id))}),{el:Y,cfg:F,kind:"light",update(){const lt=r.lights[F.id];Y.classList.toggle("on",lt.on),Y.style.setProperty("--c",Sc(za(lt,ks))),Y.style.setProperty("--level",lt.on?String(lt.brightness):"0");const gt=d.get(F.id),_t=gt?`${Ra(F,lt)} · off in ${qp(gt.left)}`:Ra(F,lt);$.textContent=a.room==="all"&&!$n?`${_t} · ${u.get(F.room)}`:_t,Y.classList.toggle("timing",!!gt),q&&(q.hidden=!N())}}}function nt(F){const x=v("div.tile-sub"),N=v("div.value"),$=v("div.bubble"),q=ut=>lt=>{lt.stopPropagation();const gt=r.acs[F.id];e.setAC(F.id,{on:!0,target:gt.target+ut})},Y=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":F.name,onclick:()=>on({kind:"ac",id:F.id})},$,v("div.tile-text",v("div.tile-name",F.name),x),F.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},St("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:q(-1)},St("minus",15,2.2)),N,v("button",{"aria-label":"Warmer",onclick:q(1)},St("plus",15,2.2))),v("button.mini-power",{"aria-label":`${F.name} power`,onclick:ut=>{ut.stopPropagation();const lt=!r.acs[F.id].on;Ne(F,lt,()=>{e.setAC(F.id,{on:lt})})}},St("power",16,2.2)));Y.addEventListener("keydown",ut=>{ut.key==="Enter"&&on({kind:"ac",id:F.id})});let rt=null;return{el:Y,cfg:F,kind:"ac",update(){const ut=r.acs[F.id];Y.classList.toggle("on",ut.on),Y.classList.toggle("idle",ut.on&&ut.idle),Y.style.setProperty("--c",zn[ut.mode]),rt!==ut.mode&&($.replaceChildren(St(F.type==="thermostat"?"thermo":ut.mode,19)),rt=ut.mode),N.textContent=`${ut.target}°`,x.textContent=`${ut.on?ut.idle?"Idle":bc[ut.mode]:"Off"} · Room ${ut.roomTemp.toFixed($n?0:1)}°`}}}for(const F of t.acs)ee.set(F.id,nt(F));const kt=new Set(t.lights.filter(F=>Un(F)).map(F=>F.id)),mt=new Set(t.lights.filter(F=>F.plate).map(F=>F.id)),Nt=F=>F.plate?kt.has(F.id):F.dumb?kt.has(F.poweredBy)&&mt.has(F.poweredBy):!0;for(const F of t.lights)Nt(F)&&ee.set(F.id,oe(F));function Gt(F){if(l?.highlight(F.id,3),Un(F)){ae(`${F.name}: ${Ra(F,r.lights[F.id])}`);return}e.toggleLight(F.id),ae(r.lights[F.id].on?`Test: ${F.name} alarm (not linked to a sensor yet)`:`Test over: ${F.name}`)}function yt(F){const x=e.lightCfg.get(F);if(op.includes(x.type)){Gt(x);return}Ne(x,!r.lights[F].on,()=>{l?.lights.get(F)?.bump(),e.toggleLight(F)})}const re=F=>["tv","soundbar"].includes(F?.type)||(F?.link?.id||"").startsWith("media_player."),ne=(F,x)=>F?.confirm===!0||re(F)&&F?.confirm!==!1||!x&&F?.confirmOff===!0||["valve","siren"].includes(F?.type);function Ne(F,x,N){if(!ne(F,x)){N();return}const $=()=>{ve.classList.add("hidden"),ve.replaceChildren()},[q,Y]=F.type==="valve"?[`${x?"Open":"Close"} ${F.name}?`,x?"Open":"Close"]:F.type==="siren"?[x?`Sound ${F.name}?`:`Stop ${F.name}?`,x?"Sound siren":"Stop"]:[`Turn ${F.name} ${x?"on":"off"}?`,x?"Turn on":"Turn off"];ve.replaceChildren(v("div.confirm-box",v("div.confirm-title",q),v("div.confirm-actions",v("button.pill",{onclick:$},"Cancel"),v(`button.pill.primary${F.type==="siren"&&x?".danger":""}`,{onclick:()=>{$(),N()}},Y)))),ve.classList.remove("hidden"),ve.onclick=rt=>{rt.target===ve&&$()}}function Ie(){const F=[];let x=0;const N=q=>{q.el.style.setProperty("--i",x++),F.push(q.el)},$=[...t.levels].sort((q,Y)=>(Y.id===a.level)-(q.id===a.level));for(const q of $){const Y=F.length;for(const rt of t.rooms){if(rt.level!==q.id||a.room!=="all"&&rt.id!==a.room)continue;const ut=[...ee.values()].filter(lt=>lt.cfg.room===rt.id);ut.length&&(a.room==="all"&&F.push(v("div.group-label",rt.name)),ut.filter(lt=>lt.kind==="ac").forEach(N),ut.filter(lt=>lt.kind==="light").forEach(N))}M&&a.room==="all"&&F.length>Y&&F.splice(Y,0,v("div.level-label",q.name))}F.length?$n&&t.lights.some(q=>q.capabilities.length&&Ft(q))&&F.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):F.push(v("div.group-label","No devices in this room yet")),ge.replaceChildren(...F),ge.parentElement.scrollTop=0}let Qe=null;function on(F){a.sheet=F,F.kind==="group"&&g?.show(w.get(F.id),!0),Qe=F.kind==="routines"?bw(t,e,{sheetHead:Si,toast:ae,close:ii},{tab:F.tab||"scenes"}):F.kind==="display"?Ts():F.kind==="ac"?Wn(F.id):F.kind==="group"?hs(F.id):p(e.lightCfg.get(F.id))?Cs(F.id):xt(F.id),clearInterval(_),Qe.live&&(_=setInterval(()=>Qe?.update(),1e3)),de.replaceChildren(...Qe.nodes),se.classList.add("hidden"),de.classList.remove("hidden"),document.documentElement.classList.add("sheet-open"),se.inert=!0,de.inert=!1,De.classList.add("detail"),_n(),F.kind!=="display"&&F.kind!=="routines"&&i(F.kind==="ac"?F:{kind:"room",id:e.lightCfg.get(F.kind==="group"?w.get(F.id).members[0]:F.id).room}),je()}function ii(){return a.sheet?(clearInterval(_),a.sheet.kind==="group"&&g?.show(w.get(a.sheet.id),!1),a.sheet=null,Qe=null,de.classList.add("hidden"),document.documentElement.classList.remove("sheet-open"),se.classList.remove("hidden"),se.inert=!1,de.inert=!0,De.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),je(),!0):!1}function Si(F,x,N){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:ii},St("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",F),x),N)}function cs(F){const x=v("span.num"),N=v("div.big",x,v("small",F));let $=null;return{el:N,set(q,Y){N.classList.toggle("off",Y),q!==$&&($!==null&&(x.classList.remove("tick-up","tick-down"),x.offsetWidth,x.classList.add(q>$?"tick-up":"tick-down")),x.textContent=q,$=q)}}}function Wn(F){const x=e.acCfg.get(F),N=()=>r.acs[F],$=Ut=>e.setAC(F,Ut),q=e.acCfg.get(F),Y=v("div.sheet-sub"),rt=v("button.round.power",{"aria-label":"Power",onclick:()=>{const Ut=!N().on;Ne(q,Ut,()=>{$({on:Ut})})}},St("power",21,2.2)),ut=cs("°C"),lt=v("button.toggle-chip",{onclick:()=>{$({eco:!N().eco})}},St("leaf",17),"Eco Mode",v("span.switch")),gt=cr({min:x.min,max:x.max,value:N().target,gradient:Tw,labels:[`${x.min}°`,`${x.max}°`],onInput:Ut=>$({on:!0,target:Ut})}),_t=()=>e.acFeatures(F),Tt=(Ut,Rt,he,$t,Qt)=>{const Ae=v("div.option-value");let Me=v("span");const Dt=v("button.option",{onclick:()=>{Dt.classList.add("open"),Lb(et,Dt,$t().map(Zt=>({label:he[Zt],selected:N()[Ut]===Zt,icon:N()[Ut]===Zt?St("check",16,2.4):null,action:()=>{$(Ut==="mode"?{on:!0,mode:Zt}:{[Ut]:Zt})}})),{onClose:()=>Dt.classList.remove("open")})}},Me,v("span.corner",St("down",15,2.2)),v("div.option-label",Rt),Ae);let Kt=null;return{el:Dt,update(){Ae.textContent=he[N()[Ut]];const Zt=Qt||N().mode;if(Kt!==Zt){const Oe=St(Zt,24,1.6);Me.replaceWith(Oe),Me=Oe,Kt=Zt}}}},Wt=Tt("mode","Mode",bc,()=>_t().modes,null),Et=Tt("fan",$n?"Fan":"Fan speed",ww,()=>_t().fans,"fan"),le=Tt("swing","Airflow",Ew,()=>cm,"wind"),Ee=v("div.option-value"),pe=v("button.option",{onclick:()=>{$({sleep:!N().sleep})}},St("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),Ee),xe=v("div.options",Wt.el,Et.el,pe,le.el);return{nodes:[Si(x.name,Y,rt),v("div.readout",ut.el,lt),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{$({on:!0,target:N().target-1})}},St("minus",18,2.2)),gt.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{$({on:!0,target:N().target+1})}},St("plus",18,2.2))),xe],update(){const Ut=N(),Rt=_t(),he=[[Wt.el,Rt.modes.length>0],[Et.el,Rt.fans.length>0],[pe,Rt.sleep],[le.el,Rt.swing]];for(const[$t,Qt]of he)$t.hidden=!Qt;lt.hidden=!Rt.eco,xe.style.gridTemplateColumns=`repeat(${he.filter(([,$t])=>$t).length||1}, 1fr)`,rt.classList.toggle("on",Ut.on),Y.replaceChildren(St("thermo",14),"Room ",v("b",`${Ut.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:Ut.on?zn[Ut.mode]:"rgba(255,255,255,.25)",boxShadow:Ut.on&&!Ut.idle?`0 0 8px ${zn[Ut.mode]}`:"none"}})),ut.set(Ut.target,!Ut.on),gt.set(Ut.target),lt.classList.toggle("on",Ut.eco),Wt.update(),Et.update(),le.update(),pe.classList.toggle("active",Ut.sleep),Ee.textContent=Ut.sleep?"On":"Off"}}}function Ts(){const F=v("div.sheet-sub"),x=()=>l?l.graphics:ei();let N=null;const $=Dt=>{Pu(Dt),el(),l?.setGraphics(Dt)&&ae("This one takes effect after a refresh (button below)"),Me.update()},q=(Dt,Kt,Zt)=>{const Oe=v("div.disp-seg");return{el:Oe,draw:()=>Oe.replaceChildren(...Dt.map(([fe,Se])=>v(`button.pill${Kt()===fe?".on":""}`,{onclick:()=>{Zt(fe)}},Se)))}},Y=(()=>{const Dt=v("button.disp-toggle",{onclick:()=>{$({maxFps:(x().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:Dt,draw:()=>Dt.classList.toggle("on",(x().maxFps||0)>0)}})(),rt=(Dt,Kt,Zt)=>{const Oe=v("button.disp-toggle",{onclick:()=>{$({[Dt]:!x()[Dt]})}},v("span.disp-knob"),v("span",v("b",Kt),Zt?v("small",Zt):null));return{el:Oe,draw:()=>Oe.classList.toggle("on",!!x()[Dt])}},ut=(()=>{const Dt=v("div.theme-row");return{el:Dt,draw:()=>Dt.replaceChildren(v(`button.theme-pick.theme-home${Uu()?"":".on"}`,{onclick:()=>{kf(null),Me.update()}},v("span.theme-sw",v("i",{style:{background:"linear-gradient(135deg,#555,#222)"}})),v("span","Home default")),...Object.entries(Ks).map(([Zt,Oe])=>v(`button.theme-pick${Uu()===Zt?".on":""}`,{onclick:()=>{kf(Zt),Me.update()}},v("span.theme-sw",...Oe.swatch.map(me=>v("i",{style:{background:me}}))),v("span",Oe.name))))}})(),lt=q([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],n0,Dt=>{Mb(Dt),Me.update()}),gt=q([[null,"Whole home"],...[...ft.keys()].filter(Dt=>Dt!=="all").map(Dt=>[Dt,u.get(Dt)])],st,Dt=>{ct(Dt),Dt&&Ot(),Me.update()}),_t=q([["low","Low power"],["full","Full"],["device","Device default"]],()=>o0()?Object.entries(Ru).find(([,Dt])=>Object.entries(Dt).every(([Kt,Zt])=>ei()[Kt]===Zt))?.[0]||null:"device",Dt=>{const Kt=Dt==="device"?Sb():Pu(Ru[Dt]);el(),l?.setGraphics({...Kt})&&ae("This one takes effect after a refresh (button below)"),Me.update()}),Tt=q([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ei().pixelRatio,Dt=>$({pixelRatio:Dt})),Wt=q([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ei().motionPixelRatio>0?ei().motionPixelRatio:null,Dt=>$({motionPixelRatio:Dt})),Et=q([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ei().sharpFade??0,Dt=>$({sharpFade:Dt})),le=q([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ei().sunDetail,Dt=>$({sunDetail:Dt})),Ee=q([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ei().lampShadowCap,Dt=>$({lampShadowCap:Dt})),pe=q([[0,"Off"],[4,"4×"]],()=>ei().glowSamples,Dt=>$({glowSamples:Dt})),xe=[Y,rt("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),rt("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),rt("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),rt("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),rt("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],Ut=[rt("glow","Glow","bloom around lit lamps"),rt("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),rt("sunShadows","Sun shadows"),rt("windowLight","Window light","soft daylight beams"),rt("antialias","Smooth edges","MSAA; after a refresh"),rt("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],Rt=v("span.disp-fps","—"),he=v("p.timer-note.disp-note.disp-fault"),$t=v("button.pill",{onclick:async()=>{l&&($t.disabled=!0,Rt.textContent="measuring for 4 s…",N=l.bench?await l.bench(4):{fps:await l.measure(3)},$t.disabled=!1,Me.update())}},St("activity",14),"Benchmark"),Qt=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},St("rotate",14),"Refresh dashboard (load updates)"),Me={nodes:[Si("Display",F,null),v("div.field-label",v("span","Theme")),ut.el,v("div.field-label",v("span","Layout")),lt.el,v("div.field-label",v("span","Room on this device")),gt.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),_t.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),Tt.el,v("div.field-label",v("span","Resolution while moving")),Wt.el,v("div.field-label",v("span","Sharpen after moving")),Et.el,v("div.disp-toggles",Ut.map(Dt=>Dt.el)),v("div.field-label",v("span","Sun shadow detail")),le.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",xe.map(Dt=>Dt.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),Ee.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),pe.el,v("div.disp-row",$t,Rt),he,Qt,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const Dt=x();ut.draw(),lt.draw(),gt.draw(),_t.draw(),Tt.draw(),Wt.draw(),Et.draw(),le.draw(),Ee.draw(),pe.draw();for(const Oe of[...Ut,...xe])Oe.draw();F.replaceChildren(`${ss.gpu||"GPU unknown"} · started ${ss.low?"low power":"full"} (${ss.source})`),he.hidden=!Dt.fault,he.textContent=Dt.fault?`Graphics fallback: ${Dt.fault}. Refresh to try again.`:"";const Kt=Dt.size?`${Dt.size[0]}×${Dt.size[1]}`:"",Zt=N;Rt.textContent=Zt==null?`drawing ${Kt} at ${Dt.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${Zt.fps} fps`,Zt.frameP90!=null?`p90 ${Zt.frameP90} ms`:null,Zt.calls!=null?`${Zt.calls} draws`:null,Zt.cpuMed!=null?`CPU ${Zt.cpuMed} ms`:null,Zt.renderPixelRatio?`while moving at ${Zt.renderPixelRatio}× (${Kt})`:`${Kt} at ${Dt.drawnPixelRatio}×`,Zt.fastShaders?`fast shaders ${Object.values(Zt.fastShaders).filter(Boolean).length}/${Object.keys(Zt.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return Me}const Gi={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},hi=F=>F?.tvColour?{...F.tvColour}:{...Gi},Kn=F=>F?.tvColour?t.lights.find(x=>x.id===F.tvColour.light&&x.follow):t.lights.find(x=>x.follow),wi=()=>t.lights.filter(F=>(F.capabilities||[]).includes("color")&&F.link?.service==="homeassistant"&&String(F.link.id||"").startsWith("light.")),us=F=>!!nn(`script.lamp_step_${String(F).split(".")[1]}`)||/KAJPLATS/i.test(Bd(F));function As(F){let x=!1;for(const N of t.lights){if(N.type!=="tv")continue;const $=Kn(N),q=nn(hi(N).target)?.state;if(!(!$||!q)){if(q===F.link?.id)return $.follow;$.id===F.id&&(x=!0)}}return x?null:F.follow||null}function ds(F){const x=hi(F);if(!nn(x.interval)&&!nn(x.band))return null;const N=Kn(F),$=(Qt,Ae)=>ps("input_number","set_value",{value:Ae},Qt).catch(Me=>ae(Me.message||String(Me))),q=Qt=>t.lights.find(Ae=>Ae.link?.id===Qt)?.name||nn(Qt)?.attributes?.friendly_name||Qt,Y=()=>nn(x.target)?nn(x.target).state:null,rt=v("b"),ut=N?v("button.disp-toggle",{onclick:Qt=>{Qt.currentTarget.classList.toggle("on"),ps("input_boolean","toggle",{},N.follow).catch(Ae=>ae(Ae.message||String(Ae)))}},v("span.disp-knob"),v("span",rt,v("small","takes the colour of the top of the screen"))):null,lt=async Qt=>{const Ae=nn(x.target)?.attributes?.options||[];try{Ae.includes(Qt)||await ps("input_select","set_options",{options:[...Ae,Qt]},x.target),await ps("input_select","select_option",{option:Qt},x.target)}catch(Me){ae(Me.message||String(Me))}},gt=v("div.field-label",v("span","Light that follows")),_t=v("div.tv-target");let Tt=null;const Wt=()=>{const Qt=Y();gt.style.display=_t.style.display=Qt==null?"none":"";const Ae=wi(),Me=JSON.stringify([Qt,Ae.map(Kt=>[Kt.id,Kt.name])]);if(Qt==null||Me===Tt)return;Tt=Me;const Dt=Ae.filter((Kt,Zt)=>Ae.findIndex(Oe=>Oe.link.id===Kt.link.id)===Zt).map(Kt=>[Kt.link.id,Kt.name]);if(Dt.some(([Kt])=>Kt===Qt)||Dt.push([Qt,q(Qt)]),Dt.length<=4)_t.replaceChildren(v("div.disp-seg",...Dt.map(([Kt,Zt])=>v(`button.pill${Kt===Qt?".on":""}`,{onclick:()=>{lt(Kt)}},Zt))));else{const Kt=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>lt(Kt.value)},...Dt.map(([Zt,Oe])=>v("option",{value:Zt},Oe)));Kt.value=Qt,_t.replaceChildren(Kt)}},Et=(Qt,Ae)=>{const Me=v("div.disp-seg");let Dt=null;return{row:Me,draw:()=>{const Zt=Number(nn(Qt)?.state);Zt!==Dt&&(Dt=Zt,Me.replaceChildren(...Ae.map(([Oe,me])=>v(`button.pill${Zt===Oe?".on":""}`,{onclick:()=>{$(Qt,Oe)}},me))))}}},le=Et(x.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Ee=Et(x.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),pe=Et(x.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),xe=v("div.field-label",v("span","Fade")),Ut=v("p.timer-note","This lamp can’t fade; steps only."),Rt=v("span"),he=v("span");return{el:v("div.tv-colour",ut,gt,_t,v("div.field-label",v("span","Colour sampled every"),Rt),le.row,v("div.field-label",v("span","Top band of the picture"),he),Ee.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){ut?.classList.toggle("on",nn(N.follow)?.state==="on");const Qt=Y();ut&&(rt.textContent=`${Qt?q(Qt):N.name} follows the picture`),Wt();const Ae=!!(Qt&&nn(x.fade)),Me=Ae&&!us(Qt);xe.style.display=pe.row.style.display=Me?"":"none",Ut.style.display=Ae&&!Me?"":"none",Ae&&!Me&&(Ut.textContent=/KAJPLATS/i.test(Bd(Qt))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),Me&&pe.draw(),le.draw(),Ee.draw();const Dt=Number(nn(x.interval)?.state),Kt=Number(nn(x.band)?.state);Rt.textContent=Number.isFinite(Dt)?Dt===0?"as fast as it can":`${Dt} s + sampling`:"—",he.textContent=Number.isFinite(Kt)?`top ${Kt} %`:"—"}}}function Cs(F){const x=e.lightCfg.get(F),N=x.link.id,$=()=>nn(N),q=(fe,Se)=>Or(N,fe,Se).catch(en=>ae(`${x.name}: ${en.message||en.code||en}`)),Y=v("div.sheet-sub"),rt=v("button.round.power",{"aria-label":"Power",onclick:()=>yt(F)},St("power",21,2.2)),ut=cs("%"),lt=[Si(x.name,Y,rt),v("div.readout",ut.el)];let gt=0;const _t=cr({min:0,max:100,value:Math.round(($()?.attributes?.volume_level??0)*100),gradient:Wf,detent:5,onInput:fe=>{gt=Date.now(),ut.set(fe,!1),clearTimeout(_t.t),_t.t=setTimeout(()=>q("volume_set",{volume_level:fe/100}),150)}}),Tt=v("button.round",{"aria-label":"Mute",onclick:()=>{q("volume_mute",{is_volume_muted:!$()?.attributes?.is_volume_muted})}},St("speaker",18)),Wt=v("div.slider-row",Tt,_t.el,v("button.round",{"aria-label":"Louder",onclick:()=>{q("volume_up")}},St("plus",18))),Et=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>q("media_previous_track")},St("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{q("media_play_pause")}},St("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>q("media_next_track")},St("skipFwd",18,2.2))),le=Et.children[1],Ee=v("select.media-select",{onchange:()=>q("select_source",{source:Ee.value})}),pe=v("select.media-select",{onchange:()=>q("select_sound_mode",{sound_mode:pe.value})}),xe=v("label.media-field",v("span","Input"),Ee),Ut=v("label.media-field",v("span","Sound mode"),pe),Rt=v("div.sheet-note");let he=null,$t=null,Qt=null,Ae=null,Me=null,Dt=null;if(x.remote||x.volumeScript){const fe=ze=>ps("remote","send_command",{command:ze},x.remote).catch(ln=>ae(`Remote: ${ln.message||ln.code||ln}`)),Se=ze=>(x.volumeScript?ps("script",x.volumeScript.replace(/^script\./,""),{steps:ze}):Or(N,ze>0?"volume_up":"volume_down")).catch(ln=>ae(`Volume: ${ln.message||ln.code||ln}`)),en=(ze,ln,Ei,Rr="")=>{let On=0;const fs=()=>{clearInterval(On),On=0};return v(`button.round${Rr}`,{"aria-label":ze,onpointerdown:Ti=>{Ti.preventDefault(),Ei(),fs(),On=setInterval(Ei,260)},onpointerup:fs,onpointerleave:fs,onpointercancel:fs,oncontextmenu:Ti=>Ti.preventDefault()},ln)},Zn=(ze,ln,Ei,Rr="")=>v(`button.round${Rr}`,{"aria-label":ze,onclick:()=>{Ei()}},ln);$t=x.volumeScript?t.lights.find(ze=>ze.type==="soundbar"&&ze.room===x.room&&ze.link?.service==="homeassistant"&&ze.link.id.startsWith("media_player."))?.link.id||null:N;const Jn=$t;Qt=v("div.vol-track",v("i.vol-fill")),Ae=v("span.vol-pct",""),Me=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{Jn&&Or(Jn,"volume_mute",{is_volume_muted:!nn(Jn)?.attributes?.is_volume_muted}).catch(ze=>ae(`Mute: ${ze.message||ze.code||ze}`))}},St("volume",20,2));let si=null;const Vi=ze=>{const ln=Qt.getBoundingClientRect();return Hn(1-(ze.clientY-ln.top)/ln.height,0,1)},Wi=ze=>{gt=Date.now(),Qt.style.setProperty("--v",String(ze)),Ae.textContent=`${Math.round(ze*100)}%`};Qt.addEventListener("pointerdown",ze=>{!Jn||nn(Jn)?.attributes?.volume_level==null||(ze.preventDefault(),Qt.setPointerCapture(ze.pointerId),si=!0,Wi(Vi(ze)))}),Qt.addEventListener("pointermove",ze=>{si&&Wi(Vi(ze))});const fi=ze=>{if(!si)return;si=null;const ln=Vi(ze);Wi(ln),Or(Jn,"volume_set",{volume_level:Math.round(ln*100)/100}).catch(Ei=>ae(`Volume: ${Ei.message||Ei.code||Ei}`))};Qt.addEventListener("pointerup",fi),Qt.addEventListener("pointercancel",()=>{si=null});const $i=x.remote?v("div.dpad-ring",en("Up",St("up",26,2.4),()=>fe("DPAD_UP"),".arrow.up"),en("Left",St("back",26,2.4),()=>fe("DPAD_LEFT"),".arrow.left"),en("Right",St("next",26,2.4),()=>fe("DPAD_RIGHT"),".arrow.right"),en("Down",St("down",26,2.4),()=>fe("DPAD_DOWN"),".arrow.down"),Zn("OK",v("span","OK"),()=>fe("DPAD_CENTER"),".ok")):null;Dt=x.remote?Zn("Play or pause",St("play",20,2.2),()=>fe("MEDIA_PLAY_PAUSE")):null;const xl=x.remote?v("div.remote-keys",Zn("Back",St("undo",20,2.2),()=>fe("BACK")),Zn("Home",St("home",20,2),()=>fe("HOME")),Dt):null;he=v("div.remote-body",v("div.remote-main",$i,xl),v("div.vol-pill",Me,en("Volume up",St("plus",20,2.4),()=>Se(1),".vol-key"),Qt,en("Volume down",St("minus",20,2.4),()=>Se(-1),".vol-key"),Ae))}const Kt=x.type==="tv"?ds(x):null,Zt=v("div.field-label",v("span","Volume")),Oe=v("div.field-label",v("span","Playback"));lt.push(...he?[v("div.field-label",v("span","Remote")),he]:[],Zt,Wt,Oe,Et,...Kt?[v("div.field-label",v("span","Backlight from the picture")),Kt.el]:[],xe,Ut,Rt);const me=(fe,Se,en)=>{const Zn=JSON.stringify(Se);fe.dataset.key!==Zn&&(fe.dataset.key=Zn,fe.replaceChildren(...Se.map(Jn=>v("option",{value:Jn},Jn)))),en!=null&&document.activeElement!==fe&&(fe.value=en)};return{nodes:lt,live:!0,update(){const fe=$(),Se=fe?.attributes||{},en=r.lights[F].on;rt.classList.toggle("on",en);const Zn=[Se.app_name,Se.media_title].filter(Boolean).join(" · ");Y.replaceChildren(u.get(x.room)," · ",v("b",fe?fe.state==="unavailable"?"Offline":fe.state[0].toUpperCase()+fe.state.slice(1):"Not found"),Zn?` · ${Zn}`:"");const si=Se.volume_level!=null&&!x.volumeScript&&!he;Wt.style.display=Zt.style.display=si?"":"none",si&&Date.now()-gt>2500&&(_t.set(Math.round(Se.volume_level*100)),ut.set(Math.round(Se.volume_level*100),!en||Se.is_volume_muted)),si||ut.set(en?100:0,!en),lt[1].style.display=he?"none":"",Tt.classList.toggle("on",!!Se.is_volume_muted);const Vi=fe?.state==="playing";le.replaceChildren(St(Vi?"pause":"play",20,2.2)),Dt?.replaceChildren(St(Vi?"pause":"play",20,2.2));const Wi=["playing","paused","buffering"].includes(fe?.state)||!!Se.media_title;if(Oe.style.display=Et.style.display=Wi?"":"none",Qt){const fi=$t?nn($t)?.attributes||{}:{},$i=fi.volume_level!=null;Qt.classList.toggle("unknown",!$i),$i&&Date.now()-gt>2500&&(Qt.style.setProperty("--v",String(fi.volume_level)),Ae.textContent=fi.is_volume_muted?"muted":`${Math.round(fi.volume_level*100)}%`),$i||(Ae.textContent=""),Me.replaceChildren(St(fi.is_volume_muted?"muted":"volume",20,2)),Me.classList.toggle("on",!!fi.is_volume_muted)}xe.style.display=Array.isArray(Se.source_list)&&Se.source_list.length?"":"none",Array.isArray(Se.source_list)&&me(Ee,Se.source_list,Se.source),Ut.style.display=Array.isArray(Se.sound_mode_list)&&Se.sound_mode_list.length?"":"none",Array.isArray(Se.sound_mode_list)&&me(pe,Se.sound_mode_list,Se.sound_mode),Rt.textContent=fe?`${N}${Se.source?` · input ${Se.source}`:""}`:`${N} is not in Home Assistant right now`,Kt?.update()}}}function hs(F){const x=w.get(F),N=x.members.filter(Y=>r.lights[Y]),$=[...new Set(N.flatMap(Y=>e.lightCfg.get(Y).capabilities))],q=()=>r.lights[N.find(Y=>r.lights[Y].on)||N[0]];return xt(N[0],{name:x.name,caps:$,s:q,set:Y=>{for(const rt of N)e.setLight(rt,Y)},toggle:()=>{const Y=!N.some(rt=>r.lights[rt].on);m(x,Y)},sub:()=>{const Y=N.filter(rt=>r.lights[rt].on).length;return[`Group · ${N.length} lamps`," · ",v("b",Y?`${Y} on`:"Off")]}})}function Rs(F){const x=h.get(F);if(!x)return null;const N=v("span.timer-text"),$=v("i"),q=(_t,Tt,Wt,Et)=>ps(_t,Tt,Wt,Et).catch(le=>ae(le.message||String(le))),Y=[v("div.timer-line",St("clock",15,2.2),N),v("div.timer-bar",$)];let rt=null,ut=null;const lt=x.tplink;if(lt?.enabled||lt?.minutes){const _t=[];if(lt.enabled&&(rt=v("button.disp-toggle.timer-auto",{onclick:()=>{q("switch","toggle",{},lt.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),_t.push(rt)),lt.minutes){ut=v("span.timer-mins");const Tt=Wt=>()=>{const Et=nn(lt.minutes),le=Et?.attributes||{},Ee=Math.min(le.max??1440,Math.max(le.min??1,(Number(Et?.state)||0)+Wt));q("number","set_value",{value:Ee},lt.minutes)};_t.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:Tt(-15)},St("minus",16,2.4)),ut,v("button.round",{"aria-label":"15 minutes more",onclick:Tt(15)},St("plus",16,2.4))))}Y.push(..._t)}if(x.countdown){const _t=()=>nn(x.countdown),Tt=()=>({s:1,sec:1,min:60,h:3600})[_t()?.attributes?.unit_of_measurement]||1,Wt=Et=>()=>{q("number","set_value",{value:Math.round(Et/Tt())},x.countdown)};Y.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:Wt(1800)},"30 min"),v("button.pill",{onclick:Wt(3600)},"1 h"),v("button.pill",{onclick:Wt(2*3600)},"2 h"),v("button.pill",{onclick:Wt(0)},"Cancel")))}for(const _t of x.autos)Y.push(v("p.timer-note",`“${_t.name}” switches it off ${lc(_t.delay)} after it comes on.`));const gt=v("div.timer-box",...Y);return{el:gt,update(){const _t=d.get(F);if(gt.classList.toggle("running",!!_t),_t)N.replaceChildren("Turns off in ",v("b",FM(_t.left)),v("span.timer-how",` · ${_t.how}`)),$.style.width=`${Math.max(0,Math.min(100,_t.left/_t.total*100))}%`;else{const Tt=lt?.enabled?nn(lt.enabled)?.state==="on":!!lt,Wt=Number(nn(lt?.minutes)?.state);N.replaceChildren(lt&&Tt&&Wt>0?`Auto-off ${lc(Wt*60)} after it comes on`:x.autos.length?"Switched off by an automation after a while":lt&&!Tt?"Auto-off is off":"No timer running"),$.style.width="0%"}if(rt?.classList.toggle("on",nn(lt.enabled)?.state==="on"),ut){const Tt=Number(nn(lt.minutes)?.state);ut.textContent=Number.isFinite(Tt)?`after ${lc(Tt*60)}`:"—"}}}}function xt(F,x=null){const N=x?{...e.lightCfg.get(F),name:x.name,capabilities:x.caps}:e.lightCfg.get(F),$=x?x.s:()=>r.lights[F],q=x?x.set:Ut=>e.setLight(F,Ut),Y=N.capabilities,rt=v("div.sheet-sub"),ut=v("button.round.power",{"aria-label":"Power",onclick:()=>x?x.toggle():yt(F)},St("power",21,2.2)),lt=cs("%"),gt=[Si(N.name,rt,ut),v("div.readout",lt.el)],_t={};Y.includes("brightness")&&(_t.brightness=cr({min:5,max:100,value:Math.round($().brightness*100),gradient:Wf,detent:5,onInput:Ut=>q({on:!0,brightness:Ut/100})}),gt.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{q({on:!0,brightness:$().brightness-.1})}},St("dim",18)),_t.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{q({on:!0,brightness:$().brightness+.1})}},St("bright",18)))));let Tt=null;Y.includes("temp")&&(Tt=v("span"),_t.temp=cr({min:2200,max:6500,step:100,value:$().temp,gradient:Aw,compact:!0,detent:500,onInput:Ut=>q({on:!0,temp:Ut})}),gt.push(v("div.field-label",v("span","Colour temperature"),Tt),v("div.slider-row",_t.temp.el)));let Wt=null;const Et=x?null:As(N);Et&&(Wt=v("button.disp-toggle.follow",{onclick:()=>{Wt.classList.toggle("on"),ps("input_boolean","toggle",{},Et).catch(Ut=>ae(Ut.message||String(Ut)))}},v("span.disp-knob"),v("span",v("b",N.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),gt.push(Wt));const le=x?null:Rs(F);le&&gt.push(le.el);let Ee=[],pe=null,xe=null;return Y.includes("color")?(xe=v("span"),pe=Ib({value:$().color,onInput:Ut=>q({on:!0,color:Ut})}),Ee=Vf.map(Ut=>v("button.swatch",{"aria-label":`Colour ${Ut}`,vars:{"--sw":Ut},onclick:()=>{q({on:!0,color:Ut})}})),gt.push(v("div.field-label",v("span","Colour"),xe),pe.el,v("div.swatches",Ee))):gt.push(v("div.sheet-note",St(N.type,20),`${u.get(N.room)} · drag across a light tile to dim it, or ${$n?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:gt,live:!!Wt,update(){const Ut=$();ut.classList.toggle("on",Ut.on),Wt&&Wt.classList.toggle("on",nn(Et)?.state==="on"),le?.update(),x?rt.replaceChildren(...x.sub()):rt.replaceChildren(u.get(N.room)," · ",v("b",Ut.on?"On":"Off")),lt.set(Y.includes("brightness")?Math.round(Ut.brightness*100):Ut.on?100:0,!Ut.on),_t.brightness?.set(Math.round(Ut.brightness*100)),_t.temp?.set(Ut.temp),Tt&&(Tt.textContent=Ut.color?"—":`${Ut.temp} K`),Ee.forEach((Rt,he)=>Rt.classList.toggle("selected",Ut.color?.toLowerCase()===Vf[he])),pe?.set(Ut.color),xe&&(xe.textContent=Ut.color?Ut.color.toUpperCase():"White")}}}function _n(){L.classList.remove("show")}function Ps(F){if(!F){_n();return}let x,N,$,q;if(F.kind==="light"){const Y=e.lightCfg.get(F.id),rt=r.lights[F.id];x=Y.name,N=Ra(Y,rt),$=rt.on,q=Sc(za(rt,ks))}else if(F.kind==="group"){const Y=w.get(F.id);if(!Y){_n();return}const rt=Y.members.filter(ut=>r.lights[ut]?.on).length;x=Y.name,N=`${rt}/${Y.members.length} on · hold for controls`,$=rt>0,q=Y.color||"#7fb0ff"}else{const Y=e.acCfg.get(F.id),rt=r.acs[F.id];x=Y.name,N=rt.on?`${rt.idle?"Idle":bc[rt.mode]} ${rt.target}°`:"Off",$=rt.on&&!rt.idle,q=zn[rt.mode]}L.replaceChildren(v("i.dot"),x,v("span",N)),L.classList.toggle("on",$),L.style.setProperty("--dot",q),L.style.left=`${Hn(F.x,70,De.clientWidth-70)}px`,L.style.top=`${Math.max(64,F.y)}px`,L.classList.add("show")}function xn(){if(a.sheet?.kind==="ac"){const N=r.acs[a.sheet.id];return N.on?N.mode==="cool"||N.mode==="heat"||N.mode==="auto"?Pw(N.target,e.acCfg.get(a.sheet.id)):new qt(zn[N.mode]).multiplyScalar(.38):ir.clone().multiplyScalar(.8)}const F=new qt(0,0,0);let x=0;for(const N of t.lights){const $=r.lights[N.id];if(!$.on||!Rw(N))continue;const q=N.capabilities.includes("brightness")?$.brightness:1;za($,ks),F.r+=ks.r*q,F.g+=ks.g*q,F.b+=ks.b*q,x+=q}return x?(F.multiplyScalar(.42/x),ir.clone().lerp(F,Hn(x/3.5,.25,.8))):ir.clone()}function je(){I();const F=c.map(ut=>r.lights[ut.id]),x=F.filter(ut=>ut.on).length,N=Object.values(r.acs).filter(ut=>ut.on),$=x>0||N.length>0;z.replaceChildren(v("span.hs-count",v("span.live",{style:$?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",x?`${x} of ${F.length}`:"No")),v("span.hs-label",`lights on${N.length?` · AC ${N[0].target}°`:""}`)),E.classList.toggle("on",$);for(const[ut,lt]of Ue)lt.classList.toggle("active",e.sceneActive(ut));for(const[ut,{b:lt,count:gt}]of ft){lt.classList.toggle("active",a.room===ut);const _t=c.filter(Tt=>(ut==="all"||Tt.room===ut)&&r.lights[Tt.id].on).length;gt.textContent=_t,gt.classList.toggle("zero",_t===0||ut==="all")}for(const[ut,{b:lt,count:gt}]of dn){lt.classList.toggle("active",a.level===ut),lt.setAttribute("aria-pressed",String(a.level===ut));const _t=c.filter(Tt=>Tt.level===ut&&r.lights[Tt.id].on).length;gt.textContent=_t,gt.classList.toggle("zero",_t===0)}const q=c.filter(Ft),Y=q.filter(ut=>r.lights[ut.id].on).length;ue.replaceChildren(v("b",a.room==="all"?"Whole home":u.get(a.room)),` · ${Y} of ${q.length} on`);for(const ut of ee.values())ut.update();for(const ut of f)ut();Qe?.update();const rt=Sc(xn());De.style.setProperty("--mood",rt)}return e.on(()=>je()),window.addEventListener("keydown",F=>{F.key==="Escape"&&!ii()&&s(null,"escape")}),Ie(),je(),{canvas:C,card:De,attach(F){l=F,De.classList.remove("booting"),jt(F.level),Ot()},setTimerSources(F){h=F;for(const x of F.keys())ee.get(x)?.update()},setTimers(F){const x=new Set([...d.keys(),...F.keys()]);d=F;for(const N of x)ee.get(N)?.update();a.sheet?.kind==="light"&&(x.has(a.sheet.id)||h.has(a.sheet.id))&&Qe?.update()},levelShown:jt,viewMoved(F){Ye.classList.toggle("show",F)},showTooltip:Ps,openSheet:on,closeSheet:ii,selectRoom:vt,toggleLight:yt,get room(){return a.room},setNotch(F){De.style.setProperty("--notch-x",`${F}px`)},setAgentLive(F){tt.hidden=!F},relayout(){De.classList.remove("relayout"),De.offsetWidth,De.classList.add("relayout"),clearTimeout(De.relayoutTimer),De.relayoutTimer=setTimeout(()=>De.classList.remove("relayout"),600)},setGroups(F,x){f.length=0,g=x,w=new Map(F.map(N=>[N.id,N])),Vt.replaceChildren(...F.map(N=>{const $=v("span.group-dot",{style:{background:N.color}}),q=v("span.group-n");let Y=0,rt=!1;const ut=v("button.group",{title:`${N.name}: ${N.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(rt){rt=!1;return}const lt=!N.members.some(gt=>r.lights[gt]?.on);m(N,lt),x.show(N,!0),setTimeout(()=>x.show(N,!1),1600)},onpointerdown:()=>{rt=!1,Y=setTimeout(()=>{rt=!0,on({kind:"group",id:N.id})},450)},onpointerup:()=>clearTimeout(Y),onpointercancel:()=>clearTimeout(Y),onpointerenter:()=>x.show(N,!0),onpointerleave:()=>{clearTimeout(Y),a.sheet?.id!==N.id&&x.show(N,!1)},oncontextmenu:lt=>lt.preventDefault()},$,v("span.group-name",N.name),q);return f.push(()=>{const lt=N.members.filter(gt=>r.lights[gt]?.on).length;ut.classList.toggle("on",lt>0),q.textContent=`${lt}/${N.members.length}`}),ut})),Vt.style.display=F.length?"":"none",je()},confirmPower:Ne,setKioskIcon(F){B.replaceChildren(St(F?"minimize":"maximize",17))},choose(F,x,N,{onHover:$=()=>{}}={}){const q=De.getBoundingClientRect(),Y=x.x-q.left,rt=x.y-q.top,ut=F.length,lt=ut<=2?62:ut<=4?74:88,gt=()=>{Ge.classList.add("hidden"),Ge.replaceChildren(),$(null)},_t=F.slice(0,8).map((Tt,Wt)=>{const Et=Tt.kind==="ac"?e.acCfg.get(Tt.id):e.lightCfg.get(Tt.id),le=-Math.PI/2+Wt*2*Math.PI/Math.min(ut,8),Ee=Tt.kind==="ac"?r.acs[Tt.id]?.on:r.lights[Tt.id]?.on,pe=(Et?.name||Tt.id).length>16?`${(Et?.name||Tt.id).slice(0,15)}…`:Et?.name||Tt.id;return v(`button.ring-item${Ee?".on":""}`,{style:{left:`${Y+Math.cos(le)*lt}px`,top:`${rt+Math.sin(le)*lt}px`},onclick:xe=>{xe.stopPropagation(),gt(),N(Tt)},onpointerenter:()=>$(Tt),onpointerleave:()=>$(null)},v("span.ring-icon",St(Tt.kind==="ac"?Et?.type==="thermostat"?"thermo":"ac":Et?.type||"bulb",17)),v("span.ring-name",pe))});Ge.replaceChildren(v("div.ring-dot",{style:{left:`${Y}px`,top:`${rt}px`}}),..._t),Ge.classList.remove("hidden"),Ge.onpointerdown=Tt=>{Tt.target===Ge&&gt()}},toast:ae,setSunMode:U,setWeather:It,safetyTap:Gt,themeChanged(){ir.set(Nu().mood),je()},anchorMenu:et}}const zu=["sun","sofa","film","moon","door","bed","tv","sparkles"],Hu=["north","south","east","west"],Dw=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],$f=["id","name","room","type","pos","y","rot","length","capabilities","color"],Xf=["id","name","room","wall","pos","y","min","max"];class y0 extends Error{}const ye=n=>{throw new y0(n)},ts=n=>typeof n=="number"&&Number.isFinite(n),rl=n=>Array.isArray(n)&&n.length===2&&n.every(ts),Di=n=>Math.round(n*100)/100,gr=(n,t)=>Object.fromEntries(Object.entries(n||{}).filter(([e])=>t.includes(e)));function Iw(n){const t=structuredClone(n);for(const e of[t.lights||[],t.acs||[]])for(const i of e)if(xr.some(s=>i[s])){for(const s of xr)delete i[s];i.linked=!0}return t}function Uw(n,t){for(const e of["lights","acs"]){const i=new Map((t[e]||[]).map(s=>[s.id,gr(s,xr)]));for(const s of n[e]||[]){delete s.linked;for(const o of xr)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function Ha(n,t){(!n||typeof n!="object")&&ye(`${t}: a furniture item must be an object`),ja.includes(n.type)||ye(`${t}: unknown furniture type "${n.type}". Use one of: ${ja.join(", ")}`),rl(n.pos)||ye(`${t}: "pos" must be [x, z] in metres (the centre of the piece)`);const e=gr(n,Dw);e.pos=e.pos.map(Di),e.rot!=null&&(ts(e.rot)||ye(`${t}: "rot" must be a number of degrees`),e.rot=Math.round(e.rot));for(const i of["width","height","depth"])e[i]!=null&&!(ts(e[i])&&e[i]>.1&&e[i]<12)&&ye(`${t}: "${i}" must be metres between 0.1 and 12`);e.size!=null&&!(rl(e.size)&&e.size.every(i=>i>.1&&i<15))&&ye(`${t}: "size" must be [width, depth] in metres`),e.color!=null&&!/^#[0-9a-f]{6}$/i.test(e.color)&&ye(`${t}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])e[i]!=null&&!(Number.isInteger(e[i])&&e[i]>=0&&e[i]<=12)&&ye(`${t}: "${i}" must be a whole number 0–12`);return e.upper!=null&&(e.upper=!!e.upper),e.rot===0&&delete e.rot,e}function vr(n,[t,e],i){const s=$u(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&t>=o.rect[0]-.01&&t<=o.rect[0]+o.rect[2]+.01&&e>=o.rect[1]-.01&&e<=o.rect[1]+o.rect[3]+.01)}const Gu=(n,t)=>t?.level??$u(n)[0].id,wc=(n,t,e)=>Gu(n,t)===Gu(n,e);function Fs(n,t,e){const i=n.findIndex(s=>s.id===t);return i<0&&ye(`There is no ${e} with id "${t}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function qf(n,t){return Array.isArray(n)&&n.length===4&&n.every(ts)&&n[2]>.3&&n[3]>.3||ye(`${t}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Di)}function Nw(n,t){(!Array.isArray(t)||!t.length)&&ye('"operations" must be a non-empty list');const e=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])e[c]=e[c]||[];const i=e.furniture.length,s=e.openings.length,o=new Set,r=new Set,a=[],l=[],u=(c,h)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&ye(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&ye(`${h}: furniture #${c.index} is already removed in this edit`),c.index);return t.forEach((c,h)=>{const d=`Operation ${h+1} (${c?.op})`;switch((!c||typeof c!="object")&&ye(`Operation ${h+1} must be an object`),c.op){case"set_home":{c.name!=null&&(e.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(ts(c.outdoorTemp)||ye(`${d}: outdoorTemp must be a number`),e.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(ts(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||ye(`${d}: wallHeight must be 1.8–6 m`),e.wallHeight=c.wallHeight),c.camera!=null&&(e.camera={...e.camera,...gr(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&ye(`${d}: "id" must be a short word like "office"`),e.rooms.some(m=>m.id===c.id)&&ye(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!rr.includes(c.floor)&&ye(`${d}: "floor" must be one of ${rr.join(", ")}`);const f={id:c.id,name:String(c.name||c.id),rect:qf(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(f.level=String(c.level)),e.rooms.push(f),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const f=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&ye(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(e.levels)||!e.levels.length){e.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const p of e[_])p.level??="ground"}let m=e.levels.find(_=>_.id===c.id);f&&m&&ye(`${d}: a floor "${c.id}" already exists`),!f&&!m&&ye(`${d}: there is no floor "${c.id}". Floors: ${e.levels.map(_=>_.id).join(", ")}`),f&&(m={id:c.id,name:String(c.name||c.id)},c.below?e.levels.unshift(m):e.levels.push(m)),c.name!=null&&(m.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(ts(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||ye(`${d}: wallHeight must be 1.8–6 m`),m.wallHeight=c.wallHeight),l.push(`${f?"added":"changed"} floor ${m.name}`);break}case"update_room":{const f=e.rooms[Fs(e.rooms,c.id,"room")];if(c.name!=null&&(f.name=String(c.name)),c.rect!=null){const m=qf(c.rect,d),[_,p]=[m[0]-f.rect[0],m[1]-f.rect[1]];if(c.moveContents!==!1&&(_||p)){const g=w=>vr({rooms:[f]},w);for(const w of e.furniture)wc(e,w,f)&&g(w.pos)&&(w.pos=[Di(w.pos[0]+_),Di(w.pos[1]+p)]);for(const w of[...e.lights,...e.acs])w.room===f.id&&(w.pos=[Di(w.pos[0]+_),Di(w.pos[1]+p)])}f.rect=m}c.floor!=null&&(rr.includes(c.floor)||ye(`${d}: "floor" must be one of ${rr.join(", ")}`),f.floor=c.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=Fs(e.rooms,c.id,"room");[...e.lights,...e.acs].filter(p=>p.room===c.id).some(Un)&&ye(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const _=e.rooms[f];e.furniture.forEach((p,g)=>{g<i&&wc(e,p,_)&&vr({rooms:[_]},p.pos)&&o.add(g)}),e.lights=e.lights.filter(p=>p.room!==c.id),e.acs=e.acs.filter(p=>p.room!==c.id),e.rooms.splice(f,1),l.push(`removed room ${_.name}`);break}case"furnish_room":{const f=e.rooms[Fs(e.rooms,c.room,"room")];Array.isArray(c.items)||ye(`${d}: "items" must be a list of furniture`),e.furniture.forEach((m,_)=>{_<i&&Array.isArray(m.pos)&&wc(e,m,f)&&vr({rooms:[f]},m.pos)?.id===f.id&&o.add(_)}),c.items.forEach((m,_)=>a.push(Ha(f.level&&!m?.level?{...m,level:f.level}:m,`${d}, item ${_+1}`))),l.push(`refurnished ${f.name} (${c.items.length} pieces)`);break}case"add_furniture":{const f=c.items||[c.item];f.forEach((m,_)=>a.push(Ha(m,`${d}, item ${_+1}`))),l.push(`added ${f.map(m=>m.type).join(", ")}`);break}case"update_furniture":{const f=u(c,d);e.furniture[f]=Ha({...e.furniture[f],...c.set||{}},d),l.push(`changed ${e.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=u(c,d);o.add(f),l.push(`removed ${e.furniture[f].type} #${f}`);break}case"add_opening":{const f=c.type||"door";["door","window","open"].includes(f)||ye(`${d}: "type" must be door, window or open`),(!rl(c.from)||!rl(c.to))&&ye(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&ye(`${d}: an opening must be horizontal or vertical`);const m={type:f,from:c.from.map(Di),to:c.to.map(Di)};c.level!=null&&(m.level=String(c.level)),f==="window"&&(ts(c.sill)&&(m.sill=c.sill),ts(c.head)&&(m.head=c.head)),e.openings.push(m),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&ye(`${d}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${e.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const f=c.op==="add_light",m=f?e.lights:e.acs,_=gr(c,f?$f:Xf);(typeof _.id!="string"||!_.id)&&ye(`${d}: "id" is required, e.g. "living.reading"`),[...e.lights,...e.acs].some(p=>p.id===_.id)&&ye(`${d}: id "${_.id}" is taken`),f&&!Uc.includes(_.type)&&ye(`${d}: "type" must be one of ${Uc.join(", ")}`),!f&&!Hu.includes(_.wall)&&ye(`${d}: "wall" must be one of ${Hu.join(", ")}`),m.push(_),l.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=c.op==="update_light",m=f?e.lights:e.acs,_=Fs(m,c.id,f?"light":"AC"),p=gr(c.set,(f?$f:Xf).filter(g=>g!=="id"));(xr.some(g=>c.set?.[g])||c.set?.linked!=null)&&ye(`${d}: links to real devices are made in the editor, not here`),Object.assign(m[_],p),l.push(`changed ${m[_].name||m[_].id}`);break}case"remove_light":case"remove_ac":{const f=c.op==="remove_light",m=f?e.lights:e.acs,_=Fs(m,c.id,f?"light":"AC");Un(m[_])&&ye(`${d}: "${m[_].name}" is a real device; unlink it in the editor before removing it`);const[p]=m.splice(_,1);for(const g of e.scenes)delete g[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=c.op==="add_scene",m=f?c:{...e.scenes[Fs(e.scenes,c.id,"scene")],...c.set||{}};f&&e.scenes.some(p=>p.id===c.id)&&ye(`${d}: a scene "${c.id}" already exists`),(typeof m.id!="string"||!m.id)&&ye(`${d}: "id" is required`),m.icon!=null&&!zu.includes(m.icon)&&ye(`${d}: "icon" must be one of ${zu.join(", ")}`);const _={id:m.id,name:String(m.name||m.id),icon:m.icon||"sparkles",lights:m.lights||{},acs:m.acs||{}};for(const[p,g]of Object.entries(_.lights))p!=="*"&&!e.lights.some(w=>w.id===p)&&ye(`${d}: unknown light "${p}"`),g.brightness!=null&&!(g.brightness>0&&g.brightness<=1)&&ye(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(_.acs))p!=="*"&&!e.acs.some(g=>g.id===p)&&ye(`${d}: unknown AC "${p}"`);f?e.scenes.push(_):e.scenes[e.scenes.findIndex(p=>p.id===c.id)]=_,l.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=Fs(e.scenes,c.id,"scene");l.push(`removed scene ${e.scenes[f].name}`),e.scenes.splice(f,1);break}default:ye(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),e.furniture=e.furniture.filter((c,h)=>!o.has(h)).concat(a),e.openings=e.openings.filter((c,h)=>!r.has(h)),{plan:e,changes:l,warnings:M0(e)}}function M0(n){try{qu(structuredClone(n))}catch(e){ye(e.message)}const t=[];n.furniture.forEach((e,i)=>{ja.includes(e.type)||ye(`Furniture #${i} has unknown type "${e.type}"`),vr(n,e.pos,Gu(n,e))||t.push(`furniture #${i} (${e.type}) stands outside every room of its floor`)});for(const e of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===e.room);i&&vr({rooms:[i]},e.pos)?.id!==i.id&&t.push(`${e.name||e.id} is outside its room "${i.name}"`)}return t}function Ow(n,t){(!t||typeof t!="object"||!Array.isArray(t.rooms))&&ye('"plan" must be a floor plan object with a "rooms" list');const e=Uw(structuredClone(t),n);e.furniture=(e.furniture||[]).map((s,o)=>Ha(s,`Furniture #${o}`)),n.version!=null&&e.version==null&&(e.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Un(s)&&![...e.lights||[],...e.acs||[]].some(o=>o.id===s.id));return i.length&&ye(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:e,warnings:M0(e)}}const Fw={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Ec(){return ja.map(n=>{const[t,e]=LM({type:n});return{type:n,footprint:[Di(t),Di(e)],about:Fw[n]||n}})}const sr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},or={warm:2700,neutral:4e3,cool:6500},Pa=(n,t,e)=>Math.min(e,Math.max(t,n)),Yf=n=>`${Math.round(n*100)}%`;class Vu extends Error{}const Dn=n=>{throw new Vu(n)};function kw({store:n,config:t,raw:e,render:i,onAction:s}){const{state:o}=n,r=new Map(t.rooms.map(T=>[T.id,T.name]));function a(T){const O=T.capabilities;return O.length?[O.includes("brightness")&&"dims",O.includes("temp")&&"white temperature",O.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(T,O=o.lights[T.id]){if(!O.on)return"off";const S=["on"];return T.capabilities.includes("brightness")&&S.push(Yf(O.brightness)),O.color&&T.capabilities.includes("color")?S.push(`colour ${O.color}`):T.capabilities.includes("temp")&&S.push(`${O.temp} K`),S.join(", ")}function u(T,O=o.acs[T.id]){const S=`room ${O.roomTemp.toFixed(1)}°C`;return O.on?`on, ${O.mode}, target ${O.target}°C, fan ${O.fan} (${S})`:`off (${S})`}const c=T=>({id:T.id,name:T.name,room:T.room,type:T.type,abilities:T.capabilities,real:Un(T),...o.lights[T.id],brightness:Math.round(o.lights[T.id].brightness*100)}),h=T=>({id:T.id,name:T.name,room:T.room,real:Un(T),min:T.min,max:T.max,modes:n.acFeatures(T.id).modes,fans:n.acFeatures(T.id).fans,on:o.acs[T.id].on,target:o.acs[T.id].target,mode:o.acs[T.id].mode,fan:o.acs[T.id].fan,roomTemp:o.acs[T.id].roomTemp});function d(){const T=t.lights.filter(R=>o.lights[R.id].on).length,O=t.acs.filter(R=>o.acs[R.id].on).length,S=t.scenes.find(R=>R.id===o.scene),I=[`Home "${t.name}": ${t.rooms.length} rooms, ${t.lights.length} lights (${T} on), ${t.acs.length} air conditioners (${O} running).${S?` Active scene: ${S.name}.`:""}`];for(const R of t.rooms){const j=t.lights.filter(ht=>ht.room===R.id),at=t.acs.filter(ht=>ht.room===R.id);if(!j.length&&!at.length){I.push("",`${R.name} [${R.id}] — no devices`);continue}I.push("",`${R.name} [${R.id}]`);for(const ht of j)I.push(`  • ${ht.name} [${ht.id}] — light (${ht.type}; ${a(ht)}): ${l(ht)}`);for(const ht of at)I.push(`  • ${ht.name} [${ht.id}] — air conditioner (${ht.min}–${ht.max}°C): ${u(ht)}`)}return t.scenes.length&&I.push("",`Scenes: ${t.scenes.map(R=>`${R.name} [${R.id}]`).join(", ")}`),I.join(`
`)}function f(){return{home:t.name,scene:o.scene,rooms:t.rooms.map(T=>({id:T.id,name:T.name,lights:t.lights.filter(O=>O.room===T.id).map(c),acs:t.acs.filter(O=>O.room===T.id).map(h)})),scenes:t.scenes.map(T=>({id:T.id,name:T.name}))}}const m=T=>String(T).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(T,O,S){T==null&&Dn(`Say which ${S} to change: ids, room ids, names, or "all".`);const I=Array.isArray(T)?T:[T];I.length||Dn(`The list of ${S} is empty.`);const R=new Set;for(const j of I){const at=m(j);if(at==="all"||at==="*"||at==="everything"){for(const tt of O)R.add(tt);continue}const ht=O.find(tt=>tt.id===j);if(ht){R.add(ht);continue}const Mt=t.rooms.find(tt=>tt.id===j||m(tt.name)===at);if(Mt){const tt=O.filter(wt=>wt.room===Mt.id);tt.length||Dn(`${Mt.name} has no ${S}.`);for(const wt of tt)R.add(wt);continue}const It=O.filter(tt=>m(tt.name)===at||m(`${r.get(tt.room)} ${tt.name}`)===at);if(It.length===1){R.add(It[0]);continue}const J=O.filter(tt=>m(`${r.get(tt.room)} ${tt.name} ${tt.id}`).includes(at));if((It.length>1||J.length>1)&&Dn(`"${j}" matches several ${S}: ${(It.length>1?It:J).map(tt=>`${tt.name} [${tt.id}]`).join(", ")}. Use an id.`),J.length===1){R.add(J[0]);continue}Dn(`No ${S.replace(/s$/,"")} matches "${j}". Known: ${O.map(tt=>`${tt.name} [${tt.id}]`).join(", ")}.`)}return[...R]}function p(T){const O=m(T);if(sr[O])return sr[O];const S=String(T).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(S)?S.toLowerCase():(Dn(`Colour "${T}" is not understood. Use #rrggbb or one of ${Object.keys(sr).join(", ")}.`),null)}function g(T){const O=_(T.lights??T.targets??T.target,t.lights,"lights"),S=[],I=[];for(const R of O){const j=R.capabilities,at={};if(T.on!=null&&(at.on=!!T.on),T.brightness!=null){const ht=Number(T.brightness);Number.isFinite(ht)||Dn('"brightness" is a percentage, 1–100.'),j.includes("brightness")?(at.brightness=Pa(ht>1||ht===0?ht/100:ht,.05,1),at.on??=!0):S.push(`${R.name} cannot dim.`)}T.white!=null&&T.color_temperature==null&&(T.color_temperature=or[m(T.white)]??Dn('"white" is warm, neutral or cool.')),T.color_temperature!=null&&(j.includes("temp")?(at.temp=Pa(Number(T.color_temperature),2200,6500),at.color=null,at.on??=!0):S.push(`${R.name} has no adjustable white.`)),T.color!=null&&(j.includes("color")?(at.color=p(T.color),at.on??=!0):S.push(`${R.name} cannot change colour.`)),T.toggle&&(at.on=!o.lights[R.id].on),Object.keys(at).length&&(n.setLight(R.id,at),I.push(R))}return!I.length&&!S.length&&Dn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:I,notes:S}}function w(T){const O=_(T.acs??T.targets??T.target,t.acs,"air conditioners"),S=[],I=[];for(const R of O){const j=n.acFeatures(R.id),at={};if(T.temperature!=null){const ht=Math.round(Number(T.temperature));Number.isFinite(ht)||Dn('"temperature" is in °C.'),(ht<R.min||ht>R.max)&&S.push(`${R.name} goes from ${R.min} to ${R.max}°C; set to ${Pa(ht,R.min,R.max)}.`),at.target=Pa(ht,R.min,R.max)}T.mode!=null&&(j.modes.includes(T.mode)||Dn(`${R.name} modes: ${j.modes.join(", ")}.`),at.mode=T.mode),T.fan!=null&&(j.fans.includes(T.fan)||Dn(`${R.name} fan speeds: ${j.fans.join(", ")}.`),at.fan=T.fan),T.on!=null?at.on=!!T.on:Object.keys(at).length&&(at.on=!0),Object.keys(at).length&&(n.setAC(R.id,at),I.push(R))}return I.length||Dn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:I,notes:S}}function P(T){const O=m(T.scene??""),S=t.scenes.find(I=>I.id===T.scene||m(I.name)===O);return S||Dn(`No scene "${T.scene}". Scenes: ${t.scenes.map(I=>`${I.name} [${I.id}]`).join(", ")||"none"}.`),n.applyScene(S.id),S}function M(T,O,S){return[...T.map(R=>S==="light"?`${r.get(R.room)} · ${R.name}: ${l(R)}`:`${r.get(R.room)} · ${R.name}: ${u(R)}`),...O].join(`
`)}function C(T,O){const S=T.map(j=>j.name),I=S.length>3?`${S.length} ${O==="light"?"lights":"ACs"}`:S.join(", ");if(O==="light"){const j=T.filter(It=>o.lights[It.id].on).length,at=j===T.length?"On":j===0?"Off":"Set",ht=o.lights[T[0].id],Mt=T.length===1&&ht.on&&T[0].capabilities.includes("brightness")?` · ${Yf(ht.brightness)}`:"";return`${at}: ${I}${Mt}`}const R=o.acs[T[0].id];return R.on?`${I} → ${R.target}° ${R.mode}`:`Off: ${I}`}const L={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},z={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Ec().map(T=>T.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},E=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:L,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(or)},color:{type:"string",description:`#rrggbb or ${Object.keys(sr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const{changed:O,notes:S}=g(T);return{text:M(O,S,"light")||S.join(`
`),summary:O.length?C(O,"light"):S[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...L,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:ap},fan:{type:"string",enum:lp}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const{changed:O,notes:S}=w(T);return{text:M(O,S,"ac"),summary:C(O,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const O=P(T),S=t.lights.filter(I=>o.lights[I.id].on);return{text:`Scene "${O.name}" is on. Lights on now: ${S.map(I=>`${I.name} (${l(I)})`).join(", ")||"none"}.`,summary:`Scene · ${O.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const T=Iw(e),O=(T.furniture||[]).map((S,I)=>({index:I,...S}));return{text:`${Kf}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Ec().map(S=>`  ${S.type} — [${S.footprint.join(", ")}] — ${S.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...T,furniture:O},null,1)}`,data:{plan:{...T,furniture:O},catalogue:Ec()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:rr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:z},item:z,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Uc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:Hu},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:zu},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(T){const{plan:O,changes:S,warnings:I}=Nw(e,T.operations);return{text:`Saved: ${S.join("; ")}. The 3D model on the user's screen is updating now.`+(I.length?`
Check: ${I.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:T.note||Bw(S.join(", ")),savePlan:O}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(T){const O=typeof T.plan=="string"?JSON.parse(T.plan):T.plan;for(const R of O?.furniture||[])delete R.index;const{plan:S,warnings:I}=Ow(e,O);return{text:"Saved. The 3D model on the user's screen is updating now."+(I.length?`
Check: ${I.join("; ")}.`:""),summary:T.note||"Replaced the floor plan",savePlan:S}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(T){T.room&&!t.rooms.some(R=>R.id===T.room)&&Dn(`No room "${T.room}".`);const O=await i?.(T.room||null);O||Dn("The 3D view cannot draw right now.");const[S,I]=O.split(",");return{image:{data:I,mimeType:S.slice(5).split(";")[0]},text:`The 3D model${T.room?` of ${r.get(T.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],y=(T,O)=>T.group==="read"||T.group==="control"&&O?.control!==!1||T.group==="edit"&&O?.edit!==!1;function b(T){return E.filter(O=>y(O,T)).map(({name:O,title:S,description:I,inputSchema:R,annotations:j})=>({name:O,title:S,description:I,inputSchema:R,annotations:j}))}async function B(T,O,S,I){const R=E.find(j=>j.name===T);if(!R)return k(`Unknown tool "${T}". Tools: ${b(S).map(j=>j.name).join(", ")}.`,`Unknown tool ${T}`);if(!y(R,S))return k(`The owner of this home has not allowed ${R.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${R.title}`);try{const j=await R.run(O||{});R.group==="control"&&s?.({client:I,summary:j.summary});const at=[];j.image&&at.push({type:"image",...j.image}),at.push({type:"text",text:j.text});const ht={content:at,isError:!1,summary:j.summary,quiet:j.quiet||!1};return j.data&&(ht.structuredContent=j.data),j.savePlan&&(ht.savePlan=j.savePlan),j.undo&&(ht.undo=!0),ht}catch(j){return!(j instanceof Vu)&&!(j instanceof y0)&&!(j instanceof SyntaxError)&&console.error(j),k(j.message,`${R.title} failed: ${j.message.length>80?`${j.message.slice(0,78)}…`:j.message}`)}}function k(T,O){return{content:[{type:"text",text:`Error: ${T}`}],isError:!0,summary:O}}function V(T,O,S,I){const[R,j,at,ht]=T,Mt=(J,tt)=>({text:`${J}

${W(O)}`,summary:tt,ok:!0}),It=(J,tt=400)=>({text:`Not done: ${J}

The guide with every link: ${O}`,status:tt,ok:!1,summary:`Link refused: ${J}`});try{if(R==="state"||!R)return{text:`${d()}

${W(O)}`,summary:"Looked at the home",ok:!0};if(S?.control===!1)return It("the owner has not allowed controlling devices through this link.",403);let J;if(R==="light"){const tt={lights:[j]};if(at==="on"||at==="off")tt.on=at==="on";else if(at==="toggle")tt.toggle=!0;else if(at==="brightness")tt.brightness=Number(ht);else if(or[at])tt.color_temperature=or[at];else if(at==="kelvin")tt.color_temperature=Number(ht);else if(at==="color")tt.color=ht;else return It(`unknown light action "${at}".`);return J=g(tt),s?.({client:I,summary:C(J.changed,"light")}),Mt(`Done.
${M(J.changed,J.notes,"light")}`,C(J.changed,"light"))}if(R==="ac"){const tt={acs:[j]};if(at==="on"||at==="off")tt.on=at==="on";else if(at==="temp")tt.temperature=Number(ht);else if(at==="mode")tt.mode=ht;else if(at==="fan")tt.fan=ht;else return It(`unknown AC action "${at}".`);return J=w(tt),s?.({client:I,summary:C(J.changed,"ac")}),Mt(`Done.
${M(J.changed,J.notes,"ac")}`,C(J.changed,"ac"))}if(R==="scene"){const tt=P({scene:j});return s?.({client:I,summary:`Scene · ${tt.name}`}),Mt(`Done. Scene "${tt.name}" is on.`,`Scene · ${tt.name}`)}if(R==="room"||R==="all"){const tt=R==="room"?j:"all",[wt,Vt]=R==="room"?[at,ht]:[j,at];if(R==="all"&&wt==="off"){n.setAllLights(!1);for(const At of t.acs)n.setAC(At.id,{on:!1});return s?.({client:I,summary:"Everything off"}),Mt("Done. Every light and air conditioner is off.","Everything off")}if(wt==="lights"&&(Vt==="on"||Vt==="off")){J=g({lights:[tt],on:Vt==="on"});const At=`${Vt==="on"?"On":"Off"}: ${tt==="all"?"all lights":`${r.get(tt)||tt} lights`}`;return s?.({client:I,summary:At}),Mt(`Done.
${M(J.changed,J.notes,"light")}`,At)}if(wt==="acs"&&(Vt==="on"||Vt==="off")){J=w({acs:[tt],on:Vt==="on"});const At=`${Vt==="on"?"On":"Off"}: ${tt==="all"?"all ACs":`${r.get(tt)||tt} ACs`}`;return s?.({client:I,summary:At}),Mt(`Done.
${M(J.changed,J.notes,"ac")}`,At)}}return It(`"${T.join("/")}" is not an action link.`,404)}catch(J){return J instanceof Vu||console.error(J),It(J.message)}}const W=T=>`The home now:
${d()}

All actions: ${T}`;function U(T){const O=[T?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",T?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${O.length?` and ${O.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(T?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function H(T,O){const S=O?.control!==!1,I=O?.edit!==!1,R=[];if(R.push(`# House Control — ${t.name}`,""),R.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),R.push("## Rules",""),R.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),R.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),R.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),R.push("- Air conditioners may be infrared: the state below is what was last sent to them."),S||R.push("- The owner made this link read-only for devices: you can look, but not switch anything."),R.push(""),R.push("## How to act",""),R.push("Use the first of these that you can:",""),R.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${T}/mcp\` (Streamable HTTP, no sign-in). Tools: ${b(O).map(j=>j.name).join(", ")}.`),R.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${T}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${T}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${T}/api/tools\`; OpenAPI: \`${T}/openapi.json\`.`),R.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${T}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),R.push(""),R.push("## The home right now","","```",d(),"```",""),R.push(`Fresh state at any time: ${T}/do/state`,""),S){R.push("## Action links",""),R.push("### Everything"),R.push(`- All lights on: ${T}/do/all/lights/on`),R.push(`- All lights off: ${T}/do/all/lights/off`),t.acs.length&&R.push(`- Every air conditioner off: ${T}/do/all/acs/off`),R.push(`- Everything off (lights and air conditioners): ${T}/do/all/off`);for(const j of t.scenes)R.push(`- Scene "${j.name}": ${T}/do/scene/${encodeURIComponent(j.id)}`);for(const j of t.rooms){const at=t.lights.filter(Mt=>Mt.room===j.id),ht=t.acs.filter(Mt=>Mt.room===j.id);if(!(!at.length&&!ht.length)){R.push("",`### ${j.name}`),at.length>1&&R.push(`- All ${j.name} lights: on ${T}/do/room/${j.id}/lights/on · off ${T}/do/room/${j.id}/lights/off`);for(const Mt of at){const It=`${T}/do/light/${encodeURIComponent(Mt.id)}`,J=[`on ${It}/on`,`off ${It}/off`];if(Mt.capabilities.includes("brightness"))for(const tt of[10,30,50,75,100])J.push(`${tt}% ${It}/brightness/${tt}`);if(Mt.capabilities.includes("temp"))for(const tt of Object.keys(or))J.push(`${tt} white ${It}/${tt}`);if(Mt.capabilities.includes("color"))for(const tt of Object.keys(sr))J.push(`${tt} ${It}/color/${tt}`);R.push(`- ${Mt.name} [${l(Mt)}]: ${J.join(" · ")}`)}for(const Mt of ht){const It=`${T}/do/ac/${encodeURIComponent(Mt.id)}`,J=n.acFeatures(Mt.id),tt=[];for(let wt=Math.max(Mt.min,17);wt<=Math.min(Mt.max,28);wt++)tt.push(`${wt}° ${It}/temp/${wt}`);R.push(`- ${Mt.name} [${u(Mt)}]: on ${It}/on · off ${It}/off`),R.push(`  - temperature (switches it on): ${tt.join(" · ")}`),R.push(`  - mode: ${J.modes.map(wt=>`${wt} ${It}/mode/${wt}`).join(" · ")}`),R.push(`  - fan: ${J.fans.map(wt=>`${wt} ${It}/fan/${wt}`).join(" · ")}`)}}}R.push("")}if(I){R.push("## Changing the home itself (the 3D model)",""),R.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),R.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${T}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),R.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),R.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),R.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const j=t.rooms[0]?.id||"living";R.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${j}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),R.push(Kf,"")}return R.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),R.join(`
`)}return{async handle(T){const{op:O,permissions:S,base:I,client:R}=T;switch(O){case"tools":return{tools:b(S)};case"call":return B(T.tool,T.arguments,S,R);case"guide":return{text:H(I,S)};case"instructions":return{text:U(S)};case"link":return V(T.path||[],I,S,R);default:return{error:`Unknown request ${O}`}}}}}const Bw=n=>n.charAt(0).toUpperCase()+n.slice(1),Kf=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,zw=720,Zf=360,Jf=480,Hw=600;function Gw(n,t,e,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(Jf,Math.max(Zf,n/2));return{kind:"split",start:n-s,end:n-s}}if(e&&e.width>0&&e.height>e.width)return{kind:"split",start:e.x,end:e.x+e.width};if(e&&e.height>0)return{kind:"table",start:e.y,end:e.y+e.height};if(n>=zw&&n>t*.8){const s=Math.min(Jf,Math.max(Zf,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=Hw&&t>n?{kind:"stack",start:Math.round(t/2)}:{kind:"stack",start:null}}const Vw=(n,t)=>n&&t&&n.kind===t.kind&&n.start===t.start&&n.end===t.end;function Ww(n,t,e){const{kind:i,id:s}=e;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:e.on??!n.state.lights[s].on});break;case"room":{const o=t.lights.filter(a=>a.room===s).map(a=>a.id),r=e.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(e.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:e.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(e.target)&&n.setAC(s,{target:e.target});break;default:return!1}return!0}const $w=900;let Tc=0,jf=0;function Xw(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Qf(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function tp(n,t){try{const e=t.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new e(t,{bubbles:!0}))}catch{}}const Ac=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function qw(){const n=Xw();if(n){for(const t of["pointerdown","pointermove","keydown"])window.addEventListener(t,e=>{const i=performance.now();if(Qf(n)){tp(n,t),Tc=i+$w,Ac(e);return}if(i<Tc){Ac(e);return}t!=="pointermove"&&i-jf>1e3&&(jf=i,tp(n,t))},{capture:!0,passive:!1});for(const t of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(t,e=>{(performance.now()<Tc||Qf(n))&&Ac(e)},{capture:!0,passive:!1})}}Td();el();const Cc=[62,50],Ao=document.getElementById("app");$n&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const t=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));$n&&t&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${t}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function Rc(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),t=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),t}function Yw(n,t){const e=new URL(location.href);e.searchParams.set("mode",n),t&&e.searchParams.set("room",t),location.href=e.toString()}function Kw(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function _r(n,t){console.error(t),Ao.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(t?.message||t)))),String(t?.message||t)}async function Zw(){let n,t;try{t=await Xu(),n=qu(structuredClone(t))}catch(S){_r("Could not open this home",S);return}JS(n.theme);const e=hm(n);B0(n);const i=[...n.lights,...n.acs].some(Un);if(!e.restored&&!i){const S=n.scenes.find(I=>I.id==="cozy")||n.scenes[1]||n.scenes[0];S&&e.applyScene(S.id),n.acs[0]&&e.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=Lw(Ao,n,e,{onFocus:S=>s?.focus(S),onSunMode:()=>f(),onMenu:(S,I)=>{if(I!=="escape"){if(I!=="agent")if(I==="scan")Yw("scan",o.room!=="all"?o.room:null);else if(I==="kiosk"){const{on:R,ok:j}=nw();o.setKioskIcon(R),o.toast(j?R?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else I==="layout"?o.openSheet({kind:"display"}):Kw()}}});try{let S=function(R){if(R.kind==="ac"||R.kind==="group"){o.openSheet({kind:R.kind,id:R.id});return}const j=e.lightCfg.get(R.id);if(j.dumb||j.plate&&!Un(j)){I(R);return}o.openSheet({kind:"light",id:R.id})},I=function(R){if(R)if(R.kind==="light"){const j=e.lightCfg.get(R.id);if(["leak","gas","co2"].includes(j.type)){o.safetyTap(j);return}if(["valve","siren"].includes(j.type)){o.confirmPower(j,!e.state.lights[j.id]?.on,()=>{e.toggleLight(j.id)});return}if(!n.explainSwitches&&(j.dumb||j.plate&&!Un(j))){const at=j.dumb&&j.poweredBy?e.lightCfg.get(j.poweredBy):null,ht=at?at.id:R.id;o.confirmPower(e.lightCfg.get(ht),!e.state.lights[ht]?.on,()=>{e.toggleLight(ht);for(const Mt of n.lights)Mt.poweredBy===ht&&s.highlight(Mt.id,2)});return}if(j.dumb){const at=j.poweredBy&&e.lightCfg.get(j.poweredBy);at&&s.highlight(at.id),o.toast(at?`${j.name} is powered by ${at.name}${Un(at)?"":" (a plain switch)"}`:`${j.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(j.plate&&!Un(j)){s.highlight(j.id,2);const at=n.lights.filter(ht=>ht.poweredBy===j.id).map(ht=>ht.name);o.toast(`${j.name} is a plain switch${at.length?` for ${at.join(", ")}`:""}`);for(const ht of n.lights)ht.poweredBy===j.id&&s.highlight(ht.id,2);return}o.confirmPower(j,!e.state.lights[R.id].on,()=>{e.toggleLight(R.id);for(const at of n.lights)at.poweredBy===R.id&&s.highlight(at.id,2)})}else R.kind==="ac"?o.openSheet(R):R.kind==="room"&&o.selectRoom(R.id)};s=r0(o.canvas,n,e,{background:Nu().bg,level:Jw(n),onLevel(R){o.levelShown(R);try{localStorage.setItem(b0(n),R)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:R=>{if(ss.low||ss.source==="pinned"||o0())return;const j=Pu(Ru.low);s?.setGraphics({...j}),el(),o.toast(`Switched to Low power for smooth motion on this device (${R} fps). Display settings change it back.`)},onPick:R=>I(R),onAmbiguous:(R,j,at)=>o.choose(R,j,ht=>at==="hold"?S(ht):I(ht),{onHover:ht=>{ht?.kind==="light"&&s.highlight(ht.id,1.2)}}),onHold:R=>S(R)})}catch(S){_r("3D view failed to start",S);return}o.attach(s),iw(),Y0(n,(S,I)=>s.setPresence(S,I));let r=new Map;kM(n,{sources(S){o.setTimerSources(S);const I=new Map;for(const[R,j]of S)I.set(j.entity,[...I.get(j.entity)||[],R]);r=new Map;for(const R of I.values()){const j=R.filter(at=>!n.lights.find(ht=>ht.id===at)?.plate);for(const at of j.length?j:R)r.set(at,!0)}},tick(S){o.setTimers(S),s.setTimers(new Map([...S].filter(([I])=>r.has(I))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",u={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let c="auto";try{const S=localStorage.getItem(l);(S==="day"||S==="night")&&(c=S)}catch{}let h=null;function d(){a||(s.setSun(c==="auto"?h:u[c]),o.setSunMode(c))}function f(){c={auto:"day",day:"night",night:"auto"}[c];try{c==="auto"?localStorage.removeItem(l):localStorage.setItem(l,c)}catch{}d()}if(KS(S=>{s?.setBackground?.(S.bg),o.themeChanged?.()}),(n.showWeather!==!1||n.weatherFx!==!1)&&q0(S=>{o.setWeather(S),n.weatherFx!==!1&&s.setWeather(S&&!S.stale?S:null)},{entity:n.weather||null}),a){const[S,I]=a.split(",").map(Number);s.setSun({azimuth:S,elevation:I})}else X0(S=>{h=S,c==="auto"&&s.setSun(S)}),d();const m=W0(n).map((S,I)=>({...S,color:tl[I%tl.length]}));m.length&&(s.setGroups(m),o.setGroups(m,{toggle:(S,I)=>$0(S.id,I).catch(R=>o.toast(`${S.name}: ${R.message||R}`)),show:(S,I)=>s.showGroup(S.id,I)}));const _=document.documentElement,[p,g,w,P]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let M=window.__HOUSE_BOOT__?.fold||(P?{x:p,y:g,width:w,height:P}:null),C=null,L=innerWidth>=600;function z(){if(!$n)return;const S=Gw(innerWidth,innerHeight,M,n0()),I=innerWidth>=600;if(C&&I&&!L&&s.intro(),L=I,Vw(C,S))return;const R=C&&C.kind!==S.kind;C=S,_.classList.toggle("split",S.kind==="split"),_.classList.toggle("table",S.kind==="table");for(const[j,at]of[["--split-start",S.start],["--split-end",S.end]])at==null?_.style.removeProperty(j):_.style.setProperty(j,`${Math.round(at)}px`);R&&(o.relayout(),V())}oi.setFold=S=>{M=S||null,z()},window.addEventListener("house3d:layout",z),window.addEventListener("resize",z),z();const E=n.levels.length>1?44:0,y=n.hideRoomList===!0;_.classList.toggle("no-list",y);const b=n.scenesDock;_.dataset.dock=b;let B=0;function k(){let S=0;try{const I=window.frameElement;if(I){const R=window.parent.visualViewport?.height||window.parent.innerHeight;S=Math.max(0,Math.min(innerHeight*.5,Math.round(I.getBoundingClientRect().bottom-R)))}}catch{}S!==B&&(B=S,document.documentElement.style.setProperty("--frame-cut",`${S}px`),V())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(k)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(k)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(k),{capture:!0,passive:!0})}catch{}function V(){const S=$n?50+Rc():Cc[0],I=innerWidth<600;y&&I?s.setInsets(Rc()+140,E+86+B):y&&b==="top"?s.setInsets(S+84,E):y&&b==="bottomRight"?s.setInsets(S,E+90):y?s.setInsets(S,E,b==="rail"?84:112):$n?s.setInsets(50+Rc(),(C?.kind==="stack"?36:0)+E):s.setInsets(Cc[0],Cc[1]+E)}V(),k(),setTimeout(k,800),new ResizeObserver(()=>{k(),$n?V():s.resize()}).observe(o.canvas);const W=()=>{s.setRunning(!0),s.intro()},U=()=>{s.setRunning(!1)};if(oi.shown=W,oi.hidden=()=>{U(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},oi.setNotch=S=>o.setNotch(S),$n){let S=null;window.addEventListener("pointerdown",I=>{const R=C?.kind==="split"?C.end:0;S=I.clientX>=R&&I.clientX-R<28?{x:I.clientX,y:I.clientY}:null},!0),window.addEventListener("pointerup",I=>{const R=S&&I.clientX-S.x>56&&Math.abs(I.clientY-S.y)<80;S=null,R&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{S=null},!0)}oi.applyRemote=S=>e.applyRemote(S),e.onSettled=H0,G0(S=>e.applyRemote(S)),oi.adopt=S=>e.adopt(S),oi.share=()=>e.share(),oi.widget=S=>{e.source="Widget";try{for(const I of[].concat(S))Ww(e,n,I)}finally{e.source=null}},oi.openDevice=S=>{e.acCfg.has(S)?o.openSheet({kind:"ac",id:S}):e.lightCfg.has(S)?o.openSheet({kind:"light",id:S}):n.rooms.some(I=>I.id===S)&&(o.closeSheet(),o.selectRoom(S))};const H=kw({store:e,config:n,raw:t,render:S=>jw(n,e,S),onAction:({client:S,summary:I})=>{I&&o.toast(I,S||"AI")}});oi.agent=async S=>{e.source=S.client||"AI";try{return JSON.stringify(await H.handle(S))}finally{e.source=null}},oi.agentLive=S=>o.setAgentLive(!!S),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,oi.openAtLogin=S=>{},e.onDeviceError=(S,I)=>{const R=e.lightCfg.get(S)?.name||e.acCfg.get(S)?.name||S;o.toast(`${R}: ${I}`)};const T=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?U():T());for(const S of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(S,T,{passive:!0});const O=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");e.acCfg.has(O)?o.openSheet({kind:"ac",id:O}):e.lightCfg.has(O)&&o.openSheet({kind:"light",id:O}),W(),e.summary(),window.__house={store:e,world:s,panel:o,config:n}}const b0=n=>`house.level:${n.name}`;function Jw(n){try{return localStorage.getItem(b0(n))}catch{return null}}async function jw(n,t,e){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=r0(i,n,t,{onHover(){},onPick(){}}),o.setInsets(0,0),e&&o.focus({kind:"room",id:e}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}qw();const La=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";La==="editor"?(document.documentElement.classList.add("mode-editor"),Nr(()=>import("./editor-D4NpV6kH.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(Ao)).catch(n=>_r("Editor failed to start",n))):La==="scan"?(document.documentElement.classList.add("mode-scan"),Nr(()=>import("./scan-Ctw3zD5Y.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(Ao)).catch(n=>_r("Scan page failed to start",n))):La==="agent"?Nr(()=>import("./console-D-QtPb77.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(Ao)).catch(n=>_r("AI Access failed to start",n)):La==="island"?(document.documentElement.classList.add("mode-island"),Nr(()=>import("./island-CgY3Fbsl.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(Ao)).catch(n=>console.error(n))):Zw();export{JS as A,Nu as B,qt as C,hm as D,za as E,ja as F,Qw as L,zn as M,ss as Q,Hd as R,tE as S,Ks as T,J0 as W,lm as a,nE as b,rp as c,Xu as d,$u as e,$n as f,Xe as g,v as h,St as i,Un as j,r0 as k,rm as l,LM as m,qu as n,Q0 as o,Hn as p,oi as q,tm as r,om as s,iE as t,sE as u,_b as v,xb as w,rr as x,Uc as y,eE as z};

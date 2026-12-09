const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-DJZXFWd-.js","./editor-CQM_qTBO.css","./scan-C7MU61Q8.js","./scan-DrPONqNR.css","./console-CmXmPAZ4.js","./console-keppEKOa.css","./island-BFvM4Rk9.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const A0="modulepreload",C0=function(n,e){return new URL(n,e).href},Fd={},Nr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let r=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=r(t.map(c=>{if(c=C0(c,i),c in Fd)return;Fd[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const p=a[_];if(p.href===c&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":A0,h||(m.as="script"),m.crossOrigin="",m.href=c,u&&m.setAttribute("nonce",u),document.head.appendChild(m),h)return new Promise((_,p)=>{m.addEventListener("load",_),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return e().catch(o)})},$u="homeassistant";function Xt(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Ia=(n,e,t)=>Math.min(t,Math.max(e,n)),R0=(n,e,t)=>"#"+[n,e,t].map(i=>Math.round(Ia(i,0,255)).toString(16).padStart(2,"0")).join(""),P0=n=>{const e=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!e)return null;const t=parseInt(e[1],16);return[t>>16&255,t>>8&255,t&255]},ll=n=>!n||n.state==="unavailable"||n.state==="unknown";function np(n=[]){const e={};for(const[t,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(e[t]=s)}return e}const L0=["auto","low","medium","high","turbo"],D0={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function ip(n=[]){const e={};for(const[t,i]of Object.entries(D0)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(e[t]=s)}return e}function I0(n){if(ll(n))return null;const e=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(e.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:Ia(s,.05,1)}:{on:!1}}if(n.entity_id?.startsWith("valve."))return{on:["open","opening"].includes(n.state)};if(n.entity_id?.startsWith("sensor.")){const i=Number(n.state);return Number.isFinite(i)?{on:i>=1200,value:i}:null}const t={on:n.state==="on"};return n.state==="on"&&Number.isFinite(e.brightness)&&(t.brightness=Ia(e.brightness/255,.05,1)),e.color_mode==="color_temp"&&Number.isFinite(e.color_temp_kelvin)?(t.temp=Ia(e.color_temp_kelvin,2200,6500),t.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(e.color_mode)&&Array.isArray(e.rgb_color)&&(t.color=R0(...e.rgb_color)),t}function U0(n){if(ll(n))return null;const e=n.attributes||{},t=np(e.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(e.hvac_action==="idle"||e.hvac_action==="off");const s=Object.entries(t).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(e.temperature)?i.target=e.temperature:Number.isFinite(e.target_temp_low)&&Number.isFinite(e.target_temp_high)&&(i.target=Math.round((e.target_temp_low+e.target_temp_high)/2)),Number.isFinite(e.current_temperature)&&(i.roomTemp=e.current_temperature);const o=ip(e.fan_modes),r=Object.entries(o).find(([,c])=>c===e.fan_mode)?.[0];r&&(i.fan=r);const a=e.swing_modes||[];e.swing_mode&&a.length&&(i.swing=e.swing_mode==="off"?"off":"swing");const l=e.preset_modes||[];l.includes("sleep")&&(i.sleep=e.preset_mode==="sleep"),l.includes("eco")&&(i.eco=e.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>t[c]),fans:L0.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function N0(n){if(ll(n))return null;const e=Number(n.state);return Number.isFinite(e)?n.attributes?.unit_of_measurement==="°F"?(e-32)*5/9:e:null}const kd="script.light_soft_fade",O0=.6;function F0([n,e,t]){const i=Math.max(n,e,t)/255,s=Math.min(n,e,t)/255,o=i-s,[r,a,l]=[n/255,e/255,t/255];let u=0;return o>0&&(u=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(u*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function k0(n,e,t,i){const s=e?.attributes||{},o={};if(t)o.hs=F0(t);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(e?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(e?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:e?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function B0(n,e,t,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(d,f={},m=o)=>[m,d,{...r,...f}];if(o==="valve")return typeof e.on!="boolean"?[]:[a(e.on?"open_valve":"close_valve")];if(o==="binary_sensor"||o==="sensor")return[];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player"||o==="siren")return typeof e.on!="boolean"?[]:[a(e.on?"turn_on":"turn_off")];if(o==="cover")return e.on===!1?[a("close_cover")]:Number.isFinite(e.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(e.brightness*100)})]:e.on===!0||Number.isFinite(e.brightness)?[a("open_cover")]:[];if(o==="light"){if(e.on===!1)return[a("turn_off")];const d={};Number.isFinite(e.brightness)&&(d.brightness_pct=Math.round(e.brightness*100)),Number.isFinite(e.temp)&&(d.color_temp_kelvin=Math.round(e.temp));const f=P0(e.color);if(f&&(d.rgb_color=f),!Object.keys(d).length&&e.on!==!0)return[];const m=Object.keys(d).length&&s?.[kd]?k0(e,i,f,t):null;return m?[["script","turn_on",{entity_id:kd,variables:{lights:n,to:m,seconds:O0}}]]:[a("turn_on",d)]}if(o!=="climate")return[];const l=i?.attributes||{},u=np(l.hvac_modes),c=ip(l.fan_modes),h=[];if(e.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(e.on===!0||e.mode){const d=!i||i.state==="off",f=Number.isFinite(t?.roomTemp)&&Number.isFinite(t?.target)&&t.roomTemp<t.target?"heat":"cool",m=e.mode||(d?f:t?.mode)||f,_=u[m]||Object.values(u)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(e.target)&&h.push(a("set_temperature",{temperature:e.target})),e.fan&&c[e.fan]&&h.push(a("set_fan_mode",{fan_mode:c[e.fan]})),e.swing&&h.push(a("set_swing_mode",{swing_mode:e.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof e[d]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:e[d]?d:"none"}));return h}const ur=new Map;function z0(n){ur.clear();const e=t=>t?.service===$u&&t.id?t.id:null;for(const t of n.lights)e(t.link)&&ur.set(t.id,{kind:"light",entity:t.link.id});for(const t of n.acs)(e(t.link)||e(t.sensor))&&ur.set(t.id,{kind:"ac",entity:e(t.link),sensor:e(t.sensor)})}async function H0({id:n,patch:e,state:t}){const i=ur.get(n),s=Xt();if(!i?.entity||!s)return;const o=B0(i.entity,e,t,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:u,...c}=l;await s.callService(r,a,c,{entity_id:u})}}const sp=new Set,G0=n=>{sp.add(n)};function V0(n,{interval:e=250}={}){const t=new Map;let i=!0;const s=()=>{const r=Xt();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of ur){const h=c.entity?r.states[c.entity]:null,d=c.sensor?r.states[c.sensor]:null,f=t.get(u);if(sp.delete(u)||i||!f||f.s!==h||f.t!==d)if(t.set(u,{s:h,t:d}),c.kind==="light"){const p=I0(h);p&&(a.lights[u]=p,l=!0)}else{const p=h?U0(h):null,g=p?{...p.ac}:{},E=N0(d);E!=null&&(g.roomTemp=E),Object.keys(g).length&&(a.acs[u]=g,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,e);return()=>clearInterval(o)}function W0(){const n=Xt();if(!n)return[];const e=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},t=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:$u,id:i,name:a.friendly_name||i,room:e(i),online:!ll(s)};if(r==="light"){const u=a.supported_color_modes||[],c=[];u.some(h=>h!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&c.push("color"),t.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))t.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const u=a.supported_features&4?["brightness"]:[];t.push({...l,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else r==="media_player"?t.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="valve"||r==="siren"?t.push({...l,kind:"light",capabilities:[],detail:r==="valve"?`valve · ${a.device_class||"open/close"}`:"siren"}):r==="binary_sensor"&&["moisture","gas","smoke","carbon_monoxide","safety","problem"].includes(a.device_class)?t.push({...l,kind:"light",capabilities:[],detail:`${a.device_class} sensor`}):r==="sensor"&&(a.device_class==="carbon_dioxide"||/ppm/i.test(a.unit_of_measurement||""))?t.push({...l,kind:"light",capabilities:[],detail:`${a.device_class||"air"} sensor · ${a.unit_of_measurement||""}`}):r==="climate"?t.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&t.push({...l,kind:"sensor",detail:"temperature sensor"})}return t.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const Lc="house3d-data";async function op(){const n=Xt();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:Lc}))?.house3d_plan||null}catch{return null}}async function Dc(n){const e=Xt();if(!e?.callWS)throw new Error("Open this page from Home Assistant to save");if(!e.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let t=null;try{t=(await e.callWS({type:"lovelace/config",url_path:Lc}))?.house3d_plan||null}catch{}await e.callWS({type:"lovelace/config/save",url_path:Lc,config:{views:[],house3d_plan:n,house3d_plan_prev:t,saved:new Date().toISOString(),by:e.user?.name||null}})}function $0(n){const e=Xt();if(!e)return[];const t=new Map;for(const o of n.lights)o.link?.service===$u&&o.link.id&&t.set(o.link.id,[...t.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=e.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(e.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>t.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function X0(n,e){const t=Xt();if(!t)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await t.callService(i,e?"turn_on":"turn_off",{},{entity_id:n})}function q0(n,{interval:e=5e3}={}){let t=null;const i=()=>{const o=Xt()?.states?.["sun.sun"];!o||o===t||(t=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,e);return()=>clearInterval(s)}function Bd(){const n=Xt()?.config||{},e=(n.location_name||"").trim();if(e&&!/^(home|my home|house)$/i.test(e))return e;const t=n.time_zone||"";return t.includes("/")?t.split("/").pop().replace(/_/g," "):""}function Y0(n,{entity:e=null,interval:t=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const d=Xt()?.states||{};return e&&d[e]?e:Object.keys(d).find(f=>f.startsWith("weather."))||null},l=()=>{const d=r&&Xt()?.states?.[r];if(!d){n(null);return}if(d.state==="unavailable"||d.state==="unknown"){let _=null;try{_=JSON.parse(localStorage.getItem("house3d.lastWeather")||"null")}catch{}n(_&&Date.now()-_.at<12*36e5?{..._,stale:!0,city:Bd()}:null);return}const f=d.attributes||{},m={entity:r,condition:d.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:Bd()};try{localStorage.setItem("house3d.lastWeather",JSON.stringify({...m,at:Date.now()}))}catch{}n(m)},u=async()=>{const d=Xt()?.connection;if(!(!d||!r||o))try{o=await d.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},c=()=>{const d=a();if(d!==r){r=d;try{o?.()}catch{}o=null,s=null,u()}const f=r&&Xt()?.states?.[r];f!==i&&(i=f,l())};c();const h=setInterval(c,t);return()=>{clearInterval(h);try{o?.()}catch{}}}const nn=n=>Xt()?.states?.[n]||null;function zd(n){const e=Xt();return e?.devices?.[e?.entities?.[n]?.device_id]?.model||""}async function Or(n,e,t={}){const i=Xt();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",e,t,{entity_id:n})}async function ps(n,e,t={},i=null){const s=Xt();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,e,t,i?{entity_id:i}:void 0)}function K0(n,e,{interval:t=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=Xt()?.states;if(l)for(const u of i){const c=l[u.distance];let h=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?h/=100:d==="mm"?h/=1e3:d==="ft"&&(h*=.3048);const f={present:o(l[u.presence]),moving:o(l[u.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[u.inBed])},m=JSON.stringify(f);s.get(u.id)!==m&&(s.set(u.id,m),e(u.id,f))}};r();const a=setInterval(r,t);return()=>clearInterval(a)}const Ic=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","leak","gas","co2","valve","siren"],Z0=["switch","outlet"],J0=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],iE=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],j0=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter","gas","co2","valve","siren"],Q0=["curtain","shutter"],em=n=>J0.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(e=>e==="color"||e==="temp"),tm=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},Hd=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter","leak","gas","co2","valve","siren"],rp=["leak","gas","co2"],nm=[...rp,"valve","siren"],im={switch:1.2,outlet:.3},Fr={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},sm={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},om={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},Gd={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function rm([n,e],t=[],i=null){let s=null;for(const o of t){if(!(o.type in Fr)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??om[o.type])+.04,a=sm[o.type]+.04,l=(o.rot||0)*Math.PI/180,u=n-o.pos[0],c=e-o.pos[1],h=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(d)>a/2)continue;const f=typeof Fr[o.type]=="function"?Fr[o.type](o):Fr[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function Vd([n,e],t,i=[]){const s=(l,u)=>t.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),o=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of t){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,h,d,f,[m,_],p]of u)for(let g=c+.1;g<=h-.1+1e-6;g+=a){const[E,P]=f==="x"?[g,d]:[d,g];if(s(E+m*.06,P+_*.06)||o(E,P))continue;const M=Math.hypot(n-E,e-P);(!r||M<r.d)&&(r={d:M,pos:[Math.round(E*1e3)/1e3,Math.round(P*1e3)/1e3],rot:p})}}return r}const Wd=["north","south","east","west"];class Uc extends Error{}const Nc=Ic,xr=["tuya","link","sensor"];function am(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const In=n=>!!am(n),sE={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},rr=["oak","walnut","tile","stone","marble","carpet","paving","grass"],Va=.3;function Xu(n){const e=Array.isArray(n?.levels)?n.levels.filter(t=>t&&typeof t.id=="string"&&t.id):[];return e.length?e:[{id:"main",name:"Ground floor"}]}async function qu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await op();if(i)return i}const e=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",t=await fetch(`./plans/${e}.json`,{cache:"no-cache"});if(!t.ok)throw new Uc(`Plan "${e}" not found (HTTP ${t.status})`);try{return await t.json()}catch(i){throw new Uc(`Plan "${e}" is not valid JSON: ${i.message}`)}}async function oE(){return Yu(await qu())}function hn(n,e){if(!n)throw new Uc(e)}const kr=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function Yu(n){hn(n&&typeof n=="object","Plan must be a JSON object"),hn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const e=new Set,t=(y,b)=>{hn(typeof y=="string"&&y,`${b} is missing an "id"`),hn(!e.has(y),`Duplicate id "${y}"`),e.add(y)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=Xu(n).map(y=>{hn(!s.has(y.id),`Duplicate floor id "${y.id}"`),s.add(y.id);const b=Number.isFinite(y.wallHeight)&&y.wallHeight>0?y.wallHeight:i,B={id:y.id,name:y.name||y.id,wallHeight:b,elevation:o,wallColor:[y.wallColor,n.wallColor].find(k=>typeof k=="string"&&/^#[0-9a-f]{6}$/i.test(k))||null};return o+=b+Va,B}),a=r[0].id,l=(y,b)=>y.level==null?a:(hn(s.has(y.level),`${b} is on unknown floor "${y.level}"`),y.level),u=[],c=n.rooms.map(y=>{t(y.id,"A room"),hn(Array.isArray(y.rect)&&y.rect.length===4&&y.rect.every(Number.isFinite),`Room "${y.id}" needs "rect": [x, z, width, depth]`);const[b,B,k,V]=y.rect;return hn(k>0&&V>0,`Room "${y.id}" has an empty rect`),{id:y.id,partOf:y.partOf||null,name:y.name||y.id,x:b,z:B,w:k,d:V,floor:y.floor||"oak",level:l(y,`Room "${y.id}"`),hidden:y.hidden===!0,active:y.active!==!1,showHuman:y.showHuman!==!1,outdoor:y.outdoor===!0}}),h=new Map(c.filter(y=>!y.partOf).map(y=>[y.id,y]));for(const y of c){const b=y.partOf?h.get(y.partOf):y;hn(b,`Room "${y.id}" is part of unknown room "${y.partOf}"`),u.push({id:b.id,part:y.id,name:b.name,x:y.x,z:y.z,w:y.w,d:y.d,floor:y.partOf?b.floor:y.floor,level:b.level,active:b.active,outdoor:b.outdoor})}const d=[...h.values()].map(y=>{const b=u.filter(U=>U.id===y.id),B=Math.min(...b.map(U=>U.x)),k=Math.min(...b.map(U=>U.z)),V=Math.max(...b.map(U=>U.x+U.w)),W=Math.max(...b.map(U=>U.z+U.d));return{id:y.id,name:y.name,x:B,z:k,w:V-B,d:W-k,floor:y.floor,level:y.level,hidden:y.hidden,active:y.active,showHuman:y.showHuman}}),f=new Set(d.map(y=>y.id)),m=new Map(c.map(y=>[y.id,y.partOf||y.id])),_=new Map(d.map(y=>[y.id,y.level])),p=(n.openings||[]).map((y,b)=>(hn(kr(y.from)&&kr(y.to),`Opening #${b+1} needs "from" and "to" points`),hn(y.from[0]===y.to[0]||y.from[1]===y.to[1],`Opening #${b+1} must be axis-aligned`),{type:y.type||"door",from:y.from,to:y.to,sill:y.sill??.85,head:y.head??2.1,level:l(y,`Opening #${b+1}`)})),g=(n.lights||[]).map(y=>{const b={...y,room:m.get(y.room)??y.room};return t(b.id,"A light"),hn(f.has(b.room),`Light "${b.id}" refers to unknown room "${b.room}"`),hn(Ic.includes(b.type),`Light "${b.id}" has unknown type "${b.type}" (use ${Ic.join(", ")})`),hn(kr(b.pos),`Light "${b.id}" needs "pos": [x, z]`),{...b,name:b.name||b.id,rot:b.rot||0,capabilities:b.capabilities||[],level:_.get(b.room),...P(b)}}),E=new Set(g.map(y=>y.id));for(const y of g)hn(!y.poweredBy||E.has(y.poweredBy),`"${y.id}" is powered by unknown "${y.poweredBy}"`),hn(y.poweredBy!==y.id,`"${y.id}" cannot power itself`);function P(y){const b=Z0.includes(y.type),B=!!(y.link?.id||y.tuya?.deviceId),k=Q0.includes(y.type),V={plate:b,dumb:!b&&!k&&!B&&(!!y.poweredBy||Hd.includes(y.type)),device:Hd.includes(y.type),poweredBy:y.poweredBy||null};if(b){V.capabilities=[];const W=Vd(y.pos,u.filter(U=>U.id===y.room),p);W&&W.d<.6&&(V.pos=W.pos,V.rot=W.rot),V.y=y.y??im[y.type]}if(j0.includes(y.type)){const W=Vd(y.pos,u.filter(U=>U.id===y.room),p);W&&W.d<.6&&(V.pos=W.pos,V.rot=W.rot)}if((V.dumb||V.device)&&!k&&(V.capabilities=[]),k&&(V.cover=!0),y.type==="tv"&&(V.color=y.color||"#7fb0ff"),y.type==="washer"&&(V.color=y.color||"#9cc8ff"),y.type==="dryer"&&(V.color=y.color||"#ffb27a"),y.type==="bike"&&(V.color=y.color||"#5dff9a"),(y.type==="car"||y.type==="evCharger")&&(V.color=y.color||"#4dff9a"),y.type==="leak"&&(V.color="#3fa0ff"),y.type==="gas"&&(V.color="#ff3b2f"),y.type==="valve"&&(V.color=y.medium==="gas"?"#ffd24a":"#4dd2ff"),y.type==="siren"&&(V.color="#ff2020"),nm.includes(y.type)&&(V.safety=y.type),Gd[y.type]&&y.ySnap!==!1){const W=rm(y.pos,n.furniture||[],y.level);W&&(V.surface=W,V.y=Math.round((W.top+Gd[y.type](y))*1e3)/1e3)}return V}const M=(n.acs||[]).map(y=>{const b={...y,room:m.get(y.room)??y.room};t(b.id,"An AC"),hn(f.has(b.room),`AC "${b.id}" refers to unknown room "${b.room}"`),hn(kr(b.pos),`AC "${b.id}" needs "pos": [x, z]`),hn(Wd.includes(b.wall),`AC "${b.id}" needs "wall": one of ${Wd.join(", ")}`);const B=["thermostat","cassette","ducted","floor"].includes(b.type)?b.type:"ac",k=n.wallHeight??2.6,V={thermostat:1.5,cassette:k,ducted:k,floor:0,ac:2.2}[B];return{...b,name:b.name||b.id,type:B,y:b.y??V,min:b.min??16,max:b.max??30,level:_.get(b.room)}}),C=(n.scenes||[]).map(y=>(hn(typeof y.id=="string"&&y.id,'A scene is missing an "id"'),{id:y.id,name:y.name||y.id,icon:y.icon||"sun",lights:y.lights||{},acs:y.acs||{},toggle:y.toggle===!0,routine:y.routine||null})),L=(n.furniture||[]).map((y,b)=>{const B=l(y,`Furniture #${b+1}`),k=r.find(V=>V.id===B).wallHeight;return y.type==="stairs"&&y.height==null?{...y,level:B,height:k+Va}:{...y,level:B}}),H=y=>({minX:Math.min(...y.map(b=>b.x)),minZ:Math.min(...y.map(b=>b.z)),maxX:Math.max(...y.map(b=>b.x+b.w)),maxZ:Math.max(...y.map(b=>b.z+b.d))}),w=H(d);for(const y of r){const b=d.filter(B=>B.level===y.id);y.bounds=b.length?H(b):w}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,theme:typeof n.theme=="string"?n.theme:null,showWeather:n.showWeather!==!1,weatherFx:n.weatherFx!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:d,roomParts:u,openings:p,furniture:L,lights:g,acs:M,scenes:C,bounds:w}}const rE=!1,$d=new URLSearchParams(location.search),lm=$d.get("platform")||($d.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),$n=lm==="ios",ap=()=>!!Xt();function aE(){}function lE(){}const oi=window.house=window.house||{};async function cm(n,e={}){if(n==="command")return H0(e);if(n==="services.info")return{homeassistant:{connected:ap(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:W0(),errors:{}};if(n==="savePlan")return await Dc(e.config),{ok:!0};throw new Error("Not available in Home Assistant")}const Xd="house-control:state:v1",lp=["cool","heat","dry","fan","auto"],cp=["auto","low","medium","high","turbo"],um=["swing","l1","l2","l3","l4","l5","off"],wl=(n,e,t)=>Math.min(t,Math.max(e,n));function dm(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const up=n=>!n.plate&&!n.dumb&&!n.device,El=n=>up(n)&&!n.critical;function hm(n,e){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(e-2,27),idle:!1}}function fm(n){const e=new Set,t=new Map(n.lights.map(U=>[U.id,U])),i=new Map(n.acs.map(U=>[U.id,U])),s={lights:{},acs:{},scene:null};for(const U of n.lights)s.lights[U.id]=dm(U);for(const U of n.acs)s.acs[U.id]=hm(U,n.outdoorTemp);const o={};let r=!1;try{const U=JSON.parse(localStorage.getItem(Xd)||"null");for(const G of n.lights)G.type==="valve"&&!(U?.lights||{})[G.id]&&(s.lights[G.id].on=!0);if(U&&U.home===n.name){for(const[G,T]of Object.entries(U.lights||{}))s.lights[G]&&Object.assign(s.lights[G],T);for(const[G,T]of Object.entries(U.acs||{}))s.acs[G]&&Object.assign(s.acs[G],T);for(const[G,T]of Object.entries(U.features||{}))s.acs[G]&&(o[G]=T);s.scene=U.scene||null,r=!0}}catch{}for(const U of n.lights)em(U)&&Object.assign(s.lights[U.id],tm(U));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(Xd,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const u=n.lights.filter(U=>U.dumb&&U.poweredBy);function c(){for(const U of u)s.lights[U.id].on=!!s.lights[U.poweredBy]?.on}function h(U){c();for(const G of e)G(U);U.type!=="tick"&&(l(),V(),U.adopted||(s.lights,s.acs,s.scene,U.source??W.source,void 0))}const d={light:300,ac:900},f=new Map,m={light:2500,ac:6e3},_=new Map,p=U=>typeof U=="string"&&/^#[0-9a-f]{6}$/i.test(U)?[1,3,5].map(G=>parseInt(U.slice(G,G+2),16)):null,g=(U,G,T)=>{if(U===G)return!0;if(typeof U=="number"&&typeof G=="number")return Math.abs(U-G)<(T==="temp"?60:T==="target"?.5:.015);const O=p(U),S=p(G);return!!(O&&S&&O.every((I,R)=>Math.abs(I-S[R])<=8))};function E(U,G){const T=_.get(U)||{want:{},timer:0};Object.assign(T.want,G),clearTimeout(T.timer),T.timer=0,_.set(U,T)}function P(U,G){const T=_.get(G);T&&(clearTimeout(T.timer),T.timer=setTimeout(()=>{_.get(G)===T&&_.delete(G),W.onSettled?.(G)},m[U]))}function M(U,G){const T=_.get(U);if(!T)return G;const O={};for(const[S,I]of Object.entries(G))S in T.want?g(I,T.want[S],S)&&(delete T.want[S],O[S]=I):O[S]=I;return O}function C(U,G,T){if(!ap())return Promise.resolve();const O=U==="light"?s.lights[G]:s.acs[G],S=cm("command",{id:G,patch:T,state:{...O}});return Promise.race([S,new Promise(I=>setTimeout(I,2e4))])}function L(U,G,T,O){const S=f.get(G);if(S){S.pending={...S.pending,...T},S.before={...O,...S.before};return}const I={pending:null,before:null};f.set(G,I),H(U,G,T,O,I)}function H(U,G,T,O,S){const I=performance.now();C(U,G,T).catch(R=>w(U,G,T,O,S,R)).then(()=>setTimeout(()=>{if(!S.pending){f.delete(G),P(U,G);return}const[R,j]=[S.pending,S.before];S.pending=S.before=null,H(U,G,R,j,S)},Math.max(0,d[U]-(performance.now()-I))))}function w(U,G,T,O,S,I){const R=U==="light"?s.lights[G]:s.acs[G];let j=!1;for(const ae of I.detail?.failed||Object.keys(T))if(ae in T){if(S.pending&&ae in S.pending){S.before[ae]=O[ae];continue}R[ae]===T[ae]&&(R[ae]=O[ae],j=!0)}j&&h({type:U,id:G,reverted:!0}),W.onDeviceError?.(G,I.message)}function y(U,G){const T=t.get(U).capabilities,O={};return"on"in G&&(O.on=!!G.on),"brightness"in G&&T.includes("brightness")&&(O.brightness=wl(G.brightness,.05,1)),"temp"in G&&T.includes("temp")&&(O.temp=wl(G.temp,2200,6500),O.color=null),"color"in G&&T.includes("color")&&(O.color=G.color),"value"in G&&(O.value=Number.isFinite(G.value)?G.value:null),O}function b(U,G,{remote:T=!1}={}){const O=s.lights[U];if(!O)return!1;const S=y(U,G),I=Object.fromEntries(Object.entries(S).filter(([j,ae])=>O[j]!==ae));if(!T&&t.get(U).tuya?.sceneSwitch&&"on"in S&&(I.on=S.on),!Object.keys(I).length)return!1;const R=Object.fromEntries(Object.keys(I).map(j=>[j,O[j]]));return Object.assign(O,S),T||(E(U,I),L("light",U,I,R)),!0}function B(U,G,{remote:T=!1}={}){const O=s.acs[U],S=i.get(U);if(!O)return!1;const I={...G};"target"in I&&(I.target=wl(Math.round(I.target),S.min,S.max)),!T&&I.on===!0&&!O.on&&(I.idle=!1);const R=Object.fromEntries(Object.entries(I).filter(([Ie,J])=>O[Ie]!==J));if(!Object.keys(R).length)return!1;const j=Object.fromEntries(Object.keys(R).map(Ie=>[Ie,O[Ie]]));Object.assign(O,I);const{roomTemp:ae,idle:he,...Me}=R;return!T&&Object.keys(Me).length&&(E(U,Me),L("ac",U,Me,j)),!0}function k(U,G="lights"){const T=U[G]||{},O=Object.keys(G==="lights"?s.lights:s.acs),S=I=>G==="lights"?El(t.get(I))?T["*"]?.on:void 0:i.get(I)?.critical?void 0:T["*"]?.on;return O.filter(I=>(T[I]?.on??S(I))===!0)}function V(){const U=Object.entries(s.lights).filter(([T])=>up(t.get(T))).map(([,T])=>T),G=Object.entries(s.acs).filter(([,T])=>T.on);return{lightsOn:U.filter(T=>T.on).length,lightsTotal:U.length,acOn:G.length,acTarget:G.length?G[0][1].target:null,acMode:G.length?G[0][1].mode:null}}const W={state:s,config:n,restored:r,lightCfg:t,acCfg:i,summary:V,onDeviceError:null,source:null,acFeatures(U){return o[U]||{modes:lp,fans:cp,sleep:!0,eco:!0,swing:!0}},on(U){return e.add(U),()=>e.delete(U)},setLight(U,G){const T=t.get(U);if(T?.dumb&&T.poweredBy){"on"in G&&W.setLight(T.poweredBy,{on:G.on});return}if(T?.circuit&&!G.solo){let O=!1;const S={};for(const I of["on","brightness"])I in G&&(S[I]=G[I]);for(const I of t.values())I.circuit!==T.circuit||I.dumb||(O=b(I.id,I.id===U?G:S)||O);O&&(s.scene=null,h({type:"bulk"}));return}b(U,G)&&(s.scene=null,h({type:"light",id:U}))},toggleLight(U){W.setLight(U,{on:!s.lights[U].on})},setAllLights(U){let G=!1;for(const T of Object.keys(s.lights))El(t.get(T))&&(G=b(T,{on:U})||G);G&&(s.scene=null,h({type:"bulk"}))},setAC(U,G){B(U,G)&&h({type:"ac",id:U})},sceneActive(U){const G=n.scenes.find(T=>T.id===U);return G?.toggle?k(G).some(T=>s.lights[T]?.on):s.scene===U},applyScene(U){const G=n.scenes.find(T=>T.id===U);if(G){if(G.toggle&&W.sceneActive(U)){for(const T of k(G))b(T,{on:!1});for(const T of k(G,"acs"))B(T,{on:!1});s.scene===U&&(s.scene=null),h({type:"bulk"});return}for(const T of Object.keys(s.lights)){if(t.get(T).dumb)continue;const O={...El(t.get(T))?G.lights["*"]||{}:{},...G.lights[T]||{}};!("color"in O)&&"temp"in O&&(O.color=null),b(T,O)}for(const T of Object.keys(s.acs)){const O={...i.get(T).critical?{}:G.acs["*"]||{},...G.acs[T]||{}};Object.keys(O).length&&B(T,O)}s.scene=U,h({type:"bulk",scene:U})}},share(){s.lights,s.acs,s.scene},adopt(U){let G=!1;for(const[O,S]of Object.entries(U.lights||{}))G=b(O,S,{remote:!0})||G;for(const[O,S]of Object.entries(U.acs||{}))G=B(O,S,{remote:!0})||G;const T=U.scene??null;T!==s.scene&&(s.scene=T,G=!0),G&&h({type:"bulk",remote:!0,adopted:!0,source:U.source||null})},applyRemote(U){let G=!1;for(const[T,O]of Object.entries(U.lights||{}))G=b(T,M(T,O),{remote:!0})||G;for(const[T,O]of Object.entries(U.acs||{}))G=B(T,M(T,O),{remote:!0})||G;for(const[T,O]of Object.entries(U.features||{}))!s.acs[T]||JSON.stringify(o[T])===JSON.stringify(O)||(o[T]=O,G=!0);G&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let U=!1;for(const[G,T]of Object.entries(s.acs)){const O=i.get(G);if(O.tuya?.sensorId||O.sensor?.id||O.link?.id)continue;const S=Math.min(n.outdoorTemp-2,27),I=T.on&&T.mode!=="fan"?T.target:S,R=T.on?.2:.1,j=Math.abs(I-T.roomTemp)<=R?I:T.roomTemp+Math.sign(I-T.roomTemp)*R;j!==T.roomTemp&&(T.roomTemp=Math.round(j*10)/10,U=!0)}if(U){for(const G of e)G({type:"tick"});l()}},3e3),W}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ku="186",pm=0,qd=1,mm=2,dr=1,gm=2,ar=3,Ws=0,Yn=1,li=2,ki=0,hr=1,Wa=2,Yd=3,Kd=4,vm=5,Eo=100,_m=101,xm=102,ym=103,Mm=104,bm=200,Sm=201,wm=202,Em=203,dp=204,hp=205,Tm=206,Am=207,Cm=208,Rm=209,Pm=210,Lm=211,Dm=212,Im=213,Um=214,Oc=0,Fc=1,kc=2,yr=3,Bc=4,zc=5,Hc=6,Gc=7,fp=0,Nm=1,Om=2,Bi=0,Zu=1,Ju=2,ju=3,cl=4,Qu=5,ed=6,td=7,pp=300,$s=301,Lo=302,Tl=303,Al=304,ul=306,$a=1e3,ns=1001,Vc=1002,En=1003,Fm=1004,Br=1005,Mn=1006,Cl=1007,Hs=1008,ni=1009,mp=1010,gp=1011,Mr=1012,nd=1013,zi=1014,Ni=1015,Un=1016,id=1017,sd=1018,br=1020,vp=35902,_p=35899,xp=1021,yp=1022,yi=1023,as=1026,Gs=1027,Mp=1028,od=1029,Xs=1030,rd=1031,ad=1033,Ua=33776,Na=33777,Oa=33778,Fa=33779,Wc=35840,$c=35841,Xc=35842,qc=35843,Yc=36196,Kc=37492,Zc=37496,Jc=37488,jc=37489,Xa=37490,Qc=37491,eu=37808,tu=37809,nu=37810,iu=37811,su=37812,ou=37813,ru=37814,au=37815,lu=37816,cu=37817,uu=37818,du=37819,hu=37820,fu=37821,pu=36492,mu=36494,gu=36495,vu=36283,_u=36284,qa=36285,xu=36286,km=3200,yu=0,Bm=1,Ss="",rn="srgb",Ya="srgb-linear",Ka="linear",Vt="srgb",Rl=7680,zm=519,Hm=512,Gm=513,Vm=514,ld=515,Wm=516,$m=517,cd=518,Xm=519,bp=35044,Mu=35048,Zd="300 es",Oi=2e3,Sr=2001;function qm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ym(){const n=wr("canvas");return n.style.display="block",n}const Jd={};function Za(...n){const e="THREE."+n.shift();console.log(e,...n)}function Sp(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _t(...n){n=Sp(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ht(...n){n=Sp(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ro(...n){const e=n.join(" ");e in Jd||(Jd[e]=!0,_t(...n))}function Km(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const Zm={[Oc]:Fc,[kc]:Hc,[Bc]:Gc,[yr]:zc,[Fc]:Oc,[Hc]:kc,[Gc]:Bc,[zc]:yr};class Js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jd=1234567;const fr=Math.PI/180,Do=180/Math.PI;function is(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function ud(n,e){return(n%e+e)%e}function Jm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function jm(n,e,t){return n!==e?(t-n)/(e-n):0}function pr(n,e,t){return(1-t)*n+t*e}function Qm(n,e,t,i){return pr(n,e,1-Math.exp(-t*i))}function eg(n,e=1){return e-Math.abs(ud(n,e*2)-e)}function tg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ng(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ig(n,e){return n+Math.floor(Math.random()*(e-n+1))}function sg(n,e){return n+Math.random()*(e-n)}function og(n){return n*(.5-Math.random())}function rg(n){n!==void 0&&(jd=n);let e=jd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ag(n){return n*fr}function lg(n){return n*Do}function cg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ug(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hg(n,e,t,i,s){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),u=o((e+i)/2),c=r((e+i)/2),h=o((e-i)/2),d=r((e-i)/2),f=o((i-e)/2),m=r((i-e)/2);switch(s){case"XYX":n.set(a*c,l*h,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*f,a*u);break;case"YXY":n.set(l*f,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*f,a*c,a*u);break;default:_t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function $t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ls={DEG2RAD:fr,RAD2DEG:Do,generateUUID:is,clamp:Pt,euclideanModulo:ud,mapLinear:Jm,inverseLerp:jm,lerp:pr,damp:Qm,pingpong:eg,smoothstep:tg,smootherstep:ng,randInt:ig,randFloat:sg,randFloatSpread:og,seededRandom:rg,degToRad:ag,radToDeg:lg,isPowerOfTwo:cg,ceilPowerOfTwo:ug,floorPowerOfTwo:dg,setQuaternionFromProperEuler:hg,normalize:$t,denormalize:xi};class it{static{it.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class No{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],u=i[s+1],c=i[s+2],h=i[s+3],d=o[r+0],f=o[r+1],m=o[r+2],_=o[r+3];if(h!==_||l!==d||u!==f||c!==m){let p=l*d+u*f+c*m+h*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){const E=Math.acos(p),P=Math.sin(E);g=Math.sin(g*E)/P,a=Math.sin(a*E)/P,l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+_*a}else{l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+_*a;const E=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=E,u*=E,c*=E,h*=E}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,o,r){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],h=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return e[t]=a*m+c*h+l*f-u*d,e[t+1]=l*m+c*d+u*h-a*f,e[t+2]=u*m+c*f+a*d-l*h,e[t+3]=c*m-a*h-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),h=a(o/2),d=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"YXZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"ZXY":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"ZYX":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"YZX":this._x=d*c*h+u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h-d*f*m;break;case"XZY":this._x=d*c*h-u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h+d*f*m;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-u)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-u)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+r*a+s*u-o*l,this._y=s*c+r*l+o*a-i*u,this._z=o*c+r*u+i*l-s*a,this._w=r*c-i*a-s*l-o*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{static{K.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,u=2*(r*s-a*i),c=2*(a*t-o*s),h=2*(o*i-r*t);return this.x=t+l*u+r*h-a*c,this.y=i+l*c+a*u-o*h,this.z=s+l*h+o*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pl=new K,Qd=new No;class Tt{static{Tt.prototype.isMatrix3=!0}constructor(e,t,i,s,o,r,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u)}set(e,t,i,s,o,r,a,l,u){const c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],f=i[5],m=i[8],_=s[0],p=s[3],g=s[6],E=s[1],P=s[4],M=s[7],C=s[2],L=s[5],H=s[8];return o[0]=r*_+a*E+l*C,o[3]=r*p+a*P+l*L,o[6]=r*g+a*M+l*H,o[1]=u*_+c*E+h*C,o[4]=u*p+c*P+h*L,o[7]=u*g+c*M+h*H,o[2]=d*_+f*E+m*C,o[5]=d*p+f*P+m*L,o[8]=d*g+f*M+m*H,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*r*c-t*a*u-i*o*c+i*a*l+s*o*u-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*r-a*u,d=a*l-c*o,f=u*o-r*l,m=t*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(s*u-c*i)*_,e[2]=(a*i-s*r)*_,e[3]=d*_,e[4]=(c*t-s*l)*_,e[5]=(s*o-a*t)*_,e[6]=f*_,e[7]=(i*l-u*t)*_,e[8]=(r*t-i*o)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*r+u*a)+r+e,-s*u,s*l,-s*(-u*r+l*a)+a+t,0,0,1),this}scale(e,t){return Ro("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(e,t)),this}rotate(e){return Ro("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-e)),this}translate(e,t){return Ro("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ll=new Tt,eh=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){const n={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Vt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Vt&&(s.r=Po(s.r),s.g=Po(s.g),s.b=Po(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Ro("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Ro("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ya]:{primaries:e,whitePoint:i,transfer:Ka,toXYZ:eh,fromXYZ:th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:eh,fromXYZ:th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}const Bt=fg();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let eo;class pg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{eo===void 0&&(eo=wr("canvas")),eo.width=e.width,eo.height=e.height;const s=eo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ss(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ss(t[i]/255)*255):t[i]=ss(t[i]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mg=0;class dd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Dl(s[r].image)):o.push(Dl(s[r]))}else o=Dl(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function Dl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}let gg=0;const Il=new K;class Tn extends Js{constructor(e=Tn.DEFAULT_IMAGE,t=Tn.DEFAULT_MAPPING,i=ns,s=ns,o=Mn,r=Hs,a=yi,l=ni,u=Tn.DEFAULT_ANISOTROPY,c=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=is(),this.name="",this.source=new dd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $a:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $a:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=pp;Tn.DEFAULT_ANISOTROPY=1;class Zt{static{Zt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(u+1)/2,M=(f+1)/2,C=(g+1)/2,L=(c+d)/4,H=(h+_)/4,w=(m+p)/4;return P>M&&P>C?P<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(P),s=L/i,o=H/i):M>C?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=L/s,o=w/s):C<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),i=H/o,s=w/o),this.set(i,s,o,t),this}let E=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(d-c)*(d-c));return Math.abs(E)<.001&&(E=1),this.x=(p-m)/E,this.y=(h-_)/E,this.z=(d-c)/E,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vg extends Js{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},o=new Tn(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new dd(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends vg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class wp extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _g extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Jt{static{Jt.prototype.isMatrix4=!0}constructor(e,t,i,s,o,r,a,l,u,c,h,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,u,c,h,d,f,m,_,p)}set(e,t,i,s,o,r,a,l,u,c,h,d,f,m,_,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=u,g[6]=c,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/to.setFromMatrixColumn(e,0).length(),o=1/to.setFromMatrixColumn(e,1).length(),r=1/to.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){const d=r*c,f=r*h,m=a*c,_=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=f+m*u,t[5]=d-_*u,t[9]=-a*l,t[2]=_-d*u,t[6]=m+f*u,t[10]=r*l}else if(e.order==="YXZ"){const d=l*c,f=l*h,m=u*c,_=u*h;t[0]=d+_*a,t[4]=m*a-f,t[8]=r*u,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*c,f=l*h,m=u*c,_=u*h;t[0]=d-_*a,t[4]=-r*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*c,t[9]=_-d*a,t[2]=-r*u,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*c,f=r*h,m=a*c,_=a*h;t[0]=l*c,t[4]=m*u-f,t[8]=d*u+_,t[1]=l*h,t[5]=_*u+d,t[9]=f*u-m,t[2]=-u,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*u,m=a*l,_=a*u;t[0]=l*c,t[4]=_-d*h,t[8]=m*h+f,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-u*c,t[6]=f*h+m,t[10]=d-_*h}else if(e.order==="XZY"){const d=r*l,f=r*u,m=a*l,_=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=d*h+_,t[5]=r*c,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*c,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xg,e,yg)}lookAt(e,t,i){const s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ms.crossVectors(i,Qn),ms.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ms.crossVectors(i,Qn)),ms.normalize(),zr.crossVectors(Qn,ms),s[0]=ms.x,s[4]=zr.x,s[8]=Qn.x,s[1]=ms.y,s[5]=zr.y,s[9]=Qn.y,s[2]=ms.z,s[6]=zr.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],f=i[13],m=i[2],_=i[6],p=i[10],g=i[14],E=i[3],P=i[7],M=i[11],C=i[15],L=s[0],H=s[4],w=s[8],y=s[12],b=s[1],B=s[5],k=s[9],V=s[13],W=s[2],U=s[6],G=s[10],T=s[14],O=s[3],S=s[7],I=s[11],R=s[15];return o[0]=r*L+a*b+l*W+u*O,o[4]=r*H+a*B+l*U+u*S,o[8]=r*w+a*k+l*G+u*I,o[12]=r*y+a*V+l*T+u*R,o[1]=c*L+h*b+d*W+f*O,o[5]=c*H+h*B+d*U+f*S,o[9]=c*w+h*k+d*G+f*I,o[13]=c*y+h*V+d*T+f*R,o[2]=m*L+_*b+p*W+g*O,o[6]=m*H+_*B+p*U+g*S,o[10]=m*w+_*k+p*G+g*I,o[14]=m*y+_*V+p*T+g*R,o[3]=E*L+P*b+M*W+C*O,o[7]=E*H+P*B+M*U+C*S,o[11]=E*w+P*k+M*G+C*I,o[15]=E*y+P*V+M*T+C*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],f=e[14],m=e[3],_=e[7],p=e[11],g=e[15],E=l*f-u*d,P=a*f-u*h,M=a*d-l*h,C=r*f-u*c,L=r*d-l*c,H=r*h-a*c;return t*(_*E-p*P+g*M)-i*(m*E-p*C+g*L)+s*(m*P-_*C+g*H)-o*(m*M-_*L+p*H)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[1],r=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(r*c-a*u)-i*(o*c-a*l)+s*(o*u-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],f=e[11],m=e[12],_=e[13],p=e[14],g=e[15],E=t*a-i*r,P=t*l-s*r,M=t*u-o*r,C=i*l-s*a,L=i*u-o*a,H=s*u-o*l,w=c*_-h*m,y=c*p-d*m,b=c*g-f*m,B=h*p-d*_,k=h*g-f*_,V=d*g-f*p,W=E*V-P*k+M*B+C*b-L*y+H*w;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/W;return e[0]=(a*V-l*k+u*B)*U,e[1]=(s*k-i*V-o*B)*U,e[2]=(_*H-p*L+g*C)*U,e[3]=(d*L-h*H-f*C)*U,e[4]=(l*b-r*V-u*y)*U,e[5]=(t*V-s*b+o*y)*U,e[6]=(p*M-m*H-g*P)*U,e[7]=(c*H-d*M+f*P)*U,e[8]=(r*k-a*b+u*w)*U,e[9]=(i*b-t*k-o*w)*U,e[10]=(m*L-_*M+g*E)*U,e[11]=(h*M-c*L-f*E)*U,e[12]=(a*y-r*B-l*w)*U,e[13]=(t*B-i*y+s*w)*U,e[14]=(_*P-m*C-p*E)*U,e[15]=(c*C-h*P+d*E)*U,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,u=o*r,c=o*a;return this.set(u*r+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*r,0,u*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,u=o+o,c=r+r,h=a+a,d=o*u,f=o*c,m=o*h,_=r*c,p=r*h,g=a*h,E=l*u,P=l*c,M=l*h,C=i.x,L=i.y,H=i.z;return s[0]=(1-(_+g))*C,s[1]=(f+M)*C,s[2]=(m-P)*C,s[3]=0,s[4]=(f-M)*L,s[5]=(1-(d+g))*L,s[6]=(p+E)*L,s[7]=0,s[8]=(m+P)*H,s[9]=(p-E)*H,s[10]=(1-(d+_))*H,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let r=to.set(s[0],s[1],s[2]).length();const a=to.set(s[4],s[5],s[6]).length(),l=to.set(s[8],s[9],s[10]).length();o<0&&(r=-r),pi.copy(this);const u=1/r,c=1/a,h=1/l;return pi.elements[0]*=u,pi.elements[1]*=u,pi.elements[2]*=u,pi.elements[4]*=c,pi.elements[5]*=c,pi.elements[6]*=c,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),i.x=r,i.y=a,i.z=l,this}makePerspective(e,t,i,s,o,r,a=Oi,l=!1){const u=this.elements,c=2*o/(t-e),h=2*o/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let m,_;if(l)m=o/(r-o),_=r*o/(r-o);else if(a===Oi)m=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===Sr)m=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Oi,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let m,_;if(l)m=1/(r-o),_=r/(r-o);else if(a===Oi)m=-2/(r-o),_=-(r+o)/(r-o);else if(a===Sr)m=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const to=new K,pi=new Jt,xg=new K(0,0,0),yg=new K(1,1,1),ms=new K,zr=new K,Qn=new K,nh=new Jt,ih=new No;class ws{constructor(e=0,t=0,i=0,s=ws.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ih.setFromEuler(this),this.setFromQuaternion(ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ws.DEFAULT_ORDER="XYZ";let hd=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mg=0;const sh=new K,no=new No,qi=new Jt,Hr=new K,Vo=new K,bg=new K,Sg=new No,oh=new K(1,0,0),rh=new K(0,1,0),ah=new K(0,0,1),lh={type:"added"},wg={type:"removed"},io={type:"childadded",child:null},Ul={type:"childremoved",child:null};class un extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new K,t=new ws,i=new No,s=new K(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Tt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(rh,e)}rotateZ(e){return this.rotateOnAxis(ah,e)}translateOnAxis(e,t){return sh.copy(e).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(rh,e)}translateZ(e){return this.translateOnAxis(ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hr.copy(e):Hr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Vo,Hr,this.up):qi.lookAt(Hr,Vo,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),no.setFromRotationMatrix(qi),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lh),io.child=e,this.dispatchEvent(io),io.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wg),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lh),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Sg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*s,o[13]+=i-o[1]*t-o[5]*i-o[9]*s,o[14]+=s-o[2]*t-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];o(e.shapes,h)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),m=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}un.DEFAULT_UP=new K(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ft extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Eg={type:"move"};class Nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),g=this._getHandJoint(u,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,m=.005;u.inputState.pinching&&d>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Eg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Ol(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Bt.workingColorSpace){if(e=ud(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=Ol(r,o,e+1/3),this.g=Ol(r,o,e),this.b=Ol(r,o,e-1/3)}return Bt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function i(o){o!==void 0&&parseFloat(o)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){const i=Ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Po(e.r),this.g=Po(e.g),this.b=Po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Bt.workingToColorSpace(Rn.copy(this),e),Math.round(Pt(Rn.r*255,0,255))*65536+Math.round(Pt(Rn.g*255,0,255))*256+Math.round(Pt(Rn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(Rn.copy(this),t);const i=Rn.r,s=Rn.g,o=Rn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,u;const c=(a+r)/2;if(a===r)l=0,u=0;else{const h=r-a;switch(u=c<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=rn){Bt.workingToColorSpace(Rn.copy(this),e);const t=Rn.r,i=Rn.g,s=Rn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(Gr);const i=pr(gs.h,Gr.h,t),s=pr(gs.s,Gr.s,t),o=pr(gs.l,Gr.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new qe;qe.NAMES=Ep;class Tg extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ws,this.environmentIntensity=1,this.environmentRotation=new ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const mi=new K,Yi=new K,Fl=new K,Ki=new K,so=new K,oo=new K,ch=new K,kl=new K,Bl=new K,zl=new K,Hl=new Zt,Gl=new Zt,Vl=new Zt;class ci{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mi.subVectors(e,t),s.cross(mi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){mi.subVectors(s,t),Yi.subVectors(i,t),Fl.subVectors(e,t);const r=mi.dot(mi),a=mi.dot(Yi),l=mi.dot(Fl),u=Yi.dot(Yi),c=Yi.dot(Fl),h=r*u-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(u*l-a*c)*d,m=(r*c-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ki.x),l.addScaledVector(r,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return Hl.setScalar(0),Gl.setScalar(0),Vl.setScalar(0),Hl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,i),Vl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Hl,o.x),r.addScaledVector(Gl,o.y),r.addScaledVector(Vl,o.z),r}static isFrontFacing(e,t,i,s){return mi.subVectors(i,t),Yi.subVectors(e,t),mi.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),mi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return ci.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let r,a;so.subVectors(s,i),oo.subVectors(o,i),kl.subVectors(e,i);const l=so.dot(kl),u=oo.dot(kl);if(l<=0&&u<=0)return t.copy(i);Bl.subVectors(e,s);const c=so.dot(Bl),h=oo.dot(Bl);if(c>=0&&h<=c)return t.copy(s);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(i).addScaledVector(so,r);zl.subVectors(e,o);const f=so.dot(zl),m=oo.dot(zl);if(m>=0&&f<=m)return t.copy(o);const _=f*u-l*m;if(_<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(oo,a);const p=c*m-f*h;if(p<=0&&h-c>=0&&f-m>=0)return ch.subVectors(o,s),a=(h-c)/(h-c+(f-m)),t.copy(s).addScaledVector(ch,a);const g=1/(p+_+d);return r=_*g,a=d*g,t.copy(i).addScaledVector(so,r).addScaledVector(oo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class bi{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,gi):gi.fromBufferAttribute(o,r),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vr.copy(i.boundingBox)),Vr.applyMatrix4(e.matrixWorld),this.union(Vr)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wo),Wr.subVectors(this.max,Wo),ro.subVectors(e.a,Wo),ao.subVectors(e.b,Wo),lo.subVectors(e.c,Wo),vs.subVectors(ao,ro),_s.subVectors(lo,ao),Ds.subVectors(ro,lo);let t=[0,-vs.z,vs.y,0,-_s.z,_s.y,0,-Ds.z,Ds.y,vs.z,0,-vs.x,_s.z,0,-_s.x,Ds.z,0,-Ds.x,-vs.y,vs.x,0,-_s.y,_s.x,0,-Ds.y,Ds.x,0];return!Wl(t,ro,ao,lo,Wr)||(t=[1,0,0,0,1,0,0,0,1],!Wl(t,ro,ao,lo,Wr))?!1:($r.crossVectors(vs,_s),t=[$r.x,$r.y,$r.z],Wl(t,ro,ao,lo,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new K,new K,new K,new K,new K,new K,new K,new K],gi=new K,Vr=new bi,ro=new K,ao=new K,lo=new K,vs=new K,_s=new K,Ds=new K,Wo=new K,Wr=new K,$r=new K,Is=new K;function Wl(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Is.fromArray(n,o);const a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),u=t.dot(Is),c=i.dot(Is);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const fn=new K,Xr=new it;let Ag=0;class Hn extends Js{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bp,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array),o=$t(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Tp extends Hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ap extends Hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends Hn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Cg=new bi,$o=new K,$l=new K;class Oo{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Cg.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);const t=$o.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($o,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add($l)),this.expandByPoint($o.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Rg=0;const ri=new Jt,Xl=new un,co=new K,ei=new bi,Xo=new bi,yn=new K;class an extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qm(e)?Ap:Tp)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Tt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new kt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];ei.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(ei.min,Xo.min),ei.expandByPoint(yn),yn.addVectors(ei.max,Xo.max),ei.expandByPoint(yn)):(ei.expandByPoint(Xo.min),ei.expandByPoint(Xo.max))}ei.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)yn.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(yn));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)yn.fromBufferAttribute(a,u),l&&(co.fromBufferAttribute(e,u),yn.add(co)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new K,l[w]=new K;const u=new K,c=new K,h=new K,d=new it,f=new it,m=new it,_=new K,p=new K;function g(w,y,b){u.fromBufferAttribute(i,w),c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),d.fromBufferAttribute(o,w),f.fromBufferAttribute(o,y),m.fromBufferAttribute(o,b),c.sub(u),h.sub(u),f.sub(d),m.sub(d);const B=1/(f.x*m.y-m.x*f.y);isFinite(B)&&(_.copy(c).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(B),p.copy(h).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(B),a[w].add(_),a[y].add(_),a[b].add(_),l[w].add(p),l[y].add(p),l[b].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let w=0,y=E.length;w<y;++w){const b=E[w],B=b.start,k=b.count;for(let V=B,W=B+k;V<W;V+=3)g(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const P=new K,M=new K,C=new K,L=new K;function H(w){C.fromBufferAttribute(s,w),L.copy(C);const y=a[w];P.copy(y),P.sub(C.multiplyScalar(C.dot(y))).normalize(),M.crossVectors(L,y);const B=M.dot(l[w])<0?-1:1;r.setXYZW(w,P.x,P.y,P.z,B)}for(let w=0,y=E.length;w<y;++w){const b=E[w],B=b.start,k=b.count;for(let V=B,W=B+k;V<W;V+=3)H(e.getX(V+0)),H(e.getX(V+1)),H(e.getX(V+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new K,o=new K,r=new K,a=new K,l=new K,u=new K,c=new K,h=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,p),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let g=0;g<c;g++)d[m++]=u[f++]}return new Hn(d,c,h)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=e(l,i);t.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(t))}const o=e.morphAttributes;for(const u in o){const c=[],h=o[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let u=0,c=r.length;u<c;u++){const h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bp,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const On=new K;class Fi{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array),o=$t(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ql=new K,Pg=new K,Lg=new Tt;class bs{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ql.subVectors(i,t).cross(Pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(ql),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Lg.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Dg=0;class js extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=is(),this.name="",this.type="Material",this.blending=hr,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dp,this.blendDst=hp,this.blendEquation=Eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new it().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Es extends js{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let uo;const qo=new K,ho=new K,fo=new K,po=new it,Yo=new it,Rp=new Jt,qr=new K,Ko=new K,Yr=new K,uh=new it,Yl=new it,dh=new it;class qs extends un{constructor(e=new Es){if(super(),this.isSprite=!0,this.type="Sprite",uo===void 0){uo=new an;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cp(t,5);uo.setIndex([0,1,2,0,2,3]),uo.setAttribute("position",new Fi(i,3,0,!1)),uo.setAttribute("uv",new Fi(i,2,3,!1))}this.geometry=uo,this.material=e,this.center=new it(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ho.setFromMatrixScale(this.matrixWorld),Rp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ho.multiplyScalar(-fo.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;Kr(qr.set(-.5,-.5,0),fo,r,ho,s,o),Kr(Ko.set(.5,-.5,0),fo,r,ho,s,o),Kr(Yr.set(.5,.5,0),fo,r,ho,s,o),uh.set(0,0),Yl.set(1,0),dh.set(1,1);let a=e.ray.intersectTriangle(qr,Ko,Yr,!1,qo);if(a===null&&(Kr(Ko.set(-.5,.5,0),fo,r,ho,s,o),Yl.set(0,1),a=e.ray.intersectTriangle(qr,Yr,Ko,!1,qo),a===null))return;const l=e.ray.origin.distanceTo(qo);l<e.near||l>e.far||t.push({distance:l,point:qo.clone(),uv:ci.getInterpolation(qo,qr,Ko,Yr,uh,Yl,dh,new it),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Kr(n,e,t,i,s,o){po.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Yo.x=o*po.x-s*po.y,Yo.y=s*po.x+o*po.y):Yo.copy(po),n.copy(e),n.x+=Yo.x,n.y+=Yo.y,n.applyMatrix4(Rp)}const Ji=new K,Kl=new K,Zr=new K,Jr=new K;class fd{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Kl.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Kl);const o=e.distanceTo(t)*.5,r=-this.direction.dot(Zr),a=Jr.dot(this.direction),l=-Jr.dot(Zr),u=Jr.lengthSq(),c=Math.abs(1-r*r);let h,d,f,m;if(c>0)if(h=r*l-a,d=r*a-l,m=o*c,h>=0)if(d>=-m)if(d<=m){const _=1/c;h*=_,d*=_,f=h*(h+r*d+2*a)+d*(r*h+d+2*l)+u}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+u):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Kl).addScaledVector(Zr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),c>=0?(o=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(o=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,i,s,o){const r=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-r.x,d=e.y-r.y,f=e.z-r.z,m=t.x-r.x,_=t.y-r.y,p=t.z-r.z,g=i.x-r.x,E=i.y-r.y,P=i.z-r.z,M=Math.abs(l),C=Math.abs(u),L=Math.abs(c);let H,w,y,b,B,k,V,W,U,G,T,O;if(M>=C&&M>=L?(y=l,k=h,U=m,O=g,l>=0?(H=u,w=c,b=d,B=f,V=_,W=p,G=E,T=P):(H=c,w=u,b=f,B=d,V=p,W=_,G=P,T=E)):C>=L?(y=u,k=d,U=_,O=E,u>=0?(H=c,w=l,b=f,B=h,V=p,W=m,G=P,T=g):(H=l,w=c,b=h,B=f,V=m,W=p,G=g,T=P)):(y=c,k=f,U=p,O=P,c>=0?(H=l,w=u,b=h,B=d,V=m,W=_,G=g,T=E):(H=u,w=l,b=d,B=h,V=_,W=m,G=E,T=g)),y===0)return null;const S=H/y,I=w/y,R=1/y,j=b-S*k,ae=B-I*k,he=V-S*U,Me=W-I*U,Ie=G-S*O,J=T-I*O,ee=Ie*Me-J*he,we=j*J-ae*Ie,Ve=he*ae-Me*j;if(s){if(ee<0||we<0||Ve<0)return null}else if((ee<0||we<0||Ve<0)&&(ee>0||we>0||Ve>0))return null;const Ae=ee+we+Ve;if(Ae===0)return null;const ct=R*(ee*k+we*U+Ve*O);return(Ae>0?ct<0:ct>0)?null:this.at(ct/Ae,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ui extends js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hh=new Jt,Us=new fd,jr=new Oo,fh=new K,Qr=new K,ea=new K,ta=new K,Zl=new K,na=new K,ph=new K,ia=new K;class ut extends un{constructor(e=new an,t=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){na.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const c=a[l],h=o[l];c!==0&&(Zl.fromBufferAttribute(h,e),r?na.addScaledVector(Zl,c):na.addScaledVector(Zl.sub(t),c))}t.add(na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(o),Us.copy(e.ray).recast(e.near),!(jr.containsPoint(Us.origin)===!1&&(Us.intersectSphere(jr,fh)===null||Us.origin.distanceToSquared(fh)>(e.far-e.near)**2))&&(hh.copy(o).invert(),Us.copy(e.ray).applyMatrix4(hh),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,c=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=r[p.materialIndex],E=Math.max(p.start,f.start),P=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=E,C=P;M<C;M+=3){const L=a.getX(M),H=a.getX(M+1),w=a.getX(M+2);s=sa(this,g,e,i,u,c,h,L,H,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const E=a.getX(p),P=a.getX(p+1),M=a.getX(p+2);s=sa(this,r,e,i,u,c,h,E,P,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=r[p.materialIndex],E=Math.max(p.start,f.start),P=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=E,C=P;M<C;M+=3){const L=M,H=M+1,w=M+2;s=sa(this,g,e,i,u,c,h,L,H,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const E=p,P=p+1,M=p+2;s=sa(this,r,e,i,u,c,h,E,P,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Ig(n,e,t,i,s,o,r,a){let l;if(e.side===Yn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===Ws,a),l===null)return null;ia.copy(a),ia.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(ia);return u<t.near||u>t.far?null:{distance:u,point:ia.clone(),object:n}}function sa(n,e,t,i,s,o,r,a,l,u){n.getVertexPosition(a,Qr),n.getVertexPosition(l,ea),n.getVertexPosition(u,ta);const c=Ig(n,e,t,i,Qr,ea,ta,ph);if(c){const h=new K;ci.getBarycoord(ph,Qr,ea,ta,h),s&&(c.uv=ci.getInterpolatedAttribute(s,a,l,u,h,new it)),o&&(c.uv1=ci.getInterpolatedAttribute(o,a,l,u,h,new it)),r&&(c.normal=ci.getInterpolatedAttribute(r,a,l,u,h,new K),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new K,materialIndex:0};ci.getNormal(Qr,ea,ta,d.normal),c.face=d,c.barycoord=h}return c}class Ug extends Tn{constructor(e=null,t=1,i=1,s,o,r,a,l,u=En,c=En,h,d){super(null,r,a,l,u,c,s,o,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ns=new Oo,Ng=new it(.5,.5),oa=new K;class pd{constructor(e=new bs,t=new bs,i=new bs,s=new bs,o=new bs,r=new bs){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Oi,i=!1){const s=this.planes,o=e.elements,r=o[0],a=o[1],l=o[2],u=o[3],c=o[4],h=o[5],d=o[6],f=o[7],m=o[8],_=o[9],p=o[10],g=o[11],E=o[12],P=o[13],M=o[14],C=o[15];if(s[0].setComponents(u-r,f-c,g-m,C-E).normalize(),s[1].setComponents(u+r,f+c,g+m,C+E).normalize(),s[2].setComponents(u+a,f+h,g+_,C+P).normalize(),s[3].setComponents(u-a,f-h,g-_,C-P).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(u-l,f-d,g-p,C-M).normalize();else if(s[4].setComponents(u-l,f-d,g-p,C-M).normalize(),t===Oi)s[5].setComponents(u+l,f+d,g+p,C+M).normalize();else if(t===Sr)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);const t=Ng.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pp extends js{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ja=new K,ja=new K,mh=new Jt,Zo=new fd,ra=new Oo,Jl=new K,gh=new K;class Og extends un{constructor(e=new an,t=new Pp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,o=t.count;s<o;s++)Ja.fromBufferAttribute(t,s-1),ja.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ja.distanceTo(ja);e.setAttribute("lineDistance",new kt(i,1))}else _t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ra.radius+=o,e.ray.intersectsSphere(ra)===!1)return;mh.copy(s).invert(),Zo.copy(e.ray).applyMatrix4(mh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=u){const g=c.getX(_),E=c.getX(_+1),P=aa(this,e,Zo,l,g,E,_);P&&t.push(P)}if(this.isLineLoop){const _=c.getX(m-1),p=c.getX(f),g=aa(this,e,Zo,l,_,p,m-1);g&&t.push(g)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=u){const g=aa(this,e,Zo,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=aa(this,e,Zo,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function aa(n,e,t,i,s,o,r){const a=n.geometry.attributes.position;if(Ja.fromBufferAttribute(a,s),ja.fromBufferAttribute(a,o),t.distanceSqToSegment(Ja,ja,Jl,gh)>i)return;Jl.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Jl);if(!(u<e.near||u>e.far))return{distance:u,point:gh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const vh=new K,_h=new K;class Fg extends Og{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,o=t.count;s<o;s+=2)vh.fromBufferAttribute(t,s),_h.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+vh.distanceTo(_h);e.setAttribute("lineDistance",new kt(i,1))}else _t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lp extends Tn{constructor(e=[],t=$s,i,s,o,r,a,l,u,c){super(e,t,i,s,o,r,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Gi extends Tn{constructor(e,t,i,s,o,r,a,l,u){super(e,t,i,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Er extends Tn{constructor(e,t,i=zi,s,o,r,a=En,l=En,u,c=as,h=1){if(c!==as&&c!==Gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,o,r,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class kg extends Er{constructor(e,t=zi,i=$s,s,o,r=En,a=En,l,u=as){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,s,o,r,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Dp extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gn extends an{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],c=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,i,t,e,r,o,0),m("z","y","x",1,-1,i,t,-e,r,o,1),m("x","z","y",1,1,e,i,t,s,r,2),m("x","z","y",1,-1,e,i,-t,s,r,3),m("x","y","z",1,-1,e,t,i,s,o,4),m("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2));function m(_,p,g,E,P,M,C,L,H,w,y){const b=M/H,B=C/w,k=M/2,V=C/2,W=L/2,U=H+1,G=w+1;let T=0,O=0;const S=new K;for(let I=0;I<G;I++){const R=I*B-V;for(let j=0;j<U;j++){const ae=j*b-k;S[_]=ae*E,S[p]=R*P,S[g]=W,u.push(S.x,S.y,S.z),S[_]=0,S[p]=0,S[g]=L>0?1:-1,c.push(S.x,S.y,S.z),h.push(j/H),h.push(1-I/w),T+=1}}for(let I=0;I<w;I++)for(let R=0;R<H;R++){const j=d+R+U*I,ae=d+R+U*(I+1),he=d+(R+1)+U*(I+1),Me=d+(R+1)+U*I;l.push(j,ae,Me),l.push(ae,he,Me),O+=6}a.addGroup(f,O,y),f+=O,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class md extends an{constructor(e=1,t=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,d=t,f=2*h+d,m=i*2+o,_=s+1,p=new K,g=new K;for(let E=0;E<=m;E++){let P=0,M=0,C=0,L=0;if(E<=i){const y=E/i,b=y*Math.PI/2;M=-c-e*Math.cos(b),C=e*Math.sin(b),L=-e*Math.cos(b),P=y*h}else if(E<=i+o){const y=(E-i)/o;M=-c+y*t,C=e,L=0,P=h+y*d}else{const y=(E-i-o)/i,b=y*Math.PI/2;M=c+e*Math.sin(b),C=e*Math.cos(b),L=e*Math.sin(b),P=h+d+y*h}const H=Math.max(0,Math.min(1,P/f));let w=0;E===0?w=.5/s:E===m&&(w=-.5/s);for(let y=0;y<=s;y++){const b=y/s,B=b*Math.PI*2,k=Math.sin(B),V=Math.cos(B);g.x=-C*V,g.y=M,g.z=C*k,a.push(g.x,g.y,g.z),p.set(-C*V,L,C*k),p.normalize(),l.push(p.x,p.y,p.z),u.push(b+w,H)}if(E>0){const y=(E-1)*_;for(let b=0;b<s;b++){const B=y+b,k=y+b+1,V=E*_+b,W=E*_+b+1;r.push(B,k,V),r.push(k,W,V)}}}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new md(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class dl extends an{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],r=[],a=[],l=[],u=new K,c=new it;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=i+h/t*s;u.x=e*Math.cos(f),u.y=e*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wn extends an{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const c=[],h=[],d=[],f=[];let m=0;const _=[],p=i/2;let g=0;E(),r===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(c),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(f,2));function E(){const M=new K,C=new K;let L=0;const H=(t-e)/i;for(let w=0;w<=o;w++){const y=[],b=w/o,B=b*(t-e)+e;for(let k=0;k<=s;k++){const V=k/s,W=V*l+a,U=Math.sin(W),G=Math.cos(W);C.x=B*U,C.y=-b*i+p,C.z=B*G,h.push(C.x,C.y,C.z),M.set(U,H,G).normalize(),d.push(M.x,M.y,M.z),f.push(V,1-b),y.push(m++)}_.push(y)}for(let w=0;w<s;w++)for(let y=0;y<o;y++){const b=_[y][w],B=_[y+1][w],k=_[y+1][w+1],V=_[y][w+1];(e>0||y!==0)&&(c.push(b,B,V),L+=3),(t>0||y!==o-1)&&(c.push(B,k,V),L+=3)}u.addGroup(g,L,0),g+=L}function P(M){const C=m,L=new it,H=new K;let w=0;const y=M===!0?e:t,b=M===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),m++;const B=m;for(let k=0;k<=s;k++){const W=k/s*l+a,U=Math.cos(W),G=Math.sin(W);H.x=y*G,H.y=p*b,H.z=y*U,h.push(H.x,H.y,H.z),d.push(0,b,0),L.x=U*.5+.5,L.y=G*.5*b+.5,f.push(L.x,L.y),m++}for(let k=0;k<s;k++){const V=C+k,W=B+k;M===!0?c.push(W,W+1,V):c.push(W+1,W,V),w+=3}u.addGroup(g,w,M===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hl extends an{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const o=[],r=[];a(s),u(i),c(),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(o.slice(),3)),this.setAttribute("uv",new kt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const P=new K,M=new K,C=new K;for(let L=0;L<t.length;L+=3)f(t[L+0],P),f(t[L+1],M),f(t[L+2],C),l(P,M,C,E)}function l(E,P,M,C){const L=C+1,H=[];for(let w=0;w<=L;w++){H[w]=[];const y=E.clone().lerp(M,w/L),b=P.clone().lerp(M,w/L),B=L-w;for(let k=0;k<=B;k++)k===0&&w===L?H[w][k]=y:H[w][k]=y.clone().lerp(b,k/B)}for(let w=0;w<L;w++)for(let y=0;y<2*(L-w)-1;y++){const b=Math.floor(y/2);y%2===0?(d(H[w][b+1]),d(H[w+1][b]),d(H[w][b])):(d(H[w][b+1]),d(H[w+1][b+1]),d(H[w+1][b]))}}function u(E){const P=new K;for(let M=0;M<o.length;M+=3)P.x=o[M+0],P.y=o[M+1],P.z=o[M+2],P.normalize().multiplyScalar(E),o[M+0]=P.x,o[M+1]=P.y,o[M+2]=P.z}function c(){const E=new K;for(let P=0;P<o.length;P+=3){E.x=o[P+0],E.y=o[P+1],E.z=o[P+2];const M=p(E)/2/Math.PI+.5,C=g(E)/Math.PI+.5;r.push(M,1-C)}m(),h()}function h(){for(let E=0;E<r.length;E+=6){const P=r[E+0],M=r[E+2],C=r[E+4],L=Math.max(P,M,C),H=Math.min(P,M,C);L>.9&&H<.1&&(P<.2&&(r[E+0]+=1),M<.2&&(r[E+2]+=1),C<.2&&(r[E+4]+=1))}}function d(E){o.push(E.x,E.y,E.z)}function f(E,P){const M=E*3;P.x=e[M+0],P.y=e[M+1],P.z=e[M+2]}function m(){const E=new K,P=new K,M=new K,C=new K,L=new it,H=new it,w=new it;for(let y=0,b=0;y<o.length;y+=9,b+=6){E.set(o[y+0],o[y+1],o[y+2]),P.set(o[y+3],o[y+4],o[y+5]),M.set(o[y+6],o[y+7],o[y+8]),L.set(r[b+0],r[b+1]),H.set(r[b+2],r[b+3]),w.set(r[b+4],r[b+5]),C.copy(E).add(P).add(M).divideScalar(3);const B=p(C);_(L,b+0,E,B),_(H,b+2,P,B),_(w,b+4,M,B)}}function _(E,P,M,C){C<0&&E.x===1&&(r[P]=E.x-1),M.x===0&&M.z===0&&(r[P]=C/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function g(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.vertices,e.indices,e.radius,e.detail)}}class gd extends hl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gd(e.radius,e.detail)}}class vd extends hl{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vd(e.radius,e.detail)}}class Hi extends an{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,h=e/a,d=t/l,f=[],m=[],_=[],p=[];for(let g=0;g<c;g++){const E=g*d-r;for(let P=0;P<u;P++){const M=P*h-o;m.push(M,-E,0),_.push(0,0,1),p.push(P/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let E=0;E<a;E++){const P=E+u*g,M=E+u*(g+1),C=E+1+u*(g+1),L=E+1+u*g;f.push(P,M,L),f.push(M,C,L)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.width,e.height,e.widthSegments,e.heightSegments)}}class _d extends an{constructor(e=.5,t=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let h=e;const d=(t-e)/s,f=new K,m=new it;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const g=o+p/i*r;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),u.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,c.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){const p=_*(i+1);for(let g=0;g<i;g++){const E=g+p,P=E,M=E+i+1,C=E+i+2,L=E+1;a.push(P,M,L),a.push(M,C,L)}}this.setIndex(a),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _d(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ii extends an{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let u=0;const c=[],h=new K,d=new K,f=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){const E=[],P=g/i,M=r+P*a,C=e*Math.cos(M),L=Math.sqrt(e*e-C*C);let H=0;g===0&&r===0?H=.5/t:g===i&&l===Math.PI&&(H=-.5/t);for(let w=0;w<=t;w++){const y=w/t,b=s+y*o;h.x=-L*Math.cos(b),h.y=C,h.z=L*Math.sin(b),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(y+H,1-P),E.push(u++)}c.push(E)}for(let g=0;g<i;g++)for(let E=0;E<t;E++){const P=c[g][E+1],M=c[g][E],C=c[g+1][E],L=c[g+1][E+1];(g!==0||r>0)&&f.push(P,M,L),(g!==i-1||l<Math.PI)&&f.push(M,C,L)}this.setIndex(f),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vi extends an{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],h=[],d=new K,f=new K,m=new K;for(let _=0;_<=i;_++){const p=r+_/i*a;for(let g=0;g<=s;g++){const E=g/s*o;f.x=(e+t*Math.cos(p))*Math.cos(E),f.y=(e+t*Math.cos(p))*Math.sin(E),f.z=t*Math.sin(p),u.push(f.x,f.y,f.z),d.x=e*Math.cos(E),d.y=e*Math.sin(E),m.subVectors(f,d).normalize(),c.push(m.x,m.y,m.z),h.push(g/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const g=(s+1)*_+p-1,E=(s+1)*(_-1)+p-1,P=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(g,E,M),l.push(E,P,M)}this.setIndex(l),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Bg extends an{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,s=new K,o=new K;if(e.index!==null){const r=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const h=l[u],d=h.start,f=h.count;for(let m=d,_=d+f;m<_;m+=3)for(let p=0;p<3;p++){const g=a.getX(m+p),E=a.getX(m+(p+1)%3);s.fromBufferAttribute(r,g),o.fromBufferAttribute(r,E),xh(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}}else{const r=e.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,h=3*a+(u+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,h),xh(s,o,i)===!0&&(t.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z))}}this.setAttribute("position",new kt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function xh(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}function Io(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(yh(s))s.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(yh(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();e[t][i]=o}else e[t][i]=s.slice();else e[t][i]=s}}return e}function kn(n){const e={};for(let t=0;t<n.length;t++){const i=Io(n[t]);for(const s in i)e[s]=i[s]}return e}function yh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ip(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}const Ys={clone:Io,merge:kn};var Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Io(e.uniforms),this.uniformsGroups=zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new it().fromArray(s.value);break;case"v3":this.uniforms[i].value=new K().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Up extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class di extends js{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yu,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vg extends js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wg extends js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Mh(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Mh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Mh(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class $g{constructor(e,t,i){const s=this;let o=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,o===!1&&s.onStart!==void 0&&s.onStart(c,r,a),o=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){const h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){const f=u[h],m=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Xg=new $g;class xd{constructor(e){this.manager=e!==void 0?e:Xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}xd.DEFAULT_MATERIAL_NAME="__DEFAULT";const mo=new WeakMap;class qg extends xd{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=jl.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0);else{let h=mo.get(r);h===void 0&&(h=[],mo.set(r,h)),h.push({onLoad:t,onError:s})}return r}const a=wr("img");function l(){c(),t&&t(this);const h=mo.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}mo.delete(this),o.manager.itemEnd(e)}function u(h){c(),s&&s(h),jl.remove(`image:${e}`);const d=mo.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(h)}mo.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jl.add(`image:${e}`,a),o.manager.itemStart(e),a.src=e,a}}class Yg extends xd{constructor(e){super(e)}load(e,t,i,s){const o=new Tn,r=new qg(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},i,s),o}}class fl extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Kg extends fl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ql=new Jt,bh=new K,Sh=new K;class yd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pd,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(bh),Sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ql,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,u=s?s.y/o.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const la=new K,ca=new No,Ai=new K;let Np=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(la,ca,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const xs=new K,wh=new it,Eh=new it;class Xn extends Np{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Do*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Eh),t.subVectors(Eh,wh)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Zg extends yd{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Do*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=e.distance||t.far;(i!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Op extends fl{constructor(e,t,i=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Zg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Jg extends yd{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}}class pl extends fl{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ml extends Np{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class jg extends yd{constructor(){super(new ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Th extends fl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new jg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Qg extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const go=-90,vo=1;class ev extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xn(go,vo,e,t);s.layers=this.layers,this.add(s);const o=new Xn(go,vo,e,t);o.layers=this.layers,this.add(o);const r=new Xn(go,vo,e,t);r.layers=this.layers,this.add(r);const a=new Xn(go,vo,e,t);a.layers=this.layers,this.add(a);const l=new Xn(go,vo,e,t);l.layers=this.layers,this.add(l);const u=new Xn(go,vo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(const u of t)this.remove(u);if(e===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class tv extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class nv{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=iv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function iv(){this._document.hidden===!1&&this.reset()}class bu extends Cp{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Ah=new Jt;class sv{constructor(e,t,i=0,s=1/0){this.ray=new fd(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new hd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ah),this}intersectObject(e,t=!0,i=[]){return Su(e,this,i,t),i.sort(Ch),i}intersectObjects(e,t=!0,i=[]){for(let s=0,o=e.length;s<o;s++)Su(e[s],this,i,t);return i.sort(Ch),i}}function Ch(n,e){return n.distance-e.distance}function Su(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Su(o[r],e,t,!0)}}class Fp{static{Fp.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=s,this}}const Rh=new K,ua=new K,_o=new K,xo=new K,ec=new K,ov=new K,rv=new K;class av{constructor(e=new K,t=new K){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Rh.subVectors(e,this.start),ua.subVectors(this.end,this.start);const i=ua.dot(ua);if(i===0)return 0;let o=ua.dot(Rh)/i;return t&&(o=Pt(o,0,1)),o}closestPointToPoint(e,t,i){const s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=ov,i=rv){const s=10000000000000001e-32;let o,r;const a=this.start,l=e.start,u=this.end,c=e.end;_o.subVectors(u,a),xo.subVectors(c,l),ec.subVectors(a,l);const h=_o.dot(_o),d=xo.dot(xo),f=xo.dot(ec);if(h<=s&&d<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(h<=s)o=0,r=f/d,r=Pt(r,0,1);else{const m=_o.dot(ec);if(d<=s)r=0,o=Pt(-m/h,0,1);else{const _=_o.dot(xo),p=h*d-_*_;p!==0?o=Pt((_*f-m*d)/p,0,1):o=0,r=(_*o+f)/d,r<0?(r=0,o=Pt(-m/h,0,1)):r>1&&(r=1,o=Pt((_-m)/h,0,1))}}return t.copy(a).addScaledVector(_o,o),i.copy(l).addScaledVector(xo,r),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Ph(n,e,t,i){const s=lv(i);switch(t){case xp:return n*e;case Mp:return n*e/s.components*s.byteLength;case od:return n*e/s.components*s.byteLength;case Xs:return n*e*2/s.components*s.byteLength;case rd:return n*e*2/s.components*s.byteLength;case yp:return n*e*3/s.components*s.byteLength;case yi:return n*e*4/s.components*s.byteLength;case ad:return n*e*4/s.components*s.byteLength;case Ua:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:case qc:return Math.max(n,16)*Math.max(e,8)/4;case Wc:case Xc:return Math.max(n,8)*Math.max(e,8)/2;case Yc:case Kc:case Jc:case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zc:case Xa:case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case iu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case su:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ou:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ru:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case au:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case du:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pu:case mu:case gu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vu:case _u:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qa:case xu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lv(n){switch(n){case ni:case mp:return{byteLength:1,components:1};case Mr:case gp:case Un:return{byteLength:2,components:1};case id:case sd:return{byteLength:2,components:4};case zi:case nd:case Ni:return{byteLength:4,components:1};case vp:case _p:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ku}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ku);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kp(){let n=null,e=!1,t=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),t(o,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function cv(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var uv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dv=`#ifdef USE_ALPHAHASH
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
#endif`,hv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gv=`#ifdef USE_AOMAP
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
#endif`,vv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_v=`#ifdef USE_BATCHING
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
#endif`,xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sv=`#ifdef USE_IRIDESCENCE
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
#endif`,wv=`#ifdef USE_BUMPMAP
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
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Iv=`#define PI 3.141592653589793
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
} // validated`,Uv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Wv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jv=`#ifdef USE_GRADIENTMAP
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
}`,jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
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
#endif`,l1=`uniform sampler2D dfgLUT;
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
}`,c1=`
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#if defined( USE_POINTS_UV )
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
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I1=`#ifdef USE_NORMALMAP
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
#endif`,U1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K1=`float getShadowMask() {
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
}`,Z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,__=`#define DISTANCE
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
}`,x_=`#define DISTANCE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`uniform float scale;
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
}`,S_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,R_=`#define MATCAP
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
}`,P_=`#define NORMAL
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
}`,L_=`#define NORMAL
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
}`,D_=`#define PHONG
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
}`,I_=`#define PHONG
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
}`,U_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
}`,O_=`#define TOON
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
}`,F_=`#define TOON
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
}`,k_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,H_=`uniform vec3 color;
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
}`,G_=`uniform float rotation;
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
}`,V_=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:uv,alphahash_pars_fragment:dv,alphamap_fragment:hv,alphamap_pars_fragment:fv,alphatest_fragment:pv,alphatest_pars_fragment:mv,aomap_fragment:gv,aomap_pars_fragment:vv,batching_pars_vertex:_v,batching_vertex:xv,begin_vertex:yv,beginnormal_vertex:Mv,bsdfs:bv,iridescence_fragment:Sv,bumpmap_pars_fragment:wv,clipping_planes_fragment:Ev,clipping_planes_pars_fragment:Tv,clipping_planes_pars_vertex:Av,clipping_planes_vertex:Cv,color_fragment:Rv,color_pars_fragment:Pv,color_pars_vertex:Lv,color_vertex:Dv,common:Iv,cube_uv_reflection_fragment:Uv,defaultnormal_vertex:Nv,displacementmap_pars_vertex:Ov,displacementmap_vertex:Fv,emissivemap_fragment:kv,emissivemap_pars_fragment:Bv,colorspace_fragment:zv,colorspace_pars_fragment:Hv,envmap_fragment:Gv,envmap_common_pars_fragment:Vv,envmap_pars_fragment:Wv,envmap_pars_vertex:$v,envmap_physical_pars_fragment:n1,envmap_vertex:Xv,fog_vertex:qv,fog_pars_vertex:Yv,fog_fragment:Kv,fog_pars_fragment:Zv,gradientmap_pars_fragment:Jv,lightmap_pars_fragment:jv,lights_lambert_fragment:Qv,lights_lambert_pars_fragment:e1,lights_pars_begin:t1,lights_toon_fragment:i1,lights_toon_pars_fragment:s1,lights_phong_fragment:o1,lights_phong_pars_fragment:r1,lights_physical_fragment:a1,lights_physical_pars_fragment:l1,lights_fragment_begin:c1,lights_fragment_maps:u1,lights_fragment_end:d1,lightprobes_pars_fragment:h1,logdepthbuf_fragment:f1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:v1,map_pars_fragment:_1,map_particle_fragment:x1,map_particle_pars_fragment:y1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:b1,morphinstance_vertex:S1,morphcolor_vertex:w1,morphnormal_vertex:E1,morphtarget_pars_vertex:T1,morphtarget_vertex:A1,normal_fragment_begin:C1,normal_fragment_maps:R1,normal_pars_fragment:P1,normal_pars_vertex:L1,normal_vertex:D1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:U1,clearcoat_normal_fragment_maps:N1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:F1,opaque_fragment:k1,packing:B1,premultiplied_alpha_fragment:z1,project_vertex:H1,dithering_fragment:G1,dithering_pars_fragment:V1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:q1,shadowmap_vertex:Y1,shadowmask_pars_fragment:K1,skinbase_vertex:Z1,skinning_pars_vertex:J1,skinning_vertex:j1,skinnormal_vertex:Q1,specularmap_fragment:e_,specularmap_pars_fragment:t_,tonemapping_fragment:n_,tonemapping_pars_fragment:i_,transmission_fragment:s_,transmission_pars_fragment:o_,uv_pars_fragment:r_,uv_pars_vertex:a_,uv_vertex:l_,worldpos_vertex:c_,background_vert:u_,background_frag:d_,backgroundCube_vert:h_,backgroundCube_frag:f_,cube_vert:p_,cube_frag:m_,depth_vert:g_,depth_frag:v_,distance_vert:__,distance_frag:x_,equirect_vert:y_,equirect_frag:M_,linedashed_vert:b_,linedashed_frag:S_,meshbasic_vert:w_,meshbasic_frag:E_,meshlambert_vert:T_,meshlambert_frag:A_,meshmatcap_vert:C_,meshmatcap_frag:R_,meshnormal_vert:P_,meshnormal_frag:L_,meshphong_vert:D_,meshphong_frag:I_,meshphysical_vert:U_,meshphysical_frag:N_,meshtoon_vert:O_,meshtoon_frag:F_,points_vert:k_,points_frag:B_,shadow_vert:z_,shadow_frag:H_,sprite_vert:G_,sprite_frag:V_},He={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new K},probesMax:{value:new K},probesResolution:{value:new K}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},qn={basic:{uniforms:kn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:kn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:kn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:kn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:kn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new qe(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:kn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:kn([He.points,He.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:kn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:kn([He.common,He.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:kn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:kn([He.sprite,He.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:kn([He.common,He.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:kn([He.lights,He.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};qn.physical={uniforms:kn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const da={r:0,b:0,g:0},W_=new Jt,Bp=new Tt;Bp.set(-1,0,0,0,1,0,0,0,1);function $_(n,e,t,i,s,o){const r=new qe(0);let a=s===!0?0:1,l,u,c=null,h=0,d=null;function f(E){let P=E.isScene===!0?E.background:null;if(P&&P.isTexture){const M=E.backgroundBlurriness>0;P=e.get(P,M)}return P}function m(E){let P=!1;const M=f(E);M===null?p(r,a):M&&M.isColor&&(p(M,1),P=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,P){const M=f(P);M&&(M.isCubeTexture||M.mapping===ul)?(u===void 0&&(u=new ut(new Gn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Io(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,L,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Bp),u.material.toneMapped=Bt.getTransfer(M.colorSpace)!==Vt,(c!==M||h!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=M,h=M.version,d=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ut(new Hi(2,2),new pn({name:"BackgroundMaterial",uniforms:Io(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=Bt.getTransfer(M.colorSpace)!==Vt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,P){E.getRGB(da,Ip(n)),t.buffers.color.setClear(da.r,da.g,da.b,P,o)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(E,P=1){r.set(E),a=P,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,p(r,a)},render:m,addToRenderList:_,dispose:g}}function X_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(B,k,V,W,U){let G=!1;const T=h(B,W,V,k);o!==T&&(o=T,u(o.object)),G=f(B,W,V,U),G&&m(B,W,V,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,M(B,k,V,W),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function u(B){return n.bindVertexArray(B)}function c(B){return n.deleteVertexArray(B)}function h(B,k,V,W){const U=W.wireframe===!0;let G=i[k.id];G===void 0&&(G={},i[k.id]=G);const T=B.isInstancedMesh===!0?B.id:0;let O=G[T];O===void 0&&(O={},G[T]=O);let S=O[V.id];S===void 0&&(S={},O[V.id]=S);let I=S[U];return I===void 0&&(I=d(l()),S[U]=I),I}function d(B){const k=[],V=[],W=[];for(let U=0;U<t;U++)k[U]=0,V[U]=0,W[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:W,object:B,attributes:{},index:null}}function f(B,k,V,W){const U=o.attributes,G=k.attributes;let T=0;const O=V.getAttributes();for(const S in O)if(O[S].location>=0){const R=U[S];let j=G[S];if(j===void 0&&(S==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),S==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),R===void 0||R.attribute!==j||j&&R.data!==j.data)return!0;T++}return o.attributesNum!==T||o.index!==W}function m(B,k,V,W){const U={},G=k.attributes;let T=0;const O=V.getAttributes();for(const S in O)if(O[S].location>=0){let R=G[S];R===void 0&&(S==="instanceMatrix"&&B.instanceMatrix&&(R=B.instanceMatrix),S==="instanceColor"&&B.instanceColor&&(R=B.instanceColor));const j={};j.attribute=R,R&&R.data&&(j.data=R.data),U[S]=j,T++}o.attributes=U,o.attributesNum=T,o.index=W}function _(){const B=o.newAttributes;for(let k=0,V=B.length;k<V;k++)B[k]=0}function p(B){g(B,0)}function g(B,k){const V=o.newAttributes,W=o.enabledAttributes,U=o.attributeDivisors;V[B]=1,W[B]===0&&(n.enableVertexAttribArray(B),W[B]=1),U[B]!==k&&(n.vertexAttribDivisor(B,k),U[B]=k)}function E(){const B=o.newAttributes,k=o.enabledAttributes;for(let V=0,W=k.length;V<W;V++)k[V]!==B[V]&&(n.disableVertexAttribArray(V),k[V]=0)}function P(B,k,V,W,U,G,T){T===!0?n.vertexAttribIPointer(B,k,V,U,G):n.vertexAttribPointer(B,k,V,W,U,G)}function M(B,k,V,W){_();const U=W.attributes,G=V.getAttributes(),T=k.defaultAttributeValues;for(const O in G){const S=G[O];if(S.location>=0){let I=U[O];if(I===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(I=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(I=B.instanceColor)),I!==void 0){const R=I.normalized,j=I.itemSize,ae=e.get(I);if(ae===void 0)continue;const he=ae.buffer,Me=ae.type,Ie=ae.bytesPerElement,J=Me===n.INT||Me===n.UNSIGNED_INT||I.gpuType===nd;if(I.isInterleavedBufferAttribute){const ee=I.data,we=ee.stride,Ve=I.offset;if(ee.isInstancedInterleavedBuffer){for(let Ae=0;Ae<S.locationSize;Ae++)g(S.location+Ae,ee.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ae=0;Ae<S.locationSize;Ae++)p(S.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,he);for(let Ae=0;Ae<S.locationSize;Ae++)P(S.location+Ae,j/S.locationSize,Me,R,we*Ie,(Ve+j/S.locationSize*Ae)*Ie,J)}else{if(I.isInstancedBufferAttribute){for(let ee=0;ee<S.locationSize;ee++)g(S.location+ee,I.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ee=0;ee<S.locationSize;ee++)p(S.location+ee);n.bindBuffer(n.ARRAY_BUFFER,he);for(let ee=0;ee<S.locationSize;ee++)P(S.location+ee,j/S.locationSize,Me,R,j*Ie,j/S.locationSize*ee*Ie,J)}}else if(T!==void 0){const R=T[O];if(R!==void 0)switch(R.length){case 2:n.vertexAttrib2fv(S.location,R);break;case 3:n.vertexAttrib3fv(S.location,R);break;case 4:n.vertexAttrib4fv(S.location,R);break;default:n.vertexAttrib1fv(S.location,R)}}}}E()}function C(){y();for(const B in i){const k=i[B];for(const V in k){const W=k[V];for(const U in W){const G=W[U];for(const T in G)c(G[T].object),delete G[T];delete W[U]}}delete i[B]}}function L(B){if(i[B.id]===void 0)return;const k=i[B.id];for(const V in k){const W=k[V];for(const U in W){const G=W[U];for(const T in G)c(G[T].object),delete G[T];delete W[U]}}delete i[B.id]}function H(B){for(const k in i){const V=i[k];for(const W in V){const U=V[W];if(U[B.id]===void 0)continue;const G=U[B.id];for(const T in G)c(G[T].object),delete G[T];delete U[B.id]}}}function w(B){for(const k in i){const V=i[k],W=B.isInstancedMesh===!0?B.id:0,U=V[W];if(U!==void 0){for(const G in U){const T=U[G];for(const O in T)c(T[O].object),delete T[O];delete U[G]}delete V[W],Object.keys(V).length===0&&delete i[k]}}}function y(){b(),r=!0,o!==s&&(o=s,u(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfObject:w,releaseStatesOfProgram:H,initAttributes:_,enableAttribute:p,disableUnusedAttributes:E}}function q_(n,e,t){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];t.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Y_(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const H=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(H){return!(H!==yi&&i.convert(H)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(H){const w=H===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(H!==ni&&H!==Ni&&!w&&i.convert(H)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(H){if(H==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";H="mediump"}return H==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(_t("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:E,maxVaryings:P,maxFragmentUniforms:M,maxSamples:C,samples:L}}function K_(n){const e=this;let t=null,i=0,s=!1,o=!1;const r=new bs,a=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||o&&!p)o?c(null):u();else{const E=o?0:i,P=E*4;let M=g.clippingState||null;l.value=M,M=c(m,d,P,f);for(let C=0;C!==P;++C)M[C]=t[C];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,f,m){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=f+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<g)&&(p=new Float32Array(g));for(let P=0,M=f;P!==_;++P,M+=4)r.copy(h[P]).applyMatrix4(E,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}const Ao=4,Z_=6,J_=20,j_=256,Jo=new ml,Lh=new qe;let tc=null,nc=0,ic=0,sc=!1;const Q_=new K,Os=new K;class Dh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,o={}){const{size:r=256,position:a=Q_}=o;tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=sc,e.scissorTest=!1,yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Un,format:yi,colorSpace:Ya,depthBuffer:!1},s=Ih(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(e,t,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ex(o)),this._blurMaterial=nx(o,e,t),this._ggxMaterial=tx(o,e,t)}return s}_compileMaterial(e){const t=new ut(new an,e);this._renderer.compile(t,Jo)}_sceneToCubeUV(e,t,i,s,o){const l=new Xn(90,1,t,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Lh),h.toneMapping=Bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ut(new Gn,new ui({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let g=!1;const E=e.background;E?E.isColor&&(p.color.copy(E),e.background=null,g=!0):(p.color.copy(Lh),g=!0);for(let P=0;P<6;P++){const M=P%3;M===0?(l.up.set(0,u[P],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[P],o.y,o.z)):M===1?(l.up.set(0,0,u[P]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[P],o.z)):(l.up.set(0,u[P],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[P]));const C=this._cubeSize;yo(s,M*C,P>2?C:0,C,C),h.setRenderTarget(s),g&&h.render(_,l),h.render(e,l)}h.toneMapping=f,h.autoClear=d,e.background=E}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===$s||e.mapping===Lo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;yo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Jo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),h=Math.sqrt(u*u-c*c),d=u*1.25,f=h*d,{_lodMax:m}=this,_=this._sizeLods[i],p=3*_*(i>m-Ao?i-m+Ao:0),g=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,yo(o,p,g,3*_,2*_),s.setRenderTarget(o),s.render(a,Jo),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=m-i,yo(e,p,g,3*_,2*_),s.setRenderTarget(e),s.render(a,Jo)}_blur(e,t,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,o,t,i,r),this._blurPass(o,e,i,i,r)}_blurPass(e,t,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=e.texture,u.sigma.value=o,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],h=3*c*(s>this._lodMax-Ao?s-this._lodMax+Ao:0),d=4*(this._cubeSize-c);yo(t,h,d,3*c,2*c),r.setRenderTarget(t),r.render(l,Jo)}}function ex(n){const e=[],t=[];let i=n;const s=n-Ao+1+Z_;for(let o=0;o<s;o++){const r=Math.pow(2,i);e.push(r);const a=1/(r-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],h=6,d=6,f=3,m=new Float32Array(f*d*h),_=new Float32Array(f*d*h);for(let g=0;g<h;g++){const E=g%3*2/3-1,P=g>2?0:-1,M=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];m.set(M,f*d*g);for(let C=0;C<d;C++){const L=c[C*2]*2-1,H=c[C*2+1]*2-1;g===0?Os.set(1,H,L):g===1?Os.set(-L,1,-H):g===2?Os.set(-L,H,1):g===3?Os.set(-1,H,-L):g===4?Os.set(-L,-1,H):Os.set(L,H,-1),Os.toArray(_,(g*d+C)*f)}}const p=new an;p.setAttribute("position",new Hn(m,f)),p.setAttribute("outputDirection",new Hn(_,f)),t.push(new ut(p,null)),i>Ao&&i--}return{lodMeshes:t,sizeLods:e}}function Ih(n,e,t){const i=new An(n,e,t);return i.texture.mapping=ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function tx(n,e,t){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:j_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:gl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function nx(n,e,t){return new pn({name:"SphericalGaussianBlur",defines:{SAMPLES:J_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:gl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Uh(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Nh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function gl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class zp extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Lp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),o=new pn({name:"CubemapFromEquirect",uniforms:Io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:ki});o.uniforms.tEquirect.value=t;const r=new ut(s,o),a=t.minFilter;return t.minFilter===Hs&&(t.minFilter=Mn),new ev(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}}function ix(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===Tl||f===Al)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new zp(m.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",u),a(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,m=f===Tl||f===Al,_=f===$s||f===Lo;if(m||_){let p=t.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Dh(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const E=d.image;return m&&E&&E.height>0||_&&E&&l(E)?(i===null&&(i=new Dh(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,f){return f===Tl?d.mapping=$s:f===Al&&(d.mapping=Lo),d}function l(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function u(d){const f=d.target;f.removeEventListener("dispose",u);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function sx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ro("WebGLRenderer: "+i+" extension not supported."),s}}}function ox(n,e,t,i){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(e.remove(f),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,m=h.attributes.position;let _=0;if(m===void 0)return;if(f!==null){const E=f.array;_=f.version;for(let P=0,M=E.length;P<M;P+=3){const C=E[P+0],L=E[P+1],H=E[P+2];d.push(C,L,L,H,H,C)}}else{const E=m.array;_=m.version;for(let P=0,M=E.length/3-1;P<M;P+=3){const C=P+0,L=P+1,H=P+2;d.push(C,L,L,H,H,C)}}const p=new(m.count>=65535?Ap:Tp)(d,1);p.version=_;const g=o.get(h);g&&e.remove(g),o.set(h,p)}function c(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function rx(n,e,t){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*r),t.update(d,i,1)}function u(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,o,h*r,f),t.update(d,i,f))}function c(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function ax(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:Ht("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function lx(n,e,t){const i=new WeakMap,s=new Zt;function o(r,a,l){const u=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let y=function(){H.dispose(),i.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let P=0;f===!0&&(P=1),m===!0&&(P=2),_===!0&&(P=3);let M=a.attributes.position.count*P,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const L=new Float32Array(M*C*4*h),H=new wp(L,M,C,h);H.type=Ni,H.needsUpdate=!0;const w=P*4;for(let b=0;b<h;b++){const B=p[b],k=g[b],V=E[b],W=M*C*4*b;for(let U=0;U<B.count;U++){const G=U*w;f===!0&&(s.fromBufferAttribute(B,U),L[W+G+0]=s.x,L[W+G+1]=s.y,L[W+G+2]=s.z,L[W+G+3]=0),m===!0&&(s.fromBufferAttribute(k,U),L[W+G+4]=s.x,L[W+G+5]=s.y,L[W+G+6]=s.z,L[W+G+7]=0),_===!0&&(s.fromBufferAttribute(V,U),L[W+G+8]=s.x,L[W+G+9]=s.y,L[W+G+10]=s.z,L[W+G+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:H,size:new it(M,C)},i.set(a,d),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function cx(n,e,t,i,s){let o=new WeakMap;function r(u){const c=s.render.frame,h=u.geometry,d=e.get(u,h);if(o.get(d)!==c&&(e.update(d),o.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return d}function a(){o=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const ux={[Zu]:"LINEAR_TONE_MAPPING",[Ju]:"REINHARD_TONE_MAPPING",[ju]:"CINEON_TONE_MAPPING",[cl]:"ACES_FILMIC_TONE_MAPPING",[ed]:"AGX_TONE_MAPPING",[td]:"NEUTRAL_TONE_MAPPING",[Qu]:"CUSTOM_TONE_MAPPING"};function dx(n,e,t,i,s,o){const r=new An(e,t,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new an;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));const c=new Up({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ut(u,c),d=new ml(-1,1,1,-1,0,1);let f=null,m=null,_=!1,p,g=null,E=[],P=!1;this.setSize=function(M,C){r.setSize(M,C),a!==null&&a.setSize(M,C),l!==null&&l.setSize(M,C);for(let L=0;L<E.length;L++){const H=E[L];H.setSize&&H.setSize(M,C)}},this.setEffects=function(M){E=M,P=E.length>0&&E[0].isRenderPass===!0;const C=r.width,L=r.height;E.length>0&&a===null&&(a=new An(C,L,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new An(C,L,{type:Un,depthBuffer:!1,stencilBuffer:!1}));for(let H=0;H<E.length;H++){const w=E[H];w.setSize&&w.setSize(C,L)}},this.begin=function(M,C){if(_||M.toneMapping===Bi&&E.length===0)return!1;if(g=C,C!==null){const L=C.width,H=C.height;(r.width!==L||r.height!==H)&&this.setSize(L,H)}return P===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=Bi,!0},this.hasRenderPass=function(){return P},this.end=function(M,C){M.toneMapping=p,_=!0;let L=r,H=a;for(let w=0;w<E.length;w++){const y=E[w];y.enabled!==!1&&(y.render(M,H,L,C),y.needsSwap!==!1&&(L=H,H=H===a?l:a))}if(f!==M.outputColorSpace||m!==M.toneMapping){f=M.outputColorSpace,m=M.toneMapping,c.defines={},Bt.getTransfer(f)===Vt&&(c.defines.SRGB_TRANSFER="");const w=ux[m];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(g),M.render(h,d),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const Hp=new Tn,wu=new Er(1,1),Gp=new wp,Vp=new _g,Wp=new Lp,Oh=[],Fh=[],kh=new Float32Array(16),Bh=new Float32Array(9),zh=new Float32Array(4);function Fo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let o=Oh[s];if(o===void 0&&(o=new Float32Array(s),Oh[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vl(n,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),vn(t,e)}}function px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),vn(t,e)}}function mx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),vn(t,e)}}function gx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;zh.set(i),n.uniformMatrix2fv(this.addr,!1,zh),vn(t,i)}}function vx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;Bh.set(i),n.uniformMatrix3fv(this.addr,!1,Bh),vn(t,i)}}function _x(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;kh.set(i),n.uniformMatrix4fv(this.addr,!1,kh),vn(t,i)}}function xx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),vn(t,e)}}function Mx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),vn(t,e)}}function bx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),vn(t,e)}}function Sx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),vn(t,e)}}function Ex(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),vn(t,e)}}function Tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),vn(t,e)}}function Ax(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(wu.compareFunction=t.isReversedDepthBuffer()?cd:ld,o=wu):o=Hp,t.setTexture2D(e||o,s)}function Cx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vp,s)}function Rx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Wp,s)}function Px(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gp,s)}function Lx(n){switch(n){case 5126:return hx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return vx;case 35676:return _x;case 5124:case 35670:return xx;case 35667:case 35671:return yx;case 35668:case 35672:return Mx;case 35669:case 35673:return bx;case 5125:return Sx;case 36294:return wx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Px}}function Dx(n,e){n.uniform1fv(this.addr,e)}function Ix(n,e){const t=Fo(e,this.size,2);n.uniform2fv(this.addr,t)}function Ux(n,e){const t=Fo(e,this.size,3);n.uniform3fv(this.addr,t)}function Nx(n,e){const t=Fo(e,this.size,4);n.uniform4fv(this.addr,t)}function Ox(n,e){const t=Fo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fx(n,e){const t=Fo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function kx(n,e){const t=Fo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Bx(n,e){n.uniform1iv(this.addr,e)}function zx(n,e){n.uniform2iv(this.addr,e)}function Hx(n,e){n.uniform3iv(this.addr,e)}function Gx(n,e){n.uniform4iv(this.addr,e)}function Vx(n,e){n.uniform1uiv(this.addr,e)}function Wx(n,e){n.uniform2uiv(this.addr,e)}function $x(n,e){n.uniform3uiv(this.addr,e)}function Xx(n,e){n.uniform4uiv(this.addr,e)}function qx(n,e,t){const i=this.cache,s=e.length,o=vl(t,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=wu:r=Hp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||r,o[a])}function Yx(n,e,t){const i=this.cache,s=e.length,o=vl(t,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Vp,o[r])}function Kx(n,e,t){const i=this.cache,s=e.length,o=vl(t,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Wp,o[r])}function Zx(n,e,t){const i=this.cache,s=e.length,o=vl(t,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Gp,o[r])}function Jx(n){switch(n){case 5126:return Dx;case 35664:return Ix;case 35665:return Ux;case 35666:return Nx;case 35674:return Ox;case 35675:return Fx;case 35676:return kx;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return Hx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Wx;case 36295:return $x;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Zx}}class jx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Lx(t.type)}}class Qx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jx(t.type)}}class ey{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],i)}}}const oc=/(\w+)(\])?(\[|\.)?/g;function Hh(n,e){n.seq.push(e),n.map[e.id]=e}function ty(n,e,t){const i=n.name,s=i.length;for(oc.lastIndex=0;;){const o=oc.exec(i),r=oc.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){Hh(t,u===void 0?new jx(a,n,e):new Qx(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new ey(a),Hh(t,h)),t=h}}}class ka{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);ty(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function Gh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ny=37297;let iy=0;function sy(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}const Vh=new Tt;function oy(n){Bt._getMatrix(Vh,Bt.workingColorSpace,n);const e=`mat3( ${Vh.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(n)){case Ka:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+sy(n.getShaderSource(e),a)}else return o}function ry(n,e){const t=oy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const ay={[Zu]:"Linear",[Ju]:"Reinhard",[ju]:"Cineon",[cl]:"ACESFilmic",[ed]:"AgX",[td]:"Neutral",[Qu]:"Custom"};function ly(n,e){const t=ay[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ha=new K;function cy(){Bt.getLuminanceCoefficients(ha);const n=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function dy(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hy(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(e,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function lr(n){return n!==""}function $h(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(n){return n.replace(fy,my)}const py=new Map;function my(n,e){let t=Lt[e];if(t===void 0){const i=py.get(e);if(i!==void 0)t=Lt[i],_t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Eu(t)}const gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(n){return n.replace(gy,vy)}function vy(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Yh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const _y={[dr]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function xy(n){return _y[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yy={[$s]:"ENVMAP_TYPE_CUBE",[Lo]:"ENVMAP_TYPE_CUBE",[ul]:"ENVMAP_TYPE_CUBE_UV"};function My(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":yy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const by={[Lo]:"ENVMAP_MODE_REFRACTION"};function Sy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":by[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wy={[fp]:"ENVMAP_BLENDING_MULTIPLY",[Nm]:"ENVMAP_BLENDING_MIX",[Om]:"ENVMAP_BLENDING_ADD"};function Ey(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ty(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ay(n,e,t,i){const s=n.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=xy(t),u=My(t),c=Sy(t),h=Ey(t),d=Ty(t),f=uy(t),m=dy(o),_=s.createProgram();let p,g,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(lr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(lr).join(`
`),g.length>0&&(g+=`
`)):(p=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),g=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Bi?ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,ry("linearToOutputTexel",t.outputColorSpace),cy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lr).join(`
`)),r=Eu(r),r=$h(r,t),r=Xh(r,t),a=Eu(a),a=$h(a,t),a=Xh(a,t),r=qh(r),a=qh(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const P=E+p+r,M=E+g+a,C=Gh(s,s.VERTEX_SHADER,P),L=Gh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,C),s.attachShader(_,L),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function H(B){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(C)||"",W=s.getShaderInfoLog(L)||"",U=k.trim(),G=V.trim(),T=W.trim();let O=!0,S=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,L);else{const I=Wh(s,C,"vertex"),R=Wh(s,L,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+U+`
`+I+`
`+R)}else U!==""?_t("WebGLProgram: Program Info Log:",U):(G===""||T==="")&&(S=!1);S&&(B.diagnostics={runnable:O,programLog:U,vertexShader:{log:G,prefix:p},fragmentShader:{log:T,prefix:g}})}s.deleteShader(C),s.deleteShader(L),w=new ka(s,_),y=hy(s,_)}let w;this.getUniforms=function(){return w===void 0&&H(this),w};let y;this.getAttributes=function(){return y===void 0&&H(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,ny)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=L,this}let Cy=0;class Ry{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Py(e),t.set(e,i)),i}}class Py{constructor(e){this.id=Cy++,this.code=e,this.usedTimes=0}}function Ly(n){return n===Xs||n===Xa||n===qa}function Dy(n,e,t,i,s,o){const r=new hd,a=new Ry,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return l.add(w),w===0?"uv":`uv${w}`}function _(w,y,b,B,k,V){const W=B.fog,U=k.geometry,G=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,T=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,O=e.get(w.envMap||G,T),S=O&&O.mapping===ul?O.image.height:null,I=f[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&_t("WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const R=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=R!==void 0?R.length:0;let ae=0;U.morphAttributes.position!==void 0&&(ae=1),U.morphAttributes.normal!==void 0&&(ae=2),U.morphAttributes.color!==void 0&&(ae=3);let he,Me,Ie,J;if(I){const Nt=qn[I];he=Nt.vertexShader,Me=Nt.fragmentShader}else{he=w.vertexShader,Me=w.fragmentShader;const Nt=a.getVertexShaderStage(w),It=a.getFragmentShaderStage(w);a.update(w,Nt,It),Ie=Nt.id,J=It.id}const ee=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Ve=k.isInstancedMesh===!0,Ae=k.isBatchedMesh===!0,ct=!!w.map,gt=!!w.matcap,st=!!O,dt=!!w.aoMap,wt=!!w.lightMap,at=!!w.bumpMap&&w.wireframe===!1,vt=!!w.normalMap,Gt=!!w.displacementMap,dn=!!w.emissiveMap,qt=!!w.metalnessMap,Yt=!!w.roughnessMap,te=w.anisotropy>0,Dt=w.clearcoat>0,Ut=w.dispersion>0,X=w.retroreflectivity>0,A=w.iridescence>0,se=w.sheen>0,ce=w.transmission>0,pe=te&&!!w.anisotropyMap,Ce=Dt&&!!w.clearcoatMap,Oe=Dt&&!!w.clearcoatNormalMap,fe=Dt&&!!w.clearcoatRoughnessMap,ve=A&&!!w.iridescenceMap,Pe=A&&!!w.iridescenceThicknessMap,je=se&&!!w.sheenColorMap,Fe=se&&!!w.sheenRoughnessMap,Le=!!w.specularMap,et=!!w.specularColorMap,tt=!!w.specularIntensityMap,ot=ce&&!!w.transmissionMap,ne=ce&&!!w.thicknessMap,ke=!!w.gradientMap,me=!!w.alphaMap,Ne=w.alphaTest>0,Ge=!!w.alphaHash,ye=!!w.extensions;let rt=Bi;w.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(rt=n.toneMapping);const nt={shaderID:I,shaderType:w.type,shaderName:w.name,vertexShader:he,fragmentShader:Me,defines:w.defines,customVertexShaderID:Ie,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ae,batchingColor:Ae&&k._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&k.instanceColor!==null,instancingMorph:Ve&&k.morphTexture!==null,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:ct,matcap:gt,envMap:st,envMapMode:st&&O.mapping,envMapCubeUVHeight:S,aoMap:dt,lightMap:wt,bumpMap:at,normalMap:vt,displacementMap:Gt,emissiveMap:dn,normalMapObjectSpace:vt&&w.normalMapType===Bm,normalMapTangentSpace:vt&&w.normalMapType===yu,packedNormalMap:vt&&w.normalMapType===yu&&Ly(w.normalMap.format),metalnessMap:qt,roughnessMap:Yt,anisotropy:te,anisotropyMap:pe,clearcoat:Dt,clearcoatMap:Ce,clearcoatNormalMap:Oe,clearcoatRoughnessMap:fe,dispersion:Ut,retroreflection:X,iridescence:A,iridescenceMap:ve,iridescenceThicknessMap:Pe,sheen:se,sheenColorMap:je,sheenRoughnessMap:Fe,specularMap:Le,specularColorMap:et,specularIntensityMap:tt,transmission:ce,transmissionMap:ot,thicknessMap:ne,gradientMap:ke,opaque:w.transparent===!1&&w.blending===hr&&w.alphaToCoverage===!1,alphaMap:me,alphaTest:Ne,alphaHash:Ge,combine:w.combine,mapUv:ct&&m(w.map.channel),aoMapUv:dt&&m(w.aoMap.channel),lightMapUv:wt&&m(w.lightMap.channel),bumpMapUv:at&&m(w.bumpMap.channel),normalMapUv:vt&&m(w.normalMap.channel),displacementMapUv:Gt&&m(w.displacementMap.channel),emissiveMapUv:dn&&m(w.emissiveMap.channel),metalnessMapUv:qt&&m(w.metalnessMap.channel),roughnessMapUv:Yt&&m(w.roughnessMap.channel),anisotropyMapUv:pe&&m(w.anisotropyMap.channel),clearcoatMapUv:Ce&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:je&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&m(w.sheenRoughnessMap.channel),specularMapUv:Le&&m(w.specularMap.channel),specularColorMapUv:et&&m(w.specularColorMap.channel),specularIntensityMapUv:tt&&m(w.specularIntensityMap.channel),transmissionMapUv:ot&&m(w.transmissionMap.channel),thicknessMapUv:ne&&m(w.thicknessMap.channel),alphaMapUv:me&&m(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(vt||te),vertexNormals:!!U.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(ct||me),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||U.attributes.normal===void 0&&vt===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ae,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:ct&&w.map.isVideoTexture===!0&&Bt.getTransfer(w.map.colorSpace)===Vt,decodeVideoTextureEmissive:dn&&w.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(w.emissiveMap.colorSpace)===Vt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===li,flipSided:w.side===Yn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ye&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&w.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const b in w.defines)y.push(b),y.push(w.defines[b]);return w.isRawShaderMaterial===!1&&(g(y,w),E(y,w),y.push(n.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function g(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numSunLights),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numSunLightShadows),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function E(w,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),w.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),w.push(r.mask)}function P(w){const y=f[w.type];let b;if(y){const B=qn[y];b=Ys.clone(B.uniforms)}else b=w.uniforms;return b}function M(w,y){let b=c.get(y);return b!==void 0?++b.usedTimes:(b=new Ay(n,y,w,s),u.push(b),c.set(y,b)),b}function C(w){if(--w.usedTimes===0){const y=u.indexOf(w);u[y]=u[u.length-1],u.pop(),c.delete(w.cacheKey),w.destroy()}}function L(w){a.remove(w)}function H(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:P,acquireProgram:M,releaseProgram:C,releaseShaderCache:L,programs:u,dispose:H}}function Iy(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function Uy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Kh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zh(){const n=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,p,g){let E=n[e];return E===void 0?(E={id:d.id,object:d,geometry:f,material:m,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},n[e]=E):(E.id=d.id,E.object=d,E.geometry=f,E.material=m,E.materialVariant=r(d),E.groupOrder=_,E.renderOrder=d.renderOrder,E.z=p,E.group=g),e++,E}function l(d,f,m,_,p,g,E){E.reversedDepth===!0&&(p=-p);const P=a(d,f,m,_,p,g);m.transmission>0?i.push(P):m.transparent===!0?s.push(P):t.push(P)}function u(d,f,m,_,p,g){const E=a(d,f,m,_,p,g);m.transmission>0?i.unshift(E):m.transparent===!0?s.unshift(E):t.unshift(E)}function c(d,f){t.length>1&&t.sort(d||Uy),i.length>1&&i.sort(f||Kh),s.length>1&&s.sort(f||Kh)}function h(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:l,unshift:u,finish:h,sort:c}}function Ny(){let n=new WeakMap;function e(i,s){const o=n.get(i);let r;return o===void 0?(r=new Zh,n.set(i,[r])):s>=o.length?(r=new Zh,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Oy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new qe};break;case"SpotLight":t={position:new K,direction:new K,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function Fy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ky=0;function By(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zy(n){const e=new Oy,t=Fy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new K);const s=new K,o=new Jt,r=new Jt;function a(u){let c=0,h=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,E=0,P=0,M=0,C=0,L=0,H=0,w=0,y=0,b=0;u.sort(By);for(let k=0,V=u.length;k<V;k++){const W=u[k],U=W.color,G=W.intensity,T=W.distance;let O=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===Xs?O=W.shadow.map.texture:O=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)c+=U.r*G,h+=U.g*G,d+=U.b*G;else if(W.isLightProbe){for(let S=0;S<9;S++)i.probe[S].addScaledVector(W.sh.coefficients[S],G);b++}else if(W.isSunLight){const S=e.get(W);if(S.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const I=W.shadow,R=t.get(W);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),i.sunShadow[m]=R,i.sunShadowMap[m]=O;const j=I.getViewportCount();for(let ae=0;ae<j;ae++)i.sunShadowMatrix[_+ae]=I.getMatrix(ae),i.sunShadowCascade[_+ae]=I._cascadeData[ae];_+=j,m++}i.sun[f]=S,f++}else if(W.isDirectionalLight){const S=e.get(W);if(S.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const I=W.shadow,R=t.get(W);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,i.directionalShadow[p]=R,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=W.shadow.matrix,C++}i.directional[p]=S,p++}else if(W.isSpotLight){const S=e.get(W);S.position.setFromMatrixPosition(W.matrixWorld),S.color.copy(U).multiplyScalar(G),S.distance=T,S.coneCos=Math.cos(W.angle),S.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),S.decay=W.decay,i.spot[E]=S;const I=W.shadow;if(W.map&&(i.spotLightMap[w]=W.map,w++,I.updateMatrices(W),W.castShadow&&y++),i.spotLightMatrix[E]=I.matrix,W.castShadow){const R=t.get(W);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,i.spotShadow[E]=R,i.spotShadowMap[E]=O,H++}E++}else if(W.isRectAreaLight){const S=e.get(W);S.color.copy(U).multiplyScalar(G),S.halfWidth.set(W.width*.5,0,0),S.halfHeight.set(0,W.height*.5,0),i.rectArea[P]=S,P++}else if(W.isPointLight){const S=e.get(W);if(S.color.copy(W.color).multiplyScalar(W.intensity),S.distance=W.distance,S.decay=W.decay,W.castShadow){const I=W.shadow,R=t.get(W);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,R.shadowCameraNear=I.camera.near,R.shadowCameraFar=I.camera.far,i.pointShadow[g]=R,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=W.shadow.matrix,L++}i.point[g]=S,g++}else if(W.isHemisphereLight){const S=e.get(W);S.skyColor.copy(W.color).multiplyScalar(G),S.groundColor.copy(W.groundColor).multiplyScalar(G),i.hemi[M]=S,M++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const B=i.hash;(B.sunLength!==f||B.directionalLength!==p||B.pointLength!==g||B.spotLength!==E||B.rectAreaLength!==P||B.hemiLength!==M||B.numSunShadows!==m||B.numDirectionalShadows!==C||B.numPointShadows!==L||B.numSpotShadows!==H||B.numSpotMaps!==w||B.numLightProbes!==b)&&(i.sun.length=f,i.directional.length=p,i.spot.length=E,i.rectArea.length=P,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=H,i.spotShadowMap.length=H,i.spotLightMatrix.length=H+w-y,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,B.sunLength=f,B.directionalLength=p,B.pointLength=g,B.spotLength=E,B.rectAreaLength=P,B.hemiLength=M,B.numSunShadows=m,B.numDirectionalShadows=C,B.numPointShadows=L,B.numSpotShadows=H,B.numSpotMaps=w,B.numLightProbes=b,i.version=ky++)}function l(u,c){let h=0,d=0,f=0,m=0,_=0,p=0;const g=c.matrixWorldInverse;for(let E=0,P=u.length;E<P;E++){const M=u[E];if(M.isSunLight){const C=i.sun[h];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),h++}else if(M.isDirectionalLight){const C=i.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(M.isSpotLight){const C=i.spot[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const C=i.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),r.identity(),o.copy(M.matrixWorld),o.premultiply(g),r.extractRotation(o),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){const C=i.point[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const C=i.hemi[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Jh(n){const e=new zy(n),t=[],i=[],s=[];function o(d){h.camera=d,t.length=0,i.length=0,s.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){e.setup(t)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function Hy(n){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new Jh(n),e.set(s,[a])):o>=r.length?(a=new Jh(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vy=`uniform sampler2D shadow_pass;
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
}`,Wy=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],$y=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],jh=new Jt,jo=new K,rc=new K;function Xy(n,e,t){let i=new pd;const s=new it,o=new it,r=new Zt,a=new Vg,l=new Wg,u={},c=t.maxTextureSize,h={[Ws]:Yn,[Yn]:Ws,[li]:li},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Gy,fragmentShader:Vy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new an;m.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ut(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let g=this.type;this.render=function(L,H,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;this.type===gm&&(_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);const y=n.getRenderTarget(),b=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ki),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const V=g!==this.type;V&&H.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(U=>U.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,U=L.length;W<U;W++){const G=L[W],T=G.shadow;if(T===void 0){_t("WebGLShadowMap:",G,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);const O=T.getFrameExtents();s.multiply(O),o.copy(T.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/O.x),s.x=o.x*O.x,T.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/O.y),s.y=o.y*O.y,T.mapSize.y=o.y));const S=n.state.buffers.depth.getReversed();if(T.camera._reversedDepth=S,T.map===null||V===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===ar){if(G.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new An(s.x,s.y,{format:Xs,type:Un,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),T.map.texture.name=G.name+".shadowMap",T.map.depthTexture=new Er(s.x,s.y,Ni),T.map.depthTexture.name=G.name+".shadowMapDepth",T.map.depthTexture.format=as,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=En,T.map.depthTexture.magFilter=En}else G.isPointLight?(T.map=new zp(s.x),T.map.depthTexture=new kg(s.x,zi)):(T.map=new An(s.x,s.y),T.map.depthTexture=new Er(s.x,s.y,zi)),T.map.depthTexture.name=G.name+".shadowMap",T.map.depthTexture.format=as,this.type===dr?(T.map.depthTexture.compareFunction=S?cd:ld,T.map.depthTexture.minFilter=Mn,T.map.depthTexture.magFilter=Mn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=En,T.map.depthTexture.magFilter=En);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);const I=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();G.isPointLight!==!0&&T.updateMatrices(G,w);for(let R=0;R<I;R++){const j=T.getCamera(R);if(G.isPointLight){const ae=T.camera,he=T.matrix,Me=G.distance||ae.far;Me!==ae.far&&(ae.far=Me,ae.updateProjectionMatrix()),jo.setFromMatrixPosition(G.matrixWorld),ae.position.copy(jo),rc.copy(ae.position),rc.add(Wy[R]),ae.up.copy($y[R]),ae.lookAt(rc),ae.updateMatrixWorld(),he.makeTranslation(-jo.x,-jo.y,-jo.z),jh.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),T._frustum.setFromProjectionMatrix(jh,ae.coordinateSystem,ae.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)n.setRenderTarget(T.map,R),n.clear();else{R===0&&(n.setRenderTarget(T.map),n.clear());const ae=T.getViewport(R);r.set(o.x*ae.x,o.y*ae.y,o.x*ae.z,o.y*ae.w),k.viewport(r)}i=T.getFrustum(R),M(H,w,j,G,this.type)}T.isPointLightShadow!==!0&&this.type===ar&&E(T,w),T.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(y,b,B)};function E(L,H){const w=e.update(_);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null?L.mapPass=new An(s.x,s.y,{format:Xs,type:Un}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),d.uniforms.shadow_pass.value=L.map.depthTexture,d.uniforms.resolution.value.set(L.map.width,L.map.height),d.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(H,null,w,d,_,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(H,null,w,f,_,null)}function P(L,H,w,y){let b=null;const B=w.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)b=B;else if(b=w.isPointLight===!0?l:a,n.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0||H.alphaToCoverage===!0){const k=b.uuid,V=H.uuid;let W=u[k];W===void 0&&(W={},u[k]=W);let U=W[V];U===void 0&&(U=b.clone(),W[V]=U,H.addEventListener("dispose",C)),b=U}if(b.visible=H.visible,b.wireframe=H.wireframe,y===ar?b.side=H.shadowSide!==null?H.shadowSide:H.side:b.side=H.shadowSide!==null?H.shadowSide:h[H.side],b.alphaMap=H.alphaMap,b.alphaTest=H.alphaToCoverage===!0?.5:H.alphaTest,b.map=H.map,b.clipShadows=H.clipShadows,b.clippingPlanes=H.clippingPlanes,b.clipIntersection=H.clipIntersection,b.displacementMap=H.displacementMap,b.displacementScale=H.displacementScale,b.displacementBias=H.displacementBias,b.wireframeLinewidth=H.wireframeLinewidth,b.linewidth=H.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=n.properties.get(b);k.light=w}return b}function M(L,H,w,y,b){if(L.visible===!1)return;if(L.layers.test(H.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===ar)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,L.matrixWorld);const V=e.update(L),W=L.material;if(Array.isArray(W)){const U=V.groups;for(let G=0,T=U.length;G<T;G++){const O=U[G],S=W[O.materialIndex];if(S&&S.visible){const I=P(L,S,y,b);L.onBeforeShadow(n,L,H,w,V,I,O),n.renderBufferDirect(w,null,V,I,L,O),L.onAfterShadow(n,L,H,w,V,I,O)}}}else if(W.visible){const U=P(L,W,y,b);L.onBeforeShadow(n,L,H,w,V,U,null),n.renderBufferDirect(w,null,V,U,L,null),L.onAfterShadow(n,L,H,w,V,U,null)}}const k=L.children;for(let V=0,W=k.length;V<W;V++)M(k[V],H,w,y,b)}function C(L){L.target.removeEventListener("dispose",C);for(const w in u){const y=u[w],b=L.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function qy(n,e){function t(){let ne=!1;const ke=new Zt;let me=null;const Ne=new Zt(0,0,0,0);return{setMask:function(Ge){me!==Ge&&!ne&&(n.colorMask(Ge,Ge,Ge,Ge),me=Ge)},setLocked:function(Ge){ne=Ge},setClear:function(Ge,ye,rt,nt,Nt){Nt===!0&&(Ge*=nt,ye*=nt,rt*=nt),ke.set(Ge,ye,rt,nt),Ne.equals(ke)===!1&&(n.clearColor(Ge,ye,rt,nt),Ne.copy(ke))},reset:function(){ne=!1,me=null,Ne.set(-1,0,0,0)}}}function i(){let ne=!1,ke=!1,me=null,Ne=null,Ge=null;return{setReversed:function(ye){if(ke!==ye){const rt=e.get("EXT_clip_control");ye?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),ke=ye;const nt=Ge;Ge=null,this.setClear(nt)}},getReversed:function(){return ke},setTest:function(ye){ye?ee(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ye){me!==ye&&!ne&&(n.depthMask(ye),me=ye)},setFunc:function(ye){if(ke&&(ye=Zm[ye]),Ne!==ye){switch(ye){case Oc:n.depthFunc(n.NEVER);break;case Fc:n.depthFunc(n.ALWAYS);break;case kc:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Bc:n.depthFunc(n.EQUAL);break;case zc:n.depthFunc(n.GEQUAL);break;case Hc:n.depthFunc(n.GREATER);break;case Gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=ye}},setLocked:function(ye){ne=ye},setClear:function(ye){Ge!==ye&&(Ge=ye,ke&&(ye=1-ye),n.clearDepth(ye))},reset:function(){ne=!1,me=null,Ne=null,Ge=null,ke=!1}}}function s(){let ne=!1,ke=null,me=null,Ne=null,Ge=null,ye=null,rt=null,nt=null,Nt=null;return{setTest:function(It){ne||(It?ee(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(It){ke!==It&&!ne&&(n.stencilMask(It),ke=It)},setFunc:function(It,Qt,on){(me!==It||Ne!==Qt||Ge!==on)&&(n.stencilFunc(It,Qt,on),me=It,Ne=Qt,Ge=on)},setOp:function(It,Qt,on){(ye!==It||rt!==Qt||nt!==on)&&(n.stencilOp(It,Qt,on),ye=It,rt=Qt,nt=on)},setLocked:function(It){ne=It},setClear:function(It){Nt!==It&&(n.clearStencil(It),Nt=It)},reset:function(){ne=!1,ke=null,me=null,Ne=null,Ge=null,ye=null,rt=null,nt=null,Nt=null}}}const o=new t,r=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},h={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,E=null,P=null,M=null,C=null,L=null,H=null,w=new qe(0,0,0),y=0,b=!1,B=null,k=null,V=null,W=null,U=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let T=!1,O=0;const S=n.getParameter(n.VERSION);S.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(S)[1]),T=O>=1):S.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(S)[1]),T=O>=2);let I=null,R={};const j=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),he=new Zt().fromArray(j),Me=new Zt().fromArray(ae);function Ie(ne,ke,me,Ne){const Ge=new Uint8Array(4),ye=n.createTexture();n.bindTexture(ne,ye),n.texParameteri(ne,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ne,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let rt=0;rt<me;rt++)ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?n.texImage3D(ke,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Ge):n.texImage2D(ke+rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ge);return ye}const J={};J[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),r.setFunc(yr),at(!1),vt(qd),ee(n.CULL_FACE),dt(ki);function ee(ne){c[ne]!==!0&&(n.enable(ne),c[ne]=!0)}function we(ne){c[ne]!==!1&&(n.disable(ne),c[ne]=!1)}function Ve(ne,ke){return d[ne]!==ke?(n.bindFramebuffer(ne,ke),d[ne]=ke,ne===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ke),ne===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ke),!0):!1}function Ae(ne,ke){let me=m,Ne=!1;if(ne){me=f.get(ke),me===void 0&&(me=[],f.set(ke,me));const Ge=ne.textures;if(me.length!==Ge.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,rt=Ge.length;ye<rt;ye++)me[ye]=n.COLOR_ATTACHMENT0+ye;me.length=Ge.length,Ne=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(me)}function ct(ne){return _!==ne?(n.useProgram(ne),_=ne,!0):!1}const gt={[Eo]:n.FUNC_ADD,[_m]:n.FUNC_SUBTRACT,[xm]:n.FUNC_REVERSE_SUBTRACT};gt[ym]=n.MIN,gt[Mm]=n.MAX;const st={[bm]:n.ZERO,[Sm]:n.ONE,[wm]:n.SRC_COLOR,[dp]:n.SRC_ALPHA,[Pm]:n.SRC_ALPHA_SATURATE,[Cm]:n.DST_COLOR,[Tm]:n.DST_ALPHA,[Em]:n.ONE_MINUS_SRC_COLOR,[hp]:n.ONE_MINUS_SRC_ALPHA,[Rm]:n.ONE_MINUS_DST_COLOR,[Am]:n.ONE_MINUS_DST_ALPHA,[Lm]:n.CONSTANT_COLOR,[Dm]:n.ONE_MINUS_CONSTANT_COLOR,[Im]:n.CONSTANT_ALPHA,[Um]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(ne,ke,me,Ne,Ge,ye,rt,nt,Nt,It){if(ne===ki){p===!0&&(we(n.BLEND),p=!1);return}if(p===!1&&(ee(n.BLEND),p=!0),ne!==vm){if(ne!==g||It!==b){if((E!==Eo||C!==Eo)&&(n.blendEquation(n.FUNC_ADD),E=Eo,C=Eo),It)switch(ne){case hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wa:n.blendFunc(n.ONE,n.ONE);break;case Yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ht("WebGLState: Invalid blending: ",ne);break}else switch(ne){case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yd:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kd:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",ne);break}P=null,M=null,L=null,H=null,w.set(0,0,0),y=0,g=ne,b=It}return}Ge=Ge||ke,ye=ye||me,rt=rt||Ne,(ke!==E||Ge!==C)&&(n.blendEquationSeparate(gt[ke],gt[Ge]),E=ke,C=Ge),(me!==P||Ne!==M||ye!==L||rt!==H)&&(n.blendFuncSeparate(st[me],st[Ne],st[ye],st[rt]),P=me,M=Ne,L=ye,H=rt),(nt.equals(w)===!1||Nt!==y)&&(n.blendColor(nt.r,nt.g,nt.b,Nt),w.copy(nt),y=Nt),g=ne,b=!1}function wt(ne,ke){ne.side===li?we(n.CULL_FACE):ee(n.CULL_FACE);let me=ne.side===Yn;ke&&(me=!me),at(me),ne.blending===hr&&ne.transparent===!1?dt(ki):dt(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),r.setFunc(ne.depthFunc),r.setTest(ne.depthTest),r.setMask(ne.depthWrite),o.setMask(ne.colorWrite);const Ne=ne.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(ne.stencilWriteMask),a.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),a.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),dn(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(ne){B!==ne&&(ne?n.frontFace(n.CW):n.frontFace(n.CCW),B=ne)}function vt(ne){ne!==pm?(ee(n.CULL_FACE),ne!==k&&(ne===qd?n.cullFace(n.BACK):ne===mm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),k=ne}function Gt(ne){ne!==V&&(T&&n.lineWidth(ne),V=ne)}function dn(ne,ke,me){ne?(ee(n.POLYGON_OFFSET_FILL),(W!==ke||U!==me)&&(W=ke,U=me,r.getReversed()&&(ke=-ke),n.polygonOffset(ke,me))):we(n.POLYGON_OFFSET_FILL)}function qt(ne){ne?ee(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function Yt(ne){ne===void 0&&(ne=n.TEXTURE0+G-1),I!==ne&&(n.activeTexture(ne),I=ne)}function te(ne,ke,me){me===void 0&&(I===null?me=n.TEXTURE0+G-1:me=I);let Ne=R[me];Ne===void 0&&(Ne={type:void 0,texture:void 0},R[me]=Ne),(Ne.type!==ne||Ne.texture!==ke)&&(I!==me&&(n.activeTexture(me),I=me),n.bindTexture(ne,ke||J[ne]),Ne.type=ne,Ne.texture=ke)}function Dt(){const ne=R[I];ne!==void 0&&ne.type!==void 0&&(n.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function Ut(){try{n.compressedTexImage2D(...arguments)}catch(ne){Ht("WebGLState:",ne)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(ne){Ht("WebGLState:",ne)}}function A(){try{n.texSubImage2D(...arguments)}catch(ne){Ht("WebGLState:",ne)}}function se(){try{n.texSubImage3D(...arguments)}catch(ne){Ht("WebGLState:",ne)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(ne){Ht("WebGLState:",ne)}}function pe(){try{n.compressedTexSubImage3D(...arguments)}catch(ne){Ht("WebGLState:",ne)}}function Ce(){try{n.texStorage2D(...arguments)}catch(ne){Ht("WebGLState:",ne)}}function Oe(){try{n.texStorage3D(...arguments)}catch(ne){Ht("WebGLState:",ne)}}function fe(){try{n.texImage2D(...arguments)}catch(ne){Ht("WebGLState:",ne)}}function ve(){try{n.texImage3D(...arguments)}catch(ne){Ht("WebGLState:",ne)}}function Pe(ne){return h[ne]!==void 0?h[ne]:n.getParameter(ne)}function je(ne,ke){h[ne]!==ke&&(n.pixelStorei(ne,ke),h[ne]=ke)}function Fe(ne){he.equals(ne)===!1&&(n.scissor(ne.x,ne.y,ne.z,ne.w),he.copy(ne))}function Le(ne){Me.equals(ne)===!1&&(n.viewport(ne.x,ne.y,ne.z,ne.w),Me.copy(ne))}function et(ne,ke){let me=u.get(ke);me===void 0&&(me=new WeakMap,u.set(ke,me));let Ne=me.get(ne);Ne===void 0&&(Ne=n.getUniformBlockIndex(ke,ne.name),me.set(ne,Ne))}function tt(ne,ke){const Ne=u.get(ke).get(ne);l.get(ke)!==Ne&&(n.uniformBlockBinding(ke,Ne,ne.__bindingPointIndex),l.set(ke,Ne))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},I=null,R={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,E=null,P=null,M=null,C=null,L=null,H=null,w=new qe(0,0,0),y=0,b=!1,B=null,k=null,V=null,W=null,U=null,he.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ee,disable:we,bindFramebuffer:Ve,drawBuffers:Ae,useProgram:ct,setBlending:dt,setMaterial:wt,setFlipSided:at,setCullFace:vt,setLineWidth:Gt,setPolygonOffset:dn,setScissorTest:qt,activeTexture:Yt,bindTexture:te,unbindTexture:Dt,compressedTexImage2D:Ut,compressedTexImage3D:X,texImage2D:fe,texImage3D:ve,pixelStorei:je,getParameter:Pe,updateUBOMapping:et,uniformBlockBinding:tt,texStorage2D:Ce,texStorage3D:Oe,texSubImage2D:A,texSubImage3D:se,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Fe,viewport:Le,reset:ot}}function Yy(n,e,t,i,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new it,c=new WeakMap,h=new Set;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(X,A){return m?new OffscreenCanvas(X,A):wr("canvas")}function p(X,A,se){let ce=1;const pe=Ut(X);if((pe.width>se||pe.height>se)&&(ce=se/Math.max(pe.width,pe.height)),ce<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){const Ce=Math.floor(ce*pe.width),Oe=Math.floor(ce*pe.height);d===void 0&&(d=_(Ce,Oe));const fe=A?_(Ce,Oe):d;return fe.width=Ce,fe.height=Oe,fe.getContext("2d").drawImage(X,0,0,Ce,Oe),_t("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ce+"x"+Oe+")."),fe}else return"data"in X&&_t("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),X;return X}function g(X){return X.generateMipmaps}function E(X){n.generateMipmap(X)}function P(X){return X.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?n.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(X,A,se,ce,pe,Ce=!1){if(X!==null){if(n[X]!==void 0)return n[X];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let Oe;ce&&(Oe=e.get("EXT_texture_norm16"),Oe||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=A;if(A===n.RED&&(se===n.FLOAT&&(fe=n.R32F),se===n.HALF_FLOAT&&(fe=n.R16F),se===n.UNSIGNED_BYTE&&(fe=n.R8),se===n.UNSIGNED_SHORT&&Oe&&(fe=Oe.R16_EXT),se===n.SHORT&&Oe&&(fe=Oe.R16_SNORM_EXT)),A===n.RED_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.R8UI),se===n.UNSIGNED_SHORT&&(fe=n.R16UI),se===n.UNSIGNED_INT&&(fe=n.R32UI),se===n.BYTE&&(fe=n.R8I),se===n.SHORT&&(fe=n.R16I),se===n.INT&&(fe=n.R32I)),A===n.RG&&(se===n.FLOAT&&(fe=n.RG32F),se===n.HALF_FLOAT&&(fe=n.RG16F),se===n.UNSIGNED_BYTE&&(fe=n.RG8),se===n.UNSIGNED_SHORT&&Oe&&(fe=Oe.RG16_EXT),se===n.SHORT&&Oe&&(fe=Oe.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.RG8UI),se===n.UNSIGNED_SHORT&&(fe=n.RG16UI),se===n.UNSIGNED_INT&&(fe=n.RG32UI),se===n.BYTE&&(fe=n.RG8I),se===n.SHORT&&(fe=n.RG16I),se===n.INT&&(fe=n.RG32I)),A===n.RGB_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),se===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),se===n.UNSIGNED_INT&&(fe=n.RGB32UI),se===n.BYTE&&(fe=n.RGB8I),se===n.SHORT&&(fe=n.RGB16I),se===n.INT&&(fe=n.RGB32I)),A===n.RGBA_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),se===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),se===n.UNSIGNED_INT&&(fe=n.RGBA32UI),se===n.BYTE&&(fe=n.RGBA8I),se===n.SHORT&&(fe=n.RGBA16I),se===n.INT&&(fe=n.RGBA32I)),A===n.RGB&&(se===n.UNSIGNED_SHORT&&Oe&&(fe=Oe.RGB16_EXT),se===n.SHORT&&Oe&&(fe=Oe.RGB16_SNORM_EXT),se===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),se===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),A===n.RGBA){const ve=Ce?Ka:Bt.getTransfer(pe);se===n.FLOAT&&(fe=n.RGBA32F),se===n.HALF_FLOAT&&(fe=n.RGBA16F),se===n.UNSIGNED_BYTE&&(fe=ve===Vt?n.SRGB8_ALPHA8:n.RGBA8),se===n.UNSIGNED_SHORT&&Oe&&(fe=Oe.RGBA16_EXT),se===n.SHORT&&Oe&&(fe=Oe.RGBA16_SNORM_EXT),se===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),se===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function C(X,A){let se;return X?A===null||A===zi||A===br?se=n.DEPTH24_STENCIL8:A===Ni?se=n.DEPTH32F_STENCIL8:A===Mr&&(se=n.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zi||A===br?se=n.DEPTH_COMPONENT24:A===Ni?se=n.DEPTH_COMPONENT32F:A===Mr&&(se=n.DEPTH_COMPONENT16),se}function L(X,A){return g(X)===!0||X.isFramebufferTexture&&X.minFilter!==En&&X.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:X.mipmaps!==void 0&&X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?A.mipmaps.length:1}function H(X){const A=X.target;A.removeEventListener("dispose",H),y(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&h.delete(A)}function w(X){const A=X.target;A.removeEventListener("dispose",w),B(A)}function y(X){const A=i.get(X);if(A.__webglInit===void 0)return;const se=X.source,ce=f.get(se);if(ce){const pe=ce[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&b(X),Object.keys(ce).length===0&&f.delete(se)}i.remove(X)}function b(X){const A=i.get(X);n.deleteTexture(A.__webglTexture);const se=X.source,ce=f.get(se);delete ce[A.__cacheKey],r.memory.textures--}function B(X){const A=i.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),i.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(A.__webglFramebuffer[ce]))for(let pe=0;pe<A.__webglFramebuffer[ce].length;pe++)n.deleteFramebuffer(A.__webglFramebuffer[ce][pe]);else n.deleteFramebuffer(A.__webglFramebuffer[ce]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ce])}else{if(Array.isArray(A.__webglFramebuffer))for(let ce=0;ce<A.__webglFramebuffer.length;ce++)n.deleteFramebuffer(A.__webglFramebuffer[ce]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ce=0;ce<A.__webglColorRenderbuffer.length;ce++)A.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ce]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const se=X.textures;for(let ce=0,pe=se.length;ce<pe;ce++){const Ce=i.get(se[ce]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),r.memory.textures--),i.remove(se[ce])}i.remove(X)}let k=0;function V(){k=0}function W(){return k}function U(X){k=X}function G(){const X=k;return X>=s.maxTextures&&_t("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,X}function T(X){const A=[];return A.push(X.wrapS),A.push(X.wrapT),A.push(X.wrapR||0),A.push(X.magFilter),A.push(X.minFilter),A.push(X.anisotropy),A.push(X.internalFormat),A.push(X.format),A.push(X.type),A.push(X.generateMipmaps),A.push(X.premultiplyAlpha),A.push(X.flipY),A.push(X.unpackAlignment),A.push(X.colorSpace),A.join()}function O(X,A){const se=i.get(X);if(X.isVideoTexture&&te(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&se.__version!==X.version){const ce=X.image;if(ce===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{we(se,X,A);return}}else X.isExternalTexture&&(se.__webglTexture=X.sourceTexture?X.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,se.__webglTexture,n.TEXTURE0+A)}function S(X,A){const se=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&se.__version!==X.version){we(se,X,A);return}else X.isExternalTexture&&(se.__webglTexture=X.sourceTexture?X.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,se.__webglTexture,n.TEXTURE0+A)}function I(X,A){const se=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&se.__version!==X.version){we(se,X,A);return}t.bindTexture(n.TEXTURE_3D,se.__webglTexture,n.TEXTURE0+A)}function R(X,A){const se=i.get(X);if(X.isCubeDepthTexture!==!0&&X.version>0&&se.__version!==X.version){Ve(se,X,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture,n.TEXTURE0+A)}const j={[$a]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[Vc]:n.MIRRORED_REPEAT},ae={[En]:n.NEAREST,[Fm]:n.NEAREST_MIPMAP_NEAREST,[Br]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Cl]:n.LINEAR_MIPMAP_NEAREST,[Hs]:n.LINEAR_MIPMAP_LINEAR},he={[Hm]:n.NEVER,[Xm]:n.ALWAYS,[Gm]:n.LESS,[ld]:n.LEQUAL,[Vm]:n.EQUAL,[cd]:n.GEQUAL,[Wm]:n.GREATER,[$m]:n.NOTEQUAL};function Me(X,A){if(A.type===Ni&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Mn||A.magFilter===Cl||A.magFilter===Br||A.magFilter===Hs||A.minFilter===Mn||A.minFilter===Cl||A.minFilter===Br||A.minFilter===Hs)&&_t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(X,n.TEXTURE_WRAP_S,j[A.wrapS]),n.texParameteri(X,n.TEXTURE_WRAP_T,j[A.wrapT]),(X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY)&&n.texParameteri(X,n.TEXTURE_WRAP_R,j[A.wrapR]),n.texParameteri(X,n.TEXTURE_MAG_FILTER,ae[A.magFilter]),n.texParameteri(X,n.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(n.texParameteri(X,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(X,n.TEXTURE_COMPARE_FUNC,he[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===En||A.minFilter!==Br&&A.minFilter!==Hs||A.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(X,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ie(X,A){let se=!1;X.__webglInit===void 0&&(X.__webglInit=!0,A.addEventListener("dispose",H));const ce=A.source;let pe=f.get(ce);pe===void 0&&(pe={},f.set(ce,pe));const Ce=T(A);if(Ce!==X.__cacheKey){pe[Ce]===void 0&&(pe[Ce]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,se=!0),pe[Ce].usedTimes++;const Oe=pe[X.__cacheKey];Oe!==void 0&&(pe[X.__cacheKey].usedTimes--,Oe.usedTimes===0&&b(A)),X.__cacheKey=Ce,X.__webglTexture=pe[Ce].texture}return se}function J(X,A,se){return Math.floor(Math.floor(X/se)/A)}function ee(X,A,se,ce){const Ce=X.updateRanges;if(Ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,se,ce,A.data);else{Ce.sort((je,Fe)=>je.start-Fe.start);let Oe=0;for(let je=1;je<Ce.length;je++){const Fe=Ce[Oe],Le=Ce[je],et=Fe.start+Fe.count,tt=J(Le.start,A.width,4),ot=J(Fe.start,A.width,4);Le.start<=et+1&&tt===ot&&J(Le.start+Le.count-1,A.width,4)===tt?Fe.count=Math.max(Fe.count,Le.start+Le.count-Fe.start):(++Oe,Ce[Oe]=Le)}Ce.length=Oe+1;const fe=t.getParameter(n.UNPACK_ROW_LENGTH),ve=t.getParameter(n.UNPACK_SKIP_PIXELS),Pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let je=0,Fe=Ce.length;je<Fe;je++){const Le=Ce[je],et=Math.floor(Le.start/4),tt=Math.ceil(Le.count/4),ot=et%A.width,ne=Math.floor(et/A.width),ke=tt,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),t.pixelStorei(n.UNPACK_SKIP_ROWS,ne),t.texSubImage2D(n.TEXTURE_2D,0,ot,ne,ke,me,se,ce,A.data)}X.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function we(X,A,se){let ce=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ce=n.TEXTURE_3D);const pe=Ie(X,A),Ce=A.source;t.bindTexture(ce,X.__webglTexture,n.TEXTURE0+se);const Oe=i.get(Ce);if(Ce.version!==Oe.__version||pe===!0){if(t.activeTexture(n.TEXTURE0+se),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const me=Bt.getPrimaries(Bt.workingColorSpace),Ne=A.colorSpace===Ss?null:Bt.getPrimaries(A.colorSpace),Ge=A.colorSpace===Ss||me===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let ve=p(A.image,!1,s.maxTextureSize);ve=Dt(A,ve);const Pe=o.convert(A.format,A.colorSpace),je=o.convert(A.type);let Fe=M(A.internalFormat,Pe,je,A.normalized,A.colorSpace,A.isVideoTexture);Me(ce,A);let Le;const et=A.mipmaps,tt=A.isVideoTexture!==!0,ot=Oe.__version===void 0||pe===!0,ne=Ce.dataReady,ke=L(A,ve);if(A.isDepthTexture)Fe=C(A.format===Gs,A.type),ot&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Fe,ve.width,ve.height):t.texImage2D(n.TEXTURE_2D,0,Fe,ve.width,ve.height,0,Pe,je,null));else if(A.isDataTexture)if(et.length>0){tt&&ot&&t.texStorage2D(n.TEXTURE_2D,ke,Fe,et[0].width,et[0].height);for(let me=0,Ne=et.length;me<Ne;me++)Le=et[me],tt?ne&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Le.width,Le.height,Pe,je,Le.data):t.texImage2D(n.TEXTURE_2D,me,Fe,Le.width,Le.height,0,Pe,je,Le.data);A.generateMipmaps=!1}else tt?(ot&&t.texStorage2D(n.TEXTURE_2D,ke,Fe,ve.width,ve.height),ne&&ee(A,ve,Pe,je)):t.texImage2D(n.TEXTURE_2D,0,Fe,ve.width,ve.height,0,Pe,je,ve.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){tt&&ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,Fe,et[0].width,et[0].height,ve.depth);for(let me=0,Ne=et.length;me<Ne;me++)if(Le=et[me],A.format!==yi)if(Pe!==null)if(tt){if(ne)if(A.layerUpdates.size>0){const Ge=Ph(Le.width,Le.height,A.format,A.type);for(const ye of A.layerUpdates){const rt=Le.data.subarray(ye*Ge/Le.data.BYTES_PER_ELEMENT,(ye+1)*Ge/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,ye,Le.width,Le.height,1,Pe,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Le.width,Le.height,ve.depth,Pe,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Fe,Le.width,Le.height,ve.depth,0,Le.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Le.width,Le.height,ve.depth,Pe,je,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Fe,Le.width,Le.height,ve.depth,0,Pe,je,Le.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{tt&&ot&&t.texStorage2D(n.TEXTURE_2D,ke,Fe,et[0].width,et[0].height);for(let me=0,Ne=et.length;me<Ne;me++)Le=et[me],A.format!==yi?Pe!==null?tt?ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,Le.width,Le.height,Pe,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Fe,Le.width,Le.height,0,Le.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?ne&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Le.width,Le.height,Pe,je,Le.data):t.texImage2D(n.TEXTURE_2D,me,Fe,Le.width,Le.height,0,Pe,je,Le.data)}else if(A.isDataArrayTexture)if(tt){if(ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,Fe,ve.width,ve.height,ve.depth),ne)if(A.layerUpdates.size>0){const me=Ph(ve.width,ve.height,A.format,A.type);for(const Ne of A.layerUpdates){const Ge=ve.data.subarray(Ne*me/ve.data.BYTES_PER_ELEMENT,(Ne+1)*me/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,ve.width,ve.height,1,Pe,je,Ge)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Pe,je,ve.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,ve.width,ve.height,ve.depth,0,Pe,je,ve.data);else if(A.isData3DTexture)tt?(ot&&t.texStorage3D(n.TEXTURE_3D,ke,Fe,ve.width,ve.height,ve.depth),ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Pe,je,ve.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,ve.width,ve.height,ve.depth,0,Pe,je,ve.data);else if(A.isFramebufferTexture){if(ot)if(tt)t.texStorage2D(n.TEXTURE_2D,ke,Fe,ve.width,ve.height);else{let me=ve.width,Ne=ve.height;for(let Ge=0;Ge<ke;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,Fe,me,Ne,0,Pe,je,null),me>>=1,Ne>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const me=n.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),ve.parentNode!==me){me.appendChild(ve),h.add(A),me.onpaint=Ne=>{const Ge=Ne.changedElements;for(const ye of h)Ge.includes(ye.image)&&(ye.needsUpdate=!0)},me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ve);else{const Ge=n.RGBA,ye=n.RGBA,rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ge,ye,rt,ve)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(et.length>0){if(tt&&ot){const me=Ut(et[0]);t.texStorage2D(n.TEXTURE_2D,ke,Fe,me.width,me.height)}for(let me=0,Ne=et.length;me<Ne;me++)Le=et[me],tt?ne&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Pe,je,Le):t.texImage2D(n.TEXTURE_2D,me,Fe,Pe,je,Le);A.generateMipmaps=!1}else if(tt){if(ot){const me=Ut(ve);t.texStorage2D(n.TEXTURE_2D,ke,Fe,me.width,me.height)}ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,je,ve)}else t.texImage2D(n.TEXTURE_2D,0,Fe,Pe,je,ve);g(A)&&E(ce),Oe.__version=Ce.version,A.onUpdate&&A.onUpdate(A)}X.__version=A.version}function Ve(X,A,se){if(A.image.length!==6)return;const ce=Ie(X,A),pe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+se);const Ce=i.get(pe);if(pe.version!==Ce.__version||ce===!0){t.activeTexture(n.TEXTURE0+se);const Oe=Bt.getPrimaries(Bt.workingColorSpace),fe=A.colorSpace===Ss?null:Bt.getPrimaries(A.colorSpace),ve=A.colorSpace===Ss||Oe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Pe=A.isCompressedTexture||A.image[0].isCompressedTexture,je=A.image[0]&&A.image[0].isDataTexture,Fe=[];for(let ye=0;ye<6;ye++)!Pe&&!je?Fe[ye]=p(A.image[ye],!0,s.maxCubemapSize):Fe[ye]=je?A.image[ye].image:A.image[ye],Fe[ye]=Dt(A,Fe[ye]);const Le=Fe[0],et=o.convert(A.format,A.colorSpace),tt=o.convert(A.type),ot=M(A.internalFormat,et,tt,A.normalized,A.colorSpace),ne=A.isVideoTexture!==!0,ke=Ce.__version===void 0||ce===!0,me=pe.dataReady;let Ne=L(A,Le);Me(n.TEXTURE_CUBE_MAP,A);let Ge;if(Pe){ne&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ot,Le.width,Le.height);for(let ye=0;ye<6;ye++){Ge=Fe[ye].mipmaps;for(let rt=0;rt<Ge.length;rt++){const nt=Ge[rt];A.format!==yi?et!==null?ne?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,nt.width,nt.height,et,nt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,ot,nt.width,nt.height,0,nt.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,nt.width,nt.height,et,tt,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,ot,nt.width,nt.height,0,et,tt,nt.data)}}}else{if(Ge=A.mipmaps,ne&&ke){Ge.length>0&&Ne++;const ye=Ut(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ot,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(je){ne?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Fe[ye].width,Fe[ye].height,et,tt,Fe[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ot,Fe[ye].width,Fe[ye].height,0,et,tt,Fe[ye].data);for(let rt=0;rt<Ge.length;rt++){const Nt=Ge[rt].image[ye].image;ne?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,Nt.width,Nt.height,et,tt,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,ot,Nt.width,Nt.height,0,et,tt,Nt.data)}}else{ne?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,et,tt,Fe[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ot,et,tt,Fe[ye]);for(let rt=0;rt<Ge.length;rt++){const nt=Ge[rt];ne?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,et,tt,nt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,ot,et,tt,nt.image[ye])}}}g(A)&&E(n.TEXTURE_CUBE_MAP),Ce.__version=pe.version,A.onUpdate&&A.onUpdate(A)}X.__version=A.version}function Ae(X,A,se,ce,pe,Ce){const Oe=o.convert(se.format,se.colorSpace),fe=o.convert(se.type),ve=M(se.internalFormat,Oe,fe,se.normalized,se.colorSpace),Pe=i.get(A),je=i.get(se);if(je.__renderTarget=A,!Pe.__hasExternalTextures){const Fe=Math.max(1,A.width>>Ce),Le=Math.max(1,A.height>>Ce);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ce,ve,Fe,Le,A.depth,0,Oe,fe,null):t.texImage2D(pe,Ce,ve,Fe,Le,0,Oe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,X),Yt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,pe,je.__webglTexture,0,qt(A)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,pe,je.__webglTexture,Ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(X,A,se){if(n.bindRenderbuffer(n.RENDERBUFFER,X),A.depthBuffer){const ce=A.depthTexture,pe=ce&&ce.isDepthTexture?ce.type:null,Ce=C(A.stencilBuffer,pe),Oe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Yt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(A),Ce,A.width,A.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(A),Ce,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,X)}else{const ce=A.textures;for(let pe=0;pe<ce.length;pe++){const Ce=ce[pe],Oe=o.convert(Ce.format,Ce.colorSpace),fe=o.convert(Ce.type),ve=M(Ce.internalFormat,Oe,fe,Ce.normalized,Ce.colorSpace);Yt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(A),ve,A.width,A.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(A),ve,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ve,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(X,A,se){const ce=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,X),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=i.get(A.depthTexture);if(pe.__renderTarget=A,(!pe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ce){if(pe.__webglInit===void 0&&(pe.__webglInit=!0,A.depthTexture.addEventListener("dispose",H)),pe.__webglTexture===void 0){pe.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),Me(n.TEXTURE_CUBE_MAP,A.depthTexture);const Pe=o.convert(A.depthTexture.format),je=o.convert(A.depthTexture.type);let Fe;A.depthTexture.format===as?Fe=n.DEPTH_COMPONENT24:A.depthTexture.format===Gs&&(Fe=n.DEPTH24_STENCIL8);for(let Le=0;Le<6;Le++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Fe,A.width,A.height,0,Pe,je,null)}}else O(A.depthTexture,0);const Ce=pe.__webglTexture,Oe=qt(A),fe=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+se:n.TEXTURE_2D,ve=A.depthTexture.format===Gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===as)Yt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,fe,Ce,0,Oe):n.framebufferTexture2D(n.FRAMEBUFFER,ve,fe,Ce,0);else if(A.depthTexture.format===Gs)Yt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,fe,Ce,0,Oe):n.framebufferTexture2D(n.FRAMEBUFFER,ve,fe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(X){const A=i.get(X),se=X.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==X.depthTexture){const ce=X.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ce){const pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ce.removeEventListener("dispose",pe)};ce.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=ce}if(X.depthTexture&&!A.__autoAllocateDepthBuffer)if(se)for(let ce=0;ce<6;ce++)gt(A.__webglFramebuffer[ce],X,ce);else{const ce=X.texture.mipmaps;ce&&ce.length>0?gt(A.__webglFramebuffer[0],X,0):gt(A.__webglFramebuffer,X,0)}else if(se){A.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ce]),A.__webglDepthbuffer[ce]===void 0)A.__webglDepthbuffer[ce]=n.createRenderbuffer(),ct(A.__webglDepthbuffer[ce],X,!1);else{const pe=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Ce)}}else{const ce=X.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ct(A.__webglDepthbuffer,X,!1);else{const pe=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Ce)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(X,A,se){const ce=i.get(X);A!==void 0&&Ae(ce.__webglFramebuffer,X,X.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),se!==void 0&&st(X)}function wt(X){const A=X.texture,se=i.get(X),ce=i.get(A);X.addEventListener("dispose",w);const pe=X.textures,Ce=X.isWebGLCubeRenderTarget===!0,Oe=pe.length>1;if(Oe||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=A.version,r.memory.textures++),Ce){se.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(A.mipmaps&&A.mipmaps.length>0){se.__webglFramebuffer[fe]=[];for(let ve=0;ve<A.mipmaps.length;ve++)se.__webglFramebuffer[fe][ve]=n.createFramebuffer()}else se.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){se.__webglFramebuffer=[];for(let fe=0;fe<A.mipmaps.length;fe++)se.__webglFramebuffer[fe]=n.createFramebuffer()}else se.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let fe=0,ve=pe.length;fe<ve;fe++){const Pe=i.get(pe[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),r.memory.textures++)}if(X.samples>0&&Yt(X)===!1){se.__webglMultisampledFramebuffer=n.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let fe=0;fe<pe.length;fe++){const ve=pe[fe];se.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);const Pe=o.convert(ve.format,ve.colorSpace),je=o.convert(ve.type),Fe=M(ve.internalFormat,Pe,je,ve.normalized,ve.colorSpace,X.isXRRenderTarget===!0),Le=qt(X);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Fe,X.width,X.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),X.depthBuffer&&(se.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(se.__webglDepthRenderbuffer,X,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Me(n.TEXTURE_CUBE_MAP,A);for(let fe=0;fe<6;fe++)if(A.mipmaps&&A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)Ae(se.__webglFramebuffer[fe][ve],X,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ve);else Ae(se.__webglFramebuffer[fe],X,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(A)&&E(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let fe=0,ve=pe.length;fe<ve;fe++){const Pe=pe[fe],je=i.get(Pe);let Fe=n.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(Fe=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,je.__webglTexture),Me(Fe,Pe),Ae(se.__webglFramebuffer,X,Pe,n.COLOR_ATTACHMENT0+fe,Fe,0),g(Pe)&&E(Fe)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(fe=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ce.__webglTexture),Me(fe,A),A.mipmaps&&A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)Ae(se.__webglFramebuffer[ve],X,A,n.COLOR_ATTACHMENT0,fe,ve);else Ae(se.__webglFramebuffer,X,A,n.COLOR_ATTACHMENT0,fe,0);g(A)&&E(fe),t.unbindTexture()}X.depthBuffer&&st(X)}function at(X){const A=X.textures;for(let se=0,ce=A.length;se<ce;se++){const pe=A[se];if(g(pe)){const Ce=P(X),Oe=i.get(pe).__webglTexture;t.bindTexture(Ce,Oe),E(Ce),t.unbindTexture()}}}const vt=[],Gt=[];function dn(X){if(X.samples>0){if(Yt(X)===!1){const A=X.textures,se=X.width,ce=X.height;let pe=n.COLOR_BUFFER_BIT;const Ce=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(X),fe=A.length>1;if(fe)for(let Pe=0;Pe<A.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const ve=X.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Pe=0;Pe<A.length;Pe++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Pe]);const je=i.get(A[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,je,0)}n.blitFramebuffer(0,0,se,ce,0,0,se,ce,pe,n.NEAREST),l===!0&&(vt.length=0,Gt.length=0,vt.push(n.COLOR_ATTACHMENT0+Pe),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&(vt.push(Ce),Gt.push(Ce),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Gt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<A.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Pe]);const je=i.get(A[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&l){const A=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function qt(X){return Math.min(s.maxSamples,X.samples)}function Yt(X){const A=i.get(X);return X.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function te(X){const A=r.render.frame;c.get(X)!==A&&(c.set(X,A),X.update())}function Dt(X,A){const se=X.colorSpace,ce=X.format,pe=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||se!==Ya&&se!==Ss&&(Bt.getTransfer(se)===Vt?(ce!==yi||pe!==ni)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",se)),A}function Ut(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(u.width=X.naturalWidth||X.width,u.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(u.width=X.displayWidth,u.height=X.displayHeight):(u.width=X.width,u.height=X.height),u}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.getTextureUnits=W,this.setTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=S,this.setTexture3D=I,this.setTextureCube=R,this.rebindTextures=dt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Yt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ky(n,e){function t(i,s=Ss){let o;const r=Bt.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===id)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_p)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mp)return n.BYTE;if(i===gp)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===nd)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===Un)return n.HALF_FLOAT;if(i===xp)return n.ALPHA;if(i===yp)return n.RGB;if(i===yi)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===Mp)return n.RED;if(i===od)return n.RED_INTEGER;if(i===Xs)return n.RG;if(i===rd)return n.RG_INTEGER;if(i===ad)return n.RGBA_INTEGER;if(i===Ua||i===Na||i===Oa||i===Fa)if(r===Vt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ua)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ua)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wc||i===$c||i===Xc||i===qc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Wc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$c)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yc||i===Kc||i===Zc||i===Jc||i===jc||i===Xa||i===Qc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Yc||i===Kc)return r===Vt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Zc)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jc)return o.COMPRESSED_R11_EAC;if(i===jc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Xa)return o.COMPRESSED_RG11_EAC;if(i===Qc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eu||i===tu||i===nu||i===iu||i===su||i===ou||i===ru||i===au||i===lu||i===cu||i===uu||i===du||i===hu||i===fu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===eu)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tu)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nu)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===iu)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===su)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ou)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ru)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===au)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lu)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cu)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uu)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===du)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hu)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fu)return r===Vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pu||i===mu||i===gu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===pu)return r===Vt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vu||i===_u||i===qa||i===xu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===vu)return o.COMPRESSED_RED_RGTC1_EXT;if(i===_u)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jy=`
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

}`;class jy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Dp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new pn({vertexShader:Zy,fragmentShader:Jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qy extends Js{constructor(e,t){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",p=new jy,g={},E=t.getContextAttributes();let P=null,M=null;const C=[],L=[],H=new it;let w=null,y=null;const b=new Xn;b.viewport=new Zt;const B=new Xn;B.viewport=new Zt;const k=[b,B],V=new tv;let W=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ee=C[J];return ee===void 0&&(ee=new Nl,C[J]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(J){let ee=C[J];return ee===void 0&&(ee=new Nl,C[J]=ee),ee.getGripSpace()},this.getHand=function(J){let ee=C[J];return ee===void 0&&(ee=new Nl,C[J]=ee),ee.getHandSpace()};function G(J){const ee=L.indexOf(J.inputSource);if(ee===-1)return;const we=C[ee];we!==void 0&&(we.update(J.inputSource,J.frame,u||r),we.dispatchEvent({type:J.type,data:J.inputSource}))}function T(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",O);for(let J=0;J<C.length;J++){const ee=L[J];ee!==null&&(L[J]=null,C[J].disconnect(ee))}W=null,U=null,p.reset();for(const J in g)delete g[J];if(e.setRenderTarget(P),f=null,d=null,h=null,s=null,M=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(H.width,H.height,!1),y!==null){const J=y.camera;J.fov=y.fov,J.zoom=y.zoom,J.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",T),s.addEventListener("inputsourceschange",O),E.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(H),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ve=null,Ae=null;E.depth&&(Ae=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=E.stencil?Gs:as,Ve=E.stencil?br:zi);const ct={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new An(d.textureWidth,d.textureHeight,{format:yi,type:ni,depthTexture:new Er(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const we={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new An(f.framebufferWidth,f.framebufferHeight,{format:yi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(J){for(let ee=0;ee<J.removed.length;ee++){const we=J.removed[ee],Ve=L.indexOf(we);Ve>=0&&(L[Ve]=null,C[Ve].disconnect(we))}for(let ee=0;ee<J.added.length;ee++){const we=J.added[ee];let Ve=L.indexOf(we);if(Ve===-1){for(let ct=0;ct<C.length;ct++)if(ct>=L.length){L.push(we),Ve=ct;break}else if(L[ct]===null){L[ct]=we,Ve=ct;break}if(Ve===-1)break}const Ae=C[Ve];Ae&&Ae.connect(we)}}const S=new K,I=new K;function R(J,ee,we){S.setFromMatrixPosition(ee.matrixWorld),I.setFromMatrixPosition(we.matrixWorld);const Ve=S.distanceTo(I),Ae=ee.projectionMatrix.elements,ct=we.projectionMatrix.elements,gt=Ae[14]/(Ae[10]-1),st=Ae[14]/(Ae[10]+1),dt=(Ae[9]+1)/Ae[5],wt=(Ae[9]-1)/Ae[5],at=(Ae[8]-1)/Ae[0],vt=(ct[8]+1)/ct[0],Gt=gt*at,dn=gt*vt,qt=Ve/(-at+vt),Yt=qt*-at;if(ee.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Yt),J.translateZ(qt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ae[10]===-1)J.projectionMatrix.copy(ee.projectionMatrix),J.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const te=gt+qt,Dt=st+qt,Ut=Gt-Yt,X=dn+(Ve-Yt),A=dt*st/Dt*te,se=wt*st/Dt*te;J.projectionMatrix.makePerspective(Ut,X,A,se,te,Dt),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function j(J,ee){ee===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ee.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ee=J.near,we=J.far;p.texture!==null&&(p.depthNear>0&&(ee=p.depthNear),p.depthFar>0&&(we=p.depthFar)),V.near=B.near=b.near=ee,V.far=B.far=b.far=we,(W!==V.near||U!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),W=V.near,U=V.far),V.layers.mask=J.layers.mask|6,b.layers.mask=V.layers.mask&-5,B.layers.mask=V.layers.mask&-3;const Ve=J.parent,Ae=V.cameras;j(V,Ve);for(let ct=0;ct<Ae.length;ct++)j(Ae[ct],Ve);Ae.length===2?R(V,b,B):V.projectionMatrix.copy(b.projectionMatrix),y===null&&J.isPerspectiveCamera&&(y={camera:J,fov:J.fov,zoom:J.zoom}),ae(J,V,Ve)};function ae(J,ee,we){we===null?J.matrix.copy(ee.matrixWorld):(J.matrix.copy(we.matrixWorld),J.matrix.invert(),J.matrix.multiply(ee.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ee.projectionMatrix),J.projectionMatrixInverse.copy(ee.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Do*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(J){return g[J]};let he=null;function Me(J,ee){if(c=ee.getViewerPose(u||r),m=ee,c!==null){const we=c.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ve=!1;we.length!==V.cameras.length&&(V.cameras.length=0,Ve=!0);for(let st=0;st<we.length;st++){const dt=we[st];let wt=null;if(f!==null)wt=f.getViewport(dt);else{const vt=h.getViewSubImage(d,dt);wt=vt.viewport,st===0&&(e.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(M))}let at=k[st];at===void 0&&(at=new Xn,at.layers.enable(st),at.viewport=new Zt,k[st]=at),at.matrix.fromArray(dt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(dt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(wt.x,wt.y,wt.width,wt.height),st===0&&(V.matrix.copy(at.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ve===!0&&V.cameras.push(at)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const st=h.getDepthInformation(we[0]);st&&st.isValid&&st.texture&&p.init(st,s.renderState)}if(Ae&&Ae.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let st=0;st<we.length;st++){const dt=we[st].camera;if(dt){let wt=g[dt];wt||(wt=new Dp,g[dt]=wt);const at=h.getCameraImage(dt);wt.sourceTexture=at}}}}for(let we=0;we<C.length;we++){const Ve=L[we],Ae=C[we];Ve!==null&&Ae!==void 0&&Ae.update(Ve,ee,u||r)}he&&he(J,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null}const Ie=new kp;Ie.setAnimationLoop(Me),this.setAnimationLoop=function(J){he=J},this.dispose=function(){}}}const eM=new Jt,$p=new Tt;$p.set(-1,0,0,0,1,0,0,0,1);function tM(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Ip(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,E,P,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(p,g):g.isMeshLambertMaterial?(o(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(p,g),h(p,g)):g.isMeshPhongMaterial?(o(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(o(p,g),m(p,g)):g.isMeshDepthMaterial?o(p,g):g.isMeshDistanceMaterial?(o(p,g),_(p,g)):g.isMeshNormalMaterial?o(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,E,P):g.isSpriteMaterial?u(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Yn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Yn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const E=e.get(g),P=E.envMap,M=E.envMapRotation;P&&(p.envMap.value=P,p.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($p),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,E,P){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*E,p.scale.value=P*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,E){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const E=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nM(n,e,t,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,C){const L=C.program;i.uniformBlockBinding(M,L)}function u(M,C){let L=s[M.id];L===void 0&&(p(M),L=c(M),s[M.id]=L,M.addEventListener("dispose",E));const H=C.program;i.updateUBOMapping(M,H);const w=e.render.frame;o[M.id]!==w&&(d(M),o[M.id]=w)}function c(M){const C=h();M.__bindingPointIndex=C;const L=n.createBuffer(),H=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,L),n.bufferData(n.UNIFORM_BUFFER,H,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,L),L}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return Ht("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const C=s[M.id],L=M.uniforms,H=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let w=0,y=L.length;w<y;w++){const b=L[w];if(Array.isArray(b))for(let B=0,k=b.length;B<k;B++)f(b[B],w,B,H);else f(b,w,0,H)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,C,L,H){if(_(M,C,L,H)===!0){const w=M.__offset,y=M.value;if(Array.isArray(y)){let b=0;for(let B=0;B<y.length;B++){const k=y[B],V=g(k);m(k,M.__data,b),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(b+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,M.__data)}}function m(M,C,L){typeof M=="number"||typeof M=="boolean"?C[0]=M:M.isMatrix3?(C[0]=M.elements[0],C[1]=M.elements[1],C[2]=M.elements[2],C[3]=0,C[4]=M.elements[3],C[5]=M.elements[4],C[6]=M.elements[5],C[7]=0,C[8]=M.elements[6],C[9]=M.elements[7],C[10]=M.elements[8],C[11]=0):ArrayBuffer.isView(M)?C.set(new M.constructor(M.buffer,M.byteOffset,C.length)):M.toArray(C,L)}function _(M,C,L,H){const w=M.value,y=C+"_"+L;if(H[y]===void 0)return typeof w=="number"||typeof w=="boolean"?H[y]=w:ArrayBuffer.isView(w)?H[y]=w.slice():H[y]=w.clone(),!0;{const b=H[y];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return H[y]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(b.equals(w)===!1)return b.copy(w),!0}}return!1}function p(M){const C=M.uniforms;let L=0;const H=16;for(let y=0,b=C.length;y<b;y++){const B=Array.isArray(C[y])?C[y]:[C[y]];for(let k=0,V=B.length;k<V;k++){const W=B[k],U=Array.isArray(W.value)?W.value:[W.value];for(let G=0,T=U.length;G<T;G++){const O=U[G],S=g(O),I=L%H,R=I%S.boundary,j=I+R;L+=R,j!==0&&H-j<S.storage&&(L+=H-j),W.__data=new Float32Array(S.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=L,L+=S.storage}}}const w=L%H;return w>0&&(L+=H-w),M.__size=L,M.__cache={},this}function g(M){const C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=48,C.storage=48):M.isMatrix4?(C.boundary=64,C.storage=64):M.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(C.boundary=16,C.storage=M.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",M),C}function E(M){const C=M.target;C.removeEventListener("dispose",E);const L=r.indexOf(C.__bindingPointIndex);r.splice(L,1),n.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function P(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:u,dispose:P}}const iM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ci=null;function sM(){return Ci===null&&(Ci=new Ug(iM,16,16,Xs,Un),Ci.name="DFG_LUT",Ci.minFilter=Mn,Ci.magFilter=Mn,Ci.wrapS=ns,Ci.wrapT=ns,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}class oM{constructor(e={}){const{canvas:t=Ym(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ni}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const _=f,p=new Set([ad,rd,od]),g=new Set([ni,zi,Mr,br,id,sd]),E=new Uint32Array(4),P=new Int32Array(4),M=new K;let C=null,L=null;const H=[],w=[];let y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let B=!1,k=null,V=null,W=null,U=null;this._outputColorSpace=rn;let G=0,T=0,O=null,S=-1,I=null;const R=new Zt,j=new Zt;let ae=null;const he=new qe(0);let Me=0,Ie=t.width,J=t.height,ee=1,we=null,Ve=null;const Ae=new Zt(0,0,Ie,J),ct=new Zt(0,0,Ie,J);let gt=!1;const st=new pd;let dt=!1,wt=!1;const at=new Jt,vt=new K,Gt=new Zt,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function Yt(){return O===null?ee:1}let te=i;function Dt(x,N){return t.getContext(x,N)}let Ut,X,A,se,ce,pe,Ce,Oe,fe,ve,Pe,je,Fe,Le,et,tt,ot,ne,ke,me,Ne,Ge,ye;try{const x={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ku}`),t.addEventListener("webglcontextlost",Nt,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",Qt,!1),te===null){const N="webgl2";if(te=Dt(N,x),te===null)throw Dt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(x){throw t.removeEventListener("webglcontextlost",Nt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",Qt,!1),Ht("WebGLRenderer: "+x.message),x}function rt(){Ut=new sx(te),Ut.init(),Ne=new Ky(te,Ut),X=new Y_(te,Ut,e,Ne),A=new qy(te,Ut),X.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),V=te.createFramebuffer(),W=te.createFramebuffer(),U=te.createFramebuffer(),se=new ax(te),ce=new Iy,pe=new Yy(te,Ut,A,ce,X,Ne,se),Ce=new ix(b),Oe=new cv(te),Ge=new X_(te,Oe),fe=new ox(te,Oe,se,Ge),ve=new cx(te,fe,Oe,Ge,se),ne=new lx(te,X,pe),et=new K_(ce),Pe=new Dy(b,Ce,Ut,X,Ge,et),je=new tM(b,ce),Fe=new Ny,Le=new Hy(Ut),ot=new $_(b,Ce,A,ve,m,l),tt=new Xy(b,ve,X),ye=new nM(te,se,X,A),ke=new q_(te,Ut,se),me=new rx(te,Ut,se),se.programs=Pe.programs,b.capabilities=X,b.extensions=Ut,b.properties=ce,b.renderLists=Fe,b.shadowMap=tt,b.state=A,b.info=se}_!==ni&&(y=new dx(_,t.width,t.height,a,s,o));const nt=new Qy(b,te);this.xr=nt,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){const x=Ut.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Ut.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(x){x!==void 0&&(ee=x,this.setSize(Ie,J,!1))},this.getSize=function(x){return x.set(Ie,J)},this.setSize=function(x,N,$=!0){if(nt.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=x,J=N,t.width=Math.floor(x*ee),t.height=Math.floor(N*ee),$===!0&&(t.style.width=x+"px",t.style.height=N+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,x,N)},this.getDrawingBufferSize=function(x){return x.set(Ie*ee,J*ee).floor()},this.setDrawingBufferSize=function(x,N,$){Ie=x,J=N,ee=$,t.width=Math.floor(x*$),t.height=Math.floor(N*$),this.setViewport(0,0,x,N)},this.setEffects=function(x){if(_===ni){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let N=0;N<x.length;N++)if(x[N].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(R)},this.getViewport=function(x){return x.copy(Ae)},this.setViewport=function(x,N,$,q){x.isVector4?Ae.set(x.x,x.y,x.z,x.w):Ae.set(x,N,$,q),A.viewport(R.copy(Ae).multiplyScalar(ee).round())},this.getScissor=function(x){return x.copy(ct)},this.setScissor=function(x,N,$,q){x.isVector4?ct.set(x.x,x.y,x.z,x.w):ct.set(x,N,$,q),A.scissor(j.copy(ct).multiplyScalar(ee).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(x){A.setScissorTest(gt=x)},this.setOpaqueSort=function(x){we=x},this.setTransparentSort=function(x){Ve=x},this.getClearColor=function(x){return x.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(x=!0,N=!0,$=!0){let q=0;if(x){let Y=!1;if(O!==null){const re=O.texture.format;Y=p.has(re)}if(Y){const re=O.texture.type,ue=g.has(re),le=ot.getClearColor(),ge=ot.getClearAlpha(),_e=le.r,Te=le.g,We=le.b;ue?(E[0]=_e,E[1]=Te,E[2]=We,E[3]=ge,te.clearBufferuiv(te.COLOR,0,E)):(P[0]=_e,P[1]=Te,P[2]=We,P[3]=ge,te.clearBufferiv(te.COLOR,0,P))}else q|=te.COLOR_BUFFER_BIT}N&&(q|=te.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&te.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),k=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Nt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",Qt,!1),ot.dispose(),Fe.dispose(),Le.dispose(),ce.dispose(),Ce.dispose(),ve.dispose(),Ge.dispose(),ye.dispose(),Pe.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Vi),nt.removeEventListener("sessionend",hi),Kn.stop()};function Nt(x){x.preventDefault(),Za("WebGLRenderer: Context Lost."),B=!0}function It(){Za("WebGLRenderer: Context Restored."),B=!1;const x=se.autoReset,N=tt.enabled,$=tt.autoUpdate,q=tt.needsUpdate,Y=tt.type;rt(),se.autoReset=x,tt.enabled=N,tt.autoUpdate=$,tt.needsUpdate=q,tt.type=Y}function Qt(x){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function on(x){const N=x.target;N.removeEventListener("dispose",on),ii(N)}function ii(x){Si(x),ce.remove(x)}function Si(x){const N=ce.get(x).programs;N!==void 0&&(N.forEach(function($){Pe.releaseProgram($)}),x.isShaderMaterial&&Pe.releaseShaderCache(x))}this.renderBufferDirect=function(x,N,$,q,Y,re){N===null&&(N=dn);const ue=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,le=Ls(x,N,$,q,Y);A.setMaterial(q,ue);let ge=$.index,_e=1;if(q.wireframe===!0){if(ge=fe.getWireframeAttribute($),ge===void 0)return;_e=2}const Te=$.drawRange,We=$.attributes.position;let Ee=Te.start*_e,lt=(Te.start+Te.count)*_e;re!==null&&(Ee=Math.max(Ee,re.start*_e),lt=Math.min(lt,(re.start+re.count)*_e)),ge!==null?(Ee=Math.max(Ee,0),lt=Math.min(lt,ge.count)):We!=null&&(Ee=Math.max(Ee,0),lt=Math.min(lt,We.count));const Et=lt-Ee;if(Et<0||Et===1/0)return;Ge.setup(Y,q,le,$,ge);let pt,xt=ke;if(ge!==null&&(pt=Oe.get(ge),xt=me,xt.setIndex(pt)),Y.isMesh)q.wireframe===!0?(A.setLineWidth(q.wireframeLinewidth*Yt()),xt.setMode(te.LINES)):xt.setMode(te.TRIANGLES);else if(Y.isLine){let Ue=q.linewidth;Ue===void 0&&(Ue=1),A.setLineWidth(Ue*Yt()),Y.isLineSegments?xt.setMode(te.LINES):Y.isLineLoop?xt.setMode(te.LINE_LOOP):xt.setMode(te.LINE_STRIP)}else Y.isPoints?xt.setMode(te.POINTS):Y.isSprite&&xt.setMode(te.TRIANGLES);if(Y.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))xt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ue=Y._multiDrawStarts,Re=Y._multiDrawCounts,ht=Y._multiDrawCount,$e=ge?Oe.get(ge).bytesPerElement:1,Qe=ce.get(q).currentProgram.getUniforms();for(let At=0;At<ht;At++)Qe.setValue(te,"_gl_DrawID",At),xt.render(Ue[At]/$e,Re[At])}else if(Y.isInstancedMesh)xt.renderInstances(Ee,Et,Y.count);else if($.isInstancedBufferGeometry){const Ue=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Re=Math.min($.instanceCount,Ue);xt.renderInstances(Ee,Et,Re)}else xt.render(Ee,Et)};function cs(x,N,$,q){k!==null&&x.isNodeMaterial&&k.setObject(q,x),dt===!0&&et.setState(x,$,!1),x.transparent===!0&&x.side===li&&x.forceSinglePass===!1?(x.side=Yn,x.needsUpdate=!0,hs(x,N,q),x.side=Ws,x.needsUpdate=!0,hs(x,N,q),x.side=li):hs(x,N,q)}this.compile=function(x,N,$=null){$===null&&($=x),k!==null&&k.renderStart(x,N,$),L=Le.get($),L.init(N),w.push(L),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(L.pushLight(Y),Y.castShadow&&L.pushShadow(Y))}),x!==$&&x.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(L.pushLight(Y),Y.castShadow&&L.pushShadow(Y))}),L.setupLights(),k!==null&&k.updateLights(L.state.lightsArray),wt=this.localClippingEnabled,dt=et.init(this.clippingPlanes,wt),dt===!0&&et.setGlobalState(this.clippingPlanes,N),k!==null&&tt.render(L.state.shadowsArray,$,N);const q=new Set;return x.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const re=Y.material;if(re)if(Array.isArray(re))for(let ue=0;ue<re.length;ue++){const le=re[ue];cs(le,$,N,Y),q.add(le)}else cs(re,$,N,Y),q.add(re)}),L=w.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(x,N,$=null){const q=this.compile(x,N,$);return new Promise(Y=>{function re(){if(q.forEach(function(ue){const ge=ce.get(ue).currentProgram;(ge===void 0||ge.isReady())&&q.delete(ue)}),q.size===0){Y(x);return}setTimeout(re,10)}Ut.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Vn=null;function As(x){Vn&&Vn(x)}function Vi(){Kn.stop()}function hi(){Kn.start()}const Kn=new kp;Kn.setAnimationLoop(As),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(x){Vn=x,nt.setAnimationLoop(x),x===null?Kn.stop():Kn.start()},nt.addEventListener("sessionstart",Vi),nt.addEventListener("sessionend",hi),this.render=function(x,N){if(N!==void 0&&N.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(x,N);const $=nt.enabled===!0&&nt.isPresenting===!0,q=y!==null&&(O===null||$)&&y.begin(b,O);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),x.isScene===!0&&x.onBeforeRender(b,x,N,O),L=Le.get(x,w.length),L.init(N),L.state.textureUnits=pe.getTextureUnits(),w.push(L),at.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),st.setFromProjectionMatrix(at,Oi,N.reversedDepth),wt=this.localClippingEnabled,dt=et.init(this.clippingPlanes,wt),C=Fe.get(x,H.length),C.init(),H.push(C),nt.enabled===!0&&nt.isPresenting===!0){const ue=b.xr.getDepthSensingMesh();ue!==null&&wi(ue,N,-1/0,b.sortObjects)}wi(x,N,0,b.sortObjects),C.finish(),k!==null&&k.updateLights(L.state.lightsArray),b.sortObjects===!0&&C.sort(we,Ve),qt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,qt&&ot.addToRenderList(C,x),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),dt===!0&&et.beginShadows();const Y=L.state.shadowsArray;if(tt.render(Y,x,N),dt===!0&&et.endShadows(),(q&&y.hasRenderPass())===!1){const ue=C.opaque,le=C.transmissive;if(L.setupLights(),N.isArrayCamera){const ge=N.cameras;if(le.length>0)for(let _e=0,Te=ge.length;_e<Te;_e++){const We=ge[_e];Cs(ue,le,x,We)}qt&&ot.render(x);for(let _e=0,Te=ge.length;_e<Te;_e++){const We=ge[_e];us(C,x,We,We.viewport)}}else le.length>0&&Cs(ue,le,x,N),qt&&ot.render(x),us(C,x,N)}O!==null&&T===0&&(pe.updateMultisampleRenderTarget(O),pe.updateRenderTargetMipmap(O)),q&&y.end(b),x.isScene===!0&&x.onAfterRender(b,x,N),Ge.resetDefaultState(),S=-1,I=null,w.pop(),w.length>0?(L=w[w.length-1],pe.setTextureUnits(L.state.textureUnits),dt===!0&&et.setGlobalState(b.clippingPlanes,L.state.camera)):L=null,H.pop(),H.length>0?C=H[H.length-1]:C=null,k!==null&&k.renderEnd()};function wi(x,N,$,q){if(x.visible===!1)return;if(x.layers.test(N.layers)){if(x.isGroup)$=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(N);else if(x.isLightProbeGrid)L.pushLightProbeGrid(x);else if(x.isLight)L.pushLight(x),x.castShadow&&L.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||x.intersectsFrustum(st)){q&&Gt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(at);const ue=ve.update(x),le=x.material;le.visible&&C.push(x,ue,le,$,Gt.z,null,N)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||x.intersectsFrustum(st))){const ue=ve.update(x),le=x.material;if(q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Gt.copy(x.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Gt.copy(ue.boundingSphere.center)),Gt.applyMatrix4(x.matrixWorld).applyMatrix4(at)),Array.isArray(le)){const ge=ue.groups;for(let _e=0,Te=ge.length;_e<Te;_e++){const We=ge[_e],Ee=le[We.materialIndex];Ee&&Ee.visible&&C.push(x,ue,Ee,$,Gt.z,We,N)}}else le.visible&&C.push(x,ue,le,$,Gt.z,null,N)}}const re=x.children;for(let ue=0,le=re.length;ue<le;ue++)wi(re[ue],N,$,q)}function us(x,N,$,q){const{opaque:Y,transmissive:re,transparent:ue}=x;L.setupLightsView($),dt===!0&&et.setGlobalState(b.clippingPlanes,$),q&&A.viewport(R.copy(q)),Y.length>0&&ds(Y,N,$),re.length>0&&ds(re,N,$),ue.length>0&&ds(ue,N,$),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Cs(x,N,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[q.id]===void 0){const Ee=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[q.id]=new An(1,1,{generateMipmaps:!0,type:Ee?Un:ni,minFilter:Hs,samples:Math.max(4,X.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}const re=L.state.transmissionRenderTarget[q.id],ue=q.viewport||R;re.setSize(ue.z*b.transmissionResolutionScale,ue.w*b.transmissionResolutionScale);const le=b.getRenderTarget(),ge=b.getActiveCubeFace(),_e=b.getActiveMipmapLevel();b.setRenderTarget(re),b.getClearColor(he),Me=b.getClearAlpha(),Me<1&&b.setClearColor(16777215,.5),b.clear(),qt&&ot.render($);const Te=b.toneMapping;b.toneMapping=Bi;const We=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),L.setupLightsView(q),dt===!0&&et.setGlobalState(b.clippingPlanes,q),ds(x,$,q),pe.updateMultisampleRenderTarget(re),pe.updateRenderTargetMipmap(re),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let lt=0,Et=N.length;lt<Et;lt++){const pt=N[lt],{object:xt,geometry:Ue,material:Re,group:ht}=pt;if(Re.side===li&&xt.layers.test(q.layers)){const $e=Re.side;Re.side=Yn,Re.needsUpdate=!0,Rs(xt,$,q,Ue,Re,ht),Re.side=$e,Re.needsUpdate=!0,Ee=!0}}Ee===!0&&(pe.updateMultisampleRenderTarget(re),pe.updateRenderTargetMipmap(re))}b.setRenderTarget(le,ge,_e),b.setClearColor(he,Me),We!==void 0&&(q.viewport=We),b.toneMapping=Te}function ds(x,N,$){const q=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,re=x.length;Y<re;Y++){const ue=x[Y],{object:le,geometry:ge,group:_e}=ue;let Te=ue.material;Te.allowOverride===!0&&q!==null&&(Te=q),le.layers.test($.layers)&&Rs(le,N,$,ge,Te,_e)}}function Rs(x,N,$,q,Y,re){k!==null&&Y.isNodeMaterial&&k.setObject(x,Y),x.onBeforeRender(b,N,$,q,Y,re),x.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),Y.onBeforeRender(b,N,$,q,x,re),Y.transparent===!0&&Y.side===li&&Y.forceSinglePass===!1?(Y.side=Yn,Y.needsUpdate=!0,b.renderBufferDirect($,N,q,Y,x,re),Y.side=Ws,Y.needsUpdate=!0,b.renderBufferDirect($,N,q,Y,x,re),Y.side=li):b.renderBufferDirect($,N,q,Y,x,re),x.onAfterRender(b,N,$,q,Y,re)}function hs(x,N,$){N.isScene!==!0&&(N=dn);const q=ce.get(x),Y=L.state.lights,re=L.state.shadowsArray,ue=Y.state.version,le=Pe.getParameters(x,Y.state,re,N,$,L.state.lightProbeGridArray),ge=Pe.getProgramCacheKey(le);let _e=q.programs;q.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,q.fog=N.fog;const Te=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;q.envMap=Ce.get(x.envMap||q.environment,Te),q.envMapRotation=q.environment!==null&&x.envMap===null?N.environmentRotation:x.envMapRotation,_e===void 0&&(x.addEventListener("dispose",on),_e=new Map,q.programs=_e);let We=_e.get(ge);if(We!==void 0){if(q.currentProgram===We&&q.lightsStateVersion===ue)return xe(x,le),We}else le.uniforms=Pe.getUniforms(x),k!==null&&x.isNodeMaterial&&k.build(x,$,le),x.onBeforeCompile(le,b),We=Pe.acquireProgram(le,ge),_e.set(ge,We),q.uniforms=le.uniforms;const Ee=q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ee.clippingPlanes=et.uniform),xe(x,le),q.needsLights=jt(x),q.lightsStateVersion=ue,q.needsLights&&(Ee.ambientLightColor.value=Y.state.ambient,Ee.lightProbe.value=Y.state.probe,Ee.sunLights.value=Y.state.sun,Ee.sunLightShadows.value=Y.state.sunShadow,Ee.directionalLights.value=Y.state.directional,Ee.directionalLightShadows.value=Y.state.directionalShadow,Ee.spotLights.value=Y.state.spot,Ee.spotLightShadows.value=Y.state.spotShadow,Ee.rectAreaLights.value=Y.state.rectArea,Ee.ltc_1.value=Y.state.rectAreaLTC1,Ee.ltc_2.value=Y.state.rectAreaLTC2,Ee.pointLights.value=Y.state.point,Ee.pointLightShadows.value=Y.state.pointShadow,Ee.hemisphereLights.value=Y.state.hemi,Ee.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ee.sunShadowCascade.value=Y.state.sunShadowCascade,Ee.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ee.spotLightMatrix.value=Y.state.spotLightMatrix,Ee.spotLightMap.value=Y.state.spotLightMap,Ee.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.lightProbeGrid=L.state.lightProbeGridArray.length>0,q.currentProgram=We,q.uniformsList=null,We}function Ps(x){if(x.uniformsList===null){const N=x.currentProgram.getUniforms();x.uniformsList=ka.seqWithValue(N.seq,x.uniforms)}return x.uniformsList}function xe(x,N){const $=ce.get(x);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function _n(x,N){if(x.length===0)return null;if(x.length===1)return x[0].texture!==null?x[0]:null;M.setFromMatrixPosition(N.matrixWorld);for(let $=0,q=x.length;$<q;$++){const Y=x[$];if(Y.texture!==null&&Y.boundingBox.containsPoint(M))return Y}return null}function Ls(x,N,$,q,Y){N.isScene!==!0&&(N=dn),pe.resetTextureUnits();const re=N.fog,ue=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?N.environment:null,le=O===null?b.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Bt.workingColorSpace,ge=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,_e=Ce.get(q.envMap||ue,ge),Te=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,We=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ee=!!$.morphAttributes.position,lt=!!$.morphAttributes.normal,Et=!!$.morphAttributes.color;let pt=Bi;q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(pt=b.toneMapping);const xt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ue=xt!==void 0?xt.length:0,Re=ce.get(q),ht=L.state.lights;if(dt===!0&&(wt===!0||x!==I)){const mt=x===I&&q.id===S;et.setState(q,x,mt)}let $e=!1;q.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==ht.state.version||Re.outputColorSpace!==le||Y.isBatchedMesh&&Re.batching===!1||!Y.isBatchedMesh&&Re.batching===!0||Y.isBatchedMesh&&Re.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Re.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Re.instancing===!1||!Y.isInstancedMesh&&Re.instancing===!0||Y.isSkinnedMesh&&Re.skinning===!1||!Y.isSkinnedMesh&&Re.skinning===!0||Y.isInstancedMesh&&Re.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Re.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Re.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Re.instancingMorph===!1&&Y.morphTexture!==null||Re.envMap!==_e||q.fog===!0&&Re.fog!==re||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==et.numPlanes||Re.numIntersection!==et.numIntersection)||Re.vertexAlphas!==Te||Re.vertexTangents!==We||Re.morphTargets!==Ee||Re.morphNormals!==lt||Re.morphColors!==Et||Re.toneMapping!==pt||Re.morphTargetsCount!==Ue||!!Re.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&($e=!0):($e=!0,Re.__version=q.version);let Qe=Re.currentProgram;$e===!0&&(Qe=hs(q,N,Y),k&&q.isNodeMaterial&&k.onUpdateProgram(q,Qe,Re));let At=!1,Mt=!1,De=!1;const Ke=Qe.getUniforms(),Ze=Re.uniforms;if(A.useProgram(Qe.program)&&(At=!0,Mt=!0,De=!0),q.id!==S&&(S=q.id,Mt=!0),Re.needsLights){const mt=_n(L.state.lightProbeGridArray,Y);Re.lightProbeGrid!==mt&&(Re.lightProbeGrid=mt,Mt=!0)}if(At||I!==x){A.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Ke.setValue(te,"projectionMatrix",x.projectionMatrix),Ke.setValue(te,"viewMatrix",x.matrixWorldInverse);const ft=Ke.map.cameraPosition;ft!==void 0&&ft.setValue(te,vt.setFromMatrixPosition(x.matrixWorld)),X.logarithmicDepthBuffer&&Ke.setValue(te,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ke.setValue(te,"isOrthographic",x.isOrthographicCamera===!0),I!==x&&(I=x,Mt=!0,De=!0)}if(Re.needsLights&&(ht.state.sunShadowMap.length>0&&Ke.setValue(te,"sunShadowMap",ht.state.sunShadowMap,pe),ht.state.directionalShadowMap.length>0&&Ke.setValue(te,"directionalShadowMap",ht.state.directionalShadowMap,pe),ht.state.spotShadowMap.length>0&&Ke.setValue(te,"spotShadowMap",ht.state.spotShadowMap,pe),ht.state.pointShadowMap.length>0&&Ke.setValue(te,"pointShadowMap",ht.state.pointShadowMap,pe)),Y.isSkinnedMesh){Ke.setOptional(te,Y,"bindMatrix"),Ke.setOptional(te,Y,"bindMatrixInverse");const mt=Y.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),Ke.setValue(te,"boneTexture",mt.boneTexture,pe))}Y.isBatchedMesh&&(Ke.setOptional(te,Y,"batchingTexture"),Ke.setValue(te,"batchingTexture",Y._matricesTexture,pe),Ke.setOptional(te,Y,"batchingIdTexture"),Ke.setValue(te,"batchingIdTexture",Y._indirectTexture,pe),Ke.setOptional(te,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ke.setValue(te,"batchingColorTexture",Y._colorsTexture,pe));const Ot=$.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&ne.update(Y,$,Qe),(Mt||Re.receiveShadow!==Y.receiveShadow)&&(Re.receiveShadow=Y.receiveShadow,Ke.setValue(te,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&N.environment!==null&&(Ze.envMapIntensity.value=N.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=sM()),Mt){if(Ke.setValue(te,"toneMappingExposure",b.toneMappingExposure),Re.needsLights&&xn(Ze,De),re&&q.fog===!0&&je.refreshFogUniforms(Ze,re),je.refreshMaterialUniforms(Ze,q,ee,J,L.state.transmissionRenderTarget[x.id]),Re.needsLights&&Re.lightProbeGrid){const mt=Re.lightProbeGrid;Ze.probesSH.value=mt.texture,Ze.probesMin.value.copy(mt.boundingBox.min),Ze.probesMax.value.copy(mt.boundingBox.max),Ze.probesResolution.value.copy(mt.resolution)}ka.upload(te,Ps(Re),Ze,pe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ka.upload(te,Ps(Re),Ze,pe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ke.setValue(te,"center",Y.center),Ke.setValue(te,"modelViewMatrix",Y.modelViewMatrix),Ke.setValue(te,"normalMatrix",Y.normalMatrix),Ke.setValue(te,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const mt=q.uniformsGroups;for(let ft=0,St=mt.length;ft<St;ft++){const tn=mt[ft];ye.update(tn,Qe),ye.bind(tn,Qe)}}return Qe}function xn(x,N){x.ambientLightColor.needsUpdate=N,x.lightProbe.needsUpdate=N,x.sunLights.needsUpdate=N,x.sunLightShadows.needsUpdate=N,x.directionalLights.needsUpdate=N,x.directionalLightShadows.needsUpdate=N,x.pointLights.needsUpdate=N,x.pointLightShadows.needsUpdate=N,x.spotLights.needsUpdate=N,x.spotLightShadows.needsUpdate=N,x.rectAreaLights.needsUpdate=N,x.hemisphereLights.needsUpdate=N}function jt(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(x,N,$){const q=ce.get(x);q.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ce.get(x.texture).__webglTexture=N,ce.get(x.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,N){const $=ce.get(x);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(x,N=0,$=0){O=x,G=N,T=$;let q=null,Y=!1,re=!1;if(x){const le=ce.get(x);if(le.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(te.FRAMEBUFFER,le.__webglFramebuffer),R.copy(x.viewport),j.copy(x.scissor),ae=x.scissorTest,A.viewport(R),A.scissor(j),A.setScissorTest(ae),S=-1;return}else if(le.__webglFramebuffer===void 0)pe.setupRenderTarget(x);else if(le.__hasExternalTextures)pe.rebindTextures(x,ce.get(x.texture).__webglTexture,ce.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Te=x.depthTexture;if(le.__boundDepthTexture!==Te){if(Te!==null&&ce.has(Te)&&(x.width!==Te.image.width||x.height!==Te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(x)}}const ge=x.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(re=!0);const _e=ce.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(_e[N])?q=_e[N][$]:q=_e[N],Y=!0):x.samples>0&&pe.useMultisampledRTT(x)===!1?q=ce.get(x).__webglMultisampledFramebuffer:Array.isArray(_e)?q=_e[$]:q=_e,R.copy(x.viewport),j.copy(x.scissor),ae=x.scissorTest}else R.copy(Ae).multiplyScalar(ee).floor(),j.copy(ct).multiplyScalar(ee).floor(),ae=gt;if($!==0&&(q=V),A.bindFramebuffer(te.FRAMEBUFFER,q)&&A.drawBuffers(x,q),A.viewport(R),A.scissor(j),A.setScissorTest(ae),Y){const le=ce.get(x.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+N,le.__webglTexture,$)}else if(re){const le=N;for(let ge=0;ge<x.textures.length;ge++){const _e=ce.get(x.textures[ge]);te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0+ge,_e.__webglTexture,$,le)}}else if(x!==null&&$!==0){const le=ce.get(x.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,le.__webglTexture,$)}S=-1};function F(x){const N=ce.get(x);return(N.__readFormat!==x.format||N.__readType!==x.type)&&(N.__readFormat=x.format,N.__readType=x.type,N.__formatReadable=X.textureFormatReadable(x.format),N.__typeReadable=X.textureTypeReadable(x.type)),N}this.readRenderTargetPixels=function(x,N,$,q,Y,re,ue,le=0){if(!(x&&x.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=ce.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ue!==void 0&&(ge=ge[ue]),ge){A.bindFramebuffer(te.FRAMEBUFFER,ge);try{const _e=x.textures[le],Te=_e.format,We=_e.type;x.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+le);const Ee=F(_e);if(Ee.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=x.width-q&&$>=0&&$<=x.height-Y&&te.readPixels(N,$,q,Y,Ne.convert(Te),Ne.convert(We),re)}finally{const _e=O!==null?ce.get(O).__webglFramebuffer:null;A.bindFramebuffer(te.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(x,N,$,q,Y,re,ue,le=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=ce.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ue!==void 0&&(ge=ge[ue]),ge)if(N>=0&&N<=x.width-q&&$>=0&&$<=x.height-Y){A.bindFramebuffer(te.FRAMEBUFFER,ge);const _e=x.textures[le],Te=_e.format,We=_e.type;x.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+le);const Ee=F(_e);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=te.createBuffer();te.bindBuffer(te.PIXEL_PACK_BUFFER,lt),te.bufferData(te.PIXEL_PACK_BUFFER,re.byteLength,te.STREAM_READ),te.readPixels(N,$,q,Y,Ne.convert(Te),Ne.convert(We),0),te.bindBuffer(te.PIXEL_PACK_BUFFER,null);const Et=O!==null?ce.get(O).__webglFramebuffer:null;A.bindFramebuffer(te.FRAMEBUFFER,Et);const pt=te.fenceSync(te.SYNC_GPU_COMMANDS_COMPLETE,0);return te.flush(),await Km(te,pt,4),te.bindBuffer(te.PIXEL_PACK_BUFFER,lt),te.getBufferSubData(te.PIXEL_PACK_BUFFER,0,re),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),te.deleteBuffer(lt),te.deleteSync(pt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,N=null,$=0){const q=Math.pow(2,-$),Y=Math.floor(x.image.width*q),re=Math.floor(x.image.height*q),ue=N!==null?N.x:0,le=N!==null?N.y:0;pe.setTexture2D(x,0),te.copyTexSubImage2D(te.TEXTURE_2D,$,0,0,ue,le,Y,re),A.unbindTexture()},this.copyTextureToTexture=function(x,N,$=null,q=null,Y=0,re=0){let ue,le,ge,_e,Te,We,Ee,lt,Et;const pt=x.isCompressedTexture?x.mipmaps[re]:x.image;if($!==null)ue=$.max.x-$.min.x,le=$.max.y-$.min.y,ge=$.isBox3?$.max.z-$.min.z:1,_e=$.min.x,Te=$.min.y,We=$.isBox3?$.min.z:0;else{const Ze=Math.pow(2,-Y);ue=Math.floor(pt.width*Ze),le=Math.floor(pt.height*Ze),x.isDataArrayTexture?ge=pt.depth:x.isData3DTexture?ge=Math.floor(pt.depth*Ze):ge=1,_e=0,Te=0,We=0}q!==null?(Ee=q.x,lt=q.y,Et=q.z):(Ee=0,lt=0,Et=0);const xt=Ne.convert(N.format),Ue=Ne.convert(N.type);let Re;N.isData3DTexture?(pe.setTexture3D(N,0),Re=te.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(pe.setTexture2DArray(N,0),Re=te.TEXTURE_2D_ARRAY):(pe.setTexture2D(N,0),Re=te.TEXTURE_2D),A.activeTexture(te.TEXTURE0),A.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(te.UNPACK_ALIGNMENT,N.unpackAlignment);const ht=A.getParameter(te.UNPACK_ROW_LENGTH),$e=A.getParameter(te.UNPACK_IMAGE_HEIGHT),Qe=A.getParameter(te.UNPACK_SKIP_PIXELS),At=A.getParameter(te.UNPACK_SKIP_ROWS),Mt=A.getParameter(te.UNPACK_SKIP_IMAGES);A.pixelStorei(te.UNPACK_ROW_LENGTH,pt.width),A.pixelStorei(te.UNPACK_IMAGE_HEIGHT,pt.height),A.pixelStorei(te.UNPACK_SKIP_PIXELS,_e),A.pixelStorei(te.UNPACK_SKIP_ROWS,Te),A.pixelStorei(te.UNPACK_SKIP_IMAGES,We);const De=x.isDataArrayTexture||x.isData3DTexture,Ke=N.isDataArrayTexture||N.isData3DTexture;if(x.isDepthTexture){const Ze=ce.get(x),Ot=ce.get(N),mt=ce.get(Ze.__renderTarget),ft=ce.get(Ot.__renderTarget);A.bindFramebuffer(te.READ_FRAMEBUFFER,mt.__webglFramebuffer),A.bindFramebuffer(te.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let St=0;St<ge;St++)De&&(te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,ce.get(x).__webglTexture,Y,We+St),te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,ce.get(N).__webglTexture,re,Et+St)),te.blitFramebuffer(_e,Te,ue,le,Ee,lt,ue,le,te.DEPTH_BUFFER_BIT,te.NEAREST);A.bindFramebuffer(te.READ_FRAMEBUFFER,null),A.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else if(Y!==0||x.isRenderTargetTexture||ce.has(x)){const Ze=ce.get(x),Ot=ce.get(N);A.bindFramebuffer(te.READ_FRAMEBUFFER,W),A.bindFramebuffer(te.DRAW_FRAMEBUFFER,U);for(let mt=0;mt<ge;mt++)De?te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Ze.__webglTexture,Y,We+mt):te.framebufferTexture2D(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,Ze.__webglTexture,Y),Ke?te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Ot.__webglTexture,re,Et+mt):te.framebufferTexture2D(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,Ot.__webglTexture,re),Y!==0?te.blitFramebuffer(_e,Te,ue,le,Ee,lt,ue,le,te.COLOR_BUFFER_BIT,te.NEAREST):Ke?te.copyTexSubImage3D(Re,re,Ee,lt,Et+mt,_e,Te,ue,le):te.copyTexSubImage2D(Re,re,Ee,lt,_e,Te,ue,le);A.bindFramebuffer(te.READ_FRAMEBUFFER,null),A.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else Ke?x.isDataTexture||x.isData3DTexture?te.texSubImage3D(Re,re,Ee,lt,Et,ue,le,ge,xt,Ue,pt.data):N.isCompressedArrayTexture?te.compressedTexSubImage3D(Re,re,Ee,lt,Et,ue,le,ge,xt,pt.data):te.texSubImage3D(Re,re,Ee,lt,Et,ue,le,ge,xt,Ue,pt):x.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,re,Ee,lt,ue,le,xt,Ue,pt.data):x.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,re,Ee,lt,pt.width,pt.height,xt,pt.data):te.texSubImage2D(te.TEXTURE_2D,re,Ee,lt,ue,le,xt,Ue,pt);A.pixelStorei(te.UNPACK_ROW_LENGTH,ht),A.pixelStorei(te.UNPACK_IMAGE_HEIGHT,$e),A.pixelStorei(te.UNPACK_SKIP_PIXELS,Qe),A.pixelStorei(te.UNPACK_SKIP_ROWS,At),A.pixelStorei(te.UNPACK_SKIP_IMAGES,Mt),re===0&&N.generateMipmaps&&te.generateMipmap(Re),A.unbindTexture()},this.initRenderTarget=function(x){ce.get(x).__webglFramebuffer===void 0&&pe.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?pe.setTextureCube(x,0):x.isData3DTexture?pe.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?pe.setTexture2DArray(x,0):pe.setTexture2D(x,0),A.unbindTexture()},this.resetState=function(){G=0,T=0,O=null,A.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}}const rM=30,aM={"clear-night":{clouds:0},sunny:{clouds:0},exceptional:{clouds:.5},partlycloudy:{clouds:.45},cloudy:{clouds:1},fog:{clouds:1},windy:{clouds:.6},"windy-variant":{clouds:.8},rainy:{clouds:1,rain:.55},pouring:{clouds:1,rain:1},hail:{clouds:1,rain:.8},lightning:{clouds:1,storm:!0},"lightning-rainy":{clouds:1,rain:.8,storm:!0},snowy:{clouds:1,snow:.7},"snowy-rainy":{clouds:1,rain:.4,snow:.4}};function lM(){const n=document.createElement("canvas");n.width=256,n.height=128;const e=n.getContext("2d"),t=[[70,82,44],[118,64,56],[170,78,46],[205,90,32],[42,96,28],[140,92,44]];for(const[s,o,r]of t){const a=e.createRadialGradient(s,o,r*.15,s,o,r);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.6,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}const i=new Gi(n);return i.colorSpace=rn,i}function cM(n,{center:e,span:t,bounds:i,low:s=()=>!1,host:o=null}){const r=new Ft;r.name="weather",n.add(r);const a=()=>{},l=lM(),u=[],c=7;for(let S=0;S<c;S++){const I=new Es({map:l,transparent:!0,depthWrite:!1,opacity:0,fog:!1}),R=new qs(I);R.raycast=a,R.renderOrder=2;const j=t*(.26+.14*(S*37%10)/10);R.scale.set(j,j*.5,1),R.userData={a:S/c*Math.PI*2+S%2*.3,r:t*(.62+.12*(S%3)),h:4.6+S%3*.9,rank:S*3%c},R.visible=!1,r.add(R),u.push(R)}const h=900,d=new Float32Array(h*6),f=new Float32Array(h*3);for(let S=0;S<h;S++)f[S*3]=Math.random(),f[S*3+1]=Math.random(),f[S*3+2]=Math.random();const m=new an;m.setAttribute("position",new Hn(d,3).setUsage(Mu));const _=new Pp({color:11454719,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),p=new Fg(m,_);p.frustumCulled=!1,p.raycast=a,p.visible=!1,p.renderOrder=3,r.add(p);let g=null;function E(){if(g||!o)return;const S=document.createElement("canvas");S.className="rain-flat",o.insertBefore(S,o.firstChild?.nextSibling||null),g={cvs:S,ctx:S.getContext("2d"),raf:0,last:0,drops:[]};for(let R=0;R<140;R++)g.drops.push({x:Math.random(),y:Math.random(),s:.7+Math.random()*.6});const I=R=>{if(g.raf=requestAnimationFrame(I),R-g.last<1e3/24)return;const j=Math.min(.1,(R-(g.last||R))/1e3);g.last=R;const{cvs:ae,ctx:he}=g,Me=Math.min(1.5,window.devicePixelRatio||1),Ie=ae.clientWidth,J=ae.clientHeight;(ae.width!==Math.round(Ie*Me)||ae.height!==Math.round(J*Me))&&(ae.width=Math.round(Ie*Me),ae.height=Math.round(J*Me)),he.setTransform(Me,0,0,Me,0,0),he.clearRect(0,0,Ie,J);const ee=(M.snow||0)>(M.rain||0),we=Math.min(1,Math.max(M.rain||0,M.snow||0)),Ve=Math.round(g.drops.length*we),Ae=b*.25;he.strokeStyle=ee?"rgba(255,255,255,0.8)":`rgba(174,200,255,${.22+.18*L})`,he.fillStyle="rgba(255,255,255,0.85)",he.lineWidth=1,he.beginPath();for(let ct=0;ct<Ve;ct++){const gt=g.drops[ct];gt.y+=j*(ee?.08:1.1)*gt.s,gt.x+=j*Ae*(ee?.3:1),gt.y>1&&(gt.y-=1,gt.x=Math.random()),gt.x>1?gt.x-=1:gt.x<0&&(gt.x+=1);const st=gt.x*Ie+(ee?Math.sin(R/700+ct)*6:0),dt=gt.y*J;ee?(he.moveTo(st+1.6,dt),he.arc(st,dt,1.6*gt.s,0,Math.PI*2)):(he.moveTo(st,dt),he.lineTo(st-Ae*14,dt-16*gt.s))}ee?he.fill():he.stroke()};g.raf=requestAnimationFrame(I)}function P(){g&&(cancelAnimationFrame(g.raf),g.cvs.remove(),g=null)}let M={clouds:0},C=0,L=1,H=0,w=6,y=3,b=.15,B=0,k=0,V=0,W=3;const U=t*.62;function G(S){const I=M.rain||0,R=M.snow||0,j=Math.round(h*Math.min(1,Math.max(I,R)));m.setDrawRange(0,j*2);const ae=R>I?1.4:9,he=R>I?.06:.32;for(let Me=0;Me<j;Me++){const Ie=Me*3,J=e.x-U+f[Ie]*U*2,ee=e.z-U+f[Ie+2]*U*2,we=J>i.minX&&J<i.maxX&&ee>i.minZ&&ee<i.maxZ,Ve=w-(we?y:H);f[Ie+1]=(f[Ie+1]+S*ae/Ve)%1;const Ae=f[Ie+1],ct=R>I?Math.sin(k*1.3+Me)*.12:0,gt=J+b*Ae*.6+ct,st=ee+B*Ae*.6,dt=w-Ae*Ve,wt=Me*6;d[wt]=gt,d[wt+1]=dt,d[wt+2]=st,d[wt+3]=gt-b*he*.6,d[wt+4]=dt+he,d[wt+5]=st-B*he*.6}m.attributes.position.needsUpdate=!0,_.color.set(R>I?16777215:11454719),_.opacity=(R>I?.85:.38)*(.6+.4*L)}function T(){const S=new qe("#5d6679").lerp(new qe(M.rain||M.storm?"#c9ced8":"#ffffff"),L);u.forEach(I=>{const R=I.userData.rank<Math.round(C*c)?1:0;I.material.opacity=R*(.42+.3*L)*Math.min(1,C*1.6),I.material.color.copy(S),V>0&&I.material.color.lerp(new qe("#ffffff"),V),I.visible=I.material.opacity>.01})}function O(){for(const S of u){const{a:I,r:R,h:j}=S.userData;S.position.set(e.x+Math.cos(I)*R,H+j,e.z+Math.sin(I)*R)}}return{root:r,set(S){M={clouds:0,...S?aM[S.condition]||{}:{}};const I=Number(S?.windBearing),R=Math.min(1.2,(Number(S?.windSpeed)||10)/30);if(Number.isFinite(I)){const j=(I+180)*Math.PI/180;b=Math.sin(j)*R,B=-Math.cos(j)*R}this.refresh(),O(),T()},refresh(){const S=!!(M.rain||M.snow);p.visible=S&&!s(),p.visible&&G(0),S&&s()?E():P()},place(S,I){H=S.elevation,y=H+(S.wallHeight||3)+.05,w=y+3.5,L=I,O(),T(),p.visible&&G(0)},get overcast(){return M.clouds||0},get flash(){return V},get animating(){return p.visible||!!M.storm||Math.abs(C-(M.clouds||0))>.01||V>0},update(S){k+=S;let I=!1;const R=M.clouds||0;if(Math.abs(C-R)>.01?(C+=(R-C)*(1-Math.exp(-S*1.5)),I=!0):C!==R&&(C=R,I=!0),C>0)for(const j of u)j.userData.a+=S*.012;return M.storm&&(W-=S,W<=0&&(V=1,W=4+Math.random()*8)),V>0&&(V=Math.max(0,V-S*3.2),I=!0),C>0&&(O(),T()),p.visible&&(G(S),I=!0),I},dispose(){P(),l.dispose(),m.dispose(),_.dispose(),u.forEach(S=>S.material.dispose()),r.parent?.remove(r)}}}const uM=new URL("media/acs-tv.jpg",document.baseURI).href;class _l{constructor(){this.color=new qe("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new Yg().load(uM,e=>{try{const t=document.createElement("canvas");t.width=t.height=8;const i=t.getContext("2d");i.drawImage(e.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let u=0;u<s.length;u+=4)o+=s[u],r+=s[u+1],a+=s[u+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,rn).multiplyScalar(2.2)}catch{}this.pending=!0,_l.onReady?.()}),this.texture.colorSpace=rn}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const Ba={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ko{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const dM=new ml(-1,1,1,-1,0,1);class hM extends an{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}}const fM=new hM;class xl{constructor(e){this._mesh=new ut(fM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class pM extends ko{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ys.clone(e.uniforms),this.material=new pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new xl(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qh extends ko{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class mM extends ko{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class gM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new it);this._width=i.width,this._height=i.height,t=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pM(Ba),this.copyPass.material.blending=ki,this.timer=new nv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qh!==void 0&&(r instanceof Qh?i=!0:r instanceof mM&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class vM extends ko{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const _M={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Uo extends ko{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new it(e.x,e.y):new it(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new An(o,r,{type:Un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new An(o,r,{type:Un,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new An(o,r,{type:Un,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=_M;this.highPassUniforms=Ys.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new it(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ys.clone(Ba.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader,premultipliedAlpha:!0,blending:Wa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new ui,this._fsQuad=new xl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new it(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Uo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Uo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<e;r+=2){const a=t[r],l=r+1<e?t[r+1]:0,u=a+l;s.push((r*a+(r+1)*l)/u),o.push(u)}return new pn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}}Uo.BlurDirectionX=new it(1,0);Uo.BlurDirectionY=new it(0,1);const fa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class xM extends ko{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ys.clone(fa.uniforms),this.material=new Up({name:fa.name,uniforms:this.uniforms,vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader}),this._fsQuad=new xl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===Vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ju?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ju?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ed?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===td?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Qo=new K;function ai(n,e,t,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Qo.copy(e),Qo[i]=0,Qo.normalize();const u=.5*r/(r+a),c=1-Qo.angleTo(n)/l;return Math.sign(Qo[t])===1?c*u:a/(r+a)+u+u*(1-c)}class Md extends Gn{constructor(e=1,t=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(e/2,t/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new K,u=new K,c=new K(e,t,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,_=new K,p=.5/r;for(let g=0,E=0;g<h.length;g+=3,E+=2)switch(l.fromArray(h,g),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),h[g+0]=c.x*Math.sign(l.x)+u.x*o,h[g+1]=c.y*Math.sign(l.y)+u.y*o,h[g+2]=c.z*Math.sign(l.z)+u.z*o,d[g+0]=u.x,d[g+1]=u.y,d[g+2]=u.z,Math.floor(g/m)){case 0:_.set(1,0,0),f[E+0]=ai(_,u,"z","y",o,i),f[E+1]=1-ai(_,u,"y","z",o,t);break;case 1:_.set(-1,0,0),f[E+0]=1-ai(_,u,"z","y",o,i),f[E+1]=1-ai(_,u,"y","z",o,t);break;case 2:_.set(0,1,0),f[E+0]=1-ai(_,u,"x","z",o,e),f[E+1]=ai(_,u,"z","x",o,i);break;case 3:_.set(0,-1,0),f[E+0]=1-ai(_,u,"x","z",o,e),f[E+1]=1-ai(_,u,"z","x",o,i);break;case 4:_.set(0,0,1),f[E+0]=1-ai(_,u,"x","y",o,e),f[E+1]=1-ai(_,u,"y","x",o,t);break;case 5:_.set(0,0,-1),f[E+0]=ai(_,u,"x","y",o,e),f[E+1]=1-ai(_,u,"y","x",o,t);break}}static fromJSON(e){return new Md(e.width,e.height,e.depth,e.segments,e.radius)}}const ef=new Map,bd=new WeakSet,yM=n=>bd.has(n);function ie(n,{rough:e=.85,metal:t=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,e,t,i,s,o].join("|");let a=ef.get(r);return a||(a=new di({color:n,roughness:e,metalness:t}),i&&(a.emissive=new qe(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),bd.add(a),ef.set(r,a)),a}function Q(n,e,t,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,e,t)/2-.001)),r=o>.002?new Md(n,e,t,2,o):new Gn(n,e,t);return r.translate(0,e/2,0),new ut(r,i)}function Je(n,e,t,i,s=28){const o=new Wn(n,e,t,s);return o.translate(0,t/2,0),new ut(o,i)}function z(n,e=0,t=0,i=0){return n.position.set(e,t,i),n}function Ts(n){let e=n>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const tf=2.4;function Bo(n,e){const t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);const i=new Gi(t);return i.wrapS=i.wrapT=$a,i.colorSpace=rn,i.anisotropy=8,i}function Ks(n,e){const t=new qe(n),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+e))),`#${t.getHexString()}`}function nf(n){return Bo(1024,(e,t)=>{const i=Ts(n.length*97+n.charCodeAt(3)),s=16,o=t/s;for(let r=0;r<s;r++){let a=-i()*t*.5;for(;a<t;){const l=t*(.35+i()*.35);e.fillStyle=Ks(n,(i()-.5)*.09),e.fillRect(a,r*o,l,o),e.fillStyle="rgba(0,0,0,0.28)",e.fillRect(a,r*o,1.5,o),e.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=r*o+i()*o;e.beginPath(),e.moveTo(a,c),e.lineTo(a+l,c+(i()-.5)*3),e.stroke()}a+=l}e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(0,r*o,t,1.5)}})}function sf(n,e,t){return Bo(512,(i,s)=>{const o=Ts(e*31+n.charCodeAt(2)),r=s/e;i.fillStyle=t,i.fillRect(0,0,s,s);for(let a=0;a<e;a++)for(let l=0;l<e;l++)i.fillStyle=Ks(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function MM(){return Bo(512,(n,e)=>{const t=Ts(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,e,e);const i=12,s=e/6,o=e/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<e+s;l+=s)n.fillStyle=Ks("#9b958c",(t()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function bM(){return Bo(512,(n,e)=>{const t=Ts(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,e,e);for(let i=0;i<9e3;i++)n.fillStyle=Ks("#5d8a44",(t()-.5)*.18),n.fillRect(t()*e,t()*e,1.5,3)})}function SM(){return Bo(512,(n,e)=>{const t=Ts(9091),i=2,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ks("#ecebe7",(t()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+t()*.18})`,n.lineWidth=.6+t()*1.6;let l=o*s+t()*s,u=r*s;for(n.beginPath(),n.moveTo(l,u);u<(r+1)*s;)l+=(t()-.5)*34,u+=10+t()*18,n.lineTo(l,u);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,e),n.fillRect(0,o*s-.75,e,1.5)})}function wM(){return Bo(512,(n,e)=>{const t=Ts(5150),i=4,s=e/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ks("#6b7079",(t()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=Ks("#6b7079",(t()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+t()*s,r*s+t()*s,l?3:1,l?1:3)}}})}const of={marble:SM,carpet:wM,paving:MM,grass:bM,oak:()=>nf("#c7a47c"),walnut:()=>nf("#94705a"),tile:()=>sf("#d5dade",4,"#aab0b8"),stone:()=>sf("#a2a7ae",3,"#7c828b")},pa=new Map;function EM(n){const e=of[n]?n:"oak";return pa.has(e)||(pa.set(e,new di({map:of[e](),roughness:e==="marble"?.28:e==="tile"||e==="stone"?.55:e==="grass"||e==="paving"||e==="carpet"?.95:.75})),bd.add(pa.get(e))),pa.get(e)}function TM(n,e){const t=new Hi(n.w,n.d);t.rotateX(-Math.PI/2),t.translate(n.x+n.w/2,0,n.z+n.d/2);const i=t.attributes.position,s=t.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/tf,i.getZ(r)/tf);const o=new ut(t,EM(e));return o.receiveShadow=!0,o}const To=.2,Xp=.1,rf=.14,Mo=1e-4,af=.15,lf=.05,AM=.28,er=n=>Math.round(n*1e3);function CM(n){const e=new Map,t=(a,l)=>{const u=`${a}:${er(l)}`;return e.has(u)||e.set(u,{axis:a,c:l,edges:[],openings:[]}),e.get(u)};for(const a of n.roomParts)t("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),t("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),t("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),t("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${er(a.from[1])}`:`z:${er(a.from[0])}`,c=e.get(u);if(!c)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of e.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[er(c.a),er(c.b)]))].sort((c,h)=>c-h).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const h=(l[c]+l[c+1])/2,d=a.edges.filter(_=>_.a<h&&h<_.b);if(!d.length||d.length>1&&d.every(_=>_.room===d[0].room))continue;const f={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},m=u[u.length-1];m&&Math.abs(m.b-f.a)<Mo&&m.kind===f.kind&&m.inside===f.inside&&m.opening===f.opening?m.b=f.b:u.push(f)}u.forEach((c,h)=>{c.freeA=!(u[h-1]&&Math.abs(u[h-1].b-c.a)<Mo),c.freeB=!(u[h+1]&&Math.abs(u[h+1].a-c.b)<Mo)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?To:Xp)/2,r=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<Mo&&u.a-Mo<=a.c&&a.c<=u.b+Mo);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function RM(n){const e=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,u,c,h,d,f]of a){const m=d==="h"?u:l;let _=[[d==="h"?l:u,d==="h"?c:h]];for(const p of n){if(!(d==="h"?f<0?Math.abs(p.z+p.d-m)<1e-6:Math.abs(p.z-m)<1e-6:f<0?Math.abs(p.x+p.w-m)<1e-6:Math.abs(p.x-m)<1e-6))continue;const[E,P]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];_=_.flatMap(([M,C])=>[[M,Math.min(C,E)],[Math.max(M,P),C]].filter(([L,H])=>H-L>1e-6))}for(const[p,g]of _)e.push(d==="h"?[p,m,g,m]:[m,p,m,g])}}return e}function PM(n,e=n.levels[0]){const t=new Ft,i=[],s=e.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(b=>b.level===e.id),a=n.openings.filter(b=>b.level===e.id),{minX:l,minZ:u,maxX:c,maxZ:h}=e.bounds;if(e.elevation===0){const b=Q(c-l+.7,.3,h-u+.7,ie("#141927",{rough:.9}),{r:.12});z(b,(l+c)/2,-.305,(u+h)/2),b.receiveShadow=!0,t.add(b)}else{const b=ie("#1d2232",{rough:.9});for(const B of r){const k=Q(B.w+To,Va-.01,B.d+To,b,{r:0});z(k,B.x+B.w/2,-Va,B.z+B.d/2),k.receiveShadow=!0,t.add(k)}}for(const b of r){const B=TM(b,b.floor);B.userData={kind:"room",id:b.id},i.push(B),t.add(B)}const d=new ui({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:li}),f=o+.06;for(const b of new Set(r.filter(B=>B.active===!1).map(B=>B.id))){const B=r.filter(k=>k.id===b);for(const k of B){const V=new ut(new Hi(k.w,k.d),d);V.rotation.x=-Math.PI/2,V.position.set(k.x+k.w/2,f+.002,k.z+k.d/2),V.renderOrder=5,t.add(V)}for(const[k,V,W,U]of RM(B)){const G=Math.hypot(W-k,U-V),T=new ut(new Hi(G,f),d);T.position.set((k+W)/2,f/2+.002,(V+U)/2),V===U?T.rotation.y=0:T.rotation.y=Math.PI/2,T.renderOrder=5,t.add(T)}}const m=ie(e.wallColor||"#e7e3db",{rough:.95}),_=ie("#262b3a",{rough:.8}),p=[m,m,_,m,m,m],g=new ui({colorWrite:!1,depthWrite:!1}),E=new di({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),P=ie("#2c3142",{rough:.6}),M=(b,B,k,V,W,U,G=p,T=t)=>{const O=k-B,S=b.axis==="x"?new Gn(O,W-V,U):new Gn(U,W-V,O),I=new ut(S,G),R=(B+k)/2;return I.position.set(b.axis==="x"?R:b.c,(V+W)/2,b.axis==="x"?b.c:R),I.castShadow=I.receiveShadow=!0,T.add(I),I},C=new Map,L=(b,B)=>{const k=`${b},${B}`;if(!C.has(k)){const V={nx:b,nz:B,tall:new Ft,curb:new Ft,near:null,up:1};t.add(V.tall,V.curb),C.set(k,V)}return C.get(k)},H=r.filter(b=>!b.outdoor);for(const b of CM({roomParts:H,openings:a})){const B=b.kind==="exterior",k=B?To:Xp,V=b.a-b.extA,W=b.b+b.extB,U=b.opening?.type;let G=t;if(B&&U!=="open"){const O=(S,I)=>{const R=M(b,V,W,S,I,k+.02,g,t);R.receiveShadow=!1};U==="window"?(O(0,b.opening.sill),O(Math.min(b.opening.head,s),s+.05)):O(0,s+.05)}if(B){const O=L(b.axis==="z"?-b.inside:0,b.axis==="x"?-b.inside:0);U!=="door"&&M(b,V,W,0,rf,k,p,O.curb),G=O.tall}if(U==="door"||U==="open")continue;const T=B?s:o;if(U==="window"&&B){const{sill:O,head:S}=b.opening;M(b,V,W,0,O,k,p,G),M(b,V,W,Math.min(S,s),s,k,p,G);const I=M(b,V,W,O,S,.03,E,G);I.castShadow=!1;const R=.05,j=[[V,V+R,O,S],[W-R,W,O,S],[V,W,O,O+R],[V,W,S-R,S]];W-V>1.2&&j.push([(V+W)/2-R/2,(V+W)/2+R/2,O,S]);for(const[ae,he,Me,Ie]of j)M(b,ae,he,Me,Ie,.07,P,G);continue}U!=="window"&&(M(b,V,W,0,T,k,p,G),!B&&o<s&&(M(b,V,W,o,s,.04,g).receiveShadow=!1))}for(const b of H){const B=new ut(new Gn(b.w+To,.06,b.d+To),g);B.position.set(b.x+b.w/2,s+.03,b.z+b.d/2),B.castShadow=!0,t.add(B)}const w=rf/s,y=b=>{const B=b.up===0;b.curb.visible=B,b.tall.visible=!B,b.tall.scale.y=w+(1-w)*b.up*b.up*(3-2*b.up)};return{group:t,floors:i,glass:E,view(b,B){for(const k of C.values()){const V=k.nx*b+k.nz*B;k.near===null?(k.near=V>af,k.up=k.near?0:1,y(k)):k.near=V>af+(k.near?-lf:lf)}},update(b){let B=!1,k=!1;for(const V of C.values()){const W=V.near?0:1;if(V.up===W)continue;const U=b/AM;V.up=W>V.up?Math.min(W,V.up+U):Math.max(W,V.up-U),y(V),V.up===W?k=!0:B=!0}return B?"moving":k?"stopped":null}}}const Ms="#a98459",bo="#5a4334",ji="#eceae5",mn="#1b1c21",So="#9a9fa8",en=(...n)=>{const e=new Ft;return e.add(...n.flat().filter(Boolean)),e};function za(n,e=.75){return`#${new qe(n).multiplyScalar(e).getHexString()}`}function Li(n,e,t,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(z(Je(o,o*.8,t,i,10),a*(n/2-s),0,l*(e/2-s)));return r}function cf(n,e,t,i){const s=ie(t,{rough:1}),o=ie(za(t,.82),{rough:1}),r=.2,a=n-r*2,l=[...Li(n,e,.1,ie(mn,{rough:.5}),.08),z(Q(n,.2,e,o,{r:.05}),0,.1,0),z(Q(a,.52,.24,o,{r:.09}),0,.3,-e/2+.12)];for(const c of[-1,1])l.push(z(Q(r,.36,e,o,{r:.08}),c*(n/2-r/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const h=-a/2+u*(c+.5);l.push(z(Q(u-.02,.17,e-.3,s,{r:.06}),h,.3,.1));const d=z(Q(u-.04,.36,.16,s,{r:.07}),h,.46,-e/2+.3);d.rotation.x=-.14,l.push(d)}return en(l)}function ma(n=mn){const e=ie(n,{rough:.7}),t=z(Q(.42,.4,.04,e,{r:.02}),0,.47,-.2);return t.rotation.x=-.1,en(...Li(.42,.42,.44,e,.04,.015),z(Q(.44,.05,.44,e,{r:.02}),0,.42,0),t)}const uf=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],df=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],hf=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function ga({pose:n="stand",look:e=0,shirt:t,pants:i="#232a3a"}={}){const s=ie(t||uf[e%uf.length],{rough:.85}),o=ie(i,{rough:.85}),r=ie(df[e%df.length],{rough:.7}),a=ie(hf[e%hf.length],{rough:.9}),l=ie("#141414",{rough:.6}),u=new ut(new Ii(.105,18,14),r),c=new ut(new Ii(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new Ft;return n==="sit"?(h.add(z(Q(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),z(Q(.3,.47,.12,o,{r:.04}),0,.02,.36),z(Q(.3,.05,.22,l,{r:.02}),0,0,.42),z(Q(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),z(Q(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),z(Q(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),z(Q(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),z(Q(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),z(Q(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),u.position.set(0,.49+.8,-.05)):(h.add(z(Q(.13,.82,.15,o,{r:.05}),-.085,.03,0),z(Q(.13,.82,.15,o,{r:.05}),.085,.03,0),z(Q(.14,.05,.26,l,{r:.02}),-.085,0,.04),z(Q(.14,.05,.26,l,{r:.02}),.085,0,.04),z(Q(.4,.6,.23,s,{r:.08}),0,.82,0),z(Q(.085,.58,.1,s,{r:.04}),-.245,.84,0),z(Q(.085,.58,.1,s,{r:.04}),.245,.84,0),z(Q(.08,.08,.08,r,{r:.03}),0,1.4,0)),u.position.set(0,1.56,0)),c.position.copy(u.position).add(new K(0,.012,-.012)),h.add(u,c),h}function LM(n){return[z(Q(n,.04,.65,ie(Ms,{rough:.55}),{r:.012}),0,.72,0),...Li(n,.65,.72,ie(mn),.06,.02),z(Q(.56,.34,.025,ie(mn,{rough:.3}),{r:.008}),0,.86,-.18),z(Q(.2,.1,.12,ie(mn),{r:.008}),0,.76,-.18)]}function Fs(n,e,t,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(z(Q(.008,e,.006,o,{r:0}),-n/2+n/s*a,t,i));return r}const qp={rug({size:n=[2,1.4],color:e="#3b4a66"}){const t=en(z(Q(n[0],.016,n[1],ie(e,{rough:1}),{r:.006}),0,0,0),z(Q(n[0]-.24,.018,n[1]-.24,ie(za(e,1.18),{rough:1}),{r:.006}),0,0,0));return t.userData.flat=!0,t},sofa({width:n=2.2,color:e="#8b93a7"}){const t=cf(n,.95,e,n>2?3:2),i=z(Q(.36,.36,.12,ie("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),t.add(i),t},armchair({color:n="#c28a5a"}){return cf(.92,.88,n,1)},coffeeTable({width:n=1.1}){const e=ie(Ms,{rough:.6});return en(z(Q(n,.04,.58,e,{r:.015}),0,.36,0),z(Q(n-.16,.02,.44,ie(mn,{rough:.5}),{r:.008}),0,.14,0),...Li(n,.58,.36,ie(mn,{rough:.5}),.07,.015),z(Q(.24,.035,.17,ie("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),z(Je(.05,.04,.09,ie(ji,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const e=n*.84,t=e*.5625,i=new di({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return en(z(Q(n,.36,.4,ie(bo,{rough:.6}),{r:.015}),0,.1,0),...Li(n,.4,.1,ie(mn),.08,.015),...Fs(n,.3,.13,.2,3,ie(mn)),z(Q(e+.03,t+.03,.035,ie(mn,{rough:.4}),{r:.008}),0,.72,-.15),z(Q(e-.02,t-.02,.01,i,{r:0}),0,.745,-.129),z(Q(.5,.07,.09,ie("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return en(z(Q(n,.36,.4,ie(bo,{rough:.6}),{r:.015}),0,.1,0),...Li(n,.4,.1,ie(mn),.08,.015),...Fs(n,.3,.13,.2,3,ie(mn)))},sideboard({width:n=1.6}){return en(...Li(n,.42,.16,ie(mn),.07,.015),z(Q(n,.6,.42,ie(Ms,{rough:.6}),{r:.015}),0,.16,0),...Fs(n,.54,.19,.21,4,ie(bo)),z(Je(.07,.05,.26,ie("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),z(Q(.3,.05,.2,ie("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:e=6}){const i=ie("#b48d63",{rough:.55}),s=en(z(Q(n,.05,.95,i,{r:.02}),0,.71,0),...Li(n,.95,.71,ie(mn,{rough:.5}),.1,.028),z(Je(.16,.1,.07,ie(ji,{rough:.4})),0,.76,0)),o=Math.ceil(e/2);for(let r=0;r<e;r++){const a=r<o?1:-1,l=r<o?r:r-o,u=r<o?o:e-o,c=ma("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:e=3}){const t=en(z(Q(n-.12,.88,.62,ie("#39424f",{rough:.7}),{r:.015}),0,0,-.04),z(Q(n,.05,.86,ie("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<e;i++){const s=-n/2+n/e*(i+.5);t.add(en(z(Je(.16,.16,.012,ie(mn,{rough:.4})),s,0,.62),z(Je(.015,.015,.64,ie(So,{rough:.3,metal:.8}),10),s,0,.62),z(Je(.17,.15,.05,ie("#c28a5a",{rough:.9})),s,.64,.62)))}return t},kitchen({width:n=3,upper:e=!0}){const t=ie("#e4e1da",{rough:.6}),i=ie("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=en(z(Q(n,.86,.6,t,{r:.008}),0,0,0),...Fs(n,.78,.06,.3,s,i),z(Q(n+.02,.04,.63,ie("#33363d",{rough:.35}),{r:.008}),0,.86,.005),z(Q(.58,.012,.5,ie("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),z(Q(.5,.012,.38,ie(So,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),z(Je(.015,.015,.24,ie(So,{rough:.25,metal:.9}),10),n/4,.9,-.22));return e&&o.add(z(Q(n,.72,.35,t,{r:.008}),0,1.48,-.125),...Fs(n,.66,1.51,.05,s,i),z(Q(.7,.1,.42,ie("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=ie("#c5c9d0",{rough:.35,metal:.5});return en(z(Q(.7,1.92,.68,n,{r:.025}),0,0,0),z(Q(.66,.008,.005,ie("#7c8088"),{r:0}),0,1.25,.34),z(Q(.02,.5,.03,ie("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),z(Q(.02,.4,.03,ie("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:e="#7f8fb5"}){const i=ie("#f1efea",{rough:1}),s=en(z(Q(n+.1,.26,2.1+.04,ie(bo,{rough:.7}),{r:.03}),0,.04,0),z(Q(n+.16,1.02,.1,ie(za(e,.6),{rough:1}),{r:.04}),0,0,-2.1/2),z(Q(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),z(Q(n+.05,.13,2.1*.63,ie(e,{rough:1}),{r:.06}),0,.4,2.1*.17),z(Q(n+.06,.05,.3,ie(za(e,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=z(Q(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return en(z(Q(.46,.44,.4,ie(Ms,{rough:.6}),{r:.015}),0,.06,0),...Li(.46,.4,.06,ie(mn),.06,.014),z(Q(.4,.006,.005,ie(bo),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const e=en(...Li(n,.45,.1,ie(mn),.06,.015),z(Q(n,.74,.45,ie(ji,{rough:.6}),{r:.015}),0,.1,0),z(Je(.09,.07,.18,ie("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let t=1;t<3;t++)e.add(z(Q(n-.06,.006,.005,ie("#b9b6ae"),{r:0}),0,.1+.247*t,.226));return e},plant({height:n=1.2}){const e=Ts(Math.round(n*1e3)),t=[ie("#3f7d52",{rough:.9}),ie("#4f9462",{rough:.9}),ie("#35694a",{rough:.9})],i=en(z(Je(.17,.12,.3,ie("#d7d0c4",{rough:.8})),0,0,0),z(Je(.15,.15,.02,ie("#3a2c22",{rough:1})),0,.285,0),z(Je(.015,.02,n*.55,ie("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),u=e()*Math.PI*2,c=new ut(new gd(.13+e()*.1,1),t[o%3]);c.position.set(Math.cos(u)*l*e(),a,Math.sin(u)*l*e()),c.scale.y=.75+e()*.3,i.add(c)}return i},vanity({width:n=1}){const e=new di({color:"#b9c7dc",roughness:.12,metalness:.9});return en(z(Q(n,.62,.48,ie(Ms,{rough:.6}),{r:.012}),0,.2,0),...Fs(n,.56,.23,.24,2,ie(bo)),z(Q(n+.03,.04,.5,ie(ji,{rough:.25}),{r:.012}),0,.82,0),z(Je(.19,.15,.1,ie(ji,{rough:.2})),0,.86,.02),z(Je(.012,.012,.2,ie(So,{rough:.2,metal:.9}),10),0,.86,-.18),z(Q(n*.82,.8,.025,e,{r:.01}),0,1.08,-.225))},bathtub(){return en(z(Q(1.7,.56,.78,ie(ji,{rough:.25}),{r:.1}),0,0,0),z(Q(1.5,.02,.58,ie("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),z(Je(.014,.014,.2,ie(So,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=ie(ji,{rough:.25}),e=z(Je(.19,.13,.4,n),0,0,.1);e.scale.z=1.25;const t=z(Je(.2,.2,.03,n),0,.4,.1);return t.scale.z=1.25,en(z(Q(.38,.78,.17,n,{r:.03}),0,0,-.24),e,t)},desk({width:n=1.4,staff:e=!1,look:t=0}){const i=ma("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...LM(n),i];if(e){const o=ga({pose:"sit",look:t});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return en(...s)},person({pose:n="stand",look:e=0,shirt:t,pants:i}){return n!=="sit"?ga({pose:n,look:e,shirt:t,pants:i}):en(ma("#2b2e37"),ga({pose:n,look:e,shirt:t,pants:i}))},wardrobe({width:n=1.6,height:e=2.1}){return en(z(Q(n,e,.6,ie(ji,{rough:.6}),{r:.015}),0,0,0),...Fs(n,e-.08,.04,.3,Math.max(2,Math.round(n/.55)),ie("#b9b6ae")))},bookshelf({width:n=1,height:e=1.8}){const t=Ts(Math.round(n*100+e*7)),i=ie(Ms,{rough:.6}),s=en(z(Q(n,e,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(z(Q(.03,e,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(e/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(e-.03)*(a/o);if(s.add(z(Q(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+t()*.04,h=.2+t()*.1;s.add(z(Q(c,h,.2,ie(r[Math.floor(t()*r.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,t()<.12&&(u+=.12)}}return s},counter({width:n=2.4,depth:e=1.6,staff:t=!1,look:i=1}){const s=ie(ji,{rough:.45}),o=ie(Ms,{rough:.5}),r=e/2,a=ma("#2b2e37");return a.position.z=r-1,en(z(Q(n,1.08,.1,s,{r:.02}),0,0,r-.05),z(Q(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),z(Q(.1,1.08,e,s,{r:.02}),-n/2+.05,0,0),z(Q(.1,1.08,e,s,{r:.02}),n/2-.05,0,0),z(Q(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),z(Q(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),z(Q(.5,.32,.025,ie(mn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...t?[z(ga({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:e=.9,height:t=1.78}){const i=e/2,s=ie("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return en(z(Q(n,t-.09,e,ie("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),z(Q(n*.62,t*.17,.02,s,{r:.005}),0,t*.58,i+.012),z(Q(n*.7,.04,.16,ie(So,{rough:.35,metal:.6}),{r:.01}),0,t*.47,i+.07),z(Q(n+.016,.09,e+.016,ie("#1f4e9c",{rough:.4}),{r:.02}),0,t-.09,0))},stairs({width:n=1,depth:e=2.8,height:t=2.9}){const i=Math.max(3,Math.round(t/.18)),s=t/i,o=e/i,r=ie("#d9d4cb",{rough:.9}),a=ie(Ms,{rough:.6}),l=new Ft;for(let f=0;f<i;f++){const m=e/2-o*(f+.5);l.add(z(Q(n,s*f+s-.03,o,r,{r:0}),0,0,m)),l.add(z(Q(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,m))}const u=ie(mn,{rough:.5}),c=Math.atan2(t,e),h=Math.hypot(t,e),d=z(Q(.04,.04,h,u,{r:.015}),n/2-.03,t/2+.9,0);d.rotation.x=c,l.add(d);for(const f of[.1,.5,.9])l.add(z(Q(.025,.9,.025,u,{r:0}),n/2-.03,t*f,e/2-e*f));return l}},Qa=Object.keys(qp);function DM(n){const e=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[e||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[e||1.1,.58];case"tv":return[e||1.7,.4];case"tvStand":return[e||1.5,.4];case"sideboard":return[e||1.6,.42];case"diningSet":return[e||1.8,1.9];case"island":return[e||2,1.1];case"kitchen":return[e||3,.62];case"fridge":return[.7,.68];case"bed":return[(e||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[e||1.3,.45];case"plant":return[.45,.45];case"vanity":return[e||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[e||1.4,.65];case"wardrobe":return[e||1.6,.6];case"bookshelf":return[e||1,.32];case"stairs":return[e||1,n.depth||2.8];case"counter":return[e||2.4,n.depth||1.6];case"atm":return[e||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function IM(n){const e=new Ft;for(const t of n){const i=qp[t.type];if(!i||!Array.isArray(t.pos)){console.warn(`[plan] skipping furniture of unknown type "${t.type}"`);continue}const s=i(t);s.position.set(t.pos[0],t.y||0,t.pos[1]),s.rotation.y=ls.degToRad(t.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),e.add(s)}return e}const ac=n=>n==null?[]:Array.isArray(n)?n:[n],lc=n=>n.split(".")[1]||"",UM=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),NM={s:1,sec:1,min:60,h:3600};function ff(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const e=n.split(":").map(Number);return e.some(t=>!Number.isFinite(t))?null:e.length===3?e[0]*3600+e[1]*60+e[2]:e.length===2?e[0]*3600+e[1]*60:e[0]}if(typeof n=="object"){const e=t=>Number(n[t])||0;return e("days")*86400+e("hours")*3600+e("minutes")*60+e("seconds")+e("milliseconds")/1e3}return null}async function OM(n){const e=Xt(),t=new Map;if(!e?.states)return t;const i=e.states,s=e.entities||{},o=new Map;for(const[p,g]of Object.entries(s))g?.device_id&&o.set(g.device_id,[...o.get(g.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>e.callWS?.({type:"automation/config",entity_id:p}).then(g=>[p,g?.config],()=>[p,null])));let h=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await e.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,m=p=>ac(p).map(f).filter(Boolean),_=(p,g)=>{const E=p.action??p.service;return typeof E=="string"&&/\.turn_off$/.test(E)?[...m(p.target?.entity_id),...m(p.entity_id),...m(p.data?.entity_id)].includes(g):p.type==="turn_off"&&f(p.entity_id)===g};for(const[p,g]of c){if(!g)continue;const E=ac(g.actions??g.action).filter(P=>P&&P.enabled!==!1);for(const P of ac(g.triggers??g.trigger)){if(!P||P.enabled===!1)continue;const M=P.trigger??P.platform;if(M==="state"&&String(P.to)==="on"||M==="device"&&P.type==="turned_on")for(const L of m(P.entity_id)){const H=E.findIndex(b=>_(b,L));if(H<0)continue;const w=ff(P.for);let y=null;if(w)y={mode:"for",delay:w};else{const b=E.slice(0,H).filter(B=>B.delay!=null).reduce((B,k)=>B+(ff(k.delay)??NaN),0);b>0&&(y={mode:"delay",delay:b})}y&&l.set(L,[...l.get(L)||[],{...y,automation:p,name:i[p]?.attributes?.friendly_name||g.alias||p}])}}}for(const p of n.lights){const g=p.link?.service==="homeassistant"?p.link.id:null;if(!g)continue;const E=r(g),P=lc(g),M=(b,B)=>E.find(k=>a(k)===b)||(i[B]?B:null),C={entity:g,autos:l.get(g)||[]},L=M("auto_off_at",`sensor.${P}_auto_off_at`);L&&(C.tplink={at:L,enabled:M("auto_off_enabled",`switch.${P}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${P}_turn_off_in`)});const H=E.filter(b=>b.startsWith("number.")&&/timer|countdown/i.test(`${b} ${s[b]?.name||""}`)),w=(b,B)=>{let k=0;for(;k<b.length&&b[k]===B[k];)k++;return k},y=H.sort((b,B)=>w(lc(B),P)-w(lc(b),P))[0];y&&(C.countdown=y),(C.tplink||C.countdown||C.autos.length)&&t.set(p.id,C)}return t}function FM(n,e,t=Date.now(),i=new Map){const s=e[n.entity];if(!UM(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||e[n.tplink.enabled]?.state==="on")){const l=Date.parse(e[n.tplink.at]?.state),u=Number(e[n.tplink.minutes]?.state);l>t&&o.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=e[n.countdown],u=Number(l?.state)*(NM[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,h=i.get(n.countdown),d=h&&h.since===s.last_changed?Math.max(h.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>t&&o.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=e[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const h=Date.parse(u.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(c=h+l.delay*1e3)}c>t&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,u)=>l.ends-u.ends)[0],a=(r.ends-t)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function Yp(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function kM(n){n=Math.max(0,Math.ceil(n));const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return e?`${e}:${s(t)}:${s(i)}`:`${t}:${s(i)}`}function cc(n){const e=Math.floor(n/3600),t=Math.round(n%3600/60);return[e?`${e} h`:"",t?`${t} min`:""].filter(Boolean).join(" ")||"0 min"}function BM(n,{sources:e,tick:t},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await OM(n)}catch{s=new Map}r||e?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=Xt()?.states;if(!c||!s.size)return;const h=new Map;for(const[d,f]of s){const m=FM(f,c,Date.now(),o);m&&h.set(d,m)}t?.(h)},i);return()=>{r=!0,clearInterval(u),clearInterval(l)}}const va=128,zM=.024;function HM(){const n=document.createElement("canvas");n.width=n.height=va;const e=n.getContext("2d"),t=new Gi(n);t.colorSpace=rn;const i=new qs(new Es({map:t,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(zM),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=Yp(r.left),u=r.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const h=va/2;return e.clearRect(0,0,va,va),e.beginPath(),e.arc(h,h,60,0,Math.PI*2),e.fillStyle="rgba(12, 16, 24, 0.82)",e.fill(),e.lineWidth=9,e.lineCap="round",e.beginPath(),e.arc(h,h,50,0,Math.PI*2),e.strokeStyle="rgba(255, 255, 255, 0.16)",e.stroke(),e.beginPath(),e.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),e.strokeStyle=u?"#ff8a5c":"#ffc24d",e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,e.fillText(l,h,h-6),e.font="600 17px system-ui, sans-serif",e.globalAlpha=.7,e.fillText("off in",h,h+24),e.globalAlpha=1,t.needsUpdate=!0,!0}return{sprite:i,set:o}}const _a=192,ys=72,pf=.03,Kp=1200,el=n=>n==null?"none":n<800?"good":n<1200?"fair":n<2e3?"poor":"bad",Tu={none:"#8d96a8",good:"#3ccf7a",fair:"#f3c13a",poor:"#ff8a2a",bad:"#ff3b3b"};function GM(n="ppm"){const e=document.createElement("canvas");e.width=_a,e.height=ys;const t=e.getContext("2d"),i=new Gi(e);i.colorSpace=rn;const s=new qs(new Es({map:i,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));s.scale.set(pf*(_a/ys),pf,1),s.renderOrder=11,s.visible=!1,s.raycast=()=>{};let o="";function r(a){const l=Number.isFinite(a);if(s.visible=l,!l)return;const u=`${Math.round(a)}`;if(u===o)return;o=u;const c=Tu[el(a)];t.clearRect(0,0,_a,ys),t.fillStyle="rgba(12, 14, 20, 0.84)",t.beginPath(),t.roundRect(4,6,_a-8,ys-12,(ys-12)/2),t.fill(),t.fillStyle=c,t.beginPath(),t.arc(30,ys/2,9,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.textBaseline="middle",t.font="700 30px system-ui, sans-serif",t.fillText(u,48,ys/2+1);const h=t.measureText(u).width;t.font="600 18px system-ui, sans-serif",t.globalAlpha=.7,t.fillText(n,54+h,ys/2+3),t.globalAlpha=1,i.needsUpdate=!0}return{sprite:s,set:r}}const xa=96,VM=.022;function WM(n,e,t){n.fillStyle="#fff",n.strokeStyle="#fff",n.lineWidth=6,n.lineCap="round",n.lineJoin="round";const i=t;n.beginPath(),e==="leak"?(n.moveTo(i,i-24),n.bezierCurveTo(i+6,i-12,i+18,i-2,i+18,i+8),n.arc(i,i+8,18,0,Math.PI),n.bezierCurveTo(i-18,i-2,i-6,i-12,i,i-24),n.fill()):e==="gas"?(n.moveTo(i,i-26),n.bezierCurveTo(i+22,i-6,i+20,i+22,i,i+22),n.bezierCurveTo(i-20,i+22,i-22,i+2,i-8,i-10),n.bezierCurveTo(i-6,i-2,i-2,i,i,i-2),n.bezierCurveTo(i+2,i-12,i-2,i-20,i,i-26),n.fill()):e==="valve"?(n.moveTo(i-24,i+10),n.lineTo(i+24,i+10),n.stroke(),n.beginPath(),n.moveTo(i,i+10),n.lineTo(i,i-8),n.stroke(),n.beginPath(),n.moveTo(i-14,i-12),n.lineTo(i+14,i-12),n.stroke()):e==="siren"?(n.moveTo(i-16,i+14),n.lineTo(i-16,i-2),n.arc(i,i-2,16,Math.PI,0),n.lineTo(i+16,i+14),n.closePath(),n.fill(),n.fillRect(i-22,i+14,44,7)):(n.font="800 22px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("CO₂",i,i+1))}function $M(n){const e=document.createElement("canvas");e.width=e.height=xa;const t=e.getContext("2d"),i=new Gi(e);i.colorSpace=rn;const s=new qs(new Es({map:i,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1,opacity:.92}));s.scale.setScalar(VM),s.renderOrder=11,s.raycast=()=>{};let o="";function r(a,l){const u=a+l;if(u===o)return;o=u;const c=xa/2;t.clearRect(0,0,xa,xa),t.beginPath(),t.arc(c,c,44,0,Math.PI*2),t.fillStyle=a,t.fill(),t.beginPath(),t.arc(c,c,37,0,Math.PI*2),t.fillStyle=l,t.fill(),WM(t,n,c),i.needsUpdate=!0}return{sprite:s,set:r}}const tr=[[2200,new qe("#ff9438")],[3e3,new qe("#ffbd7a")],[4200,new qe("#ffe2c2")],[6500,new qe("#dfe9ff")]];function XM(n,e=new qe){const t=Math.min(6500,Math.max(2200,n));for(let i=0;i<tr.length-1;i++){const[s,o]=tr[i],[r,a]=tr[i+1];if(t<=r)return e.copy(o).lerp(a,(t-s)/(r-s))}return e.copy(tr[tr.length-1][1])}function Ha(n,e=new qe){return n.color?e.set(n.color):XM(n.temp,e)}const Qi="#23262e";function Rt(){return new di({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function wo(n,e){const t=new Op(16777215,0,0,1.2,.75,2);return t.position.set(0,e,0),t.target.position.set(0,e-1,0),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.15,t.shadow.camera.far=9,t.shadow.bias=-6e-4,t.shadow.normalBias=.03,t.shadow.radius=5,t.userData.max=n,t.userData.canShadow=!0,t}function cn(n,e,{shadow:t=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new pl(16777215,0,i,2);return r.position.set(s,e,o),t&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const qM={ceiling(n,e){const t=n.y??e-.14;return{parts:[z(Je(.012,.012,e-t-.05,ie(Qi),8),0,t+.05,0)],glow:[z(Je(.27,.27,.055,Rt(),40),0,t,0)],lights:[wo(n.intensity??20,t-.02)],hit:[.75,.5,.75,t]}},pendant(n,e){const t=n.y??1.8,i=new ut(new Ii(.17,32,20),Rt());return i.position.set(0,t,0),{parts:[z(Je(.006,.006,e-t-.15,ie(Qi),6),0,t+.15,0),z(Je(.04,.05,.05,ie(Qi,{rough:.4,metal:.6}),16),0,t+.14,0)],glow:[i],lights:[wo(n.intensity??9,t-.05)],hit:[.6,.7,.6,t]}},spots(n,e){const t=n.y??e-.16,i=[-.32,0,.32].map(s=>z(Je(.055,.045,.1,Rt(),20),s,t-.05,0));return{parts:[z(Q(.95,.03,.05,ie(Qi,{rough:.5}),{r:.01}),0,t+.05,0)],glow:i,lights:[wo(n.intensity??20,t-.08)],hit:[1.1,.45,.5,t]}},floor(n){const e=Je(.14,.19,.3,Rt(),32);return{parts:[z(Je(.15,.16,.025,ie(Qi,{rough:.4,metal:.5})),0,0,0),z(Je(.011,.011,1.3,ie(Qi,{rough:.4,metal:.5}),8),0,.02,0)],glow:[z(e,0,1.28,0)],lights:[cn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const e=n.y??.5;return{parts:[z(Je(.065,.075,.02,ie(Qi,{rough:.4,metal:.5})),0,e,0),z(Je(.01,.01,.18,ie(Qi,{rough:.4,metal:.5}),8),0,e+.02,0)],glow:[z(Je(.085,.125,.17,Rt(),28),0,e+.18,0)],lights:[cn(n.intensity??1.5,e+.3)],hit:[.5,.6,.5,e+.2]}},strip(n){const e=n.y??1,t=n.length??1,i=Math.max(1,Math.round(t/1)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(cn((n.intensity??1.6)/i,e,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[z(Q(t,.022,.022,Rt(),{r:.008}),0,e-.011,0)],lights:s,hit:[t+.2,.4,.4,e]}},chandelier(n,e){const t=n.y??e-.75,i=ie("#c9a25a",{rough:.28,metal:.85}),s=Rt(),o=[z(Je(.008,.008,e-t-.12,i,8),0,t+.12,0),z(Je(.07,.03,.06,i,20),0,e-.06,0),z(new ut(new Ii(.075,24,16),i),0,t+.05,0),z(Je(.02,.05,.12,i,16),0,t-.1,0)],r=new ut(new vi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(z(r,0,t-.02,0));const a=[],l=6;for(let u=0;u<l;u++){const c=u/l*Math.PI*2,h=Math.cos(c)*.4,d=Math.sin(c)*.4,f=Q(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-c,o.push(z(f,0,t+.03,0)),o.push(z(Je(.028,.02,.05,i,14),h,t+.03,d));const m=new ut(new Ii(.038,16,12),s);m.scale.y=1.35,a.push(z(m,h,t+.12,d))}for(let u=0;u<12;u++){const c=(u+.5)/12*Math.PI*2,h=new ut(new vd(.022),s);h.scale.y=1.8,a.push(z(h,Math.cos(c)*.4,t-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[cn(n.intensity??9,t+.05)],hit:[1,.9,1,t]}},sconce(n){const e=n.y??1.8,t=ie("#b8925a",{rough:.35,metal:.75});return{parts:[z(Q(.07,.16,.02,t,{r:.006}),0,e-.08,.11),z(Q(.03,.025,.07,t,{r:.004}),0,e-.012,.14)],glow:[z(Je(.05,.05,.2,Rt(),24),0,e-.1,.2)],lights:[cn(n.intensity??1.6,e+.14,{shadow:!1,distance:2.6,z:.2}),cn(n.intensity??1.6,e-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,e]}},mirror(n){const e=n.y??1.95,t=n.length??.8,i=Math.max(1,Math.round(t/.8)),s=[];for(let o=0;o<i;o++){const r=-t/2+t/i*(o+.5);s.push(cn((n.intensity??2.2)/i,e-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[z(Q(t,.045,.04,ie("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,e-.0225,.12)],glow:[z(Q(t-.02,.014,.012,Rt(),{r:.004}),0,e-.04,.142)],lights:s,hit:[t+.2,.3,.4,e]}},track(n,e){const t=n.y??e-.03,i=n.length??2,s=ie("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[z(Q(i,.035,.045,s,{r:.006}),0,t-.035,0)],a=[];for(let c=0;c<o;c++){const h=-i/2+i/o*(c+.5);r.push(z(Je(.008,.008,.05,s,8),h,t-.085,0)),r.push(z(Je(.035,.04,.12,s,18),h,t-.2,0)),a.push(z(Je(.03,.03,.006,Rt(),18),h,t-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let c=0;c<l;c++){const h=-i/2+i/l*(c+.5),d=wo((n.intensity??18)/l,t-.22);d.position.x=h,d.target.position.x=h,c>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:r,glow:a,lights:u,hit:[i+.2,.4,.4,t-.15]}},linear(n,e){const t=n.y??e-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(cn((n.intensity??4)/s,t-.18,{shadow:!1,distance:4,x:a}))}return{parts:[z(Q(i,.02,.07,ie("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,t-.02,0)],glow:[z(Q(i-.02,.008,.05,Rt(),{r:.002}),0,t-.026,0)],lights:o,hit:[i+.2,.35,.4,t-.1]}},cove(n,e){const t=n.y??e-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(cn((n.intensity??2)/s,t+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[z(Q(i,.1,.035,ie("#ece9e2",{rough:.9}),{r:.004}),0,t,.05),z(Q(i,.02,.16,ie("#ece9e2",{rough:.9}),{r:.004}),0,t,-.03)],glow:[z(Q(i-.04,.012,.012,Rt(),{r:.003}),0,t+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,t]}},garden(n){const e=n.y??0,t=ie("#2b2e33",{rough:.55,metal:.35});return{parts:[z(Je(.05,.06,.5,t,20),0,e,0),z(Je(.075,.075,.025,t,24),0,e+.58,0)],glow:[z(Je(.052,.052,.08,Rt(),20),0,e+.5,0)],lights:[cn(n.intensity??1.4,e+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,e+.3]}},downlight(n,e){const t=n.y??e-.01;return{parts:[z(Je(.065,.065,.012,ie("#e9e9ea",{rough:.4}),28),0,t-.012,0)],glow:[z(Je(.047,.047,.006,Rt(),24),0,t-.017,0)],lights:[wo(n.intensity??8,t-.03)],hit:[.35,.3,.35,t-.08]}},pictureLight(n){const e=n.y??2,t=n.length??.6,i=ie("#b8925a",{rough:.3,metal:.8}),s=Q(.02,.02,.14,i,{r:.006});return{parts:[z(Q(.06,.08,.015,i,{r:.006}),0,e-.04,.11),z(s,0,e-.01,.18),z(Q(t,.03,.06,i,{r:.012}),0,e-.015,.26)],glow:[z(Q(t-.04,.006,.03,Rt(),{r:.002}),0,e-.021,.255)],lights:[cn(n.intensity??1.1,e-.15,{shadow:!1,distance:1.8,z:.2})],hit:[t+.2,.3,.4,e]}},stepLight(n){const e=n.y??.3;return{parts:[z(Q(.12,.07,.015,ie("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,e-.035,.11)],glow:[z(Q(.09,.012,.01,Rt(),{r:.003}),0,e-.026,.118)],lights:[cn(n.intensity??.6,e-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,e]}},uplight(n){const e=n.y??0;return{parts:[z(Je(.075,.075,.012,ie("#8d9299",{rough:.35,metal:.8}),28),0,e,0)],glow:[z(Je(.055,.055,.014,Rt(),24),0,e+.001,0)],lights:[cn(n.intensity??1.4,e+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,e+.1]}},lantern(n){const e=n.y??2.1,t=ie("#1f2125",{rough:.5,metal:.4}),i=Je(.01,.13,.08,t,4);return i.rotation.y=Math.PI/4,{parts:[z(Q(.06,.16,.02,t,{r:.006}),0,e-.08,.11),z(Q(.03,.03,.1,t,{r:.006}),0,e+.02,.16),z(Q(.17,.02,.17,t,{r:.004}),0,e-.3,.27),z(i,0,e-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>z(Q(.015,.26,.015,t,{r:0}),s*.078,e-.28,.27+o*.078))],glow:[z(Q(.13,.22,.13,Rt(),{r:.01}),0,e-.27,.27)],lights:[cn(n.intensity??1.8,e-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,e-.15]}},cluster(n,e){const t=n.y??e-.9,i=ie("#1d1f24",{rough:.5}),s=[z(Je(.12,.12,.025,i,28),0,e-.025,0)],o=[],r=Rt(),a=[0,.18,.08,.26,.12];return a.forEach((l,u)=>{const c=u/a.length*Math.PI*2,h=u===0?0:.17,d=Math.cos(c)*h,f=Math.sin(c)*h,m=t+.15-l;s.push(z(Je(.004,.004,e-m-.07,i,6),d,m+.07,f)),o.push(z(new ut(new Ii(.075,24,16),r),d,m,f))}),{parts:s,glow:o,lights:[cn(n.intensity??7,t)],hit:[.7,.8,.7,t]}},ring(n,e){const t=n.y??e-.8,i=(n.length??.8)/2,s=new ut(new vi(i,.022,12,96),Rt());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(z(Je(.003,.003,e-t,ie("#1d1f24"),6),Math.cos(a)*i,t,Math.sin(a)*i))}return{parts:o,glow:[z(s,0,t,0)],lights:[cn(n.intensity??7,t-.05)],hit:[i*2+.2,.4,i*2+.2,t]}},flood(n){const e=n.y??2.6,t=ie("#2a2c30",{rough:.45,metal:.5}),i=new Ft;i.add(z(Q(.24,.17,.07,t,{r:.012}),0,-.085,0)),i.add(z(Q(.2,.13,.01,Rt(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,e-.05,.24);const s=i.children[1],o=wo(n.intensity??14,e-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[z(Q(.05,.05,.14,t,{r:.008}),0,e-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,e-.1]}},evCharger(n){const e=n.y??1.2,t=ie("#eceef0",{rough:.35}),i=ie("#18191d",{rough:.6}),s=new ut(new vi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new ut(new vi(.045,.008,8,40),Rt());return{parts:[z(Q(.24,.36,.1,t,{r:.03}),0,e-.18,.16),z(Q(.19,.3,.004,i,{r:.02}),0,e-.15,.211),z(s,.17,e-.06,.16),z(Q(.05,.09,.05,i,{r:.012}),.17,e-.24,.17)],glow:[z(o,0,e+.02,.215)],lights:[cn(.25,e,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,e-.05]}},car(n){if(n.body==="suv")return ZM(n);const e=ie(n.paint||"#d6d9dc",{rough:.25,metal:.55}),t=ie("#1b2633",{rough:.08,metal:.4}),i=ie("#141518",{rough:.8}),s=ie("#b9bdc3",{rough:.3,metal:.85}),o=[z(Q(1.86,.5,4.6,e,{r:.16}),0,.2,0),z(Q(1.62,.5,2.5,t,{r:.22}),0,.64,-.25),z(Q(1.5,.06,2,e,{r:.03}),0,1.11,-.3),z(Q(1.7,.05,1.2,e,{r:.03}),0,.68,1.55),z(Q(1.66,.12,.04,ie("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),z(Q(1.66,.06,.04,ie("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const u of[-1,1]){const c=Je(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(z(c,l*.82,.34,u*1.45));const h=Je(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(z(h,l*.95,.34,u*1.45))}o.push(z(Q(.08,.06,.2,e,{r:.02}),l*.95,.78,.55))}const r=Q(.02,.09,.14,Rt(),{r:.01}),a=Q(1.2,.015,.02,Rt(),{r:.006});return{parts:o,glow:[z(r,-.935,.66,-1.5),z(a,0,.74,.7)],lights:[cn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,e){const t=n.length??2.4,i=n.y??e-.08,s=ie(n.color||"#d8cbb8",{rough:.95}),o=Je(.014,.014,t+.2,ie("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(t+.2)/2,0),o.rotation.z=Math.PI/2;const r=u=>{const c=new Ft,h=8,d=t/2/h;for(let f=0;f<h;f++){const m=(f+.5)*d*-u;c.add(z(Q(d*1.08,i-.04,.025,s,{r:.008}),m,.02,.2+(f%2?.025:-.005)))}return c.position.x=u*t/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[z(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:u=>{const c=1-.82*u;a.scale.x=c,l.scale.x=c},hit:[t,i,.5,i/2]}},shutter(n){const e=n.length??1.4,t=n.y??2.25,i=n.drop??1.4,s=ie("#e6e4df",{rough:.5}),o=ie("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new Ft;l.userData.anim=!0;const u=[];for(let h=0;h<a;h++){const d=z(Q(e,r-.008,.02,o,{r:.006}),0,t-.18-(h+1)*r,.2);u.push(d),l.add(d)}const c=z(Q(e,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[z(Q(e+.08,.18,.22,s,{r:.02}),0,t-.18,.21),z(Q(.03,i,.04,s,{r:.006}),-e/2-.015,t-.18-i,.2),z(Q(.03,i,.04,s,{r:.006}),e/2+.015,t-.18-i,.2),l],glow:[],lights:[],cover:h=>{const d=Math.round(a*(1-h));u.forEach((f,m)=>{f.visible=m<d}),c.position.y=t-.18-d*r-.035},hit:[e+.2,i+.2,.5,t-i/2]}},switch(n){const e=n.y??1.2;return{parts:[z(Q(.085,.125,.012,ie("#ecebe6",{rough:.5}),{r:.006}),0,e-.0625,.11)],glow:[z(Q(.032,.062,.014,Rt(),{r:.004}),0,e-.031,.12)],lights:[],hit:[.32,.34,.32,e]}},outlet(n){const e=n.y??.3,t=ie("#3a3d44",{rough:.6});return{parts:[z(Q(.075,.12,.012,ie("#ecebe6",{rough:.5}),{r:.006}),0,e-.06,.11),z(Q(.03,.028,.004,t,{r:.003}),0,e+.014,.118),z(Q(.03,.028,.004,t,{r:.003}),0,e-.042,.118)],glow:[z(Q(.012,.012,.006,Rt(),{r:.002}),.026,e+.042,.12)],lights:[],hit:[.3,.32,.3,e]}},ceilingFan(n,e){const t=n.y??e-.42,i=ie("#9aa0a8",{rough:.35,metal:.7}),s=new Ft;for(let o=0;o<4;o++){const r=z(Q(.62,.012,.13,ie("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ft;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=t+.08,{parts:[z(Je(.012,.012,e-t-.12,i,8),0,t+.12,0),z(Je(.11,.13,.1,i,24),0,t+.04,0),s],glow:n.hasLight===!1?[]:[z(new ut(new Ii(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Rt()),0,t+.04,0)],lights:n.hasLight===!1?[]:[cn(n.intensity??6,t-.1)],spin:s,hit:[1.2,.5,1.2,t+.05]}},floorFan(n){const e=n.y??0,t=e+.2,i=.16,s=ie("#1c1e22",{rough:.55}),o=ie("#2c3036",{rough:.45,metal:.3}),r=(_,p,g,E,P)=>{const M=new ut(_,p);return M.position.set(g,E,P),M},a=(_,p,g,E=o)=>r(new vi(_,p,6,48),E,0,t,g),l=r(new Wn(i,i,.11,48,1,!0),s,0,t,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=li;const u=_=>Array.from({length:8},(p,g)=>{const E=r(new Wn(.0025,.0025,i*2-.01,4),o,0,t,_);return E.rotation.z=g*Math.PI/8,E}),c=r(new Wn(.065,.075,.07,28),s,0,t,-.085);c.rotation.x=Math.PI/2;const h=r(new Wn(.035,.035,.008,24),ie("#3a3e46",{rough:.4,metal:.4}),0,t,.06);h.rotation.x=Math.PI/2;const d=new Ft;for(let _=0;_<3;_++){const p=new Ft;p.add(z(Q(.12,.075,.006,ie("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=_*Math.PI*2/3,d.add(p)}d.position.set(0,t,.012);const f=_=>z(Q(.022,t-e+.01,.035,s,{r:.008}),_,e+.02,0),m=_=>{const p=r(new Wn(.026,.026,.02,20),o,_,t,0);return p.rotation.z=Math.PI/2,p};return{parts:[z(Q(.38,.035,.2,s,{r:.016}),0,e,-.01),z(Je(.022,.022,.014,o,20),.12,e+.035,.05),f(-i-.014),f(i+.014),m(-i-.03),m(i+.03),l,c,h,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,t]}},fan(n){const e=ie(Qi,{rough:.5,metal:.3}),t=new Ft;for(let i=0;i<3;i++){const s=new Ft;s.add(z(Q(.16,.06,.01,ie("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,t.add(s)}return t.position.set(0,1.05,.08),{parts:[z(Je(.16,.18,.03,e,24),0,0,0),z(Je(.015,.015,.97,e,8),0,.03,0),z(Je(.07,.07,.12,e,20),0,1,0),z(new ut(new vi(.2,.008,6,40),e),0,1.05,.09),t],glow:[z(Q(.02,.02,.01,Rt()),0,.98,.07)],lights:[],spin:t,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const e=n.y??.95,t=n.length??1.25,i=new di({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new _l;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[z(Q(t+.03,t*.58,.04,ie("#15171c",{rough:.4}),{r:.01}),0,e-t*.29,0),...n.surface?[z(Q(.3,.02,.18,ie("#15171c",{rough:.4}),{r:.006}),0,e-t*.29-.03,.02),z(Q(.06,.03,.03,ie("#15171c",{rough:.4})),0,e-t*.29-.03,0)]:[]],glow:[z(Q(t,t*.55,.01,i,{r:.004}),0,e-t*.275,.022)],glowScale:s?.42:.3,lights:[cn(n.intensity??1.2,e,{shadow:!1,distance:3,z:.4})],hit:[t+.2,t*.65,.4,e]}},soundbar(n){const e=n.y??.55,t=n.length??1.2;return{parts:[z(Q(t,.065,.12,ie("#16181d",{rough:.55}),{r:.025}),0,e-.0325,0),z(Q(t-.04,.045,.004,ie("#23262d",{rough:.9}),{r:.01}),0,e-.022,.061)],glow:[z(Q(.05,.008,.004,Rt(),{r:.002}),t*.3,e-.014,.064)],lights:[],hit:[t+.2,.35,.4,e+.03]}},speaker(n){const e=n.y??.9,t=ie("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[z(Je(.11,.12,.02,t,20),0,0,0),z(Je(.012,.012,e-.1,t,8),0,.02,0)],z(Q(.14,.2,.13,t,{r:.015}),0,e-.1,0),z(Je(.045,.045,.006,ie("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,e-.03,.066),z(Je(.018,.018,.006,ie("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,e+.045,.066)],glow:[z(Q(.012,.012,.004,Rt()),.045,e+.08,.066)],lights:[],hit:[.4,e+.3,.4,(e+.3)/2]}},washer(n){return mf(n,"#9cc8ff")},fridge(){const n=ie("#c5c9d0",{rough:.35,metal:.5}),e=ie("#70747c",{metal:.7,rough:.3});return{parts:[z(Q(.7,1.92,.68,n,{r:.025}),0,0,0),z(Q(.66,.008,.005,ie("#7c8088"),{r:0}),0,1.25,.34),z(Q(.02,.5,.03,e,{r:.008}),-.26,1.34,.35),z(Q(.02,.4,.03,e,{r:.008}),-.26,.76,.35)],glow:[z(Q(.06,.02,.006,Rt(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return mf(n,"#ffc48a")},presence(n){const e=n.y??1;return{parts:[z(Q(.07,.05,.025,ie("#e9ebee",{rough:.5}),{r:.008}),0,e-.025,0)],glow:[z(Q(.012,.012,.004,Rt(),{r:.002}),.02,e+.008,.014)],lights:[],hit:[.35,.35,.35,e]}},leak(){const n=ie("#eef0f2",{rough:.45}),e=new ut(new dl(.5,40),new di({color:"#2f8fff",emissive:"#0a3a8a",roughness:.05,metalness:.2,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return e.rotation.x=-Math.PI/2,e.position.y=.03,e.visible=!1,e.userData.anim=!0,e.material.userData.live=!0,{parts:[z(Je(.045,.05,.024,n),0,0,0),e],glow:[z(Je(.012,.012,.004,Rt(),16),0,.024,0)],lights:[],hit:[.35,.25,.35,.05],fx:t=>{e.visible=t>.01,e.material.opacity=.55*Math.min(1,t*1.5),e.scale.setScalar(.25+.75*t)}}},gas(n){const e=n.y??2.1,t=ie("#eceef0",{rough:.4}),i=ie("#b9bec6",{rough:.6});return{parts:[z(Q(.1,.13,.045,t,{r:.012}),0,e-.065,.13),z(Q(.06,.05,.004,i,{r:.004}),0,e-.045,.153)],glow:[z(Q(.016,.016,.006,Rt(),{r:.003}),0,e+.03,.153)],lights:[],hit:[.35,.38,.35,e]}},co2(n){const e=n.y??1.5;return{parts:[z(Q(.11,.11,.03,ie("#f1f2f4",{rough:.4}),{r:.014}),0,e-.055,.12),z(Q(.075,.045,.003,ie("#1b1e24",{rough:.3}),{r:.004}),0,e-.005,.136)],glow:[z(Q(.06,.012,.004,Rt(),{r:.002}),0,e-.04,.136)],lights:[],hit:[.35,.35,.35,e],readout:!0}},valve(n){const e=n.y??.45,t=n.medium==="gas",i=ie(t?"#c9a227":"#9aa3ad",{rough:.35,metal:.8}),s=ie("#d8b46a",{rough:.3,metal:.85}),o=ie(t?"#f2c230":"#2f7fd8",{rough:.45}),r=Je(.018,.018,.7,i,16);r.rotation.z=Math.PI/2;const a=new Ft;return a.add(z(Q(.16,.012,.03,o,{r:.005}),.06,0,-.015)),a.position.set(0,e+.05,.12),a.userData.anim=!0,{parts:[z(r,.35,e-.018+.018,.12),z(Je(.032,.032,.07,s,20),0,e-.035,.12),z(Q(.08,.07,.07,ie("#2a2d33",{rough:.6}),{r:.01}),0,e+.03,.12),a],glow:[z(Q(.014,.014,.004,Rt(),{r:.002}),0,e+.075,.157)],lights:[],hit:[.4,.4,.4,e],fx:l=>{a.rotation.y=(1-l)*Math.PI/2},slow:!0}},siren(n){const e=n.y??2.5,t=ie("#e9ebee",{rough:.45}),i=Rt();return{parts:[z(Q(.22,.26,.08,t,{r:.03}),0,e-.13,.14),z(Q(.16,.1,.01,ie("#2b2e35",{rough:.7}),{r:.01}),0,e-.1,.183)],glow:[z(Q(.18,.06,.05,i,{r:.02}),0,e+.06,.15)],lights:[],hit:[.5,.5,.45,e],strobe:!0}},bike(){const n=ie("#2b3038",{rough:.35,metal:.6}),e=ie("#15171b",{rough:.8}),t=ie("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(L,H,w=.022,y=n)=>{const b=new K(0,L[0],L[1]),B=new K(0,H[0],H[1]),k=new ut(new Wn(w,w,b.distanceTo(B),12),y);return k.position.copy(b).add(B).multiplyScalar(.5),k.quaternion.setFromUnitVectors(new K(0,1,0),B.clone().sub(b).normalize()),k},a=L=>{const H=[],w=new ut(new vi(i,.03,10,48),e),y=new ut(new vi(i-.035,.011,8,48),t);for(const B of[w,y])B.rotation.y=Math.PI/2,B.position.set(0,s,L),H.push(B);for(let B=0;B<8;B++){const k=new ut(new Wn(.003,.003,(i-.04)*2,4),t);k.rotation.x=B*Math.PI/8,k.position.set(0,s,L),H.push(k)}const b=new ut(new Wn(.03,.03,.1,16),t);return b.rotation.z=Math.PI/2,b.position.set(0,s,L),H.push(b),H},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],h=[.7,.46],d=new ut(new Wn(.075,.075,.07,24),ie("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-o);const f=new ut(new Wn(.09,.09,.008,28),t);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const m=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,t);m.position.x=.07;const _=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],g=[Math.sin(_)*.06,-Math.cos(_)*.06],E=new ut(new Gn(.09,.4,.085),ie("#1d2026",{rough:.45}));E.rotation.x=_,E.position.set(0,p[0]+g[0]*.9,p[1]+g[1]*.9);const P=new ut(new Gn(.094,.16,.012),Rt());P.rotation.x=_,P.position.set(0,p[0]+g[0]*1.55,p[1]+g[1]*1.55);const M=z(Q(.15,.05,.26,e,{r:.02}),0,.93,-.28),C=new ut(new Wn(.014,.014,.62,12),e);return C.rotation.z=Math.PI/2,C.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),d,f,m,E,M,C,r(l,h,.03),r(l,u,.024),r(u,c,.022),r(h,c,.03),r(l,[s,-o],.015),r([u[0]-.03,u[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(u,[.93,-.25],.014,t),r(c,[1.02,.34],.016)],glow:[P],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const e=n.length??.4,t=n.y??0;return{parts:[z(Q(e,e,e,ie("#c9ccd2",{rough:.6}),{r:.03}),0,t,0)],glow:[z(Q(.03,.03,.006,Rt()),e*.3,t+e*.8,e/2+.003)],lights:[],hit:[e+.2,e+.2,e+.2,t+e/2]}}};function mf(n,e){const o=ie("#eef0f2",{rough:.45}),r=ie("#b9bec7",{rough:.25,metal:.8}),a=ie("#2a2e36",{rough:.5}),l=new Ft,u=new di({color:"#1b2230",roughness:.15,emissive:e,emissiveIntensity:0}),c=z(new ut(new dl(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const f=z(Q(.025,.1,.01,ie("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),m=new Ft;m.add(f),m.rotation.z=d*Math.PI*2/3,l.add(m)}l.position.set(0,.4,.6/2+.012);const h=new ut(new vi(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[z(Q(.6,.85,.6,o,{r:.03}),0,0,0),z(Q(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),z(Je(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[c,z(Q(.03,.012,.006,Rt(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let nr=null;function YM(){if(nr)return nr;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),e.globalAlpha=.35,e.lineWidth=22,e.beginPath(),e.arc(64,64,50,0,Math.PI*2),e.stroke(),nr=new Gi(n),nr.userData.shared=!0,nr}const gf=new qe,ya={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class KM{constructor(e,t){this.cfg=e,this.id=e.id;const i=qM[e.type](e,t);this.group=new Ft,this.group.position.set(e.pos[0],0,e.pos[1]),this.group.rotation.y=ls.degToRad(e.rot||0),this.model=new Ft,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.fx=i.fx||null,this.slow=!!i.slow,this.strobe=!!i.strobe,this.alarm=["leak","gas","co2","siren"].includes(e.type),this.alarmClock=0,this.spinOn=e.fanString!=="off",this.lightOn=!(e.type==="ceilingFan"&&e.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new qs(new Es({map:YM(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],ya[e.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,ya[e.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring),this.readout=i.readout?GM("ppm"):null,this.readout&&(this.readout.sprite.position.set(0,i.hit[3]+.5,ya[e.type]??.12),this.group.add(this.readout.sprite)),this.tag=["leak","gas","co2","valve","siren"].includes(e.type)?$M(e.type):null,this.tag&&(this.tag.sprite.position.set(0,i.hit[3]+.3,ya[e.type]??.12),this.group.add(this.tag.sprite));for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new ut(new Gn(s,o,r),new ui),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:e.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new qe("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(e){return e.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(e,{instant:t=!1,delay:i=0}={}){if(this.readout){const o=Number.isFinite(e.value)?e.value:this.cfg.link?.id?null:e.on?1480:620;this.readout.set(o),this.co2Alarm=(o??0)>=Kp,e={...e,value:o,on:o!=null,color:Tu[el(o)]}}this.tag&&this.paintTag(e);const s=this.cfg.capabilities.includes("brightness");this.goal=e.on?s?e.brightness:1:0,Ha(e,this.goalColor),this.delay=i,t?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}paintTag(e){const t=this.cfg.type,i={leak:"#1f6fd1",gas:"#d9480f",co2:"#2b2f38",valve:this.cfg.medium==="gas"?"#c79a00":"#1f7fd1",siren:"#b3261e"}[t];let s;t==="valve"?s=e.on?"#3ccf7a":"#ff3b3b":t==="siren"?s=e.on?"#ff3b3b":"rgba(255,255,255,0.55)":t==="co2"?s=Tu[el(Number.isFinite(e.value)?e.value:e.on?1500:null)]:s=e.on?"#ff3b3b":"#3ccf7a",this.tag.set(s,t==="valve"&&!e.on?"#4a4f58":i),this.readout&&Number.isFinite(e.value)?this.tag.sprite.visible=!1:this.tag.sprite.visible=!0}bump(){this.pulse=1}setTimer(e){if(!e)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=HM(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=e.left;const t=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(e)||t}highlight(e=4){this.flash=e,this.ring.visible=!0}update(e){let t=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-e);const s=this.flash,o=Math.min(1,s/.4);this.ring.material.opacity=o*(.55+.45*Math.sin(s*9)),this.ring.scale.setScalar(.55+.12*Math.sin(s*9)),s===0&&(this.ring.visible=!1),t=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+e,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),t=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.alarm&&this.goal>.5&&(this.cfg.type!=="co2"||this.co2Alarm)){this.alarmClock+=e;const s=this.alarmClock;if(this.flash||(this.ring.visible=!0,this.ring.material.color.set("#ff3030"),this.ring.material.opacity=.45+.45*Math.abs(Math.sin(s*4)),this.ring.scale.setScalar(.7+.35*(s*1.3%1))),this.strobe){const o=s*2.5%1<.35;for(const r of this.glow)r.emissive.set(o?"#ff1a1a":"#330000"),r.emissiveIntensity=o?4:.3}t=!0}else this.alarmClock&&(this.alarmClock=0,this.flash||(this.ring.visible=!1,this.ring.material.color.set("#59a8ff")),this.write(),t=!0);if(this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=e*9*this.level,t=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const s of this.lights)s.color.copy(this.movie.color);t=!0}return this.step(e)||t}step(e){if(this.delay>0)return this.delay-=e,!0;const t=1-Math.exp(-e*(this.coverFx||this.slow?1.4:this.fx?2:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*t,this.hover+=s*(1-Math.exp(-e*14)),this.pulse*=Math.exp(-e*7),this.color.lerp(this.goalColor,1-Math.exp(-e*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const e=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*e,s.color.copy(this.color);const t=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=t+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=t+this.hover*.5,this.level<.001&&s.emissive.copy(gf.set("#5b6b93")),s.color.copy(gf.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level),this.fx&&this.fx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function ZM(n){const e=ie(n.paint||"#4a4f57",{rough:.22,metal:.6}),t=ie("#141c26",{rough:.06,metal:.45}),i=ie("#121316",{rough:.85}),s=ie("#2a2c31",{rough:.6}),o=ie("#c3c7cd",{rough:.28,metal:.85}),r=[z(Q(1.96,.2,4.7,s,{r:.06}),0,.26,0),z(Q(1.94,.62,4.74,e,{r:.12}),0,.42,0),z(Q(1.8,.6,2.9,t,{r:.08}),0,1.02,-.32),z(Q(1.84,.08,2.95,e,{r:.04}),0,1.6,-.32),z(Q(1.86,.05,1.55,e,{r:.03}),0,1,1.55),z(Q(1.86,.08,.05,ie("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),z(Q(1.3,.22,.04,i,{r:.03}),0,.6,2.37),z(Q(1.8,.07,.04,ie("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const u of[-1,1]){r.push(z(Q(.04,.04,2.4,o,{r:.015}),u*.78,1.66,-.32)),r.push(z(Q(.1,.08,.22,e,{r:.02}),u*1.02,1.08,.95));for(const c of[-1,1]){const h=Je(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(z(h,u*.86,.4,c*1.5));const d=Je(.27,.27,.02,o,22);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(z(d,u*1.01,.4,c*1.5)),r.push(z(Q(.06,.12,1.02,s,{r:.03}),u*.99,.78,c*1.5))}}const a=Q(.02,.09,.14,Rt(),{r:.01}),l=Q(1.4,.015,.02,Rt(),{r:.006});return{parts:r,glow:[z(a,-.985,.9,-1.6),z(l,0,1.04,.85)],lights:[cn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const vf=new bi,Ma=new K;class Zp extends Qg{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new kt(e,3)),this.setAttribute("uv",new kt(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new bu(t,6,1);return this.setAttribute("instanceStart",new Fi(i,3,0)),this.setAttribute("instanceEnd",new Fi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new bu(t,6,1);return this.setAttribute("instanceColorStart",new Fi(i,3,0)),this.setAttribute("instanceColorEnd",new Fi(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Bg(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),vf.setFromBufferAttribute(t),this.boundingBox.union(vf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oo),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)Ma.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Ma)),Ma.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Ma));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}He.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new it},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};qn.line={uniforms:Ys.merge([He.common,He.fog,He.line]),vertexShader:`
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
		`};class Jp extends pn{constructor(e){super({type:"LineMaterial",uniforms:Ys.clone(qn.line.uniforms),vertexShader:qn.line.vertexShader,fragmentShader:qn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const uc=new Zt,_f=new K,xf=new K,bn=new Zt,Sn=new Zt,Ri=new Zt,dc=new K,hc=new Jt,wn=new av,yf=new K,ba=new bi,Sa=new Oo,Pi=new Zt;let Ui,Vs;function Mf(n,e,t){return Pi.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Pi.multiplyScalar(1/Pi.w),Pi.x=Vs/t.width,Pi.y=Vs/t.height,Pi.applyMatrix4(n.projectionMatrixInverse),Pi.multiplyScalar(1/Pi.w),Math.abs(Math.max(Pi.x,Pi.y))}function JM(n,e){const t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){wn.start.fromBufferAttribute(s,a),wn.end.fromBufferAttribute(o,a),wn.applyMatrix4(t);const u=new K,c=new K;Ui.distanceSqToSegment(wn.start,wn.end,c,u),c.distanceTo(u)<Vs*.5&&e.push({point:c,pointOnLine:u,distance:Ui.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function jM(n,e,t){const i=e.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),h=-e.near;Ui.at(1,Ri),Ri.w=1,Ri.applyMatrix4(e.matrixWorldInverse),Ri.applyMatrix4(i),Ri.multiplyScalar(1/Ri.w),Ri.x*=o.x/2,Ri.y*=o.y/2,Ri.z=0,dc.copy(Ri),hc.multiplyMatrices(e.matrixWorldInverse,r);for(let d=0,f=c;d<f;d++){if(bn.fromBufferAttribute(l,d),Sn.fromBufferAttribute(u,d),bn.w=1,Sn.w=1,bn.applyMatrix4(hc),Sn.applyMatrix4(hc),bn.z>h&&Sn.z>h)continue;if(bn.z>h){const P=bn.z-Sn.z,M=(bn.z-h)/P;bn.lerp(Sn,M)}else if(Sn.z>h){const P=Sn.z-bn.z,M=(Sn.z-h)/P;Sn.lerp(bn,M)}bn.applyMatrix4(i),Sn.applyMatrix4(i),bn.multiplyScalar(1/bn.w),Sn.multiplyScalar(1/Sn.w),bn.x*=o.x/2,bn.y*=o.y/2,Sn.x*=o.x/2,Sn.y*=o.y/2,wn.start.copy(bn),wn.start.z=0,wn.end.copy(Sn),wn.end.z=0;const _=wn.closestPointToPointParameter(dc,!0);wn.at(_,yf);const p=ls.lerp(bn.z,Sn.z,_),g=p>=-1&&p<=1,E=dc.distanceTo(yf)<Vs*.5;if(g&&E){wn.start.fromBufferAttribute(l,d),wn.end.fromBufferAttribute(u,d),wn.start.applyMatrix4(r),wn.end.applyMatrix4(r);const P=new K,M=new K;Ui.distanceSqToSegment(wn.start,wn.end,M,P),t.push({point:M,pointOnLine:P,distance:Ui.origin.distanceTo(M),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class bf extends ut{constructor(e=new Zp,t=new Jp({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let r=0,a=0,l=t.count;r<l;r++,a+=2)_f.fromBufferAttribute(t,r),xf.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+_f.distanceTo(xf);const o=new bu(s,2,1);return e.setAttribute("instanceDistanceStart",new Fi(o,1,0)),e.setAttribute("instanceDistanceEnd",new Fi(o,1,1)),this}raycast(e,t){const i=this.material.worldUnits,s=e.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ui=e.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Vs=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),Sa.copy(a.boundingSphere).applyMatrix4(r);let u;if(i)u=Vs*.5;else{const h=Math.max(s.near,Sa.distanceToPoint(Ui.origin));u=Mf(s,h,l.resolution)}if(Sa.radius+=u,Ui.intersectsSphere(Sa)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ba.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=Vs*.5;else{const h=Math.max(s.near,ba.distanceToPoint(Ui.origin));c=Mf(s,h,l.resolution)}ba.expandByScalar(c),Ui.intersectsBox(ba)!==!1&&(i?JM(this,t):jM(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(uc),this.material.uniforms.resolution.value.set(uc.z,uc.w))}}const Bn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},fc={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},QM={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},jp={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},wa=72,e2=2.5,Sf=.02;class t2{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ft,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=jp[e.wall];const t=new Ft;t.position.z=.1+.105;const i=ie("#f3f4f6",{rough:.35});this.led=new di({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=Q(.8,.012,.075,ie("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ft,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Gi(this.canvas),this.tex.colorSpace=rn;const s=ie("#fbfbfc",{rough:.18}),o=ie("#d9dce1",{rough:.5}),r=[];for(let u=0;u<7;u++)r.push(z(Q(.84,.004,.008,o,{r:0}),0,.145,-.075+u*.022));this.screen=new ut(new Hi(.1,.0375),new ui({map:this.tex,toneMapped:!1}));const a=e.type||"ac";a==="ac"?t.add(z(Q(.94,.29,.21,i,{r:.05}),0,-.145,0),z(Q(.9,.2,.012,s,{r:.006}),0,-.075,.104),z(Q(.82,.03,.09,ie("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),z(Q(.94,.006,.012,ie("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,z(Q(.115,.05,.004,ie("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),z(this.screen,.3,.005,.1135),z(Q(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,t,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),t.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(t),this.body=t,t.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new pl(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new Zp;if(l.setPositions(new Float32Array(wa*6)),l.setColors(new Float32Array(wa*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(Mu),this.flowCol.setUsage(Mu),this.flow=new bf(l,new Jp({linewidth:2.4,vertexColors:!0,blending:Wa,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Sf-(e.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const c=new Ft;c.rotation.y=u*Math.PI/2;const h=new bf(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,c.add(h),this.group.add(c),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=Sf-(e.y+this.flow.position.y),this.seeds=Array.from({length:wa},(u,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new ut(new Gn(1.2,.6,.6),new ui),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new qe(Bn.cool),this.goalColor=this.color.clone(),this.speed=fc.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(e,t,{shell:i,fascia:s,grille:o}){const r=ie("#2b2e34",{rough:.6});if(e==="cassette"){t.position.z=0,t.add(z(Q(.64,.035,.64,s,{r:.012}),0,-.035,0),z(Q(.38,.004,.38,o,{r:.004}),0,-.038,0),z(this.screen,.2,-.039,.2),z(Q(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=Q(.46,.006,.05,r,{r:.004}),u=new Ft;u.rotation.y=a*Math.PI/2,u.add(z(l,0,-.04,.25)),t.add(u)}this.flapPivot.visible=!1}else if(e==="ducted"){t.position.z=.5,t.add(z(Q(1.2,.02,.16,s,{r:.006}),0,-.02,0),z(Q(1.12,.004,.1,r,{r:.002}),0,-.022,0),z(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)t.add(z(Q(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else e==="floor"&&(t.position.z=.1+.16,t.add(z(Q(.52,1.76,.3,i,{r:.05}),0,0,0),z(Q(.48,1.3,.012,s,{r:.01}),0,.08,.15),z(Q(.42,.2,.012,r,{r:.01}),0,1.42,.152),z(this.screen,0,1.2,.158),z(Q(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),t.add(this.flapPivot))}anchor(e){return e.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(e){const t=`${e.on}|${e.mode}|${Math.round(e.target??0)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),e.on&&Number.isFinite(e.target)&&(i.fillStyle=`#${new qe(Bn[e.mode]||Bn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(e.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.drawScreen(e),this.goal=e.on&&!e.idle?1:0,this.goalColor.set(Bn[e.mode]||Bn.cool),this.speed=fc[e.fan]??fc.auto,e.sleep&&(this.speed*=.6),this.swing=e.swing,t&&(this.power=this.goal,this.color.copy(this.goalColor))}update(e){this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-e*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.clock+=e;const t=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:QM[this.swing]??38;this.angle+=(t-this.angle)*(1-Math.exp(-e*4)),this.flapPivot.rotation.x=ls.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const e=this.flowPos,t=this.flowCol,i=ls.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,u=(c,h,d,f)=>{const m=e2*h,_=.36+.5*h,p=Math.sin(this.clock*1.6+c.wobble+h*5)*.035*h,g=-s*m-.35*h*h,E=Math.max(0,this.floorY-g);d[f]=c.u*(_+E*.5)+p,d[f+1]=g+E,d[f+2]=o*m+E*.6};for(let c=0;c<wa;c++){const h=this.seeds[c],d=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,d-.085);u(h,d,e.array,c*6),u(h,f,e.array,c*6+3);const m=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;t.array[c*6]=r*m,t.array[c*6+1]=a*m,t.array[c*6+2]=l*m,t.array[c*6+3]=r*m*.1,t.array[c*6+4]=a*m*.1,t.array[c*6+5]=l*m*.1}e.needsUpdate=!0,t.needsUpdate=!0}}class n2{constructor(e){this.cfg=e,this.id=e.id,this.group=new Ft,this.group.position.set(e.pos[0],e.y,e.pos[1]),this.group.rotation.y=jp[e.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Gi(this.canvas),this.tex.colorSpace=rn;const t=new Ft;t.position.z=.11,this.led=new di({color:"#30343c",emissive:"#000000",roughness:.4}),t.add(z(Q(.11,.14,.022,ie("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),z(new ut(new Hi(.084,.105),new ui({map:this.tex,toneMapped:!1})),0,.008,.0125),z(Q(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(t),this.body=t,t.userData.anim=!0,this.led.userData.live=!0,t.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new pl(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new ut(new Gn(.45,.45,.4),new ui),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:e.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new qe(Bn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(e){return e.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(e){const t=`${e.on}|${e.idle}|${e.mode}|${Math.round(e.target??0)}|${e.roomTemp==null?"":Math.round(e.roomTemp)}`;if(t===this.shown)return;this.shown=t;const i=this.canvas.getContext("2d"),s=`#${new qe(Bn[e.mode]||Bn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=e.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(e.on?`${Math.round(e.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=e.on?s:"#5d6472",i.fillText(e.on?e.idle?`${e.mode} · idle`:e.mode:"",64,118),e.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(e.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(e,{instant:t=!1}={}){this.goal=e.on&&!e.idle?1:0,this.color.set(Bn[e.mode]||Bn.heat),this.draw(e),t&&(this.power=this.goal)}update(e){return this.power+=(this.goal-this.power)*(1-Math.exp(-e*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-e*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const i2=n=>n.type==="thermostat"?new n2(n):new t2(n),tl=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Pn=.04,s2=1/0,o2=.45,wf=.6;function Ef(n,e,t,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(e*t);for(let a=0;a<3;a++){for(let l=0;l<t;l++){const u=l*e;let c=0;for(let h=0;h<=i&&h<e;h++)c+=o[u+h];for(let h=0;h<e;h++)r[u+h]=c/s,h+i+1<e&&(c+=o[u+h+i+1]),h-i>=0&&(c-=o[u+h-i])}for(let l=0;l<e;l++){let u=0;for(let c=0;c<=i&&c<t;c++)u+=r[c*e+l];for(let c=0;c<t;c++)o[c*e+l]=u/s,c+i+1<t&&(u+=r[(c+i+1)*e+l]),c-i>=0&&(u-=r[(c-i)*e+l])}}return o}const Tf=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function r2(n,e,t){const i=new Ft,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=t.bounds,u=Math.max(1,Math.ceil((a-o)/Pn)),c=Math.max(1,Math.ceil((l-r)/Pn)),h=n.roomParts.filter(C=>C.level===t.id),d=[...new Set(h.map(C=>C.id))],f=new Int16Array(u*c).fill(-1);for(const C of h){const L=d.indexOf(C.id),H=Math.max(0,Math.floor((C.x-o)/Pn)),w=Math.min(u,Math.ceil((C.x+C.w-o)/Pn)),y=Math.max(0,Math.floor((C.z-r)/Pn)),b=Math.min(c,Math.ceil((C.z+C.d-r)/Pn));for(let B=y;B<b;B++)f.fill(L,B*u+H,B*u+w)}const m=new Set(e.flatMap(C=>C.members)),_=n.lights.filter(C=>C.level===t.id&&!C.plate&&(m.has(C.id)||!C.dumb&&!C.device));if(!_.length)return{group:i,meshes:s};const p=_.map(C=>d.indexOf(C.room)),g=d.map((C,L)=>_.map((H,w)=>w).filter(H=>p[H]===L)),E=new Int16Array(u*c).fill(-1),P=new Float32Array(u*c).fill(1/0);for(let C=0;C<c;C++){const L=r+(C+.5)*Pn;for(let H=0;H<u;H++){const w=f[C*u+H];if(w<0)continue;const y=o+(H+.5)*Pn;let b=1/0,B=-1;for(const k of g[w]){const V=y-_[k].pos[0],W=L-_[k].pos[1],U=V*V+W*W;U<b&&(b=U,B=k)}E[C*u+H]=B,P[C*u+H]=Math.sqrt(b)}}const M=Math.max(1,Math.round(o2/Pn));return e.forEach((C,L)=>{const H=new Set(_.map((J,ee)=>C.members.includes(J.id)?ee:-1).filter(J=>J>=0));if(!H.size)return;const w=new Set([...H].map(J=>d.indexOf(_[J].room)));let y=0;const b=[...H];for(let J=0;J<b.length;J++)for(let ee=J+1;ee<b.length;ee++)y=Math.max(y,Math.hypot(_[b[J]].pos[0]-_[b[ee]].pos[0],_[b[J]].pos[1]-_[b[ee]].pos[1]));const B=Math.max(wf+.3,Math.min(s2,1.05*y/2)),k=new Float32Array(u*c);for(let J=0;J<u*c;J++)H.has(E[J])&&P[J]<B&&w.has(f[J])&&(k[J]=1);for(const J of H){const[ee,we]=_[J].pos,Ve=Math.ceil(wf/Pn),Ae=Math.round((ee-o)/Pn),ct=Math.round((we-r)/Pn);for(let gt=Math.max(0,ct-Ve);gt<Math.min(c,ct+Ve+1);gt++)for(let st=Math.max(0,Ae-Ve);st<Math.min(u,Ae+Ve+1);st++)(st-Ae)**2+(gt-ct)**2<=Ve*Ve&&w.has(f[gt*u+st])&&(k[gt*u+st]=1)}const V=new Float32Array(u*c);for(let J=0;J<u*c;J++)w.has(f[J])&&(V[J]=1);const W=Ef(k,u,c,M),U=Ef(V,u,c,M),G=new Float32Array(u*c);for(let J=0;J<u*c;J++)G[J]=V[J]&&U[J]>.001?W[J]/U[J]:0;const T=document.createElement("canvas");T.width=u,T.height=c;const O=T.getContext("2d"),S=O.createImageData(u,c),I=new qe(C.color||tl[L%tl.length]),[R,j,ae]=[I.r*255,I.g*255,I.b*255];for(let J=0;J<u*c;J++){const ee=G[J],we=Tf(.4,.5,ee),Ve=we*(1-Tf(.5,.62,ee)),Ae=we*.32+Ve*.68;S.data[J*4]=R,S.data[J*4+1]=j,S.data[J*4+2]=ae,S.data[J*4+3]=Math.round(Ae*255)}O.putImageData(S,0,0);const he=new Gi(T);he.colorSpace=rn;const Me=new ut(new Hi(u*Pn,c*Pn),new ui({map:he,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Me.rotation.x=-Math.PI/2,Me.position.set(o+u*Pn/2,.008+(e.length-L)*.002,r+c*Pn/2),Me.renderOrder=2+e.length-L;const Ie=new Uint8Array(u*c);for(let J=0;J<u*c;J++)Ie[J]=G[J]>.45?1:0;Me.userData={kind:"zone",id:C.id,level:0,goal:0,mask:Ie,W:u,H:c},i.add(Me),s.set(C.id,Me)}),{group:i,meshes:s}}const a2=4;function l2(){const n=new di({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),e=new ut(new md(.16,.78,6,16),n);e.position.y=.16+.39+.04;const t=new ut(new Ii(.12,20,14),n);t.position.y=1.08+.12;const i=new Ft;i.add(e,t);const s=new ut(new _d(.22,.3,40),new ui({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:li}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ft;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function c2(n,e){const t=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,u,c)=>l.find(h=>u>=h.x&&u<=h.x+h.w&&c>=h.z&&c<=h.z+h.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=l2();e(l.level)?.add(u.g),t.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new K,lying:!1})}function a(l,u){const{cfg:c}=l,h=s(c.room);if(u.inBed){const p=i.filter(g=>r(h,g.pos[0],g.pos[1])).sort((g,E)=>Math.hypot(g.pos[0]-c.pos[0],g.pos[1]-c.pos[1])-Math.hypot(E.pos[0]-c.pos[0],E.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=ls.degToRad(p.rot||0),!0}l.lying=!1;const d=ls.degToRad(c.rot||0);let f,m;if(Number.isFinite(u.distance)&&u.distance>0)f=c.pos[0]+Math.sin(d)*u.distance,m=c.pos[1]+Math.cos(d)*u.distance;else{const p=h[0];f=p?p.x+p.w/2:c.pos[0],m=p?p.z+p.d/2:c.pos[1]}let _=null;for(const p of h){const g=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),E=Math.min(Math.max(m,p.z+.3),p.z+p.d-.3),P=Math.hypot(g-f,E-m);(!_||P<_.d)&&(_={d:P,cx:g,cz:E})}return _&&(f=_.cx,m=_.cz),l.target.set(f,0,m),l.yaw=Math.atan2(c.pos[0]-f,c.pos[1]-m),!0}return{figures:t,set(l,u){const c=t.get(l);if(!c)return;c.state=u;const h=!o.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=h?1:0,h&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of t.values()){const h=1-Math.exp(-l*a2);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*h,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const Qp=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],u2=n=>Qp.some(e=>n[e]),d2=n=>n.userData?.live===!0;function e0(n){return!d2(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function h2(n){return e0(n)?["bake",n.type,...Qp.map(e=>n[e]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function pc(n,{isScope:e=()=>!1,skip:t=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let f=d.parent;f;f=f.parent)if(f===n||e(f))return f;return n},s=(d,f)=>{for(let m=d;m&&m!==f;m=m.parent)if(!m.visible)return!1;return!0},o=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&o.push(d)});const r=new Map,a=[],l=[],u=new Jt;for(const d of o){if(e(d)||t(d)||d.userData.batched)continue;const f=i(d);if(!s(d,f))continue;const m=d.geometry;if(!m?.attributes?.position||m.attributes.position.itemSize!==3||m.isInstancedBufferGeometry)continue;const _=m.index?m.toNonIndexed():m.clone();l.push(_),_.attributes.normal||_.computeVertexNormals(),u.copy(f.matrixWorld).invert().multiply(d.matrixWorld),_.applyMatrix4(u);const p=u.determinant()<0,g=_.attributes.position.count,E=[].concat(d.material),P=Array.isArray(d.material)&&_.groups.length?_.groups:[{start:0,count:g,materialIndex:0}];let M=!1;for(const C of P){const L=E[C.materialIndex];if(!L)continue;const H=Math.min(C.count,g-C.start);if(H<=0)continue;const w=`${h2(L)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;r.has(f)||r.set(f,new Map);const y=r.get(f);y.has(w)||y.set(w,{mat:L,bake:e0(L),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),y.get(w).parts.push({g:_,start:C.start,count:H,color:L.color,vc:L.vertexColors,flip:p}),M=!0}M&&a.push(d)}const c=[],h=[];for(const[d,f]of r)for(const m of f.values()){const _=m.parts.reduce((y,b)=>y+b.count,0),p=u2(m.mat),g=new Float32Array(_*3),E=new Float32Array(_*3),P=p?new Float32Array(_*2):null,M=m.bake?new Float32Array(_*3):null;let C=0;for(const y of m.parts){const b=y.g.attributes.position,B=y.g.attributes.normal,k=y.g.attributes.uv,V=y.g.attributes.color;for(let W=0;W<y.count;W++){let U=y.start+W;if(y.flip){const T=W%3;T&&(U+=T===1?1:-1)}const G=C+W;if(g[G*3]=b.getX(U),g[G*3+1]=b.getY(U),g[G*3+2]=b.getZ(U),E[G*3]=B.getX(U),E[G*3+1]=B.getY(U),E[G*3+2]=B.getZ(U),P&&(P[G*2]=k?k.getX(U):0,P[G*2+1]=k?k.getY(U):0),M){let T=y.color.r,O=y.color.g,S=y.color.b;y.vc&&V&&(T*=V.getX(U),O*=V.getY(U),S*=V.getZ(U)),M[G*3]=T,M[G*3+1]=O,M[G*3+2]=S}}C+=y.count}const L=new an;L.setAttribute("position",new Hn(g,3)),L.setAttribute("normal",new Hn(E,3)),P&&L.setAttribute("uv",new Hn(P,2)),M&&L.setAttribute("color",new Hn(M,3)),L.computeBoundingSphere(),L.computeBoundingBox(),h.push(L);let H=m.mat;m.bake&&(H=m.mat.clone(),H.vertexColors=!0,H.color.setRGB(1,1,1),h.push(H));const w=new ut(L,H);w.castShadow=m.cast,w.receiveShadow=m.recv,w.renderOrder=m.order,w.layers.mask=m.layers,w.userData.batched=!0,m.mat.colorWrite===!1&&(w.userData.blocker=!0),w.matrixAutoUpdate=!1,d.add(w),c.push(w)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of h)d.dispose();c.length=0}}}const mc=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,f2=`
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
}`,p2=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,m2=`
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
}`,Ea=(n,e,t={})=>new An(Math.max(1,n),Math.max(1,e),{type:Un,minFilter:Mn,magFilter:Mn,depthBuffer:!1,...t});class g2{constructor(e,{strength:t=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=e,this.samples=o,this.sceneA=Ea(4,4,{depthBuffer:!0,samples:o}),this.sceneB=Ea(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:Ea(4,4),b:Ea(4,4)})),this.down=new pn({uniforms:{tex:{value:null},texel:{value:new it},threshold:{value:i},knee:{value:s}},vertexShader:mc,fragmentShader:f2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new pn({uniforms:{tex:{value:null},dir:{value:new it}},vertexShader:mc,fragmentShader:p2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new pn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:t},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:mc,fragmentShader:m2,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new xl(null)}setSize(e,t,i=!1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(e,t),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(e/4),o=Math.ceil(t/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}startFade(e){if(!this.prev||!(e>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=e}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(e,t){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(e,t);const o=this.down.uniforms,r=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],h=u===0?this.scene:this.levels[u-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const e of this.levels)e.a.dispose(),e.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Au=null;const Cu={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Af="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function v2(n,e,t,i){const s=n.indexOf(e);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(t,s),a=n.indexOf(Af,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+t.length,u=a+Af.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function _2({lightCull:n=!1,oneTapLampShadows:e=!1}={}){if(Au)return;Au={lightCull:n,oneTapLampShadows:e};const t=Lt;if(n){let i=t.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const u=v2(i,r,a,l);u?(i=u,Cu[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}t.lights_fragment_begin=i}if(e){const i=t.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(t.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Cu.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const x2=()=>Au,Ru="house3d.quality",y2=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function M2(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const e=n.getExtension("WEBGL_debug_renderer_info"),t=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),t}catch{return""}}function b2(){try{const n=localStorage.getItem(Ru);return n==="low"||n==="high"?n:null}catch{return null}}function S2(n){try{n==="low"||n==="high"?localStorage.setItem(Ru,n):localStorage.removeItem(Ru)}catch{}}function w2(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&S2(n==="auto"?null:n);const e=M2(),t=b2();if(t)return{low:t==="low",source:"pinned",gpu:e};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:y2.test(e)||i,source:"auto",gpu:e}}const os=w2();console.info(`[house3d] quality: ${os.low?"low":"high"} (${os.source}; GPU: ${os.gpu||"unknown"})`);const t0="house3d:layout",Sd="house3d.gfx",n0=n=>{try{return localStorage.getItem(n)}catch{return null}},wd=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}};function i0(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const e=n0(t0);return e==="split"||e==="stack"?e:null}function E2(n){wd(t0,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const s0={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},o0={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},T2=os.low?{...s0}:{...o0},Pu={low:{...s0},full:{...o0}};function Ed(){try{return JSON.parse(n0(Sd)||"{}")||{}}catch{return{}}}const ti=()=>({...T2,...Ed()});function Lu(n){return wd(Sd,JSON.stringify({...Ed(),...n})),ti()}function A2(){return wd(Sd,null),ti()}const r0=()=>Object.keys(Ed()).length>0;function nl(){document.documentElement.classList.toggle("lowpower",!!ti().flatUI)}const C2="#0a0e1a",Fn=ls.degToRad,Ta=ls.clamp,R2=6,P2=89,L2=.3,D2=1.2,Aa=1,I2=.35;function a0(n,e,t,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:u=null,level:c,background:h=C2,renderer:d=null,graphics:f=null}){const m={...ti(),...f};_2({lightCull:!!m.lightCull,oneTapLampShadows:!!m.fastShaders});const _=x2(),p=d||new oM({canvas:n,antialias:m.antialias,alpha:!1,powerPreference:"high-performance"}),g=new AbortController,E=(D,Z,oe={})=>n.addEventListener(D,Z,{...oe,signal:g.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,m.pixelRatio)),p.toneMapping=cl,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=dr,p.shadowMap.autoUpdate=!1;const P=new Tg;P.background=new qe(h);const M=new Xn(24,1,.5,120),{minX:C,minZ:L,maxX:H,maxZ:w}=e.bounds,y=new K((C+H)/2,0,(L+w)/2),b=Math.max(H-C,w-L),B=new Map(e.levels.map(D=>[D.id,D]));let k=B.get(c)||e.levels[0];const V=e.camera.azimuth,W=e.camera.elevation,U=[];let G=null,T=3,O=!1;const S=new Map,I=new Map;let R=null;const j=.15;for(const D of e.levels){const Z=new Ft;Z.position.y=D.elevation;const oe=PM(e,D),de=IM(e.furniture.filter(be=>be.level===D.id));Z.add(oe.group,de),P.add(Z),S.set(D.id,{group:Z,house:oe}),m.batch&&(U.push(pc(oe.group,{isScope:be=>be.parent===oe.group&&be.isGroup})),U.push(pc(de)))}const ae=U.flatMap(D=>D.made.filter(Z=>Z.userData.blocker));for(const D of ae)D.visible=!1;const he=new Map,Me=c2(e,D=>S.get(D)?.group),Ie=[],J=[];for(const D of e.lights){const Z=new KM(D,B.get(D.level).wallHeight);he.set(D.id,Z),S.get(D.level).group.add(Z.group);for(const oe of Z.lights)oe.userData.canShadow&&(oe.shadow.autoUpdate=!1,Ie.push(oe.shadow),J.push(oe))}const ee=[...he.values()].filter(D=>D.movie);_l.onReady=()=>Wt(2);const we={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},Ve=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),Ae=()=>m.lampShadows?Math.max(0,Math.min(Ve,m.lampShadowCap??Ve)):0,ct=D=>D.lights.some(Z=>Z.intensity>0);function gt(D){if(m.shadowMix!==!1)return null;if(G?.castShadow)return"SpotLight";for(const Z of D){const oe=Z.lights.find(de=>de.userData.canShadow);if(oe)return oe.type}return null}const st=(D,Z)=>D.lights.some(oe=>oe.userData.canShadow&&(!Z||oe.type===Z));let dt=null;const wt=(D,Z)=>D.lights.find(oe=>oe.userData.canShadow&&(!Z||oe.type===Z))?.type;function at(D=!1){const Z=[...he.values()].filter(ze=>ze.cfg.level===k.id).sort((ze,Be)=>(m.lightBudget?ct(Be)-ct(ze):0)||(we[ze.cfg.type]??9)-(we[Be.cfg.type]??9)),oe=gt(Z);if(D&&dt&&dt.level===k.id&&dt.only===oe){const ze={...dt.counts},Be=new Set,Xe=new Set,bt=Ct=>{const jn=wt(Ct,oe);jn&&ze[jn]>0&&!Be.has(Ct)&&(Be.add(Ct),ze[jn]--,Xe.add(Ct.cfg.room))};for(const Ct of Z)Xe.has(Ct.cfg.room)||bt(Ct);for(const Ct of Z)bt(Ct);for(const Ct of he.values()){const jn=Be.has(Ct);for(const Go of Ct.lights)Go.userData.canShadow&&(Go.castShadow=jn&&(!oe||Go.type===oe))}return}const de=[],be=new Set;for(const ze of Z){if(de.length>=Ae())break;st(ze,oe)&&!be.has(ze.cfg.room)&&(de.push(ze),be.add(ze.cfg.room))}for(const ze of Z){if(de.length>=Ae())break;st(ze,oe)&&!de.includes(ze)&&de.push(ze)}for(const ze of he.values()){const Be=de.includes(ze);for(const Xe of ze.lights)Xe.userData.canShadow&&(Xe.castShadow=Be&&(!oe||Xe.type===oe))}const Ye={PointLight:0,SpotLight:0};for(const ze of de){const Be=wt(ze,oe);Be in Ye&&Ye[Be]++}dt={level:k.id,only:oe,counts:Ye}}const vt=new Map;for(const D of e.acs){const Z=i2(D);vt.set(D.id,Z),S.get(D.level).group.add(Z.group)}if(m.batch){const D=Z=>Z.userData?.anim===!0;for(const Z of[...he.values(),...vt.values()])U.push(pc(Z.group,{isScope:D}))}let Gt=[];function dn(){for(const[D,{group:Z}]of S)Z.visible=B.get(D).elevation<=k.elevation;for(const D of[...he.values(),...vt.values()])D.group.visible=D.cfg.level===k.id;Gt=[...[...he.values()].filter(D=>D.group.visible).map(D=>D.hit),...[...vt.values()].filter(D=>D.group.visible).map(D=>D.hit),...S.get(k.id).house.floors],at(),te.target.position.set(y.x,k.elevation,y.z),R?.(),T=3}function qt(D){const Z=Fn(V),oe=Math.sin(Z)*3.2+1.5,de=Math.cos(Z)*3.2-1.5,be=Fn(D-V),Ye=Math.cos(be),ze=Math.sin(be);te.position.set(y.x+oe*Ye+de*ze,k.elevation+10,y.z+de*Ye-oe*ze)}const Yt=new Kg(9348863,724503,.42);P.add(Yt);const te=new Th(11124991,.6);te.castShadow=!1,te.shadow.mapSize.set(2048,2048);const Dt=te.shadow.camera;Dt.left=Dt.bottom=-b*.85,Dt.right=Dt.top=b*.85,Dt.near=1,Dt.far=30,dn(),te.shadow.bias=-8e-4,te.shadow.normalBias=.04,te.shadow.radius=4,P.add(te,te.target);const Ut=Fn(e.north||0),X=new K(Math.sin(Ut),0,-Math.cos(Ut)),A=new K(Math.cos(Ut),0,Math.sin(Ut)),se=new Th(16771010,0);se.castShadow=!0,G=se,se.shadow.mapSize.setScalar(m.sunDetail),Object.assign(se.shadow.camera,{left:-b*.85,bottom:-b*.85,right:b*.85,top:b*.85,near:1,far:40}),se.shadow.bias=-8e-4,se.shadow.normalBias=.04,se.shadow.radius=3,P.add(se,se.target);const ce=new Map;for(const D of e.openings){if(D.type!=="window")continue;const Z=D.from[1]===D.to[1],oe=Math.abs(Z?D.to[0]-D.from[0]:D.to[1]-D.from[1]),de=[(D.from[0]+D.to[0])/2,(D.from[1]+D.to[1])/2],be=(Ye,ze)=>e.roomParts.find(Be=>Be.level===D.level&&Ye>Be.x&&Ye<Be.x+Be.w&&ze>Be.z&&ze<Be.z+Be.d);for(const Ye of[1,-1]){const ze=Z?0:Ye,Be=Z?Ye:0,Xe=be(de[0]-ze*.15,de[1]-Be*.15);!Xe||be(de[0]+ze*.15,de[1]+Be*.15)||(ce.has(Xe.id)||ce.set(Xe.id,[]),ce.get(Xe.id).push({nx:ze,nz:Be,area:oe*Math.max(.3,(D.head??2.1)-(D.sill??.85)),level:D.level,mid:de,len:oe,sill:D.sill??.85,head:D.head??2.1}))}}const pe=[];for(const[D,Z]of ce){const oe=e.roomParts.filter(bt=>bt.id===D),de=Math.min(...oe.map(bt=>bt.x)),be=Math.max(...oe.map(bt=>bt.x+bt.w)),Ye=Math.min(...oe.map(bt=>bt.z)),ze=Math.max(...oe.map(bt=>bt.z+bt.d)),Be=B.get(oe[0].level),Xe=new pl(16773596,0,Math.max(be-de,ze-Ye)*1.3,1.4);Xe.position.set((de+be)/2,Be.elevation+Be.wallHeight*.75,(Ye+ze)/2),P.add(Xe),pe.push({light:Xe,wins:Z,level:Be.id})}const Ce=[];for(const D of ce.values())for(const Z of D){const oe=B.get(Z.level),de=oe.elevation+(Z.sill+Z.head)/2,be=new Op(14674687,0,7,1.05,1,1.6);be.position.set(Z.mid[0]+Z.nx*.25,de,Z.mid[1]+Z.nz*.25),be.target.position.set(Z.mid[0]-Z.nx*2.4,oe.elevation,Z.mid[1]-Z.nz*2.4),be.castShadow=!1,be.visible=m.windowLight,P.add(be,be.target),Ce.push({beam:be,w:Z,level:oe.id})}const Oe=(D,Z=null)=>{const oe=document.createElement("canvas");oe.width=oe.height=128;const de=oe.getContext("2d");if(Z)de.fillStyle="rgba(10,14,24,.75)",de.beginPath(),de.arc(64,64,46,0,Math.PI*2),de.fill(),de.fillStyle=D,de.font="bold 64px system-ui, sans-serif",de.textAlign="center",de.textBaseline="middle",de.fillText(Z,64,68);else{const Ye=de.createRadialGradient(64,64,0,64,64,64);Ye.addColorStop(0,D),Ye.addColorStop(.25,D),Ye.addColorStop(1,"rgba(255,200,120,0)"),de.fillStyle=Ye,de.fillRect(0,0,128,128)}const be=new Gi(oe);return be.colorSpace=rn,be},fe=new qs(new Es({map:Oe("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));fe.scale.setScalar(b*.16),fe.visible=!1,P.add(fe);const ve=new qs(new Es({map:Oe("#ff6b5a","N"),transparent:!0,depthWrite:!1}));ve.scale.setScalar(.9),P.add(ve);const Pe=cM(P,{center:y,span:b,bounds:e.bounds,low:()=>!!m.batch,host:n.parentElement});let je=.42,Fe=0,Le=null;function et(){const D=new K(y.x,k.elevation,y.z);ve.position.copy(D).addScaledVector(X,b*.5+.45).setY(k.elevation+.35);const Z=Le?Fn(Le.elevation):-1,oe=Math.max(0,Math.sin(Z)),de=Math.min(1,Math.max(0,Le?Le.elevation/25:0)),be=Le?Fn(Le.azimuth):0,Ye=X.clone().multiplyScalar(Math.cos(be)).addScaledVector(A,Math.sin(be)).multiplyScalar(Math.cos(Z)).setY(Math.sin(Z)).normalize();se.position.copy(D).addScaledVector(Ye,18),se.target.position.copy(D);const ze=Pe.overcast;se.intensity=(oe>0?.6+2.6*de:0)*(1-.7*ze);for(const Be of pe){let Xe=0,bt=0;for(const Ct of Be.wins)Xe+=Ct.area,bt+=Ct.area*Math.max(0,Ct.nx*Ye.x+Ct.nz*Ye.z);Be.light.intensity=oe>0&&Be.level===k.id?de*(.2*Xe+.8*bt*(1-.8*ze)):0,Be.light.color.set("#dfe9ff").lerp(new qe("#ffe2b8"),Math.min(1,bt/Math.max(Xe,.01)))}se.color.set("#ff9a52").lerp(new qe("#fff3dc"),de),te.intensity=.6*(1-de),je=.42+.3*de-.08*ze*de,Yt.intensity=je;for(const{beam:Be,w:Xe,level:bt}of Ce){const Ct=Math.max(0,Xe.nx*Ye.x+Xe.nz*Ye.z)*Math.cos(Z);Be.intensity=oe>0&&bt===k.id?de*Xe.area*(2.2+9*Ct*(1-.85*ze)):0,Be.color.set("#dfeaff").lerp(new qe("#ffd7a0"),Math.min(1,Ct*1.5))}for(const Be of S.values()){const Xe=Be.house.glass;Xe&&(Xe.emissive.set("#3d5fae").lerp(new qe("#e6f0ff"),de),Xe.emissiveIntensity=.5+1.1*de,Xe.opacity=.22+.25*de)}Yt.color.set("#8ea6ff").lerp(new qe("#bcd4ff"),de).lerp(new qe("#b9bfca"),.6*ze*de),fe.visible=oe>0&&ze<.7,Pe.place(k,de),fe.position.copy(D).addScaledVector(Ye,b*1.15),fe.material.color.set("#ffb36b").lerp(new qe("#ffffff"),de)}et(),R=et;let tt=null,ot=null;function ne(){if(ot){for(const D of ot.passes)D.dispose?.();ot.dispose(),tt?.dispose(),ot=null,tt=null}}function ke(){ot||(tt=new An(4,4,{type:Un,samples:4}),ot=new gM(p,tt),ot.addPass(new vM(P,M)),ot.addPass(new Uo(new it(4,4),.34,.5,1)),ot.addPass(new xM),ot.setPixelRatio(p.getPixelRatio()),xn&&jt&&ot.setSize(xn,jt))}let me=null;const Ne=new it;function Ge(){me||(me=new g2(p,{samples:m.glowSamples??0}),p.getDrawingBufferSize(Ne),me.setSize(Ne.x,Ne.y))}const ye={PointLight:3,SpotLight:2},rt=4,nt=8,Nt={PointLight:0,SpotLight:0},It=new Set(Ce.map(D=>D.beam));let Qt=null,on=!1,ii="";const Si=D=>{for(let Z=D.parent;Z;Z=Z.parent)if(!Z.visible)return!1;return!0};function cs(){if(Qt||(Qt=[],P.traverse(D=>{(D.isPointLight||D.isSpotLight)&&Qt.push(D)})),!m.lightBudget){if(on){for(const D of Qt)D.visible=It.has(D)?m.windowLight:!0;on=!1}return}if(on=!0,m.shadowMix===!1&&G){const D=!!m.sunShadows&&G.intensity>0;G.castShadow!==D&&(G.castShadow=D,p.shadowMap.needsUpdate=!0)}if(m.lampShadows){const D=[...he.values()].filter(Z=>Z.cfg.level===k.id&&ct(Z)).map(Z=>Z.cfg.id).join(",")+`|sun:${!!G?.castShadow}`;if(D!==ii){ii=D;const Z=new Map(J.map(de=>[de,de.castShadow]));at(!0);let oe=!1;for(const[de,be]of Z)de.castShadow!==be&&(de.shadow.needsUpdate=!0,oe=!0);oe&&(p.shadowMap.needsUpdate=!0)}}for(const D of["PointLight","SpotLight"]){const Z=[],oe=[];for(const be of Qt)if(be.type===D){if(It.has(be)&&!m.windowLight){be.visible=!1;continue}Si(be)&&(be.intensity>0||be.castShadow?Z:oe).push(be)}Z.length>Nt[D]&&(Nt[D]=Math.min(nt,Math.max(ye[D],Math.ceil(Z.length/rt)*rt))),Nt[D]=Math.max(Nt[D],ye[D]),Z.sort((be,Ye)=>Ye.castShadow-be.castShadow||Ye.intensity-be.intensity);let de=Nt[D];for(const be of Z)be.visible=de>0,de--;for(const be of oe)be.visible=de>0,de--}}let Vn=null,As=[];const Vi={calls:0,tris:0},hi=p.getContext();let Kn=0,wi=0,us=null;function Cs(){P.traverse(D=>{D.isLight&&D.shadow?.map&&(D.shadow.map.dispose(),D.shadow.map=null,D.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,T=3}function ds(D){if(D<Kn)return;Kn=D+2e3;const Z=hi.getError();for(let oe=0;oe<8&&hi.getError()!==hi.NO_ERROR;oe++);if(Z!==hi.INVALID_OPERATION&&Z!==hi.OUT_OF_MEMORY){wi=0;return}wi++,wi===2?(console.warn(`[house3d] GL error ${Z} on every frame: freeing and rebuilding the shadow maps`),m.glowLite&&ot&&ne(),Cs()):wi===4&&m.lampShadows&&(us=`lamp shadows off for this session (GL error ${Z})`,console.warn(`[house3d] ${us}`),m.lampShadows=!1,ii="",at(),Cs())}const Rs=D=>{const Z=Vn?performance.now():0;Vn&&As.push(Z),Vn&&p.info.reset(),hs(D),ds(performance.now()),Vn&&(Vn.push(performance.now()-Z),Vi.calls=p.info.render.calls,Vi.tris=p.info.render.triangles)},hs=D=>{cs();const Z=ae.length>0&&p.shadowMap.needsUpdate;if(Z)for(const oe of ae)oe.visible=!0;if(m.glow?m.glowLite?(Ge(),me.render(P,M)):(ke(),ot.render(D)):p.render(P,M),Z)for(const oe of ae)oe.visible=!1};let Ps=0;const xe={az:V,el:W,dist:30,target:y.clone(),goal:{az:V,el:W,dist:30,target:y.clone()},zoom:1,focus:null,pan:new K,framed:y.clone()},_n={az:V,el:W,zoom:1,pan:new K},Ls=(D,Z)=>Z+((D-Z)%360+540)%360-180;let xn=1,jt=1,F=0,x=0,N=0;const $=new K,q=new K,Y=new K,re=new K;function ue(D,Z){const oe=Fn(D),de=Fn(Z);re.set(-Math.sin(oe)*Math.cos(de),-Math.sin(de),-Math.cos(oe)*Math.cos(de)),q.set(Math.cos(oe),0,-Math.sin(oe)),Y.crossVectors(q,re)}function le(D,Z,oe,de){ue(Z,oe);const be=D.getCenter(new K),Ye=Math.max(.3,(jt-F-x)/jt),ze=Math.tan(Fn(M.fov/2))*de*Ye,Be=Math.max(.4,(xn-N)/xn),Xe=Math.tan(Fn(M.fov/2))*M.aspect*de*Be;let bt=0;for(let Ct=0;Ct<8;Ct++){$.set(Ct&1?D.max.x:D.min.x,Ct&2?D.max.y:D.min.y,Ct&4?D.max.z:D.min.z).sub(be);const jn=$.dot(re);bt=Math.max(bt,Math.abs($.dot(q))/Xe-jn,Math.abs($.dot(Y))/ze-jn)}return{dist:bt,center:be}}function ge(){const D=xe.focus;let Z,oe=.96;const de=k.elevation,be=k.wallHeight;if(D?.kind==="room"){const Xe=e.rooms.find(bt=>bt.id===D.id);Z=new bi(new K(Xe.x,de,Xe.z),new K(Xe.x+Xe.w,de+be*.75,Xe.z+Xe.d)),oe=.84}else if(D?.kind==="ac"){const Xe=vt.get(D.id),bt=Xe.group.getWorldPosition(new K),Ct=new K(0,0,1).applyQuaternion(Xe.group.quaternion);Z=new bi().setFromCenterAndSize(new K(bt.x+Ct.x*1.3,de+1.25,bt.z+Ct.z*1.3),new K(3.6,2.6,3.6)),oe=.92}else{const Xe=k.bounds;Z=new bi(new K(Xe.minX,de,Xe.minZ),new K(Xe.maxX,de+be*.8,Xe.maxZ))}const{dist:Ye,center:ze}=le(Z,xe.goal.az,xe.goal.el,oe);xe.goal.dist=Ye*xe.zoom,xe.framed.copy(ze);const Be=k.bounds;xe.goal.target.copy(ze).add(xe.pan),xe.goal.target.x=Ta(xe.goal.target.x,Be.minX-Aa,Be.maxX+Aa),xe.goal.target.z=Ta(xe.goal.target.z,Be.minZ-Aa,Be.maxZ+Aa),xe.pan.subVectors(xe.goal.target,ze)}function _e(D,Z,oe){const de=Fn(xe.goal.az),be=2*oe*Math.tan(Fn(M.fov/2))/jt,Ye=-Z*be/Math.max(I2,Math.sin(Fn(xe.goal.el)));return{x:Math.cos(de)*D*be-Math.sin(de)*Ye,z:-Math.sin(de)*D*be-Math.cos(de)*Ye}}let Te=!1;function We(){const D=Math.abs(Ls(xe.goal.az,V)-V)>1||Math.abs(xe.goal.el-W)>1||Math.abs(xe.zoom-1)>.01||xe.pan.lengthSq()>.01;D!==Te&&(Te=D,l(D))}function Ee(){xe.focus?.kind!=="ac"&&(_n.az=xe.goal.az,_n.el=xe.goal.el),xe.focus||(_n.zoom=xe.zoom,_n.pan.copy(xe.pan)),We()}function lt(D,Z=!1){const oe=ft||St||performance.now()<Jn,de=Z?1:1-Math.exp(-D*(oe?28:5.5)),be=xe.goal,Ye=Math.abs(be.az-xe.az)+Math.abs(be.el-xe.el)+Math.abs(be.dist-xe.dist)*2+xe.target.distanceTo(be.target)*4,ze=jt/(2*Math.tan(Fn(M.fov)/2)),Be=b*.5;Ps=(Fn(Math.abs(be.az-xe.az)+Math.abs(be.el-xe.el))*de*Be/xe.dist+Math.abs(be.dist-xe.dist)*de/xe.dist*(Be/xe.dist)+xe.target.distanceTo(be.target)*de/xe.dist)*ze,xe.az+=(be.az-xe.az)*de,xe.el+=(be.el-xe.el)*de,xe.dist+=(be.dist-xe.dist)*de,xe.target.lerp(be.target,de),ue(xe.az,xe.el),M.position.copy(xe.target).addScaledVector(re,-xe.dist),M.up.set(0,1,0),M.lookAt(xe.target);const Xe=b*1.2+8,bt=xe.dist+Xe,Ct=Math.max(.3,Math.min(xe.dist-Xe,xe.dist*.5));(Math.abs(M.far-bt)>bt*.02||Math.abs(M.near-Ct)>Ct*.1)&&(M.far=bt,M.near=Ct,M.updateProjectionMatrix());const jn=Fn(xe.az);for(const{house:Go}of S.values())Go.view(Math.sin(jn),Math.cos(jn));return qt(xe.az),Ye>.002}function Et(D){let Z=!1;for(const{house:oe}of S.values()){const de=oe.update(D);de&&(Z=!0),de==="stopped"&&(O=!0)}return Z}function pt(D={}){let Z=0;for(const[oe,de]of he)de.apply(t.state.lights[oe],{...D,delay:D.stagger?.25+Z++*.06:0});for(const[oe,de]of vt)de.apply(t.state.acs[oe],D);Wt()}const xt=t.on(D=>{D.type!=="tick"&&(D.type==="light"?he.get(D.id).apply(t.state.lights[D.id]):D.type==="ac"?vt.get(D.id).apply(t.state.acs[D.id]):pt(),Wt())}),Ue=new sv,Re=new it;let ht=null,$e=null;function Qe(D,{zones:Z=!1}={}){const oe=n.getBoundingClientRect();Re.set((D.clientX-oe.left)/oe.width*2-1,-((D.clientY-oe.top)/oe.height)*2+1),Ue.setFromCamera(Re,M);const de=Ue.intersectObjects(Gt,!1),be=de.find(Ye=>Ye.object.userData.kind!=="room");if(be)return be.object.userData;if(Z){const Ye=[...I].filter(([Be])=>Be.startsWith(`${k.id}|`)).map(([,Be])=>Be);let ze=null;for(const Be of Ue.intersectObjects(Ye,!1)){const Xe=Be.object.userData;if(!Xe.mask||!Be.uv)continue;const bt=Math.min(Xe.W-1,Math.floor(Be.uv.x*Xe.W)),Ct=Math.min(Xe.H-1,Math.floor((1-Be.uv.y)*Xe.H));Xe.mask[bt+Ct*Xe.W]&&(!ze||Be.object.renderOrder>ze.renderOrder)&&(ze=Be.object)}if(ze)return{kind:"group",id:ze.userData.id,x:D.clientX-oe.left,y:D.clientY-oe.top}}return de.length?de[0].object.userData:null}const At=36;function Mt(D){const Z=n.getBoundingClientRect(),oe=D.clientX-Z.left,de=D.clientY-Z.top;Re.set(oe/Z.width*2-1,-(de/Z.height)*2+1),Ue.setFromCamera(Re,M);const be=new Map;for(const Ye of Ue.intersectObjects(Gt,!1)){const ze=Ye.object.userData;ze.kind!=="room"&&be.set(`${ze.kind}|${ze.id}`,{kind:ze.kind,id:ze.id,d:0})}for(const Ye of[...he.values(),...vt.values()]){if(!Ye.group.visible||(Ye.anchor($).project(M),$.z>1))continue;const ze=Math.hypot(($.x*.5+.5)*xn-oe,(-$.y*.5+.5)*jt-de),Be=Ye.hit.userData,Xe=`${Be.kind}|${Be.id}`;ze<At&&(!be.has(Xe)||be.get(Xe).d>ze)&&be.set(Xe,{kind:Be.kind,id:Be.id,d:ze})}return[...be.values()].sort((Ye,ze)=>Ye.d-ze.d)}function De(D){return D?.kind==="light"?he.get(D.id):D?.kind==="ac"?vt.get(D.id):null}function Ke(D){const Z=De(D);return Z?(Z.anchor($).project(M),{x:($.x*.5+.5)*xn,y:(-$.y*.5+.5)*jt}):null}function Ze(D,Z){for(const[oe,de]of I)oe.endsWith(`|${D}`)&&(de.userData.goal=Z?1:j)}function Ot(D){if(ht?.kind===D?.kind&&ht?.id===D?.id)return;const oe=De(ht);oe&&(oe.hoverGoal=0),ht?.kind==="group"&&Ze(ht.id,!1),ht=D&&D.kind!=="room"?D:null;const de=De(ht);de&&(de.hoverGoal=1),ht?.kind==="group"&&Ze(ht.id,!0),n.style.cursor=ht?"pointer":$e?.moved?"grabbing":"grab",i(ht?{...ht,...Ke(ht)}:null),Wt()}const mt=new Map;let ft=null,St=null,tn=null,Zn=0,Jn=0;const si=()=>{const[D,Z=D]=mt.values();return[D,Z]},Wi=()=>{const[D,Z]=si();return Math.max(1,Math.hypot(D.x-Z.x,D.y-Z.y))},$i=(D,Z)=>{const oe=n.getBoundingClientRect();return{x:D-oe.left-xn/2+N/2,y:Z-oe.top-jt/2-(F-x)/2}},fi=()=>{const[D,Z]=si();return $i((D.x+Z.x)/2,(D.y+Z.y)/2)},Xi=D=>{const Z=_e(D.x,D.y,xe.goal.dist);return{x:xe.goal.target.x+Z.x,z:xe.goal.target.z+Z.z}};function yl(D,Z){const oe=_e(Z.x,Z.y,xe.goal.dist);xe.pan.set(D.x-oe.x-xe.framed.x,0,D.z-oe.z-xe.framed.z),ge(),Ee(),Wt()}function zt(D,Z,oe){xe.zoom=Ta(D,L2,D2),ge(),yl(Z,oe)}function ln(){ft={fingers:Math.min(2,mt.size),spread:Wi(),zoom:xe.zoom,spot:Xi(fi())}}const Ei=()=>zt(ft.zoom*ft.spread/Wi(),ft.spot,fi());E("pointerdown",D=>{n.setPointerCapture(D.pointerId),mt.set(D.pointerId,{x:D.clientX,y:D.clientY});const Z=D.pointerType==="mouse"&&(D.button===1||D.button===2||D.shiftKey);if(mt.size===2||Z){ln(),$e=null,Ot(null),Z&&(n.style.cursor="grabbing");return}if(mt.size>2)return;$e={x:D.clientX,y:D.clientY,az:xe.goal.az,el:xe.goal.el,moved:!1};const oe=o?Qe(D,{zones:!0}):null,de=r?Mt(D):[];if(oe&&oe.kind!=="room"||de.length>1){const be=$e,Ye={x:D.clientX,y:D.clientY};be.hold=setTimeout(()=>{$e!==be||be.moved||(be.held=!0,de.length>1?r(de,Ye,"hold"):(De(oe)?.bump?.(),o(oe)),Wt())},450)}}),E("pointermove",D=>{if(mt.has(D.pointerId)&&mt.set(D.pointerId,{x:D.clientX,y:D.clientY}),ft){mt.size>=ft.fingers&&Ei();return}if($e){const Z=D.clientX-$e.x,oe=D.clientY-$e.y;!$e.moved&&Math.hypot(Z,oe)>5&&($e.moved=!0,clearTimeout($e.hold),Ot(null),n.style.cursor="grabbing"),$e.moved&&(xe.goal.az=$e.az-Z*.35,xe.goal.el=Ta($e.el+oe*.3,R2,P2),ge(),Ee(),Wt());return}Ot(Qe(D,{zones:!0}))}),E("pointerup",D=>{if(mt.delete(D.pointerId),ft){mt.size?mt.size>=2&&ln():(ft=null,n.style.cursor="grab");return}if(!$e)return;const Z=$e.moved||$e.held;if(clearTimeout($e.hold),$e=null,n.style.cursor="grab",Z)return;if(r){const de=Mt(D);if(de.length>1){r(de,{x:D.clientX,y:D.clientY},"tap"),Wt();return}}const oe=Qe(D);if(!oe){s(null);return}oe.kind==="light"&&he.get(oe.id).bump(),s(oe),Wt()}),E("pointercancel",D=>{mt.delete(D.pointerId),mt.size?ft&&mt.size>=2&&ln():(ft=null,n.style.cursor="grab"),$e&&clearTimeout($e.hold),$e=null}),E("contextmenu",D=>D.preventDefault()),E("pointerleave",()=>{$e||Ot(null)}),E("wheel",D=>{D.preventDefault();const Z=D.ctrlKey||D.metaKey,oe=D.deltaMode===1||D.deltaX===0&&D.wheelDeltaY!==0&&D.wheelDeltaY%120===0;D.timeStamp-Zn>160&&(tn=oe?"zoom":"pan"),Zn=D.timeStamp,Jn=performance.now()+200;const de=D.deltaMode===1?16:1;if(Z||tn==="zoom"){const Ye=$i(D.clientX,D.clientY);zt(xe.zoom*Math.exp(D.deltaY*de*(Z?.0075:.0015)),Xi(Ye),Ye);return}const be=_e(D.deltaX*de,D.deltaY*de,xe.goal.dist);xe.pan.x+=be.x,xe.pan.z+=be.z,ge(),Ee(),Wt()},{passive:!1}),E("gesturestart",D=>{if(mt.size)return;D.preventDefault();const Z=$i(D.clientX,D.clientY);St={zoom:xe.zoom,spot:Xi(Z),m:Z}}),E("gesturechange",D=>{St&&(D.preventDefault(),zt(St.zoom/D.scale,St.spot,St.m))}),E("gestureend",()=>{St=null}),n.style.cursor="grab";let Nn=0,fs=0,Ti=0,zo=!1,Pd=V;function Wt(D=2){Ti=Math.max(Ti,D),zo&&!Nn&&(fs=performance.now(),Lr=0,Nn=requestAnimationFrame(bl))}let Pr=0,Lr=0;function w0(D){if(!(m.maxFps>0))return!1;const Z=1e3/m.maxFps;return Pr+=Lr?D-Lr:Z,Lr=D,Pr<Z-1.5?!0:(Pr=Math.min(Pr-Z,Z),!1)}const Ml=.08,E0=.5,Ho=()=>Math.min(window.devicePixelRatio||1,m.pixelRatio),Ld=()=>m.motionPixelRatio>0?Math.min(Ho(),m.motionPixelRatio):Ho();let Dr=Ml,Qs=0;function Dd(D,Z=!1,oe=!1){return!Z&&D===Qs?!1:(Qs=D,p.setPixelRatio(D),p.setSize(xn,jt,!1),ot?.setPixelRatio(D),ot?.setSize(xn,jt),me&&(p.getDrawingBufferSize(Ne),me.setSize(Ne.x,Ne.y,oe)),!0)}function bl(D){if(Nn=0,w0(D)){zo&&(Nn=requestAnimationFrame(bl));return}const Z=Math.min(.05,(D-fs)/1e3);fs=D;let oe=lt(Z);Dr=oe&&Ps>=E0||$e?0:Dr+Z;const de=ee.some(Be=>Be.movie.playing),be=Pe.animating;be&&(Fe+=Z,Fe>=1/rM-.004&&(Pe.update(Fe)&&(oe=!0),Yt.intensity=je+Pe.flash*1.8,Fe=0));const Ye=Dr<Ml||de||be&&m.batch?Ld():Ho(),ze=Ye>Qs&&Qs>0&&m.sharpFade>0&&!!me&&m.glow&&m.glowLite;Dd(Ye,!1,ze)&&(oe=!0,ze&&me.startFade(m.sharpFade)),me?.fading&&(oe=!0),oe=Et(Z)||oe;for(const Be of he.values())oe=Be.update(Z)||oe;for(const Be of vt.values())oe=Be.update(Z)||oe;oe=Me.update(Z)||oe;for(const Be of I.values()){const Xe=Be.material.opacity,bt=Be.userData.goal;Math.abs(Xe-bt)>.005?(Be.material.opacity=Xe+(bt-Xe)*(1-Math.exp(-Z*8)),oe=!0):Xe!==bt&&(Be.material.opacity=bt,oe=!0)}if(T>0||!oe&&(O||Math.abs(xe.az-Pd)>1)){if(T>0||O)for(const Be of Ie)Be.needsUpdate=!0;p.shadowMap.needsUpdate=!0,T=Math.max(0,T-1),O=!1,Pd=xe.az,oe=!0}(oe||Ti>0)&&(Rs(Z),T0(D),Ti=Math.max(0,Ti-1),ht&&oe&&i({...ht,...Ke(ht)})),zo&&(oe||Ti>0||Pe.animating||Qs!==Ho()&&!ee.some(Be=>Be.movie.playing))&&(Nn=requestAnimationFrame(bl))}let Id=0,Ud=!u;const Sl=[];function T0(D){if(Ud)return;const Z=D-Id;if(Id=D,Z>0&&Z<1e3&&Sl.push(Z),Sl.length<60)return;Ud=!0;const oe=[...Sl].sort((de,be)=>de-be)[30];oe>50&&u(Math.round(1e3/oe))}function Ir(){const D=n.getBoundingClientRect();!D.width||!D.height||(xn=D.width,jt=D.height,Dd(Dr<Ml?Ld():Ho(),!0),M.aspect=xn/jt,M.setViewOffset(xn,jt,N/2,-(F-x)/2,xn,jt),M.updateProjectionMatrix(),ge(),Wt(3))}const Ur={lights:he,acs:vt,zoneMeshes:I,get camera(){return M},setInsets(D,Z,oe=0){F=D,x=Z,N=oe,Ir()},resize:Ir,get level(){return k.id},setLevel(D){const Z=B.get(D);!Z||Z===k||(k=Z,dn(),xe.focus&&Od(xe.focus)!==k.id&&(xe.focus=null),qt(xe.az),ge(),Ee(),Wt(4),a(k.id))},focus(D){const Z=D&&Od(D);Z&&Z!==k.id&&Ur.setLevel(Z),xe.focus=D,xe.zoom=D?1:_n.zoom,D?xe.pan.set(0,0,0):xe.pan.copy(_n.pan),xe.goal.az=Ls(D?.kind==="ac"?Nd(vt.get(D.id).cfg):_n.az,xe.goal.az),xe.goal.el=D?.kind==="ac"?30:_n.el,ge(),We(),Wt()},setTimers(D){let Z=!1;for(const[oe,de]of he)Z=de.setTimer(D.get(oe)||null)||Z;Z&&Wt(2)},setPresence(D,Z){Me.set(D,Z),he.get(D)?.apply({on:!!(Z?.present||Z?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),Wt(3)},setGraphics(D){const Z=m.batch;if(Object.assign(m,D),m.batch!==Z&&Pe.refresh(),("pixelRatio"in D||"motionPixelRatio"in D)&&Ir(),("glow"in D||"glowLite"in D)&&m.glow&&(m.glowLite?Ge():ke()),"glowSamples"in D&&me&&(me.dispose(),me=null),m.glowLite&&ot&&ne(),"shadowMix"in D&&m.shadowMix!==!1&&(se.castShadow=m.sunShadows),"lampShadows"in D||"lampShadowCap"in D||"lightBudget"in D||"shadowMix"in D){ii="",at();for(const oe of Ie)oe.needsUpdate=!0}if("sunShadows"in D&&(se.castShadow=m.sunShadows),"sunDetail"in D&&(se.shadow.mapSize.setScalar(m.sunDetail),se.shadow.map?.dispose(),se.shadow.map=null),"windowLight"in D)for(const{beam:oe}of Ce)oe.visible=m.windowLight;return T=3,p.shadowMap.needsUpdate=!0,Wt(4),"antialias"in D&&D.antialias!==p.getContextAttributes()?.antialias||"batch"in D&&!!D.batch!=!!Z||"fastShaders"in D&&!!D.fastShaders!==_.oneTapLampShadows||"lightCull"in D&&!!D.lightCull!==_.lightCull},get graphics(){return{...m,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(xn),Math.round(jt)],fault:us}},measure(D=3){return new Promise(Z=>{const oe=xe.goal.az;let de=0;const be=performance.now(),Ye=ze=>{de++,xe.goal.az=oe+(ze-be)/1e3*40,ge(),Wt(2),ze-be<D*1e3?requestAnimationFrame(Ye):(xe.goal.az=oe,ge(),Wt(3),Z(Math.round(de/(ze-be)*1e4)/10))};requestAnimationFrame(Ye)})},bench(D=4){return new Promise(Z=>{const oe=xe.goal.az;Vn=[],As=[],p.info.autoReset=!1;const de=performance.now(),be=(ze,Be)=>{const Xe=[...ze].sort((bt,Ct)=>bt-Ct);return Xe.length?Math.round(Xe[Math.min(Xe.length-1,Math.floor(Xe.length*Be))]*10)/10:null},Ye=ze=>{if(xe.goal.az=oe+(ze-de)/1e3*40,ge(),Wt(2),ze-de<D*1e3){requestAnimationFrame(Ye);return}const Be=Vn,Xe=As,bt=Xe.slice(1).map((Ct,jn)=>Ct-Xe[jn]);Vn=null,p.info.autoReset=!0,xe.goal.az=oe,ge(),Wt(3),Z({fps:Math.round(Xe.length/((ze-de)/1e3)*10)/10,frameMed:be(bt,.5),frameP90:be(bt,.9),frameP99:be(bt,.99),maxFps:m.maxFps||0,cpuMed:be(Be,.5),cpuP90:be(Be,.9),calls:Vi.calls,tris:Vi.tris,programs:p.info.programs?.length,lights:Qt?.filter(Ct=>Ct.visible&&Si(Ct)).length??null,fastShaders:{...Cu},renderPixelRatio:Qs,graphics:Ur.graphics})};requestAnimationFrame(Ye)})},setBackground(D){P.background?.isColor?P.background.set(D):P.background=new qe(D),Wt(2)},setWeather(D){Pe.set(D),et(),Wt(3)},setSun(D){Le=D&&Number.isFinite(D.azimuth)&&Number.isFinite(D.elevation)?D:null,et(),T=2,Wt(3)},setGroups(D){for(const Z of I.values())Z.parent?.remove(Z),Z.material.map?.dispose(),Z.material.dispose(),Z.geometry.dispose();I.clear();for(const Z of e.levels){const{group:oe,meshes:de}=r2(e,D,Z);S.get(Z.id).group.add(oe);for(const[be,Ye]of de)Ye.userData.goal=j,Ye.material.opacity=j,I.set(`${Z.id}|${be}`,Ye)}Wt(3)},showGroup(D,Z){for(const[oe,de]of I)oe.endsWith(`|${D}`)&&(de.userData.goal=Z?1:j);Wt()},highlight(D,Z){const oe=he.get(D);return oe?(oe.cfg.level!==k.id&&Ur.setLevel(oe.cfg.level),oe.highlight(Z),Wt(),!0):!1},resetView(){_n.az=V,_n.el=W,_n.zoom=1,_n.pan.set(0,0,0),xe.zoom=1,xe.pan.set(0,0,0),xe.goal.az=Ls(xe.focus?.kind==="ac"?Nd(vt.get(xe.focus.id).cfg):V,xe.goal.az),xe.goal.el=xe.focus?.kind==="ac"?30:W,ge(),We(),Wt()},intro(){pt({instant:!0});for(const D of he.values())D.level=0,D.write();for(const D of vt.values())D.power=0;pt({stagger:!0}),ge(),xe.az=xe.goal.az-16,xe.el=xe.goal.el+9,xe.dist=xe.goal.dist*1.28,xe.target.copy(xe.goal.target),Wt(4)},setRunning(D){zo=D,D?Wt(4):Nn&&(cancelAnimationFrame(Nn),Nn=0)},renderer:p,dispose({keepRenderer:D=!1}={}){xt(),g.abort(),zo=!1,Nn&&cancelAnimationFrame(Nn),Nn=0,Pe.dispose(),ne(),tt?.dispose(),me?.dispose();for(const de of U)de.dispose();if(!D){p.dispose(),p.forceContextLoss();return}const Z=new Set,oe=de=>{de&&!Z.has(de)&&(Z.add(de),de.dispose())};P.traverse(de=>{oe(de.geometry);for(const be of[].concat(de.material||[]))if(!yM(be)){for(const Ye of Object.values(be))Ye?.isTexture&&!Ye.userData.shared&&oe(Ye);oe(be)}de.isLight&&de.shadow?.map&&de.shadow.dispose()}),P.environment?.isTexture&&oe(P.environment),P.background?.isTexture&&oe(P.background)},settle(D=6){for(let Z=0;Z<D;Z+=.05){lt(.05),Et(.05);for(const oe of he.values())oe.update(.05);for(const oe of vt.values())oe.update(.05)}for(const Z of Ie)Z.needsUpdate=!0;p.shadowMap.needsUpdate=!0,Rs(0)}},Nd=D=>V+(U2[D.wall]??0);function Od(D){return D.kind==="room"?e.rooms.find(Z=>Z.id===D.id)?.level:(D.kind==="ac"?vt:he).get(D.id)?.cfg.level}return pt({instant:!0}),Ir(),lt(0,!0),Ur}const U2={north:-14,west:14,south:0,east:0};function v(n,e,...t){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),e&&(e instanceof Node||typeof e!="object"||Array.isArray(e))&&(t.unshift(e),e=null);for(const[r,a]of Object.entries(e||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,u]of Object.entries(a))o.style.setProperty(l,u);else o.setAttribute(r,a===!0?"":a);for(const r of t.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const zn=(n,e,t)=>Math.min(t,Math.max(e,n));function cr({min:n,max:e,step:t=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=t}){const u=v("div.slider-fill"),c=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},u,c),d=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const m=E=>{f=E,_(),a(f)},_=()=>{d.style.setProperty("--p",String(zn((f-n)/(e-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=E=>{const P=h.getBoundingClientRect(),M=P.height,C=zn((E.clientX-P.left-M/2)/(P.width-M),0,1),L=n+C*(e-n);return zn(Math.round(L/t)*t,n,e)};h.addEventListener("pointerdown",E=>{h.setPointerCapture(E.pointerId),d.classList.add("dragging");const P=p(E);P!==f&&m(P)}),h.addEventListener("pointermove",E=>{if(!d.classList.contains("dragging"))return;const P=p(E);P!==f&&m(P)});const g=()=>d.classList.remove("dragging");return h.addEventListener("pointerup",g),h.addEventListener("pointercancel",g),_(),{el:d,set(E){E!==f&&!d.classList.contains("dragging")&&(f=E,_())}}}function N2(n,e,t,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(e.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of t){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=e.getBoundingClientRect(),h=s.offsetWidth,d=s.offsetHeight,f=c.top-u.top<d+16,m=zn(c.right-u.left-h,10,u.width-h-10);s.style.left=`${m}px`,s.style.top=f?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const _=zn((c.left+c.width/2-u.left-m)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function O2(n){const e=parseInt(String(n).replace("#",""),16);if(Number.isNaN(e))return null;const t=(e>>16&255)/255,i=(e>>8&255)/255,s=(e&255)/255,o=Math.max(t,i,s),r=o-Math.min(t,i,s);let a=0;return r>0&&(o===t?a=(i-s)/r%6:o===i?a=(s-t)/r+2:a=(t-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function gc(n,e,t=1){const i=s=>{const o=(s+n/60)%6;return Math.round((t-t*e*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const vc=.12;function F2({value:n,onInput:e}){const t=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},t);let s=!1;const o=(u,c,h)=>{i.classList.remove("empty"),t.style.left=`${u*100}%`,t.style.top=`${c*100}%`,t.style.background=h},r=u=>{const c=u&&O2(u);if(!c){i.classList.add("empty");return}o(c.h/360,zn((1-c.s)/(1-vc),0,1),gc(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),h=zn((u.clientX-c.left)/c.width,0,1),d=zn((u.clientY-c.top)/c.height,0,1),f=gc(Math.min(359.9,h*360),1-d*(1-vc),1);o(h,d,f),e(f)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const h=zn((parseFloat(t.style.left)||0)/100+c[0],0,1),d=zn((parseFloat(t.style.top)||0)/100+c[1],0,1),f=gc(Math.min(359.9,h*360),1-d*(1-vc),1);o(h,d,f),e(f)}),r(n),{el:i,set(u){s||r(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l0=([n,e,t])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(s=>{i.setAttribute(s,String(e[s]))}),t?.length&&t.forEach(s=>{const o=l0(s);i.appendChild(o)}),i},B2=(n,e={})=>{const i={...k2,...e};return l0(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z2=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cf=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H2=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G2=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V2=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W2=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $2=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X2=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q2=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y2=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K2=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _c=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z2=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J2=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j2=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q2=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xc=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rf=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pf=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lf=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Df=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const If=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uf=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Of=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZS=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],Ff={wxCloud:gb,wxCloudSun:mb,wxCloudMoon:hb,wxRain:fb,wxDrizzle:lb,wxStorm:db,wxSnow:pb,wxFog:cb,wxHail:ub,wxArrow:tS,wxGauge:Pb,wxWind:FS,pin:Kb,power:cS,sun:Nf,sofa:ES,film:Eb,moon:eS,door:yb,ceiling:Ob,pendant:Hb,spots:Pf,floor:kb,table:Fb,strip:Uf,chandelier:Lb,sconce:zb,track:AS,linear:Lf,cove:sS,mirror:uS,garden:Tb,downlight:rb,pictureLight:Rb,stepLight:Cb,uplight:IS,lantern:Bb,cluster:H2,ring:kS,flood:Nf,utensils:WS,pencil:rS,wand:qS,car:J2,evCharger:wb,curtain:iS,shutter:Y2,cool:wS,heat:Rf,dry:Sb,fan:xc,auto:hS,wind:YS,leaf:Wb,down:Q2,back:eb,plus:lS,minus:Lf,thermo:NS,sliders:bS,check:j2,home:Ib,settings:vS,ac:Cf,folder:Ab,plug:Df,dim:DS,bright:LS,tv:HS,bed:X2,palette:nS,sparkles:Uf,close:KS,shield:_S,link:$b,copy:_b,chat:jb,book:K2,terminal:US,rotate:fS,globe:Db,laptop:Gb,clock:ab,box:_c,download:Mb,undo:GS,activity:z2,key:Nb,external:W2,camera:Z2,stop:PS,homeassistant:Ub,phone:SS,radar:If,ok:ob,alert:sb,next:tb,unlink:VS,spinner:qb,bridge:mS,bulb:Pf,list:Xb,trash:BS,fit:gS,redo:dS,map:Zb,opening:xb,furniture:V2,layers:Vb,stairs:ib,rotateCw:pS,zoomIn:JS,zoomOut:jS,split:RS,duplicate:vb,window:G2,room:CS,switch:OS,outlet:Df,ceilingFan:xc,speaker:TS,soundbar:$2,appliance:_c,washer:Of,dryer:Of,fridge:_c,maximize:Jb,minimize:Qb,lock:Yb,presence:If,bike:q2,floorFan:xc,leak:bb,gas:Rf,co2:Cf,valve:ZS,siren:xS,warning:zS,volume:$S,muted:XS,play:aS,pause:oS,skipBack:yS,skipFwd:MS,up:nb};function Se(n,e=18,t=1.8){const i=B2(Ff[n]||Ff.sparkles);return i.setAttribute("width",e),i.setAttribute("height",e),i.setAttribute("stroke-width",t),i.classList.add("icon"),i}const Du="house3d.theme",Zs={acs:{name:"ACS",swatch:["#F47B2A","#C52551","#FBB31A"],accent:"#F47B2A",accentRgb:"244, 123, 42",accentHi:"#FFA56B",accent2:"#C52551",accent3:"#FBB31A",bg:"#0e0b0a",panelRgb:"26, 19, 16",mood:"#2c1509",body:["#7a4a2c","#5c2234","#1b1513"],muted:"rgba(246, 236, 228, 0.6)",faint:"rgba(246, 236, 228, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},crimson:{name:"ACS Crimson",swatch:["#E0446E","#F47B2A","#2b0d17"],accent:"#D93A64",accentRgb:"217, 58, 100",accentHi:"#FF86A6",accent2:"#F47B2A",accent3:"#FBB31A",bg:"#0f090b",panelRgb:"28, 15, 20",mood:"#2e0c18",body:["#6e2a3c","#6a3a22","#1a1215"],muted:"rgba(246, 232, 236, 0.6)",faint:"rgba(246, 232, 236, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},midnight:{name:"Midnight",swatch:["#3d8bff","#17274f","#ffb46b"],accent:"#3d8bff",accentRgb:"61, 139, 255",accentHi:"#6fb0ff",accent2:"#2f7cf6",accent3:"#ffb46b",bg:"#0a0e1a",panelRgb:"14, 18, 30",mood:"#17274f",body:["#5b6f8f","#6e5a4a","#2b3140"],muted:"rgba(222, 230, 247, 0.58)",faint:"rgba(222, 230, 247, 0.34)",display:null},emerald:{name:"Emerald",swatch:["#22b573","#0d2a1d","#f3c969"],accent:"#1fa868",accentRgb:"31, 168, 104",accentHi:"#6fe3a8",accent2:"#0f7a4a",accent3:"#f3c969",bg:"#070f0c",panelRgb:"12, 22, 18",mood:"#0c2a1d",body:["#2f6a52","#5a5a34","#121a17"],muted:"rgba(226, 244, 236, 0.58)",faint:"rgba(226, 244, 236, 0.34)",display:null},royal:{name:"Royal",swatch:["#8b5cf6","#24164a","#f0abfc"],accent:"#7c4dff",accentRgb:"124, 77, 255",accentHi:"#b49bff",accent2:"#5b2fd6",accent3:"#f0abfc",bg:"#0b0915",panelRgb:"20, 15, 36",mood:"#23154a",body:["#4e3d8a","#6a3a5c","#16131f"],muted:"rgba(234, 228, 250, 0.58)",faint:"rgba(234, 228, 250, 0.34)",display:null}},Td="acs";let Iu=Td;const Uu=new Set;function Nu(){try{return localStorage.getItem(Du)}catch{return null}}function c0(){const n=Nu();return Zs[n]?n:Zs[Iu]?Iu:Td}function Ou(){return Zs[c0()]}function QS(n){return Uu.add(n),()=>Uu.delete(n)}let kf=!1;function ew(){if(kf)return;kf=!0;const n=document.createElement("link");n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&display=swap",document.head.appendChild(n)}function Ad(){const n=c0(),e=Zs[n],t=document.documentElement.style;document.documentElement.dataset.theme=n,t.setProperty("--accent",e.accent),t.setProperty("--accent-rgb",e.accentRgb),t.setProperty("--accent-hi",e.accentHi),t.setProperty("--accent-2",e.accent2),t.setProperty("--accent-3",e.accent3),t.setProperty("--bg",e.bg),t.setProperty("--panel-rgb",e.panelRgb),t.setProperty("--mood-idle",e.mood),t.setProperty("--muted",e.muted),t.setProperty("--faint",e.faint),t.setProperty("--body-a",e.body[0]),t.setProperty("--body-b",e.body[1]),t.setProperty("--body-c",e.body[2]),e.display?(ew(),t.setProperty("--f-display",e.display)):t.removeProperty("--f-display");for(const i of Uu)i(e,n);return e}function tw(n){return Iu=Zs[n]?n:Td,Ad()}function Bf(n){try{n&&Zs[n]?localStorage.setItem(Du,n):localStorage.removeItem(Du)}catch{}return Ad()}const Fu="house3d:kiosk",ku="house3d-kiosk",nw=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,iw=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function u0(){try{const e=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=e?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:e,root:i}}catch{return{}}}function zf(n,e){if(!n||n.getElementById(ku))return!!n;const t=document.createElement("style");return t.id=ku,t.textContent=e,n.appendChild(t),!0}function Hf(n){n?.getElementById(ku)?.remove()}const Cd=()=>{try{return localStorage.getItem(Fu)==="1"}catch{return!1}};function d0(){const{main:n,root:e}=u0(),t=zf(n,nw),i=zf(e,iw);return t&&i}function h0(){const{main:n,root:e}=u0();Hf(n),Hf(e)}function sw(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function ow(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function rw(){const n=!Cd();try{n?localStorage.setItem(Fu,"1"):localStorage.removeItem(Fu)}catch{}return n?(sw(),{on:n,ok:d0()}):(h0(),ow(),{on:n,ok:!0})}function aw(){if(Cd()){let n=0;const e=setInterval(()=>{(d0()||++n>20)&&clearInterval(e)},250)}window.addEventListener("pagehide",h0)}const sn=(n,...e)=>n.replaceChildren(...e.flat(1/0).filter(t=>t!=null&&t!==!1)),yc="house3d_auto_",lw=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],Mc=n=>String(Math.abs(n)).padStart(2,"0"),Tr=n=>JSON.parse(JSON.stringify(n??null)),Kt=n=>n==null?[]:Array.isArray(n)?n:[n],es=n=>String(n||"").replace(/_/g," ").replace(/^./,e=>e.toUpperCase());let Mi=null,Ca=null;function Bu(){return Mi?Promise.resolve(Mi):Ca||(Ca=(async()=>{const n=Xt(),e=_=>new Promise(p=>{let g=!1;n.connection.subscribeMessage(E=>{g||(g=!0,p(E))},{type:_}).then(E=>setTimeout(()=>E(),1e3)).catch(()=>p({})),setTimeout(()=>{g||(g=!0,p({}))},5e3)}),t=async _=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:_}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([e("trigger_platforms/subscribe"),e("condition_platforms/subscribe"),t("triggers"),t("conditions"),t("services"),t("title")]),u=_=>l[`component.${_}.title`]||es(_),c={...o,...r,...a},h=(_,p,g)=>{const[E,P]=p.split(".");return c[`component.${E}.${_}.${P}.${g}`]},d=Object.entries(i).map(([_,p])=>({key:_,kind:"smart",group:u(_.split(".")[0]),name:h("triggers",_,"name")||es(_.split(".")[1]),desc:h("triggers",_,"description")||"",def:p,field:g=>h("triggers",_,`fields.${g}.name`)||es(g)})),f=Object.entries(s).map(([_,p])=>({key:_,kind:"smart",group:u(_.split(".")[0]),name:h("conditions",_,"name")||es(_.split(".")[1]),desc:h("conditions",_,"description")||"",def:p,field:g=>h("conditions",_,`fields.${g}.name`)||es(g)})),m=[];for(const[_,p]of Object.entries(n.services))for(const[g,E]of Object.entries(p)){const P=`${_}.${g}`;m.push({key:P,kind:"service",group:u(_),name:h("services",P,"name")||E.name||es(g),desc:h("services",P,"description")||E.description||"",def:E,field:M=>h("services",P,`fields.${M}.name`)||E.fields?.[M]?.name||es(M)})}return Mi={triggers:d,conditions:f,actions:m,domainName:u},Mi})(),Ca)}function Rd(){const n=Xt(),e=t=>{const i=n.entities?.[t],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(t=>({id:t.entity_id,domain:t.entity_id.split(".")[0],name:t.attributes.friendly_name||t.entity_id,area:e(t.entity_id),dc:t.attributes.device_class||"",unit:t.attributes.unit_of_measurement||""})).sort((t,i)=>(t.area+t.name).localeCompare(i.area+i.name))}const il=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function f0(n){const e=Kt(n).filter(Boolean);return e.length?t=>e.some(i=>(!i.domain||Kt(i.domain).includes(t.domain))&&(!i.device_class||Kt(i.device_class).includes(t.dc))):()=>!0}function Cr(n,e,{multi:t=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=Rd().filter(i);let r=t?Kt(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),u=v("div.au-chips"),c=()=>{sn(u,...(t?r:r?[r]:[]).map(d=>v("span.au-chip",il(o.find(f=>f.id===d))||d,v("button",{"aria-label":"Remove",onclick:()=>{r=t?r.filter(f=>f!==d):null,c(),e(r)}},"×")))),a.hidden=!t&&!!r},h=()=>{const d=a.value.trim().toLowerCase(),f=(d?o.filter(m=>`${m.area} ${m.name} ${m.id}`.toLowerCase().includes(d)):o).slice(0,d?10:6);sn(l,...f.map(m=>v("button.au-opt",{onmousedown:_=>_.preventDefault(),onclick:()=>{r=t?[...new Set([...r,m.id])]:m.id,a.value="",sn(l),c(),e(r)}},v("b",m.name),v("small",m.area||m.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>sn(l),150)),c(),v("div.au-picker",u,a,l)}const Dn=(n,e,t)=>{const i=v("div.disp-seg"),s=()=>sn(i,...n.map(([o,r])=>v(`button.pill${e()===o?".on":""}`,{onclick:()=>{t(o),s()}},r)));return s(),i},rs=(n,e,{min:t,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:t,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>e(a.target.value===""?void 0:Number(a.target.value))}),zs=(n,e,t="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:t,oninput:s=>e(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:t,oninput:s=>e(s.target.value)});function sl(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const e=String(n).trim().startsWith("-"),[t,i,s]=String(n).replace("-","").split(":").map(Number);return(e?-1:1)*((t||0)*3600+(i||0)*60+(s||0))}const cw=n=>`${n<0?"-":""}${Mc(Math.floor(Math.abs(n)/3600))}:${Mc(Math.floor(Math.abs(n)%3600/60))}:${Mc(Math.abs(n)%60)}`;function mr(n,e,{signed:t=!1}={}){const i=sl(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>e(cw((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",t?Dn([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,rs(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),rs(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),rs(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function Ar(n,e,t=3){const i=v("textarea.rt-input.au-text.au-json",{rows:t,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){e(void 0),i.classList.remove("bad");return}try{e(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function ol(n,e,t){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",rs(e(),t,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return Dn([[!0,"Yes"],[!1,"No"]],()=>!!e(),t);case"text":case"state":case"theme":case"conversation_agent":return zs(e(),t,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(e()||"").slice(0,8),oninput:r=>t(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:e()||"",oninput:r=>t(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(e()||"").replace(" ","T").slice(0,16),oninput:r=>t(`${r.target.value.replace("T"," ")}:00`)});case"duration":return mr(e(),t,{signed:o.mode==="offset"});case"select":{const r=Kt(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,es(a)]);if(o.multiple){const a=()=>Kt(e()),l=v("div.disp-seg"),u=()=>sn(l,...r.map(([c,h])=>v(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const d=a();t(d.includes(c)?d.filter(f=>f!==c):[...d,c]),u()}},h)));return u(),l}return r.length<=8?Dn(r,e,t):v("select.rt-input",{onchange:a=>t(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:e()===a},l)))}case"automation_behavior":return o.mode==="condition"?Dn([["any","Any one of them"],["all","All of them"]],()=>e()||"any",t):Dn([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>e()||"each",t);case"entity":return Cr(e(),t,{multi:!!o.multiple,filter:f0(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Kt(e()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const u=l.target.value;t([1,3,5].map(c=>parseInt(u.slice(c,c+2),16)))}})}case"color_temp":return v("div.au-line",rs(e(),t,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Kt(o.unit_of_measurement),a=e()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return e()||t(a),v("div.au-line",Dn([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,t({...a})}),rs(a.value?.number,l=>{a.value={...a.value,number:l},t({...a})},{width:90}),r.length>1?Dn(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},t({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return Ar(e(),t)}}function uw(n,e,t){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",t(r),a.required?null:v("small"," optional")),ol(a.selector,()=>e[r],l=>{l===void 0||l===""?delete e[r]:e[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,u]of Object.entries(a.fields))s.push([l,u]);continue}a.required||e[r]!==void 0?(e[r]===void 0&&a.default!==void 0&&(e[r]=Tr(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>e[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},Se("sliders",13),`More options (${s.length})`);for(const[l,u]of s)r.append(o(l,u));i.append(a,r)}return i}const p0=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],m0=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],g0=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],dw={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function hw(n,e){const t=n==="trigger"?Mi.triggers:n==="condition"?Mi.conditions:Mi.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?p0:n==="condition"?m0:g0).map(p=>({...p,group:i,kind:"classic"})),...t],r=dw[n].map(p=>o.find(g=>g.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,g)=>p===i?-1:g===i?1:p.localeCompare(g));let l=null;const u=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=v("div.au-groups"),h=v("div.au-cat");let d=null;const f=p=>{d.remove(),e(p)},m=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),_=()=>{const p=u.value.trim().toLowerCase();sn(c,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,_()}},"Popular"),a.map(E=>v(`button.pill${l===E?".on":""}`,{onclick:()=>{l=E,u.value="",_()}},E)));const g=p?o.filter(E=>`${E.name} ${E.desc} ${E.group} ${E.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(E=>E.group===l):r;sn(h,g.length?g.map(m):v("div.au-note","Nothing found"))};u.addEventListener("input",_),d=v("div.au-overlay",{onclick:p=>{p.target===d&&d.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>d.remove()},Se("close",15))),u,c,h)),_(),document.body.append(d),u.focus()}function fw(n,e){if(e.kind==="classic")return e.make();const t={};for(const[s,o]of Object.entries(e.def.fields||{}))o.required&&o.default!==void 0&&(t[s]=Tr(o.default));if(n==="action"){const s={action:e.key};return e.def.target&&(s.target={entity_id:[]}),Object.keys(t).length&&(s.data=t),s}const i={[n]:e.key};return e.def.target&&(i.target={entity_id:[]}),i.options=t,i}function pw(n,e){if(n==="action"){const o=e.action||e.service;if(o){const l=Mi.actions.find(u=>u.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in e)||(e.condition?"condition":"");return{title:g0.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const t=e[n]||e.platform,i=(n==="trigger"?Mi.triggers:Mi.conditions).find(o=>o.key===t);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&t==="state"&&Kt(e.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?p0:m0).find(o=>o.key===t)?.name||es(t),sub:"Classic",classic:t}}const Ra=new WeakSet,mw=n=>{const e=Kt(n.target?.entity_id??n.entity_id);if(!e.length)return"";const t=Xt()?.states||{},i=s=>t[s]?.attributes?.friendly_name||s;return e.length===1?i(e[0]):`${i(e[0])} +${e.length-1}`};function _i(n,e){const t=v("div.au-steps"),i=(o,r)=>{const a=pw(n,o),l=o.enabled===!1,u=Ra.has(o),c=mw(o),h=()=>{u?Ra.delete(o):Ra.add(o),s()};return v(`div.au-step${l?".off":""}${u?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:u?"Open":"Fold",onclick:h},Se(u?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{e.splice(r-1,0,e.splice(r,1)[0]),s()}},Se("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},Se(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{e.splice(r+1,0,Tr(o)),s()}},Se("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{e.splice(r,1),s(),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},Se("close",13)))),u?null:v0(n,o,a))};function s(){sn(t,e.map(i),v("button.pill.au-add",{onclick:async()=>{await Bu(),hw(n,o=>{e.forEach(a=>Ra.add(a));const r=fw(n,o);e.push(r),s(),requestAnimationFrame(()=>t.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),t.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},Se("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),t}function gw(n,e){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),Cr(Kt(n.target.entity_id),t=>{n.target.entity_id=t},{multi:!0,filter:f0(e?.entity),placeholder:"Add devices… (search by room or name)"}))}const rl=(n,e)=>{if(e){for(const t of Object.keys(n))delete n[t];Object.assign(n,e)}};function v0(n,e,t){if(t.it){const i=n==="action"?e.data||={}:e.options||={};return v("div.au-fields",t.it.def.target?gw(e,t.it.def.target):null,uw(t.it.def.fields,i,t.it.field))}if(n==="trigger")switch(t.classic){case"time":return v("div.au-field",v("label","At"),ol({time:{}},()=>e.at,i=>{e.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),Dn([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>e.hours==="/1"?"hour":e.minutes,i=>{i==="hour"?(e.hours="/1",e.minutes=0):(delete e.hours,e.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),Cr(Kt(e.entity_id),i=>{e.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),zs(e.from,i=>{i?e.from=i:delete e.from},"any"),v("span","To"),zs(e.to,i=>{i?e.to=i:delete e.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),mr(e.for,i=>{sl(i)?e.for=i:delete e.for})));case"numeric_state":return _0(e);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),zs(Kt(e.command).join(`
`),i=>{e.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return Dn([["start","Starts"],["shutdown","Shuts down"]],()=>e.event,i=>{e.event=i});case"template":return v("div.au-field",v("label","Template"),zs(e.value_template,i=>{e.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return Ar(e,i=>rl(e,i),4)}if(n==="condition"||t.block==="condition")return vw(e);switch(t.block){case"delay":return v("div.au-field",v("label","Wait for"),mr(e.delay,i=>{e.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),_i("trigger",e.wait_for_trigger=Kt(e.wait_for_trigger)),v("div.au-field",v("label","Give up after"),mr(e.timeout,i=>{sl(i)?e.timeout=i:delete e.timeout})),v("div.au-field",v("label","If it gives up"),Dn([[!0,"Carry on"],[!1,"Stop"]],()=>e.continue_on_timeout!==!1,i=>{e.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),_i("condition",e.if=Kt(e.if)),v("div.au-sub","Then"),_i("action",e.then=Kt(e.then)),v("div.au-sub","Else (optional)"),_i("action",e.else=Kt(e.else)));case"repeat":{const i=e.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>sn(o,s()==="count"?v("div.au-line",v("span","Times"),rs(i.count,a=>{i.count=a||1},{min:1,width:70})):_i("condition",i[s()]=Kt(i[s()])));return r(),v("div.au-fields",Dn([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),_i("action",i.sequence=Kt(i.sequence)))}case"parallel":return _i("action",e.parallel=Kt(e.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),zs(e.stop,i=>{e.stop=i}));default:return Ar(e,i=>rl(e,i),4)}}function _0(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),Cr(Kt(n.entity_id),e=>{n.entity_id=e},{multi:!0,filter:e=>["sensor","number","input_number","climate"].includes(e.domain)})),v("div.au-line",v("span","Above"),rs(n.above,e=>{e===void 0?delete n.above:n.above=e}),v("span","Below"),rs(n.below,e=>{e===void 0?delete n.below:n.below=e})))}function vw(n){const e=n.condition;if(e==="state"&&Kt(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(e==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),Cr(Kt(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),Dn([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),mr(n.for,i=>{sl(i)?n.for=i:delete n.for})));if(e==="numeric_state")return _0(n);if(e==="time"){const i=()=>Kt(n.weekday),s=v("div.disp-seg"),o=()=>sn(s,...lw.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(u=>u!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),ol({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),ol({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(e==="and"||e==="or"||e==="not")return _i("condition",n.conditions=Kt(n.conditions));if(e==="template")return v("div.au-field",v("label","Template"),zs(n.value_template,i=>{n.value_template=i},"",!0));if(e==="sun")return v("div.au-line",v("span","After"),Dn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),Dn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const t=Mi.conditions.find(i=>i.key===e);return t?v0("condition",n,{it:t}):Ar(n,i=>rl(n,i),4)}function _w(){const n=Rd(),e=n.filter(l=>l.domain==="light"),t=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(Xt()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=e.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=t&&(e.find(l=>l.area&&l.area===t.area)||e[0]);return[e[0]&&{title:`Tell me when ${il(e[0])} turns on`,cfg:{alias:`${e[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[e[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${il(e[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${t.area||t.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[t.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},e.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}}]}},e.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:e.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const x0=()=>Object.keys(Xt()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function xw(n){const e=Xt(),t=x0();if(!t)throw new Error("no-ai");const i=Rd().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${il(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(e.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await e.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:t},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function yw(n,e){const t=Xt();if(!t?.callApi||!t.user?.is_admin){sn(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}Bu();function i(){sn(e.headSlot);const o=Object.values(t.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(yc)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(yc)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),u=v("button.pill.primary",{onclick:()=>h()},Se("sparkles",14),"Make it"),c=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){e.toast("Write your idea first");return}if(!x0()){sn(c,Se("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}u.disabled=!0,sn(c,Se("spinner",14),v("span","Thinking…"));try{const m=await xw(f);sn(c),e.toast("Here is a draft: check it, then Save"),s(m,null)}catch(m){sn(c,Se("alert",14),v("span",`The AI could not make it: ${m?.message||m}. Try saying it differently, or build it below.`))}finally{u.disabled=!1}}const d=(f,m)=>{const _=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",Se("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",_?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{t.callService("automation","trigger",{entity_id:f.entity_id}),e.toast("Running")}},Se("play",15)),v(`button.round${_?".on":""}`,{title:_?"Turn off":"Turn on",onclick:async()=>{await t.callService("automation",_?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},Se("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await t.callApi("GET",`config/automation/config/${p}`),p)}catch{e.toast("This one is in YAML: edit it in Home Assistant")}}},Se("pencil",15)):null,m?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await t.callApi("DELETE",`config/automation/config/${p}`),e.toast("Deleted"),setTimeout(i,600))}},Se("trash",15)):null)};sn(n,v("div.au-ai",l,v("div.au-ai-row",u,v("button.pill",{onclick:()=>s(null,null)},Se("plus",14),"Build step by step"))),c,v("div.field-label",v("span","Ideas")),v("div.au-ideas",_w().map(f=>v("button.au-idea-btn",{onclick:()=>s(Tr(f.cfg),null)},Se("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>d(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>d(f,!1))):null)}async function s(o,r){sn(n,v("div.au-note",Se("spinner",14)," Loading Home Assistant’s triggers and actions…")),await Bu();const a=o?Tr(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Kt(a.triggers??a.trigger),delete a.trigger,a.conditions=Kt(a.conditions??a.condition),delete a.condition,a.actions=Kt(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),u=v("div.au-editor");let c=!1;const h=()=>{if(c){sn(u,Ar(a,P=>rl(a,P),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),m=v("div.field-label.au-sec",v("span","2 · And if (optional)")),_=v("div.field-label.au-sec",v("span","3 · Then do")),p=P=>P.scrollIntoView({block:"start",behavior:"smooth"}),g=v("div.au-jump"),E=()=>sn(g,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(m)},"And if"),v("button.pill",{onclick:()=>p(_)},"Then do"));E(),u.addEventListener("au-changed",E),sn(u,g,f,_i("trigger",a.triggers),m,_i("condition",a.conditions),_,_i("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),Dn([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,P=>{a.mode=P}))};async function d(){if(!String(a.alias||"").trim()){e.toast("Give it a name"),l.focus();return}if(!a.triggers.length){e.toast("Add at least one trigger (When)");return}if(!a.actions.length){e.toast("Add at least one action (Then do)");return}const f=await t.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),m=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(m){e.toast(`Check “${m==="triggers"?"When":m==="conditions"?"And if":"Then do"}”: ${f[m].error}`);return}const _=r||`${yc}${Date.now().toString(36)}`;try{await t.callApi("POST",`config/automation/config/${_}`,{...a,id:_,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),e.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){e.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}sn(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),Dn([[!1,"Simple"],[!0,"JSON"]],()=>c,f=>{c=f,h()})),u,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:d},Se("check",15),"Save"))),sn(e.headSlot,v("button.pill.primary.rt-save-top",{onclick:d},Se("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&u.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const bc=(n,...e)=>n.replaceChildren(...e.flat().filter(t=>t!=null&&t!==!1)),Mw=["sun","moon","bed","sofa","film","utensils","door","sparkles"],zu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],bw=[-60,-30,-15,0,15,30,60],Sw=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function y0(n){if(!n||n.kind==="none")return"Button only";const e=!n.days||n.days.length===7?"every day":zu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${e}`;const t=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${t} · ${e}`}function ww(n,e){const t={};for(const[i,s]of Object.entries(n)){const o=e.lightCfg.get(i),r=o&&In(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?t[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?t[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:t[r]={state:s.on?"on":"off"}}return t}function Ew(n){if(!n||n.kind==="none")return null;const e=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,t=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:e(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[t],conditions:i}}async function Gf(n,e,{remove:t=!1}={}){const i=Xt();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(t)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=ww(n.lights,e);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=Ew(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${y0(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function Vf(){return structuredClone(await op()||await qu())}function Tw(n,e,t,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=t.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const u=v("div.disp-seg.rt-tabs"),c=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([P,M])=>v(`button.pill${l===P?".on":""}`,{onclick:()=>{l=P,c(),h()}},M))),h=()=>l==="autos"?yw(s,{toast:t.toast,headSlot:r}):p(),d=[a,u,s],f=n.lights.filter(P=>!P.dumb&&!(P.plate&&!In(P))),m=new Map(n.rooms.map(P=>[P.id,P.name])),_=new Map;for(const P of f)_.has(P.room)||_.set(P.room,[]),_.get(P.room).push(P);function p(){r.replaceChildren();const P=n.scenes;bc(s,v("button.pill.primary.rt-new",{onclick:()=>{g(null)}},Se("plus",15),"New scene"),P.length?v("div.rt-list",P.map(M=>v("div.rt-row",v("span.rt-ic",Se(M.icon,18)),v("div.rt-txt",v("b",M.name),v("small",M.routine?y0(M.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{e.applyScene(M.id),t.toast(`${M.name} on`)}},Se("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>g(M)},Se("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>E(M)},Se("trash",15))))):null,v("div.sheet-note",Se("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function g(P){const M=P?structuredClone({...P,routine:P.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},C=M.routine.when;C.days||=zu.map(([O])=>O),C.at||="22:30",C.offset??=0;const L=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:O=>{M.name=O.target.value}}),H=v("div.disp-seg"),w=()=>H.replaceChildren(...Mw.map(O=>v(`button.pill.rt-icon${M.icon===O?".on":""}`,{onclick:()=>{M.icon=O,w()}},Se(O,16)))),y=v("div.rt-devices"),b=()=>y.replaceChildren(...[..._].map(([O,S])=>v("div.rt-room",v("div.rt-room-head",v("b",m.get(O)||O),v("button.pill",{onclick:()=>{for(const I of S)M.lights[I.id]={on:!0,...I.capabilities.includes("brightness")?{brightness:1}:{}};b()}},"All on"),v("button.pill",{onclick:()=>{for(const I of S)M.lights[I.id]={on:!1};b()}},"All off"),v("button.pill",{onclick:()=>{for(const I of S)delete M.lights[I.id];b()}},"Not in scene")),S.map(I=>{const R=M.lights[I.id],j=R?R.on?"on":"off":"skip",ae=Me=>{Me==="skip"?delete M.lights[I.id]:Me==="off"?M.lights[I.id]={on:!1}:M.lights[I.id]={on:!0,...I.capabilities.includes("brightness")?{brightness:R?.brightness??1}:{}},b()},he=j==="on"&&I.capabilities.includes("brightness")?cr({min:5,max:100,step:1,value:Math.round((R.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:Me=>{M.lights[I.id].brightness=Me/100}}).el:null;return v(`div.rt-dev${j!=="skip"?".picked":""}`,{"data-id":I.id},v("div.rt-dev-top",v("span.rt-dev-ic",Se(I.type,15)),v("span.rt-dev-name",I.name,In(I)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([Me,Ie])=>v(`button.pill${j===Me?".on":""}`,{onclick:()=>ae(Me)},Ie)))),he)})))),B=v("div.disp-seg"),k=v("div.rt-when"),V=()=>{B.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([S,I])=>v(`button.pill${C.kind===S?".on":""}`,{onclick:()=>{C.kind=S,V()}},I)));const O=v("div.disp-seg",zu.map(([S,I])=>v(`button.pill${C.days.includes(S)?".on":""}`,{onclick:()=>{C.days=C.days.includes(S)?C.days.filter(R=>R!==S):[...C.days,S],C.days.length||(C.days=[S]),V()}},I)));bc(k,C.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:C.at,oninput:S=>{C.at=S.target.value||"22:30"}}):null,C.kind==="sunset"||C.kind==="sunrise"?v("div.disp-seg",bw.map(S=>v(`button.pill${C.offset===S?".on":""}`,{onclick:()=>{C.offset=S,V()}},S===0?"On time":`${S>0?"+":"−"}${Math.abs(S)} min`))):null,C.kind!=="none"?v("div.field-label",v("span","Days")):null,C.kind!=="none"?O:null)},W=new Set(f.map(O=>O.id)),U=e.on(O=>{if(!y.isConnected){U();return}if(O.type!=="light"||!W.has(O.id))return;const S=f.find(j=>j.id===O.id),I=e.state.lights[O.id];M.lights[O.id]=I.on?{on:!0,...S.capabilities.includes("brightness")&&I.brightness!=null?{brightness:I.brightness}:{}}:{on:!1},b();const R=y.querySelector(`[data-id="${CSS.escape(O.id)}"]`);R&&(R.scrollIntoView({block:"nearest",behavior:"smooth"}),R.classList.add("flash"),setTimeout(()=>R.classList.remove("flash"),900))}),G=v("button.pill.primary",{onclick:()=>T()},Se("check",15),"Save");async function T(){if(!M.name.trim()){t.toast("Give the scene a name"),L.focus();return}if(!Object.keys(M.lights).length){t.toast("Pick at least one light (On or Off)");return}G.disabled=!0;try{const O=await Vf();O.scenes||=[],M.name=M.name.trim(),M.id||=`${Sw(M.name)}_${Math.random().toString(36).slice(2,6)}`;const S={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...C}}};C.kind==="none"&&(S.routine.when={kind:"none"});const I=O.scenes.findIndex(j=>j.id===M.id);I>=0?O.scenes[I]={...O.scenes[I],...S}:O.scenes.push(S);const R=await Gf(S,e);await Dc(O),t.toast(R.skipped?"Saved in House 3D (Home Assistant automations need an admin)":R.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${R.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(O){G.disabled=!1,t.toast(`Could not save: ${O?.message||O}`)}}bc(s,v("div.field-label",v("span","Name")),L,v("div.field-label",v("span","Icon")),H,v("div.field-label",v("span","Lights")),v("div.rt-tip",Se("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{M.lights={};for(const O of f){const S=e.state.lights[O.id];S?.on&&(M.lights[O.id]={on:!0,...O.capabilities.includes("brightness")&&S.brightness!=null?{brightness:S.brightness}:{}})}b(),t.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const O of f)M.lights[O.id]={on:!1};b()}},"Everything off"),v("button.pill",{onclick:()=>{M.lights={},b()}},"Clear")),y,v("div.field-label",v("span","When")),B,k,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),G)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>T()},Se("check",15),"Save")),w(),b(),V(),L.focus()}async function E(P){if(confirm(`Delete “${P.name}”? Its Home Assistant scene and automation go too.`))try{const M=await Vf();M.scenes=(M.scenes||[]).filter(C=>C.id!==P.id),await Gf(P,e,{remove:!0}),await Dc(M),t.toast(`${P.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){t.toast(`Could not delete: ${M?.message||M}`)}}return c(),h(),{nodes:d,update(){}}}const Aw={none:"",good:"Good",fair:"Fair",poor:"Poor",bad:"Bad"},Sc={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},Cw={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},Rw={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},Wf=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],Pw="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",$f="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",Lw="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",ir=new qe("#17274f"),Dw=["curtain","shutter","car","evCharger","bike"],Iw=n=>!n.device&&!n.plate&&!Dw.includes(n.type),Bs=new qe,wc=n=>`#${n.getHexString()}`;function Pa(n,e){if(n.type==="bike"||n.type==="car")return e.on?"Charging":"Not charging";if(n.type==="evCharger")return e.on?"Charging":"Idle";if(n.cover)return e.on?n.capabilities.includes("brightness")?`Open ${Math.round(e.brightness*100)}%`:"Open":"Closed";if(n.type==="leak")return e.on?"Water detected":"Dry";if(n.type==="gas")return e.on?"Gas detected":"Clear";if(n.type==="co2")return Number.isFinite(e.value)?`${Math.round(e.value)} ppm · ${Aw[el(e.value)]}`:e.on?"High (test)":"No reading";if(n.type==="valve")return e.on?"Open":"Closed";if(n.type==="siren")return e.on?"Sounding":"Silent";if(!e.on)return"Off";if(n.type==="ceilingFan"){const t=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return t&&i?"On · light and fan":t?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(e.brightness*100)}%`:"On"}function Uw(n,e){const t=zn((n-e.min)/(e.max-e.min),0,1);return Bs.set("#1c4fc0").lerp(new qe("#8a3d12"),t).clone()}function Nw(n,e,t,{onFocus:i,onMenu:s,onSunMode:o=null}){ir.set(Ou().mood);const{state:r}=t,a={room:"all",sheet:null,level:e.levels[0].id};let l=null;const u=new Map(e.rooms.map(F=>[F.id,F.name])),c=e.lights.filter(F=>!F.plate&&!F.dumb&&!F.device);let h=new Map,d=new Map;const f=[];function m(F,x){const N=F.members.filter($=>t.lightCfg.get($)?.critical);if(!N.length){g.toggle(F,x);return}for(const $ of F.members)N.includes($)||t.setLight($,{on:x});at(`${F.name}: left ${N.map($=>t.lightCfg.get($).name).join(", ")} as it is (critical)`)}let _=0;const p=F=>(F?.link?.id||"").startsWith("media_player.");let g=null,E=new Map;const P=new Map(e.rooms.map(F=>[F.id,F.level])),M=e.levels.length>1,C=v("canvas",{tabindex:-1}),L=v("div.tooltip"),H=v("div.home-sub"),w=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:et},Se("power",21,2.2)),y=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(y)},Se("settings",17)),b=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(b,"scan")},Se("camera",17)),B=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(B,"kiosk")},Se(Cd()?"minimize":"maximize",17)),k=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>on({kind:"routines",tab:"autos"})},Se("wand",17)),V={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},W=v("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function U(F){const[x,N]=V[F]||V.auto;W.title=N,W.dataset.mode=F,W.replaceChildren(Se(x,17))}U("auto");const G=v("div.alarms",{hidden:!0,role:"alert"});let T="";const O=F=>u.get(F.room)||"";function S(F,x){const N=e.lights.filter(q=>q.type==="valve"&&q.medium==="gas"==(x==="gas")),$=N.filter(q=>q.room===F.room);return $.length?$:N}function I(){const F=[];for(const $ of e.lights){if(!$.safety||$.type==="valve")continue;const q=r.lights[$.id];q?.on&&($.type==="co2"&&Number.isFinite(q.value)&&q.value<Kp||F.push($))}const x=F.map($=>$.id).join("|")+"#"+e.lights.filter($=>$.type==="valve").map($=>r.lights[$.id].on?1:0).join("")+"#"+F.map($=>Math.round(r.lights[$.id].value||0)).join(",");if(x===T)return;F.some($=>!T.split("#")[0].split("|").includes($.id)),T=x,G.hidden=!F.length,document.documentElement.classList.toggle("alarming",F.length>0);const N=($,q)=>{const Y=S($,q);if(!Y.length)return v("span.al-note",`No ${q} valve on the plan`);const re=Y.filter(ue=>r.lights[ue.id].on);return re.length?v("button.al-act",{onclick:()=>{for(const ue of re)t.setLight(ue.id,{on:!1}),l?.highlight(ue.id,4)}},Se("valve",15,2.2),`Close ${q} valve`):v("span.al-done",Se("ok",14,2.4),`${q==="gas"?"Gas":"Water"} valve closed`)};G.replaceChildren(...F.map($=>{const q=r.lights[$.id],Y=In($)?"":" (test)",[re,ue,le]=$.type==="leak"?["leak",`Water leak · ${O($)}${Y}`,N($,"water")]:$.type==="gas"?["gas",`Gas leak · ${O($)}${Y}`,N($,"gas")]:$.type==="co2"?["co2",`CO₂ ${Number.isFinite(q.value)?`${Math.round(q.value)} ppm`:"high"} · ${O($)}${Y}`,v("span.al-note","Open a window")]:["siren",`${$.name} sounding${Y}`,v("button.al-act",{onclick:()=>{t.setLight($.id,{on:!1})}},"Stop")];return v(`div.al-item.al-${$.type}`,v("button.al-what",{onclick:()=>{ve($.room),l?.highlight($.id,5)}},v("span.al-icon",Se(re,17,2.2)),v("b",ue)),le)}))}const R=v("div.weather",{hidden:!0}),j={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},ae={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},he=["N","NE","E","SE","S","SW","W","NW"],Me=(F,x=0)=>Number.isFinite(Number(F))?Number(F).toFixed(x):null;function Ie(F){if(!F||e.showWeather===!1){R.hidden=!0;return}R.hidden=!1;const x=Me(F.temperature),N=Me(F.windSpeed),$=Number.isFinite(Number(F.windBearing))?he[Math.round(Number(F.windBearing)/45)%8]:"",q=Se("wxArrow",12,2.2);$&&(q.style.transform=`rotate(${(Number(F.windBearing)+180)%360}deg)`);const Y=(e.city||F.city||"").trim(),re=[Y?v("span.wx-city",{title:"City"},Se("pin",13),Y):null,v("span.wx-now",Se(j[F.condition]||"wxCloud",17),v("b",x!=null?`${x}°`:"–"),v("span.wx-cond",ae[F.condition]||F.condition)),N!=null?v("span.wx-item",{title:"Wind"},Se("wind",14),`${N} ${F.windUnit}`,$?v("span.wx-dir",q,$):null):null,Me(F.humidity)!=null?v("span.wx-item",{title:"Humidity"},Se("dry",14),`${Me(F.humidity)}%`):null].filter(Boolean);R.replaceChildren(...re),R.classList.toggle("stale",!!F.stale),R.title=F.stale?`Weather service not answering. Last reading ${new Date(F.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:F.name?`Weather: ${F.name}`:"Weather"}const J=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(J,"layout")},Se("split",17)),ee=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(ee,"agent")},Se("sparkles",13,2.2),v("span","AI")),we=v("div.scenes"),Ve=v("div.groups");Ve.style.display="none";const Ae=v("div.rooms"),ct=v("span.title"),gt=v("div.grid"),st=v("section.panel",we,Ve,Ae,v("div.list-head",ct,v("button.pill",{onclick:()=>Le(!0)},"All on"),v("button.pill",{onclick:()=>Le(!1)},"All off")),v("div.devices",gt));e.hideRoomList&&st.classList.add("no-list");const dt=v("section.sheet.hidden");dt.inert=!0;const wt=v("div.panel-toast");function at(F,x=null){wt.replaceChildren(...x?[v("span.toast-ai",Se("sparkles",13,2.2),x),v("span",F)]:[F]),wt.classList.toggle("ai",!!x),wt.classList.add("show"),clearTimeout(wt.timer),wt.timer=setTimeout(()=>wt.classList.remove("show"),3200)}const vt=v("div.confirm.hidden"),Gt=v("div.ring.hidden"),dn=new Map,qt=v("div.floors",{role:"group","aria-label":"Floors",hidden:!M},e.levels.map(F=>{const x=v("span.count.zero","0"),N=v("button.floor",{"aria-label":F.name,onclick:()=>{Pe(F.id)}},v("span",F.name),x);return dn.set(F.id,{b:N,count:x}),N})),Yt=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},Se("fit",15,2)),te=v("div.card-clip",v("div.stage",C,qt,Yt),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>Ce()},Se("home",17)),v("div",v("div.home-name",e.name),H)),ee,B,J,b,W,k,y,w),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),R,G,L,st,dt,wt,vt,Gt),Dt=v("div.card.booting",v("div.notch"),te);n.replaceChildren(Dt);const Ut=new Map;for(const F of e.scenes){const x=v("button.scene",{onclick:()=>{t.applyScene(F.id)}},Se(F.icon,19),F.name);Ut.set(F.id,x),we.append(x)}we.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{on({kind:"routines"})}},Se("plus",19),"New"));const X="house3d:room",A=120*1e3,se=()=>{try{return localStorage.getItem(X)||null}catch{return null}},ce=F=>{try{F?localStorage.setItem(X,F):localStorage.removeItem(X)}catch{}};let pe=Date.now();for(const F of["pointerdown","keydown","wheel"])n.addEventListener(F,()=>{pe=Date.now()},{capture:!0,passive:!0});function Ce(){a.sheet&&ii(),a.room!=="all"&&ve("all"),l?.resetView()}function Oe(){const F=se();F&&fe.has(F)&&a.room!==F&&ve(F)}setInterval(()=>{!a.sheet&&se()&&Date.now()-pe>A&&Oe()},15e3);const fe=new Map;for(const F of[{id:"all",name:"All"},...e.rooms.filter(x=>!x.hidden&&x.active!==!1)]){const x=v("span.count.zero","0"),N=v("button.room",{onclick:()=>{ve(F.id)}},F.name,x);fe.set(F.id,{b:N,count:x}),Ae.append(N)}function ve(F){F!=="all"&&!fe.has(F)||(a.room===F&&(F="all"),a.room=F,It(),jt(),fe.get(F).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(F==="all"?null:{kind:"room",id:F}))}function Pe(F){a.room!=="all"&&P.get(a.room)!==F&&(a.room="all",It()),l?.setLevel(F),je(F)}function je(F){a.level!==F&&(a.level=F,M&&a.room==="all"&&It(),jt())}function Fe(F){return a.room==="all"||F.room===a.room}function Le(F){if(a.room==="all"){t.setAllLights(F);return}for(const x of c)x.room===a.room&&!x.critical&&t.setLight(x.id,{on:F})}function et(){if(c.some(x=>r.lights[x.id].on)||Object.values(r.acs).some(x=>x.on)){t.setAllLights(!1);for(const x of Object.keys(r.acs))t.acCfg.get(x).critical||t.setAC(x,{on:!1})}else t.setAllLights(!0)}const tt=new Map;function ot(F){const x=F.capabilities.includes("brightness"),N=()=>F.capabilities.length>0||p(F)||h.has(F.id),$=v("div.tile-sub"),q=$n?null:v("button.tile-more",{"aria-label":`${F.name} settings`,onclick:le=>{le.stopPropagation(),on({kind:"light",id:F.id})}},Se("sliders",15)),Y=v(`div.tile${x?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":F.name},v("div.bubble",Se(F.plate||F.device||F.capabilities.length?F.type:"plug",19)),v("div.tile-text",v("div.tile-name",F.name),$),F.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Se("lock",14,2.2)):null,q,v("div.tile-level"));let re=null;Y.addEventListener("pointerdown",le=>{if(le.target.closest(".tile-more")||le.button!==0)return;Y.setPointerCapture(le.pointerId);const ge=r.lights[F.id];re={x:le.clientX,y:le.clientY,start:ge.on?ge.brightness:0,moved:!1,step:null},Y.classList.add("pressed"),$n&&N()&&(re.hold=setTimeout(()=>{!re||re.moved||(re=null,Y.classList.remove("pressed"),on({kind:"light",id:F.id}))},420))}),Y.addEventListener("pointermove",le=>{if(!re)return;const ge=le.clientX-re.x;if(Math.hypot(ge,le.clientY-re.y)>8&&clearTimeout(re.hold),!re.moved&&x&&Math.abs(ge)>6&&Math.abs(ge)>Math.abs(le.clientY-re.y)&&(re.moved=!0,Y.classList.add("dragging")),re.moved){const _e=zn(re.start+ge/Y.clientWidth,0,1),Te=Math.round(_e*20);Te!==re.step&&(re.step,re.step=Te),t.setLight(F.id,_e<.04?{on:!1}:{on:!0,brightness:_e})}});const ue=le=>{if(!re)return;const ge=!re.moved&&le.type==="pointerup";clearTimeout(re.hold),re=null,Y.classList.remove("pressed","dragging"),ge&&ye(F.id)};return Y.addEventListener("pointerup",ue),Y.addEventListener("pointercancel",ue),Y.addEventListener("keydown",le=>{(le.key===" "||le.key==="Enter")&&(le.preventDefault(),ye(F.id))}),{el:Y,cfg:F,kind:"light",update(){const le=r.lights[F.id];Y.classList.toggle("on",le.on),Y.style.setProperty("--c",wc(Ha(le,Bs))),Y.style.setProperty("--level",le.on?String(le.brightness):"0");const ge=d.get(F.id),_e=ge?`${Pa(F,le)} · off in ${Yp(ge.left)}`:Pa(F,le);$.textContent=a.room==="all"&&!$n?`${_e} · ${u.get(F.room)}`:_e,Y.classList.toggle("timing",!!ge),q&&(q.hidden=!N())}}}function ne(F){const x=v("div.tile-sub"),N=v("div.value"),$=v("div.bubble"),q=ue=>le=>{le.stopPropagation();const ge=r.acs[F.id];t.setAC(F.id,{on:!0,target:ge.target+ue})},Y=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":F.name,onclick:()=>on({kind:"ac",id:F.id})},$,v("div.tile-text",v("div.tile-name",F.name),x),F.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Se("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:q(-1)},Se("minus",15,2.2)),N,v("button",{"aria-label":"Warmer",onclick:q(1)},Se("plus",15,2.2))),v("button.mini-power",{"aria-label":`${F.name} power`,onclick:ue=>{ue.stopPropagation();const le=!r.acs[F.id].on;Nt(F,le,()=>{t.setAC(F.id,{on:le})})}},Se("power",16,2.2)));Y.addEventListener("keydown",ue=>{ue.key==="Enter"&&on({kind:"ac",id:F.id})});let re=null;return{el:Y,cfg:F,kind:"ac",update(){const ue=r.acs[F.id];Y.classList.toggle("on",ue.on),Y.classList.toggle("idle",ue.on&&ue.idle),Y.style.setProperty("--c",Bn[ue.mode]),re!==ue.mode&&($.replaceChildren(Se(F.type==="thermostat"?"thermo":ue.mode,19)),re=ue.mode),N.textContent=`${ue.target}°`,x.textContent=`${ue.on?ue.idle?"Idle":Sc[ue.mode]:"Off"} · Room ${ue.roomTemp.toFixed($n?0:1)}°`}}}for(const F of e.acs)tt.set(F.id,ne(F));const ke=new Set(e.lights.filter(F=>In(F)).map(F=>F.id)),me=new Set(e.lights.filter(F=>F.plate).map(F=>F.id)),Ne=F=>F.plate?ke.has(F.id):F.dumb?ke.has(F.poweredBy)&&me.has(F.poweredBy):!0;for(const F of e.lights)Ne(F)&&tt.set(F.id,ot(F));function Ge(F){if(l?.highlight(F.id,3),In(F)){at(`${F.name}: ${Pa(F,r.lights[F.id])}`);return}t.toggleLight(F.id),at(r.lights[F.id].on?`Test: ${F.name} alarm (not linked to a sensor yet)`:`Test over: ${F.name}`)}function ye(F){const x=t.lightCfg.get(F);if(rp.includes(x.type)){Ge(x);return}Nt(x,!r.lights[F].on,()=>{l?.lights.get(F)?.bump(),t.toggleLight(F)})}const rt=F=>["tv","soundbar"].includes(F?.type)||(F?.link?.id||"").startsWith("media_player."),nt=(F,x)=>F?.confirm===!0||rt(F)&&F?.confirm!==!1||!x&&F?.confirmOff===!0||["valve","siren"].includes(F?.type);function Nt(F,x,N){if(!nt(F,x)){N();return}const $=()=>{vt.classList.add("hidden"),vt.replaceChildren()},[q,Y]=F.type==="valve"?[`${x?"Open":"Close"} ${F.name}?`,x?"Open":"Close"]:F.type==="siren"?[x?`Sound ${F.name}?`:`Stop ${F.name}?`,x?"Sound siren":"Stop"]:[`Turn ${F.name} ${x?"on":"off"}?`,x?"Turn on":"Turn off"];vt.replaceChildren(v("div.confirm-box",v("div.confirm-title",q),v("div.confirm-actions",v("button.pill",{onclick:$},"Cancel"),v(`button.pill.primary${F.type==="siren"&&x?".danger":""}`,{onclick:()=>{$(),N()}},Y)))),vt.classList.remove("hidden"),vt.onclick=re=>{re.target===vt&&$()}}function It(){const F=[];let x=0;const N=q=>{q.el.style.setProperty("--i",x++),F.push(q.el)},$=[...e.levels].sort((q,Y)=>(Y.id===a.level)-(q.id===a.level));for(const q of $){const Y=F.length;for(const re of e.rooms){if(re.level!==q.id||a.room!=="all"&&re.id!==a.room)continue;const ue=[...tt.values()].filter(le=>le.cfg.room===re.id);ue.length&&(a.room==="all"&&F.push(v("div.group-label",re.name)),ue.filter(le=>le.kind==="ac").forEach(N),ue.filter(le=>le.kind==="light").forEach(N))}M&&a.room==="all"&&F.length>Y&&F.splice(Y,0,v("div.level-label",q.name))}F.length?$n&&e.lights.some(q=>q.capabilities.length&&Fe(q))&&F.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):F.push(v("div.group-label","No devices in this room yet")),gt.replaceChildren(...F),gt.parentElement.scrollTop=0}let Qt=null;function on(F){a.sheet=F,F.kind==="group"&&g?.show(E.get(F.id),!0),Qt=F.kind==="routines"?Tw(e,t,{sheetHead:Si,toast:at,close:ii},{tab:F.tab||"scenes"}):F.kind==="display"?As():F.kind==="ac"?Vn(F.id):F.kind==="group"?hs(F.id):p(t.lightCfg.get(F.id))?Rs(F.id):xe(F.id),clearInterval(_),Qt.live&&(_=setInterval(()=>Qt?.update(),1e3)),dt.replaceChildren(...Qt.nodes),st.classList.add("hidden"),dt.classList.remove("hidden"),document.documentElement.classList.add("sheet-open"),st.inert=!0,dt.inert=!1,Dt.classList.add("detail"),_n(),F.kind!=="display"&&F.kind!=="routines"&&i(F.kind==="ac"?F:{kind:"room",id:t.lightCfg.get(F.kind==="group"?E.get(F.id).members[0]:F.id).room}),jt()}function ii(){return a.sheet?(clearInterval(_),a.sheet.kind==="group"&&g?.show(E.get(a.sheet.id),!1),a.sheet=null,Qt=null,dt.classList.add("hidden"),document.documentElement.classList.remove("sheet-open"),st.classList.remove("hidden"),st.inert=!1,dt.inert=!0,Dt.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),jt(),!0):!1}function Si(F,x,N){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:ii},Se("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",F),x),N)}function cs(F){const x=v("span.num"),N=v("div.big",x,v("small",F));let $=null;return{el:N,set(q,Y){N.classList.toggle("off",Y),q!==$&&($!==null&&(x.classList.remove("tick-up","tick-down"),x.offsetWidth,x.classList.add(q>$?"tick-up":"tick-down")),x.textContent=q,$=q)}}}function Vn(F){const x=t.acCfg.get(F),N=()=>r.acs[F],$=Ue=>t.setAC(F,Ue),q=t.acCfg.get(F),Y=v("div.sheet-sub"),re=v("button.round.power",{"aria-label":"Power",onclick:()=>{const Ue=!N().on;Nt(q,Ue,()=>{$({on:Ue})})}},Se("power",21,2.2)),ue=cs("°C"),le=v("button.toggle-chip",{onclick:()=>{$({eco:!N().eco})}},Se("leaf",17),"Eco Mode",v("span.switch")),ge=cr({min:x.min,max:x.max,value:N().target,gradient:Pw,labels:[`${x.min}°`,`${x.max}°`],onInput:Ue=>$({on:!0,target:Ue})}),_e=()=>t.acFeatures(F),Te=(Ue,Re,ht,$e,Qe)=>{const At=v("div.option-value");let Mt=v("span");const De=v("button.option",{onclick:()=>{De.classList.add("open"),N2(te,De,$e().map(Ze=>({label:ht[Ze],selected:N()[Ue]===Ze,icon:N()[Ue]===Ze?Se("check",16,2.4):null,action:()=>{$(Ue==="mode"?{on:!0,mode:Ze}:{[Ue]:Ze})}})),{onClose:()=>De.classList.remove("open")})}},Mt,v("span.corner",Se("down",15,2.2)),v("div.option-label",Re),At);let Ke=null;return{el:De,update(){At.textContent=ht[N()[Ue]];const Ze=Qe||N().mode;if(Ke!==Ze){const Ot=Se(Ze,24,1.6);Mt.replaceWith(Ot),Mt=Ot,Ke=Ze}}}},We=Te("mode","Mode",Sc,()=>_e().modes,null),Ee=Te("fan",$n?"Fan":"Fan speed",Cw,()=>_e().fans,"fan"),lt=Te("swing","Airflow",Rw,()=>um,"wind"),Et=v("div.option-value"),pt=v("button.option",{onclick:()=>{$({sleep:!N().sleep})}},Se("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),Et),xt=v("div.options",We.el,Ee.el,pt,lt.el);return{nodes:[Si(x.name,Y,re),v("div.readout",ue.el,le),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{$({on:!0,target:N().target-1})}},Se("minus",18,2.2)),ge.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{$({on:!0,target:N().target+1})}},Se("plus",18,2.2))),xt],update(){const Ue=N(),Re=_e(),ht=[[We.el,Re.modes.length>0],[Ee.el,Re.fans.length>0],[pt,Re.sleep],[lt.el,Re.swing]];for(const[$e,Qe]of ht)$e.hidden=!Qe;le.hidden=!Re.eco,xt.style.gridTemplateColumns=`repeat(${ht.filter(([,$e])=>$e).length||1}, 1fr)`,re.classList.toggle("on",Ue.on),Y.replaceChildren(Se("thermo",14),"Room ",v("b",`${Ue.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:Ue.on?Bn[Ue.mode]:"rgba(255,255,255,.25)",boxShadow:Ue.on&&!Ue.idle?`0 0 8px ${Bn[Ue.mode]}`:"none"}})),ue.set(Ue.target,!Ue.on),ge.set(Ue.target),le.classList.toggle("on",Ue.eco),We.update(),Ee.update(),lt.update(),pt.classList.toggle("active",Ue.sleep),Et.textContent=Ue.sleep?"On":"Off"}}}function As(){const F=v("div.sheet-sub"),x=()=>l?l.graphics:ti();let N=null;const $=De=>{Lu(De),nl(),l?.setGraphics(De)&&at("This one takes effect after a refresh (button below)"),Mt.update()},q=(De,Ke,Ze)=>{const Ot=v("div.disp-seg");return{el:Ot,draw:()=>Ot.replaceChildren(...De.map(([ft,St])=>v(`button.pill${Ke()===ft?".on":""}`,{onclick:()=>{Ze(ft)}},St)))}},Y=(()=>{const De=v("button.disp-toggle",{onclick:()=>{$({maxFps:(x().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:De,draw:()=>De.classList.toggle("on",(x().maxFps||0)>0)}})(),re=(De,Ke,Ze)=>{const Ot=v("button.disp-toggle",{onclick:()=>{$({[De]:!x()[De]})}},v("span.disp-knob"),v("span",v("b",Ke),Ze?v("small",Ze):null));return{el:Ot,draw:()=>Ot.classList.toggle("on",!!x()[De])}},ue=(()=>{const De=v("div.theme-row");return{el:De,draw:()=>De.replaceChildren(v(`button.theme-pick.theme-home${Nu()?"":".on"}`,{onclick:()=>{Bf(null),Mt.update()}},v("span.theme-sw",v("i",{style:{background:"linear-gradient(135deg,#555,#222)"}})),v("span","Home default")),...Object.entries(Zs).map(([Ze,Ot])=>v(`button.theme-pick${Nu()===Ze?".on":""}`,{onclick:()=>{Bf(Ze),Mt.update()}},v("span.theme-sw",...Ot.swatch.map(mt=>v("i",{style:{background:mt}}))),v("span",Ot.name))))}})(),le=q([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],i0,De=>{E2(De),Mt.update()}),ge=q([[null,"Whole home"],...[...fe.keys()].filter(De=>De!=="all").map(De=>[De,u.get(De)])],se,De=>{ce(De),De&&Oe(),Mt.update()}),_e=q([["low","Low power"],["full","Full"],["device","Device default"]],()=>r0()?Object.entries(Pu).find(([,De])=>Object.entries(De).every(([Ke,Ze])=>ti()[Ke]===Ze))?.[0]||null:"device",De=>{const Ke=De==="device"?A2():Lu(Pu[De]);nl(),l?.setGraphics({...Ke})&&at("This one takes effect after a refresh (button below)"),Mt.update()}),Te=q([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ti().pixelRatio,De=>$({pixelRatio:De})),We=q([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ti().motionPixelRatio>0?ti().motionPixelRatio:null,De=>$({motionPixelRatio:De})),Ee=q([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ti().sharpFade??0,De=>$({sharpFade:De})),lt=q([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ti().sunDetail,De=>$({sunDetail:De})),Et=q([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ti().lampShadowCap,De=>$({lampShadowCap:De})),pt=q([[0,"Off"],[4,"4×"]],()=>ti().glowSamples,De=>$({glowSamples:De})),xt=[Y,re("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),re("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),re("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),re("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),re("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],Ue=[re("glow","Glow","bloom around lit lamps"),re("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),re("sunShadows","Sun shadows"),re("windowLight","Window light","soft daylight beams"),re("antialias","Smooth edges","MSAA; after a refresh"),re("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],Re=v("span.disp-fps","—"),ht=v("p.timer-note.disp-note.disp-fault"),$e=v("button.pill",{onclick:async()=>{l&&($e.disabled=!0,Re.textContent="measuring for 4 s…",N=l.bench?await l.bench(4):{fps:await l.measure(3)},$e.disabled=!1,Mt.update())}},Se("activity",14),"Benchmark"),Qe=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Se("rotate",14),"Refresh dashboard (load updates)"),Mt={nodes:[Si("Display",F,null),v("div.field-label",v("span","Theme")),ue.el,v("div.field-label",v("span","Layout")),le.el,v("div.field-label",v("span","Room on this device")),ge.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),_e.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),Te.el,v("div.field-label",v("span","Resolution while moving")),We.el,v("div.field-label",v("span","Sharpen after moving")),Ee.el,v("div.disp-toggles",Ue.map(De=>De.el)),v("div.field-label",v("span","Sun shadow detail")),lt.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",xt.map(De=>De.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),Et.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),pt.el,v("div.disp-row",$e,Re),ht,Qe,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const De=x();ue.draw(),le.draw(),ge.draw(),_e.draw(),Te.draw(),We.draw(),Ee.draw(),lt.draw(),Et.draw(),pt.draw();for(const Ot of[...Ue,...xt])Ot.draw();F.replaceChildren(`${os.gpu||"GPU unknown"} · started ${os.low?"low power":"full"} (${os.source})`),ht.hidden=!De.fault,ht.textContent=De.fault?`Graphics fallback: ${De.fault}. Refresh to try again.`:"";const Ke=De.size?`${De.size[0]}×${De.size[1]}`:"",Ze=N;Re.textContent=Ze==null?`drawing ${Ke} at ${De.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${Ze.fps} fps`,Ze.frameP90!=null?`p90 ${Ze.frameP90} ms`:null,Ze.calls!=null?`${Ze.calls} draws`:null,Ze.cpuMed!=null?`CPU ${Ze.cpuMed} ms`:null,Ze.renderPixelRatio?`while moving at ${Ze.renderPixelRatio}× (${Ke})`:`${Ke} at ${De.drawnPixelRatio}×`,Ze.fastShaders?`fast shaders ${Object.values(Ze.fastShaders).filter(Boolean).length}/${Object.keys(Ze.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return Mt}const Vi={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},hi=F=>F?.tvColour?{...F.tvColour}:{...Vi},Kn=F=>F?.tvColour?e.lights.find(x=>x.id===F.tvColour.light&&x.follow):e.lights.find(x=>x.follow),wi=()=>e.lights.filter(F=>(F.capabilities||[]).includes("color")&&F.link?.service==="homeassistant"&&String(F.link.id||"").startsWith("light.")),us=F=>!!nn(`script.lamp_step_${String(F).split(".")[1]}`)||/KAJPLATS/i.test(zd(F));function Cs(F){let x=!1;for(const N of e.lights){if(N.type!=="tv")continue;const $=Kn(N),q=nn(hi(N).target)?.state;if(!(!$||!q)){if(q===F.link?.id)return $.follow;$.id===F.id&&(x=!0)}}return x?null:F.follow||null}function ds(F){const x=hi(F);if(!nn(x.interval)&&!nn(x.band))return null;const N=Kn(F),$=(Qe,At)=>ps("input_number","set_value",{value:At},Qe).catch(Mt=>at(Mt.message||String(Mt))),q=Qe=>e.lights.find(At=>At.link?.id===Qe)?.name||nn(Qe)?.attributes?.friendly_name||Qe,Y=()=>nn(x.target)?nn(x.target).state:null,re=v("b"),ue=N?v("button.disp-toggle",{onclick:Qe=>{Qe.currentTarget.classList.toggle("on"),ps("input_boolean","toggle",{},N.follow).catch(At=>at(At.message||String(At)))}},v("span.disp-knob"),v("span",re,v("small","takes the colour of the top of the screen"))):null,le=async Qe=>{const At=nn(x.target)?.attributes?.options||[];try{At.includes(Qe)||await ps("input_select","set_options",{options:[...At,Qe]},x.target),await ps("input_select","select_option",{option:Qe},x.target)}catch(Mt){at(Mt.message||String(Mt))}},ge=v("div.field-label",v("span","Light that follows")),_e=v("div.tv-target");let Te=null;const We=()=>{const Qe=Y();ge.style.display=_e.style.display=Qe==null?"none":"";const At=wi(),Mt=JSON.stringify([Qe,At.map(Ke=>[Ke.id,Ke.name])]);if(Qe==null||Mt===Te)return;Te=Mt;const De=At.filter((Ke,Ze)=>At.findIndex(Ot=>Ot.link.id===Ke.link.id)===Ze).map(Ke=>[Ke.link.id,Ke.name]);if(De.some(([Ke])=>Ke===Qe)||De.push([Qe,q(Qe)]),De.length<=4)_e.replaceChildren(v("div.disp-seg",...De.map(([Ke,Ze])=>v(`button.pill${Ke===Qe?".on":""}`,{onclick:()=>{le(Ke)}},Ze))));else{const Ke=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>le(Ke.value)},...De.map(([Ze,Ot])=>v("option",{value:Ze},Ot)));Ke.value=Qe,_e.replaceChildren(Ke)}},Ee=(Qe,At)=>{const Mt=v("div.disp-seg");let De=null;return{row:Mt,draw:()=>{const Ze=Number(nn(Qe)?.state);Ze!==De&&(De=Ze,Mt.replaceChildren(...At.map(([Ot,mt])=>v(`button.pill${Ze===Ot?".on":""}`,{onclick:()=>{$(Qe,Ot)}},mt))))}}},lt=Ee(x.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Et=Ee(x.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),pt=Ee(x.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),xt=v("div.field-label",v("span","Fade")),Ue=v("p.timer-note","This lamp can’t fade; steps only."),Re=v("span"),ht=v("span");return{el:v("div.tv-colour",ue,ge,_e,v("div.field-label",v("span","Colour sampled every"),Re),lt.row,v("div.field-label",v("span","Top band of the picture"),ht),Et.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){ue?.classList.toggle("on",nn(N.follow)?.state==="on");const Qe=Y();ue&&(re.textContent=`${Qe?q(Qe):N.name} follows the picture`),We();const At=!!(Qe&&nn(x.fade)),Mt=At&&!us(Qe);xt.style.display=pt.row.style.display=Mt?"":"none",Ue.style.display=At&&!Mt?"":"none",At&&!Mt&&(Ue.textContent=/KAJPLATS/i.test(zd(Qe))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),Mt&&pt.draw(),lt.draw(),Et.draw();const De=Number(nn(x.interval)?.state),Ke=Number(nn(x.band)?.state);Re.textContent=Number.isFinite(De)?De===0?"as fast as it can":`${De} s + sampling`:"—",ht.textContent=Number.isFinite(Ke)?`top ${Ke} %`:"—"}}}function Rs(F){const x=t.lightCfg.get(F),N=x.link.id,$=()=>nn(N),q=(ft,St)=>Or(N,ft,St).catch(tn=>at(`${x.name}: ${tn.message||tn.code||tn}`)),Y=v("div.sheet-sub"),re=v("button.round.power",{"aria-label":"Power",onclick:()=>ye(F)},Se("power",21,2.2)),ue=cs("%"),le=[Si(x.name,Y,re),v("div.readout",ue.el)];let ge=0;const _e=cr({min:0,max:100,value:Math.round(($()?.attributes?.volume_level??0)*100),gradient:$f,detent:5,onInput:ft=>{ge=Date.now(),ue.set(ft,!1),clearTimeout(_e.t),_e.t=setTimeout(()=>q("volume_set",{volume_level:ft/100}),150)}}),Te=v("button.round",{"aria-label":"Mute",onclick:()=>{q("volume_mute",{is_volume_muted:!$()?.attributes?.is_volume_muted})}},Se("speaker",18)),We=v("div.slider-row",Te,_e.el,v("button.round",{"aria-label":"Louder",onclick:()=>{q("volume_up")}},Se("plus",18))),Ee=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>q("media_previous_track")},Se("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{q("media_play_pause")}},Se("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>q("media_next_track")},Se("skipFwd",18,2.2))),lt=Ee.children[1],Et=v("select.media-select",{onchange:()=>q("select_source",{source:Et.value})}),pt=v("select.media-select",{onchange:()=>q("select_sound_mode",{sound_mode:pt.value})}),xt=v("label.media-field",v("span","Input"),Et),Ue=v("label.media-field",v("span","Sound mode"),pt),Re=v("div.sheet-note");let ht=null,$e=null,Qe=null,At=null,Mt=null,De=null;if(x.remote||x.volumeScript){const ft=zt=>ps("remote","send_command",{command:zt},x.remote).catch(ln=>at(`Remote: ${ln.message||ln.code||ln}`)),St=zt=>(x.volumeScript?ps("script",x.volumeScript.replace(/^script\./,""),{steps:zt}):Or(N,zt>0?"volume_up":"volume_down")).catch(ln=>at(`Volume: ${ln.message||ln.code||ln}`)),tn=(zt,ln,Ei,Rr="")=>{let Nn=0;const fs=()=>{clearInterval(Nn),Nn=0};return v(`button.round${Rr}`,{"aria-label":zt,onpointerdown:Ti=>{Ti.preventDefault(),Ei(),fs(),Nn=setInterval(Ei,260)},onpointerup:fs,onpointerleave:fs,onpointercancel:fs,oncontextmenu:Ti=>Ti.preventDefault()},ln)},Zn=(zt,ln,Ei,Rr="")=>v(`button.round${Rr}`,{"aria-label":zt,onclick:()=>{Ei()}},ln);$e=x.volumeScript?e.lights.find(zt=>zt.type==="soundbar"&&zt.room===x.room&&zt.link?.service==="homeassistant"&&zt.link.id.startsWith("media_player."))?.link.id||null:N;const Jn=$e;Qe=v("div.vol-track",v("i.vol-fill")),At=v("span.vol-pct",""),Mt=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{Jn&&Or(Jn,"volume_mute",{is_volume_muted:!nn(Jn)?.attributes?.is_volume_muted}).catch(zt=>at(`Mute: ${zt.message||zt.code||zt}`))}},Se("volume",20,2));let si=null;const Wi=zt=>{const ln=Qe.getBoundingClientRect();return zn(1-(zt.clientY-ln.top)/ln.height,0,1)},$i=zt=>{ge=Date.now(),Qe.style.setProperty("--v",String(zt)),At.textContent=`${Math.round(zt*100)}%`};Qe.addEventListener("pointerdown",zt=>{!Jn||nn(Jn)?.attributes?.volume_level==null||(zt.preventDefault(),Qe.setPointerCapture(zt.pointerId),si=!0,$i(Wi(zt)))}),Qe.addEventListener("pointermove",zt=>{si&&$i(Wi(zt))});const fi=zt=>{if(!si)return;si=null;const ln=Wi(zt);$i(ln),Or(Jn,"volume_set",{volume_level:Math.round(ln*100)/100}).catch(Ei=>at(`Volume: ${Ei.message||Ei.code||Ei}`))};Qe.addEventListener("pointerup",fi),Qe.addEventListener("pointercancel",()=>{si=null});const Xi=x.remote?v("div.dpad-ring",tn("Up",Se("up",26,2.4),()=>ft("DPAD_UP"),".arrow.up"),tn("Left",Se("back",26,2.4),()=>ft("DPAD_LEFT"),".arrow.left"),tn("Right",Se("next",26,2.4),()=>ft("DPAD_RIGHT"),".arrow.right"),tn("Down",Se("down",26,2.4),()=>ft("DPAD_DOWN"),".arrow.down"),Zn("OK",v("span","OK"),()=>ft("DPAD_CENTER"),".ok")):null;De=x.remote?Zn("Play or pause",Se("play",20,2.2),()=>ft("MEDIA_PLAY_PAUSE")):null;const yl=x.remote?v("div.remote-keys",Zn("Back",Se("undo",20,2.2),()=>ft("BACK")),Zn("Home",Se("home",20,2),()=>ft("HOME")),De):null;ht=v("div.remote-body",v("div.remote-main",Xi,yl),v("div.vol-pill",Mt,tn("Volume up",Se("plus",20,2.4),()=>St(1),".vol-key"),Qe,tn("Volume down",Se("minus",20,2.4),()=>St(-1),".vol-key"),At))}const Ke=x.type==="tv"?ds(x):null,Ze=v("div.field-label",v("span","Volume")),Ot=v("div.field-label",v("span","Playback"));le.push(...ht?[v("div.field-label",v("span","Remote")),ht]:[],Ze,We,Ot,Ee,...Ke?[v("div.field-label",v("span","Backlight from the picture")),Ke.el]:[],xt,Ue,Re);const mt=(ft,St,tn)=>{const Zn=JSON.stringify(St);ft.dataset.key!==Zn&&(ft.dataset.key=Zn,ft.replaceChildren(...St.map(Jn=>v("option",{value:Jn},Jn)))),tn!=null&&document.activeElement!==ft&&(ft.value=tn)};return{nodes:le,live:!0,update(){const ft=$(),St=ft?.attributes||{},tn=r.lights[F].on;re.classList.toggle("on",tn);const Zn=[St.app_name,St.media_title].filter(Boolean).join(" · ");Y.replaceChildren(u.get(x.room)," · ",v("b",ft?ft.state==="unavailable"?"Offline":ft.state[0].toUpperCase()+ft.state.slice(1):"Not found"),Zn?` · ${Zn}`:"");const si=St.volume_level!=null&&!x.volumeScript&&!ht;We.style.display=Ze.style.display=si?"":"none",si&&Date.now()-ge>2500&&(_e.set(Math.round(St.volume_level*100)),ue.set(Math.round(St.volume_level*100),!tn||St.is_volume_muted)),si||ue.set(tn?100:0,!tn),le[1].style.display=ht?"none":"",Te.classList.toggle("on",!!St.is_volume_muted);const Wi=ft?.state==="playing";lt.replaceChildren(Se(Wi?"pause":"play",20,2.2)),De?.replaceChildren(Se(Wi?"pause":"play",20,2.2));const $i=["playing","paused","buffering"].includes(ft?.state)||!!St.media_title;if(Ot.style.display=Ee.style.display=$i?"":"none",Qe){const fi=$e?nn($e)?.attributes||{}:{},Xi=fi.volume_level!=null;Qe.classList.toggle("unknown",!Xi),Xi&&Date.now()-ge>2500&&(Qe.style.setProperty("--v",String(fi.volume_level)),At.textContent=fi.is_volume_muted?"muted":`${Math.round(fi.volume_level*100)}%`),Xi||(At.textContent=""),Mt.replaceChildren(Se(fi.is_volume_muted?"muted":"volume",20,2)),Mt.classList.toggle("on",!!fi.is_volume_muted)}xt.style.display=Array.isArray(St.source_list)&&St.source_list.length?"":"none",Array.isArray(St.source_list)&&mt(Et,St.source_list,St.source),Ue.style.display=Array.isArray(St.sound_mode_list)&&St.sound_mode_list.length?"":"none",Array.isArray(St.sound_mode_list)&&mt(pt,St.sound_mode_list,St.sound_mode),Re.textContent=ft?`${N}${St.source?` · input ${St.source}`:""}`:`${N} is not in Home Assistant right now`,Ke?.update()}}}function hs(F){const x=E.get(F),N=x.members.filter(Y=>r.lights[Y]),$=[...new Set(N.flatMap(Y=>t.lightCfg.get(Y).capabilities))],q=()=>r.lights[N.find(Y=>r.lights[Y].on)||N[0]];return xe(N[0],{name:x.name,caps:$,s:q,set:Y=>{for(const re of N)t.setLight(re,Y)},toggle:()=>{const Y=!N.some(re=>r.lights[re].on);m(x,Y)},sub:()=>{const Y=N.filter(re=>r.lights[re].on).length;return[`Group · ${N.length} lamps`," · ",v("b",Y?`${Y} on`:"Off")]}})}function Ps(F){const x=h.get(F);if(!x)return null;const N=v("span.timer-text"),$=v("i"),q=(_e,Te,We,Ee)=>ps(_e,Te,We,Ee).catch(lt=>at(lt.message||String(lt))),Y=[v("div.timer-line",Se("clock",15,2.2),N),v("div.timer-bar",$)];let re=null,ue=null;const le=x.tplink;if(le?.enabled||le?.minutes){const _e=[];if(le.enabled&&(re=v("button.disp-toggle.timer-auto",{onclick:()=>{q("switch","toggle",{},le.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),_e.push(re)),le.minutes){ue=v("span.timer-mins");const Te=We=>()=>{const Ee=nn(le.minutes),lt=Ee?.attributes||{},Et=Math.min(lt.max??1440,Math.max(lt.min??1,(Number(Ee?.state)||0)+We));q("number","set_value",{value:Et},le.minutes)};_e.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:Te(-15)},Se("minus",16,2.4)),ue,v("button.round",{"aria-label":"15 minutes more",onclick:Te(15)},Se("plus",16,2.4))))}Y.push(..._e)}if(x.countdown){const _e=()=>nn(x.countdown),Te=()=>({s:1,sec:1,min:60,h:3600})[_e()?.attributes?.unit_of_measurement]||1,We=Ee=>()=>{q("number","set_value",{value:Math.round(Ee/Te())},x.countdown)};Y.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:We(1800)},"30 min"),v("button.pill",{onclick:We(3600)},"1 h"),v("button.pill",{onclick:We(2*3600)},"2 h"),v("button.pill",{onclick:We(0)},"Cancel")))}for(const _e of x.autos)Y.push(v("p.timer-note",`“${_e.name}” switches it off ${cc(_e.delay)} after it comes on.`));const ge=v("div.timer-box",...Y);return{el:ge,update(){const _e=d.get(F);if(ge.classList.toggle("running",!!_e),_e)N.replaceChildren("Turns off in ",v("b",kM(_e.left)),v("span.timer-how",` · ${_e.how}`)),$.style.width=`${Math.max(0,Math.min(100,_e.left/_e.total*100))}%`;else{const Te=le?.enabled?nn(le.enabled)?.state==="on":!!le,We=Number(nn(le?.minutes)?.state);N.replaceChildren(le&&Te&&We>0?`Auto-off ${cc(We*60)} after it comes on`:x.autos.length?"Switched off by an automation after a while":le&&!Te?"Auto-off is off":"No timer running"),$.style.width="0%"}if(re?.classList.toggle("on",nn(le.enabled)?.state==="on"),ue){const Te=Number(nn(le.minutes)?.state);ue.textContent=Number.isFinite(Te)?`after ${cc(Te*60)}`:"—"}}}}function xe(F,x=null){const N=x?{...t.lightCfg.get(F),name:x.name,capabilities:x.caps}:t.lightCfg.get(F),$=x?x.s:()=>r.lights[F],q=x?x.set:Ue=>t.setLight(F,Ue),Y=N.capabilities,re=v("div.sheet-sub"),ue=v("button.round.power",{"aria-label":"Power",onclick:()=>x?x.toggle():ye(F)},Se("power",21,2.2)),le=cs("%"),ge=[Si(N.name,re,ue),v("div.readout",le.el)],_e={};Y.includes("brightness")&&(_e.brightness=cr({min:5,max:100,value:Math.round($().brightness*100),gradient:$f,detent:5,onInput:Ue=>q({on:!0,brightness:Ue/100})}),ge.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{q({on:!0,brightness:$().brightness-.1})}},Se("dim",18)),_e.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{q({on:!0,brightness:$().brightness+.1})}},Se("bright",18)))));let Te=null;Y.includes("temp")&&(Te=v("span"),_e.temp=cr({min:2200,max:6500,step:100,value:$().temp,gradient:Lw,compact:!0,detent:500,onInput:Ue=>q({on:!0,temp:Ue})}),ge.push(v("div.field-label",v("span","Colour temperature"),Te),v("div.slider-row",_e.temp.el)));let We=null;const Ee=x?null:Cs(N);Ee&&(We=v("button.disp-toggle.follow",{onclick:()=>{We.classList.toggle("on"),ps("input_boolean","toggle",{},Ee).catch(Ue=>at(Ue.message||String(Ue)))}},v("span.disp-knob"),v("span",v("b",N.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),ge.push(We));const lt=x?null:Ps(F);lt&&ge.push(lt.el);let Et=[],pt=null,xt=null;return Y.includes("color")?(xt=v("span"),pt=F2({value:$().color,onInput:Ue=>q({on:!0,color:Ue})}),Et=Wf.map(Ue=>v("button.swatch",{"aria-label":`Colour ${Ue}`,vars:{"--sw":Ue},onclick:()=>{q({on:!0,color:Ue})}})),ge.push(v("div.field-label",v("span","Colour"),xt),pt.el,v("div.swatches",Et))):ge.push(v("div.sheet-note",Se(N.type,20),`${u.get(N.room)} · drag across a light tile to dim it, or ${$n?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:ge,live:!!We,update(){const Ue=$();ue.classList.toggle("on",Ue.on),We&&We.classList.toggle("on",nn(Ee)?.state==="on"),lt?.update(),x?re.replaceChildren(...x.sub()):re.replaceChildren(u.get(N.room)," · ",v("b",Ue.on?"On":"Off")),le.set(Y.includes("brightness")?Math.round(Ue.brightness*100):Ue.on?100:0,!Ue.on),_e.brightness?.set(Math.round(Ue.brightness*100)),_e.temp?.set(Ue.temp),Te&&(Te.textContent=Ue.color?"—":`${Ue.temp} K`),Et.forEach((Re,ht)=>Re.classList.toggle("selected",Ue.color?.toLowerCase()===Wf[ht])),pt?.set(Ue.color),xt&&(xt.textContent=Ue.color?Ue.color.toUpperCase():"White")}}}function _n(){L.classList.remove("show")}function Ls(F){if(!F){_n();return}let x,N,$,q;if(F.kind==="light"){const Y=t.lightCfg.get(F.id),re=r.lights[F.id];x=Y.name,N=Pa(Y,re),$=re.on,q=wc(Ha(re,Bs))}else if(F.kind==="group"){const Y=E.get(F.id);if(!Y){_n();return}const re=Y.members.filter(ue=>r.lights[ue]?.on).length;x=Y.name,N=`${re}/${Y.members.length} on · hold for controls`,$=re>0,q=Y.color||"#7fb0ff"}else{const Y=t.acCfg.get(F.id),re=r.acs[F.id];x=Y.name,N=re.on?`${re.idle?"Idle":Sc[re.mode]} ${re.target}°`:"Off",$=re.on&&!re.idle,q=Bn[re.mode]}L.replaceChildren(v("i.dot"),x,v("span",N)),L.classList.toggle("on",$),L.style.setProperty("--dot",q),L.style.left=`${zn(F.x,70,Dt.clientWidth-70)}px`,L.style.top=`${Math.max(64,F.y)}px`,L.classList.add("show")}function xn(){if(a.sheet?.kind==="ac"){const N=r.acs[a.sheet.id];return N.on?N.mode==="cool"||N.mode==="heat"||N.mode==="auto"?Uw(N.target,t.acCfg.get(a.sheet.id)):new qe(Bn[N.mode]).multiplyScalar(.38):ir.clone().multiplyScalar(.8)}const F=new qe(0,0,0);let x=0;for(const N of e.lights){const $=r.lights[N.id];if(!$.on||!Iw(N))continue;const q=N.capabilities.includes("brightness")?$.brightness:1;Ha($,Bs),F.r+=Bs.r*q,F.g+=Bs.g*q,F.b+=Bs.b*q,x+=q}return x?(F.multiplyScalar(.42/x),ir.clone().lerp(F,zn(x/3.5,.25,.8))):ir.clone()}function jt(){I();const F=c.map(ue=>r.lights[ue.id]),x=F.filter(ue=>ue.on).length,N=Object.values(r.acs).filter(ue=>ue.on),$=x>0||N.length>0;H.replaceChildren(v("span.hs-count",v("span.live",{style:$?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",x?`${x} of ${F.length}`:"No")),v("span.hs-label",`lights on${N.length?` · AC ${N[0].target}°`:""}`)),w.classList.toggle("on",$);for(const[ue,le]of Ut)le.classList.toggle("active",t.sceneActive(ue));for(const[ue,{b:le,count:ge}]of fe){le.classList.toggle("active",a.room===ue);const _e=c.filter(Te=>(ue==="all"||Te.room===ue)&&r.lights[Te.id].on).length;ge.textContent=_e,ge.classList.toggle("zero",_e===0||ue==="all")}for(const[ue,{b:le,count:ge}]of dn){le.classList.toggle("active",a.level===ue),le.setAttribute("aria-pressed",String(a.level===ue));const _e=c.filter(Te=>Te.level===ue&&r.lights[Te.id].on).length;ge.textContent=_e,ge.classList.toggle("zero",_e===0)}const q=c.filter(Fe),Y=q.filter(ue=>r.lights[ue.id].on).length;ct.replaceChildren(v("b",a.room==="all"?"Whole home":u.get(a.room)),` · ${Y} of ${q.length} on`);for(const ue of tt.values())ue.update();for(const ue of f)ue();Qt?.update();const re=wc(xn());Dt.style.setProperty("--mood",re)}return t.on(()=>jt()),window.addEventListener("keydown",F=>{F.key==="Escape"&&!ii()&&s(null,"escape")}),It(),jt(),{canvas:C,card:Dt,attach(F){l=F,Dt.classList.remove("booting"),je(F.level),Oe()},setTimerSources(F){h=F;for(const x of F.keys())tt.get(x)?.update()},setTimers(F){const x=new Set([...d.keys(),...F.keys()]);d=F;for(const N of x)tt.get(N)?.update();a.sheet?.kind==="light"&&(x.has(a.sheet.id)||h.has(a.sheet.id))&&Qt?.update()},levelShown:je,viewMoved(F){Yt.classList.toggle("show",F)},showTooltip:Ls,openSheet:on,closeSheet:ii,selectRoom:ve,toggleLight:ye,get room(){return a.room},setNotch(F){Dt.style.setProperty("--notch-x",`${F}px`)},setAgentLive(F){ee.hidden=!F},relayout(){Dt.classList.remove("relayout"),Dt.offsetWidth,Dt.classList.add("relayout"),clearTimeout(Dt.relayoutTimer),Dt.relayoutTimer=setTimeout(()=>Dt.classList.remove("relayout"),600)},setGroups(F,x){f.length=0,g=x,E=new Map(F.map(N=>[N.id,N])),Ve.replaceChildren(...F.map(N=>{const $=v("span.group-dot",{style:{background:N.color}}),q=v("span.group-n");let Y=0,re=!1;const ue=v("button.group",{title:`${N.name}: ${N.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(re){re=!1;return}const le=!N.members.some(ge=>r.lights[ge]?.on);m(N,le),x.show(N,!0),setTimeout(()=>x.show(N,!1),1600)},onpointerdown:()=>{re=!1,Y=setTimeout(()=>{re=!0,on({kind:"group",id:N.id})},450)},onpointerup:()=>clearTimeout(Y),onpointercancel:()=>clearTimeout(Y),onpointerenter:()=>x.show(N,!0),onpointerleave:()=>{clearTimeout(Y),a.sheet?.id!==N.id&&x.show(N,!1)},oncontextmenu:le=>le.preventDefault()},$,v("span.group-name",N.name),q);return f.push(()=>{const le=N.members.filter(ge=>r.lights[ge]?.on).length;ue.classList.toggle("on",le>0),q.textContent=`${le}/${N.members.length}`}),ue})),Ve.style.display=F.length?"":"none",jt()},confirmPower:Nt,setKioskIcon(F){B.replaceChildren(Se(F?"minimize":"maximize",17))},choose(F,x,N,{onHover:$=()=>{}}={}){const q=Dt.getBoundingClientRect(),Y=x.x-q.left,re=x.y-q.top,ue=F.length,le=ue<=2?62:ue<=4?74:88,ge=()=>{Gt.classList.add("hidden"),Gt.replaceChildren(),$(null)},_e=F.slice(0,8).map((Te,We)=>{const Ee=Te.kind==="ac"?t.acCfg.get(Te.id):t.lightCfg.get(Te.id),lt=-Math.PI/2+We*2*Math.PI/Math.min(ue,8),Et=Te.kind==="ac"?r.acs[Te.id]?.on:r.lights[Te.id]?.on,pt=(Ee?.name||Te.id).length>16?`${(Ee?.name||Te.id).slice(0,15)}…`:Ee?.name||Te.id;return v(`button.ring-item${Et?".on":""}`,{style:{left:`${Y+Math.cos(lt)*le}px`,top:`${re+Math.sin(lt)*le}px`},onclick:xt=>{xt.stopPropagation(),ge(),N(Te)},onpointerenter:()=>$(Te),onpointerleave:()=>$(null)},v("span.ring-icon",Se(Te.kind==="ac"?Ee?.type==="thermostat"?"thermo":"ac":Ee?.type||"bulb",17)),v("span.ring-name",pt))});Gt.replaceChildren(v("div.ring-dot",{style:{left:`${Y}px`,top:`${re}px`}}),..._e),Gt.classList.remove("hidden"),Gt.onpointerdown=Te=>{Te.target===Gt&&ge()}},toast:at,setSunMode:U,setWeather:Ie,safetyTap:Ge,themeChanged(){ir.set(Ou().mood),jt()},anchorMenu:te}}const Hu=["sun","sofa","film","moon","door","bed","tv","sparkles"],Gu=["north","south","east","west"],Ow=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],Xf=["id","name","room","type","pos","y","rot","length","capabilities","color"],qf=["id","name","room","wall","pos","y","min","max"];class M0 extends Error{}const yt=n=>{throw new M0(n)},ts=n=>typeof n=="number"&&Number.isFinite(n),al=n=>Array.isArray(n)&&n.length===2&&n.every(ts),Di=n=>Math.round(n*100)/100,gr=(n,e)=>Object.fromEntries(Object.entries(n||{}).filter(([t])=>e.includes(t)));function Fw(n){const e=structuredClone(n);for(const t of[e.lights||[],e.acs||[]])for(const i of t)if(xr.some(s=>i[s])){for(const s of xr)delete i[s];i.linked=!0}return e}function kw(n,e){for(const t of["lights","acs"]){const i=new Map((e[t]||[]).map(s=>[s.id,gr(s,xr)]));for(const s of n[t]||[]){delete s.linked;for(const o of xr)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function Ga(n,e){(!n||typeof n!="object")&&yt(`${e}: a furniture item must be an object`),Qa.includes(n.type)||yt(`${e}: unknown furniture type "${n.type}". Use one of: ${Qa.join(", ")}`),al(n.pos)||yt(`${e}: "pos" must be [x, z] in metres (the centre of the piece)`);const t=gr(n,Ow);t.pos=t.pos.map(Di),t.rot!=null&&(ts(t.rot)||yt(`${e}: "rot" must be a number of degrees`),t.rot=Math.round(t.rot));for(const i of["width","height","depth"])t[i]!=null&&!(ts(t[i])&&t[i]>.1&&t[i]<12)&&yt(`${e}: "${i}" must be metres between 0.1 and 12`);t.size!=null&&!(al(t.size)&&t.size.every(i=>i>.1&&i<15))&&yt(`${e}: "size" must be [width, depth] in metres`),t.color!=null&&!/^#[0-9a-f]{6}$/i.test(t.color)&&yt(`${e}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])t[i]!=null&&!(Number.isInteger(t[i])&&t[i]>=0&&t[i]<=12)&&yt(`${e}: "${i}" must be a whole number 0–12`);return t.upper!=null&&(t.upper=!!t.upper),t.rot===0&&delete t.rot,t}function vr(n,[e,t],i){const s=Xu(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&e>=o.rect[0]-.01&&e<=o.rect[0]+o.rect[2]+.01&&t>=o.rect[1]-.01&&t<=o.rect[1]+o.rect[3]+.01)}const Vu=(n,e)=>e?.level??Xu(n)[0].id,Ec=(n,e,t)=>Vu(n,e)===Vu(n,t);function ks(n,e,t){const i=n.findIndex(s=>s.id===e);return i<0&&yt(`There is no ${t} with id "${e}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function Yf(n,e){return Array.isArray(n)&&n.length===4&&n.every(ts)&&n[2]>.3&&n[3]>.3||yt(`${e}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Di)}function Bw(n,e){(!Array.isArray(e)||!e.length)&&yt('"operations" must be a non-empty list');const t=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])t[c]=t[c]||[];const i=t.furniture.length,s=t.openings.length,o=new Set,r=new Set,a=[],l=[],u=(c,h)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&yt(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&yt(`${h}: furniture #${c.index} is already removed in this edit`),c.index);return e.forEach((c,h)=>{const d=`Operation ${h+1} (${c?.op})`;switch((!c||typeof c!="object")&&yt(`Operation ${h+1} must be an object`),c.op){case"set_home":{c.name!=null&&(t.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(ts(c.outdoorTemp)||yt(`${d}: outdoorTemp must be a number`),t.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(ts(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||yt(`${d}: wallHeight must be 1.8–6 m`),t.wallHeight=c.wallHeight),c.camera!=null&&(t.camera={...t.camera,...gr(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&yt(`${d}: "id" must be a short word like "office"`),t.rooms.some(m=>m.id===c.id)&&yt(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!rr.includes(c.floor)&&yt(`${d}: "floor" must be one of ${rr.join(", ")}`);const f={id:c.id,name:String(c.name||c.id),rect:Yf(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(f.level=String(c.level)),t.rooms.push(f),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const f=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&yt(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(t.levels)||!t.levels.length){t.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const p of t[_])p.level??="ground"}let m=t.levels.find(_=>_.id===c.id);f&&m&&yt(`${d}: a floor "${c.id}" already exists`),!f&&!m&&yt(`${d}: there is no floor "${c.id}". Floors: ${t.levels.map(_=>_.id).join(", ")}`),f&&(m={id:c.id,name:String(c.name||c.id)},c.below?t.levels.unshift(m):t.levels.push(m)),c.name!=null&&(m.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(ts(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||yt(`${d}: wallHeight must be 1.8–6 m`),m.wallHeight=c.wallHeight),l.push(`${f?"added":"changed"} floor ${m.name}`);break}case"update_room":{const f=t.rooms[ks(t.rooms,c.id,"room")];if(c.name!=null&&(f.name=String(c.name)),c.rect!=null){const m=Yf(c.rect,d),[_,p]=[m[0]-f.rect[0],m[1]-f.rect[1]];if(c.moveContents!==!1&&(_||p)){const g=E=>vr({rooms:[f]},E);for(const E of t.furniture)Ec(t,E,f)&&g(E.pos)&&(E.pos=[Di(E.pos[0]+_),Di(E.pos[1]+p)]);for(const E of[...t.lights,...t.acs])E.room===f.id&&(E.pos=[Di(E.pos[0]+_),Di(E.pos[1]+p)])}f.rect=m}c.floor!=null&&(rr.includes(c.floor)||yt(`${d}: "floor" must be one of ${rr.join(", ")}`),f.floor=c.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=ks(t.rooms,c.id,"room");[...t.lights,...t.acs].filter(p=>p.room===c.id).some(In)&&yt(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const _=t.rooms[f];t.furniture.forEach((p,g)=>{g<i&&Ec(t,p,_)&&vr({rooms:[_]},p.pos)&&o.add(g)}),t.lights=t.lights.filter(p=>p.room!==c.id),t.acs=t.acs.filter(p=>p.room!==c.id),t.rooms.splice(f,1),l.push(`removed room ${_.name}`);break}case"furnish_room":{const f=t.rooms[ks(t.rooms,c.room,"room")];Array.isArray(c.items)||yt(`${d}: "items" must be a list of furniture`),t.furniture.forEach((m,_)=>{_<i&&Array.isArray(m.pos)&&Ec(t,m,f)&&vr({rooms:[f]},m.pos)?.id===f.id&&o.add(_)}),c.items.forEach((m,_)=>a.push(Ga(f.level&&!m?.level?{...m,level:f.level}:m,`${d}, item ${_+1}`))),l.push(`refurnished ${f.name} (${c.items.length} pieces)`);break}case"add_furniture":{const f=c.items||[c.item];f.forEach((m,_)=>a.push(Ga(m,`${d}, item ${_+1}`))),l.push(`added ${f.map(m=>m.type).join(", ")}`);break}case"update_furniture":{const f=u(c,d);t.furniture[f]=Ga({...t.furniture[f],...c.set||{}},d),l.push(`changed ${t.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=u(c,d);o.add(f),l.push(`removed ${t.furniture[f].type} #${f}`);break}case"add_opening":{const f=c.type||"door";["door","window","open"].includes(f)||yt(`${d}: "type" must be door, window or open`),(!al(c.from)||!al(c.to))&&yt(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&yt(`${d}: an opening must be horizontal or vertical`);const m={type:f,from:c.from.map(Di),to:c.to.map(Di)};c.level!=null&&(m.level=String(c.level)),f==="window"&&(ts(c.sill)&&(m.sill=c.sill),ts(c.head)&&(m.head=c.head)),t.openings.push(m),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&yt(`${d}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${t.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const f=c.op==="add_light",m=f?t.lights:t.acs,_=gr(c,f?Xf:qf);(typeof _.id!="string"||!_.id)&&yt(`${d}: "id" is required, e.g. "living.reading"`),[...t.lights,...t.acs].some(p=>p.id===_.id)&&yt(`${d}: id "${_.id}" is taken`),f&&!Nc.includes(_.type)&&yt(`${d}: "type" must be one of ${Nc.join(", ")}`),!f&&!Gu.includes(_.wall)&&yt(`${d}: "wall" must be one of ${Gu.join(", ")}`),m.push(_),l.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=c.op==="update_light",m=f?t.lights:t.acs,_=ks(m,c.id,f?"light":"AC"),p=gr(c.set,(f?Xf:qf).filter(g=>g!=="id"));(xr.some(g=>c.set?.[g])||c.set?.linked!=null)&&yt(`${d}: links to real devices are made in the editor, not here`),Object.assign(m[_],p),l.push(`changed ${m[_].name||m[_].id}`);break}case"remove_light":case"remove_ac":{const f=c.op==="remove_light",m=f?t.lights:t.acs,_=ks(m,c.id,f?"light":"AC");In(m[_])&&yt(`${d}: "${m[_].name}" is a real device; unlink it in the editor before removing it`);const[p]=m.splice(_,1);for(const g of t.scenes)delete g[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=c.op==="add_scene",m=f?c:{...t.scenes[ks(t.scenes,c.id,"scene")],...c.set||{}};f&&t.scenes.some(p=>p.id===c.id)&&yt(`${d}: a scene "${c.id}" already exists`),(typeof m.id!="string"||!m.id)&&yt(`${d}: "id" is required`),m.icon!=null&&!Hu.includes(m.icon)&&yt(`${d}: "icon" must be one of ${Hu.join(", ")}`);const _={id:m.id,name:String(m.name||m.id),icon:m.icon||"sparkles",lights:m.lights||{},acs:m.acs||{}};for(const[p,g]of Object.entries(_.lights))p!=="*"&&!t.lights.some(E=>E.id===p)&&yt(`${d}: unknown light "${p}"`),g.brightness!=null&&!(g.brightness>0&&g.brightness<=1)&&yt(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(_.acs))p!=="*"&&!t.acs.some(g=>g.id===p)&&yt(`${d}: unknown AC "${p}"`);f?t.scenes.push(_):t.scenes[t.scenes.findIndex(p=>p.id===c.id)]=_,l.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=ks(t.scenes,c.id,"scene");l.push(`removed scene ${t.scenes[f].name}`),t.scenes.splice(f,1);break}default:yt(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),t.furniture=t.furniture.filter((c,h)=>!o.has(h)).concat(a),t.openings=t.openings.filter((c,h)=>!r.has(h)),{plan:t,changes:l,warnings:b0(t)}}function b0(n){try{Yu(structuredClone(n))}catch(t){yt(t.message)}const e=[];n.furniture.forEach((t,i)=>{Qa.includes(t.type)||yt(`Furniture #${i} has unknown type "${t.type}"`),vr(n,t.pos,Vu(n,t))||e.push(`furniture #${i} (${t.type}) stands outside every room of its floor`)});for(const t of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===t.room);i&&vr({rooms:[i]},t.pos)?.id!==i.id&&e.push(`${t.name||t.id} is outside its room "${i.name}"`)}return e}function zw(n,e){(!e||typeof e!="object"||!Array.isArray(e.rooms))&&yt('"plan" must be a floor plan object with a "rooms" list');const t=kw(structuredClone(e),n);t.furniture=(t.furniture||[]).map((s,o)=>Ga(s,`Furniture #${o}`)),n.version!=null&&t.version==null&&(t.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>In(s)&&![...t.lights||[],...t.acs||[]].some(o=>o.id===s.id));return i.length&&yt(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:t,warnings:b0(t)}}const Hw={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Tc(){return Qa.map(n=>{const[e,t]=DM({type:n});return{type:n,footprint:[Di(e),Di(t)],about:Hw[n]||n}})}const sr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},or={warm:2700,neutral:4e3,cool:6500},La=(n,e,t)=>Math.min(t,Math.max(e,n)),Kf=n=>`${Math.round(n*100)}%`;class Wu extends Error{}const Ln=n=>{throw new Wu(n)};function Gw({store:n,config:e,raw:t,render:i,onAction:s}){const{state:o}=n,r=new Map(e.rooms.map(T=>[T.id,T.name]));function a(T){const O=T.capabilities;return O.length?[O.includes("brightness")&&"dims",O.includes("temp")&&"white temperature",O.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(T,O=o.lights[T.id]){if(!O.on)return"off";const S=["on"];return T.capabilities.includes("brightness")&&S.push(Kf(O.brightness)),O.color&&T.capabilities.includes("color")?S.push(`colour ${O.color}`):T.capabilities.includes("temp")&&S.push(`${O.temp} K`),S.join(", ")}function u(T,O=o.acs[T.id]){const S=`room ${O.roomTemp.toFixed(1)}°C`;return O.on?`on, ${O.mode}, target ${O.target}°C, fan ${O.fan} (${S})`:`off (${S})`}const c=T=>({id:T.id,name:T.name,room:T.room,type:T.type,abilities:T.capabilities,real:In(T),...o.lights[T.id],brightness:Math.round(o.lights[T.id].brightness*100)}),h=T=>({id:T.id,name:T.name,room:T.room,real:In(T),min:T.min,max:T.max,modes:n.acFeatures(T.id).modes,fans:n.acFeatures(T.id).fans,on:o.acs[T.id].on,target:o.acs[T.id].target,mode:o.acs[T.id].mode,fan:o.acs[T.id].fan,roomTemp:o.acs[T.id].roomTemp});function d(){const T=e.lights.filter(R=>o.lights[R.id].on).length,O=e.acs.filter(R=>o.acs[R.id].on).length,S=e.scenes.find(R=>R.id===o.scene),I=[`Home "${e.name}": ${e.rooms.length} rooms, ${e.lights.length} lights (${T} on), ${e.acs.length} air conditioners (${O} running).${S?` Active scene: ${S.name}.`:""}`];for(const R of e.rooms){const j=e.lights.filter(he=>he.room===R.id),ae=e.acs.filter(he=>he.room===R.id);if(!j.length&&!ae.length){I.push("",`${R.name} [${R.id}] — no devices`);continue}I.push("",`${R.name} [${R.id}]`);for(const he of j)I.push(`  • ${he.name} [${he.id}] — light (${he.type}; ${a(he)}): ${l(he)}`);for(const he of ae)I.push(`  • ${he.name} [${he.id}] — air conditioner (${he.min}–${he.max}°C): ${u(he)}`)}return e.scenes.length&&I.push("",`Scenes: ${e.scenes.map(R=>`${R.name} [${R.id}]`).join(", ")}`),I.join(`
`)}function f(){return{home:e.name,scene:o.scene,rooms:e.rooms.map(T=>({id:T.id,name:T.name,lights:e.lights.filter(O=>O.room===T.id).map(c),acs:e.acs.filter(O=>O.room===T.id).map(h)})),scenes:e.scenes.map(T=>({id:T.id,name:T.name}))}}const m=T=>String(T).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(T,O,S){T==null&&Ln(`Say which ${S} to change: ids, room ids, names, or "all".`);const I=Array.isArray(T)?T:[T];I.length||Ln(`The list of ${S} is empty.`);const R=new Set;for(const j of I){const ae=m(j);if(ae==="all"||ae==="*"||ae==="everything"){for(const ee of O)R.add(ee);continue}const he=O.find(ee=>ee.id===j);if(he){R.add(he);continue}const Me=e.rooms.find(ee=>ee.id===j||m(ee.name)===ae);if(Me){const ee=O.filter(we=>we.room===Me.id);ee.length||Ln(`${Me.name} has no ${S}.`);for(const we of ee)R.add(we);continue}const Ie=O.filter(ee=>m(ee.name)===ae||m(`${r.get(ee.room)} ${ee.name}`)===ae);if(Ie.length===1){R.add(Ie[0]);continue}const J=O.filter(ee=>m(`${r.get(ee.room)} ${ee.name} ${ee.id}`).includes(ae));if((Ie.length>1||J.length>1)&&Ln(`"${j}" matches several ${S}: ${(Ie.length>1?Ie:J).map(ee=>`${ee.name} [${ee.id}]`).join(", ")}. Use an id.`),J.length===1){R.add(J[0]);continue}Ln(`No ${S.replace(/s$/,"")} matches "${j}". Known: ${O.map(ee=>`${ee.name} [${ee.id}]`).join(", ")}.`)}return[...R]}function p(T){const O=m(T);if(sr[O])return sr[O];const S=String(T).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(S)?S.toLowerCase():(Ln(`Colour "${T}" is not understood. Use #rrggbb or one of ${Object.keys(sr).join(", ")}.`),null)}function g(T){const O=_(T.lights??T.targets??T.target,e.lights,"lights"),S=[],I=[];for(const R of O){const j=R.capabilities,ae={};if(T.on!=null&&(ae.on=!!T.on),T.brightness!=null){const he=Number(T.brightness);Number.isFinite(he)||Ln('"brightness" is a percentage, 1–100.'),j.includes("brightness")?(ae.brightness=La(he>1||he===0?he/100:he,.05,1),ae.on??=!0):S.push(`${R.name} cannot dim.`)}T.white!=null&&T.color_temperature==null&&(T.color_temperature=or[m(T.white)]??Ln('"white" is warm, neutral or cool.')),T.color_temperature!=null&&(j.includes("temp")?(ae.temp=La(Number(T.color_temperature),2200,6500),ae.color=null,ae.on??=!0):S.push(`${R.name} has no adjustable white.`)),T.color!=null&&(j.includes("color")?(ae.color=p(T.color),ae.on??=!0):S.push(`${R.name} cannot change colour.`)),T.toggle&&(ae.on=!o.lights[R.id].on),Object.keys(ae).length&&(n.setLight(R.id,ae),I.push(R))}return!I.length&&!S.length&&Ln('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:I,notes:S}}function E(T){const O=_(T.acs??T.targets??T.target,e.acs,"air conditioners"),S=[],I=[];for(const R of O){const j=n.acFeatures(R.id),ae={};if(T.temperature!=null){const he=Math.round(Number(T.temperature));Number.isFinite(he)||Ln('"temperature" is in °C.'),(he<R.min||he>R.max)&&S.push(`${R.name} goes from ${R.min} to ${R.max}°C; set to ${La(he,R.min,R.max)}.`),ae.target=La(he,R.min,R.max)}T.mode!=null&&(j.modes.includes(T.mode)||Ln(`${R.name} modes: ${j.modes.join(", ")}.`),ae.mode=T.mode),T.fan!=null&&(j.fans.includes(T.fan)||Ln(`${R.name} fan speeds: ${j.fans.join(", ")}.`),ae.fan=T.fan),T.on!=null?ae.on=!!T.on:Object.keys(ae).length&&(ae.on=!0),Object.keys(ae).length&&(n.setAC(R.id,ae),I.push(R))}return I.length||Ln('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:I,notes:S}}function P(T){const O=m(T.scene??""),S=e.scenes.find(I=>I.id===T.scene||m(I.name)===O);return S||Ln(`No scene "${T.scene}". Scenes: ${e.scenes.map(I=>`${I.name} [${I.id}]`).join(", ")||"none"}.`),n.applyScene(S.id),S}function M(T,O,S){return[...T.map(R=>S==="light"?`${r.get(R.room)} · ${R.name}: ${l(R)}`:`${r.get(R.room)} · ${R.name}: ${u(R)}`),...O].join(`
`)}function C(T,O){const S=T.map(j=>j.name),I=S.length>3?`${S.length} ${O==="light"?"lights":"ACs"}`:S.join(", ");if(O==="light"){const j=T.filter(Ie=>o.lights[Ie.id].on).length,ae=j===T.length?"On":j===0?"Off":"Set",he=o.lights[T[0].id],Me=T.length===1&&he.on&&T[0].capabilities.includes("brightness")?` · ${Kf(he.brightness)}`:"";return`${ae}: ${I}${Me}`}const R=o.acs[T[0].id];return R.on?`${I} → ${R.target}° ${R.mode}`:`Off: ${I}`}const L={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},H={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Tc().map(T=>T.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},w=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:L,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(or)},color:{type:"string",description:`#rrggbb or ${Object.keys(sr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const{changed:O,notes:S}=g(T);return{text:M(O,S,"light")||S.join(`
`),summary:O.length?C(O,"light"):S[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...L,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:lp},fan:{type:"string",enum:cp}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const{changed:O,notes:S}=E(T);return{text:M(O,S,"ac"),summary:C(O,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const O=P(T),S=e.lights.filter(I=>o.lights[I.id].on);return{text:`Scene "${O.name}" is on. Lights on now: ${S.map(I=>`${I.name} (${l(I)})`).join(", ")||"none"}.`,summary:`Scene · ${O.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const T=Fw(t),O=(T.furniture||[]).map((S,I)=>({index:I,...S}));return{text:`${Zf}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Tc().map(S=>`  ${S.type} — [${S.footprint.join(", ")}] — ${S.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...T,furniture:O},null,1)}`,data:{plan:{...T,furniture:O},catalogue:Tc()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:rr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:H},item:H,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Nc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:Gu},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Hu},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(T){const{plan:O,changes:S,warnings:I}=Bw(t,T.operations);return{text:`Saved: ${S.join("; ")}. The 3D model on the user's screen is updating now.`+(I.length?`
Check: ${I.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:T.note||Vw(S.join(", ")),savePlan:O}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(T){const O=typeof T.plan=="string"?JSON.parse(T.plan):T.plan;for(const R of O?.furniture||[])delete R.index;const{plan:S,warnings:I}=zw(t,O);return{text:"Saved. The 3D model on the user's screen is updating now."+(I.length?`
Check: ${I.join("; ")}.`:""),summary:T.note||"Replaced the floor plan",savePlan:S}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(T){T.room&&!e.rooms.some(R=>R.id===T.room)&&Ln(`No room "${T.room}".`);const O=await i?.(T.room||null);O||Ln("The 3D view cannot draw right now.");const[S,I]=O.split(",");return{image:{data:I,mimeType:S.slice(5).split(";")[0]},text:`The 3D model${T.room?` of ${r.get(T.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],y=(T,O)=>T.group==="read"||T.group==="control"&&O?.control!==!1||T.group==="edit"&&O?.edit!==!1;function b(T){return w.filter(O=>y(O,T)).map(({name:O,title:S,description:I,inputSchema:R,annotations:j})=>({name:O,title:S,description:I,inputSchema:R,annotations:j}))}async function B(T,O,S,I){const R=w.find(j=>j.name===T);if(!R)return k(`Unknown tool "${T}". Tools: ${b(S).map(j=>j.name).join(", ")}.`,`Unknown tool ${T}`);if(!y(R,S))return k(`The owner of this home has not allowed ${R.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${R.title}`);try{const j=await R.run(O||{});R.group==="control"&&s?.({client:I,summary:j.summary});const ae=[];j.image&&ae.push({type:"image",...j.image}),ae.push({type:"text",text:j.text});const he={content:ae,isError:!1,summary:j.summary,quiet:j.quiet||!1};return j.data&&(he.structuredContent=j.data),j.savePlan&&(he.savePlan=j.savePlan),j.undo&&(he.undo=!0),he}catch(j){return!(j instanceof Wu)&&!(j instanceof M0)&&!(j instanceof SyntaxError)&&console.error(j),k(j.message,`${R.title} failed: ${j.message.length>80?`${j.message.slice(0,78)}…`:j.message}`)}}function k(T,O){return{content:[{type:"text",text:`Error: ${T}`}],isError:!0,summary:O}}function V(T,O,S,I){const[R,j,ae,he]=T,Me=(J,ee)=>({text:`${J}

${W(O)}`,summary:ee,ok:!0}),Ie=(J,ee=400)=>({text:`Not done: ${J}

The guide with every link: ${O}`,status:ee,ok:!1,summary:`Link refused: ${J}`});try{if(R==="state"||!R)return{text:`${d()}

${W(O)}`,summary:"Looked at the home",ok:!0};if(S?.control===!1)return Ie("the owner has not allowed controlling devices through this link.",403);let J;if(R==="light"){const ee={lights:[j]};if(ae==="on"||ae==="off")ee.on=ae==="on";else if(ae==="toggle")ee.toggle=!0;else if(ae==="brightness")ee.brightness=Number(he);else if(or[ae])ee.color_temperature=or[ae];else if(ae==="kelvin")ee.color_temperature=Number(he);else if(ae==="color")ee.color=he;else return Ie(`unknown light action "${ae}".`);return J=g(ee),s?.({client:I,summary:C(J.changed,"light")}),Me(`Done.
${M(J.changed,J.notes,"light")}`,C(J.changed,"light"))}if(R==="ac"){const ee={acs:[j]};if(ae==="on"||ae==="off")ee.on=ae==="on";else if(ae==="temp")ee.temperature=Number(he);else if(ae==="mode")ee.mode=he;else if(ae==="fan")ee.fan=he;else return Ie(`unknown AC action "${ae}".`);return J=E(ee),s?.({client:I,summary:C(J.changed,"ac")}),Me(`Done.
${M(J.changed,J.notes,"ac")}`,C(J.changed,"ac"))}if(R==="scene"){const ee=P({scene:j});return s?.({client:I,summary:`Scene · ${ee.name}`}),Me(`Done. Scene "${ee.name}" is on.`,`Scene · ${ee.name}`)}if(R==="room"||R==="all"){const ee=R==="room"?j:"all",[we,Ve]=R==="room"?[ae,he]:[j,ae];if(R==="all"&&we==="off"){n.setAllLights(!1);for(const Ae of e.acs)n.setAC(Ae.id,{on:!1});return s?.({client:I,summary:"Everything off"}),Me("Done. Every light and air conditioner is off.","Everything off")}if(we==="lights"&&(Ve==="on"||Ve==="off")){J=g({lights:[ee],on:Ve==="on"});const Ae=`${Ve==="on"?"On":"Off"}: ${ee==="all"?"all lights":`${r.get(ee)||ee} lights`}`;return s?.({client:I,summary:Ae}),Me(`Done.
${M(J.changed,J.notes,"light")}`,Ae)}if(we==="acs"&&(Ve==="on"||Ve==="off")){J=E({acs:[ee],on:Ve==="on"});const Ae=`${Ve==="on"?"On":"Off"}: ${ee==="all"?"all ACs":`${r.get(ee)||ee} ACs`}`;return s?.({client:I,summary:Ae}),Me(`Done.
${M(J.changed,J.notes,"ac")}`,Ae)}}return Ie(`"${T.join("/")}" is not an action link.`,404)}catch(J){return J instanceof Wu||console.error(J),Ie(J.message)}}const W=T=>`The home now:
${d()}

All actions: ${T}`;function U(T){const O=[T?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",T?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${O.length?` and ${O.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(T?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function G(T,O){const S=O?.control!==!1,I=O?.edit!==!1,R=[];if(R.push(`# House Control — ${e.name}`,""),R.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),R.push("## Rules",""),R.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),R.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),R.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),R.push("- Air conditioners may be infrared: the state below is what was last sent to them."),S||R.push("- The owner made this link read-only for devices: you can look, but not switch anything."),R.push(""),R.push("## How to act",""),R.push("Use the first of these that you can:",""),R.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${T}/mcp\` (Streamable HTTP, no sign-in). Tools: ${b(O).map(j=>j.name).join(", ")}.`),R.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${T}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${T}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${T}/api/tools\`; OpenAPI: \`${T}/openapi.json\`.`),R.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${T}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),R.push(""),R.push("## The home right now","","```",d(),"```",""),R.push(`Fresh state at any time: ${T}/do/state`,""),S){R.push("## Action links",""),R.push("### Everything"),R.push(`- All lights on: ${T}/do/all/lights/on`),R.push(`- All lights off: ${T}/do/all/lights/off`),e.acs.length&&R.push(`- Every air conditioner off: ${T}/do/all/acs/off`),R.push(`- Everything off (lights and air conditioners): ${T}/do/all/off`);for(const j of e.scenes)R.push(`- Scene "${j.name}": ${T}/do/scene/${encodeURIComponent(j.id)}`);for(const j of e.rooms){const ae=e.lights.filter(Me=>Me.room===j.id),he=e.acs.filter(Me=>Me.room===j.id);if(!(!ae.length&&!he.length)){R.push("",`### ${j.name}`),ae.length>1&&R.push(`- All ${j.name} lights: on ${T}/do/room/${j.id}/lights/on · off ${T}/do/room/${j.id}/lights/off`);for(const Me of ae){const Ie=`${T}/do/light/${encodeURIComponent(Me.id)}`,J=[`on ${Ie}/on`,`off ${Ie}/off`];if(Me.capabilities.includes("brightness"))for(const ee of[10,30,50,75,100])J.push(`${ee}% ${Ie}/brightness/${ee}`);if(Me.capabilities.includes("temp"))for(const ee of Object.keys(or))J.push(`${ee} white ${Ie}/${ee}`);if(Me.capabilities.includes("color"))for(const ee of Object.keys(sr))J.push(`${ee} ${Ie}/color/${ee}`);R.push(`- ${Me.name} [${l(Me)}]: ${J.join(" · ")}`)}for(const Me of he){const Ie=`${T}/do/ac/${encodeURIComponent(Me.id)}`,J=n.acFeatures(Me.id),ee=[];for(let we=Math.max(Me.min,17);we<=Math.min(Me.max,28);we++)ee.push(`${we}° ${Ie}/temp/${we}`);R.push(`- ${Me.name} [${u(Me)}]: on ${Ie}/on · off ${Ie}/off`),R.push(`  - temperature (switches it on): ${ee.join(" · ")}`),R.push(`  - mode: ${J.modes.map(we=>`${we} ${Ie}/mode/${we}`).join(" · ")}`),R.push(`  - fan: ${J.fans.map(we=>`${we} ${Ie}/fan/${we}`).join(" · ")}`)}}}R.push("")}if(I){R.push("## Changing the home itself (the 3D model)",""),R.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),R.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${T}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),R.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),R.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),R.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const j=e.rooms[0]?.id||"living";R.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${j}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),R.push(Zf,"")}return R.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),R.join(`
`)}return{async handle(T){const{op:O,permissions:S,base:I,client:R}=T;switch(O){case"tools":return{tools:b(S)};case"call":return B(T.tool,T.arguments,S,R);case"guide":return{text:G(I,S)};case"instructions":return{text:U(S)};case"link":return V(T.path||[],I,S,R);default:return{error:`Unknown request ${O}`}}}}}const Vw=n=>n.charAt(0).toUpperCase()+n.slice(1),Zf=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,Ww=720,Jf=360,jf=480,$w=600;function Xw(n,e,t,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(jf,Math.max(Jf,n/2));return{kind:"split",start:n-s,end:n-s}}if(t&&t.width>0&&t.height>t.width)return{kind:"split",start:t.x,end:t.x+t.width};if(t&&t.height>0)return{kind:"table",start:t.y,end:t.y+t.height};if(n>=Ww&&n>e*.8){const s=Math.min(jf,Math.max(Jf,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=$w&&e>n?{kind:"stack",start:Math.round(e/2)}:{kind:"stack",start:null}}const qw=(n,e)=>n&&e&&n.kind===e.kind&&n.start===e.start&&n.end===e.end;function Yw(n,e,t){const{kind:i,id:s}=t;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:t.on??!n.state.lights[s].on});break;case"room":{const o=e.lights.filter(a=>a.room===s).map(a=>a.id),r=t.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(t.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:t.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(t.target)&&n.setAC(s,{target:t.target});break;default:return!1}return!0}const Kw=900;let Ac=0,Qf=0;function Zw(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function ep(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function tp(n,e){try{const t=e.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new t(e,{bubbles:!0}))}catch{}}const Cc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function Jw(){const n=Zw();if(n){for(const e of["pointerdown","pointermove","keydown"])window.addEventListener(e,t=>{const i=performance.now();if(ep(n)){tp(n,e),Ac=i+Kw,Cc(t);return}if(i<Ac){Cc(t);return}e!=="pointermove"&&i-Qf>1e3&&(Qf=i,tp(n,e))},{capture:!0,passive:!1});for(const e of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(e,t=>{(performance.now()<Ac||ep(n))&&Cc(t)},{capture:!0,passive:!1})}}Ad();nl();const Rc=[62,50],Co=document.getElementById("app");$n&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const e=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));$n&&e&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${e}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function Pc(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),e=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),e}function jw(n,e){const t=new URL(location.href);t.searchParams.set("mode",n),e&&t.searchParams.set("room",e),location.href=t.toString()}function Qw(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function _r(n,e){console.error(e),Co.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(e?.message||e)))),String(e?.message||e)}async function eE(){let n,e;try{e=await qu(),n=Yu(structuredClone(e))}catch(S){_r("Could not open this home",S);return}tw(n.theme);const t=fm(n);z0(n);const i=[...n.lights,...n.acs].some(In);if(!t.restored&&!i){const S=n.scenes.find(I=>I.id==="cozy")||n.scenes[1]||n.scenes[0];S&&t.applyScene(S.id),n.acs[0]&&t.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=Nw(Co,n,t,{onFocus:S=>s?.focus(S),onSunMode:()=>f(),onMenu:(S,I)=>{if(I!=="escape"){if(I!=="agent")if(I==="scan")jw("scan",o.room!=="all"?o.room:null);else if(I==="kiosk"){const{on:R,ok:j}=rw();o.setKioskIcon(R),o.toast(j?R?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else I==="layout"?o.openSheet({kind:"display"}):Qw()}}});try{let S=function(R){if(R.kind==="ac"||R.kind==="group"){o.openSheet({kind:R.kind,id:R.id});return}const j=t.lightCfg.get(R.id);if(j.dumb||j.plate&&!In(j)){I(R);return}o.openSheet({kind:"light",id:R.id})},I=function(R){if(R)if(R.kind==="light"){const j=t.lightCfg.get(R.id);if(["leak","gas","co2"].includes(j.type)){o.safetyTap(j);return}if(["valve","siren"].includes(j.type)){o.confirmPower(j,!t.state.lights[j.id]?.on,()=>{t.toggleLight(j.id)});return}if(!n.explainSwitches&&(j.dumb||j.plate&&!In(j))){const ae=j.dumb&&j.poweredBy?t.lightCfg.get(j.poweredBy):null,he=ae?ae.id:R.id;o.confirmPower(t.lightCfg.get(he),!t.state.lights[he]?.on,()=>{t.toggleLight(he);for(const Me of n.lights)Me.poweredBy===he&&s.highlight(Me.id,2)});return}if(j.dumb){const ae=j.poweredBy&&t.lightCfg.get(j.poweredBy);ae&&s.highlight(ae.id),o.toast(ae?`${j.name} is powered by ${ae.name}${In(ae)?"":" (a plain switch)"}`:`${j.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(j.plate&&!In(j)){s.highlight(j.id,2);const ae=n.lights.filter(he=>he.poweredBy===j.id).map(he=>he.name);o.toast(`${j.name} is a plain switch${ae.length?` for ${ae.join(", ")}`:""}`);for(const he of n.lights)he.poweredBy===j.id&&s.highlight(he.id,2);return}o.confirmPower(j,!t.state.lights[R.id].on,()=>{t.toggleLight(R.id);for(const ae of n.lights)ae.poweredBy===R.id&&s.highlight(ae.id,2)})}else R.kind==="ac"?o.openSheet(R):R.kind==="room"&&o.selectRoom(R.id)};s=a0(o.canvas,n,t,{background:Ou().bg,level:tE(n),onLevel(R){o.levelShown(R);try{localStorage.setItem(S0(n),R)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:R=>{if(os.low||os.source==="pinned"||r0())return;const j=Lu(Pu.low);s?.setGraphics({...j}),nl(),o.toast(`Switched to Low power for smooth motion on this device (${R} fps). Display settings change it back.`)},onPick:R=>I(R),onAmbiguous:(R,j,ae)=>o.choose(R,j,he=>ae==="hold"?S(he):I(he),{onHover:he=>{he?.kind==="light"&&s.highlight(he.id,1.2)}}),onHold:R=>S(R)})}catch(S){_r("3D view failed to start",S);return}o.attach(s),aw(),K0(n,(S,I)=>s.setPresence(S,I));let r=new Map;BM(n,{sources(S){o.setTimerSources(S);const I=new Map;for(const[R,j]of S)I.set(j.entity,[...I.get(j.entity)||[],R]);r=new Map;for(const R of I.values()){const j=R.filter(ae=>!n.lights.find(he=>he.id===ae)?.plate);for(const ae of j.length?j:R)r.set(ae,!0)}},tick(S){o.setTimers(S),s.setTimers(new Map([...S].filter(([I])=>r.has(I))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",u={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let c="auto";try{const S=localStorage.getItem(l);(S==="day"||S==="night")&&(c=S)}catch{}let h=null;function d(){a||(s.setSun(c==="auto"?h:u[c]),o.setSunMode(c))}function f(){c={auto:"day",day:"night",night:"auto"}[c];try{c==="auto"?localStorage.removeItem(l):localStorage.setItem(l,c)}catch{}d()}if(QS(S=>{s?.setBackground?.(S.bg),o.themeChanged?.()}),(n.showWeather!==!1||n.weatherFx!==!1)&&Y0(S=>{o.setWeather(S),n.weatherFx!==!1&&s.setWeather(S&&!S.stale?S:null)},{entity:n.weather||null}),a){const[S,I]=a.split(",").map(Number);s.setSun({azimuth:S,elevation:I})}else q0(S=>{h=S,c==="auto"&&s.setSun(S)}),d();const m=$0(n).map((S,I)=>({...S,color:tl[I%tl.length]}));m.length&&(s.setGroups(m),o.setGroups(m,{toggle:(S,I)=>X0(S.id,I).catch(R=>o.toast(`${S.name}: ${R.message||R}`)),show:(S,I)=>s.showGroup(S.id,I)}));const _=document.documentElement,[p,g,E,P]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let M=window.__HOUSE_BOOT__?.fold||(P?{x:p,y:g,width:E,height:P}:null),C=null,L=innerWidth>=600;function H(){if(!$n)return;const S=Xw(innerWidth,innerHeight,M,i0()),I=innerWidth>=600;if(C&&I&&!L&&s.intro(),L=I,qw(C,S))return;const R=C&&C.kind!==S.kind;C=S,_.classList.toggle("split",S.kind==="split"),_.classList.toggle("table",S.kind==="table");for(const[j,ae]of[["--split-start",S.start],["--split-end",S.end]])ae==null?_.style.removeProperty(j):_.style.setProperty(j,`${Math.round(ae)}px`);R&&(o.relayout(),V())}oi.setFold=S=>{M=S||null,H()},window.addEventListener("house3d:layout",H),window.addEventListener("resize",H),H();const w=n.levels.length>1?44:0,y=n.hideRoomList===!0;_.classList.toggle("no-list",y);const b=n.scenesDock;_.dataset.dock=b;let B=0;function k(){let S=0;try{const I=window.frameElement;if(I){const R=window.parent.visualViewport?.height||window.parent.innerHeight;S=Math.max(0,Math.min(innerHeight*.5,Math.round(I.getBoundingClientRect().bottom-R)))}}catch{}S!==B&&(B=S,document.documentElement.style.setProperty("--frame-cut",`${S}px`),V())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(k)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(k)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(k),{capture:!0,passive:!0})}catch{}function V(){const S=$n?50+Pc():Rc[0],I=innerWidth<600;y&&I?s.setInsets(Pc()+140,w+86+B):y&&b==="top"?s.setInsets(S+84,w):y&&b==="bottomRight"?s.setInsets(S,w+90):y?s.setInsets(S,w,b==="rail"?84:112):$n?s.setInsets(50+Pc(),(C?.kind==="stack"?36:0)+w):s.setInsets(Rc[0],Rc[1]+w)}V(),k(),setTimeout(k,800),new ResizeObserver(()=>{k(),$n?V():s.resize()}).observe(o.canvas);const W=()=>{s.setRunning(!0),s.intro()},U=()=>{s.setRunning(!1)};if(oi.shown=W,oi.hidden=()=>{U(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},oi.setNotch=S=>o.setNotch(S),$n){let S=null;window.addEventListener("pointerdown",I=>{const R=C?.kind==="split"?C.end:0;S=I.clientX>=R&&I.clientX-R<28?{x:I.clientX,y:I.clientY}:null},!0),window.addEventListener("pointerup",I=>{const R=S&&I.clientX-S.x>56&&Math.abs(I.clientY-S.y)<80;S=null,R&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{S=null},!0)}oi.applyRemote=S=>t.applyRemote(S),t.onSettled=G0,V0(S=>t.applyRemote(S)),oi.adopt=S=>t.adopt(S),oi.share=()=>t.share(),oi.widget=S=>{t.source="Widget";try{for(const I of[].concat(S))Yw(t,n,I)}finally{t.source=null}},oi.openDevice=S=>{t.acCfg.has(S)?o.openSheet({kind:"ac",id:S}):t.lightCfg.has(S)?o.openSheet({kind:"light",id:S}):n.rooms.some(I=>I.id===S)&&(o.closeSheet(),o.selectRoom(S))};const G=Gw({store:t,config:n,raw:e,render:S=>nE(n,t,S),onAction:({client:S,summary:I})=>{I&&o.toast(I,S||"AI")}});oi.agent=async S=>{t.source=S.client||"AI";try{return JSON.stringify(await G.handle(S))}finally{t.source=null}},oi.agentLive=S=>o.setAgentLive(!!S),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,oi.openAtLogin=S=>{},t.onDeviceError=(S,I)=>{const R=t.lightCfg.get(S)?.name||t.acCfg.get(S)?.name||S;o.toast(`${R}: ${I}`)};const T=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?U():T());for(const S of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(S,T,{passive:!0});const O=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");t.acCfg.has(O)?o.openSheet({kind:"ac",id:O}):t.lightCfg.has(O)&&o.openSheet({kind:"light",id:O}),W(),t.summary(),window.__house={store:t,world:s,panel:o,config:n}}const S0=n=>`house.level:${n.name}`;function tE(n){try{return localStorage.getItem(S0(n))}catch{return null}}async function nE(n,e,t){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=a0(i,n,e,{onHover(){},onPick(){}}),o.setInsets(0,0),t&&o.focus({kind:"room",id:t}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}Jw();const Da=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";Da==="editor"?(document.documentElement.classList.add("mode-editor"),Nr(()=>import("./editor-DJZXFWd-.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(Co)).catch(n=>_r("Editor failed to start",n))):Da==="scan"?(document.documentElement.classList.add("mode-scan"),Nr(()=>import("./scan-C7MU61Q8.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(Co)).catch(n=>_r("Scan page failed to start",n))):Da==="agent"?Nr(()=>import("./console-CmXmPAZ4.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(Co)).catch(n=>_r("AI Access failed to start",n)):Da==="island"?(document.documentElement.classList.add("mode-island"),Nr(()=>import("./island-BFvM4Rk9.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(Co)).catch(n=>console.error(n))):eE();export{tw as A,Ou as B,qe as C,fm as D,Ha as E,Qa as F,iE as L,Bn as M,os as Q,Gd as R,sE as S,Zs as T,j0 as W,cm as a,rE as b,ap as c,qu as d,Xu as e,$n as f,Xt as g,v as h,Se as i,In as j,a0 as k,am as l,DM as m,Yu as n,em as o,zn as p,oi as q,tm as r,rm as s,aE as t,lE as u,b2 as v,S2 as w,rr as x,Nc as y,oE as z};

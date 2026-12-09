const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-DFyR1oXB.js","./editor-BJSQDGUr.css","./scan-BpMx6Mqi.js","./scan-DrPONqNR.css","./console-CFNiyZER.js","./console-keppEKOa.css","./island-CRgWpH0Z.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const V0="modulepreload",W0=function(n,t){return new URL(n,t).href},Xd={},$r=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=r(e.map(c=>{if(c=W0(c,i),c in Xd)return;Xd[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const p=a[_];if(p.href===c&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":V0,h||(m.as="script"),m.crossOrigin="",m.href=c,u&&m.setAttribute("nonce",u),document.head.appendChild(m),h)return new Promise((_,p)=>{m.addEventListener("load",_),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},ed="homeassistant";function Ge(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Va=(n,t,e)=>Math.min(e,Math.max(t,n)),$0=(n,t,e)=>"#"+[n,t,e].map(i=>Math.round(Va(i,0,255)).toString(16).padStart(2,"0")).join(""),X0=n=>{const t=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!t)return null;const e=parseInt(t[1],16);return[e>>16&255,e>>8&255,e&255]},vl=n=>!n||n.state==="unavailable"||n.state==="unknown";function gp(n=[]){const t={};for(const[e,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(t[e]=s)}return t}const q0=["auto","low","medium","high","turbo"],Y0={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function vp(n=[]){const t={};for(const[e,i]of Object.entries(Y0)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(t[e]=s)}return t}function K0(n){if(vl(n))return null;const t=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(t.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:Va(s,.05,1)}:{on:!1}}if(n.entity_id?.startsWith("valve."))return{on:["open","opening"].includes(n.state)};if(n.entity_id?.startsWith("sensor.")){const i=Number(n.state);return Number.isFinite(i)?{on:i>=1200,value:i}:null}const e={on:n.state==="on"};return n.state==="on"&&Number.isFinite(t.brightness)&&(e.brightness=Va(t.brightness/255,.05,1)),t.color_mode==="color_temp"&&Number.isFinite(t.color_temp_kelvin)?(e.temp=Va(t.color_temp_kelvin,2200,6500),e.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(t.color_mode)&&Array.isArray(t.rgb_color)&&(e.color=$0(...t.rgb_color)),e}function Z0(n){if(vl(n))return null;const t=n.attributes||{},e=gp(t.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(t.hvac_action==="idle"||t.hvac_action==="off");const s=Object.entries(e).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(t.temperature)?i.target=t.temperature:Number.isFinite(t.target_temp_low)&&Number.isFinite(t.target_temp_high)&&(i.target=Math.round((t.target_temp_low+t.target_temp_high)/2)),Number.isFinite(t.current_temperature)&&(i.roomTemp=t.current_temperature);const o=vp(t.fan_modes),r=Object.entries(o).find(([,c])=>c===t.fan_mode)?.[0];r&&(i.fan=r);const a=t.swing_modes||[];t.swing_mode&&a.length&&(i.swing=t.swing_mode==="off"?"off":"swing");const l=t.preset_modes||[];l.includes("sleep")&&(i.sleep=t.preset_mode==="sleep"),l.includes("eco")&&(i.eco=t.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>e[c]),fans:q0.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function J0(n){if(vl(n))return null;const t=Number(n.state);return Number.isFinite(t)?n.attributes?.unit_of_measurement==="°F"?(t-32)*5/9:t:null}const qd="script.light_soft_fade",j0=.6;function Q0([n,t,e]){const i=Math.max(n,t,e)/255,s=Math.min(n,t,e)/255,o=i-s,[r,a,l]=[n/255,t/255,e/255];let u=0;return o>0&&(u=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(u*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function tm(n,t,e,i){const s=t?.attributes||{},o={};if(e)o.hs=Q0(e);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(t?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(t?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:t?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function em(n,t,e,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(d,f={},m=o)=>[m,d,{...r,...f}];if(o==="valve")return typeof t.on!="boolean"?[]:[a(t.on?"open_valve":"close_valve")];if(o==="binary_sensor"||o==="sensor")return[];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player"||o==="siren")return typeof t.on!="boolean"?[]:[a(t.on?"turn_on":"turn_off")];if(o==="cover")return t.on===!1?[a("close_cover")]:Number.isFinite(t.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(t.brightness*100)})]:t.on===!0||Number.isFinite(t.brightness)?[a("open_cover")]:[];if(o==="light"){if(t.on===!1)return[a("turn_off")];const d={};Number.isFinite(t.brightness)&&(d.brightness_pct=Math.round(t.brightness*100)),Number.isFinite(t.temp)&&(d.color_temp_kelvin=Math.round(t.temp));const f=X0(t.color);if(f&&(d.rgb_color=f),!Object.keys(d).length&&t.on!==!0)return[];const m=Object.keys(d).length&&s?.[qd]?tm(t,i,f,e):null;return m?[["script","turn_on",{entity_id:qd,variables:{lights:n,to:m,seconds:j0}}]]:[a("turn_on",d)]}if(o!=="climate")return[];const l=i?.attributes||{},u=gp(l.hvac_modes),c=vp(l.fan_modes),h=[];if(t.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(t.on===!0||t.mode){const d=!i||i.state==="off",f=Number.isFinite(e?.roomTemp)&&Number.isFinite(e?.target)&&e.roomTemp<e.target?"heat":"cool",m=t.mode||(d?f:e?.mode)||f,_=u[m]||Object.values(u)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(t.target)&&h.push(a("set_temperature",{temperature:t.target})),t.fan&&c[t.fan]&&h.push(a("set_fan_mode",{fan_mode:c[t.fan]})),t.swing&&h.push(a("set_swing_mode",{swing_mode:t.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof t[d]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:t[d]?d:"none"}));return h}const vr=new Map;function nm(n){vr.clear();const t=e=>e?.service===ed&&e.id?e.id:null;for(const e of n.lights)t(e.link)&&vr.set(e.id,{kind:"light",entity:e.link.id});for(const e of n.acs)(t(e.link)||t(e.sensor))&&vr.set(e.id,{kind:"ac",entity:t(e.link),sensor:t(e.sensor)})}async function im({id:n,patch:t,state:e}){const i=vr.get(n),s=Ge();if(!i?.entity||!s)return;const o=em(i.entity,t,e,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:u,...c}=l;await s.callService(r,a,c,{entity_id:u})}}const _p=new Set,sm=n=>{_p.add(n)};function om(n,{interval:t=250}={}){const e=new Map;let i=!0;const s=()=>{const r=Ge();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of vr){const h=c.entity?r.states[c.entity]:null,d=c.sensor?r.states[c.sensor]:null,f=e.get(u);if(_p.delete(u)||i||!f||f.s!==h||f.t!==d)if(e.set(u,{s:h,t:d}),c.kind==="light"){const p=K0(h);p&&(a.lights[u]=p,l=!0)}else{const p=h?Z0(h):null,g=p?{...p.ac}:{},S=J0(d);S!=null&&(g.roomTemp=S),Object.keys(g).length&&(a.acs[u]=g,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,t);return()=>clearInterval(o)}function rm(){const n=Ge();if(!n)return[];const t=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},e=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:ed,id:i,name:a.friendly_name||i,room:t(i),online:!vl(s)};if(r==="light"){const u=a.supported_color_modes||[],c=[];u.some(h=>h!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&c.push("color"),e.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))e.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const u=a.supported_features&4?["brightness"]:[];e.push({...l,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else r==="media_player"?e.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="valve"||r==="siren"?e.push({...l,kind:"light",capabilities:[],detail:r==="valve"?`valve · ${a.device_class||"open/close"}`:"siren"}):r==="binary_sensor"&&["moisture","gas","smoke","carbon_monoxide","safety","problem"].includes(a.device_class)?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class} sensor`}):r==="sensor"&&(a.device_class==="carbon_dioxide"||/ppm/i.test(a.unit_of_measurement||""))?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class||"air"} sensor · ${a.unit_of_measurement||""}`}):r==="climate"?e.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&e.push({...l,kind:"sensor",detail:"temperature sensor"})}return e.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const zc="house3d-data";async function xp(){const n=Ge();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:zc}))?.house3d_plan||null}catch{return null}}async function Hc(n){const t=Ge();if(!t?.callWS)throw new Error("Open this page from Home Assistant to save");if(!t.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let e=null;try{e=(await t.callWS({type:"lovelace/config",url_path:zc}))?.house3d_plan||null}catch{}await t.callWS({type:"lovelace/config/save",url_path:zc,config:{views:[],house3d_plan:n,house3d_plan_prev:e,saved:new Date().toISOString(),by:t.user?.name||null}})}function am(n){const t=Ge();if(!t)return[];const e=new Map;for(const o of n.lights)o.link?.service===ed&&o.link.id&&e.set(o.link.id,[...e.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=t.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(t.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>e.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function lm(n,t){const e=Ge();if(!e)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await e.callService(i,t?"turn_on":"turn_off",{},{entity_id:n})}function cm(n,{interval:t=5e3}={}){let e=null;const i=()=>{const o=Ge()?.states?.["sun.sun"];!o||o===e||(e=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,t);return()=>clearInterval(s)}function Yd(){const n=Ge()?.config||{},t=(n.location_name||"").trim();if(t&&!/^(home|my home|house)$/i.test(t))return t;const e=n.time_zone||"";return e.includes("/")?e.split("/").pop().replace(/_/g," "):""}function um(n,{entity:t=null,interval:e=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const d=Ge()?.states||{};return t&&d[t]?t:Object.keys(d).find(f=>f.startsWith("weather."))||null},l=()=>{const d=r&&Ge()?.states?.[r];if(!d){n(null);return}if(d.state==="unavailable"||d.state==="unknown"){let _=null;try{_=JSON.parse(localStorage.getItem("house3d.lastWeather")||"null")}catch{}n(_&&Date.now()-_.at<12*36e5?{..._,stale:!0,city:Yd()}:null);return}const f=d.attributes||{},m={entity:r,condition:d.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:Yd()};try{localStorage.setItem("house3d.lastWeather",JSON.stringify({...m,at:Date.now()}))}catch{}n(m)},u=async()=>{const d=Ge()?.connection;if(!(!d||!r||o))try{o=await d.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},c=()=>{const d=a();if(d!==r){r=d;try{o?.()}catch{}o=null,s=null,u()}const f=r&&Ge()?.states?.[r];f!==i&&(i=f,l())};c();const h=setInterval(c,e);return()=>{clearInterval(h);try{o?.()}catch{}}}const en=n=>Ge()?.states?.[n]||null;function Kd(n){const t=Ge();return t?.devices?.[t?.entities?.[n]?.device_id]?.model||""}async function Xr(n,t,e={}){const i=Ge();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",t,e,{entity_id:n})}async function ps(n,t,e={},i=null){const s=Ge();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,t,e,i?{entity_id:i}:void 0)}function dm(n,t,{interval:e=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=Ge()?.states;if(l)for(const u of i){const c=l[u.distance];let h=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?h/=100:d==="mm"?h/=1e3:d==="ft"&&(h*=.3048);const f={present:o(l[u.presence]),moving:o(l[u.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[u.inBed])},m=JSON.stringify(f);s.get(u.id)!==m&&(s.set(u.id,m),t(u.id,f))}};r();const a=setInterval(r,e);return()=>clearInterval(a)}const Gc=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","leak","gas","co2","valve","siren"],hm=["switch","outlet"],fm=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],IE=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],pm=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter","gas","co2","valve","siren"],mm=["curtain","shutter"],gm=n=>fm.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(t=>t==="color"||t==="temp"),vm=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},Zd=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter","leak","gas","co2","valve","siren"],yp=["leak","gas","co2"],_m=[...yp,"valve","siren"],xm={switch:1.2,outlet:.3},qr={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},ym={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},Mm={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},Jd={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function bm([n,t],e=[],i=null){let s=null;for(const o of e){if(!(o.type in qr)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??Mm[o.type])+.04,a=ym[o.type]+.04,l=(o.rot||0)*Math.PI/180,u=n-o.pos[0],c=t-o.pos[1],h=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(d)>a/2)continue;const f=typeof qr[o.type]=="function"?qr[o.type](o):qr[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function jd([n,t],e,i=[]){const s=(l,u)=>e.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),o=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of e){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,h,d,f,[m,_],p]of u)for(let g=c+.1;g<=h-.1+1e-6;g+=a){const[S,L]=f==="x"?[g,d]:[d,g];if(s(S+m*.06,L+_*.06)||o(S,L))continue;const b=Math.hypot(n-S,t-L);(!r||b<r.d)&&(r={d:b,pos:[Math.round(S*1e3)/1e3,Math.round(L*1e3)/1e3],rot:p})}}return r}const Qd=["north","south","east","west"];class Vc extends Error{}const Wc=Gc,Tr=["tuya","link","sensor"];function Sm(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Nn=n=>!!Sm(n),UE={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},fr=["oak","walnut","tile","stone","marble","carpet","paving","grass"],Qa=.3;function nd(n){const t=Array.isArray(n?.levels)?n.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:"Ground floor"}]}async function id(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await xp();if(i)return i}const t=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",e=await fetch(`./plans/${t}.json`,{cache:"no-cache"});if(!e.ok)throw new Vc(`Plan "${t}" not found (HTTP ${e.status})`);try{return await e.json()}catch(i){throw new Vc(`Plan "${t}" is not valid JSON: ${i.message}`)}}async function NE(){return sd(await id())}function un(n,t){if(!n)throw new Vc(t)}const Yr=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function sd(n){un(n&&typeof n=="object","Plan must be a JSON object"),un(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const t=new Set,e=(x,w)=>{un(typeof x=="string"&&x,`${w} is missing an "id"`),un(!t.has(x),`Duplicate id "${x}"`),t.add(x)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=nd(n).map(x=>{un(!s.has(x.id),`Duplicate floor id "${x.id}"`),s.add(x.id);const w=Number.isFinite(x.wallHeight)&&x.wallHeight>0?x.wallHeight:i,B={id:x.id,name:x.name||x.id,wallHeight:w,elevation:o,wallColor:[x.wallColor,n.wallColor].find(k=>typeof k=="string"&&/^#[0-9a-f]{6}$/i.test(k))||null};return o+=w+Qa,B}),a=r[0].id,l=(x,w)=>x.level==null?a:(un(s.has(x.level),`${w} is on unknown floor "${x.level}"`),x.level),u=[],c=n.rooms.map(x=>{e(x.id,"A room"),un(Array.isArray(x.rect)&&x.rect.length===4&&x.rect.every(Number.isFinite),`Room "${x.id}" needs "rect": [x, z, width, depth]`);const[w,B,k,X]=x.rect;return un(k>0&&X>0,`Room "${x.id}" has an empty rect`),{id:x.id,partOf:x.partOf||null,name:x.name||x.id,x:w,z:B,w:k,d:X,floor:x.floor||"oak",level:l(x,`Room "${x.id}"`),hidden:x.hidden===!0,active:x.active!==!1,showHuman:x.showHuman!==!1,outdoor:x.outdoor===!0}}),h=new Map(c.filter(x=>!x.partOf).map(x=>[x.id,x]));for(const x of c){const w=x.partOf?h.get(x.partOf):x;un(w,`Room "${x.id}" is part of unknown room "${x.partOf}"`),u.push({id:w.id,part:x.id,name:w.name,x:x.x,z:x.z,w:x.w,d:x.d,floor:x.partOf?w.floor:x.floor,level:w.level,active:w.active,outdoor:w.outdoor})}const d=[...h.values()].map(x=>{const w=u.filter(N=>N.id===x.id),B=Math.min(...w.map(N=>N.x)),k=Math.min(...w.map(N=>N.z)),X=Math.max(...w.map(N=>N.x+N.w)),q=Math.max(...w.map(N=>N.z+N.d));return{id:x.id,name:x.name,x:B,z:k,w:X-B,d:q-k,floor:x.floor,level:x.level,hidden:x.hidden,active:x.active,showHuman:x.showHuman}}),f=new Set(d.map(x=>x.id)),m=new Map(c.map(x=>[x.id,x.partOf||x.id])),_=new Map(d.map(x=>[x.id,x.level])),p=(n.openings||[]).map((x,w)=>(un(Yr(x.from)&&Yr(x.to),`Opening #${w+1} needs "from" and "to" points`),un(x.from[0]===x.to[0]||x.from[1]===x.to[1],`Opening #${w+1} must be axis-aligned`),{type:x.type||"door",from:x.from,to:x.to,sill:x.sill??.85,head:x.head??2.1,level:l(x,`Opening #${w+1}`)})),g=(n.lights||[]).map(x=>{const w={...x,room:m.get(x.room)??x.room};return e(w.id,"A light"),un(f.has(w.room),`Light "${w.id}" refers to unknown room "${w.room}"`),un(Gc.includes(w.type),`Light "${w.id}" has unknown type "${w.type}" (use ${Gc.join(", ")})`),un(Yr(w.pos),`Light "${w.id}" needs "pos": [x, z]`),{...w,name:w.name||w.id,rot:w.rot||0,capabilities:w.capabilities||[],level:_.get(w.room),...L(w)}}),S=new Set(g.map(x=>x.id));for(const x of g)un(!x.poweredBy||S.has(x.poweredBy),`"${x.id}" is powered by unknown "${x.poweredBy}"`),un(x.poweredBy!==x.id,`"${x.id}" cannot power itself`);function L(x){const w=hm.includes(x.type),B=!!(x.link?.id||x.tuya?.deviceId),k=mm.includes(x.type),X={plate:w,dumb:!w&&!k&&!B&&(!!x.poweredBy||Zd.includes(x.type)),device:Zd.includes(x.type),poweredBy:x.poweredBy||null};if(w){X.capabilities=[];const q=jd(x.pos,u.filter(N=>N.id===x.room),p);q&&q.d<.6&&(X.pos=q.pos,X.rot=q.rot),X.y=x.y??xm[x.type]}if(pm.includes(x.type)){const q=jd(x.pos,u.filter(N=>N.id===x.room),p);q&&q.d<.6&&(X.pos=q.pos,X.rot=q.rot)}if((X.dumb||X.device)&&!k&&(X.capabilities=[]),k&&(X.cover=!0),x.type==="tv"&&(X.color=x.color||"#7fb0ff"),x.type==="washer"&&(X.color=x.color||"#9cc8ff"),x.type==="dryer"&&(X.color=x.color||"#ffb27a"),x.type==="bike"&&(X.color=x.color||"#5dff9a"),(x.type==="car"||x.type==="evCharger")&&(X.color=x.color||"#4dff9a"),x.type==="leak"&&(X.color="#3fa0ff"),x.type==="gas"&&(X.color="#ff3b2f"),x.type==="valve"&&(X.color=x.medium==="gas"?"#ffd24a":"#4dd2ff"),x.type==="siren"&&(X.color="#ff2020"),_m.includes(x.type)&&(X.safety=x.type),Jd[x.type]&&x.ySnap!==!1){const q=bm(x.pos,n.furniture||[],x.level);q&&(X.surface=q,X.y=Math.round((q.top+Jd[x.type](x))*1e3)/1e3)}return X}const b=(n.acs||[]).map(x=>{const w={...x,room:m.get(x.room)??x.room};e(w.id,"An AC"),un(f.has(w.room),`AC "${w.id}" refers to unknown room "${w.room}"`),un(Yr(w.pos),`AC "${w.id}" needs "pos": [x, z]`),un(Qd.includes(w.wall),`AC "${w.id}" needs "wall": one of ${Qd.join(", ")}`);const B=["thermostat","cassette","ducted","floor"].includes(w.type)?w.type:"ac",k=n.wallHeight??2.6,X={thermostat:1.5,cassette:k,ducted:k,floor:0,ac:2.2}[B];return{...w,name:w.name||w.id,type:B,y:w.y??X,min:w.min??16,max:w.max??30,level:_.get(w.room)}}),A=(n.scenes||[]).map(x=>(un(typeof x.id=="string"&&x.id,'A scene is missing an "id"'),{id:x.id,name:x.name||x.id,icon:x.icon||"sun",lights:x.lights||{},acs:x.acs||{},toggle:x.toggle===!0,routine:x.routine||null})),R=(n.furniture||[]).map((x,w)=>{const B=l(x,`Furniture #${w+1}`),k=r.find(X=>X.id===B).wallHeight;return x.type==="stairs"&&x.height==null?{...x,level:B,height:k+Qa}:{...x,level:B}}),H=x=>({minX:Math.min(...x.map(w=>w.x)),minZ:Math.min(...x.map(w=>w.z)),maxX:Math.max(...x.map(w=>w.x+w.w)),maxZ:Math.max(...x.map(w=>w.z+w.d))}),E=H(d);for(const x of r){const w=d.filter(B=>B.level===x.id);x.bounds=w.length?H(w):E}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,theme:typeof n.theme=="string"?n.theme:null,showWeather:n.showWeather!==!1,weatherFx:n.weatherFx!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:d,roomParts:u,openings:p,furniture:R,lights:g,acs:b,scenes:A,bounds:E,network:Em(n.network)}}const wm=["isp","router","switch","ap","camera","nvr","server","device"];function Em(n){if(!n||!Array.isArray(n.nodes)||!n.nodes.length)return null;const t=new Set,e=n.nodes.filter(s=>s&&s.id&&!t.has(s.id)&&t.add(s.id)).map(s=>({id:String(s.id),name:s.name||s.id,type:wm.includes(s.type)?s.type:"device",parent:s.parent||"internet",ip:s.ip||"",entity:s.entity||null,model:s.model||""}));for(const s of e)s.parent!=="internet"&&!t.has(s.parent)&&(s.parent="internet");const i=s=>typeof s=="string"&&s.includes(".")?s:null;return{provider:n.provider||"",internet:i(n.internet),download:i(n.download),upload:i(n.upload),nodes:e}}const OE=!1,th=new URLSearchParams(location.search),Tm=th.get("platform")||(th.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),$n=Tm==="ios",Mp=()=>!!Ge();function FE(){}function kE(){}const ui=window.house=window.house||{};async function Am(n,t={}){if(n==="command")return im(t);if(n==="services.info")return{homeassistant:{connected:Mp(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:rm(),errors:{}};if(n==="savePlan")return await Hc(t.config),{ok:!0};throw new Error("Not available in Home Assistant")}const eh="house-control:state:v1",bp=["cool","heat","dry","fan","auto"],Sp=["auto","low","medium","high","turbo"],Cm=["swing","l1","l2","l3","l4","l5","off"],Il=(n,t,e)=>Math.min(e,Math.max(t,n));function Rm(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const wp=n=>!n.plate&&!n.dumb&&!n.device,Ul=n=>wp(n)&&!n.critical;function Pm(n,t){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(t-2,27),idle:!1}}function Lm(n){const t=new Set,e=new Map(n.lights.map(N=>[N.id,N])),i=new Map(n.acs.map(N=>[N.id,N])),s={lights:{},acs:{},scene:null};for(const N of n.lights)s.lights[N.id]=Rm(N);for(const N of n.acs)s.acs[N.id]=Pm(N,n.outdoorTemp);const o={};let r=!1;try{const N=JSON.parse(localStorage.getItem(eh)||"null");for(const z of n.lights)z.type==="valve"&&!(N?.lights||{})[z.id]&&(s.lights[z.id].on=!0);if(N&&N.home===n.name){for(const[z,T]of Object.entries(N.lights||{}))s.lights[z]&&Object.assign(s.lights[z],T);for(const[z,T]of Object.entries(N.acs||{}))s.acs[z]&&Object.assign(s.acs[z],T);for(const[z,T]of Object.entries(N.features||{}))s.acs[z]&&(o[z]=T);s.scene=N.scene||null,r=!0}}catch{}for(const N of n.lights)gm(N)&&Object.assign(s.lights[N.id],vm(N));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(eh,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const u=n.lights.filter(N=>N.dumb&&N.poweredBy);function c(){for(const N of u)s.lights[N.id].on=!!s.lights[N.poweredBy]?.on}function h(N){c();for(const z of t)z(N);N.type!=="tick"&&(l(),X(),N.adopted||(s.lights,s.acs,s.scene,N.source??q.source,void 0))}const d={light:300,ac:900},f=new Map,m={light:2500,ac:6e3},_=new Map,p=N=>typeof N=="string"&&/^#[0-9a-f]{6}$/i.test(N)?[1,3,5].map(z=>parseInt(N.slice(z,z+2),16)):null,g=(N,z,T)=>{if(N===z)return!0;if(typeof N=="number"&&typeof z=="number")return Math.abs(N-z)<(T==="temp"?60:T==="target"?.5:.015);const O=p(N),M=p(z);return!!(O&&M&&O.every((D,P)=>Math.abs(D-M[P])<=8))};function S(N,z){const T=_.get(N)||{want:{},timer:0};Object.assign(T.want,z),clearTimeout(T.timer),T.timer=0,_.set(N,T)}function L(N,z){const T=_.get(z);T&&(clearTimeout(T.timer),T.timer=setTimeout(()=>{_.get(z)===T&&_.delete(z),q.onSettled?.(z)},m[N]))}function b(N,z){const T=_.get(N);if(!T)return z;const O={};for(const[M,D]of Object.entries(z))M in T.want?g(D,T.want[M],M)&&(delete T.want[M],O[M]=D):O[M]=D;return O}function A(N,z,T){if(!Mp())return Promise.resolve();const O=N==="light"?s.lights[z]:s.acs[z],M=Am("command",{id:z,patch:T,state:{...O}});return Promise.race([M,new Promise(D=>setTimeout(D,2e4))])}function R(N,z,T,O){const M=f.get(z);if(M){M.pending={...M.pending,...T},M.before={...O,...M.before};return}const D={pending:null,before:null};f.set(z,D),H(N,z,T,O,D)}function H(N,z,T,O,M){const D=performance.now();A(N,z,T).catch(P=>E(N,z,T,O,M,P)).then(()=>setTimeout(()=>{if(!M.pending){f.delete(z),L(N,z);return}const[P,J]=[M.pending,M.before];M.pending=M.before=null,H(N,z,P,J,M)},Math.max(0,d[N]-(performance.now()-D))))}function E(N,z,T,O,M,D){const P=N==="light"?s.lights[z]:s.acs[z];let J=!1;for(const et of D.detail?.failed||Object.keys(T))if(et in T){if(M.pending&&et in M.pending){M.before[et]=O[et];continue}P[et]===T[et]&&(P[et]=O[et],J=!0)}J&&h({type:N,id:z,reverted:!0}),q.onDeviceError?.(z,D.message)}function x(N,z){const T=e.get(N).capabilities,O={};return"on"in z&&(O.on=!!z.on),"brightness"in z&&T.includes("brightness")&&(O.brightness=Il(z.brightness,.05,1)),"temp"in z&&T.includes("temp")&&(O.temp=Il(z.temp,2200,6500),O.color=null),"color"in z&&T.includes("color")&&(O.color=z.color),"value"in z&&(O.value=Number.isFinite(z.value)?z.value:null),O}function w(N,z,{remote:T=!1}={}){const O=s.lights[N];if(!O)return!1;const M=x(N,z),D=Object.fromEntries(Object.entries(M).filter(([J,et])=>O[J]!==et));if(!T&&e.get(N).tuya?.sceneSwitch&&"on"in M&&(D.on=M.on),!Object.keys(D).length)return!1;const P=Object.fromEntries(Object.keys(D).map(J=>[J,O[J]]));return Object.assign(O,M),T||(S(N,D),R("light",N,D,P)),!0}function B(N,z,{remote:T=!1}={}){const O=s.acs[N],M=i.get(N);if(!O)return!1;const D={...z};"target"in D&&(D.target=Il(Math.round(D.target),M.min,M.max)),!T&&D.on===!0&&!O.on&&(D.idle=!1);const P=Object.fromEntries(Object.entries(D).filter(([Rt,Y])=>O[Rt]!==Y));if(!Object.keys(P).length)return!1;const J=Object.fromEntries(Object.keys(P).map(Rt=>[Rt,O[Rt]]));Object.assign(O,D);const{roomTemp:et,idle:lt,...yt}=P;return!T&&Object.keys(yt).length&&(S(N,yt),R("ac",N,yt,J)),!0}function k(N,z="lights"){const T=N[z]||{},O=Object.keys(z==="lights"?s.lights:s.acs),M=D=>z==="lights"?Ul(e.get(D))?T["*"]?.on:void 0:i.get(D)?.critical?void 0:T["*"]?.on;return O.filter(D=>(T[D]?.on??M(D))===!0)}function X(){const N=Object.entries(s.lights).filter(([T])=>wp(e.get(T))).map(([,T])=>T),z=Object.entries(s.acs).filter(([,T])=>T.on);return{lightsOn:N.filter(T=>T.on).length,lightsTotal:N.length,acOn:z.length,acTarget:z.length?z[0][1].target:null,acMode:z.length?z[0][1].mode:null}}const q={state:s,config:n,restored:r,lightCfg:e,acCfg:i,summary:X,onDeviceError:null,source:null,acFeatures(N){return o[N]||{modes:bp,fans:Sp,sleep:!0,eco:!0,swing:!0}},on(N){return t.add(N),()=>t.delete(N)},setLight(N,z){const T=e.get(N);if(T?.dumb&&T.poweredBy){"on"in z&&q.setLight(T.poweredBy,{on:z.on});return}if(T?.circuit&&!z.solo){let O=!1;const M={};for(const D of["on","brightness"])D in z&&(M[D]=z[D]);for(const D of e.values())D.circuit!==T.circuit||D.dumb||(O=w(D.id,D.id===N?z:M)||O);O&&(s.scene=null,h({type:"bulk"}));return}w(N,z)&&(s.scene=null,h({type:"light",id:N}))},toggleLight(N){q.setLight(N,{on:!s.lights[N].on})},setAllLights(N){let z=!1;for(const T of Object.keys(s.lights))Ul(e.get(T))&&(z=w(T,{on:N})||z);z&&(s.scene=null,h({type:"bulk"}))},setAC(N,z){B(N,z)&&h({type:"ac",id:N})},sceneActive(N){const z=n.scenes.find(T=>T.id===N);return z?.toggle?k(z).some(T=>s.lights[T]?.on):s.scene===N},applyScene(N){const z=n.scenes.find(T=>T.id===N);if(z){if(z.toggle&&q.sceneActive(N)){for(const T of k(z))w(T,{on:!1});for(const T of k(z,"acs"))B(T,{on:!1});s.scene===N&&(s.scene=null),h({type:"bulk"});return}for(const T of Object.keys(s.lights)){if(e.get(T).dumb)continue;const O={...Ul(e.get(T))?z.lights["*"]||{}:{},...z.lights[T]||{}};!("color"in O)&&"temp"in O&&(O.color=null),w(T,O)}for(const T of Object.keys(s.acs)){const O={...i.get(T).critical?{}:z.acs["*"]||{},...z.acs[T]||{}};Object.keys(O).length&&B(T,O)}s.scene=N,h({type:"bulk",scene:N})}},share(){s.lights,s.acs,s.scene},adopt(N){let z=!1;for(const[O,M]of Object.entries(N.lights||{}))z=w(O,M,{remote:!0})||z;for(const[O,M]of Object.entries(N.acs||{}))z=B(O,M,{remote:!0})||z;const T=N.scene??null;T!==s.scene&&(s.scene=T,z=!0),z&&h({type:"bulk",remote:!0,adopted:!0,source:N.source||null})},applyRemote(N){let z=!1;for(const[T,O]of Object.entries(N.lights||{}))z=w(T,b(T,O),{remote:!0})||z;for(const[T,O]of Object.entries(N.acs||{}))z=B(T,b(T,O),{remote:!0})||z;for(const[T,O]of Object.entries(N.features||{}))!s.acs[T]||JSON.stringify(o[T])===JSON.stringify(O)||(o[T]=O,z=!0);z&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let N=!1;for(const[z,T]of Object.entries(s.acs)){const O=i.get(z);if(O.tuya?.sensorId||O.sensor?.id||O.link?.id)continue;const M=Math.min(n.outdoorTemp-2,27),D=T.on&&T.mode!=="fan"?T.target:M,P=T.on?.2:.1,J=Math.abs(D-T.roomTemp)<=P?D:T.roomTemp+Math.sign(D-T.roomTemp)*P;J!==T.roomTemp&&(T.roomTemp=Math.round(J*10)/10,N=!0)}if(N){for(const z of t)z({type:"tick"});l()}},3e3),q}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const od="186",Dm=0,nh=1,Im=2,_r=1,Um=2,pr=3,$s=0,Yn=1,fi=2,zi=0,xr=1,tl=2,ih=3,sh=4,Nm=5,Co=100,Om=101,Fm=102,km=103,Bm=104,zm=200,Hm=201,Gm=202,Vm=203,Ep=204,Tp=205,Wm=206,$m=207,Xm=208,qm=209,Ym=210,Km=211,Zm=212,Jm=213,jm=214,$c=0,Xc=1,qc=2,Ar=3,Yc=4,Kc=5,Zc=6,Jc=7,Ap=0,Qm=1,tg=2,Hi=0,rd=1,ad=2,ld=3,_l=4,cd=5,ud=6,dd=7,Cp=300,Xs=301,Uo=302,Nl=303,Ol=304,xl=306,Cr=1e3,ns=1001,jc=1002,En=1003,eg=1004,Kr=1005,xn=1006,Fl=1007,Gs=1008,ii=1009,Rp=1010,Pp=1011,Rr=1012,hd=1013,Gi=1014,Fi=1015,Fn=1016,fd=1017,pd=1018,Pr=1020,Lp=35902,Dp=35899,Ip=1021,Up=1022,Ei=1023,as=1026,Vs=1027,Np=1028,md=1029,qs=1030,gd=1031,vd=1033,Wa=33776,$a=33777,Xa=33778,qa=33779,Qc=35840,tu=35841,eu=35842,nu=35843,iu=36196,su=37492,ou=37496,ru=37488,au=37489,el=37490,lu=37491,cu=37808,uu=37809,du=37810,hu=37811,fu=37812,pu=37813,mu=37814,gu=37815,vu=37816,_u=37817,xu=37818,yu=37819,Mu=37820,bu=37821,Su=36492,wu=36494,Eu=36495,Tu=36283,Au=36284,nl=36285,Cu=36286,ng=3200,Ru=0,ig=1,bs="",cn="srgb",il="srgb-linear",sl="linear",We="srgb",kl=7680,sg=519,og=512,rg=513,ag=514,_d=515,lg=516,cg=517,xd=518,ug=519,Op=35044,ol=35048,oh="300 es",ki=2e3,Lr=2001;function dg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hg(){const n=Dr("canvas");return n.style.display="block",n}const rh={};function rl(...n){const t="THREE."+n.shift();console.log(t,...n)}function Fp(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function me(...n){n=Fp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ze(...n){n=Fp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Do(...n){const t=n.join(" ");t in rh||(rh[t]=!0,me(...n))}function fg(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const pg={[$c]:Xc,[qc]:Zc,[Yc]:Jc,[Ar]:Kc,[Xc]:$c,[Zc]:qc,[Jc]:Yc,[Kc]:Ar};class Js{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ah=1234567;const yr=Math.PI/180,No=180/Math.PI;function is(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function Ae(n,t,e){return Math.max(t,Math.min(e,n))}function yd(n,t){return(n%t+t)%t}function mg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function gg(n,t,e){return n!==t?(e-n)/(t-n):0}function Mr(n,t,e){return(1-e)*n+e*t}function vg(n,t,e,i){return Mr(n,t,1-Math.exp(-e*i))}function _g(n,t=1){return t-Math.abs(yd(n,t*2)-t)}function xg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function yg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Mg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function bg(n,t){return n+Math.random()*(t-n)}function Sg(n){return n*(.5-Math.random())}function wg(n){n!==void 0&&(ah=n);let t=ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Eg(n){return n*yr}function Tg(n){return n*No}function Ag(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Cg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pg(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),u=o((t+i)/2),c=r((t+i)/2),h=o((t-i)/2),d=r((t-i)/2),f=o((i-t)/2),m=r((i-t)/2);switch(s){case"XYX":n.set(a*c,l*h,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*f,a*u);break;case"YXY":n.set(l*f,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*f,a*c,a*u);break;default:me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ls={DEG2RAD:yr,RAD2DEG:No,generateUUID:is,clamp:Ae,euclideanModulo:yd,mapLinear:mg,inverseLerp:gg,lerp:Mr,damp:vg,pingpong:_g,smoothstep:xg,smootherstep:yg,randInt:Mg,randFloat:bg,randFloatSpread:Sg,seededRandom:wg,degToRad:Eg,radToDeg:Tg,isPowerOfTwo:Ag,ceilPowerOfTwo:Cg,floorPowerOfTwo:Rg,setQuaternionFromProperEuler:Pg,normalize:Xe,denormalize:wi};class ne{static{ne.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],u=i[s+1],c=i[s+2],h=i[s+3],d=o[r+0],f=o[r+1],m=o[r+2],_=o[r+3];if(h!==_||l!==d||u!==f||c!==m){let p=l*d+u*f+c*m+h*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){const S=Math.acos(p),L=Math.sin(S);g=Math.sin(g*S)/L,a=Math.sin(a*S)/L,l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+_*a}else{l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+_*a;const S=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=S,u*=S,c*=S,h*=S}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],h=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return t[e]=a*m+c*h+l*f-u*d,t[e+1]=l*m+c*d+u*h-a*f,t[e+2]=u*m+c*f+a*d-l*h,t[e+3]=c*m-a*h-l*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),h=a(o/2),d=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"YXZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"ZXY":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"ZYX":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"YZX":this._x=d*c*h+u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h-d*f*m;break;case"XZY":this._x=d*c*h-u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h+d*f*m;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-u)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-u)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=i*c+r*a+s*u-o*l,this._y=s*c+r*l+o*a-i*u,this._z=o*c+r*u+i*l-s*a,this._w=r*c-i*a-s*l-o*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{static{K.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,u=2*(r*s-a*i),c=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*u+r*h-a*c,this.y=i+l*c+a*u-o*h,this.z=s+l*h+o*c-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bl=new K,lh=new Bo;class Me{static{Me.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,u)}set(t,e,i,s,o,r,a,l,u){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],f=i[5],m=i[8],_=s[0],p=s[3],g=s[6],S=s[1],L=s[4],b=s[7],A=s[2],R=s[5],H=s[8];return o[0]=r*_+a*S+l*A,o[3]=r*p+a*L+l*R,o[6]=r*g+a*b+l*H,o[1]=u*_+c*S+h*A,o[4]=u*p+c*L+h*R,o[7]=u*g+c*b+h*H,o[2]=d*_+f*S+m*A,o[5]=d*p+f*L+m*R,o[8]=d*g+f*b+m*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*r*c-e*a*u-i*o*c+i*a*l+s*o*u-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*r-a*u,d=a*l-c*o,f=u*o-r*l,m=e*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*u-c*i)*_,t[2]=(a*i-s*r)*_,t[3]=d*_,t[4]=(c*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-u*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*r+u*a)+r+t,-s*u,s*l,-s*(-u*r+l*a)+a+e,0,0,1),this}scale(t,e){return Do("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(t,e)),this}rotate(t){return Do("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return Do("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zl=new Me,ch=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lg(){const n={enabled:!0,workingColorSpace:il,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===We&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===We&&(s.r=Io(s.r),s.g=Io(s.g),s.b=Io(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?sl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Do("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Do("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[il]:{primaries:t,whitePoint:i,transfer:sl,toXYZ:ch,fromXYZ:uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:We,toXYZ:ch,fromXYZ:uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}const Fe=Lg();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let io;class Dg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{io===void 0&&(io=Dr("canvas")),io.width=t.width,io.height=t.height;const s=io.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=io}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Dr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ss(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ss(e[i]/255)*255):e[i]=ss(e[i]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ig=0;class Md{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Hl(s[r].image)):o.push(Hl(s[r]))}else o=Hl(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Hl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}let Ug=0;const Gl=new K;class Tn extends Js{constructor(t=Tn.DEFAULT_IMAGE,e=Tn.DEFAULT_MAPPING,i=ns,s=ns,o=xn,r=Gs,a=Ei,l=ii,u=Tn.DEFAULT_ANISOTROPY,c=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=is(),this.name="",this.source=new Md(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cr:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cr:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Cp;Tn.DEFAULT_ANISOTROPY=1;class Ke{static{Ke.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const L=(u+1)/2,b=(f+1)/2,A=(g+1)/2,R=(c+d)/4,H=(h+_)/4,E=(m+p)/4;return L>b&&L>A?L<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(L),s=R/i,o=H/i):b>A?b<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),i=R/s,o=E/s):A<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),i=H/o,s=E/o),this.set(i,s,o,e),this}let S=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(h-_)/S,this.z=(d-c)/S,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ng extends Js{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:i.depth},o=new Tn(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Md(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends Ng{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class kp extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Og extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class qe{static{qe.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p)}set(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=u,g[6]=c,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/so.setFromMatrixColumn(t,0).length(),o=1/so.setFromMatrixColumn(t,1).length(),r=1/so.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const d=r*c,f=r*h,m=a*c,_=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=f+m*u,e[5]=d-_*u,e[9]=-a*l,e[2]=_-d*u,e[6]=m+f*u,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,f=l*h,m=u*c,_=u*h;e[0]=d+_*a,e[4]=m*a-f,e[8]=r*u,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,f=l*h,m=u*c,_=u*h;e[0]=d-_*a,e[4]=-r*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*c,e[9]=_-d*a,e[2]=-r*u,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,f=r*h,m=a*c,_=a*h;e[0]=l*c,e[4]=m*u-f,e[8]=d*u+_,e[1]=l*h,e[5]=_*u+d,e[9]=f*u-m,e[2]=-u,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*u,m=a*l,_=a*u;e[0]=l*c,e[4]=_-d*h,e[8]=m*h+f,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-u*c,e[6]=f*h+m,e[10]=d-_*h}else if(t.order==="XZY"){const d=r*l,f=r*u,m=a*l,_=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=d*h+_,e[5]=r*c,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*c,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fg,t,kg)}lookAt(t,e,i){const s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),ms.crossVectors(i,ti),ms.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),ms.crossVectors(i,ti)),ms.normalize(),Zr.crossVectors(ti,ms),s[0]=ms.x,s[4]=Zr.x,s[8]=ti.x,s[1]=ms.y,s[5]=Zr.y,s[9]=ti.y,s[2]=ms.z,s[6]=Zr.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],f=i[13],m=i[2],_=i[6],p=i[10],g=i[14],S=i[3],L=i[7],b=i[11],A=i[15],R=s[0],H=s[4],E=s[8],x=s[12],w=s[1],B=s[5],k=s[9],X=s[13],q=s[2],N=s[6],z=s[10],T=s[14],O=s[3],M=s[7],D=s[11],P=s[15];return o[0]=r*R+a*w+l*q+u*O,o[4]=r*H+a*B+l*N+u*M,o[8]=r*E+a*k+l*z+u*D,o[12]=r*x+a*X+l*T+u*P,o[1]=c*R+h*w+d*q+f*O,o[5]=c*H+h*B+d*N+f*M,o[9]=c*E+h*k+d*z+f*D,o[13]=c*x+h*X+d*T+f*P,o[2]=m*R+_*w+p*q+g*O,o[6]=m*H+_*B+p*N+g*M,o[10]=m*E+_*k+p*z+g*D,o[14]=m*x+_*X+p*T+g*P,o[3]=S*R+L*w+b*q+A*O,o[7]=S*H+L*B+b*N+A*M,o[11]=S*E+L*k+b*z+A*D,o[15]=S*x+L*X+b*T+A*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],S=l*f-u*d,L=a*f-u*h,b=a*d-l*h,A=r*f-u*c,R=r*d-l*c,H=r*h-a*c;return e*(_*S-p*L+g*b)-i*(m*S-p*A+g*R)+s*(m*L-_*A+g*H)-o*(m*b-_*R+p*H)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],u=t[6],c=t[10];return e*(r*c-a*u)-i*(o*c-a*l)+s*(o*u-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],S=e*a-i*r,L=e*l-s*r,b=e*u-o*r,A=i*l-s*a,R=i*u-o*a,H=s*u-o*l,E=c*_-h*m,x=c*p-d*m,w=c*g-f*m,B=h*p-d*_,k=h*g-f*_,X=d*g-f*p,q=S*X-L*k+b*B+A*w-R*x+H*E;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/q;return t[0]=(a*X-l*k+u*B)*N,t[1]=(s*k-i*X-o*B)*N,t[2]=(_*H-p*R+g*A)*N,t[3]=(d*R-h*H-f*A)*N,t[4]=(l*w-r*X-u*x)*N,t[5]=(e*X-s*w+o*x)*N,t[6]=(p*b-m*H-g*L)*N,t[7]=(c*H-d*b+f*L)*N,t[8]=(r*k-a*w+u*E)*N,t[9]=(i*w-e*k-o*E)*N,t[10]=(m*R-_*b+g*S)*N,t[11]=(h*b-c*R-f*S)*N,t[12]=(a*x-r*B-l*E)*N,t[13]=(e*B-i*x+s*E)*N,t[14]=(_*L-m*A-p*S)*N,t[15]=(c*A-h*L+d*S)*N,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,u=o*r,c=o*a;return this.set(u*r+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*r,0,u*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,u=o+o,c=r+r,h=a+a,d=o*u,f=o*c,m=o*h,_=r*c,p=r*h,g=a*h,S=l*u,L=l*c,b=l*h,A=i.x,R=i.y,H=i.z;return s[0]=(1-(_+g))*A,s[1]=(f+b)*A,s[2]=(m-L)*A,s[3]=0,s[4]=(f-b)*R,s[5]=(1-(d+g))*R,s[6]=(p+S)*R,s[7]=0,s[8]=(m+L)*H,s[9]=(p-S)*H,s[10]=(1-(d+_))*H,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=so.set(s[0],s[1],s[2]).length();const a=so.set(s[4],s[5],s[6]).length(),l=so.set(s[8],s[9],s[10]).length();o<0&&(r=-r),xi.copy(this);const u=1/r,c=1/a,h=1/l;return xi.elements[0]*=u,xi.elements[1]*=u,xi.elements[2]*=u,xi.elements[4]*=c,xi.elements[5]*=c,xi.elements[6]*=c,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,e.setFromRotationMatrix(xi),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=ki,l=!1){const u=this.elements,c=2*o/(e-t),h=2*o/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let m,_;if(l)m=o/(r-o),_=r*o/(r-o);else if(a===ki)m=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===Lr)m=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=ki,l=!1){const u=this.elements,c=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let m,_;if(l)m=1/(r-o),_=r/(r-o);else if(a===ki)m=-2/(r-o),_=-(r+o)/(r-o);else if(a===Lr)m=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const so=new K,xi=new qe,Fg=new K(0,0,0),kg=new K(1,1,1),ms=new K,Zr=new K,ti=new K,dh=new qe,hh=new Bo;class Ss{constructor(t=0,e=0,i=0,s=Ss.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hh.setFromEuler(this),this.setFromQuaternion(hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ss.DEFAULT_ORDER="XYZ";let bd=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bg=0;const fh=new K,oo=new Bo,Xi=new qe,Jr=new K,Ko=new K,zg=new K,Hg=new Bo,ph=new K(1,0,0),mh=new K(0,1,0),gh=new K(0,0,1),vh={type:"added"},Gg={type:"removed"},ro={type:"childadded",child:null},Vl={type:"childremoved",child:null};class on extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const t=new K,e=new Ss,i=new Bo,s=new K(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Me}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.multiply(oo),this}rotateOnWorldAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.premultiply(oo),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Jr.copy(t):Jr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ko,Jr,this.up):Xi.lookAt(Jr,Ko,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),oo.setFromRotationMatrix(Xi),this.quaternion.premultiply(oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vh),ro.child=t,this.dispatchEvent(ro),ro.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gg),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vh),ro.child=t,this.dispatchEvent(ro),ro.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,t,zg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,Hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),u=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}on.DEFAULT_UP=new K(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ne extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vg={type:"move"};class Wl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),g=this._getHandJoint(u,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,m=.005;u.inputState.pinching&&d>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},jr={h:0,s:0,l:0};function $l(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Fe.workingColorSpace){if(t=yd(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=$l(r,o,t+1/3),this.g=$l(r,o,t),this.b=$l(r,o,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(o){o!==void 0&&parseFloat(o)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const i=Bp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Io(t.r),this.g=Io(t.g),this.b=Io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Fe.workingToColorSpace(Ln.copy(this),t),Math.round(Ae(Ln.r*255,0,255))*65536+Math.round(Ae(Ln.g*255,0,255))*256+Math.round(Ae(Ln.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(Ln.copy(this),e);const i=Ln.r,s=Ln.g,o=Ln.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,u;const c=(a+r)/2;if(a===r)l=0,u=0;else{const h=r-a;switch(u=c<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=cn){Fe.workingToColorSpace(Ln.copy(this),t);const e=Ln.r,i=Ln.g,s=Ln.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(jr);const i=Mr(gs.h,jr.h,e),s=Mr(gs.s,jr.s,e),o=Mr(gs.l,jr.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new Wt;Wt.NAMES=Bp;class Wg extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ss,this.environmentIntensity=1,this.environmentRotation=new Ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const yi=new K,qi=new K,Xl=new K,Yi=new K,ao=new K,lo=new K,_h=new K,ql=new K,Yl=new K,Kl=new K,Zl=new Ke,Jl=new Ke,jl=new Ke;class pi{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yi.subVectors(t,e),s.cross(yi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){yi.subVectors(s,e),qi.subVectors(i,e),Xl.subVectors(t,e);const r=yi.dot(yi),a=yi.dot(qi),l=yi.dot(Xl),u=qi.dot(qi),c=qi.dot(Xl),h=r*u-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(u*l-a*c)*d,m=(r*c-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Yi.x),l.addScaledVector(r,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Zl.setScalar(0),Jl.setScalar(0),jl.setScalar(0),Zl.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,i),jl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Zl,o.x),r.addScaledVector(Jl,o.y),r.addScaledVector(jl,o.z),r}static isFrontFacing(t,e,i,s){return yi.subVectors(i,e),qi.subVectors(t,e),yi.cross(qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),yi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return pi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return pi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;ao.subVectors(s,i),lo.subVectors(o,i),ql.subVectors(t,i);const l=ao.dot(ql),u=lo.dot(ql);if(l<=0&&u<=0)return e.copy(i);Yl.subVectors(t,s);const c=ao.dot(Yl),h=lo.dot(Yl);if(c>=0&&h<=c)return e.copy(s);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(ao,r);Kl.subVectors(t,o);const f=ao.dot(Kl),m=lo.dot(Kl);if(m>=0&&f<=m)return e.copy(o);const _=f*u-l*m;if(_<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(i).addScaledVector(lo,a);const p=c*m-f*h;if(p<=0&&h-c>=0&&f-m>=0)return _h.subVectors(o,s),a=(h-c)/(h-c+(f-m)),e.copy(s).addScaledVector(_h,a);const g=1/(p+_+d);return r=_*g,a=d*g,e.copy(i).addScaledVector(ao,r).addScaledVector(lo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ai{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Mi):Mi.fromBufferAttribute(o,r),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qr.copy(i.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zo),ta.subVectors(this.max,Zo),co.subVectors(t.a,Zo),uo.subVectors(t.b,Zo),ho.subVectors(t.c,Zo),vs.subVectors(uo,co),_s.subVectors(ho,uo),Ps.subVectors(co,ho);let e=[0,-vs.z,vs.y,0,-_s.z,_s.y,0,-Ps.z,Ps.y,vs.z,0,-vs.x,_s.z,0,-_s.x,Ps.z,0,-Ps.x,-vs.y,vs.x,0,-_s.y,_s.x,0,-Ps.y,Ps.x,0];return!Ql(e,co,uo,ho,ta)||(e=[1,0,0,0,1,0,0,0,1],!Ql(e,co,uo,ho,ta))?!1:(ea.crossVectors(vs,_s),e=[ea.x,ea.y,ea.z],Ql(e,co,uo,ho,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ki=[new K,new K,new K,new K,new K,new K,new K,new K],Mi=new K,Qr=new Ai,co=new K,uo=new K,ho=new K,vs=new K,_s=new K,Ps=new K,Zo=new K,ta=new K,ea=new K,Ls=new K;function Ql(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Ls.fromArray(n,o);const a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),u=e.dot(Ls),c=i.dot(Ls);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const dn=new K,na=new ne;let $g=0;class On extends Js{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Op,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array),o=Xe(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class zp extends On{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Hp extends On{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Oe extends On{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Xg=new Ai,Jo=new K,tc=new K;class js{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Xg.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jo.subVectors(t,this.center);const e=Jo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jo.copy(t.center).add(tc)),this.expandByPoint(Jo.copy(t.center).sub(tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let qg=0;const di=new qe,ec=new on,fo=new K,ei=new Ai,jo=new Ai,_n=new K;class tn extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dg(t)?Hp:zp)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Me().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Oe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];ei.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(ei.min,jo.min),ei.expandByPoint(_n),_n.addVectors(ei.max,jo.max),ei.expandByPoint(_n)):(ei.expandByPoint(jo.min),ei.expandByPoint(jo.max))}ei.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)_n.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(_n));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)_n.fromBufferAttribute(a,u),l&&(fo.fromBufferAttribute(t,u),_n.add(fo)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new On(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new K,l[E]=new K;const u=new K,c=new K,h=new K,d=new ne,f=new ne,m=new ne,_=new K,p=new K;function g(E,x,w){u.fromBufferAttribute(i,E),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,w),d.fromBufferAttribute(o,E),f.fromBufferAttribute(o,x),m.fromBufferAttribute(o,w),c.sub(u),h.sub(u),f.sub(d),m.sub(d);const B=1/(f.x*m.y-m.x*f.y);isFinite(B)&&(_.copy(c).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(B),p.copy(h).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(B),a[E].add(_),a[x].add(_),a[w].add(_),l[E].add(p),l[x].add(p),l[w].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,x=S.length;E<x;++E){const w=S[E],B=w.start,k=w.count;for(let X=B,q=B+k;X<q;X+=3)g(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const L=new K,b=new K,A=new K,R=new K;function H(E){A.fromBufferAttribute(s,E),R.copy(A);const x=a[E];L.copy(x),L.sub(A.multiplyScalar(A.dot(x))).normalize(),b.crossVectors(R,x);const B=b.dot(l[E])<0?-1:1;r.setXYZW(E,L.x,L.y,L.z,B)}for(let E=0,x=S.length;E<x;++E){const w=S[E],B=w.start,k=w.count;for(let X=B,q=B+k;X<q;X+=3)H(t.getX(X+0)),H(t.getX(X+1)),H(t.getX(X+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new K,o=new K,r=new K,a=new K,l=new K,u=new K,c=new K,h=new K;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let g=0;g<c;g++)d[m++]=u[f++]}return new On(d,c,h)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new tn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=t(l,i);e.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const u=i[l];t.data.attributes[l]=u.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(e))}const o=t.morphAttributes;for(const u in o){const c=[],h=o[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,c=r.length;u<c;u++){const h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Op,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const kn=new K;class Bi{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),s=Xe(s,this.array),o=Xe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){rl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new On(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Bi(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){rl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const nc=new K,Yg=new K,Kg=new Me;class Ms{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=nc.subVectors(i,e).cross(Yg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(nc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Kg.getNormalMatrix(t),s=this.coplanarPoint(nc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Zg=0;class Es extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=is(),this.name="",this.type="Material",this.blending=xr,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ep,this.blendDst=Tp,this.blendEquation=Co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kl,this.stencilZFail=kl,this.stencilZPass=kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ms().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Oo extends Es{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let po;const Qo=new K,mo=new K,go=new K,vo=new ne,tr=new ne,Vp=new qe,ia=new K,er=new K,sa=new K,xh=new ne,ic=new ne,yh=new ne;class Ir extends on{constructor(t=new Oo){if(super(),this.isSprite=!0,this.type="Sprite",po===void 0){po=new tn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gp(e,5);po.setIndex([0,1,2,0,2,3]),po.setAttribute("position",new Bi(i,3,0,!1)),po.setAttribute("uv",new Bi(i,2,3,!1))}this.geometry=po,this.material=t,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mo.setFromMatrixScale(this.matrixWorld),Vp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),go.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mo.multiplyScalar(-go.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;oa(ia.set(-.5,-.5,0),go,r,mo,s,o),oa(er.set(.5,-.5,0),go,r,mo,s,o),oa(sa.set(.5,.5,0),go,r,mo,s,o),xh.set(0,0),ic.set(1,0),yh.set(1,1);let a=t.ray.intersectTriangle(ia,er,sa,!1,Qo);if(a===null&&(oa(er.set(-.5,.5,0),go,r,mo,s,o),ic.set(0,1),a=t.ray.intersectTriangle(ia,sa,er,!1,Qo),a===null))return;const l=t.ray.origin.distanceTo(Qo);l<t.near||l>t.far||e.push({distance:l,point:Qo.clone(),uv:pi.getInterpolation(Qo,ia,er,sa,xh,ic,yh,new ne),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function oa(n,t,e,i,s,o){vo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(tr.x=o*vo.x-s*vo.y,tr.y=s*vo.x+o*vo.y):tr.copy(vo),n.copy(t),n.x+=tr.x,n.y+=tr.y,n.applyMatrix4(Vp)}const Zi=new K,sc=new K,ra=new K,aa=new K;class yl{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sc.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),aa.copy(this.origin).sub(sc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ra),a=aa.dot(this.direction),l=-aa.dot(ra),u=aa.lengthSq(),c=Math.abs(1-r*r);let h,d,f,m;if(c>0)if(h=r*l-a,d=r*a-l,m=o*c,h>=0)if(d>=-m)if(d<=m){const _=1/c;h*=_,d*=_,f=h*(h+r*d+2*a)+d*(r*h+d+2*l)+u}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+u):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sc).addScaledVector(ra,d),f}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);const i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(i=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),c>=0?(o=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(o=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=t.x-r.x,d=t.y-r.y,f=t.z-r.z,m=e.x-r.x,_=e.y-r.y,p=e.z-r.z,g=i.x-r.x,S=i.y-r.y,L=i.z-r.z,b=Math.abs(l),A=Math.abs(u),R=Math.abs(c);let H,E,x,w,B,k,X,q,N,z,T,O;if(b>=A&&b>=R?(x=l,k=h,N=m,O=g,l>=0?(H=u,E=c,w=d,B=f,X=_,q=p,z=S,T=L):(H=c,E=u,w=f,B=d,X=p,q=_,z=L,T=S)):A>=R?(x=u,k=d,N=_,O=S,u>=0?(H=c,E=l,w=f,B=h,X=p,q=m,z=L,T=g):(H=l,E=c,w=h,B=f,X=m,q=p,z=g,T=L)):(x=c,k=f,N=p,O=L,c>=0?(H=l,E=u,w=h,B=d,X=m,q=_,z=g,T=S):(H=u,E=l,w=d,B=h,X=_,q=m,z=S,T=g)),x===0)return null;const M=H/x,D=E/x,P=1/x,J=w-M*k,et=B-D*k,lt=X-M*N,yt=q-D*N,Rt=z-M*O,Y=T-D*O,Q=Rt*yt-Y*lt,Tt=J*Y-et*Rt,Vt=lt*et-yt*J;if(s){if(Q<0||Tt<0||Vt<0)return null}else if((Q<0||Tt<0||Vt<0)&&(Q>0||Tt>0||Vt>0))return null;const Ct=Q+Tt+Vt;if(Ct===0)return null;const re=P*(Q*k+Tt*N+Vt*O);return(Ct>0?re<0:re>0)?null:this.at(re/Ct,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class si extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.combine=Ap,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Mh=new qe,Ds=new yl,la=new js,bh=new K,ca=new K,ua=new K,da=new K,oc=new K,ha=new K,Sh=new K,fa=new K;class ie extends on{constructor(t=new tn,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){ha.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const c=a[l],h=o[l];c!==0&&(oc.fromBufferAttribute(h,t),r?ha.addScaledVector(oc,c):ha.addScaledVector(oc.sub(e),c))}e.add(ha)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(o),Ds.copy(t.ray).recast(t.near),!(la.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(la,bh)===null||Ds.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Mh.copy(o).invert(),Ds.copy(t.ray).applyMatrix4(Mh),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,c=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=r[p.materialIndex],S=Math.max(p.start,f.start),L=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,A=L;b<A;b+=3){const R=a.getX(b),H=a.getX(b+1),E=a.getX(b+2);s=pa(this,g,t,i,u,c,h,R,H,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const S=a.getX(p),L=a.getX(p+1),b=a.getX(p+2);s=pa(this,r,t,i,u,c,h,S,L,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=r[p.materialIndex],S=Math.max(p.start,f.start),L=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,A=L;b<A;b+=3){const R=b,H=b+1,E=b+2;s=pa(this,g,t,i,u,c,h,R,H,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const S=p,L=p+1,b=p+2;s=pa(this,r,t,i,u,c,h,S,L,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Jg(n,t,e,i,s,o,r,a){let l;if(t.side===Yn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===$s,a),l===null)return null;fa.copy(a),fa.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(fa);return u<e.near||u>e.far?null:{distance:u,point:fa.clone(),object:n}}function pa(n,t,e,i,s,o,r,a,l,u){n.getVertexPosition(a,ca),n.getVertexPosition(l,ua),n.getVertexPosition(u,da);const c=Jg(n,t,e,i,ca,ua,da,Sh);if(c){const h=new K;pi.getBarycoord(Sh,ca,ua,da,h),s&&(c.uv=pi.getInterpolatedAttribute(s,a,l,u,h,new ne)),o&&(c.uv1=pi.getInterpolatedAttribute(o,a,l,u,h,new ne)),r&&(c.normal=pi.getInterpolatedAttribute(r,a,l,u,h,new K),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new K,materialIndex:0};pi.getNormal(ca,ua,da,d.normal),c.face=d,c.barycoord=h}return c}class jg extends Tn{constructor(t=null,e=1,i=1,s,o,r,a,l,u=En,c=En,h,d){super(null,r,a,l,u,c,s,o,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Is=new js,Qg=new ne(.5,.5),ma=new K;class Sd{constructor(t=new Ms,e=new Ms,i=new Ms,s=new Ms,o=new Ms,r=new Ms){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],u=o[3],c=o[4],h=o[5],d=o[6],f=o[7],m=o[8],_=o[9],p=o[10],g=o[11],S=o[12],L=o[13],b=o[14],A=o[15];if(s[0].setComponents(u-r,f-c,g-m,A-S).normalize(),s[1].setComponents(u+r,f+c,g+m,A+S).normalize(),s[2].setComponents(u+a,f+h,g+_,A+L).normalize(),s[3].setComponents(u-a,f-h,g-_,A-L).normalize(),i)s[4].setComponents(l,d,p,b).normalize(),s[5].setComponents(u-l,f-d,g-p,A-b).normalize();else if(s[4].setComponents(u-l,f-d,g-p,A-b).normalize(),e===ki)s[5].setComponents(u+l,f+d,g+p,A+b).normalize();else if(e===Lr)s[5].setComponents(l,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);const e=Qg.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wp extends Es{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const al=new K,ll=new K,wh=new qe,nr=new yl,ga=new js,rc=new K,Eh=new K;class tv extends on{constructor(t=new tn,e=new Wp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)al.fromBufferAttribute(e,s-1),ll.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=al.distanceTo(ll);t.setAttribute("lineDistance",new Oe(i,1))}else me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=o,t.ray.intersectsSphere(ga)===!1)return;wh.copy(s).invert(),nr.copy(t.ray).applyMatrix4(wh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=u){const g=c.getX(_),S=c.getX(_+1),L=va(this,t,nr,l,g,S,_);L&&e.push(L)}if(this.isLineLoop){const _=c.getX(m-1),p=c.getX(f),g=va(this,t,nr,l,_,p,m-1);g&&e.push(g)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=u){const g=va(this,t,nr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){const _=va(this,t,nr,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function va(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(al.fromBufferAttribute(a,s),ll.fromBufferAttribute(a,o),e.distanceSqToSegment(al,ll,rc,Eh)>i)return;rc.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(rc);if(!(u<t.near||u>t.far))return{distance:u,point:Eh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Th=new K,Ah=new K;class ev extends tv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)Th.fromBufferAttribute(e,s),Ah.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Th.distanceTo(Ah);t.setAttribute("lineDistance",new Oe(i,1))}else me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $p extends Es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ch=new qe,Pu=new yl,_a=new js,xa=new K;class nv extends on{constructor(t=new tn,e=new $p){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),_a.radius+=o,t.ray.intersectsSphere(_a)===!1)return;Ch.copy(s).invert(),Pu.copy(t.ray).applyMatrix4(Ch);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let m=d,_=f;m<_;m++){const p=u.getX(m);xa.fromBufferAttribute(h,p),Rh(xa,p,l,s,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let m=d,_=f;m<_;m++)xa.fromBufferAttribute(h,m),Rh(xa,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Rh(n,t,e,i,s,o,r){const a=Pu.distanceSqToPoint(n);if(a<e){const l=new K;Pu.closestPointToPoint(n,l),l.applyMatrix4(i);const u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;o.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Xp extends Tn{constructor(t=[],e=Xs,i,s,o,r,a,l,u,c){super(t,e,i,s,o,r,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vi extends Tn{constructor(t,e,i,s,o,r,a,l,u){super(t,e,i,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ur extends Tn{constructor(t,e,i=Gi,s,o,r,a=En,l=En,u,c=as,h=1){if(c!==as&&c!==Vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,o,r,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Md(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class iv extends Ur{constructor(t,e=Gi,i=Xs,s,o,r=En,a=En,l,u=as){const c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,s,o,r,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class qp extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vn extends tn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],c=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2));function m(_,p,g,S,L,b,A,R,H,E,x){const w=b/H,B=A/E,k=b/2,X=A/2,q=R/2,N=H+1,z=E+1;let T=0,O=0;const M=new K;for(let D=0;D<z;D++){const P=D*B-X;for(let J=0;J<N;J++){const et=J*w-k;M[_]=et*S,M[p]=P*L,M[g]=q,u.push(M.x,M.y,M.z),M[_]=0,M[p]=0,M[g]=R>0?1:-1,c.push(M.x,M.y,M.z),h.push(J/H),h.push(1-D/E),T+=1}}for(let D=0;D<E;D++)for(let P=0;P<H;P++){const J=d+P+N*D,et=d+P+N*(D+1),lt=d+(P+1)+N*(D+1),yt=d+(P+1)+N*D;l.push(J,et,yt),l.push(et,lt,yt),O+=6}a.addGroup(f,O,x),f+=O,d+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class wd extends tn{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],u=[],c=e/2,h=Math.PI/2*t,d=e,f=2*h+d,m=i*2+o,_=s+1,p=new K,g=new K;for(let S=0;S<=m;S++){let L=0,b=0,A=0,R=0;if(S<=i){const x=S/i,w=x*Math.PI/2;b=-c-t*Math.cos(w),A=t*Math.sin(w),R=-t*Math.cos(w),L=x*h}else if(S<=i+o){const x=(S-i)/o;b=-c+x*e,A=t,R=0,L=h+x*d}else{const x=(S-i-o)/i,w=x*Math.PI/2;b=c+t*Math.sin(w),A=t*Math.cos(w),R=t*Math.sin(w),L=h+d+x*h}const H=Math.max(0,Math.min(1,L/f));let E=0;S===0?E=.5/s:S===m&&(E=-.5/s);for(let x=0;x<=s;x++){const w=x/s,B=w*Math.PI*2,k=Math.sin(B),X=Math.cos(B);g.x=-A*X,g.y=b,g.z=A*k,a.push(g.x,g.y,g.z),p.set(-A*X,R,A*k),p.normalize(),l.push(p.x,p.y,p.z),u.push(w+E,H)}if(S>0){const x=(S-1)*_;for(let w=0;w<s;w++){const B=x+w,k=x+w+1,X=S*_+w,q=S*_+w+1;r.push(B,k,X),r.push(k,q,X)}}}this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wd(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ml extends tn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],u=new K,c=new ne;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=i+h/e*s;u.x=t*Math.cos(f),u.y=t*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ml(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Sn extends tn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const c=[],h=[],d=[],f=[];let m=0;const _=[],p=i/2;let g=0;S(),r===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(c),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(f,2));function S(){const b=new K,A=new K;let R=0;const H=(e-t)/i;for(let E=0;E<=o;E++){const x=[],w=E/o,B=w*(e-t)+t;for(let k=0;k<=s;k++){const X=k/s,q=X*l+a,N=Math.sin(q),z=Math.cos(q);A.x=B*N,A.y=-w*i+p,A.z=B*z,h.push(A.x,A.y,A.z),b.set(N,H,z).normalize(),d.push(b.x,b.y,b.z),f.push(X,1-w),x.push(m++)}_.push(x)}for(let E=0;E<s;E++)for(let x=0;x<o;x++){const w=_[x][E],B=_[x+1][E],k=_[x+1][E+1],X=_[x][E+1];(t>0||x!==0)&&(c.push(w,B,X),R+=3),(e>0||x!==o-1)&&(c.push(B,k,X),R+=3)}u.addGroup(g,R,0),g+=R}function L(b){const A=m,R=new ne,H=new K;let E=0;const x=b===!0?t:e,w=b===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),m++;const B=m;for(let k=0;k<=s;k++){const q=k/s*l+a,N=Math.cos(q),z=Math.sin(q);H.x=x*z,H.y=p*w,H.z=x*N,h.push(H.x,H.y,H.z),d.push(0,w,0),R.x=N*.5+.5,R.y=z*.5*w+.5,f.push(R.x,R.y),m++}for(let k=0;k<s;k++){const X=A+k,q=B+k;b===!0?c.push(q,q+1,X):c.push(q+1,q,X),E+=3}u.addGroup(g,E,b===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bl extends tn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),u(i),c(),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(o.slice(),3)),this.setAttribute("uv",new Oe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const L=new K,b=new K,A=new K;for(let R=0;R<e.length;R+=3)f(e[R+0],L),f(e[R+1],b),f(e[R+2],A),l(L,b,A,S)}function l(S,L,b,A){const R=A+1,H=[];for(let E=0;E<=R;E++){H[E]=[];const x=S.clone().lerp(b,E/R),w=L.clone().lerp(b,E/R),B=R-E;for(let k=0;k<=B;k++)k===0&&E===R?H[E][k]=x:H[E][k]=x.clone().lerp(w,k/B)}for(let E=0;E<R;E++)for(let x=0;x<2*(R-E)-1;x++){const w=Math.floor(x/2);x%2===0?(d(H[E][w+1]),d(H[E+1][w]),d(H[E][w])):(d(H[E][w+1]),d(H[E+1][w+1]),d(H[E+1][w]))}}function u(S){const L=new K;for(let b=0;b<o.length;b+=3)L.x=o[b+0],L.y=o[b+1],L.z=o[b+2],L.normalize().multiplyScalar(S),o[b+0]=L.x,o[b+1]=L.y,o[b+2]=L.z}function c(){const S=new K;for(let L=0;L<o.length;L+=3){S.x=o[L+0],S.y=o[L+1],S.z=o[L+2];const b=p(S)/2/Math.PI+.5,A=g(S)/Math.PI+.5;r.push(b,1-A)}m(),h()}function h(){for(let S=0;S<r.length;S+=6){const L=r[S+0],b=r[S+2],A=r[S+4],R=Math.max(L,b,A),H=Math.min(L,b,A);R>.9&&H<.1&&(L<.2&&(r[S+0]+=1),b<.2&&(r[S+2]+=1),A<.2&&(r[S+4]+=1))}}function d(S){o.push(S.x,S.y,S.z)}function f(S,L){const b=S*3;L.x=t[b+0],L.y=t[b+1],L.z=t[b+2]}function m(){const S=new K,L=new K,b=new K,A=new K,R=new ne,H=new ne,E=new ne;for(let x=0,w=0;x<o.length;x+=9,w+=6){S.set(o[x+0],o[x+1],o[x+2]),L.set(o[x+3],o[x+4],o[x+5]),b.set(o[x+6],o[x+7],o[x+8]),R.set(r[w+0],r[w+1]),H.set(r[w+2],r[w+3]),E.set(r[w+4],r[w+5]),A.copy(S).add(L).add(b).divideScalar(3);const B=p(A);_(R,w+0,S,B),_(H,w+2,L,B),_(E,w+4,b,B)}}function _(S,L,b,A){A<0&&S.x===1&&(r[L]=S.x-1),b.x===0&&b.z===0&&(r[L]=A/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bl(t.vertices,t.indices,t.radius,t.detail)}}class Ed extends bl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ed(t.radius,t.detail)}}class Td extends bl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Td(t.radius,t.detail)}}class Ci extends tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,h=t/a,d=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<c;g++){const S=g*d-r;for(let L=0;L<u;L++){const b=L*h-o;m.push(b,-S,0),_.push(0,0,1),p.push(L/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){const L=S+u*g,b=S+u*(g+1),A=S+1+u*(g+1),R=S+1+u*g;f.push(L,b,R),f.push(b,A,R)}this.setIndex(f),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ad extends tn{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let h=t;const d=(e-t)/s,f=new K,m=new ne;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const g=o+p/i*r;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),u.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,c.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){const p=_*(i+1);for(let g=0;g<i;g++){const S=g+p,L=S,b=S+i+1,A=S+i+2,R=S+1;a.push(L,b,R),a.push(b,A,R)}}this.setIndex(a),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ad(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ni extends tn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let u=0;const c=[],h=new K,d=new K,f=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){const S=[],L=g/i,b=r+L*a,A=t*Math.cos(b),R=Math.sqrt(t*t-A*A);let H=0;g===0&&r===0?H=.5/e:g===i&&l===Math.PI&&(H=-.5/e);for(let E=0;E<=e;E++){const x=E/e,w=s+x*o;h.x=-R*Math.cos(w),h.y=A,h.z=R*Math.sin(w),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(x+H,1-L),S.push(u++)}c.push(S)}for(let g=0;g<i;g++)for(let S=0;S<e;S++){const L=c[g][S+1],b=c[g][S],A=c[g+1][S],R=c[g+1][S+1];(g!==0||r>0)&&f.push(L,b,R),(g!==i-1||l<Math.PI)&&f.push(b,A,R)}this.setIndex(f),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bi extends tn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],h=[],d=new K,f=new K,m=new K;for(let _=0;_<=i;_++){const p=r+_/i*a;for(let g=0;g<=s;g++){const S=g/s*o;f.x=(t+e*Math.cos(p))*Math.cos(S),f.y=(t+e*Math.cos(p))*Math.sin(S),f.z=e*Math.sin(p),u.push(f.x,f.y,f.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),m.subVectors(f,d).normalize(),c.push(m.x,m.y,m.z),h.push(g/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const g=(s+1)*_+p-1,S=(s+1)*(_-1)+p-1,L=(s+1)*(_-1)+p,b=(s+1)*_+p;l.push(g,S,b),l.push(S,L,b)}this.setIndex(l),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class sv extends tn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new K,o=new K;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const h=l[u],d=h.start,f=h.count;for(let m=d,_=d+f;m<_;m+=3)for(let p=0;p<3;p++){const g=a.getX(m+p),S=a.getX(m+(p+1)%3);s.fromBufferAttribute(r,g),o.fromBufferAttribute(r,S),Ph(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,h=3*a+(u+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,h),Ph(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new Oe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Ph(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Fo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Lh(s))s.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Lh(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function zn(n){const t={};for(let e=0;e<n.length;e++){const i=Fo(n[e]);for(const s in i)t[s]=i[s]}return t}function Lh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ov(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}const Ys={clone:Fo,merge:zn};var rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hn extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fo(t.uniforms),this.uniformsGroups=ov(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new K().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[i].value=new qe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Kp extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mi extends Es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ru,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lv extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cv extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ac={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Dh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Dh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Dh(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class uv{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,o===!1&&s.onStart!==void 0&&s.onStart(c,r,a),o=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){const h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){const f=u[h],m=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const dv=new uv;class Cd{constructor(t){this.manager=t!==void 0?t:dv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Cd.DEFAULT_MATERIAL_NAME="__DEFAULT";const _o=new WeakMap;class hv extends Cd{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=ac.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let h=_o.get(r);h===void 0&&(h=[],_o.set(r,h)),h.push({onLoad:e,onError:s})}return r}const a=Dr("img");function l(){c(),e&&e(this);const h=_o.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}_o.delete(this),o.manager.itemEnd(t)}function u(h){c(),s&&s(h),ac.remove(`image:${t}`);const d=_o.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(h)}_o.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ac.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class fv extends Cd{constructor(t){super(t)}load(t,e,i,s){const o=new Tn,r=new hv(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class Sl extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class pv extends Sl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const lc=new qe,Ih=new K,Uh=new K;class Rd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sd,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ih.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ih),Uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(lc,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,u=s?s.y/o.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),e.multiply(lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ya=new K,Ma=new Bo,Ri=new K;let Zp=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ya,Ma,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,Ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ya,Ma,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const xs=new K,Nh=new ne,Oh=new ne;class Xn extends Zp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Nh,Oh),e.subVectors(Oh,Nh)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(yr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class mv extends Rd{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=No*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Jp extends Sl{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new mv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class gv extends Rd{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}}class wl extends Sl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class El extends Zp{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class vv extends Rd{constructor(){super(new El(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fh extends Sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new vv}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class _v extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const xo=-90,yo=1;class xv extends on{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xn(xo,yo,t,e);s.layers=this.layers,this.add(s);const o=new Xn(xo,yo,t,e);o.layers=this.layers,this.add(o);const r=new Xn(xo,yo,t,e);r.layers=this.layers,this.add(r);const a=new Xn(xo,yo,t,e);a.layers=this.layers,this.add(a);const l=new Xn(xo,yo,t,e);l.layers=this.layers,this.add(l);const u=new Xn(xo,yo,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const u of e)this.remove(u);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class yv extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Mv{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=bv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function bv(){this._document.hidden===!1&&this.reset()}class Lu extends Gp{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const kh=new qe;class Sv{constructor(t,e,i=0,s=1/0){this.ray=new yl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new bd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ze("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(t,e=!0,i=[]){return Du(t,this,i,e),i.sort(Bh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Du(t[s],this,i,e);return i.sort(Bh),i}}function Bh(n,t){return n.distance-t.distance}function Du(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Du(o[r],t,e,!0)}}class jp{static{jp.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}}const zh=new K,ba=new K,Mo=new K,bo=new K,cc=new K,wv=new K,Ev=new K;class Tv{constructor(t=new K,e=new K){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){zh.subVectors(t,this.start),ba.subVectors(this.end,this.start);const i=ba.dot(ba);if(i===0)return 0;let o=ba.dot(zh)/i;return e&&(o=Ae(o,0,1)),o}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=wv,i=Ev){const s=10000000000000001e-32;let o,r;const a=this.start,l=t.start,u=this.end,c=t.end;Mo.subVectors(u,a),bo.subVectors(c,l),cc.subVectors(a,l);const h=Mo.dot(Mo),d=bo.dot(bo),f=bo.dot(cc);if(h<=s&&d<=s)return e.copy(a),i.copy(l),e.sub(i),e.dot(e);if(h<=s)o=0,r=f/d,r=Ae(r,0,1);else{const m=Mo.dot(cc);if(d<=s)r=0,o=Ae(-m/h,0,1);else{const _=Mo.dot(bo),p=h*d-_*_;p!==0?o=Ae((_*f-m*d)/p,0,1):o=0,r=(_*o+f)/d,r<0?(r=0,o=Ae(-m/h,0,1)):r>1&&(r=1,o=Ae((_-m)/h,0,1))}}return e.copy(a).addScaledVector(Mo,o),i.copy(l).addScaledVector(bo,r),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Hh(n,t,e,i){const s=Av(i);switch(e){case Ip:return n*t;case Np:return n*t/s.components*s.byteLength;case md:return n*t/s.components*s.byteLength;case qs:return n*t*2/s.components*s.byteLength;case gd:return n*t*2/s.components*s.byteLength;case Up:return n*t*3/s.components*s.byteLength;case Ei:return n*t*4/s.components*s.byteLength;case vd:return n*t*4/s.components*s.byteLength;case Wa:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tu:case nu:return Math.max(n,16)*Math.max(t,8)/4;case Qc:case eu:return Math.max(n,8)*Math.max(t,8)/2;case iu:case su:case ru:case au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ou:case el:case lu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case du:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case hu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case pu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case vu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _u:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case xu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Su:case wu:case Eu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tu:case Au:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nl:case Cu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Av(n){switch(n){case ii:case Rp:return{byteLength:1,components:1};case Rr:case Pp:case Fn:return{byteLength:2,components:1};case fd:case pd:return{byteLength:2,components:4};case Gi:case hd:case Fi:return{byteLength:4,components:1};case Lp:case Dp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:od}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=od);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qp(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Cv(n){const t=new WeakMap;function e(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var Rv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pv=`#ifdef USE_ALPHAHASH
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
#endif`,Lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nv=`#ifdef USE_AOMAP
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
#endif`,Ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fv=`#ifdef USE_BATCHING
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
#endif`,kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gv=`#ifdef USE_IRIDESCENCE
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
#endif`,Vv=`#ifdef USE_BUMPMAP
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jv=`#define PI 3.141592653589793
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
} // validated`,Qv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t1=`vec3 transformedNormal = objectNormal;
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
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o1="gl_FragColor = linearToOutputTexel( gl_FragColor );",r1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g1=`#ifdef USE_GRADIENTMAP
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
}`,v1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,M1=`#ifdef USE_ENVMAP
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
#endif`,b1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T1=`PhysicalMaterial material;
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
#endif`,A1=`uniform sampler2D dfgLUT;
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
}`,C1=`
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
#endif`,R1=`#if defined( RE_IndirectDiffuse )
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,D1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B1=`#if defined( USE_POINTS_UV )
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
#endif`,z1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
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
#endif`,X1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j1=`#ifdef USE_NORMALMAP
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
#endif`,Q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p_=`float getShadowMask() {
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,v_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`#include <common>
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
}`,O_=`#if DEPTH_PACKING == 3200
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
}`,F_=`#define DISTANCE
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
}`,k_=`#define DISTANCE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,W_=`uniform vec3 diffuse;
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
}`,$_=`#define LAMBERT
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,K_=`#define NORMAL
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
}`,Z_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,rx=`uniform vec3 color;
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
}`,ax=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:Rv,alphahash_pars_fragment:Pv,alphamap_fragment:Lv,alphamap_pars_fragment:Dv,alphatest_fragment:Iv,alphatest_pars_fragment:Uv,aomap_fragment:Nv,aomap_pars_fragment:Ov,batching_pars_vertex:Fv,batching_vertex:kv,begin_vertex:Bv,beginnormal_vertex:zv,bsdfs:Hv,iridescence_fragment:Gv,bumpmap_pars_fragment:Vv,clipping_planes_fragment:Wv,clipping_planes_pars_fragment:$v,clipping_planes_pars_vertex:Xv,clipping_planes_vertex:qv,color_fragment:Yv,color_pars_fragment:Kv,color_pars_vertex:Zv,color_vertex:Jv,common:jv,cube_uv_reflection_fragment:Qv,defaultnormal_vertex:t1,displacementmap_pars_vertex:e1,displacementmap_vertex:n1,emissivemap_fragment:i1,emissivemap_pars_fragment:s1,colorspace_fragment:o1,colorspace_pars_fragment:r1,envmap_fragment:a1,envmap_common_pars_fragment:l1,envmap_pars_fragment:c1,envmap_pars_vertex:u1,envmap_physical_pars_fragment:M1,envmap_vertex:d1,fog_vertex:h1,fog_pars_vertex:f1,fog_fragment:p1,fog_pars_fragment:m1,gradientmap_pars_fragment:g1,lightmap_pars_fragment:v1,lights_lambert_fragment:_1,lights_lambert_pars_fragment:x1,lights_pars_begin:y1,lights_toon_fragment:b1,lights_toon_pars_fragment:S1,lights_phong_fragment:w1,lights_phong_pars_fragment:E1,lights_physical_fragment:T1,lights_physical_pars_fragment:A1,lights_fragment_begin:C1,lights_fragment_maps:R1,lights_fragment_end:P1,lightprobes_pars_fragment:L1,logdepthbuf_fragment:D1,logdepthbuf_pars_fragment:I1,logdepthbuf_pars_vertex:U1,logdepthbuf_vertex:N1,map_fragment:O1,map_pars_fragment:F1,map_particle_fragment:k1,map_particle_pars_fragment:B1,metalnessmap_fragment:z1,metalnessmap_pars_fragment:H1,morphinstance_vertex:G1,morphcolor_vertex:V1,morphnormal_vertex:W1,morphtarget_pars_vertex:$1,morphtarget_vertex:X1,normal_fragment_begin:q1,normal_fragment_maps:Y1,normal_pars_fragment:K1,normal_pars_vertex:Z1,normal_vertex:J1,normalmap_pars_fragment:j1,clearcoat_normal_fragment_begin:Q1,clearcoat_normal_fragment_maps:t_,clearcoat_pars_fragment:e_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:o_,project_vertex:r_,dithering_fragment:a_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:h_,shadowmap_vertex:f_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:v_,skinnormal_vertex:__,specularmap_fragment:x_,specularmap_pars_fragment:y_,tonemapping_fragment:M_,tonemapping_pars_fragment:b_,transmission_fragment:S_,transmission_pars_fragment:w_,uv_pars_fragment:E_,uv_pars_vertex:T_,uv_vertex:A_,worldpos_vertex:C_,background_vert:R_,background_frag:P_,backgroundCube_vert:L_,backgroundCube_frag:D_,cube_vert:I_,cube_frag:U_,depth_vert:N_,depth_frag:O_,distance_vert:F_,distance_frag:k_,equirect_vert:B_,equirect_frag:z_,linedashed_vert:H_,linedashed_frag:G_,meshbasic_vert:V_,meshbasic_frag:W_,meshlambert_vert:$_,meshlambert_frag:X_,meshmatcap_vert:q_,meshmatcap_frag:Y_,meshnormal_vert:K_,meshnormal_frag:Z_,meshphong_vert:J_,meshphong_frag:j_,meshphysical_vert:Q_,meshphysical_frag:tx,meshtoon_vert:ex,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:ox,shadow_frag:rx,sprite_vert:ax,sprite_frag:lx},Gt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new K},probesMax:{value:new K},probesResolution:{value:new K}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},qn={basic:{uniforms:zn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:zn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:zn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:zn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:zn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:zn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:zn([Gt.points,Gt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:zn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:zn([Gt.common,Gt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:zn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:zn([Gt.sprite,Gt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:zn([Gt.common,Gt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:zn([Gt.lights,Gt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};qn.physical={uniforms:zn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};const Sa={r:0,b:0,g:0},cx=new qe,t0=new Me;t0.set(-1,0,0,0,1,0,0,0,1);function ux(n,t,e,i,s,o){const r=new Wt(0);let a=s===!0?0:1,l,u,c=null,h=0,d=null;function f(S){let L=S.isScene===!0?S.background:null;if(L&&L.isTexture){const b=S.backgroundBlurriness>0;L=t.get(L,b)}return L}function m(S){let L=!1;const b=f(S);b===null?p(r,a):b&&b.isColor&&(p(b,1),L=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,L){const b=f(L);b&&(b.isCubeTexture||b.mapping===xl)?(u===void 0&&(u=new ie(new Vn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Fo(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,R,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=b,u.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(L.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(t0),u.material.toneMapped=Fe.getTransfer(b.colorSpace)!==We,(c!==b||h!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=b,h=b.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ie(new Ci(2,2),new hn({name:"BackgroundMaterial",uniforms:Fo(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(b.colorSpace)!==We,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(c!==b||h!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=b,h=b.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,L){S.getRGB(Sa,Yp(n)),e.buffers.color.setClear(Sa.r,Sa.g,Sa.b,L,o)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(S,L=1){r.set(S),a=L,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(r,a)},render:m,addToRenderList:_,dispose:g}}function dx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(B,k,X,q,N){let z=!1;const T=h(B,q,X,k);o!==T&&(o=T,u(o.object)),z=f(B,q,X,N),z&&m(B,q,X,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,b(B,k,X,q),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function u(B){return n.bindVertexArray(B)}function c(B){return n.deleteVertexArray(B)}function h(B,k,X,q){const N=q.wireframe===!0;let z=i[k.id];z===void 0&&(z={},i[k.id]=z);const T=B.isInstancedMesh===!0?B.id:0;let O=z[T];O===void 0&&(O={},z[T]=O);let M=O[X.id];M===void 0&&(M={},O[X.id]=M);let D=M[N];return D===void 0&&(D=d(l()),M[N]=D),D}function d(B){const k=[],X=[],q=[];for(let N=0;N<e;N++)k[N]=0,X[N]=0,q[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:q,object:B,attributes:{},index:null}}function f(B,k,X,q){const N=o.attributes,z=k.attributes;let T=0;const O=X.getAttributes();for(const M in O)if(O[M].location>=0){const P=N[M];let J=z[M];if(J===void 0&&(M==="instanceMatrix"&&B.instanceMatrix&&(J=B.instanceMatrix),M==="instanceColor"&&B.instanceColor&&(J=B.instanceColor)),P===void 0||P.attribute!==J||J&&P.data!==J.data)return!0;T++}return o.attributesNum!==T||o.index!==q}function m(B,k,X,q){const N={},z=k.attributes;let T=0;const O=X.getAttributes();for(const M in O)if(O[M].location>=0){let P=z[M];P===void 0&&(M==="instanceMatrix"&&B.instanceMatrix&&(P=B.instanceMatrix),M==="instanceColor"&&B.instanceColor&&(P=B.instanceColor));const J={};J.attribute=P,P&&P.data&&(J.data=P.data),N[M]=J,T++}o.attributes=N,o.attributesNum=T,o.index=q}function _(){const B=o.newAttributes;for(let k=0,X=B.length;k<X;k++)B[k]=0}function p(B){g(B,0)}function g(B,k){const X=o.newAttributes,q=o.enabledAttributes,N=o.attributeDivisors;X[B]=1,q[B]===0&&(n.enableVertexAttribArray(B),q[B]=1),N[B]!==k&&(n.vertexAttribDivisor(B,k),N[B]=k)}function S(){const B=o.newAttributes,k=o.enabledAttributes;for(let X=0,q=k.length;X<q;X++)k[X]!==B[X]&&(n.disableVertexAttribArray(X),k[X]=0)}function L(B,k,X,q,N,z,T){T===!0?n.vertexAttribIPointer(B,k,X,N,z):n.vertexAttribPointer(B,k,X,q,N,z)}function b(B,k,X,q){_();const N=q.attributes,z=X.getAttributes(),T=k.defaultAttributeValues;for(const O in z){const M=z[O];if(M.location>=0){let D=N[O];if(D===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(D=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(D=B.instanceColor)),D!==void 0){const P=D.normalized,J=D.itemSize,et=t.get(D);if(et===void 0)continue;const lt=et.buffer,yt=et.type,Rt=et.bytesPerElement,Y=yt===n.INT||yt===n.UNSIGNED_INT||D.gpuType===hd;if(D.isInterleavedBufferAttribute){const Q=D.data,Tt=Q.stride,Vt=D.offset;if(Q.isInstancedInterleavedBuffer){for(let Ct=0;Ct<M.locationSize;Ct++)g(M.location+Ct,Q.meshPerAttribute);B.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ct=0;Ct<M.locationSize;Ct++)p(M.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Ct=0;Ct<M.locationSize;Ct++)L(M.location+Ct,J/M.locationSize,yt,P,Tt*Rt,(Vt+J/M.locationSize*Ct)*Rt,Y)}else{if(D.isInstancedBufferAttribute){for(let Q=0;Q<M.locationSize;Q++)g(M.location+Q,D.meshPerAttribute);B.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Q=0;Q<M.locationSize;Q++)p(M.location+Q);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Q=0;Q<M.locationSize;Q++)L(M.location+Q,J/M.locationSize,yt,P,J*Rt,J/M.locationSize*Q*Rt,Y)}}else if(T!==void 0){const P=T[O];if(P!==void 0)switch(P.length){case 2:n.vertexAttrib2fv(M.location,P);break;case 3:n.vertexAttrib3fv(M.location,P);break;case 4:n.vertexAttrib4fv(M.location,P);break;default:n.vertexAttrib1fv(M.location,P)}}}}S()}function A(){x();for(const B in i){const k=i[B];for(const X in k){const q=k[X];for(const N in q){const z=q[N];for(const T in z)c(z[T].object),delete z[T];delete q[N]}}delete i[B]}}function R(B){if(i[B.id]===void 0)return;const k=i[B.id];for(const X in k){const q=k[X];for(const N in q){const z=q[N];for(const T in z)c(z[T].object),delete z[T];delete q[N]}}delete i[B.id]}function H(B){for(const k in i){const X=i[k];for(const q in X){const N=X[q];if(N[B.id]===void 0)continue;const z=N[B.id];for(const T in z)c(z[T].object),delete z[T];delete N[B.id]}}}function E(B){for(const k in i){const X=i[k],q=B.isInstancedMesh===!0?B.id:0,N=X[q];if(N!==void 0){for(const z in N){const T=N[z];for(const O in T)c(T[O].object),delete T[O];delete N[z]}delete X[q],Object.keys(X).length===0&&delete i[k]}}}function x(){w(),r=!0,o!==s&&(o=s,u(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:x,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:E,releaseStatesOfProgram:H,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function hx(n,t,e){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),e.update(u,i,c))}function a(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];e.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function fx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const H=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(H){return!(H!==Ei&&i.convert(H)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(H){const E=H===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(H!==ii&&H!==Fi&&!E&&i.convert(H)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(H){if(H==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";H="mediump"}return H==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const c=l(u);c!==u&&(me("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),L=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:L,maxFragmentUniforms:b,maxSamples:A,samples:R}}function px(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new Ms,a=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){e=c(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||o&&!p)o?c(null):u();else{const S=o?0:i,L=S*4;let b=g.clippingState||null;l.value=b,b=c(m,d,L,f);for(let A=0;A!==L;++A)b[A]=e[A];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,d,f,m){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let L=0,b=f;L!==_;++L,b+=4)r.copy(h[L]).applyMatrix4(S,a),r.normal.toArray(p,b),p[b+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const Po=4,mx=6,gx=20,vx=256,ir=new El,Gh=new Wt;let uc=null,dc=0,hc=0,fc=!1;const _x=new K,Us=new K;class Vh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=_x}=o;uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(uc,dc,hc),this._renderer.xr.enabled=fc,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===Uo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Fn,format:Ei,colorSpace:il,depthBuffer:!1},s=Wh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wh(t,e,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=xx(o)),this._blurMaterial=Mx(o,t,e),this._ggxMaterial=yx(o,t,e)}return s}_compileMaterial(t){const e=new ie(new tn,t);this._renderer.compile(e,ir)}_sceneToCubeUV(t,e,i,s,o){const l=new Xn(90,1,e,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Gh),h.toneMapping=Hi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ie(new Vn,new si({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let g=!1;const S=t.background;S?S.isColor&&(p.color.copy(S),t.background=null,g=!0):(p.color.copy(Gh),g=!0);for(let L=0;L<6;L++){const b=L%3;b===0?(l.up.set(0,u[L],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[L],o.y,o.z)):b===1?(l.up.set(0,0,u[L]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[L],o.z)):(l.up.set(0,u[L],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[L]));const A=this._cubeSize;So(s,b*A,L>2?A:0,A,A),h.setRenderTarget(s),g&&h.render(_,l),h.render(t,l)}h.toneMapping=f,h.autoClear=d,t.background=S}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Xs||t.mapping===Uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;So(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,ir)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),h=Math.sqrt(u*u-c*c),d=u*1.25,f=h*d,{_lodMax:m}=this,_=this._sizeLods[i],p=3*_*(i>m-Po?i-m+Po:0),g=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,So(o,p,g,3*_,2*_),s.setRenderTarget(o),s.render(a,ir),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=m-i,So(t,p,g,3*_,2*_),s.setRenderTarget(t),s.render(a,ir)}_blur(t,e,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,r),this._blurPass(o,t,i,i,r)}_blurPass(t,e,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=t.texture,u.sigma.value=o,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],h=3*c*(s>this._lodMax-Po?s-this._lodMax+Po:0),d=4*(this._cubeSize-c);So(e,h,d,3*c,2*c),r.setRenderTarget(e),r.render(l,ir)}}function xx(n){const t=[],e=[];let i=n;const s=n-Po+1+mx;for(let o=0;o<s;o++){const r=Math.pow(2,i);t.push(r);const a=1/(r-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],h=6,d=6,f=3,m=new Float32Array(f*d*h),_=new Float32Array(f*d*h);for(let g=0;g<h;g++){const S=g%3*2/3-1,L=g>2?0:-1,b=[S,L,0,S+2/3,L,0,S+2/3,L+1,0,S,L,0,S+2/3,L+1,0,S,L+1,0];m.set(b,f*d*g);for(let A=0;A<d;A++){const R=c[A*2]*2-1,H=c[A*2+1]*2-1;g===0?Us.set(1,H,R):g===1?Us.set(-R,1,-H):g===2?Us.set(-R,H,1):g===3?Us.set(-1,H,-R):g===4?Us.set(-R,-1,H):Us.set(R,H,-1),Us.toArray(_,(g*d+A)*f)}}const p=new tn;p.setAttribute("position",new On(m,f)),p.setAttribute("outputDirection",new On(_,f)),e.push(new ie(p,null)),i>Po&&i--}return{lodMeshes:e,sizeLods:t}}function Wh(n,t,e){const i=new An(n,t,e);return i.texture.mapping=xl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function So(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function yx(n,t,e){return new hn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Mx(n,t,e){return new hn({name:"SphericalGaussianBlur",defines:{SAMPLES:gx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function $h(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Xh(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Tl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class e0 extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),o=new hn({name:"CubemapFromEquirect",uniforms:Fo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:zi});o.uniforms.tEquirect.value=e;const r=new ie(s,o),a=e.minFilter;return e.minFilter===Gs&&(e.minFilter=xn),new xv(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}function bx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===Nl||f===Ol)if(t.has(d)){const m=t.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new e0(m.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",u),a(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,m=f===Nl||f===Ol,_=f===Xs||f===Uo;if(m||_){let p=e.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Vh(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const S=d.image;return m&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new Vh(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,f){return f===Nl?d.mapping=Xs:f===Ol&&(d.mapping=Uo),d}function l(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function u(d){const f=d.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Sx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Do("WebGLRenderer: "+i+" extension not supported."),s}}}function wx(n,t,e,i){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,m=h.attributes.position;let _=0;if(m===void 0)return;if(f!==null){const S=f.array;_=f.version;for(let L=0,b=S.length;L<b;L+=3){const A=S[L+0],R=S[L+1],H=S[L+2];d.push(A,R,R,H,H,A)}}else{const S=m.array;_=m.version;for(let L=0,b=S.length/3-1;L<b;L+=3){const A=L+0,R=L+1,H=L+2;d.push(A,R,R,H,H,A)}}const p=new(m.count>=65535?Hp:zp)(d,1);p.version=_;const g=o.get(h);g&&t.remove(g),o.set(h,p)}function c(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function Ex(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*r),e.update(d,i,1)}function u(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,o,h*r,f),e.update(d,i,f))}function c(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function Tx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:ze("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ax(n,t,e){const i=new WeakMap,s=new Ke;function o(r,a,l){const u=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let x=function(){H.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let L=0;f===!0&&(L=1),m===!0&&(L=2),_===!0&&(L=3);let b=a.attributes.position.count*L,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const R=new Float32Array(b*A*4*h),H=new kp(R,b,A,h);H.type=Fi,H.needsUpdate=!0;const E=L*4;for(let w=0;w<h;w++){const B=p[w],k=g[w],X=S[w],q=b*A*4*w;for(let N=0;N<B.count;N++){const z=N*E;f===!0&&(s.fromBufferAttribute(B,N),R[q+z+0]=s.x,R[q+z+1]=s.y,R[q+z+2]=s.z,R[q+z+3]=0),m===!0&&(s.fromBufferAttribute(k,N),R[q+z+4]=s.x,R[q+z+5]=s.y,R[q+z+6]=s.z,R[q+z+7]=0),_===!0&&(s.fromBufferAttribute(X,N),R[q+z+8]=s.x,R[q+z+9]=s.y,R[q+z+10]=s.z,R[q+z+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:H,size:new ne(b,A)},i.set(a,d),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function Cx(n,t,e,i,s){let o=new WeakMap;function r(u){const c=s.render.frame,h=u.geometry,d=t.get(u,h);if(o.get(d)!==c&&(t.update(d),o.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==c&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return d}function a(){o=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Rx={[rd]:"LINEAR_TONE_MAPPING",[ad]:"REINHARD_TONE_MAPPING",[ld]:"CINEON_TONE_MAPPING",[_l]:"ACES_FILMIC_TONE_MAPPING",[ud]:"AGX_TONE_MAPPING",[dd]:"NEUTRAL_TONE_MAPPING",[cd]:"CUSTOM_TONE_MAPPING"};function Px(n,t,e,i,s,o){const r=new An(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new tn;u.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Oe([0,2,0,0,2,0],2));const c=new Kp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ie(u,c),d=new El(-1,1,1,-1,0,1);let f=null,m=null,_=!1,p,g=null,S=[],L=!1;this.setSize=function(b,A){r.setSize(b,A),a!==null&&a.setSize(b,A),l!==null&&l.setSize(b,A);for(let R=0;R<S.length;R++){const H=S[R];H.setSize&&H.setSize(b,A)}},this.setEffects=function(b){S=b,L=S.length>0&&S[0].isRenderPass===!0;const A=r.width,R=r.height;S.length>0&&a===null&&(a=new An(A,R,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new An(A,R,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));for(let H=0;H<S.length;H++){const E=S[H];E.setSize&&E.setSize(A,R)}},this.begin=function(b,A){if(_||b.toneMapping===Hi&&S.length===0)return!1;if(g=A,A!==null){const R=A.width,H=A.height;(r.width!==R||r.height!==H)&&this.setSize(R,H)}return L===!1&&b.setRenderTarget(r),p=b.toneMapping,b.toneMapping=Hi,!0},this.hasRenderPass=function(){return L},this.end=function(b,A){b.toneMapping=p,_=!0;let R=r,H=a;for(let E=0;E<S.length;E++){const x=S[E];x.enabled!==!1&&(x.render(b,H,R,A),x.needsSwap!==!1&&(R=H,H=H===a?l:a))}if(f!==b.outputColorSpace||m!==b.toneMapping){f=b.outputColorSpace,m=b.toneMapping,c.defines={},Fe.getTransfer(f)===We&&(c.defines.SRGB_TRANSFER="");const E=Rx[m];E&&(c.defines[E]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(g),b.render(h,d),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const n0=new Tn,Iu=new Ur(1,1),i0=new kp,s0=new Og,o0=new Xp,qh=[],Yh=[],Kh=new Float32Array(16),Zh=new Float32Array(9),Jh=new Float32Array(4);function zo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=qh[s];if(o===void 0&&(o=new Float32Array(s),qh[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Al(n,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Lx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Dx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function Ix(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function Ux(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function Nx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Jh.set(i),n.uniformMatrix2fv(this.addr,!1,Jh),gn(e,i)}}function Ox(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Zh.set(i),n.uniformMatrix3fv(this.addr,!1,Zh),gn(e,i)}}function Fx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Kh.set(i),n.uniformMatrix4fv(this.addr,!1,Kh),gn(e,i)}}function kx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Bx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function Hx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function Gx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function Wx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function $x(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function Xx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Iu.compareFunction=e.isReversedDepthBuffer()?xd:_d,o=Iu):o=n0,e.setTexture2D(t||o,s)}function qx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||s0,s)}function Yx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||o0,s)}function Kx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||i0,s)}function Zx(n){switch(n){case 5126:return Lx;case 35664:return Dx;case 35665:return Ix;case 35666:return Ux;case 35674:return Nx;case 35675:return Ox;case 35676:return Fx;case 5124:case 35670:return kx;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return Hx;case 5125:return Gx;case 36294:return Vx;case 36295:return Wx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Kx}}function Jx(n,t){n.uniform1fv(this.addr,t)}function jx(n,t){const e=zo(t,this.size,2);n.uniform2fv(this.addr,e)}function Qx(n,t){const e=zo(t,this.size,3);n.uniform3fv(this.addr,e)}function ty(n,t){const e=zo(t,this.size,4);n.uniform4fv(this.addr,e)}function ey(n,t){const e=zo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ny(n,t){const e=zo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function iy(n,t){const e=zo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function sy(n,t){n.uniform1iv(this.addr,t)}function oy(n,t){n.uniform2iv(this.addr,t)}function ry(n,t){n.uniform3iv(this.addr,t)}function ay(n,t){n.uniform4iv(this.addr,t)}function ly(n,t){n.uniform1uiv(this.addr,t)}function cy(n,t){n.uniform2uiv(this.addr,t)}function uy(n,t){n.uniform3uiv(this.addr,t)}function dy(n,t){n.uniform4uiv(this.addr,t)}function hy(n,t,e){const i=this.cache,s=t.length,o=Al(e,s);mn(i,o)||(n.uniform1iv(this.addr,o),gn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Iu:r=n0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function fy(n,t,e){const i=this.cache,s=t.length,o=Al(e,s);mn(i,o)||(n.uniform1iv(this.addr,o),gn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||s0,o[r])}function py(n,t,e){const i=this.cache,s=t.length,o=Al(e,s);mn(i,o)||(n.uniform1iv(this.addr,o),gn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||o0,o[r])}function my(n,t,e){const i=this.cache,s=t.length,o=Al(e,s);mn(i,o)||(n.uniform1iv(this.addr,o),gn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||i0,o[r])}function gy(n){switch(n){case 5126:return Jx;case 35664:return jx;case 35665:return Qx;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return oy;case 35668:case 35672:return ry;case 35669:case 35673:return ay;case 5125:return ly;case 36294:return cy;case 36295:return uy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}class vy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Zx(e.type)}}class _y{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gy(e.type)}}class xy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const pc=/(\w+)(\])?(\[|\.)?/g;function jh(n,t){n.seq.push(t),n.map[t.id]=t}function yy(n,t,e){const i=n.name,s=i.length;for(pc.lastIndex=0;;){const o=pc.exec(i),r=pc.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){jh(e,u===void 0?new vy(a,n,t):new _y(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new xy(a),jh(e,h)),e=h}}}class Ya{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);yy(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Qh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const My=37297;let by=0;function Sy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const tf=new Me;function wy(n){Fe._getMatrix(tf,Fe.workingColorSpace,n);const t=`mat3( ${tf.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(n)){case sl:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ef(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Sy(n.getShaderSource(t),a)}else return o}function Ey(n,t){const e=wy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Ty={[rd]:"Linear",[ad]:"Reinhard",[ld]:"Cineon",[_l]:"ACESFilmic",[ud]:"AgX",[dd]:"Neutral",[cd]:"Custom"};function Ay(n,t){const e=Ty[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wa=new K;function Cy(){Fe.getLuminanceCoefficients(wa);const n=wa.x.toFixed(4),t=wa.y.toFixed(4),e=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function Py(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ly(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function mr(n){return n!==""}function nf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(n){return n.replace(Dy,Uy)}const Iy=new Map;function Uy(n,t){let e=Ce[t];if(e===void 0){const i=Iy.get(t);if(i!==void 0)e=Ce[i],me('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Uu(e)}const Ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(n){return n.replace(Ny,Oy)}function Oy(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function rf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const Fy={[_r]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function ky(n){return Fy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const By={[Xs]:"ENVMAP_TYPE_CUBE",[Uo]:"ENVMAP_TYPE_CUBE",[xl]:"ENVMAP_TYPE_CUBE_UV"};function zy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":By[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Hy={[Uo]:"ENVMAP_MODE_REFRACTION"};function Gy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Hy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vy={[Ap]:"ENVMAP_BLENDING_MULTIPLY",[Qm]:"ENVMAP_BLENDING_MIX",[tg]:"ENVMAP_BLENDING_ADD"};function Wy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Vy[n.combine]||"ENVMAP_BLENDING_NONE"}function $y(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Xy(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=ky(e),u=zy(e),c=Gy(e),h=Wy(e),d=$y(e),f=Ry(e),m=Py(o),_=s.createProgram();let p,g,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mr).join(`
`),g.length>0&&(g+=`
`)):(p=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),g=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Ce.tonemapping_pars_fragment:"",e.toneMapping!==Hi?Ay("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,Ey("linearToOutputTexel",e.outputColorSpace),Cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),r=Uu(r),r=nf(r,e),r=sf(r,e),a=Uu(a),a=nf(a,e),a=sf(a,e),r=of(r),a=of(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const L=S+p+r,b=S+g+a,A=Qh(s,s.VERTEX_SHADER,L),R=Qh(s,s.FRAGMENT_SHADER,b);s.attachShader(_,A),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function H(B){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",X=s.getShaderInfoLog(A)||"",q=s.getShaderInfoLog(R)||"",N=k.trim(),z=X.trim(),T=q.trim();let O=!0,M=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,R);else{const D=ef(s,A,"vertex"),P=ef(s,R,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+N+`
`+D+`
`+P)}else N!==""?me("WebGLProgram: Program Info Log:",N):(z===""||T==="")&&(M=!1);M&&(B.diagnostics={runnable:O,programLog:N,vertexShader:{log:z,prefix:p},fragmentShader:{log:T,prefix:g}})}s.deleteShader(A),s.deleteShader(R),E=new Ya(s,_),x=Ly(s,_)}let E;this.getUniforms=function(){return E===void 0&&H(this),E};let x;this.getAttributes=function(){return x===void 0&&H(this),x};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,My)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=by++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=R,this}let qy=0;class Yy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ky(t),e.set(t,i)),i}}class Ky{constructor(t){this.id=qy++,this.code=t,this.usedTimes=0}}function Zy(n){return n===qs||n===el||n===nl}function Jy(n,t,e,i,s,o){const r=new bd,a=new Yy,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(E){return l.add(E),E===0?"uv":`uv${E}`}function _(E,x,w,B,k,X){const q=B.fog,N=k.geometry,z=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,T=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,O=t.get(E.envMap||z,T),M=O&&O.mapping===xl?O.image.height:null,D=f[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&me("WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const P=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,J=P!==void 0?P.length:0;let et=0;N.morphAttributes.position!==void 0&&(et=1),N.morphAttributes.normal!==void 0&&(et=2),N.morphAttributes.color!==void 0&&(et=3);let lt,yt,Rt,Y;if(D){const Ve=qn[D];lt=Ve.vertexShader,yt=Ve.fragmentShader}else{lt=E.vertexShader,yt=E.fragmentShader;const Ve=a.getVertexShaderStage(E),ke=a.getFragmentShaderStage(E);a.update(E,Ve,ke),Rt=Ve.id,Y=ke.id}const Q=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Vt=k.isInstancedMesh===!0,Ct=k.isBatchedMesh===!0,re=!!E.map,pe=!!E.matcap,ae=!!O,ge=!!E.aoMap,Se=!!E.lightMap,_e=!!E.bumpMap&&E.wireframe===!1,Ie=!!E.normalMap,Re=!!E.displacementMap,Ze=!!E.emissiveMap,ve=!!E.metalnessMap,Je=!!E.roughnessMap,nt=E.anisotropy>0,sn=E.clearcoat>0,Le=E.dispersion>0,W=E.retroreflectivity>0,C=E.iridescence>0,rt=E.sheen>0,ut=E.transmission>0,mt=nt&&!!E.anisotropyMap,Et=sn&&!!E.clearcoatMap,It=sn&&!!E.clearcoatNormalMap,gt=sn&&!!E.clearcoatRoughnessMap,vt=C&&!!E.iridescenceMap,Ut=C&&!!E.iridescenceThicknessMap,Kt=rt&&!!E.sheenColorMap,zt=rt&&!!E.sheenRoughnessMap,Lt=!!E.specularMap,ee=!!E.specularColorMap,se=!!E.specularIntensityMap,de=ut&&!!E.transmissionMap,tt=ut&&!!E.thicknessMap,Nt=!!E.gradientMap,pt=!!E.alphaMap,Ot=E.alphaTest>0,$t=!!E.alphaHash,_t=!!E.extensions;let Jt=Hi;E.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Jt=n.toneMapping);const Zt={shaderID:D,shaderType:E.type,shaderName:E.name,vertexShader:lt,fragmentShader:yt,defines:E.defines,customVertexShaderID:Rt,customFragmentShaderID:Y,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&k._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&k.instanceColor!==null,instancingMorph:Vt&&k.morphTexture!==null,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:re,matcap:pe,envMap:ae,envMapMode:ae&&O.mapping,envMapCubeUVHeight:M,aoMap:ge,lightMap:Se,bumpMap:_e,normalMap:Ie,displacementMap:Re,emissiveMap:Ze,normalMapObjectSpace:Ie&&E.normalMapType===ig,normalMapTangentSpace:Ie&&E.normalMapType===Ru,packedNormalMap:Ie&&E.normalMapType===Ru&&Zy(E.normalMap.format),metalnessMap:ve,roughnessMap:Je,anisotropy:nt,anisotropyMap:mt,clearcoat:sn,clearcoatMap:Et,clearcoatNormalMap:It,clearcoatRoughnessMap:gt,dispersion:Le,retroreflection:W,iridescence:C,iridescenceMap:vt,iridescenceThicknessMap:Ut,sheen:rt,sheenColorMap:Kt,sheenRoughnessMap:zt,specularMap:Lt,specularColorMap:ee,specularIntensityMap:se,transmission:ut,transmissionMap:de,thicknessMap:tt,gradientMap:Nt,opaque:E.transparent===!1&&E.blending===xr&&E.alphaToCoverage===!1,alphaMap:pt,alphaTest:Ot,alphaHash:$t,combine:E.combine,mapUv:re&&m(E.map.channel),aoMapUv:ge&&m(E.aoMap.channel),lightMapUv:Se&&m(E.lightMap.channel),bumpMapUv:_e&&m(E.bumpMap.channel),normalMapUv:Ie&&m(E.normalMap.channel),displacementMapUv:Re&&m(E.displacementMap.channel),emissiveMapUv:Ze&&m(E.emissiveMap.channel),metalnessMapUv:ve&&m(E.metalnessMap.channel),roughnessMapUv:Je&&m(E.roughnessMap.channel),anisotropyMapUv:mt&&m(E.anisotropyMap.channel),clearcoatMapUv:Et&&m(E.clearcoatMap.channel),clearcoatNormalMapUv:It&&m(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&m(E.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&m(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&m(E.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&m(E.sheenColorMap.channel),sheenRoughnessMapUv:zt&&m(E.sheenRoughnessMap.channel),specularMapUv:Lt&&m(E.specularMap.channel),specularColorMapUv:ee&&m(E.specularColorMap.channel),specularIntensityMapUv:se&&m(E.specularIntensityMap.channel),transmissionMapUv:de&&m(E.transmissionMap.channel),thicknessMapUv:tt&&m(E.thicknessMap.channel),alphaMapUv:pt&&m(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ie||nt),vertexNormals:!!N.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(re||pt),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||N.attributes.normal===void 0&&Ie===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Tt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:et,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Jt,decodeVideoTexture:re&&E.map.isVideoTexture===!0&&Fe.getTransfer(E.map.colorSpace)===We,decodeVideoTextureEmissive:Ze&&E.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(E.emissiveMap.colorSpace)===We,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===fi,flipSided:E.side===Yn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:_t&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&E.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function p(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const w in E.defines)x.push(w),x.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(g(x,E),S(x,E),x.push(n.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function g(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numSunLights),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numSunLightShadows),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function S(E,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),E.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),E.push(r.mask)}function L(E){const x=f[E.type];let w;if(x){const B=qn[x];w=Ys.clone(B.uniforms)}else w=E.uniforms;return w}function b(E,x){let w=c.get(x);return w!==void 0?++w.usedTimes:(w=new Xy(n,x,E,s),u.push(w),c.set(x,w)),w}function A(E){if(--E.usedTimes===0){const x=u.indexOf(E);u[x]=u[u.length-1],u.pop(),c.delete(E.cacheKey),E.destroy()}}function R(E){a.remove(E)}function H(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:L,acquireProgram:b,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:H}}function jy(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Qy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function af(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lf(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,p,g){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:m,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},n[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=m,S.materialVariant=r(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=p,S.group=g),t++,S}function l(d,f,m,_,p,g,S){S.reversedDepth===!0&&(p=-p);const L=a(d,f,m,_,p,g);m.transmission>0?i.push(L):m.transparent===!0?s.push(L):e.push(L)}function u(d,f,m,_,p,g){const S=a(d,f,m,_,p,g);m.transmission>0?i.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function c(d,f){e.length>1&&e.sort(d||Qy),i.length>1&&i.sort(f||af),s.length>1&&s.sort(f||af)}function h(){for(let d=t,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:u,finish:h,sort:c}}function tM(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new lf,n.set(i,[r])):s>=o.length?(r=new lf,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function eM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new Wt};break;case"SpotLight":e={position:new K,direction:new K,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function nM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let iM=0;function sM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function oM(n){const t=new eM,e=nM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new K);const s=new K,o=new qe,r=new qe;function a(u){let c=0,h=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,S=0,L=0,b=0,A=0,R=0,H=0,E=0,x=0,w=0;u.sort(sM);for(let k=0,X=u.length;k<X;k++){const q=u[k],N=q.color,z=q.intensity,T=q.distance;let O=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===qs?O=q.shadow.map.texture:O=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)c+=N.r*z,h+=N.g*z,d+=N.b*z;else if(q.isLightProbe){for(let M=0;M<9;M++)i.probe[M].addScaledVector(q.sh.coefficients[M],z);w++}else if(q.isSunLight){const M=t.get(q);if(M.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){const D=q.shadow,P=e.get(q);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[m]=P,i.sunShadowMap[m]=O;const J=D.getViewportCount();for(let et=0;et<J;et++)i.sunShadowMatrix[_+et]=D.getMatrix(et),i.sunShadowCascade[_+et]=D._cascadeData[et];_+=J,m++}i.sun[f]=M,f++}else if(q.isDirectionalLight){const M=t.get(q);if(M.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){const D=q.shadow,P=e.get(q);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,i.directionalShadow[p]=P,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=q.shadow.matrix,A++}i.directional[p]=M,p++}else if(q.isSpotLight){const M=t.get(q);M.position.setFromMatrixPosition(q.matrixWorld),M.color.copy(N).multiplyScalar(z),M.distance=T,M.coneCos=Math.cos(q.angle),M.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),M.decay=q.decay,i.spot[S]=M;const D=q.shadow;if(q.map&&(i.spotLightMap[E]=q.map,E++,D.updateMatrices(q),q.castShadow&&x++),i.spotLightMatrix[S]=D.matrix,q.castShadow){const P=e.get(q);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,i.spotShadow[S]=P,i.spotShadowMap[S]=O,H++}S++}else if(q.isRectAreaLight){const M=t.get(q);M.color.copy(N).multiplyScalar(z),M.halfWidth.set(q.width*.5,0,0),M.halfHeight.set(0,q.height*.5,0),i.rectArea[L]=M,L++}else if(q.isPointLight){const M=t.get(q);if(M.color.copy(q.color).multiplyScalar(q.intensity),M.distance=q.distance,M.decay=q.decay,q.castShadow){const D=q.shadow,P=e.get(q);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,P.shadowCameraNear=D.camera.near,P.shadowCameraFar=D.camera.far,i.pointShadow[g]=P,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=q.shadow.matrix,R++}i.point[g]=M,g++}else if(q.isHemisphereLight){const M=t.get(q);M.skyColor.copy(q.color).multiplyScalar(z),M.groundColor.copy(q.groundColor).multiplyScalar(z),i.hemi[b]=M,b++}}L>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const B=i.hash;(B.sunLength!==f||B.directionalLength!==p||B.pointLength!==g||B.spotLength!==S||B.rectAreaLength!==L||B.hemiLength!==b||B.numSunShadows!==m||B.numDirectionalShadows!==A||B.numPointShadows!==R||B.numSpotShadows!==H||B.numSpotMaps!==E||B.numLightProbes!==w)&&(i.sun.length=f,i.directional.length=p,i.spot.length=S,i.rectArea.length=L,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=H,i.spotShadowMap.length=H,i.spotLightMatrix.length=H+E-x,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=w,B.sunLength=f,B.directionalLength=p,B.pointLength=g,B.spotLength=S,B.rectAreaLength=L,B.hemiLength=b,B.numSunShadows=m,B.numDirectionalShadows=A,B.numPointShadows=R,B.numSpotShadows=H,B.numSpotMaps=E,B.numLightProbes=w,i.version=iM++)}function l(u,c){let h=0,d=0,f=0,m=0,_=0,p=0;const g=c.matrixWorldInverse;for(let S=0,L=u.length;S<L;S++){const b=u[S];if(b.isSunLight){const A=i.sun[h];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),h++}else if(b.isDirectionalLight){const A=i.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(b.isSpotLight){const A=i.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(b.isRectAreaLight){const A=i.rectArea[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),r.identity(),o.copy(b.matrixWorld),o.premultiply(g),r.extractRotation(o),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),_++}else if(b.isPointLight){const A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function cf(n){const t=new oM(n),e=[],i=[],s=[];function o(d){h.camera=d,e.length=0,i.length=0,s.length=0}function r(d){e.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){t.setup(e)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function rM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new cf(n),t.set(s,[a])):o>=r.length?(a=new cf(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const aM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lM=`uniform sampler2D shadow_pass;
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
}`,cM=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],uM=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],uf=new qe,sr=new K,mc=new K;function dM(n,t,e){let i=new Sd;const s=new ne,o=new ne,r=new Ke,a=new lv,l=new cv,u={},c=e.maxTextureSize,h={[$s]:Yn,[Yn]:$s,[fi]:fi},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:aM,fragmentShader:lM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new tn;m.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ie(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let g=this.type;this.render=function(R,H,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===Um&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);const x=n.getRenderTarget(),w=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),k=n.state;k.setBlending(zi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const X=g!==this.type;X&&H.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(N=>N.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,N=R.length;q<N;q++){const z=R[q],T=z.shadow;if(T===void 0){me("WebGLShadowMap:",z,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);const O=T.getFrameExtents();s.multiply(O),o.copy(T.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/O.x),s.x=o.x*O.x,T.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/O.y),s.y=o.y*O.y,T.mapSize.y=o.y));const M=n.state.buffers.depth.getReversed();if(T.camera._reversedDepth=M,T.map===null||X===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===pr){if(z.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new An(s.x,s.y,{format:qs,type:Fn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),T.map.texture.name=z.name+".shadowMap",T.map.depthTexture=new Ur(s.x,s.y,Fi),T.map.depthTexture.name=z.name+".shadowMapDepth",T.map.depthTexture.format=as,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=En,T.map.depthTexture.magFilter=En}else z.isPointLight?(T.map=new e0(s.x),T.map.depthTexture=new iv(s.x,Gi)):(T.map=new An(s.x,s.y),T.map.depthTexture=new Ur(s.x,s.y,Gi)),T.map.depthTexture.name=z.name+".shadowMap",T.map.depthTexture.format=as,this.type===_r?(T.map.depthTexture.compareFunction=M?xd:_d,T.map.depthTexture.minFilter=xn,T.map.depthTexture.magFilter=xn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=En,T.map.depthTexture.magFilter=En);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);const D=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();z.isPointLight!==!0&&T.updateMatrices(z,E);for(let P=0;P<D;P++){const J=T.getCamera(P);if(z.isPointLight){const et=T.camera,lt=T.matrix,yt=z.distance||et.far;yt!==et.far&&(et.far=yt,et.updateProjectionMatrix()),sr.setFromMatrixPosition(z.matrixWorld),et.position.copy(sr),mc.copy(et.position),mc.add(cM[P]),et.up.copy(uM[P]),et.lookAt(mc),et.updateMatrixWorld(),lt.makeTranslation(-sr.x,-sr.y,-sr.z),uf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),T._frustum.setFromProjectionMatrix(uf,et.coordinateSystem,et.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)n.setRenderTarget(T.map,P),n.clear();else{P===0&&(n.setRenderTarget(T.map),n.clear());const et=T.getViewport(P);r.set(o.x*et.x,o.y*et.y,o.x*et.z,o.y*et.w),k.viewport(r)}i=T.getFrustum(P),b(H,E,J,z,this.type)}T.isPointLightShadow!==!0&&this.type===pr&&S(T,E),T.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(x,w,B)};function S(R,H){const E=t.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new An(s.x,s.y,{format:qs,type:Fn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(H,null,E,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(H,null,E,f,_,null)}function L(R,H,E,x){let w=null;const B=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)w=B;else if(w=E.isPointLight===!0?l:a,n.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0||H.alphaToCoverage===!0){const k=w.uuid,X=H.uuid;let q=u[k];q===void 0&&(q={},u[k]=q);let N=q[X];N===void 0&&(N=w.clone(),q[X]=N,H.addEventListener("dispose",A)),w=N}if(w.visible=H.visible,w.wireframe=H.wireframe,x===pr?w.side=H.shadowSide!==null?H.shadowSide:H.side:w.side=H.shadowSide!==null?H.shadowSide:h[H.side],w.alphaMap=H.alphaMap,w.alphaTest=H.alphaToCoverage===!0?.5:H.alphaTest,w.map=H.map,w.clipShadows=H.clipShadows,w.clippingPlanes=H.clippingPlanes,w.clipIntersection=H.clipIntersection,w.displacementMap=H.displacementMap,w.displacementScale=H.displacementScale,w.displacementBias=H.displacementBias,w.wireframeLinewidth=H.wireframeLinewidth,w.linewidth=H.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const k=n.properties.get(w);k.light=E}return w}function b(R,H,E,x,w){if(R.visible===!1)return;if(R.layers.test(H.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===pr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);const X=t.update(R),q=R.material;if(Array.isArray(q)){const N=X.groups;for(let z=0,T=N.length;z<T;z++){const O=N[z],M=q[O.materialIndex];if(M&&M.visible){const D=L(R,M,x,w);R.onBeforeShadow(n,R,H,E,X,D,O),n.renderBufferDirect(E,null,X,D,R,O),R.onAfterShadow(n,R,H,E,X,D,O)}}}else if(q.visible){const N=L(R,q,x,w);R.onBeforeShadow(n,R,H,E,X,N,null),n.renderBufferDirect(E,null,X,N,R,null),R.onAfterShadow(n,R,H,E,X,N,null)}}const k=R.children;for(let X=0,q=k.length;X<q;X++)b(k[X],H,E,x,w)}function A(R){R.target.removeEventListener("dispose",A);for(const E in u){const x=u[E],w=R.target.uuid;w in x&&(x[w].dispose(),delete x[w])}}}function hM(n,t){function e(){let tt=!1;const Nt=new Ke;let pt=null;const Ot=new Ke(0,0,0,0);return{setMask:function($t){pt!==$t&&!tt&&(n.colorMask($t,$t,$t,$t),pt=$t)},setLocked:function($t){tt=$t},setClear:function($t,_t,Jt,Zt,Ve){Ve===!0&&($t*=Zt,_t*=Zt,Jt*=Zt),Nt.set($t,_t,Jt,Zt),Ot.equals(Nt)===!1&&(n.clearColor($t,_t,Jt,Zt),Ot.copy(Nt))},reset:function(){tt=!1,pt=null,Ot.set(-1,0,0,0)}}}function i(){let tt=!1,Nt=!1,pt=null,Ot=null,$t=null;return{setReversed:function(_t){if(Nt!==_t){const Jt=t.get("EXT_clip_control");_t?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),Nt=_t;const Zt=$t;$t=null,this.setClear(Zt)}},getReversed:function(){return Nt},setTest:function(_t){_t?Q(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(_t){pt!==_t&&!tt&&(n.depthMask(_t),pt=_t)},setFunc:function(_t){if(Nt&&(_t=pg[_t]),Ot!==_t){switch(_t){case $c:n.depthFunc(n.NEVER);break;case Xc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case Ar:n.depthFunc(n.LEQUAL);break;case Yc:n.depthFunc(n.EQUAL);break;case Kc:n.depthFunc(n.GEQUAL);break;case Zc:n.depthFunc(n.GREATER);break;case Jc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ot=_t}},setLocked:function(_t){tt=_t},setClear:function(_t){$t!==_t&&($t=_t,Nt&&(_t=1-_t),n.clearDepth(_t))},reset:function(){tt=!1,pt=null,Ot=null,$t=null,Nt=!1}}}function s(){let tt=!1,Nt=null,pt=null,Ot=null,$t=null,_t=null,Jt=null,Zt=null,Ve=null;return{setTest:function(ke){tt||(ke?Q(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(ke){Nt!==ke&&!tt&&(n.stencilMask(ke),Nt=ke)},setFunc:function(ke,vn,rn){(pt!==ke||Ot!==vn||$t!==rn)&&(n.stencilFunc(ke,vn,rn),pt=ke,Ot=vn,$t=rn)},setOp:function(ke,vn,rn){(_t!==ke||Jt!==vn||Zt!==rn)&&(n.stencilOp(ke,vn,rn),_t=ke,Jt=vn,Zt=rn)},setLocked:function(ke){tt=ke},setClear:function(ke){Ve!==ke&&(n.clearStencil(ke),Ve=ke)},reset:function(){tt=!1,Nt=null,pt=null,Ot=null,$t=null,_t=null,Jt=null,Zt=null,Ve=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},h={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,S=null,L=null,b=null,A=null,R=null,H=null,E=new Wt(0,0,0),x=0,w=!1,B=null,k=null,X=null,q=null,N=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let T=!1,O=0;const M=n.getParameter(n.VERSION);M.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(M)[1]),T=O>=1):M.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),T=O>=2);let D=null,P={};const J=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),lt=new Ke().fromArray(J),yt=new Ke().fromArray(et);function Rt(tt,Nt,pt,Ot){const $t=new Uint8Array(4),_t=n.createTexture();n.bindTexture(tt,_t),n.texParameteri(tt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(tt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<pt;Jt++)tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?n.texImage3D(Nt,0,n.RGBA,1,1,Ot,0,n.RGBA,n.UNSIGNED_BYTE,$t):n.texImage2D(Nt+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$t);return _t}const Y={};Y[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),r.setFunc(Ar),_e(!1),Ie(nh),Q(n.CULL_FACE),ge(zi);function Q(tt){c[tt]!==!0&&(n.enable(tt),c[tt]=!0)}function Tt(tt){c[tt]!==!1&&(n.disable(tt),c[tt]=!1)}function Vt(tt,Nt){return d[tt]!==Nt?(n.bindFramebuffer(tt,Nt),d[tt]=Nt,tt===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Nt),tt===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Nt),!0):!1}function Ct(tt,Nt){let pt=m,Ot=!1;if(tt){pt=f.get(Nt),pt===void 0&&(pt=[],f.set(Nt,pt));const $t=tt.textures;if(pt.length!==$t.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Jt=$t.length;_t<Jt;_t++)pt[_t]=n.COLOR_ATTACHMENT0+_t;pt.length=$t.length,Ot=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,Ot=!0);Ot&&n.drawBuffers(pt)}function re(tt){return _!==tt?(n.useProgram(tt),_=tt,!0):!1}const pe={[Co]:n.FUNC_ADD,[Om]:n.FUNC_SUBTRACT,[Fm]:n.FUNC_REVERSE_SUBTRACT};pe[km]=n.MIN,pe[Bm]=n.MAX;const ae={[zm]:n.ZERO,[Hm]:n.ONE,[Gm]:n.SRC_COLOR,[Ep]:n.SRC_ALPHA,[Ym]:n.SRC_ALPHA_SATURATE,[Xm]:n.DST_COLOR,[Wm]:n.DST_ALPHA,[Vm]:n.ONE_MINUS_SRC_COLOR,[Tp]:n.ONE_MINUS_SRC_ALPHA,[qm]:n.ONE_MINUS_DST_COLOR,[$m]:n.ONE_MINUS_DST_ALPHA,[Km]:n.CONSTANT_COLOR,[Zm]:n.ONE_MINUS_CONSTANT_COLOR,[Jm]:n.CONSTANT_ALPHA,[jm]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(tt,Nt,pt,Ot,$t,_t,Jt,Zt,Ve,ke){if(tt===zi){p===!0&&(Tt(n.BLEND),p=!1);return}if(p===!1&&(Q(n.BLEND),p=!0),tt!==Nm){if(tt!==g||ke!==w){if((S!==Co||A!==Co)&&(n.blendEquation(n.FUNC_ADD),S=Co,A=Co),ke)switch(tt){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tl:n.blendFunc(n.ONE,n.ONE);break;case ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",tt);break}else switch(tt){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ih:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",tt);break}L=null,b=null,R=null,H=null,E.set(0,0,0),x=0,g=tt,w=ke}return}$t=$t||Nt,_t=_t||pt,Jt=Jt||Ot,(Nt!==S||$t!==A)&&(n.blendEquationSeparate(pe[Nt],pe[$t]),S=Nt,A=$t),(pt!==L||Ot!==b||_t!==R||Jt!==H)&&(n.blendFuncSeparate(ae[pt],ae[Ot],ae[_t],ae[Jt]),L=pt,b=Ot,R=_t,H=Jt),(Zt.equals(E)===!1||Ve!==x)&&(n.blendColor(Zt.r,Zt.g,Zt.b,Ve),E.copy(Zt),x=Ve),g=tt,w=!1}function Se(tt,Nt){tt.side===fi?Tt(n.CULL_FACE):Q(n.CULL_FACE);let pt=tt.side===Yn;Nt&&(pt=!pt),_e(pt),tt.blending===xr&&tt.transparent===!1?ge(zi):ge(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),r.setFunc(tt.depthFunc),r.setTest(tt.depthTest),r.setMask(tt.depthWrite),o.setMask(tt.colorWrite);const Ot=tt.stencilWrite;a.setTest(Ot),Ot&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),Ze(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(tt){B!==tt&&(tt?n.frontFace(n.CW):n.frontFace(n.CCW),B=tt)}function Ie(tt){tt!==Dm?(Q(n.CULL_FACE),tt!==k&&(tt===nh?n.cullFace(n.BACK):tt===Im?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),k=tt}function Re(tt){tt!==X&&(T&&n.lineWidth(tt),X=tt)}function Ze(tt,Nt,pt){tt?(Q(n.POLYGON_OFFSET_FILL),(q!==Nt||N!==pt)&&(q=Nt,N=pt,r.getReversed()&&(Nt=-Nt),n.polygonOffset(Nt,pt))):Tt(n.POLYGON_OFFSET_FILL)}function ve(tt){tt?Q(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function Je(tt){tt===void 0&&(tt=n.TEXTURE0+z-1),D!==tt&&(n.activeTexture(tt),D=tt)}function nt(tt,Nt,pt){pt===void 0&&(D===null?pt=n.TEXTURE0+z-1:pt=D);let Ot=P[pt];Ot===void 0&&(Ot={type:void 0,texture:void 0},P[pt]=Ot),(Ot.type!==tt||Ot.texture!==Nt)&&(D!==pt&&(n.activeTexture(pt),D=pt),n.bindTexture(tt,Nt||Y[tt]),Ot.type=tt,Ot.texture=Nt)}function sn(){const tt=P[D];tt!==void 0&&tt.type!==void 0&&(n.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function Le(){try{n.compressedTexImage2D(...arguments)}catch(tt){ze("WebGLState:",tt)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(tt){ze("WebGLState:",tt)}}function C(){try{n.texSubImage2D(...arguments)}catch(tt){ze("WebGLState:",tt)}}function rt(){try{n.texSubImage3D(...arguments)}catch(tt){ze("WebGLState:",tt)}}function ut(){try{n.compressedTexSubImage2D(...arguments)}catch(tt){ze("WebGLState:",tt)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(tt){ze("WebGLState:",tt)}}function Et(){try{n.texStorage2D(...arguments)}catch(tt){ze("WebGLState:",tt)}}function It(){try{n.texStorage3D(...arguments)}catch(tt){ze("WebGLState:",tt)}}function gt(){try{n.texImage2D(...arguments)}catch(tt){ze("WebGLState:",tt)}}function vt(){try{n.texImage3D(...arguments)}catch(tt){ze("WebGLState:",tt)}}function Ut(tt){return h[tt]!==void 0?h[tt]:n.getParameter(tt)}function Kt(tt,Nt){h[tt]!==Nt&&(n.pixelStorei(tt,Nt),h[tt]=Nt)}function zt(tt){lt.equals(tt)===!1&&(n.scissor(tt.x,tt.y,tt.z,tt.w),lt.copy(tt))}function Lt(tt){yt.equals(tt)===!1&&(n.viewport(tt.x,tt.y,tt.z,tt.w),yt.copy(tt))}function ee(tt,Nt){let pt=u.get(Nt);pt===void 0&&(pt=new WeakMap,u.set(Nt,pt));let Ot=pt.get(tt);Ot===void 0&&(Ot=n.getUniformBlockIndex(Nt,tt.name),pt.set(tt,Ot))}function se(tt,Nt){const Ot=u.get(Nt).get(tt);l.get(Nt)!==Ot&&(n.uniformBlockBinding(Nt,Ot,tt.__bindingPointIndex),l.set(Nt,Ot))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},D=null,P={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,S=null,L=null,b=null,A=null,R=null,H=null,E=new Wt(0,0,0),x=0,w=!1,B=null,k=null,X=null,q=null,N=null,lt.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Q,disable:Tt,bindFramebuffer:Vt,drawBuffers:Ct,useProgram:re,setBlending:ge,setMaterial:Se,setFlipSided:_e,setCullFace:Ie,setLineWidth:Re,setPolygonOffset:Ze,setScissorTest:ve,activeTexture:Je,bindTexture:nt,unbindTexture:sn,compressedTexImage2D:Le,compressedTexImage3D:W,texImage2D:gt,texImage3D:vt,pixelStorei:Kt,getParameter:Ut,updateUBOMapping:ee,uniformBlockBinding:se,texStorage2D:Et,texStorage3D:It,texSubImage2D:C,texSubImage3D:rt,compressedTexSubImage2D:ut,compressedTexSubImage3D:mt,scissor:zt,viewport:Lt,reset:de}}function fM(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ne,c=new WeakMap,h=new Set;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(W,C){return m?new OffscreenCanvas(W,C):Dr("canvas")}function p(W,C,rt){let ut=1;const mt=Le(W);if((mt.width>rt||mt.height>rt)&&(ut=rt/Math.max(mt.width,mt.height)),ut<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){const Et=Math.floor(ut*mt.width),It=Math.floor(ut*mt.height);d===void 0&&(d=_(Et,It));const gt=C?_(Et,It):d;return gt.width=Et,gt.height=It,gt.getContext("2d").drawImage(W,0,0,Et,It),me("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Et+"x"+It+")."),gt}else return"data"in W&&me("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),W;return W}function g(W){return W.generateMipmaps}function S(W){n.generateMipmap(W)}function L(W){return W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?n.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(W,C,rt,ut,mt,Et=!1){if(W!==null){if(n[W]!==void 0)return n[W];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let It;ut&&(It=t.get("EXT_texture_norm16"),It||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=C;if(C===n.RED&&(rt===n.FLOAT&&(gt=n.R32F),rt===n.HALF_FLOAT&&(gt=n.R16F),rt===n.UNSIGNED_BYTE&&(gt=n.R8),rt===n.UNSIGNED_SHORT&&It&&(gt=It.R16_EXT),rt===n.SHORT&&It&&(gt=It.R16_SNORM_EXT)),C===n.RED_INTEGER&&(rt===n.UNSIGNED_BYTE&&(gt=n.R8UI),rt===n.UNSIGNED_SHORT&&(gt=n.R16UI),rt===n.UNSIGNED_INT&&(gt=n.R32UI),rt===n.BYTE&&(gt=n.R8I),rt===n.SHORT&&(gt=n.R16I),rt===n.INT&&(gt=n.R32I)),C===n.RG&&(rt===n.FLOAT&&(gt=n.RG32F),rt===n.HALF_FLOAT&&(gt=n.RG16F),rt===n.UNSIGNED_BYTE&&(gt=n.RG8),rt===n.UNSIGNED_SHORT&&It&&(gt=It.RG16_EXT),rt===n.SHORT&&It&&(gt=It.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(rt===n.UNSIGNED_BYTE&&(gt=n.RG8UI),rt===n.UNSIGNED_SHORT&&(gt=n.RG16UI),rt===n.UNSIGNED_INT&&(gt=n.RG32UI),rt===n.BYTE&&(gt=n.RG8I),rt===n.SHORT&&(gt=n.RG16I),rt===n.INT&&(gt=n.RG32I)),C===n.RGB_INTEGER&&(rt===n.UNSIGNED_BYTE&&(gt=n.RGB8UI),rt===n.UNSIGNED_SHORT&&(gt=n.RGB16UI),rt===n.UNSIGNED_INT&&(gt=n.RGB32UI),rt===n.BYTE&&(gt=n.RGB8I),rt===n.SHORT&&(gt=n.RGB16I),rt===n.INT&&(gt=n.RGB32I)),C===n.RGBA_INTEGER&&(rt===n.UNSIGNED_BYTE&&(gt=n.RGBA8UI),rt===n.UNSIGNED_SHORT&&(gt=n.RGBA16UI),rt===n.UNSIGNED_INT&&(gt=n.RGBA32UI),rt===n.BYTE&&(gt=n.RGBA8I),rt===n.SHORT&&(gt=n.RGBA16I),rt===n.INT&&(gt=n.RGBA32I)),C===n.RGB&&(rt===n.UNSIGNED_SHORT&&It&&(gt=It.RGB16_EXT),rt===n.SHORT&&It&&(gt=It.RGB16_SNORM_EXT),rt===n.UNSIGNED_INT_5_9_9_9_REV&&(gt=n.RGB9_E5),rt===n.UNSIGNED_INT_10F_11F_11F_REV&&(gt=n.R11F_G11F_B10F)),C===n.RGBA){const vt=Et?sl:Fe.getTransfer(mt);rt===n.FLOAT&&(gt=n.RGBA32F),rt===n.HALF_FLOAT&&(gt=n.RGBA16F),rt===n.UNSIGNED_BYTE&&(gt=vt===We?n.SRGB8_ALPHA8:n.RGBA8),rt===n.UNSIGNED_SHORT&&It&&(gt=It.RGBA16_EXT),rt===n.SHORT&&It&&(gt=It.RGBA16_SNORM_EXT),rt===n.UNSIGNED_SHORT_4_4_4_4&&(gt=n.RGBA4),rt===n.UNSIGNED_SHORT_5_5_5_1&&(gt=n.RGB5_A1)}return(gt===n.R16F||gt===n.R32F||gt===n.RG16F||gt===n.RG32F||gt===n.RGBA16F||gt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function A(W,C){let rt;return W?C===null||C===Gi||C===Pr?rt=n.DEPTH24_STENCIL8:C===Fi?rt=n.DEPTH32F_STENCIL8:C===Rr&&(rt=n.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Gi||C===Pr?rt=n.DEPTH_COMPONENT24:C===Fi?rt=n.DEPTH_COMPONENT32F:C===Rr&&(rt=n.DEPTH_COMPONENT16),rt}function R(W,C){return g(W)===!0||W.isFramebufferTexture&&W.minFilter!==En&&W.minFilter!==xn?Math.log2(Math.max(C.width,C.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?C.mipmaps.length:1}function H(W){const C=W.target;C.removeEventListener("dispose",H),x(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&h.delete(C)}function E(W){const C=W.target;C.removeEventListener("dispose",E),B(C)}function x(W){const C=i.get(W);if(C.__webglInit===void 0)return;const rt=W.source,ut=f.get(rt);if(ut){const mt=ut[C.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&w(W),Object.keys(ut).length===0&&f.delete(rt)}i.remove(W)}function w(W){const C=i.get(W);n.deleteTexture(C.__webglTexture);const rt=W.source,ut=f.get(rt);delete ut[C.__cacheKey],r.memory.textures--}function B(W){const C=i.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),i.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(C.__webglFramebuffer[ut]))for(let mt=0;mt<C.__webglFramebuffer[ut].length;mt++)n.deleteFramebuffer(C.__webglFramebuffer[ut][mt]);else n.deleteFramebuffer(C.__webglFramebuffer[ut]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ut])}else{if(Array.isArray(C.__webglFramebuffer))for(let ut=0;ut<C.__webglFramebuffer.length;ut++)n.deleteFramebuffer(C.__webglFramebuffer[ut]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ut=0;ut<C.__webglColorRenderbuffer.length;ut++)C.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ut]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const rt=W.textures;for(let ut=0,mt=rt.length;ut<mt;ut++){const Et=i.get(rt[ut]);Et.__webglTexture&&(n.deleteTexture(Et.__webglTexture),r.memory.textures--),i.remove(rt[ut])}i.remove(W)}let k=0;function X(){k=0}function q(){return k}function N(W){k=W}function z(){const W=k;return W>=s.maxTextures&&me("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,W}function T(W){const C=[];return C.push(W.wrapS),C.push(W.wrapT),C.push(W.wrapR||0),C.push(W.magFilter),C.push(W.minFilter),C.push(W.anisotropy),C.push(W.internalFormat),C.push(W.format),C.push(W.type),C.push(W.generateMipmaps),C.push(W.premultiplyAlpha),C.push(W.flipY),C.push(W.unpackAlignment),C.push(W.colorSpace),C.join()}function O(W,C){const rt=i.get(W);if(W.isVideoTexture&&nt(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&rt.__version!==W.version){const ut=W.image;if(ut===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(rt,W,C);return}}else W.isExternalTexture&&(rt.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture,n.TEXTURE0+C)}function M(W,C){const rt=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&rt.__version!==W.version){Tt(rt,W,C);return}else W.isExternalTexture&&(rt.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,rt.__webglTexture,n.TEXTURE0+C)}function D(W,C){const rt=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&rt.__version!==W.version){Tt(rt,W,C);return}e.bindTexture(n.TEXTURE_3D,rt.__webglTexture,n.TEXTURE0+C)}function P(W,C){const rt=i.get(W);if(W.isCubeDepthTexture!==!0&&W.version>0&&rt.__version!==W.version){Vt(rt,W,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture,n.TEXTURE0+C)}const J={[Cr]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[jc]:n.MIRRORED_REPEAT},et={[En]:n.NEAREST,[eg]:n.NEAREST_MIPMAP_NEAREST,[Kr]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Fl]:n.LINEAR_MIPMAP_NEAREST,[Gs]:n.LINEAR_MIPMAP_LINEAR},lt={[og]:n.NEVER,[ug]:n.ALWAYS,[rg]:n.LESS,[_d]:n.LEQUAL,[ag]:n.EQUAL,[xd]:n.GEQUAL,[lg]:n.GREATER,[cg]:n.NOTEQUAL};function yt(W,C){if(C.type===Fi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===xn||C.magFilter===Fl||C.magFilter===Kr||C.magFilter===Gs||C.minFilter===xn||C.minFilter===Fl||C.minFilter===Kr||C.minFilter===Gs)&&me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(W,n.TEXTURE_WRAP_S,J[C.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,J[C.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,J[C.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,et[C.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,et[C.minFilter]),C.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,lt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===En||C.minFilter!==Kr&&C.minFilter!==Gs||C.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(W,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Rt(W,C){let rt=!1;W.__webglInit===void 0&&(W.__webglInit=!0,C.addEventListener("dispose",H));const ut=C.source;let mt=f.get(ut);mt===void 0&&(mt={},f.set(ut,mt));const Et=T(C);if(Et!==W.__cacheKey){mt[Et]===void 0&&(mt[Et]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,rt=!0),mt[Et].usedTimes++;const It=mt[W.__cacheKey];It!==void 0&&(mt[W.__cacheKey].usedTimes--,It.usedTimes===0&&w(C)),W.__cacheKey=Et,W.__webglTexture=mt[Et].texture}return rt}function Y(W,C,rt){return Math.floor(Math.floor(W/rt)/C)}function Q(W,C,rt,ut){const Et=W.updateRanges;if(Et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,rt,ut,C.data);else{Et.sort((Kt,zt)=>Kt.start-zt.start);let It=0;for(let Kt=1;Kt<Et.length;Kt++){const zt=Et[It],Lt=Et[Kt],ee=zt.start+zt.count,se=Y(Lt.start,C.width,4),de=Y(zt.start,C.width,4);Lt.start<=ee+1&&se===de&&Y(Lt.start+Lt.count-1,C.width,4)===se?zt.count=Math.max(zt.count,Lt.start+Lt.count-zt.start):(++It,Et[It]=Lt)}Et.length=It+1;const gt=e.getParameter(n.UNPACK_ROW_LENGTH),vt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Kt=0,zt=Et.length;Kt<zt;Kt++){const Lt=Et[Kt],ee=Math.floor(Lt.start/4),se=Math.ceil(Lt.count/4),de=ee%C.width,tt=Math.floor(ee/C.width),Nt=se,pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,de),e.pixelStorei(n.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(n.TEXTURE_2D,0,de,tt,Nt,pt,rt,ut,C.data)}W.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,gt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function Tt(W,C,rt){let ut=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ut=n.TEXTURE_3D);const mt=Rt(W,C),Et=C.source;e.bindTexture(ut,W.__webglTexture,n.TEXTURE0+rt);const It=i.get(Et);if(Et.version!==It.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+rt),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const pt=Fe.getPrimaries(Fe.workingColorSpace),Ot=C.colorSpace===bs?null:Fe.getPrimaries(C.colorSpace),$t=C.colorSpace===bs||pt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let vt=p(C.image,!1,s.maxTextureSize);vt=sn(C,vt);const Ut=o.convert(C.format,C.colorSpace),Kt=o.convert(C.type);let zt=b(C.internalFormat,Ut,Kt,C.normalized,C.colorSpace,C.isVideoTexture);yt(ut,C);let Lt;const ee=C.mipmaps,se=C.isVideoTexture!==!0,de=It.__version===void 0||mt===!0,tt=Et.dataReady,Nt=R(C,vt);if(C.isDepthTexture)zt=A(C.format===Vs,C.type),de&&(se?e.texStorage2D(n.TEXTURE_2D,1,zt,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,zt,vt.width,vt.height,0,Ut,Kt,null));else if(C.isDataTexture)if(ee.length>0){se&&de&&e.texStorage2D(n.TEXTURE_2D,Nt,zt,ee[0].width,ee[0].height);for(let pt=0,Ot=ee.length;pt<Ot;pt++)Lt=ee[pt],se?tt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Lt.width,Lt.height,Ut,Kt,Lt.data):e.texImage2D(n.TEXTURE_2D,pt,zt,Lt.width,Lt.height,0,Ut,Kt,Lt.data);C.generateMipmaps=!1}else se?(de&&e.texStorage2D(n.TEXTURE_2D,Nt,zt,vt.width,vt.height),tt&&Q(C,vt,Ut,Kt)):e.texImage2D(n.TEXTURE_2D,0,zt,vt.width,vt.height,0,Ut,Kt,vt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){se&&de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,zt,ee[0].width,ee[0].height,vt.depth);for(let pt=0,Ot=ee.length;pt<Ot;pt++)if(Lt=ee[pt],C.format!==Ei)if(Ut!==null)if(se){if(tt)if(C.layerUpdates.size>0){const $t=Hh(Lt.width,Lt.height,C.format,C.type);for(const _t of C.layerUpdates){const Jt=Lt.data.subarray(_t*$t/Lt.data.BYTES_PER_ELEMENT,(_t+1)*$t/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,_t,Lt.width,Lt.height,1,Ut,Jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Lt.width,Lt.height,vt.depth,Ut,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,zt,Lt.width,Lt.height,vt.depth,0,Lt.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Lt.width,Lt.height,vt.depth,Ut,Kt,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,zt,Lt.width,Lt.height,vt.depth,0,Ut,Kt,Lt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{se&&de&&e.texStorage2D(n.TEXTURE_2D,Nt,zt,ee[0].width,ee[0].height);for(let pt=0,Ot=ee.length;pt<Ot;pt++)Lt=ee[pt],C.format!==Ei?Ut!==null?se?tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,Lt.width,Lt.height,Ut,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,zt,Lt.width,Lt.height,0,Lt.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?tt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Lt.width,Lt.height,Ut,Kt,Lt.data):e.texImage2D(n.TEXTURE_2D,pt,zt,Lt.width,Lt.height,0,Ut,Kt,Lt.data)}else if(C.isDataArrayTexture)if(se){if(de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,zt,vt.width,vt.height,vt.depth),tt)if(C.layerUpdates.size>0){const pt=Hh(vt.width,vt.height,C.format,C.type);for(const Ot of C.layerUpdates){const $t=vt.data.subarray(Ot*pt/vt.data.BYTES_PER_ELEMENT,(Ot+1)*pt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ot,vt.width,vt.height,1,Ut,Kt,$t)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Ut,Kt,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,vt.width,vt.height,vt.depth,0,Ut,Kt,vt.data);else if(C.isData3DTexture)se?(de&&e.texStorage3D(n.TEXTURE_3D,Nt,zt,vt.width,vt.height,vt.depth),tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Ut,Kt,vt.data)):e.texImage3D(n.TEXTURE_3D,0,zt,vt.width,vt.height,vt.depth,0,Ut,Kt,vt.data);else if(C.isFramebufferTexture){if(de)if(se)e.texStorage2D(n.TEXTURE_2D,Nt,zt,vt.width,vt.height);else{let pt=vt.width,Ot=vt.height;for(let $t=0;$t<Nt;$t++)e.texImage2D(n.TEXTURE_2D,$t,zt,pt,Ot,0,Ut,Kt,null),pt>>=1,Ot>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){const pt=n.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),vt.parentNode!==pt){pt.appendChild(vt),h.add(C),pt.onpaint=Ot=>{const $t=Ot.changedElements;for(const _t of h)$t.includes(_t.image)&&(_t.needsUpdate=!0)},pt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,vt);else{const $t=n.RGBA,_t=n.RGBA,Jt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$t,_t,Jt,vt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ee.length>0){if(se&&de){const pt=Le(ee[0]);e.texStorage2D(n.TEXTURE_2D,Nt,zt,pt.width,pt.height)}for(let pt=0,Ot=ee.length;pt<Ot;pt++)Lt=ee[pt],se?tt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Ut,Kt,Lt):e.texImage2D(n.TEXTURE_2D,pt,zt,Ut,Kt,Lt);C.generateMipmaps=!1}else if(se){if(de){const pt=Le(vt);e.texStorage2D(n.TEXTURE_2D,Nt,zt,pt.width,pt.height)}tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,Kt,vt)}else e.texImage2D(n.TEXTURE_2D,0,zt,Ut,Kt,vt);g(C)&&S(ut),It.__version=Et.version,C.onUpdate&&C.onUpdate(C)}W.__version=C.version}function Vt(W,C,rt){if(C.image.length!==6)return;const ut=Rt(W,C),mt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+rt);const Et=i.get(mt);if(mt.version!==Et.__version||ut===!0){e.activeTexture(n.TEXTURE0+rt);const It=Fe.getPrimaries(Fe.workingColorSpace),gt=C.colorSpace===bs?null:Fe.getPrimaries(C.colorSpace),vt=C.colorSpace===bs||It===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Ut=C.isCompressedTexture||C.image[0].isCompressedTexture,Kt=C.image[0]&&C.image[0].isDataTexture,zt=[];for(let _t=0;_t<6;_t++)!Ut&&!Kt?zt[_t]=p(C.image[_t],!0,s.maxCubemapSize):zt[_t]=Kt?C.image[_t].image:C.image[_t],zt[_t]=sn(C,zt[_t]);const Lt=zt[0],ee=o.convert(C.format,C.colorSpace),se=o.convert(C.type),de=b(C.internalFormat,ee,se,C.normalized,C.colorSpace),tt=C.isVideoTexture!==!0,Nt=Et.__version===void 0||ut===!0,pt=mt.dataReady;let Ot=R(C,Lt);yt(n.TEXTURE_CUBE_MAP,C);let $t;if(Ut){tt&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,de,Lt.width,Lt.height);for(let _t=0;_t<6;_t++){$t=zt[_t].mipmaps;for(let Jt=0;Jt<$t.length;Jt++){const Zt=$t[Jt];C.format!==Ei?ee!==null?tt?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Zt.width,Zt.height,ee,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,de,Zt.width,Zt.height,0,Zt.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,Zt.width,Zt.height,ee,se,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,de,Zt.width,Zt.height,0,ee,se,Zt.data)}}}else{if($t=C.mipmaps,tt&&Nt){$t.length>0&&Ot++;const _t=Le(zt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,de,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Kt){tt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,zt[_t].width,zt[_t].height,ee,se,zt[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,de,zt[_t].width,zt[_t].height,0,ee,se,zt[_t].data);for(let Jt=0;Jt<$t.length;Jt++){const Ve=$t[Jt].image[_t].image;tt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,Ve.width,Ve.height,ee,se,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,de,Ve.width,Ve.height,0,ee,se,Ve.data)}}else{tt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ee,se,zt[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,de,ee,se,zt[_t]);for(let Jt=0;Jt<$t.length;Jt++){const Zt=$t[Jt];tt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,ee,se,Zt.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,de,ee,se,Zt.image[_t])}}}g(C)&&S(n.TEXTURE_CUBE_MAP),Et.__version=mt.version,C.onUpdate&&C.onUpdate(C)}W.__version=C.version}function Ct(W,C,rt,ut,mt,Et){const It=o.convert(rt.format,rt.colorSpace),gt=o.convert(rt.type),vt=b(rt.internalFormat,It,gt,rt.normalized,rt.colorSpace),Ut=i.get(C),Kt=i.get(rt);if(Kt.__renderTarget=C,!Ut.__hasExternalTextures){const zt=Math.max(1,C.width>>Et),Lt=Math.max(1,C.height>>Et);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,Et,vt,zt,Lt,C.depth,0,It,gt,null):e.texImage2D(mt,Et,vt,zt,Lt,0,It,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,W),Je(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,mt,Kt.__webglTexture,0,ve(C)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,mt,Kt.__webglTexture,Et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function re(W,C,rt){if(n.bindRenderbuffer(n.RENDERBUFFER,W),C.depthBuffer){const ut=C.depthTexture,mt=ut&&ut.isDepthTexture?ut.type:null,Et=A(C.stencilBuffer,mt),It=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Je(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(C),Et,C.width,C.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(C),Et,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Et,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,W)}else{const ut=C.textures;for(let mt=0;mt<ut.length;mt++){const Et=ut[mt],It=o.convert(Et.format,Et.colorSpace),gt=o.convert(Et.type),vt=b(Et.internalFormat,It,gt,Et.normalized,Et.colorSpace);Je(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(C),vt,C.width,C.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(C),vt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,vt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(W,C,rt){const ut=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,W),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const mt=i.get(C.depthTexture);if(mt.__renderTarget=C,(!mt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ut){if(mt.__webglInit===void 0&&(mt.__webglInit=!0,C.depthTexture.addEventListener("dispose",H)),mt.__webglTexture===void 0){mt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),yt(n.TEXTURE_CUBE_MAP,C.depthTexture);const Ut=o.convert(C.depthTexture.format),Kt=o.convert(C.depthTexture.type);let zt;C.depthTexture.format===as?zt=n.DEPTH_COMPONENT24:C.depthTexture.format===Vs&&(zt=n.DEPTH24_STENCIL8);for(let Lt=0;Lt<6;Lt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,zt,C.width,C.height,0,Ut,Kt,null)}}else O(C.depthTexture,0);const Et=mt.__webglTexture,It=ve(C),gt=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+rt:n.TEXTURE_2D,vt=C.depthTexture.format===Vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===as)Je(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,gt,Et,0,It):n.framebufferTexture2D(n.FRAMEBUFFER,vt,gt,Et,0);else if(C.depthTexture.format===Vs)Je(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,gt,Et,0,It):n.framebufferTexture2D(n.FRAMEBUFFER,vt,gt,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(W){const C=i.get(W),rt=W.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==W.depthTexture){const ut=W.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ut){const mt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ut.removeEventListener("dispose",mt)};ut.addEventListener("dispose",mt),C.__depthDisposeCallback=mt}C.__boundDepthTexture=ut}if(W.depthTexture&&!C.__autoAllocateDepthBuffer)if(rt)for(let ut=0;ut<6;ut++)pe(C.__webglFramebuffer[ut],W,ut);else{const ut=W.texture.mipmaps;ut&&ut.length>0?pe(C.__webglFramebuffer[0],W,0):pe(C.__webglFramebuffer,W,0)}else if(rt){C.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ut]),C.__webglDepthbuffer[ut]===void 0)C.__webglDepthbuffer[ut]=n.createRenderbuffer(),re(C.__webglDepthbuffer[ut],W,!1);else{const mt=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=C.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Et)}}else{const ut=W.texture.mipmaps;if(ut&&ut.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),re(C.__webglDepthbuffer,W,!1);else{const mt=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Et)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(W,C,rt){const ut=i.get(W);C!==void 0&&Ct(ut.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),rt!==void 0&&ae(W)}function Se(W){const C=W.texture,rt=i.get(W),ut=i.get(C);W.addEventListener("dispose",E);const mt=W.textures,Et=W.isWebGLCubeRenderTarget===!0,It=mt.length>1;if(It||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=C.version,r.memory.textures++),Et){rt.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(C.mipmaps&&C.mipmaps.length>0){rt.__webglFramebuffer[gt]=[];for(let vt=0;vt<C.mipmaps.length;vt++)rt.__webglFramebuffer[gt][vt]=n.createFramebuffer()}else rt.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){rt.__webglFramebuffer=[];for(let gt=0;gt<C.mipmaps.length;gt++)rt.__webglFramebuffer[gt]=n.createFramebuffer()}else rt.__webglFramebuffer=n.createFramebuffer();if(It)for(let gt=0,vt=mt.length;gt<vt;gt++){const Ut=i.get(mt[gt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),r.memory.textures++)}if(W.samples>0&&Je(W)===!1){rt.__webglMultisampledFramebuffer=n.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let gt=0;gt<mt.length;gt++){const vt=mt[gt];rt.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,rt.__webglColorRenderbuffer[gt]);const Ut=o.convert(vt.format,vt.colorSpace),Kt=o.convert(vt.type),zt=b(vt.internalFormat,Ut,Kt,vt.normalized,vt.colorSpace,W.isXRRenderTarget===!0),Lt=ve(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,zt,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,rt.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(rt.__webglDepthRenderbuffer=n.createRenderbuffer(),re(rt.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Et){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),yt(n.TEXTURE_CUBE_MAP,C);for(let gt=0;gt<6;gt++)if(C.mipmaps&&C.mipmaps.length>0)for(let vt=0;vt<C.mipmaps.length;vt++)Ct(rt.__webglFramebuffer[gt][vt],W,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,vt);else Ct(rt.__webglFramebuffer[gt],W,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(C)&&S(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let gt=0,vt=mt.length;gt<vt;gt++){const Ut=mt[gt],Kt=i.get(Ut);let zt=n.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(zt=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(zt,Kt.__webglTexture),yt(zt,Ut),Ct(rt.__webglFramebuffer,W,Ut,n.COLOR_ATTACHMENT0+gt,zt,0),g(Ut)&&S(zt)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(gt=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,ut.__webglTexture),yt(gt,C),C.mipmaps&&C.mipmaps.length>0)for(let vt=0;vt<C.mipmaps.length;vt++)Ct(rt.__webglFramebuffer[vt],W,C,n.COLOR_ATTACHMENT0,gt,vt);else Ct(rt.__webglFramebuffer,W,C,n.COLOR_ATTACHMENT0,gt,0);g(C)&&S(gt),e.unbindTexture()}W.depthBuffer&&ae(W)}function _e(W){const C=W.textures;for(let rt=0,ut=C.length;rt<ut;rt++){const mt=C[rt];if(g(mt)){const Et=L(W),It=i.get(mt).__webglTexture;e.bindTexture(Et,It),S(Et),e.unbindTexture()}}}const Ie=[],Re=[];function Ze(W){if(W.samples>0){if(Je(W)===!1){const C=W.textures,rt=W.width,ut=W.height;let mt=n.COLOR_BUFFER_BIT;const Et=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(W),gt=C.length>1;if(gt)for(let Ut=0;Ut<C.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const vt=W.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ut=0;Ut<C.length;Ut++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ut]);const Kt=i.get(C[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Kt,0)}n.blitFramebuffer(0,0,rt,ut,0,0,rt,ut,mt,n.NEAREST),l===!0&&(Ie.length=0,Re.length=0,Ie.push(n.COLOR_ATTACHMENT0+Ut),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&(Ie.push(Et),Re.push(Et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Ut=0;Ut<C.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ut]);const Kt=i.get(C[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,Kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){const C=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ve(W){return Math.min(s.maxSamples,W.samples)}function Je(W){const C=i.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function nt(W){const C=r.render.frame;c.get(W)!==C&&(c.set(W,C),W.update())}function sn(W,C){const rt=W.colorSpace,ut=W.format,mt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||rt!==il&&rt!==bs&&(Fe.getTransfer(rt)===We?(ut!==Ei||mt!==ii)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",rt)),C}function Le(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(u.width=W.naturalWidth||W.width,u.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(u.width=W.displayWidth,u.height=W.displayHeight):(u.width=W.width,u.height=W.height),u}this.allocateTextureUnit=z,this.resetTextureUnits=X,this.getTextureUnits=q,this.setTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=M,this.setTexture3D=D,this.setTextureCube=P,this.rebindTextures=ge,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Je,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function pM(n,t){function e(i,s=bs){let o;const r=Fe.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===fd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rp)return n.BYTE;if(i===Pp)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===hd)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===Ip)return n.ALPHA;if(i===Up)return n.RGB;if(i===Ei)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===Vs)return n.DEPTH_STENCIL;if(i===Np)return n.RED;if(i===md)return n.RED_INTEGER;if(i===qs)return n.RG;if(i===gd)return n.RG_INTEGER;if(i===vd)return n.RGBA_INTEGER;if(i===Wa||i===$a||i===Xa||i===qa)if(r===We)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Wa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$a)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Wa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$a)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qc||i===tu||i===eu||i===nu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Qc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===iu||i===su||i===ou||i===ru||i===au||i===el||i===lu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===iu||i===su)return r===We?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===ou)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===ru)return o.COMPRESSED_R11_EAC;if(i===au)return o.COMPRESSED_SIGNED_R11_EAC;if(i===el)return o.COMPRESSED_RG11_EAC;if(i===lu)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cu||i===uu||i===du||i===hu||i===fu||i===pu||i===mu||i===gu||i===vu||i===_u||i===xu||i===yu||i===Mu||i===bu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===cu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===du)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_u)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Su||i===wu||i===Eu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Su)return r===We?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tu||i===Au||i===nl||i===Cu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Tu)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Au)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const mM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gM=`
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

}`;class vM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new qp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new hn({vertexShader:mM,fragmentShader:gM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _M extends Js{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",p=new vM,g={},S=e.getContextAttributes();let L=null,b=null;const A=[],R=[],H=new ne;let E=null,x=null;const w=new Xn;w.viewport=new Ke;const B=new Xn;B.viewport=new Ke;const k=[w,B],X=new yv;let q=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=A[Y];return Q===void 0&&(Q=new Wl,A[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=A[Y];return Q===void 0&&(Q=new Wl,A[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=A[Y];return Q===void 0&&(Q=new Wl,A[Y]=Q),Q.getHandSpace()};function z(Y){const Q=R.indexOf(Y.inputSource);if(Q===-1)return;const Tt=A[Q];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,u||r),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function T(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",O);for(let Y=0;Y<A.length;Y++){const Q=R[Y];Q!==null&&(R[Y]=null,A[Y].disconnect(Q))}q=null,N=null,p.reset();for(const Y in g)delete g[Y];if(t.setRenderTarget(L),f=null,d=null,h=null,s=null,b=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(H.width,H.height,!1),x!==null){const Y=x.camera;Y.fov=x.fov,Y.zoom=x.zoom,Y.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,i.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",T),s.addEventListener("inputsourceschange",O),S.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(H),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Vt=null,Ct=null;S.depth&&(Ct=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=S.stencil?Vs:as,Vt=S.stencil?Pr:Gi);const re={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(re),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new An(d.textureWidth,d.textureHeight,{format:Ei,type:ii,depthTexture:new Ur(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Tt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new An(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(Y){for(let Q=0;Q<Y.removed.length;Q++){const Tt=Y.removed[Q],Vt=R.indexOf(Tt);Vt>=0&&(R[Vt]=null,A[Vt].disconnect(Tt))}for(let Q=0;Q<Y.added.length;Q++){const Tt=Y.added[Q];let Vt=R.indexOf(Tt);if(Vt===-1){for(let re=0;re<A.length;re++)if(re>=R.length){R.push(Tt),Vt=re;break}else if(R[re]===null){R[re]=Tt,Vt=re;break}if(Vt===-1)break}const Ct=A[Vt];Ct&&Ct.connect(Tt)}}const M=new K,D=new K;function P(Y,Q,Tt){M.setFromMatrixPosition(Q.matrixWorld),D.setFromMatrixPosition(Tt.matrixWorld);const Vt=M.distanceTo(D),Ct=Q.projectionMatrix.elements,re=Tt.projectionMatrix.elements,pe=Ct[14]/(Ct[10]-1),ae=Ct[14]/(Ct[10]+1),ge=(Ct[9]+1)/Ct[5],Se=(Ct[9]-1)/Ct[5],_e=(Ct[8]-1)/Ct[0],Ie=(re[8]+1)/re[0],Re=pe*_e,Ze=pe*Ie,ve=Vt/(-_e+Ie),Je=ve*-_e;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Je),Y.translateZ(ve),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ct[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const nt=pe+ve,sn=ae+ve,Le=Re-Je,W=Ze+(Vt-Je),C=ge*ae/sn*nt,rt=Se*ae/sn*nt;Y.projectionMatrix.makePerspective(Le,W,C,rt,nt,sn),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,Tt=Y.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(Tt=p.depthFar)),X.near=B.near=w.near=Q,X.far=B.far=w.far=Tt,(q!==X.near||N!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),q=X.near,N=X.far),X.layers.mask=Y.layers.mask|6,w.layers.mask=X.layers.mask&-5,B.layers.mask=X.layers.mask&-3;const Vt=Y.parent,Ct=X.cameras;J(X,Vt);for(let re=0;re<Ct.length;re++)J(Ct[re],Vt);Ct.length===2?P(X,w,B):X.projectionMatrix.copy(w.projectionMatrix),x===null&&Y.isPerspectiveCamera&&(x={camera:Y,fov:Y.fov,zoom:Y.zoom}),et(Y,X,Vt)};function et(Y,Q,Tt){Tt===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=No*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(Y){return g[Y]};let lt=null;function yt(Y,Q){if(c=Q.getViewerPose(u||r),m=Q,c!==null){const Tt=c.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Vt=!1;Tt.length!==X.cameras.length&&(X.cameras.length=0,Vt=!0);for(let ae=0;ae<Tt.length;ae++){const ge=Tt[ae];let Se=null;if(f!==null)Se=f.getViewport(ge);else{const Ie=h.getViewSubImage(d,ge);Se=Ie.viewport,ae===0&&(t.setRenderTargetTextures(b,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(b))}let _e=k[ae];_e===void 0&&(_e=new Xn,_e.layers.enable(ae),_e.viewport=new Ke,k[ae]=_e),_e.matrix.fromArray(ge.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(ge.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Se.x,Se.y,Se.width,Se.height),ae===0&&(X.matrix.copy(_e.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Vt===!0&&X.cameras.push(_e)}const Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const ae=h.getDepthInformation(Tt[0]);ae&&ae.isValid&&ae.texture&&p.init(ae,s.renderState)}if(Ct&&Ct.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let ae=0;ae<Tt.length;ae++){const ge=Tt[ae].camera;if(ge){let Se=g[ge];Se||(Se=new qp,g[ge]=Se);const _e=h.getCameraImage(ge);Se.sourceTexture=_e}}}}for(let Tt=0;Tt<A.length;Tt++){const Vt=R[Tt],Ct=A[Tt];Vt!==null&&Ct!==void 0&&Ct.update(Vt,Q,u||r)}lt&&lt(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}const Rt=new Qp;Rt.setAnimationLoop(yt),this.setAnimationLoop=function(Y){lt=Y},this.dispose=function(){}}}const xM=new qe,r0=new Me;r0.set(-1,0,0,0,1,0,0,0,1);function yM(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Yp(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,L,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(p,g):g.isMeshLambertMaterial?(o(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(p,g),h(p,g)):g.isMeshPhongMaterial?(o(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(o(p,g),m(p,g)):g.isMeshDepthMaterial?o(p,g):g.isMeshDistanceMaterial?(o(p,g),_(p,g)):g.isMeshNormalMaterial?o(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,S,L):g.isSpriteMaterial?u(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Yn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Yn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const S=t.get(g),L=S.envMap,b=S.envMapRotation;L&&(p.envMap.value=L,p.envMapRotation.value.setFromMatrix4(xM.makeRotationFromEuler(b)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(r0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,L){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=L*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function MM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,A){const R=A.program;i.uniformBlockBinding(b,R)}function u(b,A){let R=s[b.id];R===void 0&&(p(b),R=c(b),s[b.id]=R,b.addEventListener("dispose",S));const H=A.program;i.updateUBOMapping(b,H);const E=t.render.frame;o[b.id]!==E&&(d(b),o[b.id]=E)}function c(b){const A=h();b.__bindingPointIndex=A;const R=n.createBuffer(),H=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,H,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,R),R}function h(){for(let b=0;b<a;b++)if(r.indexOf(b)===-1)return r.push(b),b;return ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const A=s[b.id],R=b.uniforms,H=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let E=0,x=R.length;E<x;E++){const w=R[E];if(Array.isArray(w))for(let B=0,k=w.length;B<k;B++)f(w[B],E,B,H);else f(w,E,0,H)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,A,R,H){if(_(b,A,R,H)===!0){const E=b.__offset,x=b.value;if(Array.isArray(x)){let w=0;for(let B=0;B<x.length;B++){const k=x[B],X=g(k);m(k,b.__data,w),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(w+=X.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,b.__data)}}function m(b,A,R){typeof b=="number"||typeof b=="boolean"?A[0]=b:b.isMatrix3?(A[0]=b.elements[0],A[1]=b.elements[1],A[2]=b.elements[2],A[3]=0,A[4]=b.elements[3],A[5]=b.elements[4],A[6]=b.elements[5],A[7]=0,A[8]=b.elements[6],A[9]=b.elements[7],A[10]=b.elements[8],A[11]=0):ArrayBuffer.isView(b)?A.set(new b.constructor(b.buffer,b.byteOffset,A.length)):b.toArray(A,R)}function _(b,A,R,H){const E=b.value,x=A+"_"+R;if(H[x]===void 0)return typeof E=="number"||typeof E=="boolean"?H[x]=E:ArrayBuffer.isView(E)?H[x]=E.slice():H[x]=E.clone(),!0;{const w=H[x];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return H[x]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(w.equals(E)===!1)return w.copy(E),!0}}return!1}function p(b){const A=b.uniforms;let R=0;const H=16;for(let x=0,w=A.length;x<w;x++){const B=Array.isArray(A[x])?A[x]:[A[x]];for(let k=0,X=B.length;k<X;k++){const q=B[k],N=Array.isArray(q.value)?q.value:[q.value];for(let z=0,T=N.length;z<T;z++){const O=N[z],M=g(O),D=R%H,P=D%M.boundary,J=D+P;R+=P,J!==0&&H-J<M.storage&&(R+=H-J),q.__data=new Float32Array(M.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=R,R+=M.storage}}}const E=R%H;return E>0&&(R+=H-E),b.__size=R,b.__cache={},this}function g(b){const A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=48,A.storage=48):b.isMatrix4?(A.boundary=64,A.storage=64):b.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):me("WebGLRenderer: Unsupported uniform value type.",b),A}function S(b){const A=b.target;A.removeEventListener("dispose",S);const R=r.indexOf(A.__bindingPointIndex);r.splice(R,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete o[A.id]}function L(){for(const b in s)n.deleteBuffer(s[b]);r=[],s={},o={}}return{bind:l,update:u,dispose:L}}const bM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function SM(){return Pi===null&&(Pi=new jg(bM,16,16,qs,Fn),Pi.name="DFG_LUT",Pi.minFilter=xn,Pi.magFilter=xn,Pi.wrapS=ns,Pi.wrapT=ns,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class wM{constructor(t={}){const{canvas:e=hg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ii}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const _=f,p=new Set([vd,gd,md]),g=new Set([ii,Gi,Rr,Pr,fd,pd]),S=new Uint32Array(4),L=new Int32Array(4),b=new K;let A=null,R=null;const H=[],E=[];let x=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let B=!1,k=null,X=null,q=null,N=null;this._outputColorSpace=cn;let z=0,T=0,O=null,M=-1,D=null;const P=new Ke,J=new Ke;let et=null;const lt=new Wt(0);let yt=0,Rt=e.width,Y=e.height,Q=1,Tt=null,Vt=null;const Ct=new Ke(0,0,Rt,Y),re=new Ke(0,0,Rt,Y);let pe=!1;const ae=new Sd;let ge=!1,Se=!1;const _e=new qe,Ie=new K,Re=new Ke,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ve=!1;function Je(){return O===null?Q:1}let nt=i;function sn(I,y){return e.getContext(I,y)}let Le,W,C,rt,ut,mt,Et,It,gt,vt,Ut,Kt,zt,Lt,ee,se,de,tt,Nt,pt,Ot,$t,_t;try{const I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${od}`),e.addEventListener("webglcontextlost",Ve,!1),e.addEventListener("webglcontextrestored",ke,!1),e.addEventListener("webglcontextcreationerror",vn,!1),nt===null){const y="webgl2";if(nt=sn(y,I),nt===null)throw sn(y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(I){throw e.removeEventListener("webglcontextlost",Ve,!1),e.removeEventListener("webglcontextrestored",ke,!1),e.removeEventListener("webglcontextcreationerror",vn,!1),ze("WebGLRenderer: "+I.message),I}function Jt(){Le=new Sx(nt),Le.init(),Ot=new pM(nt,Le),W=new fx(nt,Le,t,Ot),C=new hM(nt,Le),W.reversedDepthBuffer&&d&&C.buffers.depth.setReversed(!0),X=nt.createFramebuffer(),q=nt.createFramebuffer(),N=nt.createFramebuffer(),rt=new Tx(nt),ut=new jy,mt=new fM(nt,Le,C,ut,W,Ot,rt),Et=new bx(w),It=new Cv(nt),$t=new dx(nt,It),gt=new wx(nt,It,rt,$t),vt=new Cx(nt,gt,It,$t,rt),tt=new Ax(nt,W,mt),ee=new px(ut),Ut=new Jy(w,Et,Le,W,$t,ee),Kt=new yM(w,ut),zt=new tM,Lt=new rM(Le),de=new ux(w,Et,C,vt,m,l),se=new dM(w,vt,W),_t=new MM(nt,rt,W,C),Nt=new hx(nt,Le,rt),pt=new Ex(nt,Le,rt),rt.programs=Ut.programs,w.capabilities=W,w.extensions=Le,w.properties=ut,w.renderLists=zt,w.shadowMap=se,w.state=C,w.info=rt}_!==ii&&(x=new Px(_,e.width,e.height,a,s,o));const Zt=new _M(w,nt);this.xr=Zt,this.getContext=function(){return nt},this.getContextAttributes=function(){return nt.getContextAttributes()},this.forceContextLoss=function(){const I=Le.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Le.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(I){I!==void 0&&(Q=I,this.setSize(Rt,Y,!1))},this.getSize=function(I){return I.set(Rt,Y)},this.setSize=function(I,y,F=!0){if(Zt.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=I,Y=y,e.width=Math.floor(I*Q),e.height=Math.floor(y*Q),F===!0&&(e.style.width=I+"px",e.style.height=y+"px"),x!==null&&x.setSize(e.width,e.height),this.setViewport(0,0,I,y)},this.getDrawingBufferSize=function(I){return I.set(Rt*Q,Y*Q).floor()},this.setDrawingBufferSize=function(I,y,F){Rt=I,Y=y,Q=F,e.width=Math.floor(I*F),e.height=Math.floor(y*F),this.setViewport(0,0,I,y)},this.setEffects=function(I){if(_===ii){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let y=0;y<I.length;y++)if(I[y].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(Ct)},this.setViewport=function(I,y,F,G){I.isVector4?Ct.set(I.x,I.y,I.z,I.w):Ct.set(I,y,F,G),C.viewport(P.copy(Ct).multiplyScalar(Q).round())},this.getScissor=function(I){return I.copy(re)},this.setScissor=function(I,y,F,G){I.isVector4?re.set(I.x,I.y,I.z,I.w):re.set(I,y,F,G),C.scissor(J.copy(re).multiplyScalar(Q).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(I){C.setScissorTest(pe=I)},this.setOpaqueSort=function(I){Tt=I},this.setTransparentSort=function(I){Vt=I},this.getClearColor=function(I){return I.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(I=!0,y=!0,F=!0){let G=0;if(I){let $=!1;if(O!==null){const st=O.texture.format;$=p.has(st)}if($){const st=O.texture.type,ct=g.has(st),at=de.getClearColor(),dt=de.getClearAlpha(),ft=at.r,Pt=at.g,St=at.b;ct?(S[0]=ft,S[1]=Pt,S[2]=St,S[3]=dt,nt.clearBufferuiv(nt.COLOR,0,S)):(L[0]=ft,L[1]=Pt,L[2]=St,L[3]=dt,nt.clearBufferiv(nt.COLOR,0,L))}else G|=nt.COLOR_BUFFER_BIT}y&&(G|=nt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(G|=nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&nt.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),k=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Ve,!1),e.removeEventListener("webglcontextrestored",ke,!1),e.removeEventListener("webglcontextcreationerror",vn,!1),de.dispose(),zt.dispose(),Lt.dispose(),ut.dispose(),Et.dispose(),vt.dispose(),$t.dispose(),_t.dispose(),Ut.dispose(),Zt.dispose(),Zt.removeEventListener("sessionstart",Qs),Zt.removeEventListener("sessionend",Kn),Zn.stop()};function Ve(I){I.preventDefault(),rl("WebGLRenderer: Context Lost."),B=!0}function ke(){rl("WebGLRenderer: Context Restored."),B=!1;const I=rt.autoReset,y=se.enabled,F=se.autoUpdate,G=se.needsUpdate,$=se.type;Jt(),rt.autoReset=I,se.enabled=y,se.autoUpdate=F,se.needsUpdate=G,se.type=$}function vn(I){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function rn(I){const y=I.target;y.removeEventListener("dispose",rn),oi(y)}function oi(I){yn(I),ut.remove(I)}function yn(I){const y=ut.get(I).programs;y!==void 0&&(y.forEach(function(F){Ut.releaseProgram(F)}),I.isShaderMaterial&&Ut.releaseShaderCache(I))}this.renderBufferDirect=function(I,y,F,G,$,st){y===null&&(y=Ze);const ct=$.isMesh&&$.matrixWorld.determinantAffine()<0,at=Cs(I,y,F,G,$);C.setMaterial(G,ct);let dt=F.index,ft=1;if(G.wireframe===!0){if(dt=gt.getWireframeAttribute(F),dt===void 0)return;ft=2}const Pt=F.drawRange,St=F.attributes.position;let xt=Pt.start*ft,jt=(Pt.start+Pt.count)*ft;st!==null&&(xt=Math.max(xt,st.start*ft),jt=Math.min(jt,(st.start+st.count)*ft)),dt!==null?(xt=Math.max(xt,0),jt=Math.min(jt,dt.count)):St!=null&&(xt=Math.max(xt,0),jt=Math.min(jt,St.count));const le=jt-xt;if(le<0||le===1/0)return;$t.setup($,G,at,F,dt);let ce,he=Nt;if(dt!==null&&(ce=It.get(dt),he=pt,he.setIndex(ce)),$.isMesh)G.wireframe===!0?(C.setLineWidth(G.wireframeLinewidth*Je()),he.setMode(nt.LINES)):he.setMode(nt.TRIANGLES);else if($.isLine){let De=G.linewidth;De===void 0&&(De=1),C.setLineWidth(De*Je()),$.isLineSegments?he.setMode(nt.LINES):$.isLineLoop?he.setMode(nt.LINE_LOOP):he.setMode(nt.LINE_STRIP)}else $.isPoints?he.setMode(nt.POINTS):$.isSprite&&he.setMode(nt.TRIANGLES);if($.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))he.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const De=$._multiDrawStarts,Dt=$._multiDrawCounts,kt=$._multiDrawCount,oe=dt?It.get(dt).bytesPerElement:1,Ue=ut.get(G).currentProgram.getUniforms();for(let be=0;be<kt;be++)Ue.setValue(nt,"_gl_DrawID",be),he.render(De[be]/oe,Dt[be])}else if($.isInstancedMesh)he.renderInstances(xt,le,$.count);else if(F.isInstancedBufferGeometry){const De=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Dt=Math.min(F.instanceCount,De);he.renderInstances(xt,le,Dt)}else he.render(xt,le)};function ri(I,y,F,G){k!==null&&I.isNodeMaterial&&k.setObject(G,I),ge===!0&&ee.setState(I,F,!1),I.transparent===!0&&I.side===fi&&I.forceSinglePass===!1?(I.side=Yn,I.needsUpdate=!0,Wi(I,y,G),I.side=$s,I.needsUpdate=!0,Wi(I,y,G),I.side=fi):Wi(I,y,G)}this.compile=function(I,y,F=null){F===null&&(F=I),k!==null&&k.renderStart(I,y,F),R=Lt.get(F),R.init(y),E.push(R),F.traverseVisible(function($){$.isLight&&$.layers.test(y.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),I!==F&&I.traverseVisible(function($){$.isLight&&$.layers.test(y.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),R.setupLights(),k!==null&&k.updateLights(R.state.lightsArray),Se=this.localClippingEnabled,ge=ee.init(this.clippingPlanes,Se),ge===!0&&ee.setGlobalState(this.clippingPlanes,y),k!==null&&se.render(R.state.shadowsArray,F,y);const G=new Set;return I.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const st=$.material;if(st)if(Array.isArray(st))for(let ct=0;ct<st.length;ct++){const at=st[ct];ri(at,F,y,$),G.add(at)}else ri(st,F,y,$),G.add(st)}),R=E.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(I,y,F=null){const G=this.compile(I,y,F);return new Promise($=>{function st(){if(G.forEach(function(ct){const dt=ut.get(ct).currentProgram;(dt===void 0||dt.isReady())&&G.delete(ct)}),G.size===0){$(I);return}setTimeout(st,10)}Le.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Wn=null;function cs(I){Wn&&Wn(I)}function Qs(){Zn.stop()}function Kn(){Zn.start()}const Zn=new Qp;Zn.setAnimationLoop(cs),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(I){Wn=I,Zt.setAnimationLoop(I),I===null?Zn.stop():Zn.start()},Zt.addEventListener("sessionstart",Qs),Zt.addEventListener("sessionend",Kn),this.render=function(I,y){if(y!==void 0&&y.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(I,y);const F=Zt.enabled===!0&&Zt.isPresenting===!0,G=x!==null&&(O===null||F)&&x.begin(w,O);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Zt.enabled===!0&&Zt.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(Zt.cameraAutoUpdate===!0&&Zt.updateCamera(y),y=Zt.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,y,O),R=Lt.get(I,E.length),R.init(y),R.state.textureUnits=mt.getTextureUnits(),E.push(R),_e.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),ae.setFromProjectionMatrix(_e,ki,y.reversedDepth),Se=this.localClippingEnabled,ge=ee.init(this.clippingPlanes,Se),A=zt.get(I,H.length),A.init(),H.push(A),Zt.enabled===!0&&Zt.isPresenting===!0){const ct=w.xr.getDepthSensingMesh();ct!==null&&gi(ct,y,-1/0,w.sortObjects)}gi(I,y,0,w.sortObjects),A.finish(),k!==null&&k.updateLights(R.state.lightsArray),w.sortObjects===!0&&A.sort(Tt,Vt),ve=Zt.enabled===!1||Zt.isPresenting===!1||Zt.hasDepthSensing()===!1,ve&&de.addToRenderList(A,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ge===!0&&ee.beginShadows();const $=R.state.shadowsArray;if(se.render($,I,y),ge===!0&&ee.endShadows(),(G&&x.hasRenderPass())===!1){const ct=A.opaque,at=A.transmissive;if(R.setupLights(),y.isArrayCamera){const dt=y.cameras;if(at.length>0)for(let ft=0,Pt=dt.length;ft<Pt;ft++){const St=dt[ft];Ts(ct,at,I,St)}ve&&de.render(I);for(let ft=0,Pt=dt.length;ft<Pt;ft++){const St=dt[ft];vi(A,I,St,St.viewport)}}else at.length>0&&Ts(ct,at,I,y),ve&&de.render(I),vi(A,I,y)}O!==null&&T===0&&(mt.updateMultisampleRenderTarget(O),mt.updateRenderTargetMipmap(O)),G&&x.end(w),I.isScene===!0&&I.onAfterRender(w,I,y),$t.resetDefaultState(),M=-1,D=null,E.pop(),E.length>0?(R=E[E.length-1],mt.setTextureUnits(R.state.textureUnits),ge===!0&&ee.setGlobalState(w.clippingPlanes,R.state.camera)):R=null,H.pop(),H.length>0?A=H[H.length-1]:A=null,k!==null&&k.renderEnd()};function gi(I,y,F,G){if(I.visible===!1)return;if(I.layers.test(y.layers)){if(I.isGroup)F=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(y);else if(I.isLightProbeGrid)R.pushLightProbeGrid(I);else if(I.isLight)R.pushLight(I),I.castShadow&&R.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(ae)){G&&Re.setFromMatrixPosition(I.matrixWorld).applyMatrix4(_e);const ct=vt.update(I),at=I.material;at.visible&&A.push(I,ct,at,F,Re.z,null,y)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(ae))){const ct=vt.update(I),at=I.material;if(G&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Re.copy(I.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Re.copy(ct.boundingSphere.center)),Re.applyMatrix4(I.matrixWorld).applyMatrix4(_e)),Array.isArray(at)){const dt=ct.groups;for(let ft=0,Pt=dt.length;ft<Pt;ft++){const St=dt[ft],xt=at[St.materialIndex];xt&&xt.visible&&A.push(I,ct,xt,F,Re.z,St,y)}}else at.visible&&A.push(I,ct,at,F,Re.z,null,y)}}const st=I.children;for(let ct=0,at=st.length;ct<at;ct++)gi(st[ct],y,F,G)}function vi(I,y,F,G){const{opaque:$,transmissive:st,transparent:ct}=I;R.setupLightsView(F),ge===!0&&ee.setGlobalState(w.clippingPlanes,F),G&&C.viewport(P.copy(G)),$.length>0&&_i($,y,F),st.length>0&&_i(st,y,F),ct.length>0&&_i(ct,y,F),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function Ts(I,y,F,G){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[G.id]===void 0){const xt=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[G.id]=new An(1,1,{generateMipmaps:!0,type:xt?Fn:ii,minFilter:Gs,samples:Math.max(4,W.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}const st=R.state.transmissionRenderTarget[G.id],ct=G.viewport||P;st.setSize(ct.z*w.transmissionResolutionScale,ct.w*w.transmissionResolutionScale);const at=w.getRenderTarget(),dt=w.getActiveCubeFace(),ft=w.getActiveMipmapLevel();w.setRenderTarget(st),w.getClearColor(lt),yt=w.getClearAlpha(),yt<1&&w.setClearColor(16777215,.5),w.clear(),ve&&de.render(F);const Pt=w.toneMapping;w.toneMapping=Hi;const St=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),R.setupLightsView(G),ge===!0&&ee.setGlobalState(w.clippingPlanes,G),_i(I,F,G),mt.updateMultisampleRenderTarget(st),mt.updateRenderTargetMipmap(st),Le.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let jt=0,le=y.length;jt<le;jt++){const ce=y[jt],{object:he,geometry:De,material:Dt,group:kt}=ce;if(Dt.side===fi&&he.layers.test(G.layers)){const oe=Dt.side;Dt.side=Yn,Dt.needsUpdate=!0,us(he,F,G,De,Dt,kt),Dt.side=oe,Dt.needsUpdate=!0,xt=!0}}xt===!0&&(mt.updateMultisampleRenderTarget(st),mt.updateRenderTargetMipmap(st))}w.setRenderTarget(at,dt,ft),w.setClearColor(lt,yt),St!==void 0&&(G.viewport=St),w.toneMapping=Pt}function _i(I,y,F){const G=y.isScene===!0?y.overrideMaterial:null;for(let $=0,st=I.length;$<st;$++){const ct=I[$],{object:at,geometry:dt,group:ft}=ct;let Pt=ct.material;Pt.allowOverride===!0&&G!==null&&(Pt=G),at.layers.test(F.layers)&&us(at,y,F,dt,Pt,ft)}}function us(I,y,F,G,$,st){k!==null&&$.isNodeMaterial&&k.setObject(I,$),I.onBeforeRender(w,y,F,G,$,st),I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(w,y,F,G,I,st),$.transparent===!0&&$.side===fi&&$.forceSinglePass===!1?($.side=Yn,$.needsUpdate=!0,w.renderBufferDirect(F,y,G,$,I,st),$.side=$s,$.needsUpdate=!0,w.renderBufferDirect(F,y,G,$,I,st),$.side=fi):w.renderBufferDirect(F,y,G,$,I,st),I.onAfterRender(w,y,F,G,$,st)}function Wi(I,y,F){y.isScene!==!0&&(y=Ze);const G=ut.get(I),$=R.state.lights,st=R.state.shadowsArray,ct=$.state.version,at=Ut.getParameters(I,$.state,st,y,F,R.state.lightProbeGridArray),dt=Ut.getProgramCacheKey(at);let ft=G.programs;G.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?y.environment:null,G.fog=y.fog;const Pt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;G.envMap=Et.get(I.envMap||G.environment,Pt),G.envMapRotation=G.environment!==null&&I.envMap===null?y.environmentRotation:I.envMapRotation,ft===void 0&&(I.addEventListener("dispose",rn),ft=new Map,G.programs=ft);let St=ft.get(dt);if(St!==void 0){if(G.currentProgram===St&&G.lightsStateVersion===ct)return As(I,at),St}else at.uniforms=Ut.getUniforms(I),k!==null&&I.isNodeMaterial&&k.build(I,F,at),I.onBeforeCompile(at,w),St=Ut.acquireProgram(at,dt),ft.set(dt,St),G.uniforms=at.uniforms;const xt=G.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(xt.clippingPlanes=ee.uniform),As(I,at),G.needsLights=Cn(I),G.lightsStateVersion=ct,G.needsLights&&(xt.ambientLightColor.value=$.state.ambient,xt.lightProbe.value=$.state.probe,xt.sunLights.value=$.state.sun,xt.sunLightShadows.value=$.state.sunShadow,xt.directionalLights.value=$.state.directional,xt.directionalLightShadows.value=$.state.directionalShadow,xt.spotLights.value=$.state.spot,xt.spotLightShadows.value=$.state.spotShadow,xt.rectAreaLights.value=$.state.rectArea,xt.ltc_1.value=$.state.rectAreaLTC1,xt.ltc_2.value=$.state.rectAreaLTC2,xt.pointLights.value=$.state.point,xt.pointLightShadows.value=$.state.pointShadow,xt.hemisphereLights.value=$.state.hemi,xt.sunShadowMatrix.value=$.state.sunShadowMatrix,xt.sunShadowCascade.value=$.state.sunShadowCascade,xt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,xt.spotLightMatrix.value=$.state.spotLightMatrix,xt.spotLightMap.value=$.state.spotLightMap,xt.pointShadowMatrix.value=$.state.pointShadowMatrix),G.lightProbeGrid=R.state.lightProbeGridArray.length>0,G.currentProgram=St,G.uniformsList=null,St}function to(I){if(I.uniformsList===null){const y=I.currentProgram.getUniforms();I.uniformsList=Ya.seqWithValue(y.seq,I.uniforms)}return I.uniformsList}function As(I,y){const F=ut.get(I);F.outputColorSpace=y.outputColorSpace,F.batching=y.batching,F.batchingColor=y.batchingColor,F.instancing=y.instancing,F.instancingColor=y.instancingColor,F.instancingMorph=y.instancingMorph,F.skinning=y.skinning,F.morphTargets=y.morphTargets,F.morphNormals=y.morphNormals,F.morphColors=y.morphColors,F.morphTargetsCount=y.morphTargetsCount,F.numClippingPlanes=y.numClippingPlanes,F.numIntersection=y.numClipIntersection,F.vertexAlphas=y.vertexAlphas,F.vertexTangents=y.vertexTangents,F.toneMapping=y.toneMapping}function Vo(I,y){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;b.setFromMatrixPosition(y.matrixWorld);for(let F=0,G=I.length;F<G;F++){const $=I[F];if($.texture!==null&&$.boundingBox.containsPoint(b))return $}return null}function Cs(I,y,F,G,$){y.isScene!==!0&&(y=Ze),mt.resetTextureUnits();const st=y.fog,ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?y.environment:null,at=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Fe.workingColorSpace,dt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,ft=Et.get(G.envMap||ct,dt),Pt=G.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,St=!!F.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),xt=!!F.morphAttributes.position,jt=!!F.morphAttributes.normal,le=!!F.morphAttributes.color;let ce=Hi;G.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ce=w.toneMapping);const he=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,De=he!==void 0?he.length:0,Dt=ut.get(G),kt=R.state.lights;if(ge===!0&&(Se===!0||I!==D)){const Xt=I===D&&G.id===M;ee.setState(G,I,Xt)}let oe=!1;G.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==kt.state.version||Dt.outputColorSpace!==at||$.isBatchedMesh&&Dt.batching===!1||!$.isBatchedMesh&&Dt.batching===!0||$.isBatchedMesh&&Dt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Dt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Dt.instancing===!1||!$.isInstancedMesh&&Dt.instancing===!0||$.isSkinnedMesh&&Dt.skinning===!1||!$.isSkinnedMesh&&Dt.skinning===!0||$.isInstancedMesh&&Dt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Dt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Dt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Dt.instancingMorph===!1&&$.morphTexture!==null||Dt.envMap!==ft||G.fog===!0&&Dt.fog!==st||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ee.numPlanes||Dt.numIntersection!==ee.numIntersection)||Dt.vertexAlphas!==Pt||Dt.vertexTangents!==St||Dt.morphTargets!==xt||Dt.morphNormals!==jt||Dt.morphColors!==le||Dt.toneMapping!==ce||Dt.morphTargetsCount!==De||!!Dt.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(oe=!0):(oe=!0,Dt.__version=G.version);let Ue=Dt.currentProgram;oe===!0&&(Ue=Wi(G,y,$),k&&G.isNodeMaterial&&k.onUpdateProgram(G,Ue,Dt));let be=!1,Bt=!1,Pe=!1;const te=Ue.getUniforms(),At=Dt.uniforms;if(C.useProgram(Ue.program)&&(be=!0,Bt=!0,Pe=!0),G.id!==M&&(M=G.id,Bt=!0),Dt.needsLights){const Xt=Vo(R.state.lightProbeGridArray,$);Dt.lightProbeGrid!==Xt&&(Dt.lightProbeGrid=Xt,Bt=!0)}if(be||D!==I){C.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),te.setValue(nt,"projectionMatrix",I.projectionMatrix),te.setValue(nt,"viewMatrix",I.matrixWorldInverse);const Be=te.map.cameraPosition;Be!==void 0&&Be.setValue(nt,Ie.setFromMatrixPosition(I.matrixWorld)),W.logarithmicDepthBuffer&&te.setValue(nt,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&te.setValue(nt,"isOrthographic",I.isOrthographicCamera===!0),D!==I&&(D=I,Bt=!0,Pe=!0)}if(Dt.needsLights&&(kt.state.sunShadowMap.length>0&&te.setValue(nt,"sunShadowMap",kt.state.sunShadowMap,mt),kt.state.directionalShadowMap.length>0&&te.setValue(nt,"directionalShadowMap",kt.state.directionalShadowMap,mt),kt.state.spotShadowMap.length>0&&te.setValue(nt,"spotShadowMap",kt.state.spotShadowMap,mt),kt.state.pointShadowMap.length>0&&te.setValue(nt,"pointShadowMap",kt.state.pointShadowMap,mt)),$.isSkinnedMesh){te.setOptional(nt,$,"bindMatrix"),te.setOptional(nt,$,"bindMatrixInverse");const Xt=$.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),te.setValue(nt,"boneTexture",Xt.boneTexture,mt))}$.isBatchedMesh&&(te.setOptional(nt,$,"batchingTexture"),te.setValue(nt,"batchingTexture",$._matricesTexture,mt),te.setOptional(nt,$,"batchingIdTexture"),te.setValue(nt,"batchingIdTexture",$._indirectTexture,mt),te.setOptional(nt,$,"batchingColorTexture"),$._colorsTexture!==null&&te.setValue(nt,"batchingColorTexture",$._colorsTexture,mt));const ue=F.morphAttributes;if((ue.position!==void 0||ue.normal!==void 0||ue.color!==void 0)&&tt.update($,F,Ue),(Bt||Dt.receiveShadow!==$.receiveShadow)&&(Dt.receiveShadow=$.receiveShadow,te.setValue(nt,"receiveShadow",$.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&y.environment!==null&&(At.envMapIntensity.value=y.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=SM()),Bt){if(te.setValue(nt,"toneMappingExposure",w.toneMappingExposure),Dt.needsLights&&Mt(At,Pe),st&&G.fog===!0&&Kt.refreshFogUniforms(At,st),Kt.refreshMaterialUniforms(At,G,Q,Y,R.state.transmissionRenderTarget[I.id]),Dt.needsLights&&Dt.lightProbeGrid){const Xt=Dt.lightProbeGrid;At.probesSH.value=Xt.texture,At.probesMin.value.copy(Xt.boundingBox.min),At.probesMax.value.copy(Xt.boundingBox.max),At.probesResolution.value.copy(Xt.resolution)}Ya.upload(nt,to(Dt),At,mt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ya.upload(nt,to(Dt),At,mt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&te.setValue(nt,"center",$.center),te.setValue(nt,"modelViewMatrix",$.modelViewMatrix),te.setValue(nt,"normalMatrix",$.normalMatrix),te.setValue(nt,"modelMatrix",$.matrixWorld),G.uniformsGroups!==void 0){const Xt=G.uniformsGroups;for(let Be=0,fn=Xt.length;Be<fn;Be++){const fe=Xt[Be];_t.update(fe,Ue),_t.bind(fe,Ue)}}return Ue}function Mt(I,y){I.ambientLightColor.needsUpdate=y,I.lightProbe.needsUpdate=y,I.sunLights.needsUpdate=y,I.sunLightShadows.needsUpdate=y,I.directionalLights.needsUpdate=y,I.directionalLightShadows.needsUpdate=y,I.pointLights.needsUpdate=y,I.pointLightShadows.needsUpdate=y,I.spotLights.needsUpdate=y,I.spotLightShadows.needsUpdate=y,I.rectAreaLights.needsUpdate=y,I.hemisphereLights.needsUpdate=y}function Cn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(I,y,F){const G=ut.get(I);G.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ut.get(I.texture).__webglTexture=y,ut.get(I.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:F,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,y){const F=ut.get(I);F.__webglFramebuffer=y,F.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(I,y=0,F=0){O=I,z=y,T=F;let G=null,$=!1,st=!1;if(I){const at=ut.get(I);if(at.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(nt.FRAMEBUFFER,at.__webglFramebuffer),P.copy(I.viewport),J.copy(I.scissor),et=I.scissorTest,C.viewport(P),C.scissor(J),C.setScissorTest(et),M=-1;return}else if(at.__webglFramebuffer===void 0)mt.setupRenderTarget(I);else if(at.__hasExternalTextures)mt.rebindTextures(I,ut.get(I.texture).__webglTexture,ut.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Pt=I.depthTexture;if(at.__boundDepthTexture!==Pt){if(Pt!==null&&ut.has(Pt)&&(I.width!==Pt.image.width||I.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(I)}}const dt=I.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(st=!0);const ft=ut.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ft[y])?G=ft[y][F]:G=ft[y],$=!0):I.samples>0&&mt.useMultisampledRTT(I)===!1?G=ut.get(I).__webglMultisampledFramebuffer:Array.isArray(ft)?G=ft[F]:G=ft,P.copy(I.viewport),J.copy(I.scissor),et=I.scissorTest}else P.copy(Ct).multiplyScalar(Q).floor(),J.copy(re).multiplyScalar(Q).floor(),et=pe;if(F!==0&&(G=X),C.bindFramebuffer(nt.FRAMEBUFFER,G)&&C.drawBuffers(I,G),C.viewport(P),C.scissor(J),C.setScissorTest(et),$){const at=ut.get(I.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_CUBE_MAP_POSITIVE_X+y,at.__webglTexture,F)}else if(st){const at=y;for(let dt=0;dt<I.textures.length;dt++){const ft=ut.get(I.textures[dt]);nt.framebufferTextureLayer(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0+dt,ft.__webglTexture,F,at)}}else if(I!==null&&F!==0){const at=ut.get(I.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,at.__webglTexture,F)}M=-1};function ds(I){const y=ut.get(I);return(y.__readFormat!==I.format||y.__readType!==I.type)&&(y.__readFormat=I.format,y.__readType=I.type,y.__formatReadable=W.textureFormatReadable(I.format),y.__typeReadable=W.textureTypeReadable(I.type)),y}this.readRenderTargetPixels=function(I,y,F,G,$,st,ct,at=0){if(!(I&&I.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=ut.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ct!==void 0&&(dt=dt[ct]),dt){C.bindFramebuffer(nt.FRAMEBUFFER,dt);try{const ft=I.textures[at],Pt=ft.format,St=ft.type;I.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+at);const xt=ds(ft);if(xt.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=I.width-G&&F>=0&&F<=I.height-$&&nt.readPixels(y,F,G,$,Ot.convert(Pt),Ot.convert(St),st)}finally{const ft=O!==null?ut.get(O).__webglFramebuffer:null;C.bindFramebuffer(nt.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(I,y,F,G,$,st,ct,at=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=ut.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ct!==void 0&&(dt=dt[ct]),dt)if(y>=0&&y<=I.width-G&&F>=0&&F<=I.height-$){C.bindFramebuffer(nt.FRAMEBUFFER,dt);const ft=I.textures[at],Pt=ft.format,St=ft.type;I.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+at);const xt=ds(ft);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const jt=nt.createBuffer();nt.bindBuffer(nt.PIXEL_PACK_BUFFER,jt),nt.bufferData(nt.PIXEL_PACK_BUFFER,st.byteLength,nt.STREAM_READ),nt.readPixels(y,F,G,$,Ot.convert(Pt),Ot.convert(St),0),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null);const le=O!==null?ut.get(O).__webglFramebuffer:null;C.bindFramebuffer(nt.FRAMEBUFFER,le);const ce=nt.fenceSync(nt.SYNC_GPU_COMMANDS_COMPLETE,0);return nt.flush(),await fg(nt,ce,4),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,jt),nt.getBufferSubData(nt.PIXEL_PACK_BUFFER,0,st),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null),nt.deleteBuffer(jt),nt.deleteSync(ce),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,y=null,F=0){const G=Math.pow(2,-F),$=Math.floor(I.image.width*G),st=Math.floor(I.image.height*G),ct=y!==null?y.x:0,at=y!==null?y.y:0;mt.setTexture2D(I,0),nt.copyTexSubImage2D(nt.TEXTURE_2D,F,0,0,ct,at,$,st),C.unbindTexture()},this.copyTextureToTexture=function(I,y,F=null,G=null,$=0,st=0){let ct,at,dt,ft,Pt,St,xt,jt,le;const ce=I.isCompressedTexture?I.mipmaps[st]:I.image;if(F!==null)ct=F.max.x-F.min.x,at=F.max.y-F.min.y,dt=F.isBox3?F.max.z-F.min.z:1,ft=F.min.x,Pt=F.min.y,St=F.isBox3?F.min.z:0;else{const At=Math.pow(2,-$);ct=Math.floor(ce.width*At),at=Math.floor(ce.height*At),I.isDataArrayTexture?dt=ce.depth:I.isData3DTexture?dt=Math.floor(ce.depth*At):dt=1,ft=0,Pt=0,St=0}G!==null?(xt=G.x,jt=G.y,le=G.z):(xt=0,jt=0,le=0);const he=Ot.convert(y.format),De=Ot.convert(y.type);let Dt;y.isData3DTexture?(mt.setTexture3D(y,0),Dt=nt.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(mt.setTexture2DArray(y,0),Dt=nt.TEXTURE_2D_ARRAY):(mt.setTexture2D(y,0),Dt=nt.TEXTURE_2D),C.activeTexture(nt.TEXTURE0),C.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,y.flipY),C.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),C.pixelStorei(nt.UNPACK_ALIGNMENT,y.unpackAlignment);const kt=C.getParameter(nt.UNPACK_ROW_LENGTH),oe=C.getParameter(nt.UNPACK_IMAGE_HEIGHT),Ue=C.getParameter(nt.UNPACK_SKIP_PIXELS),be=C.getParameter(nt.UNPACK_SKIP_ROWS),Bt=C.getParameter(nt.UNPACK_SKIP_IMAGES);C.pixelStorei(nt.UNPACK_ROW_LENGTH,ce.width),C.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,ce.height),C.pixelStorei(nt.UNPACK_SKIP_PIXELS,ft),C.pixelStorei(nt.UNPACK_SKIP_ROWS,Pt),C.pixelStorei(nt.UNPACK_SKIP_IMAGES,St);const Pe=I.isDataArrayTexture||I.isData3DTexture,te=y.isDataArrayTexture||y.isData3DTexture;if(I.isDepthTexture){const At=ut.get(I),ue=ut.get(y),Xt=ut.get(At.__renderTarget),Be=ut.get(ue.__renderTarget);C.bindFramebuffer(nt.READ_FRAMEBUFFER,Xt.__webglFramebuffer),C.bindFramebuffer(nt.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let fn=0;fn<dt;fn++)Pe&&(nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ut.get(I).__webglTexture,$,St+fn),nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ut.get(y).__webglTexture,st,le+fn)),nt.blitFramebuffer(ft,Pt,ct,at,xt,jt,ct,at,nt.DEPTH_BUFFER_BIT,nt.NEAREST);C.bindFramebuffer(nt.READ_FRAMEBUFFER,null),C.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else if($!==0||I.isRenderTargetTexture||ut.has(I)){const At=ut.get(I),ue=ut.get(y);C.bindFramebuffer(nt.READ_FRAMEBUFFER,q),C.bindFramebuffer(nt.DRAW_FRAMEBUFFER,N);for(let Xt=0;Xt<dt;Xt++)Pe?nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,At.__webglTexture,$,St+Xt):nt.framebufferTexture2D(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,At.__webglTexture,$),te?nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ue.__webglTexture,st,le+Xt):nt.framebufferTexture2D(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,ue.__webglTexture,st),$!==0?nt.blitFramebuffer(ft,Pt,ct,at,xt,jt,ct,at,nt.COLOR_BUFFER_BIT,nt.NEAREST):te?nt.copyTexSubImage3D(Dt,st,xt,jt,le+Xt,ft,Pt,ct,at):nt.copyTexSubImage2D(Dt,st,xt,jt,ft,Pt,ct,at);C.bindFramebuffer(nt.READ_FRAMEBUFFER,null),C.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else te?I.isDataTexture||I.isData3DTexture?nt.texSubImage3D(Dt,st,xt,jt,le,ct,at,dt,he,De,ce.data):y.isCompressedArrayTexture?nt.compressedTexSubImage3D(Dt,st,xt,jt,le,ct,at,dt,he,ce.data):nt.texSubImage3D(Dt,st,xt,jt,le,ct,at,dt,he,De,ce):I.isDataTexture?nt.texSubImage2D(nt.TEXTURE_2D,st,xt,jt,ct,at,he,De,ce.data):I.isCompressedTexture?nt.compressedTexSubImage2D(nt.TEXTURE_2D,st,xt,jt,ce.width,ce.height,he,ce.data):nt.texSubImage2D(nt.TEXTURE_2D,st,xt,jt,ct,at,he,De,ce);C.pixelStorei(nt.UNPACK_ROW_LENGTH,kt),C.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,oe),C.pixelStorei(nt.UNPACK_SKIP_PIXELS,Ue),C.pixelStorei(nt.UNPACK_SKIP_ROWS,be),C.pixelStorei(nt.UNPACK_SKIP_IMAGES,Bt),st===0&&y.generateMipmaps&&nt.generateMipmap(Dt),C.unbindTexture()},this.initRenderTarget=function(I){ut.get(I).__webglFramebuffer===void 0&&mt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?mt.setTextureCube(I,0):I.isData3DTexture?mt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?mt.setTexture2DArray(I,0):mt.setTexture2D(I,0),C.unbindTexture()},this.resetState=function(){z=0,T=0,O=null,C.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}}const EM=30,TM={"clear-night":{clouds:0},sunny:{clouds:0},exceptional:{clouds:.5},partlycloudy:{clouds:.45},cloudy:{clouds:1},fog:{clouds:1},windy:{clouds:.6},"windy-variant":{clouds:.8},rainy:{clouds:1,rain:.55},pouring:{clouds:1,rain:1},hail:{clouds:1,rain:.8},lightning:{clouds:1,storm:!0},"lightning-rainy":{clouds:1,rain:.8,storm:!0},snowy:{clouds:1,snow:.7},"snowy-rainy":{clouds:1,rain:.4,snow:.4}};function AM(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=[[70,82,44],[118,64,56],[170,78,46],[205,90,32],[42,96,28],[140,92,44]];for(const[s,o,r]of e){const a=t.createRadialGradient(s,o,r*.15,s,o,r);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.6,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const i=new Vi(n);return i.colorSpace=cn,i}function CM(n,{center:t,span:e,bounds:i,low:s=()=>!1,host:o=null}){const r=new Ne;r.name="weather",n.add(r);const a=()=>{},l=AM(),u=[],c=7;for(let M=0;M<c;M++){const D=new Oo({map:l,transparent:!0,depthWrite:!1,opacity:0,fog:!1}),P=new Ir(D);P.raycast=a,P.renderOrder=2;const J=e*(.26+.14*(M*37%10)/10);P.scale.set(J,J*.5,1),P.userData={a:M/c*Math.PI*2+M%2*.3,r:e*(.62+.12*(M%3)),h:4.6+M%3*.9,rank:M*3%c},P.visible=!1,r.add(P),u.push(P)}const h=900,d=new Float32Array(h*6),f=new Float32Array(h*3);for(let M=0;M<h;M++)f[M*3]=Math.random(),f[M*3+1]=Math.random(),f[M*3+2]=Math.random();const m=new tn;m.setAttribute("position",new On(d,3).setUsage(ol));const _=new Wp({color:11454719,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),p=new ev(m,_);p.frustumCulled=!1,p.raycast=a,p.visible=!1,p.renderOrder=3,r.add(p);let g=null;function S(){if(g||!o)return;const M=document.createElement("canvas");M.className="rain-flat",o.insertBefore(M,o.firstChild?.nextSibling||null),g={cvs:M,ctx:M.getContext("2d"),raf:0,last:0,drops:[]};for(let P=0;P<140;P++)g.drops.push({x:Math.random(),y:Math.random(),s:.7+Math.random()*.6});const D=P=>{if(g.raf=requestAnimationFrame(D),P-g.last<1e3/24)return;const J=Math.min(.1,(P-(g.last||P))/1e3);g.last=P;const{cvs:et,ctx:lt}=g,yt=Math.min(1.5,window.devicePixelRatio||1),Rt=et.clientWidth,Y=et.clientHeight;(et.width!==Math.round(Rt*yt)||et.height!==Math.round(Y*yt))&&(et.width=Math.round(Rt*yt),et.height=Math.round(Y*yt)),lt.setTransform(yt,0,0,yt,0,0),lt.clearRect(0,0,Rt,Y);const Q=(b.snow||0)>(b.rain||0),Tt=Math.min(1,Math.max(b.rain||0,b.snow||0)),Vt=Math.round(g.drops.length*Tt),Ct=w*.25;lt.strokeStyle=Q?"rgba(255,255,255,0.8)":`rgba(174,200,255,${.22+.18*R})`,lt.fillStyle="rgba(255,255,255,0.85)",lt.lineWidth=1,lt.beginPath();for(let re=0;re<Vt;re++){const pe=g.drops[re];pe.y+=J*(Q?.08:1.1)*pe.s,pe.x+=J*Ct*(Q?.3:1),pe.y>1&&(pe.y-=1,pe.x=Math.random()),pe.x>1?pe.x-=1:pe.x<0&&(pe.x+=1);const ae=pe.x*Rt+(Q?Math.sin(P/700+re)*6:0),ge=pe.y*Y;Q?(lt.moveTo(ae+1.6,ge),lt.arc(ae,ge,1.6*pe.s,0,Math.PI*2)):(lt.moveTo(ae,ge),lt.lineTo(ae-Ct*14,ge-16*pe.s))}Q?lt.fill():lt.stroke()};g.raf=requestAnimationFrame(D)}function L(){g&&(cancelAnimationFrame(g.raf),g.cvs.remove(),g=null)}let b={clouds:0},A=0,R=1,H=0,E=6,x=3,w=.15,B=0,k=0,X=0,q=3;const N=e*.62;function z(M){const D=b.rain||0,P=b.snow||0,J=Math.round(h*Math.min(1,Math.max(D,P)));m.setDrawRange(0,J*2);const et=P>D?1.4:9,lt=P>D?.06:.32;for(let yt=0;yt<J;yt++){const Rt=yt*3,Y=t.x-N+f[Rt]*N*2,Q=t.z-N+f[Rt+2]*N*2,Tt=Y>i.minX&&Y<i.maxX&&Q>i.minZ&&Q<i.maxZ,Vt=E-(Tt?x:H);f[Rt+1]=(f[Rt+1]+M*et/Vt)%1;const Ct=f[Rt+1],re=P>D?Math.sin(k*1.3+yt)*.12:0,pe=Y+w*Ct*.6+re,ae=Q+B*Ct*.6,ge=E-Ct*Vt,Se=yt*6;d[Se]=pe,d[Se+1]=ge,d[Se+2]=ae,d[Se+3]=pe-w*lt*.6,d[Se+4]=ge+lt,d[Se+5]=ae-B*lt*.6}m.attributes.position.needsUpdate=!0,_.color.set(P>D?16777215:11454719),_.opacity=(P>D?.85:.38)*(.6+.4*R)}function T(){const M=new Wt("#5d6679").lerp(new Wt(b.rain||b.storm?"#c9ced8":"#ffffff"),R);u.forEach(D=>{const P=D.userData.rank<Math.round(A*c)?1:0;D.material.opacity=P*(.42+.3*R)*Math.min(1,A*1.6),D.material.color.copy(M),X>0&&D.material.color.lerp(new Wt("#ffffff"),X),D.visible=D.material.opacity>.01})}function O(){for(const M of u){const{a:D,r:P,h:J}=M.userData;M.position.set(t.x+Math.cos(D)*P,H+J,t.z+Math.sin(D)*P)}}return{root:r,set(M){b={clouds:0,...M?TM[M.condition]||{}:{}};const D=Number(M?.windBearing),P=Math.min(1.2,(Number(M?.windSpeed)||10)/30);if(Number.isFinite(D)){const J=(D+180)*Math.PI/180;w=Math.sin(J)*P,B=-Math.cos(J)*P}this.refresh(),O(),T()},refresh(){const M=!!(b.rain||b.snow);p.visible=M&&!s(),p.visible&&z(0),M&&s()?S():L()},place(M,D){H=M.elevation,x=H+(M.wallHeight||3)+.05,E=x+3.5,R=D,O(),T(),p.visible&&z(0)},get overcast(){return b.clouds||0},get flash(){return X},get animating(){return p.visible||!!b.storm||Math.abs(A-(b.clouds||0))>.01||X>0},update(M){k+=M;let D=!1;const P=b.clouds||0;if(Math.abs(A-P)>.01?(A+=(P-A)*(1-Math.exp(-M*1.5)),D=!0):A!==P&&(A=P,D=!0),A>0)for(const J of u)J.userData.a+=M*.012;return b.storm&&(q-=M,q<=0&&(X=1,q=4+Math.random()*8)),X>0&&(X=Math.max(0,X-M*3.2),D=!0),A>0&&(O(),T()),p.visible&&(z(M),D=!0),D},dispose(){L(),l.dispose(),m.dispose(),_.dispose(),u.forEach(M=>M.material.dispose()),r.parent?.remove(r)}}}const RM=new URL("media/acs-tv.jpg",document.baseURI).href;class Cl{constructor(){this.color=new Wt("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new fv().load(RM,t=>{try{const e=document.createElement("canvas");e.width=e.height=8;const i=e.getContext("2d");i.drawImage(t.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let u=0;u<s.length;u+=4)o+=s[u],r+=s[u+1],a+=s[u+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,cn).multiplyScalar(2.2)}catch{}this.pending=!0,Cl.onReady?.()}),this.texture.colorSpace=cn}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const Ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ho{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const PM=new El(-1,1,1,-1,0,1);class LM extends tn{constructor(){super(),this.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Oe([0,2,0,0,2,0],2))}}const DM=new LM;class Rl{constructor(t){this._mesh=new ie(DM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,PM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class IM extends Ho{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof hn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ys.clone(t.uniforms),this.material=new hn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Rl(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class df extends Ho{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class UM extends Ho{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class NM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ne);this._width=i.width,this._height=i.height,e=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new IM(Ka),this.copyPass.material.blending=zi,this.timer=new Mv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}df!==void 0&&(r instanceof df?i=!0:r instanceof UM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class OM extends Ho{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Wt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const FM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ko extends Ho{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ne(t.x,t.y):new ne(256,256),this.clearColor=new Wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new An(o,r,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new An(o,r,{type:Fn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new An(o,r,{type:Fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=FM;this.highPassUniforms=Ys.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ne(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ys.clone(Ka.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader,premultipliedAlpha:!0,blending:tl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Wt,this._oldClearAlpha=1,this._basic=new si,this._fsQuad=new Rl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ne(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ko.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ko.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],l=r+1<t?e[r+1]:0,u=a+l;s.push((r*a+(r+1)*l)/u),o.push(u)}return new hn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new hn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ko.BlurDirectionX=new ne(1,0);ko.BlurDirectionY=new ne(0,1);const Ea={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class kM extends Ho{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ys.clone(Ea.uniforms),this.material=new Kp({name:Ea.name,uniforms:this.uniforms,vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader}),this._fsQuad=new Rl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Fe.getTransfer(this._outputColorSpace)===We&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ad?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ld?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ud?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dd?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===cd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const or=new K;function hi(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;or.copy(t),or[i]=0,or.normalize();const u=.5*r/(r+a),c=1-or.angleTo(n)/l;return Math.sign(or[e])===1?c*u:a/(r+a)+u+u*(1-c)}class Pd extends Vn{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new K,u=new K,c=new K(t,e,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,_=new K,p=.5/r;for(let g=0,S=0;g<h.length;g+=3,S+=2)switch(l.fromArray(h,g),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),h[g+0]=c.x*Math.sign(l.x)+u.x*o,h[g+1]=c.y*Math.sign(l.y)+u.y*o,h[g+2]=c.z*Math.sign(l.z)+u.z*o,d[g+0]=u.x,d[g+1]=u.y,d[g+2]=u.z,Math.floor(g/m)){case 0:_.set(1,0,0),f[S+0]=hi(_,u,"z","y",o,i),f[S+1]=1-hi(_,u,"y","z",o,e);break;case 1:_.set(-1,0,0),f[S+0]=1-hi(_,u,"z","y",o,i),f[S+1]=1-hi(_,u,"y","z",o,e);break;case 2:_.set(0,1,0),f[S+0]=1-hi(_,u,"x","z",o,t),f[S+1]=hi(_,u,"z","x",o,i);break;case 3:_.set(0,-1,0),f[S+0]=1-hi(_,u,"x","z",o,t),f[S+1]=1-hi(_,u,"z","x",o,i);break;case 4:_.set(0,0,1),f[S+0]=1-hi(_,u,"x","y",o,t),f[S+1]=1-hi(_,u,"y","x",o,e);break;case 5:_.set(0,0,-1),f[S+0]=hi(_,u,"x","y",o,t),f[S+1]=1-hi(_,u,"y","x",o,e);break}}static fromJSON(t){return new Pd(t.width,t.height,t.depth,t.segments,t.radius)}}const hf=new Map,Ld=new WeakSet,BM=n=>Ld.has(n);function it(n,{rough:t=.85,metal:e=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,t,e,i,s,o].join("|");let a=hf.get(r);return a||(a=new mi({color:n,roughness:t,metalness:e}),i&&(a.emissive=new Wt(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),Ld.add(a),hf.set(r,a)),a}function j(n,t,e,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,t,e)/2-.001)),r=o>.002?new Pd(n,t,e,2,o):new Vn(n,t,e);return r.translate(0,t/2,0),new ie(r,i)}function Qt(n,t,e,i,s=28){const o=new Sn(n,t,e,s);return o.translate(0,e/2,0),new ie(o,i)}function V(n,t=0,e=0,i=0){return n.position.set(t,e,i),n}function ws(n){let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const ff=2.4;function Go(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new Vi(e);return i.wrapS=i.wrapT=Cr,i.colorSpace=cn,i.anisotropy=8,i}function Ks(n,t){const e=new Wt(n),i={};return e.getHSL(i),e.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+t))),`#${e.getHexString()}`}function pf(n){return Go(1024,(t,e)=>{const i=ws(n.length*97+n.charCodeAt(3)),s=16,o=e/s;for(let r=0;r<s;r++){let a=-i()*e*.5;for(;a<e;){const l=e*(.35+i()*.35);t.fillStyle=Ks(n,(i()-.5)*.09),t.fillRect(a,r*o,l,o),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*o,1.5,o),t.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=r*o+i()*o;t.beginPath(),t.moveTo(a,c),t.lineTo(a+l,c+(i()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*o,e,1.5)}})}function mf(n,t,e){return Go(512,(i,s)=>{const o=ws(t*31+n.charCodeAt(2)),r=s/t;i.fillStyle=e,i.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)i.fillStyle=Ks(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function zM(){return Go(512,(n,t)=>{const e=ws(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,t,t);const i=12,s=t/6,o=t/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<t+s;l+=s)n.fillStyle=Ks("#9b958c",(e()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function HM(){return Go(512,(n,t)=>{const e=ws(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,t,t);for(let i=0;i<9e3;i++)n.fillStyle=Ks("#5d8a44",(e()-.5)*.18),n.fillRect(e()*t,e()*t,1.5,3)})}function GM(){return Go(512,(n,t)=>{const e=ws(9091),i=2,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ks("#ecebe7",(e()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+e()*.18})`,n.lineWidth=.6+e()*1.6;let l=o*s+e()*s,u=r*s;for(n.beginPath(),n.moveTo(l,u);u<(r+1)*s;)l+=(e()-.5)*34,u+=10+e()*18,n.lineTo(l,u);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,t),n.fillRect(0,o*s-.75,t,1.5)})}function VM(){return Go(512,(n,t)=>{const e=ws(5150),i=4,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Ks("#6b7079",(e()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=Ks("#6b7079",(e()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+e()*s,r*s+e()*s,l?3:1,l?1:3)}}})}const gf={marble:GM,carpet:VM,paving:zM,grass:HM,oak:()=>pf("#c7a47c"),walnut:()=>pf("#94705a"),tile:()=>mf("#d5dade",4,"#aab0b8"),stone:()=>mf("#a2a7ae",3,"#7c828b")},Ta=new Map;function WM(n){const t=gf[n]?n:"oak";return Ta.has(t)||(Ta.set(t,new mi({map:gf[t](),roughness:t==="marble"?.28:t==="tile"||t==="stone"?.55:t==="grass"||t==="paving"||t==="carpet"?.95:.75})),Ld.add(Ta.get(t))),Ta.get(t)}function $M(n,t){const e=new Ci(n.w,n.d);e.rotateX(-Math.PI/2),e.translate(n.x+n.w/2,0,n.z+n.d/2);const i=e.attributes.position,s=e.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/ff,i.getZ(r)/ff);const o=new ie(e,WM(t));return o.receiveShadow=!0,o}const Ro=.2,a0=.1,vf=.14,wo=1e-4,_f=.15,xf=.05,XM=.28,rr=n=>Math.round(n*1e3);function qM(n){const t=new Map,e=(a,l)=>{const u=`${a}:${rr(l)}`;return t.has(u)||t.set(u,{axis:a,c:l,edges:[],openings:[]}),t.get(u)};for(const a of n.roomParts)e("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),e("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),e("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),e("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${rr(a.from[1])}`:`z:${rr(a.from[0])}`,c=t.get(u);if(!c)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of t.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[rr(c.a),rr(c.b)]))].sort((c,h)=>c-h).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const h=(l[c]+l[c+1])/2,d=a.edges.filter(_=>_.a<h&&h<_.b);if(!d.length||d.length>1&&d.every(_=>_.room===d[0].room))continue;const f={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},m=u[u.length-1];m&&Math.abs(m.b-f.a)<wo&&m.kind===f.kind&&m.inside===f.inside&&m.opening===f.opening?m.b=f.b:u.push(f)}u.forEach((c,h)=>{c.freeA=!(u[h-1]&&Math.abs(u[h-1].b-c.a)<wo),c.freeB=!(u[h+1]&&Math.abs(u[h+1].a-c.b)<wo)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?Ro:a0)/2,r=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<wo&&u.a-wo<=a.c&&a.c<=u.b+wo);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function YM(n){const t=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,u,c,h,d,f]of a){const m=d==="h"?u:l;let _=[[d==="h"?l:u,d==="h"?c:h]];for(const p of n){if(!(d==="h"?f<0?Math.abs(p.z+p.d-m)<1e-6:Math.abs(p.z-m)<1e-6:f<0?Math.abs(p.x+p.w-m)<1e-6:Math.abs(p.x-m)<1e-6))continue;const[S,L]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];_=_.flatMap(([b,A])=>[[b,Math.min(A,S)],[Math.max(b,L),A]].filter(([R,H])=>H-R>1e-6))}for(const[p,g]of _)t.push(d==="h"?[p,m,g,m]:[m,p,m,g])}}return t}function KM(n,t=n.levels[0]){const e=new Ne,i=[],s=t.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(w=>w.level===t.id),a=n.openings.filter(w=>w.level===t.id),{minX:l,minZ:u,maxX:c,maxZ:h}=t.bounds;if(t.elevation===0){const w=j(c-l+.7,.3,h-u+.7,it("#141927",{rough:.9}),{r:.12});V(w,(l+c)/2,-.305,(u+h)/2),w.receiveShadow=!0,e.add(w)}else{const w=it("#1d2232",{rough:.9});for(const B of r){const k=j(B.w+Ro,Qa-.01,B.d+Ro,w,{r:0});V(k,B.x+B.w/2,-Qa,B.z+B.d/2),k.receiveShadow=!0,e.add(k)}}for(const w of r){const B=$M(w,w.floor);B.userData={kind:"room",id:w.id},i.push(B),e.add(B)}const d=new si({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:fi}),f=o+.06;for(const w of new Set(r.filter(B=>B.active===!1).map(B=>B.id))){const B=r.filter(k=>k.id===w);for(const k of B){const X=new ie(new Ci(k.w,k.d),d);X.rotation.x=-Math.PI/2,X.position.set(k.x+k.w/2,f+.002,k.z+k.d/2),X.renderOrder=5,e.add(X)}for(const[k,X,q,N]of YM(B)){const z=Math.hypot(q-k,N-X),T=new ie(new Ci(z,f),d);T.position.set((k+q)/2,f/2+.002,(X+N)/2),X===N?T.rotation.y=0:T.rotation.y=Math.PI/2,T.renderOrder=5,e.add(T)}}const m=it(t.wallColor||"#e7e3db",{rough:.95}),_=it("#262b3a",{rough:.8}),p=[m,m,_,m,m,m],g=new si({colorWrite:!1,depthWrite:!1}),S=new mi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),L=it("#2c3142",{rough:.6}),b=(w,B,k,X,q,N,z=p,T=e)=>{const O=k-B,M=w.axis==="x"?new Vn(O,q-X,N):new Vn(N,q-X,O),D=new ie(M,z),P=(B+k)/2;return D.position.set(w.axis==="x"?P:w.c,(X+q)/2,w.axis==="x"?w.c:P),D.castShadow=D.receiveShadow=!0,T.add(D),D},A=new Map,R=(w,B)=>{const k=`${w},${B}`;if(!A.has(k)){const X={nx:w,nz:B,tall:new Ne,curb:new Ne,near:null,up:1};e.add(X.tall,X.curb),A.set(k,X)}return A.get(k)},H=r.filter(w=>!w.outdoor);for(const w of qM({roomParts:H,openings:a})){const B=w.kind==="exterior",k=B?Ro:a0,X=w.a-w.extA,q=w.b+w.extB,N=w.opening?.type;let z=e;if(B&&N!=="open"){const O=(M,D)=>{const P=b(w,X,q,M,D,k+.02,g,e);P.receiveShadow=!1};N==="window"?(O(0,w.opening.sill),O(Math.min(w.opening.head,s),s+.05)):O(0,s+.05)}if(B){const O=R(w.axis==="z"?-w.inside:0,w.axis==="x"?-w.inside:0);N!=="door"&&b(w,X,q,0,vf,k,p,O.curb),z=O.tall}if(N==="door"||N==="open")continue;const T=B?s:o;if(N==="window"&&B){const{sill:O,head:M}=w.opening;b(w,X,q,0,O,k,p,z),b(w,X,q,Math.min(M,s),s,k,p,z);const D=b(w,X,q,O,M,.03,S,z);D.castShadow=!1;const P=.05,J=[[X,X+P,O,M],[q-P,q,O,M],[X,q,O,O+P],[X,q,M-P,M]];q-X>1.2&&J.push([(X+q)/2-P/2,(X+q)/2+P/2,O,M]);for(const[et,lt,yt,Rt]of J)b(w,et,lt,yt,Rt,.07,L,z);continue}N!=="window"&&(b(w,X,q,0,T,k,p,z),!B&&o<s&&(b(w,X,q,o,s,.04,g).receiveShadow=!1))}for(const w of H){const B=new ie(new Vn(w.w+Ro,.06,w.d+Ro),g);B.position.set(w.x+w.w/2,s+.03,w.z+w.d/2),B.castShadow=!0,e.add(B)}const E=vf/s,x=w=>{const B=w.up===0;w.curb.visible=B,w.tall.visible=!B,w.tall.scale.y=E+(1-E)*w.up*w.up*(3-2*w.up)};return{group:e,floors:i,glass:S,view(w,B){for(const k of A.values()){const X=k.nx*w+k.nz*B;k.near===null?(k.near=X>_f,k.up=k.near?0:1,x(k)):k.near=X>_f+(k.near?-xf:xf)}},update(w){let B=!1,k=!1;for(const X of A.values()){const q=X.near?0:1;if(X.up===q)continue;const N=w/XM;X.up=q>X.up?Math.min(q,X.up+N):Math.max(q,X.up-N),x(X),X.up===q?k=!0:B=!0}return B?"moving":k?"stopped":null}}}const ys="#a98459",Eo="#5a4334",Ji="#eceae5",pn="#1b1c21",To="#9a9fa8",Qe=(...n)=>{const t=new Ne;return t.add(...n.flat().filter(Boolean)),t};function Za(n,t=.75){return`#${new Wt(n).multiplyScalar(t).getHexString()}`}function Ii(n,t,e,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(V(Qt(o,o*.8,e,i,10),a*(n/2-s),0,l*(t/2-s)));return r}function yf(n,t,e,i){const s=it(e,{rough:1}),o=it(Za(e,.82),{rough:1}),r=.2,a=n-r*2,l=[...Ii(n,t,.1,it(pn,{rough:.5}),.08),V(j(n,.2,t,o,{r:.05}),0,.1,0),V(j(a,.52,.24,o,{r:.09}),0,.3,-t/2+.12)];for(const c of[-1,1])l.push(V(j(r,.36,t,o,{r:.08}),c*(n/2-r/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const h=-a/2+u*(c+.5);l.push(V(j(u-.02,.17,t-.3,s,{r:.06}),h,.3,.1));const d=V(j(u-.04,.36,.16,s,{r:.07}),h,.46,-t/2+.3);d.rotation.x=-.14,l.push(d)}return Qe(l)}function Aa(n=pn){const t=it(n,{rough:.7}),e=V(j(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,Qe(...Ii(.42,.42,.44,t,.04,.015),V(j(.44,.05,.44,t,{r:.02}),0,.42,0),e)}const Mf=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],bf=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],Sf=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function Ca({pose:n="stand",look:t=0,shirt:e,pants:i="#232a3a"}={}){const s=it(e||Mf[t%Mf.length],{rough:.85}),o=it(i,{rough:.85}),r=it(bf[t%bf.length],{rough:.7}),a=it(Sf[t%Sf.length],{rough:.9}),l=it("#141414",{rough:.6}),u=new ie(new Ni(.105,18,14),r),c=new ie(new Ni(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new Ne;return n==="sit"?(h.add(V(j(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),V(j(.3,.47,.12,o,{r:.04}),0,.02,.36),V(j(.3,.05,.22,l,{r:.02}),0,0,.42),V(j(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),V(j(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),V(j(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),V(j(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),V(j(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),V(j(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),u.position.set(0,.49+.8,-.05)):(h.add(V(j(.13,.82,.15,o,{r:.05}),-.085,.03,0),V(j(.13,.82,.15,o,{r:.05}),.085,.03,0),V(j(.14,.05,.26,l,{r:.02}),-.085,0,.04),V(j(.14,.05,.26,l,{r:.02}),.085,0,.04),V(j(.4,.6,.23,s,{r:.08}),0,.82,0),V(j(.085,.58,.1,s,{r:.04}),-.245,.84,0),V(j(.085,.58,.1,s,{r:.04}),.245,.84,0),V(j(.08,.08,.08,r,{r:.03}),0,1.4,0)),u.position.set(0,1.56,0)),c.position.copy(u.position).add(new K(0,.012,-.012)),h.add(u,c),h}function ZM(n){return[V(j(n,.04,.65,it(ys,{rough:.55}),{r:.012}),0,.72,0),...Ii(n,.65,.72,it(pn),.06,.02),V(j(.56,.34,.025,it(pn,{rough:.3}),{r:.008}),0,.86,-.18),V(j(.2,.1,.12,it(pn),{r:.008}),0,.76,-.18)]}function Ns(n,t,e,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(V(j(.008,t,.006,o,{r:0}),-n/2+n/s*a,e,i));return r}const l0={rug({size:n=[2,1.4],color:t="#3b4a66"}){const e=Qe(V(j(n[0],.016,n[1],it(t,{rough:1}),{r:.006}),0,0,0),V(j(n[0]-.24,.018,n[1]-.24,it(Za(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:n=2.2,color:t="#8b93a7"}){const e=yf(n,.95,t,n>2?3:2),i=V(j(.36,.36,.12,it("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),e.add(i),e},armchair({color:n="#c28a5a"}){return yf(.92,.88,n,1)},coffeeTable({width:n=1.1}){const t=it(ys,{rough:.6});return Qe(V(j(n,.04,.58,t,{r:.015}),0,.36,0),V(j(n-.16,.02,.44,it(pn,{rough:.5}),{r:.008}),0,.14,0),...Ii(n,.58,.36,it(pn,{rough:.5}),.07,.015),V(j(.24,.035,.17,it("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),V(Qt(.05,.04,.09,it(Ji,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const t=n*.84,e=t*.5625,i=new mi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return Qe(V(j(n,.36,.4,it(Eo,{rough:.6}),{r:.015}),0,.1,0),...Ii(n,.4,.1,it(pn),.08,.015),...Ns(n,.3,.13,.2,3,it(pn)),V(j(t+.03,e+.03,.035,it(pn,{rough:.4}),{r:.008}),0,.72,-.15),V(j(t-.02,e-.02,.01,i,{r:0}),0,.745,-.129),V(j(.5,.07,.09,it("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return Qe(V(j(n,.36,.4,it(Eo,{rough:.6}),{r:.015}),0,.1,0),...Ii(n,.4,.1,it(pn),.08,.015),...Ns(n,.3,.13,.2,3,it(pn)))},sideboard({width:n=1.6}){return Qe(...Ii(n,.42,.16,it(pn),.07,.015),V(j(n,.6,.42,it(ys,{rough:.6}),{r:.015}),0,.16,0),...Ns(n,.54,.19,.21,4,it(Eo)),V(Qt(.07,.05,.26,it("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),V(j(.3,.05,.2,it("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:t=6}){const i=it("#b48d63",{rough:.55}),s=Qe(V(j(n,.05,.95,i,{r:.02}),0,.71,0),...Ii(n,.95,.71,it(pn,{rough:.5}),.1,.028),V(Qt(.16,.1,.07,it(Ji,{rough:.4})),0,.76,0)),o=Math.ceil(t/2);for(let r=0;r<t;r++){const a=r<o?1:-1,l=r<o?r:r-o,u=r<o?o:t-o,c=Aa("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:t=3}){const e=Qe(V(j(n-.12,.88,.62,it("#39424f",{rough:.7}),{r:.015}),0,0,-.04),V(j(n,.05,.86,it("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<t;i++){const s=-n/2+n/t*(i+.5);e.add(Qe(V(Qt(.16,.16,.012,it(pn,{rough:.4})),s,0,.62),V(Qt(.015,.015,.64,it(To,{rough:.3,metal:.8}),10),s,0,.62),V(Qt(.17,.15,.05,it("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:n=3,upper:t=!0}){const e=it("#e4e1da",{rough:.6}),i=it("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=Qe(V(j(n,.86,.6,e,{r:.008}),0,0,0),...Ns(n,.78,.06,.3,s,i),V(j(n+.02,.04,.63,it("#33363d",{rough:.35}),{r:.008}),0,.86,.005),V(j(.58,.012,.5,it("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),V(j(.5,.012,.38,it(To,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),V(Qt(.015,.015,.24,it(To,{rough:.25,metal:.9}),10),n/4,.9,-.22));return t&&o.add(V(j(n,.72,.35,e,{r:.008}),0,1.48,-.125),...Ns(n,.66,1.51,.05,s,i),V(j(.7,.1,.42,it("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=it("#c5c9d0",{rough:.35,metal:.5});return Qe(V(j(.7,1.92,.68,n,{r:.025}),0,0,0),V(j(.66,.008,.005,it("#7c8088"),{r:0}),0,1.25,.34),V(j(.02,.5,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),V(j(.02,.4,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:t="#7f8fb5"}){const i=it("#f1efea",{rough:1}),s=Qe(V(j(n+.1,.26,2.1+.04,it(Eo,{rough:.7}),{r:.03}),0,.04,0),V(j(n+.16,1.02,.1,it(Za(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),V(j(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),V(j(n+.05,.13,2.1*.63,it(t,{rough:1}),{r:.06}),0,.4,2.1*.17),V(j(n+.06,.05,.3,it(Za(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=V(j(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return Qe(V(j(.46,.44,.4,it(ys,{rough:.6}),{r:.015}),0,.06,0),...Ii(.46,.4,.06,it(pn),.06,.014),V(j(.4,.006,.005,it(Eo),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const t=Qe(...Ii(n,.45,.1,it(pn),.06,.015),V(j(n,.74,.45,it(Ji,{rough:.6}),{r:.015}),0,.1,0),V(Qt(.09,.07,.18,it("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let e=1;e<3;e++)t.add(V(j(n-.06,.006,.005,it("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:n=1.2}){const t=ws(Math.round(n*1e3)),e=[it("#3f7d52",{rough:.9}),it("#4f9462",{rough:.9}),it("#35694a",{rough:.9})],i=Qe(V(Qt(.17,.12,.3,it("#d7d0c4",{rough:.8})),0,0,0),V(Qt(.15,.15,.02,it("#3a2c22",{rough:1})),0,.285,0),V(Qt(.015,.02,n*.55,it("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),u=t()*Math.PI*2,c=new ie(new Ed(.13+t()*.1,1),e[o%3]);c.position.set(Math.cos(u)*l*t(),a,Math.sin(u)*l*t()),c.scale.y=.75+t()*.3,i.add(c)}return i},vanity({width:n=1}){const t=new mi({color:"#b9c7dc",roughness:.12,metalness:.9});return Qe(V(j(n,.62,.48,it(ys,{rough:.6}),{r:.012}),0,.2,0),...Ns(n,.56,.23,.24,2,it(Eo)),V(j(n+.03,.04,.5,it(Ji,{rough:.25}),{r:.012}),0,.82,0),V(Qt(.19,.15,.1,it(Ji,{rough:.2})),0,.86,.02),V(Qt(.012,.012,.2,it(To,{rough:.2,metal:.9}),10),0,.86,-.18),V(j(n*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return Qe(V(j(1.7,.56,.78,it(Ji,{rough:.25}),{r:.1}),0,0,0),V(j(1.5,.02,.58,it("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),V(Qt(.014,.014,.2,it(To,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=it(Ji,{rough:.25}),t=V(Qt(.19,.13,.4,n),0,0,.1);t.scale.z=1.25;const e=V(Qt(.2,.2,.03,n),0,.4,.1);return e.scale.z=1.25,Qe(V(j(.38,.78,.17,n,{r:.03}),0,0,-.24),t,e)},desk({width:n=1.4,staff:t=!1,look:e=0}){const i=Aa("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...ZM(n),i];if(t){const o=Ca({pose:"sit",look:e});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return Qe(...s)},person({pose:n="stand",look:t=0,shirt:e,pants:i}){return n!=="sit"?Ca({pose:n,look:t,shirt:e,pants:i}):Qe(Aa("#2b2e37"),Ca({pose:n,look:t,shirt:e,pants:i}))},wardrobe({width:n=1.6,height:t=2.1}){return Qe(V(j(n,t,.6,it(Ji,{rough:.6}),{r:.015}),0,0,0),...Ns(n,t-.08,.04,.3,Math.max(2,Math.round(n/.55)),it("#b9b6ae")))},bookshelf({width:n=1,height:t=1.8}){const e=ws(Math.round(n*100+t*7)),i=it(ys,{rough:.6}),s=Qe(V(j(n,t,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(V(j(.03,t,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(t-.03)*(a/o);if(s.add(V(j(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+e()*.04,h=.2+e()*.1;s.add(V(j(c,h,.2,it(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,e()<.12&&(u+=.12)}}return s},counter({width:n=2.4,depth:t=1.6,staff:e=!1,look:i=1}){const s=it(Ji,{rough:.45}),o=it(ys,{rough:.5}),r=t/2,a=Aa("#2b2e37");return a.position.z=r-1,Qe(V(j(n,1.08,.1,s,{r:.02}),0,0,r-.05),V(j(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),V(j(.1,1.08,t,s,{r:.02}),-n/2+.05,0,0),V(j(.1,1.08,t,s,{r:.02}),n/2-.05,0,0),V(j(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),V(j(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),V(j(.5,.32,.025,it(pn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...e?[V(Ca({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:t=.9,height:e=1.78}){const i=t/2,s=it("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return Qe(V(j(n,e-.09,t,it("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),V(j(n*.62,e*.17,.02,s,{r:.005}),0,e*.58,i+.012),V(j(n*.7,.04,.16,it(To,{rough:.35,metal:.6}),{r:.01}),0,e*.47,i+.07),V(j(n+.016,.09,t+.016,it("#1f4e9c",{rough:.4}),{r:.02}),0,e-.09,0))},stairs({width:n=1,depth:t=2.8,height:e=2.9}){const i=Math.max(3,Math.round(e/.18)),s=e/i,o=t/i,r=it("#d9d4cb",{rough:.9}),a=it(ys,{rough:.6}),l=new Ne;for(let f=0;f<i;f++){const m=t/2-o*(f+.5);l.add(V(j(n,s*f+s-.03,o,r,{r:0}),0,0,m)),l.add(V(j(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,m))}const u=it(pn,{rough:.5}),c=Math.atan2(e,t),h=Math.hypot(e,t),d=V(j(.04,.04,h,u,{r:.015}),n/2-.03,e/2+.9,0);d.rotation.x=c,l.add(d);for(const f of[.1,.5,.9])l.add(V(j(.025,.9,.025,u,{r:0}),n/2-.03,e*f,t/2-t*f));return l}},cl=Object.keys(l0);function JM(n){const t=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"tvStand":return[t||1.5,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,n.depth||2.8];case"counter":return[t||2.4,n.depth||1.6];case"atm":return[t||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function jM(n){const t=new Ne;for(const e of n){const i=l0[e.type];if(!i||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}const s=i(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=ls.degToRad(e.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),t.add(s)}return t}const gc=n=>n==null?[]:Array.isArray(n)?n:[n],vc=n=>n.split(".")[1]||"",QM=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),t2={s:1,sec:1,min:60,h:3600};function wf(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const t=n.split(":").map(Number);return t.some(e=>!Number.isFinite(e))?null:t.length===3?t[0]*3600+t[1]*60+t[2]:t.length===2?t[0]*3600+t[1]*60:t[0]}if(typeof n=="object"){const t=e=>Number(n[e])||0;return t("days")*86400+t("hours")*3600+t("minutes")*60+t("seconds")+t("milliseconds")/1e3}return null}async function e2(n){const t=Ge(),e=new Map;if(!t?.states)return e;const i=t.states,s=t.entities||{},o=new Map;for(const[p,g]of Object.entries(s))g?.device_id&&o.set(g.device_id,[...o.get(g.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>t.callWS?.({type:"automation/config",entity_id:p}).then(g=>[p,g?.config],()=>[p,null])));let h=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await t.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,m=p=>gc(p).map(f).filter(Boolean),_=(p,g)=>{const S=p.action??p.service;return typeof S=="string"&&/\.turn_off$/.test(S)?[...m(p.target?.entity_id),...m(p.entity_id),...m(p.data?.entity_id)].includes(g):p.type==="turn_off"&&f(p.entity_id)===g};for(const[p,g]of c){if(!g)continue;const S=gc(g.actions??g.action).filter(L=>L&&L.enabled!==!1);for(const L of gc(g.triggers??g.trigger)){if(!L||L.enabled===!1)continue;const b=L.trigger??L.platform;if(b==="state"&&String(L.to)==="on"||b==="device"&&L.type==="turned_on")for(const R of m(L.entity_id)){const H=S.findIndex(w=>_(w,R));if(H<0)continue;const E=wf(L.for);let x=null;if(E)x={mode:"for",delay:E};else{const w=S.slice(0,H).filter(B=>B.delay!=null).reduce((B,k)=>B+(wf(k.delay)??NaN),0);w>0&&(x={mode:"delay",delay:w})}x&&l.set(R,[...l.get(R)||[],{...x,automation:p,name:i[p]?.attributes?.friendly_name||g.alias||p}])}}}for(const p of n.lights){const g=p.link?.service==="homeassistant"?p.link.id:null;if(!g)continue;const S=r(g),L=vc(g),b=(w,B)=>S.find(k=>a(k)===w)||(i[B]?B:null),A={entity:g,autos:l.get(g)||[]},R=b("auto_off_at",`sensor.${L}_auto_off_at`);R&&(A.tplink={at:R,enabled:b("auto_off_enabled",`switch.${L}_auto_off_enabled`),minutes:b("auto_off_minutes",`number.${L}_turn_off_in`)});const H=S.filter(w=>w.startsWith("number.")&&/timer|countdown/i.test(`${w} ${s[w]?.name||""}`)),E=(w,B)=>{let k=0;for(;k<w.length&&w[k]===B[k];)k++;return k},x=H.sort((w,B)=>E(vc(B),L)-E(vc(w),L))[0];x&&(A.countdown=x),(A.tplink||A.countdown||A.autos.length)&&e.set(p.id,A)}return e}function n2(n,t,e=Date.now(),i=new Map){const s=t[n.entity];if(!QM(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||t[n.tplink.enabled]?.state==="on")){const l=Date.parse(t[n.tplink.at]?.state),u=Number(t[n.tplink.minutes]?.state);l>e&&o.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=t[n.countdown],u=Number(l?.state)*(t2[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,h=i.get(n.countdown),d=h&&h.since===s.last_changed?Math.max(h.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>e&&o.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=t[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const h=Date.parse(u.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(c=h+l.delay*1e3)}c>e&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,u)=>l.ends-u.ends)[0],a=(r.ends-e)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function c0(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function i2(n){n=Math.max(0,Math.ceil(n));const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return t?`${t}:${s(e)}:${s(i)}`:`${e}:${s(i)}`}function _c(n){const t=Math.floor(n/3600),e=Math.round(n%3600/60);return[t?`${t} h`:"",e?`${e} min`:""].filter(Boolean).join(" ")||"0 min"}function s2(n,{sources:t,tick:e},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await e2(n)}catch{s=new Map}r||t?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=Ge()?.states;if(!c||!s.size)return;const h=new Map;for(const[d,f]of s){const m=n2(f,c,Date.now(),o);m&&h.set(d,m)}e?.(h)},i);return()=>{r=!0,clearInterval(u),clearInterval(l)}}const Ra=128,o2=.024;function r2(){const n=document.createElement("canvas");n.width=n.height=Ra;const t=n.getContext("2d"),e=new Vi(n);e.colorSpace=cn;const i=new Ir(new Oo({map:e,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(o2),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=c0(r.left),u=r.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const h=Ra/2;return t.clearRect(0,0,Ra,Ra),t.beginPath(),t.arc(h,h,60,0,Math.PI*2),t.fillStyle="rgba(12, 16, 24, 0.82)",t.fill(),t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(h,h,50,0,Math.PI*2),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke(),t.beginPath(),t.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),t.strokeStyle=u?"#ff8a5c":"#ffc24d",t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,t.fillText(l,h,h-6),t.font="600 17px system-ui, sans-serif",t.globalAlpha=.7,t.fillText("off in",h,h+24),t.globalAlpha=1,e.needsUpdate=!0,!0}return{sprite:i,set:o}}const u0=1200,Nr=n=>n==null?"none":n<800?"good":n<1200?"fair":n<2e3?"poor":"bad",Ef={none:"#8d96a8",good:"#3ccf7a",fair:"#f3c13a",poor:"#ff8a2a",bad:"#ff3b3b"},ar=[[2200,new Wt("#ff9438")],[3e3,new Wt("#ffbd7a")],[4200,new Wt("#ffe2c2")],[6500,new Wt("#dfe9ff")]];function a2(n,t=new Wt){const e=Math.min(6500,Math.max(2200,n));for(let i=0;i<ar.length-1;i++){const[s,o]=ar[i],[r,a]=ar[i+1];if(e<=r)return t.copy(o).lerp(a,(e-s)/(r-s))}return t.copy(ar[ar.length-1][1])}function Ja(n,t=new Wt){return n.color?t.set(n.color):a2(n.temp,t)}const ji="#23262e";function Te(){return new mi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Ao(n,t){const e=new Jp(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=n,e.userData.canShadow=!0,e}function ln(n,t,{shadow:e=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new wl(16777215,0,i,2);return r.position.set(s,t,o),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const l2={ceiling(n,t){const e=n.y??t-.14;return{parts:[V(Qt(.012,.012,t-e-.05,it(ji),8),0,e+.05,0)],glow:[V(Qt(.27,.27,.055,Te(),40),0,e,0)],lights:[Ao(n.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(n,t){const e=n.y??1.8,i=new ie(new Ni(.17,32,20),Te());return i.position.set(0,e,0),{parts:[V(Qt(.006,.006,t-e-.15,it(ji),6),0,e+.15,0),V(Qt(.04,.05,.05,it(ji,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[i],lights:[Ao(n.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(n,t){const e=n.y??t-.16,i=[-.32,0,.32].map(s=>V(Qt(.055,.045,.1,Te(),20),s,e-.05,0));return{parts:[V(j(.95,.03,.05,it(ji,{rough:.5}),{r:.01}),0,e+.05,0)],glow:i,lights:[Ao(n.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(n){const t=Qt(.14,.19,.3,Te(),32);return{parts:[V(Qt(.15,.16,.025,it(ji,{rough:.4,metal:.5})),0,0,0),V(Qt(.011,.011,1.3,it(ji,{rough:.4,metal:.5}),8),0,.02,0)],glow:[V(t,0,1.28,0)],lights:[ln(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const t=n.y??.5;return{parts:[V(Qt(.065,.075,.02,it(ji,{rough:.4,metal:.5})),0,t,0),V(Qt(.01,.01,.18,it(ji,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[V(Qt(.085,.125,.17,Te(),28),0,t+.18,0)],lights:[ln(n.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},strip(n){const t=n.y??1,e=n.length??1,i=Math.max(1,Math.round(e/1)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(ln((n.intensity??1.6)/i,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[V(j(e,.022,.022,Te(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}},chandelier(n,t){const e=n.y??t-.75,i=it("#c9a25a",{rough:.28,metal:.85}),s=Te(),o=[V(Qt(.008,.008,t-e-.12,i,8),0,e+.12,0),V(Qt(.07,.03,.06,i,20),0,t-.06,0),V(new ie(new Ni(.075,24,16),i),0,e+.05,0),V(Qt(.02,.05,.12,i,16),0,e-.1,0)],r=new ie(new bi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(V(r,0,e-.02,0));const a=[],l=6;for(let u=0;u<l;u++){const c=u/l*Math.PI*2,h=Math.cos(c)*.4,d=Math.sin(c)*.4,f=j(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-c,o.push(V(f,0,e+.03,0)),o.push(V(Qt(.028,.02,.05,i,14),h,e+.03,d));const m=new ie(new Ni(.038,16,12),s);m.scale.y=1.35,a.push(V(m,h,e+.12,d))}for(let u=0;u<12;u++){const c=(u+.5)/12*Math.PI*2,h=new ie(new Td(.022),s);h.scale.y=1.8,a.push(V(h,Math.cos(c)*.4,e-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[ln(n.intensity??9,e+.05)],hit:[1,.9,1,e]}},sconce(n){const t=n.y??1.8,e=it("#b8925a",{rough:.35,metal:.75});return{parts:[V(j(.07,.16,.02,e,{r:.006}),0,t-.08,.11),V(j(.03,.025,.07,e,{r:.004}),0,t-.012,.14)],glow:[V(Qt(.05,.05,.2,Te(),24),0,t-.1,.2)],lights:[ln(n.intensity??1.6,t+.14,{shadow:!1,distance:2.6,z:.2}),ln(n.intensity??1.6,t-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,t]}},mirror(n){const t=n.y??1.95,e=n.length??.8,i=Math.max(1,Math.round(e/.8)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(ln((n.intensity??2.2)/i,t-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[V(j(e,.045,.04,it("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,t-.0225,.12)],glow:[V(j(e-.02,.014,.012,Te(),{r:.004}),0,t-.04,.142)],lights:s,hit:[e+.2,.3,.4,t]}},track(n,t){const e=n.y??t-.03,i=n.length??2,s=it("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[V(j(i,.035,.045,s,{r:.006}),0,e-.035,0)],a=[];for(let c=0;c<o;c++){const h=-i/2+i/o*(c+.5);r.push(V(Qt(.008,.008,.05,s,8),h,e-.085,0)),r.push(V(Qt(.035,.04,.12,s,18),h,e-.2,0)),a.push(V(Qt(.03,.03,.006,Te(),18),h,e-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let c=0;c<l;c++){const h=-i/2+i/l*(c+.5),d=Ao((n.intensity??18)/l,e-.22);d.position.x=h,d.target.position.x=h,c>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:r,glow:a,lights:u,hit:[i+.2,.4,.4,e-.15]}},linear(n,t){const e=n.y??t-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(ln((n.intensity??4)/s,e-.18,{shadow:!1,distance:4,x:a}))}return{parts:[V(j(i,.02,.07,it("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,e-.02,0)],glow:[V(j(i-.02,.008,.05,Te(),{r:.002}),0,e-.026,0)],lights:o,hit:[i+.2,.35,.4,e-.1]}},cove(n,t){const e=n.y??t-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(ln((n.intensity??2)/s,e+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[V(j(i,.1,.035,it("#ece9e2",{rough:.9}),{r:.004}),0,e,.05),V(j(i,.02,.16,it("#ece9e2",{rough:.9}),{r:.004}),0,e,-.03)],glow:[V(j(i-.04,.012,.012,Te(),{r:.003}),0,e+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,e]}},garden(n){const t=n.y??0,e=it("#2b2e33",{rough:.55,metal:.35});return{parts:[V(Qt(.05,.06,.5,e,20),0,t,0),V(Qt(.075,.075,.025,e,24),0,t+.58,0)],glow:[V(Qt(.052,.052,.08,Te(),20),0,t+.5,0)],lights:[ln(n.intensity??1.4,t+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,t+.3]}},downlight(n,t){const e=n.y??t-.01;return{parts:[V(Qt(.065,.065,.012,it("#e9e9ea",{rough:.4}),28),0,e-.012,0)],glow:[V(Qt(.047,.047,.006,Te(),24),0,e-.017,0)],lights:[Ao(n.intensity??8,e-.03)],hit:[.35,.3,.35,e-.08]}},pictureLight(n){const t=n.y??2,e=n.length??.6,i=it("#b8925a",{rough:.3,metal:.8}),s=j(.02,.02,.14,i,{r:.006});return{parts:[V(j(.06,.08,.015,i,{r:.006}),0,t-.04,.11),V(s,0,t-.01,.18),V(j(e,.03,.06,i,{r:.012}),0,t-.015,.26)],glow:[V(j(e-.04,.006,.03,Te(),{r:.002}),0,t-.021,.255)],lights:[ln(n.intensity??1.1,t-.15,{shadow:!1,distance:1.8,z:.2})],hit:[e+.2,.3,.4,t]}},stepLight(n){const t=n.y??.3;return{parts:[V(j(.12,.07,.015,it("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,t-.035,.11)],glow:[V(j(.09,.012,.01,Te(),{r:.003}),0,t-.026,.118)],lights:[ln(n.intensity??.6,t-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,t]}},uplight(n){const t=n.y??0;return{parts:[V(Qt(.075,.075,.012,it("#8d9299",{rough:.35,metal:.8}),28),0,t,0)],glow:[V(Qt(.055,.055,.014,Te(),24),0,t+.001,0)],lights:[ln(n.intensity??1.4,t+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,t+.1]}},lantern(n){const t=n.y??2.1,e=it("#1f2125",{rough:.5,metal:.4}),i=Qt(.01,.13,.08,e,4);return i.rotation.y=Math.PI/4,{parts:[V(j(.06,.16,.02,e,{r:.006}),0,t-.08,.11),V(j(.03,.03,.1,e,{r:.006}),0,t+.02,.16),V(j(.17,.02,.17,e,{r:.004}),0,t-.3,.27),V(i,0,t-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>V(j(.015,.26,.015,e,{r:0}),s*.078,t-.28,.27+o*.078))],glow:[V(j(.13,.22,.13,Te(),{r:.01}),0,t-.27,.27)],lights:[ln(n.intensity??1.8,t-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,t-.15]}},cluster(n,t){const e=n.y??t-.9,i=it("#1d1f24",{rough:.5}),s=[V(Qt(.12,.12,.025,i,28),0,t-.025,0)],o=[],r=Te(),a=[0,.18,.08,.26,.12];return a.forEach((l,u)=>{const c=u/a.length*Math.PI*2,h=u===0?0:.17,d=Math.cos(c)*h,f=Math.sin(c)*h,m=e+.15-l;s.push(V(Qt(.004,.004,t-m-.07,i,6),d,m+.07,f)),o.push(V(new ie(new Ni(.075,24,16),r),d,m,f))}),{parts:s,glow:o,lights:[ln(n.intensity??7,e)],hit:[.7,.8,.7,e]}},ring(n,t){const e=n.y??t-.8,i=(n.length??.8)/2,s=new ie(new bi(i,.022,12,96),Te());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(V(Qt(.003,.003,t-e,it("#1d1f24"),6),Math.cos(a)*i,e,Math.sin(a)*i))}return{parts:o,glow:[V(s,0,e,0)],lights:[ln(n.intensity??7,e-.05)],hit:[i*2+.2,.4,i*2+.2,e]}},flood(n){const t=n.y??2.6,e=it("#2a2c30",{rough:.45,metal:.5}),i=new Ne;i.add(V(j(.24,.17,.07,e,{r:.012}),0,-.085,0)),i.add(V(j(.2,.13,.01,Te(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,t-.05,.24);const s=i.children[1],o=Ao(n.intensity??14,t-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[V(j(.05,.05,.14,e,{r:.008}),0,t-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,t-.1]}},evCharger(n){const t=n.y??1.2,e=it("#eceef0",{rough:.35}),i=it("#18191d",{rough:.6}),s=new ie(new bi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new ie(new bi(.045,.008,8,40),Te());return{parts:[V(j(.24,.36,.1,e,{r:.03}),0,t-.18,.16),V(j(.19,.3,.004,i,{r:.02}),0,t-.15,.211),V(s,.17,t-.06,.16),V(j(.05,.09,.05,i,{r:.012}),.17,t-.24,.17)],glow:[V(o,0,t+.02,.215)],lights:[ln(.25,t,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,t-.05]}},car(n){if(n.body==="suv")return d2(n);const t=it(n.paint||"#d6d9dc",{rough:.25,metal:.55}),e=it("#1b2633",{rough:.08,metal:.4}),i=it("#141518",{rough:.8}),s=it("#b9bdc3",{rough:.3,metal:.85}),o=[V(j(1.86,.5,4.6,t,{r:.16}),0,.2,0),V(j(1.62,.5,2.5,e,{r:.22}),0,.64,-.25),V(j(1.5,.06,2,t,{r:.03}),0,1.11,-.3),V(j(1.7,.05,1.2,t,{r:.03}),0,.68,1.55),V(j(1.66,.12,.04,it("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),V(j(1.66,.06,.04,it("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const u of[-1,1]){const c=Qt(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(V(c,l*.82,.34,u*1.45));const h=Qt(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(V(h,l*.95,.34,u*1.45))}o.push(V(j(.08,.06,.2,t,{r:.02}),l*.95,.78,.55))}const r=j(.02,.09,.14,Te(),{r:.01}),a=j(1.2,.015,.02,Te(),{r:.006});return{parts:o,glow:[V(r,-.935,.66,-1.5),V(a,0,.74,.7)],lights:[ln(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,t){const e=n.length??2.4,i=n.y??t-.08,s=it(n.color||"#d8cbb8",{rough:.95}),o=Qt(.014,.014,e+.2,it("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(e+.2)/2,0),o.rotation.z=Math.PI/2;const r=u=>{const c=new Ne,h=8,d=e/2/h;for(let f=0;f<h;f++){const m=(f+.5)*d*-u;c.add(V(j(d*1.08,i-.04,.025,s,{r:.008}),m,.02,.2+(f%2?.025:-.005)))}return c.position.x=u*e/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[V(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:u=>{const c=1-.82*u;a.scale.x=c,l.scale.x=c},hit:[e,i,.5,i/2]}},shutter(n){const t=n.length??1.4,e=n.y??2.25,i=n.drop??1.4,s=it("#e6e4df",{rough:.5}),o=it("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new Ne;l.userData.anim=!0;const u=[];for(let h=0;h<a;h++){const d=V(j(t,r-.008,.02,o,{r:.006}),0,e-.18-(h+1)*r,.2);u.push(d),l.add(d)}const c=V(j(t,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[V(j(t+.08,.18,.22,s,{r:.02}),0,e-.18,.21),V(j(.03,i,.04,s,{r:.006}),-t/2-.015,e-.18-i,.2),V(j(.03,i,.04,s,{r:.006}),t/2+.015,e-.18-i,.2),l],glow:[],lights:[],cover:h=>{const d=Math.round(a*(1-h));u.forEach((f,m)=>{f.visible=m<d}),c.position.y=e-.18-d*r-.035},hit:[t+.2,i+.2,.5,e-i/2]}},switch(n){const t=n.y??1.2;return{parts:[V(j(.085,.125,.012,it("#ecebe6",{rough:.5}),{r:.006}),0,t-.0625,.11)],glow:[V(j(.032,.062,.014,Te(),{r:.004}),0,t-.031,.12)],lights:[],hit:[.32,.34,.32,t]}},outlet(n){const t=n.y??.3,e=it("#3a3d44",{rough:.6});return{parts:[V(j(.075,.12,.012,it("#ecebe6",{rough:.5}),{r:.006}),0,t-.06,.11),V(j(.03,.028,.004,e,{r:.003}),0,t+.014,.118),V(j(.03,.028,.004,e,{r:.003}),0,t-.042,.118)],glow:[V(j(.012,.012,.006,Te(),{r:.002}),.026,t+.042,.12)],lights:[],hit:[.3,.32,.3,t]}},ceilingFan(n,t){const e=n.y??t-.42,i=it("#9aa0a8",{rough:.35,metal:.7}),s=new Ne;for(let o=0;o<4;o++){const r=V(j(.62,.012,.13,it("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ne;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=e+.08,{parts:[V(Qt(.012,.012,t-e-.12,i,8),0,e+.12,0),V(Qt(.11,.13,.1,i,24),0,e+.04,0),s],glow:n.hasLight===!1?[]:[V(new ie(new Ni(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Te()),0,e+.04,0)],lights:n.hasLight===!1?[]:[ln(n.intensity??6,e-.1)],spin:s,hit:[1.2,.5,1.2,e+.05]}},floorFan(n){const t=n.y??0,e=t+.2,i=.16,s=it("#1c1e22",{rough:.55}),o=it("#2c3036",{rough:.45,metal:.3}),r=(_,p,g,S,L)=>{const b=new ie(_,p);return b.position.set(g,S,L),b},a=(_,p,g,S=o)=>r(new bi(_,p,6,48),S,0,e,g),l=r(new Sn(i,i,.11,48,1,!0),s,0,e,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=fi;const u=_=>Array.from({length:8},(p,g)=>{const S=r(new Sn(.0025,.0025,i*2-.01,4),o,0,e,_);return S.rotation.z=g*Math.PI/8,S}),c=r(new Sn(.065,.075,.07,28),s,0,e,-.085);c.rotation.x=Math.PI/2;const h=r(new Sn(.035,.035,.008,24),it("#3a3e46",{rough:.4,metal:.4}),0,e,.06);h.rotation.x=Math.PI/2;const d=new Ne;for(let _=0;_<3;_++){const p=new Ne;p.add(V(j(.12,.075,.006,it("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=_*Math.PI*2/3,d.add(p)}d.position.set(0,e,.012);const f=_=>V(j(.022,e-t+.01,.035,s,{r:.008}),_,t+.02,0),m=_=>{const p=r(new Sn(.026,.026,.02,20),o,_,e,0);return p.rotation.z=Math.PI/2,p};return{parts:[V(j(.38,.035,.2,s,{r:.016}),0,t,-.01),V(Qt(.022,.022,.014,o,20),.12,t+.035,.05),f(-i-.014),f(i+.014),m(-i-.03),m(i+.03),l,c,h,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,e]}},fan(n){const t=it(ji,{rough:.5,metal:.3}),e=new Ne;for(let i=0;i<3;i++){const s=new Ne;s.add(V(j(.16,.06,.01,it("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,e.add(s)}return e.position.set(0,1.05,.08),{parts:[V(Qt(.16,.18,.03,t,24),0,0,0),V(Qt(.015,.015,.97,t,8),0,.03,0),V(Qt(.07,.07,.12,t,20),0,1,0),V(new ie(new bi(.2,.008,6,40),t),0,1.05,.09),e],glow:[V(j(.02,.02,.01,Te()),0,.98,.07)],lights:[],spin:e,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const t=n.y??.95,e=n.length??1.25,i=new mi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new Cl;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[V(j(e+.03,e*.58,.04,it("#15171c",{rough:.4}),{r:.01}),0,t-e*.29,0),...n.surface?[V(j(.3,.02,.18,it("#15171c",{rough:.4}),{r:.006}),0,t-e*.29-.03,.02),V(j(.06,.03,.03,it("#15171c",{rough:.4})),0,t-e*.29-.03,0)]:[]],glow:[V(j(e,e*.55,.01,i,{r:.004}),0,t-e*.275,.022)],glowScale:s?.42:.3,lights:[ln(n.intensity??1.2,t,{shadow:!1,distance:3,z:.4})],hit:[e+.2,e*.65,.4,t]}},soundbar(n){const t=n.y??.55,e=n.length??1.2;return{parts:[V(j(e,.065,.12,it("#16181d",{rough:.55}),{r:.025}),0,t-.0325,0),V(j(e-.04,.045,.004,it("#23262d",{rough:.9}),{r:.01}),0,t-.022,.061)],glow:[V(j(.05,.008,.004,Te(),{r:.002}),e*.3,t-.014,.064)],lights:[],hit:[e+.2,.35,.4,t+.03]}},speaker(n){const t=n.y??.9,e=it("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[V(Qt(.11,.12,.02,e,20),0,0,0),V(Qt(.012,.012,t-.1,e,8),0,.02,0)],V(j(.14,.2,.13,e,{r:.015}),0,t-.1,0),V(Qt(.045,.045,.006,it("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,t-.03,.066),V(Qt(.018,.018,.006,it("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,t+.045,.066)],glow:[V(j(.012,.012,.004,Te()),.045,t+.08,.066)],lights:[],hit:[.4,t+.3,.4,(t+.3)/2]}},washer(n){return Tf(n,"#9cc8ff")},fridge(){const n=it("#c5c9d0",{rough:.35,metal:.5}),t=it("#70747c",{metal:.7,rough:.3});return{parts:[V(j(.7,1.92,.68,n,{r:.025}),0,0,0),V(j(.66,.008,.005,it("#7c8088"),{r:0}),0,1.25,.34),V(j(.02,.5,.03,t,{r:.008}),-.26,1.34,.35),V(j(.02,.4,.03,t,{r:.008}),-.26,.76,.35)],glow:[V(j(.06,.02,.006,Te(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Tf(n,"#ffc48a")},presence(n){const t=n.y??1;return{parts:[V(j(.07,.05,.025,it("#e9ebee",{rough:.5}),{r:.008}),0,t-.025,0)],glow:[V(j(.012,.012,.004,Te(),{r:.002}),.02,t+.008,.014)],lights:[],hit:[.35,.35,.35,t]}},leak(){const n=it("#eef0f2",{rough:.45}),t=new ie(new Ml(.5,40),new mi({color:"#2f8fff",emissive:"#0a3a8a",roughness:.05,metalness:.2,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.rotation.x=-Math.PI/2,t.position.y=.03,t.visible=!1,t.userData.anim=!0,t.material.userData.live=!0,{parts:[V(Qt(.045,.05,.024,n),0,0,0),t],glow:[V(Qt(.012,.012,.004,Te(),16),0,.024,0)],lights:[],hit:[.35,.25,.35,.05],fx:e=>{t.visible=e>.01,t.material.opacity=.55*Math.min(1,e*1.5),t.scale.setScalar(.25+.75*e)}}},gas(n){const t=n.y??2.1,e=it("#eceef0",{rough:.4}),i=it("#b9bec6",{rough:.6});return{parts:[V(j(.1,.13,.045,e,{r:.012}),0,t-.065,.13),V(j(.06,.05,.004,i,{r:.004}),0,t-.045,.153)],glow:[V(j(.016,.016,.006,Te(),{r:.003}),0,t+.03,.153)],lights:[],hit:[.35,.38,.35,t]}},co2(n){const t=n.y??1.5;return{parts:[V(j(.11,.11,.03,it("#f1f2f4",{rough:.4}),{r:.014}),0,t-.055,.12),V(j(.075,.045,.003,it("#1b1e24",{rough:.3}),{r:.004}),0,t-.005,.136)],glow:[V(j(.06,.012,.004,Te(),{r:.002}),0,t-.04,.136)],lights:[],hit:[.35,.35,.35,t],readout:!0}},valve(n){const t=n.y??.5,e=n.medium==="gas",i=.18,s=it(e?"#c9a227":"#a7b0ba",{rough:.3,metal:.85}),o=it("#c8a050",{rough:.28,metal:.9}),r=it(e?"#f2c230":"#2f7fd8",{rough:.4}),a=(g,S,L,b=20)=>{const A=new ie(new Sn(g,g,S,b),L);return A.rotation.z=Math.PI/2,A},l=a(.03,.9,s);l.position.set(0,t,i);const u=a(.07,.16,o,24);u.position.set(0,t,i);const c=a(.05,.04,o,6);c.position.set(-.1,t,i);const h=a(.05,.04,o,6);h.position.set(.1,t,i);const d=new ie(new Sn(.018,.018,.07,12),o);d.position.set(0,t+.1,i);const f=new Ne;f.position.set(0,t+.14,i);const m=new ie(new Sn(.036,.036,.035,20),r),_=j(.34,.03,.06,r,{r:.012});_.position.set(.15,-.015,0);const p=j(.12,.045,.075,it("#1d2026",{rough:.8}),{r:.018});return p.position.set(.27,-.022,0),f.add(m,_,p),f.userData.anim=!0,{parts:[l,c,h,u,d,f],glow:[V(Qt(.014,.014,.006,Te(),16),0,t+.158,i)],lights:[],hit:[.6,.45,.5,t+.05],fx:g=>{f.rotation.y=-(1-g)*Math.PI/2},slow:!0}},siren(n){const t=n.y??2.5,e=it("#e9ebee",{rough:.45}),i=Te();return{parts:[V(j(.22,.26,.08,e,{r:.03}),0,t-.13,.14),V(j(.16,.1,.01,it("#2b2e35",{rough:.7}),{r:.01}),0,t-.1,.183)],glow:[V(j(.18,.06,.05,i,{r:.02}),0,t+.06,.15)],lights:[],hit:[.5,.5,.45,t],strobe:!0}},bike(){const n=it("#2b3038",{rough:.35,metal:.6}),t=it("#15171b",{rough:.8}),e=it("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(R,H,E=.022,x=n)=>{const w=new K(0,R[0],R[1]),B=new K(0,H[0],H[1]),k=new ie(new Sn(E,E,w.distanceTo(B),12),x);return k.position.copy(w).add(B).multiplyScalar(.5),k.quaternion.setFromUnitVectors(new K(0,1,0),B.clone().sub(w).normalize()),k},a=R=>{const H=[],E=new ie(new bi(i,.03,10,48),t),x=new ie(new bi(i-.035,.011,8,48),e);for(const B of[E,x])B.rotation.y=Math.PI/2,B.position.set(0,s,R),H.push(B);for(let B=0;B<8;B++){const k=new ie(new Sn(.003,.003,(i-.04)*2,4),e);k.rotation.x=B*Math.PI/8,k.position.set(0,s,R),H.push(k)}const w=new ie(new Sn(.03,.03,.1,16),e);return w.rotation.z=Math.PI/2,w.position.set(0,s,R),H.push(w),H},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],h=[.7,.46],d=new ie(new Sn(.075,.075,.07,24),it("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-o);const f=new ie(new Sn(.09,.09,.008,28),e);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const m=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,e);m.position.x=.07;const _=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],g=[Math.sin(_)*.06,-Math.cos(_)*.06],S=new ie(new Vn(.09,.4,.085),it("#1d2026",{rough:.45}));S.rotation.x=_,S.position.set(0,p[0]+g[0]*.9,p[1]+g[1]*.9);const L=new ie(new Vn(.094,.16,.012),Te());L.rotation.x=_,L.position.set(0,p[0]+g[0]*1.55,p[1]+g[1]*1.55);const b=V(j(.15,.05,.26,t,{r:.02}),0,.93,-.28),A=new ie(new Sn(.014,.014,.62,12),t);return A.rotation.z=Math.PI/2,A.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),d,f,m,S,b,A,r(l,h,.03),r(l,u,.024),r(u,c,.022),r(h,c,.03),r(l,[s,-o],.015),r([u[0]-.03,u[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(u,[.93,-.25],.014,e),r(c,[1.02,.34],.016)],glow:[L],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const t=n.length??.4,e=n.y??0;return{parts:[V(j(t,t,t,it("#c9ccd2",{rough:.6}),{r:.03}),0,e,0)],glow:[V(j(.03,.03,.006,Te()),t*.3,e+t*.8,t/2+.003)],lights:[],hit:[t+.2,t+.2,t+.2,e+t/2]}}};function Tf(n,t){const o=it("#eef0f2",{rough:.45}),r=it("#b9bec7",{rough:.25,metal:.8}),a=it("#2a2e36",{rough:.5}),l=new Ne,u=new mi({color:"#1b2230",roughness:.15,emissive:t,emissiveIntensity:0}),c=V(new ie(new Ml(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const f=V(j(.025,.1,.01,it("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),m=new Ne;m.add(f),m.rotation.z=d*Math.PI*2/3,l.add(m)}l.position.set(0,.4,.6/2+.012);const h=new ie(new bi(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[V(j(.6,.85,.6,o,{r:.03}),0,0,0),V(j(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),V(Qt(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[c,V(j(.03,.012,.006,Te(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let lr=null;function c2(){if(lr)return lr;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.strokeStyle="#ffffff",t.lineWidth=10,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),t.globalAlpha=.35,t.lineWidth=22,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),lr=new Vi(n),lr.userData.shared=!0,lr}const Af=new Wt,Pa={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class u2{constructor(t,e){this.cfg=t,this.id=t.id;const i=l2[t.type](t,e);this.group=new Ne,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=ls.degToRad(t.rot||0),this.model=new Ne,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.fx=i.fx||null,this.slow=!!i.slow,this.strobe=!!i.strobe,this.alarm=["leak","gas","co2","siren"].includes(t.type),this.alarmClock=0,this.spinOn=t.fanString!=="off",this.lightOn=!(t.type==="ceilingFan"&&t.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Ir(new Oo({map:c2(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Pa[t.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Pa[t.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring),this.readout=null,this.isCo2=!!i.readout,this.co2Value=null,this.readout&&(this.readout.sprite.position.set(0,i.hit[3]+.5,Pa[t.type]??.12),this.group.add(this.readout.sprite)),this.tag=null,this.tag&&(this.tag.sprite.position.set(0,i.hit[3]+.3,Pa[t.type]??.12),this.group.add(this.tag.sprite));for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new ie(new Vn(s,o,r),new si),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Wt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:i=0}={}){if(this.isCo2){const o=Number.isFinite(t.value)?t.value:this.cfg.link?.id?null:t.on?1480:620;this.co2Value=o,this.readout?.set(o),this.co2Alarm=(o??0)>=u0,t={...t,value:o,on:o!=null,color:Ef[Nr(o)]}}this.tag&&this.paintTag(t);const s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,Ja(t,this.goalColor),this.delay=i,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}paintTag(t){const e=this.cfg.type,i={leak:"#1f6fd1",gas:"#d9480f",co2:"#2b2f38",valve:this.cfg.medium==="gas"?"#c79a00":"#1f7fd1",siren:"#b3261e"}[e];let s;e==="valve"?s=t.on?"#3ccf7a":"#ff3b3b":e==="siren"?s=t.on?"#ff3b3b":"rgba(255,255,255,0.55)":e==="co2"?s=Ef[Nr(Number.isFinite(t.value)?t.value:t.on?1500:null)]:s=t.on?"#ff3b3b":"#3ccf7a",this.tag.set(s,e==="valve"&&!t.on?"#4a4f58":i),this.readout&&Number.isFinite(t.value)?this.tag.sprite.visible=!1:this.tag.sprite.visible=!0}bump(){this.pulse=1}setTimer(t){if(!t)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=r2(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=t.left;const e=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(t)||e}highlight(t=4){this.flash=t,this.ring.visible=!0}update(t){let e=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-t);const s=this.flash,o=Math.min(1,s/.4);this.ring.material.opacity=o*(.55+.45*Math.sin(s*9)),this.ring.scale.setScalar(.55+.12*Math.sin(s*9)),s===0&&(this.ring.visible=!1),e=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+t,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),e=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.alarm&&this.goal>.5&&(this.cfg.type!=="co2"||this.co2Alarm)){this.alarmClock+=t;const s=this.alarmClock;if(this.flash||(this.ring.visible=!0,this.ring.material.color.set("#ff3030"),this.ring.material.opacity=.45+.45*Math.abs(Math.sin(s*4)),this.ring.scale.setScalar(.7+.35*(s*1.3%1))),this.strobe){const o=s*2.5%1<.35;for(const r of this.glow)r.emissive.set(o?"#ff1a1a":"#330000"),r.emissiveIntensity=o?4:.3}e=!0}else this.alarmClock&&(this.alarmClock=0,this.flash||(this.ring.visible=!1,this.ring.material.color.set("#59a8ff")),this.write(),e=!0);if(this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=t*9*this.level,e=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const s of this.lights)s.color.copy(this.movie.color);e=!0}return this.step(t)||e}step(t){if(this.delay>0)return this.delay-=t,!0;const e=1-Math.exp(-t*(this.coverFx||this.slow?1.4:this.fx?2:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const t=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);const e=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=e+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(Af.set("#5b6b93")),s.color.copy(Af.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level),this.fx&&this.fx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function d2(n){const t=it(n.paint||"#4a4f57",{rough:.22,metal:.6}),e=it("#141c26",{rough:.06,metal:.45}),i=it("#121316",{rough:.85}),s=it("#2a2c31",{rough:.6}),o=it("#c3c7cd",{rough:.28,metal:.85}),r=[V(j(1.96,.2,4.7,s,{r:.06}),0,.26,0),V(j(1.94,.62,4.74,t,{r:.12}),0,.42,0),V(j(1.8,.6,2.9,e,{r:.08}),0,1.02,-.32),V(j(1.84,.08,2.95,t,{r:.04}),0,1.6,-.32),V(j(1.86,.05,1.55,t,{r:.03}),0,1,1.55),V(j(1.86,.08,.05,it("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),V(j(1.3,.22,.04,i,{r:.03}),0,.6,2.37),V(j(1.8,.07,.04,it("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const u of[-1,1]){r.push(V(j(.04,.04,2.4,o,{r:.015}),u*.78,1.66,-.32)),r.push(V(j(.1,.08,.22,t,{r:.02}),u*1.02,1.08,.95));for(const c of[-1,1]){const h=Qt(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(V(h,u*.86,.4,c*1.5));const d=Qt(.27,.27,.02,o,22);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(V(d,u*1.01,.4,c*1.5)),r.push(V(j(.06,.12,1.02,s,{r:.03}),u*.99,.78,c*1.5))}}const a=j(.02,.09,.14,Te(),{r:.01}),l=j(1.4,.015,.02,Te(),{r:.006});return{parts:r,glow:[V(a,-.985,.9,-1.6),V(l,0,1.04,.85)],lights:[ln(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const Cf=new Ai,La=new K;class d0 extends _v{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Oe(t,3)),this.setAttribute("uv",new Oe(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Lu(e,6,1);return this.setAttribute("instanceStart",new Bi(i,3,0)),this.setAttribute("instanceEnd",new Bi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Lu(e,6,1);return this.setAttribute("instanceColorStart",new Bi(i,3,0)),this.setAttribute("instanceColorEnd",new Bi(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new sv(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Cf.setFromBufferAttribute(e),this.boundingBox.union(Cf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)La.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(La)),La.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(La));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Gt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ne},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};qn.line={uniforms:Ys.merge([Gt.common,Gt.fog,Gt.line]),vertexShader:`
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
		`};class h0 extends hn{constructor(t){super({type:"LineMaterial",uniforms:Ys.clone(qn.line.uniforms),vertexShader:qn.line.vertexShader,fragmentShader:qn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const xc=new Ke,Rf=new K,Pf=new K,Mn=new Ke,bn=new Ke,Li=new Ke,yc=new K,Mc=new qe,wn=new Tv,Lf=new K,Da=new Ai,Ia=new js,Di=new Ke;let Oi,Ws;function Df(n,t,e){return Di.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Di.multiplyScalar(1/Di.w),Di.x=Ws/e.width,Di.y=Ws/e.height,Di.applyMatrix4(n.projectionMatrixInverse),Di.multiplyScalar(1/Di.w),Math.abs(Math.max(Di.x,Di.y))}function h2(n,t){const e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){wn.start.fromBufferAttribute(s,a),wn.end.fromBufferAttribute(o,a),wn.applyMatrix4(e);const u=new K,c=new K;Oi.distanceSqToSegment(wn.start,wn.end,c,u),c.distanceTo(u)<Ws*.5&&t.push({point:c,pointOnLine:u,distance:Oi.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function f2(n,t,e){const i=t.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),h=-t.near;Oi.at(1,Li),Li.w=1,Li.applyMatrix4(t.matrixWorldInverse),Li.applyMatrix4(i),Li.multiplyScalar(1/Li.w),Li.x*=o.x/2,Li.y*=o.y/2,Li.z=0,yc.copy(Li),Mc.multiplyMatrices(t.matrixWorldInverse,r);for(let d=0,f=c;d<f;d++){if(Mn.fromBufferAttribute(l,d),bn.fromBufferAttribute(u,d),Mn.w=1,bn.w=1,Mn.applyMatrix4(Mc),bn.applyMatrix4(Mc),Mn.z>h&&bn.z>h)continue;if(Mn.z>h){const L=Mn.z-bn.z,b=(Mn.z-h)/L;Mn.lerp(bn,b)}else if(bn.z>h){const L=bn.z-Mn.z,b=(bn.z-h)/L;bn.lerp(Mn,b)}Mn.applyMatrix4(i),bn.applyMatrix4(i),Mn.multiplyScalar(1/Mn.w),bn.multiplyScalar(1/bn.w),Mn.x*=o.x/2,Mn.y*=o.y/2,bn.x*=o.x/2,bn.y*=o.y/2,wn.start.copy(Mn),wn.start.z=0,wn.end.copy(bn),wn.end.z=0;const _=wn.closestPointToPointParameter(yc,!0);wn.at(_,Lf);const p=ls.lerp(Mn.z,bn.z,_),g=p>=-1&&p<=1,S=yc.distanceTo(Lf)<Ws*.5;if(g&&S){wn.start.fromBufferAttribute(l,d),wn.end.fromBufferAttribute(u,d),wn.start.applyMatrix4(r),wn.end.applyMatrix4(r);const L=new K,b=new K;Oi.distanceSqToSegment(wn.start,wn.end,b,L),e.push({point:b,pointOnLine:L,distance:Oi.origin.distanceTo(b),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class If extends ie{constructor(t=new d0,e=new h0({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let r=0,a=0,l=e.count;r<l;r++,a+=2)Rf.fromBufferAttribute(e,r),Pf.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Rf.distanceTo(Pf);const o=new Lu(s,2,1);return t.setAttribute("instanceDistanceStart",new Bi(o,1,0)),t.setAttribute("instanceDistanceEnd",new Bi(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Oi=t.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Ws=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),Ia.copy(a.boundingSphere).applyMatrix4(r);let u;if(i)u=Ws*.5;else{const h=Math.max(s.near,Ia.distanceToPoint(Oi.origin));u=Df(s,h,l.resolution)}if(Ia.radius+=u,Oi.intersectsSphere(Ia)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Da.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=Ws*.5;else{const h=Math.max(s.near,Da.distanceToPoint(Oi.origin));c=Df(s,h,l.resolution)}Da.expandByScalar(c),Oi.intersectsBox(Da)!==!1&&(i?h2(this,e):f2(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(xc),this.material.uniforms.resolution.value.set(xc.z,xc.w))}}const Hn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},bc={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},p2={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},f0={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Ua=72,m2=2.5,Uf=.02;class g2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ne,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=f0[t.wall];const e=new Ne;e.position.z=.1+.105;const i=it("#f3f4f6",{rough:.35});this.led=new mi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=j(.8,.012,.075,it("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ne,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Vi(this.canvas),this.tex.colorSpace=cn;const s=it("#fbfbfc",{rough:.18}),o=it("#d9dce1",{rough:.5}),r=[];for(let u=0;u<7;u++)r.push(V(j(.84,.004,.008,o,{r:0}),0,.145,-.075+u*.022));this.screen=new ie(new Ci(.1,.0375),new si({map:this.tex,toneMapped:!1}));const a=t.type||"ac";a==="ac"?e.add(V(j(.94,.29,.21,i,{r:.05}),0,-.145,0),V(j(.9,.2,.012,s,{r:.006}),0,-.075,.104),V(j(.82,.03,.09,it("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),V(j(.94,.006,.012,it("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,V(j(.115,.05,.004,it("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),V(this.screen,.3,.005,.1135),V(j(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,e,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),e.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(e),this.body=e,e.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new wl(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new d0;if(l.setPositions(new Float32Array(Ua*6)),l.setColors(new Float32Array(Ua*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(ol),this.flowCol.setUsage(ol),this.flow=new If(l,new h0({linewidth:2.4,vertexColors:!0,blending:tl,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=Uf-(t.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const c=new Ne;c.rotation.y=u*Math.PI/2;const h=new If(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,c.add(h),this.group.add(c),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=Uf-(t.y+this.flow.position.y),this.seeds=Array.from({length:Ua},(u,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new ie(new Vn(1.2,.6,.6),new si),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Wt(Hn.cool),this.goalColor=this.color.clone(),this.speed=bc.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(t,e,{shell:i,fascia:s,grille:o}){const r=it("#2b2e34",{rough:.6});if(t==="cassette"){e.position.z=0,e.add(V(j(.64,.035,.64,s,{r:.012}),0,-.035,0),V(j(.38,.004,.38,o,{r:.004}),0,-.038,0),V(this.screen,.2,-.039,.2),V(j(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=j(.46,.006,.05,r,{r:.004}),u=new Ne;u.rotation.y=a*Math.PI/2,u.add(V(l,0,-.04,.25)),e.add(u)}this.flapPivot.visible=!1}else if(t==="ducted"){e.position.z=.5,e.add(V(j(1.2,.02,.16,s,{r:.006}),0,-.02,0),V(j(1.12,.004,.1,r,{r:.002}),0,-.022,0),V(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)e.add(V(j(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else t==="floor"&&(e.position.z=.1+.16,e.add(V(j(.52,1.76,.3,i,{r:.05}),0,0,0),V(j(.48,1.3,.012,s,{r:.01}),0,.08,.15),V(j(.42,.2,.012,r,{r:.01}),0,1.42,.152),V(this.screen,0,1.2,.158),V(j(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),e.add(this.flapPivot))}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(t){const e=`${t.on}|${t.mode}|${Math.round(t.target??0)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),t.on&&Number.isFinite(t.target)&&(i.fillStyle=`#${new Wt(Hn[t.mode]||Hn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(t.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.drawScreen(t),this.goal=t.on&&!t.idle?1:0,this.goalColor.set(Hn[t.mode]||Hn.cool),this.speed=bc[t.fan]??bc.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;const e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:p2[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=ls.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const t=this.flowPos,e=this.flowCol,i=ls.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,u=(c,h,d,f)=>{const m=m2*h,_=.36+.5*h,p=Math.sin(this.clock*1.6+c.wobble+h*5)*.035*h,g=-s*m-.35*h*h,S=Math.max(0,this.floorY-g);d[f]=c.u*(_+S*.5)+p,d[f+1]=g+S,d[f+2]=o*m+S*.6};for(let c=0;c<Ua;c++){const h=this.seeds[c],d=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,d-.085);u(h,d,t.array,c*6),u(h,f,t.array,c*6+3);const m=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;e.array[c*6]=r*m,e.array[c*6+1]=a*m,e.array[c*6+2]=l*m,e.array[c*6+3]=r*m*.1,e.array[c*6+4]=a*m*.1,e.array[c*6+5]=l*m*.1}t.needsUpdate=!0,e.needsUpdate=!0}}class v2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ne,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=f0[t.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Vi(this.canvas),this.tex.colorSpace=cn;const e=new Ne;e.position.z=.11,this.led=new mi({color:"#30343c",emissive:"#000000",roughness:.4}),e.add(V(j(.11,.14,.022,it("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),V(new ie(new Ci(.084,.105),new si({map:this.tex,toneMapped:!1})),0,.008,.0125),V(j(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(e),this.body=e,e.userData.anim=!0,this.led.userData.live=!0,e.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new wl(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new ie(new Vn(.45,.45,.4),new si),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Wt(Hn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(t){return t.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(t){const e=`${t.on}|${t.idle}|${t.mode}|${Math.round(t.target??0)}|${t.roomTemp==null?"":Math.round(t.roomTemp)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d"),s=`#${new Wt(Hn[t.mode]||Hn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=t.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(t.on?`${Math.round(t.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=t.on?s:"#5d6472",i.fillText(t.on?t.idle?`${t.mode} · idle`:t.mode:"",64,118),t.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(t.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.color.set(Hn[t.mode]||Hn.heat),this.draw(t),e&&(this.power=this.goal)}update(t){return this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const _2=n=>n.type==="thermostat"?new v2(n):new g2(n),ul=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Dn=.04,x2=1/0,y2=.45,Nf=.6;function Of(n,t,e,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(t*e);for(let a=0;a<3;a++){for(let l=0;l<e;l++){const u=l*t;let c=0;for(let h=0;h<=i&&h<t;h++)c+=o[u+h];for(let h=0;h<t;h++)r[u+h]=c/s,h+i+1<t&&(c+=o[u+h+i+1]),h-i>=0&&(c-=o[u+h-i])}for(let l=0;l<t;l++){let u=0;for(let c=0;c<=i&&c<e;c++)u+=r[c*t+l];for(let c=0;c<e;c++)o[c*t+l]=u/s,c+i+1<e&&(u+=r[(c+i+1)*t+l]),c-i>=0&&(u-=r[(c-i)*t+l])}}return o}const Ff=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function M2(n,t,e){const i=new Ne,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=e.bounds,u=Math.max(1,Math.ceil((a-o)/Dn)),c=Math.max(1,Math.ceil((l-r)/Dn)),h=n.roomParts.filter(A=>A.level===e.id),d=[...new Set(h.map(A=>A.id))],f=new Int16Array(u*c).fill(-1);for(const A of h){const R=d.indexOf(A.id),H=Math.max(0,Math.floor((A.x-o)/Dn)),E=Math.min(u,Math.ceil((A.x+A.w-o)/Dn)),x=Math.max(0,Math.floor((A.z-r)/Dn)),w=Math.min(c,Math.ceil((A.z+A.d-r)/Dn));for(let B=x;B<w;B++)f.fill(R,B*u+H,B*u+E)}const m=new Set(t.flatMap(A=>A.members)),_=n.lights.filter(A=>A.level===e.id&&!A.plate&&(m.has(A.id)||!A.dumb&&!A.device));if(!_.length)return{group:i,meshes:s};const p=_.map(A=>d.indexOf(A.room)),g=d.map((A,R)=>_.map((H,E)=>E).filter(H=>p[H]===R)),S=new Int16Array(u*c).fill(-1),L=new Float32Array(u*c).fill(1/0);for(let A=0;A<c;A++){const R=r+(A+.5)*Dn;for(let H=0;H<u;H++){const E=f[A*u+H];if(E<0)continue;const x=o+(H+.5)*Dn;let w=1/0,B=-1;for(const k of g[E]){const X=x-_[k].pos[0],q=R-_[k].pos[1],N=X*X+q*q;N<w&&(w=N,B=k)}S[A*u+H]=B,L[A*u+H]=Math.sqrt(w)}}const b=Math.max(1,Math.round(y2/Dn));return t.forEach((A,R)=>{const H=new Set(_.map((Y,Q)=>A.members.includes(Y.id)?Q:-1).filter(Y=>Y>=0));if(!H.size)return;const E=new Set([...H].map(Y=>d.indexOf(_[Y].room)));let x=0;const w=[...H];for(let Y=0;Y<w.length;Y++)for(let Q=Y+1;Q<w.length;Q++)x=Math.max(x,Math.hypot(_[w[Y]].pos[0]-_[w[Q]].pos[0],_[w[Y]].pos[1]-_[w[Q]].pos[1]));const B=Math.max(Nf+.3,Math.min(x2,1.05*x/2)),k=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)H.has(S[Y])&&L[Y]<B&&E.has(f[Y])&&(k[Y]=1);for(const Y of H){const[Q,Tt]=_[Y].pos,Vt=Math.ceil(Nf/Dn),Ct=Math.round((Q-o)/Dn),re=Math.round((Tt-r)/Dn);for(let pe=Math.max(0,re-Vt);pe<Math.min(c,re+Vt+1);pe++)for(let ae=Math.max(0,Ct-Vt);ae<Math.min(u,Ct+Vt+1);ae++)(ae-Ct)**2+(pe-re)**2<=Vt*Vt&&E.has(f[pe*u+ae])&&(k[pe*u+ae]=1)}const X=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)E.has(f[Y])&&(X[Y]=1);const q=Of(k,u,c,b),N=Of(X,u,c,b),z=new Float32Array(u*c);for(let Y=0;Y<u*c;Y++)z[Y]=X[Y]&&N[Y]>.001?q[Y]/N[Y]:0;const T=document.createElement("canvas");T.width=u,T.height=c;const O=T.getContext("2d"),M=O.createImageData(u,c),D=new Wt(A.color||ul[R%ul.length]),[P,J,et]=[D.r*255,D.g*255,D.b*255];for(let Y=0;Y<u*c;Y++){const Q=z[Y],Tt=Ff(.4,.5,Q),Vt=Tt*(1-Ff(.5,.62,Q)),Ct=Tt*.32+Vt*.68;M.data[Y*4]=P,M.data[Y*4+1]=J,M.data[Y*4+2]=et,M.data[Y*4+3]=Math.round(Ct*255)}O.putImageData(M,0,0);const lt=new Vi(T);lt.colorSpace=cn;const yt=new ie(new Ci(u*Dn,c*Dn),new si({map:lt,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));yt.rotation.x=-Math.PI/2,yt.position.set(o+u*Dn/2,.008+(t.length-R)*.002,r+c*Dn/2),yt.renderOrder=2+t.length-R;const Rt=new Uint8Array(u*c);for(let Y=0;Y<u*c;Y++)Rt[Y]=z[Y]>.45?1:0;yt.userData={kind:"zone",id:A.id,level:0,goal:0,mask:Rt,W:u,H:c},i.add(yt),s.set(A.id,yt)}),{group:i,meshes:s}}const b2=4;function S2(){const n=new mi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),t=new ie(new wd(.16,.78,6,16),n);t.position.y=.16+.39+.04;const e=new ie(new Ni(.12,20,14),n);e.position.y=1.08+.12;const i=new Ne;i.add(t,e);const s=new ie(new Ad(.22,.3,40),new si({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:fi}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ne;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function w2(n,t){const e=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,u,c)=>l.find(h=>u>=h.x&&u<=h.x+h.w&&c>=h.z&&c<=h.z+h.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=S2();t(l.level)?.add(u.g),e.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new K,lying:!1})}function a(l,u){const{cfg:c}=l,h=s(c.room);if(u.inBed){const p=i.filter(g=>r(h,g.pos[0],g.pos[1])).sort((g,S)=>Math.hypot(g.pos[0]-c.pos[0],g.pos[1]-c.pos[1])-Math.hypot(S.pos[0]-c.pos[0],S.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=ls.degToRad(p.rot||0),!0}l.lying=!1;const d=ls.degToRad(c.rot||0);let f,m;if(Number.isFinite(u.distance)&&u.distance>0)f=c.pos[0]+Math.sin(d)*u.distance,m=c.pos[1]+Math.cos(d)*u.distance;else{const p=h[0];f=p?p.x+p.w/2:c.pos[0],m=p?p.z+p.d/2:c.pos[1]}let _=null;for(const p of h){const g=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),S=Math.min(Math.max(m,p.z+.3),p.z+p.d-.3),L=Math.hypot(g-f,S-m);(!_||L<_.d)&&(_={d:L,cx:g,cz:S})}return _&&(f=_.cx,m=_.cz),l.target.set(f,0,m),l.yaw=Math.atan2(c.pos[0]-f,c.pos[1]-m),!0}return{figures:e,set(l,u){const c=e.get(l);if(!c)return;c.state=u;const h=!o.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=h?1:0,h&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of e.values()){const h=1-Math.exp(-l*b2);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*h,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const E2=24,T2=n=>Number.isFinite(n)?Math.min(1,Math.max(0,(n-650)/1350)):0,Qi=[[0,"#d7e7a0"],[.3,"#f0d070"],[.6,"#ff9a48"],[1,"#d9553a"]].map(([n,t])=>[n,new Wt(t)]);function A2(n,t){for(let e=1;e<Qi.length;e++)if(n<=Qi[e][0])return t.copy(Qi[e-1][1]).lerp(Qi[e][1],(n-Qi[e-1][0])/(Qi[e][0]-Qi[e-1][0]));return t.copy(Qi[Qi.length-1][1])}let Os=null;function C2(){if(Os)return Os;const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();for(let i=0;i<70;i++){const s=e()*256,o=e()*256,r=18+e()*46,a=.05+e()*.12;for(const l of[-256,0,256])for(const u of[-256,0,256]){const c=t.createRadialGradient(s+l,o+u,0,s+l,o+u,r);c.addColorStop(0,`rgba(255,255,255,${a})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(s+l-r,o+u-r,r*2,r*2)}}return Os=new Vi(n),Os.wrapS=Os.wrapT=Cr,Os.userData.shared=!0,Os}let cr=null;function R2(){if(cr)return cr;const n=document.createElement("canvas");n.width=n.height=32;const t=n.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),cr=new Vi(n),cr.userData.shared=!0,cr}const P2=[.55,1.2,1.85],kf=()=>{};function L2(n,t,{low:e=()=>!1}={}){const i=new Map,s=new Wt;for(const r of n.lights.filter(a=>a.type==="co2")){const a=n.roomParts.filter(S=>S.id===r.room);if(!a.length)continue;const l=n.levels.find(S=>S.id===r.level)?.wallHeight??2.6,u=new Ne;u.name=`air:${r.id}`,u.visible=!1;const c=[];for(const S of a)P2.forEach((L,b)=>{const A=C2().clone();A.repeat.set(S.w/2.2,S.d/2.2),A.userData.shared=!1;const R=new ie(new Ci(S.w-.1,S.d-.1),new si({map:A,color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1,fog:!1}));R.rotation.x=-Math.PI/2,R.position.set(S.x+S.w/2,L*(l/2.6),S.z+S.d/2),R.raycast=kf,R.renderOrder=4,u.add(R),c.push({m:R,tex:A,vx:(b%2?-1:1)*(.012+.006*b),vz:b%2?.008:-.01})});const h=a.reduce((S,L)=>S+L.w*L.d,0),d=Math.min(260,Math.round(h*10)),f=new Float32Array(d*3),m=[];for(let S=0;S<d;S++){const L=a[Math.floor(Math.random()*a.length)],b={x:L.x+.1+Math.random()*(L.w-.2),z:L.z+.1+Math.random()*(L.d-.2),y:Math.random()*l*.9,ph:Math.random()*6.28,sp:.05+Math.random()*.08};m.push(b),f.set([b.x,b.y,b.z],S*3)}const _=new tn;_.setAttribute("position",new On(f,3).setUsage(ol));const p=new $p({map:R2(),color:"#ffffff",size:.07,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),g=new nv(_,p);g.raycast=kf,g.frustumCulled=!1,g.renderOrder=4,u.add(g),t(r.level)?.add(u),i.set(r.id,{g:u,layers:c,motes:g,geo:_,pos:f,seeds:m,N:d,H:l,shown:0,goal:0,t:0})}function o(r){const a=r.shown;A2(a,s);for(const{m:l}of r.layers)l.material.color.copy(s),l.material.opacity=.55*a;r.motes.material.color.copy(s),r.motes.material.opacity=.25+.6*a,r.geo.setDrawRange(0,Math.round(r.N*a)),r.g.visible=a>.01}return{set(r,a){const l=i.get(r);l&&(l.goal=T2(a))},get animating(){for(const r of i.values())if(Math.abs(r.shown-r.goal)>.005||r.shown>.01&&!e())return!0;return!1},update(r){let a=!1;for(const l of i.values()){const u=Math.abs(l.shown-l.goal)>.005;if(u&&(l.shown+=(l.goal-l.shown)*(1-Math.exp(-r*1.2)),Math.abs(l.shown-l.goal)<=.005&&(l.shown=l.goal)),u&&(o(l),a=!0),!(l.shown<=.01||e())){l.t+=r;for(const c of l.layers)c.tex.offset.x+=c.vx*r,c.tex.offset.y+=c.vz*r;for(let c=0;c<l.N;c++){const h=l.seeds[c];h.y+=h.sp*r,h.y>l.H*.92&&(h.y=.05),l.pos[c*3]=h.x+Math.sin(l.t*.6+h.ph)*.12,l.pos[c*3+1]=h.y,l.pos[c*3+2]=h.z+Math.cos(l.t*.5+h.ph)*.12}l.geo.attributes.position.needsUpdate=!0,a=!0}}return a}}}const p0=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],D2=n=>p0.some(t=>n[t]),I2=n=>n.userData?.live===!0;function m0(n){return!I2(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function U2(n){return m0(n)?["bake",n.type,...p0.map(t=>n[t]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function Sc(n,{isScope:t=()=>!1,skip:e=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let f=d.parent;f;f=f.parent)if(f===n||t(f))return f;return n},s=(d,f)=>{for(let m=d;m&&m!==f;m=m.parent)if(!m.visible)return!1;return!0},o=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&o.push(d)});const r=new Map,a=[],l=[],u=new qe;for(const d of o){if(t(d)||e(d)||d.userData.batched)continue;const f=i(d);if(!s(d,f))continue;const m=d.geometry;if(!m?.attributes?.position||m.attributes.position.itemSize!==3||m.isInstancedBufferGeometry)continue;const _=m.index?m.toNonIndexed():m.clone();l.push(_),_.attributes.normal||_.computeVertexNormals(),u.copy(f.matrixWorld).invert().multiply(d.matrixWorld),_.applyMatrix4(u);const p=u.determinant()<0,g=_.attributes.position.count,S=[].concat(d.material),L=Array.isArray(d.material)&&_.groups.length?_.groups:[{start:0,count:g,materialIndex:0}];let b=!1;for(const A of L){const R=S[A.materialIndex];if(!R)continue;const H=Math.min(A.count,g-A.start);if(H<=0)continue;const E=`${U2(R)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;r.has(f)||r.set(f,new Map);const x=r.get(f);x.has(E)||x.set(E,{mat:R,bake:m0(R),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),x.get(E).parts.push({g:_,start:A.start,count:H,color:R.color,vc:R.vertexColors,flip:p}),b=!0}b&&a.push(d)}const c=[],h=[];for(const[d,f]of r)for(const m of f.values()){const _=m.parts.reduce((x,w)=>x+w.count,0),p=D2(m.mat),g=new Float32Array(_*3),S=new Float32Array(_*3),L=p?new Float32Array(_*2):null,b=m.bake?new Float32Array(_*3):null;let A=0;for(const x of m.parts){const w=x.g.attributes.position,B=x.g.attributes.normal,k=x.g.attributes.uv,X=x.g.attributes.color;for(let q=0;q<x.count;q++){let N=x.start+q;if(x.flip){const T=q%3;T&&(N+=T===1?1:-1)}const z=A+q;if(g[z*3]=w.getX(N),g[z*3+1]=w.getY(N),g[z*3+2]=w.getZ(N),S[z*3]=B.getX(N),S[z*3+1]=B.getY(N),S[z*3+2]=B.getZ(N),L&&(L[z*2]=k?k.getX(N):0,L[z*2+1]=k?k.getY(N):0),b){let T=x.color.r,O=x.color.g,M=x.color.b;x.vc&&X&&(T*=X.getX(N),O*=X.getY(N),M*=X.getZ(N)),b[z*3]=T,b[z*3+1]=O,b[z*3+2]=M}}A+=x.count}const R=new tn;R.setAttribute("position",new On(g,3)),R.setAttribute("normal",new On(S,3)),L&&R.setAttribute("uv",new On(L,2)),b&&R.setAttribute("color",new On(b,3)),R.computeBoundingSphere(),R.computeBoundingBox(),h.push(R);let H=m.mat;m.bake&&(H=m.mat.clone(),H.vertexColors=!0,H.color.setRGB(1,1,1),h.push(H));const E=new ie(R,H);E.castShadow=m.cast,E.receiveShadow=m.recv,E.renderOrder=m.order,E.layers.mask=m.layers,E.userData.batched=!0,m.mat.colorWrite===!1&&(E.userData.blocker=!0),E.matrixAutoUpdate=!1,d.add(E),c.push(E)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of h)d.dispose();c.length=0}}}const wc=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,N2=`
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
}`,O2=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,F2=`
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
}`,Na=(n,t,e={})=>new An(Math.max(1,n),Math.max(1,t),{type:Fn,minFilter:xn,magFilter:xn,depthBuffer:!1,...e});class k2{constructor(t,{strength:e=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=t,this.samples=o,this.sceneA=Na(4,4,{depthBuffer:!0,samples:o}),this.sceneB=Na(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:Na(4,4),b:Na(4,4)})),this.down=new hn({uniforms:{tex:{value:null},texel:{value:new ne},threshold:{value:i},knee:{value:s}},vertexShader:wc,fragmentShader:N2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new hn({uniforms:{tex:{value:null},dir:{value:new ne}},vertexShader:wc,fragmentShader:O2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new hn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:e},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:wc,fragmentShader:F2,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Rl(null)}setSize(t,e,i=!1){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(t,e),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(t/4),o=Math.ceil(e/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.quad.render(this.renderer)}startFade(t){if(!this.prev||!(t>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=t}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(t,e){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(t,e);const o=this.down.uniforms,r=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],h=u===0?this.scene:this.levels[u-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const t of this.levels)t.a.dispose(),t.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Nu=null;const Ou={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},Bf="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function B2(n,t,e,i){const s=n.indexOf(t);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(e,s),a=n.indexOf(Bf,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+e.length,u=a+Bf.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function z2({lightCull:n=!1,oneTapLampShadows:t=!1}={}){if(Nu)return;Nu={lightCull:n,oneTapLampShadows:t};const e=Ce;if(n){let i=e.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const u=B2(i,r,a,l);u?(i=u,Ou[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}e.lights_fragment_begin=i}if(t){const i=e.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(e.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Ou.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const H2=()=>Nu,Fu="house3d.quality",G2=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function V2(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}}function W2(){try{const n=localStorage.getItem(Fu);return n==="low"||n==="high"?n:null}catch{return null}}function $2(n){try{n==="low"||n==="high"?localStorage.setItem(Fu,n):localStorage.removeItem(Fu)}catch{}}function X2(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&$2(n==="auto"?null:n);const t=V2(),e=W2();if(e)return{low:e==="low",source:"pinned",gpu:t};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:G2.test(t)||i,source:"auto",gpu:t}}const os=X2();console.info(`[house3d] quality: ${os.low?"low":"high"} (${os.source}; GPU: ${os.gpu||"unknown"})`);const g0="house3d:layout",Dd="house3d.gfx",v0=n=>{try{return localStorage.getItem(n)}catch{return null}},Id=(n,t)=>{try{t==null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{}};function _0(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const t=v0(g0);return t==="split"||t==="stack"?t:null}function q2(n){Id(g0,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const x0={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},y0={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},Y2=os.low?{...x0}:{...y0},ku={low:{...x0},full:{...y0}};function Ud(){try{return JSON.parse(v0(Dd)||"{}")||{}}catch{return{}}}const ni=()=>({...Y2,...Ud()});function Bu(n){return Id(Dd,JSON.stringify({...Ud(),...n})),ni()}function K2(){return Id(Dd,null),ni()}const M0=()=>Object.keys(Ud()).length>0;function dl(){document.documentElement.classList.toggle("lowpower",!!ni().flatUI)}const Z2="#0a0e1a",Bn=ls.degToRad,Oa=ls.clamp,J2=6,j2=89,Q2=.3,tb=1.2,Fa=1,eb=.35;function b0(n,t,e,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:u=null,level:c,background:h=Z2,renderer:d=null,graphics:f=null}){const m={...ni(),...f};z2({lightCull:!!m.lightCull,oneTapLampShadows:!!m.fastShaders});const _=H2(),p=d||new wM({canvas:n,antialias:m.antialias,alpha:!1,powerPreference:"high-performance"}),g=new AbortController,S=(U,Z,ot={})=>n.addEventListener(U,Z,{...ot,signal:g.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,m.pixelRatio)),p.toneMapping=_l,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=_r,p.shadowMap.autoUpdate=!1;const L=new Wg;L.background=new Wt(h);const b=new Xn(24,1,.5,120),{minX:A,minZ:R,maxX:H,maxZ:E}=t.bounds,x=new K((A+H)/2,0,(R+E)/2),w=Math.max(H-A,E-R),B=new Map(t.levels.map(U=>[U.id,U]));let k=B.get(c)||t.levels[0];const X=t.camera.azimuth,q=t.camera.elevation,N=[];let z=null,T=3,O=!1;const M=new Map,D=new Map;let P=null;const J=.15;for(const U of t.levels){const Z=new Ne;Z.position.y=U.elevation;const ot=KM(t,U),ht=jM(t.furniture.filter(wt=>wt.level===U.id));Z.add(ot.group,ht),L.add(Z),M.set(U.id,{group:Z,house:ot}),m.batch&&(N.push(Sc(ot.group,{isScope:wt=>wt.parent===ot.group&&wt.isGroup})),N.push(Sc(ht)))}const et=N.flatMap(U=>U.made.filter(Z=>Z.userData.blocker));for(const U of et)U.visible=!1;const lt=new Map,yt=w2(t,U=>M.get(U)?.group),Rt=L2(t,U=>M.get(U)?.group,{low:()=>!!m.batch});let Y=0;const Q=U=>{U?.isCo2&&Rt.set(U.id,U.co2Value)},Tt=[],Vt=[];for(const U of t.lights){const Z=new u2(U,B.get(U.level).wallHeight);lt.set(U.id,Z),M.get(U.level).group.add(Z.group);for(const ot of Z.lights)ot.userData.canShadow&&(ot.shadow.autoUpdate=!1,Tt.push(ot.shadow),Vt.push(ot))}const Ct=[...lt.values()].filter(U=>U.movie);Cl.onReady=()=>$e(2);const re={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},pe=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),ae=()=>m.lampShadows?Math.max(0,Math.min(pe,m.lampShadowCap??pe)):0,ge=U=>U.lights.some(Z=>Z.intensity>0);function Se(U){if(m.shadowMix!==!1)return null;if(z?.castShadow)return"SpotLight";for(const Z of U){const ot=Z.lights.find(ht=>ht.userData.canShadow);if(ot)return ot.type}return null}const _e=(U,Z)=>U.lights.some(ot=>ot.userData.canShadow&&(!Z||ot.type===Z));let Ie=null;const Re=(U,Z)=>U.lights.find(ot=>ot.userData.canShadow&&(!Z||ot.type===Z))?.type;function Ze(U=!1){const Z=[...lt.values()].filter(Ht=>Ht.cfg.level===k.id).sort((Ht,Ft)=>(m.lightBudget?ge(Ft)-ge(Ht):0)||(re[Ht.cfg.type]??9)-(re[Ft.cfg.type]??9)),ot=Se(Z);if(U&&Ie&&Ie.level===k.id&&Ie.only===ot){const Ht={...Ie.counts},Ft=new Set,qt=new Set,ye=Ee=>{const Qn=Re(Ee,ot);Qn&&Ht[Qn]>0&&!Ft.has(Ee)&&(Ft.add(Ee),Ht[Qn]--,qt.add(Ee.cfg.room))};for(const Ee of Z)qt.has(Ee.cfg.room)||ye(Ee);for(const Ee of Z)ye(Ee);for(const Ee of lt.values()){const Qn=Ft.has(Ee);for(const Yo of Ee.lights)Yo.userData.canShadow&&(Yo.castShadow=Qn&&(!ot||Yo.type===ot))}return}const ht=[],wt=new Set;for(const Ht of Z){if(ht.length>=ae())break;_e(Ht,ot)&&!wt.has(Ht.cfg.room)&&(ht.push(Ht),wt.add(Ht.cfg.room))}for(const Ht of Z){if(ht.length>=ae())break;_e(Ht,ot)&&!ht.includes(Ht)&&ht.push(Ht)}for(const Ht of lt.values()){const Ft=ht.includes(Ht);for(const qt of Ht.lights)qt.userData.canShadow&&(qt.castShadow=Ft&&(!ot||qt.type===ot))}const Yt={PointLight:0,SpotLight:0};for(const Ht of ht){const Ft=Re(Ht,ot);Ft in Yt&&Yt[Ft]++}Ie={level:k.id,only:ot,counts:Yt}}const ve=new Map;for(const U of t.acs){const Z=_2(U);ve.set(U.id,Z),M.get(U.level).group.add(Z.group)}if(m.batch){const U=Z=>Z.userData?.anim===!0;for(const Z of[...lt.values(),...ve.values()])N.push(Sc(Z.group,{isScope:U}))}let Je=[];function nt(){for(const[U,{group:Z}]of M)Z.visible=B.get(U).elevation<=k.elevation;for(const U of[...lt.values(),...ve.values()])U.group.visible=U.cfg.level===k.id;Je=[...[...lt.values()].filter(U=>U.group.visible).map(U=>U.hit),...[...ve.values()].filter(U=>U.group.visible).map(U=>U.hit),...M.get(k.id).house.floors],Ze(),W.target.position.set(x.x,k.elevation,x.z),P?.(),T=3}function sn(U){const Z=Bn(X),ot=Math.sin(Z)*3.2+1.5,ht=Math.cos(Z)*3.2-1.5,wt=Bn(U-X),Yt=Math.cos(wt),Ht=Math.sin(wt);W.position.set(x.x+ot*Yt+ht*Ht,k.elevation+10,x.z+ht*Yt-ot*Ht)}const Le=new pv(9348863,724503,.42);L.add(Le);const W=new Fh(11124991,.6);W.castShadow=!1,W.shadow.mapSize.set(2048,2048);const C=W.shadow.camera;C.left=C.bottom=-w*.85,C.right=C.top=w*.85,C.near=1,C.far=30,nt(),W.shadow.bias=-8e-4,W.shadow.normalBias=.04,W.shadow.radius=4,L.add(W,W.target);const rt=Bn(t.north||0),ut=new K(Math.sin(rt),0,-Math.cos(rt)),mt=new K(Math.cos(rt),0,Math.sin(rt)),Et=new Fh(16771010,0);Et.castShadow=!0,z=Et,Et.shadow.mapSize.setScalar(m.sunDetail),Object.assign(Et.shadow.camera,{left:-w*.85,bottom:-w*.85,right:w*.85,top:w*.85,near:1,far:40}),Et.shadow.bias=-8e-4,Et.shadow.normalBias=.04,Et.shadow.radius=3,L.add(Et,Et.target);const It=new Map;for(const U of t.openings){if(U.type!=="window")continue;const Z=U.from[1]===U.to[1],ot=Math.abs(Z?U.to[0]-U.from[0]:U.to[1]-U.from[1]),ht=[(U.from[0]+U.to[0])/2,(U.from[1]+U.to[1])/2],wt=(Yt,Ht)=>t.roomParts.find(Ft=>Ft.level===U.level&&Yt>Ft.x&&Yt<Ft.x+Ft.w&&Ht>Ft.z&&Ht<Ft.z+Ft.d);for(const Yt of[1,-1]){const Ht=Z?0:Yt,Ft=Z?Yt:0,qt=wt(ht[0]-Ht*.15,ht[1]-Ft*.15);!qt||wt(ht[0]+Ht*.15,ht[1]+Ft*.15)||(It.has(qt.id)||It.set(qt.id,[]),It.get(qt.id).push({nx:Ht,nz:Ft,area:ot*Math.max(.3,(U.head??2.1)-(U.sill??.85)),level:U.level,mid:ht,len:ot,sill:U.sill??.85,head:U.head??2.1}))}}const gt=[];for(const[U,Z]of It){const ot=t.roomParts.filter(ye=>ye.id===U),ht=Math.min(...ot.map(ye=>ye.x)),wt=Math.max(...ot.map(ye=>ye.x+ye.w)),Yt=Math.min(...ot.map(ye=>ye.z)),Ht=Math.max(...ot.map(ye=>ye.z+ye.d)),Ft=B.get(ot[0].level),qt=new wl(16773596,0,Math.max(wt-ht,Ht-Yt)*1.3,1.4);qt.position.set((ht+wt)/2,Ft.elevation+Ft.wallHeight*.75,(Yt+Ht)/2),L.add(qt),gt.push({light:qt,wins:Z,level:Ft.id})}const vt=[];for(const U of It.values())for(const Z of U){const ot=B.get(Z.level),ht=ot.elevation+(Z.sill+Z.head)/2,wt=new Jp(14674687,0,7,1.05,1,1.6);wt.position.set(Z.mid[0]+Z.nx*.25,ht,Z.mid[1]+Z.nz*.25),wt.target.position.set(Z.mid[0]-Z.nx*2.4,ot.elevation,Z.mid[1]-Z.nz*2.4),wt.castShadow=!1,wt.visible=m.windowLight,L.add(wt,wt.target),vt.push({beam:wt,w:Z,level:ot.id})}const Ut=(U,Z=null)=>{const ot=document.createElement("canvas");ot.width=ot.height=128;const ht=ot.getContext("2d");if(Z)ht.fillStyle="rgba(10,14,24,.75)",ht.beginPath(),ht.arc(64,64,46,0,Math.PI*2),ht.fill(),ht.fillStyle=U,ht.font="bold 64px system-ui, sans-serif",ht.textAlign="center",ht.textBaseline="middle",ht.fillText(Z,64,68);else{const Yt=ht.createRadialGradient(64,64,0,64,64,64);Yt.addColorStop(0,U),Yt.addColorStop(.25,U),Yt.addColorStop(1,"rgba(255,200,120,0)"),ht.fillStyle=Yt,ht.fillRect(0,0,128,128)}const wt=new Vi(ot);return wt.colorSpace=cn,wt},Kt=new Ir(new Oo({map:Ut("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));Kt.scale.setScalar(w*.16),Kt.visible=!1,L.add(Kt);const zt=new Ir(new Oo({map:Ut("#ff6b5a","N"),transparent:!0,depthWrite:!1}));zt.scale.setScalar(.9),L.add(zt);const Lt=CM(L,{center:x,span:w,bounds:t.bounds,low:()=>!!m.batch,host:n.parentElement});let ee=.42,se=0,de=null;function tt(){const U=new K(x.x,k.elevation,x.z);zt.position.copy(U).addScaledVector(ut,w*.5+.45).setY(k.elevation+.35);const Z=de?Bn(de.elevation):-1,ot=Math.max(0,Math.sin(Z)),ht=Math.min(1,Math.max(0,de?de.elevation/25:0)),wt=de?Bn(de.azimuth):0,Yt=ut.clone().multiplyScalar(Math.cos(wt)).addScaledVector(mt,Math.sin(wt)).multiplyScalar(Math.cos(Z)).setY(Math.sin(Z)).normalize();Et.position.copy(U).addScaledVector(Yt,18),Et.target.position.copy(U);const Ht=Lt.overcast;Et.intensity=(ot>0?.6+2.6*ht:0)*(1-.7*Ht);for(const Ft of gt){let qt=0,ye=0;for(const Ee of Ft.wins)qt+=Ee.area,ye+=Ee.area*Math.max(0,Ee.nx*Yt.x+Ee.nz*Yt.z);Ft.light.intensity=ot>0&&Ft.level===k.id?ht*(.2*qt+.8*ye*(1-.8*Ht)):0,Ft.light.color.set("#dfe9ff").lerp(new Wt("#ffe2b8"),Math.min(1,ye/Math.max(qt,.01)))}Et.color.set("#ff9a52").lerp(new Wt("#fff3dc"),ht),W.intensity=.6*(1-ht),ee=.42+.3*ht-.08*Ht*ht,Le.intensity=ee;for(const{beam:Ft,w:qt,level:ye}of vt){const Ee=Math.max(0,qt.nx*Yt.x+qt.nz*Yt.z)*Math.cos(Z);Ft.intensity=ot>0&&ye===k.id?ht*qt.area*(2.2+9*Ee*(1-.85*Ht)):0,Ft.color.set("#dfeaff").lerp(new Wt("#ffd7a0"),Math.min(1,Ee*1.5))}for(const Ft of M.values()){const qt=Ft.house.glass;qt&&(qt.emissive.set("#3d5fae").lerp(new Wt("#e6f0ff"),ht),qt.emissiveIntensity=.5+1.1*ht,qt.opacity=.22+.25*ht)}Le.color.set("#8ea6ff").lerp(new Wt("#bcd4ff"),ht).lerp(new Wt("#b9bfca"),.6*Ht*ht),Kt.visible=ot>0&&Ht<.7,Lt.place(k,ht),Kt.position.copy(U).addScaledVector(Yt,w*1.15),Kt.material.color.set("#ffb36b").lerp(new Wt("#ffffff"),ht)}tt(),P=tt;let Nt=null,pt=null;function Ot(){if(pt){for(const U of pt.passes)U.dispose?.();pt.dispose(),Nt?.dispose(),pt=null,Nt=null}}function $t(){pt||(Nt=new An(4,4,{type:Fn,samples:4}),pt=new NM(p,Nt),pt.addPass(new OM(L,b)),pt.addPass(new ko(new ne(4,4),.34,.5,1)),pt.addPass(new kM),pt.setPixelRatio(p.getPixelRatio()),I&&y&&pt.setSize(I,y))}let _t=null;const Jt=new ne;function Zt(){_t||(_t=new k2(p,{samples:m.glowSamples??0}),p.getDrawingBufferSize(Jt),_t.setSize(Jt.x,Jt.y))}const Ve={PointLight:3,SpotLight:2},ke=4,vn=8,rn={PointLight:0,SpotLight:0},oi=new Set(vt.map(U=>U.beam));let yn=null,ri=!1,Wn="";const cs=U=>{for(let Z=U.parent;Z;Z=Z.parent)if(!Z.visible)return!1;return!0};function Qs(){if(yn||(yn=[],L.traverse(U=>{(U.isPointLight||U.isSpotLight)&&yn.push(U)})),!m.lightBudget){if(ri){for(const U of yn)U.visible=oi.has(U)?m.windowLight:!0;ri=!1}return}if(ri=!0,m.shadowMix===!1&&z){const U=!!m.sunShadows&&z.intensity>0;z.castShadow!==U&&(z.castShadow=U,p.shadowMap.needsUpdate=!0)}if(m.lampShadows){const U=[...lt.values()].filter(Z=>Z.cfg.level===k.id&&ge(Z)).map(Z=>Z.cfg.id).join(",")+`|sun:${!!z?.castShadow}`;if(U!==Wn){Wn=U;const Z=new Map(Vt.map(ht=>[ht,ht.castShadow]));Ze(!0);let ot=!1;for(const[ht,wt]of Z)ht.castShadow!==wt&&(ht.shadow.needsUpdate=!0,ot=!0);ot&&(p.shadowMap.needsUpdate=!0)}}for(const U of["PointLight","SpotLight"]){const Z=[],ot=[];for(const wt of yn)if(wt.type===U){if(oi.has(wt)&&!m.windowLight){wt.visible=!1;continue}cs(wt)&&(wt.intensity>0||wt.castShadow?Z:ot).push(wt)}Z.length>rn[U]&&(rn[U]=Math.min(vn,Math.max(Ve[U],Math.ceil(Z.length/ke)*ke))),rn[U]=Math.max(rn[U],Ve[U]),Z.sort((wt,Yt)=>Yt.castShadow-wt.castShadow||Yt.intensity-wt.intensity);let ht=rn[U];for(const wt of Z)wt.visible=ht>0,ht--;for(const wt of ot)wt.visible=ht>0,ht--}}let Kn=null,Zn=[];const gi={calls:0,tris:0},vi=p.getContext();let Ts=0,_i=0,us=null;function Wi(){L.traverse(U=>{U.isLight&&U.shadow?.map&&(U.shadow.map.dispose(),U.shadow.map=null,U.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,T=3}function to(U){if(U<Ts)return;Ts=U+2e3;const Z=vi.getError();for(let ot=0;ot<8&&vi.getError()!==vi.NO_ERROR;ot++);if(Z!==vi.INVALID_OPERATION&&Z!==vi.OUT_OF_MEMORY){_i=0;return}_i++,_i===2?(console.warn(`[house3d] GL error ${Z} on every frame: freeing and rebuilding the shadow maps`),m.glowLite&&pt&&Ot(),Wi()):_i===4&&m.lampShadows&&(us=`lamp shadows off for this session (GL error ${Z})`,console.warn(`[house3d] ${us}`),m.lampShadows=!1,Wn="",Ze(),Wi())}const As=U=>{const Z=Kn?performance.now():0;Kn&&Zn.push(Z),Kn&&p.info.reset(),Vo(U),to(performance.now()),Kn&&(Kn.push(performance.now()-Z),gi.calls=p.info.render.calls,gi.tris=p.info.render.triangles)},Vo=U=>{Qs();const Z=et.length>0&&p.shadowMap.needsUpdate;if(Z)for(const ot of et)ot.visible=!0;if(m.glow?m.glowLite?(Zt(),_t.render(L,b)):($t(),pt.render(U)):p.render(L,b),Z)for(const ot of et)ot.visible=!1};let Cs=0;const Mt={az:X,el:q,dist:30,target:x.clone(),goal:{az:X,el:q,dist:30,target:x.clone()},zoom:1,focus:null,pan:new K,framed:x.clone()},Cn={az:X,el:q,zoom:1,pan:new K},ds=(U,Z)=>Z+((U-Z)%360+540)%360-180;let I=1,y=1,F=0,G=0,$=0;const st=new K,ct=new K,at=new K,dt=new K;function ft(U,Z){const ot=Bn(U),ht=Bn(Z);dt.set(-Math.sin(ot)*Math.cos(ht),-Math.sin(ht),-Math.cos(ot)*Math.cos(ht)),ct.set(Math.cos(ot),0,-Math.sin(ot)),at.crossVectors(ct,dt)}function Pt(U,Z,ot,ht){ft(Z,ot);const wt=U.getCenter(new K),Yt=Math.max(.3,(y-F-G)/y),Ht=Math.tan(Bn(b.fov/2))*ht*Yt,Ft=Math.max(.4,(I-$)/I),qt=Math.tan(Bn(b.fov/2))*b.aspect*ht*Ft;let ye=0;for(let Ee=0;Ee<8;Ee++){st.set(Ee&1?U.max.x:U.min.x,Ee&2?U.max.y:U.min.y,Ee&4?U.max.z:U.min.z).sub(wt);const Qn=st.dot(dt);ye=Math.max(ye,Math.abs(st.dot(ct))/qt-Qn,Math.abs(st.dot(at))/Ht-Qn)}return{dist:ye,center:wt}}function St(){const U=Mt.focus;let Z,ot=.96;const ht=k.elevation,wt=k.wallHeight;if(U?.kind==="room"){const qt=t.rooms.find(ye=>ye.id===U.id);Z=new Ai(new K(qt.x,ht,qt.z),new K(qt.x+qt.w,ht+wt*.75,qt.z+qt.d)),ot=.84}else if(U?.kind==="ac"){const qt=ve.get(U.id),ye=qt.group.getWorldPosition(new K),Ee=new K(0,0,1).applyQuaternion(qt.group.quaternion);Z=new Ai().setFromCenterAndSize(new K(ye.x+Ee.x*1.3,ht+1.25,ye.z+Ee.z*1.3),new K(3.6,2.6,3.6)),ot=.92}else{const qt=k.bounds;Z=new Ai(new K(qt.minX,ht,qt.minZ),new K(qt.maxX,ht+wt*.8,qt.maxZ))}const{dist:Yt,center:Ht}=Pt(Z,Mt.goal.az,Mt.goal.el,ot);Mt.goal.dist=Yt*Mt.zoom,Mt.framed.copy(Ht);const Ft=k.bounds;Mt.goal.target.copy(Ht).add(Mt.pan),Mt.goal.target.x=Oa(Mt.goal.target.x,Ft.minX-Fa,Ft.maxX+Fa),Mt.goal.target.z=Oa(Mt.goal.target.z,Ft.minZ-Fa,Ft.maxZ+Fa),Mt.pan.subVectors(Mt.goal.target,Ht)}function xt(U,Z,ot){const ht=Bn(Mt.goal.az),wt=2*ot*Math.tan(Bn(b.fov/2))/y,Yt=-Z*wt/Math.max(eb,Math.sin(Bn(Mt.goal.el)));return{x:Math.cos(ht)*U*wt-Math.sin(ht)*Yt,z:-Math.sin(ht)*U*wt-Math.cos(ht)*Yt}}let jt=!1;function le(){const U=Math.abs(ds(Mt.goal.az,X)-X)>1||Math.abs(Mt.goal.el-q)>1||Math.abs(Mt.zoom-1)>.01||Mt.pan.lengthSq()>.01;U!==jt&&(jt=U,l(U))}function ce(){Mt.focus?.kind!=="ac"&&(Cn.az=Mt.goal.az,Cn.el=Mt.goal.el),Mt.focus||(Cn.zoom=Mt.zoom,Cn.pan.copy(Mt.pan)),le()}function he(U,Z=!1){const ot=we||je||performance.now()<ai,ht=Z?1:1-Math.exp(-U*(ot?28:5.5)),wt=Mt.goal,Yt=Math.abs(wt.az-Mt.az)+Math.abs(wt.el-Mt.el)+Math.abs(wt.dist-Mt.dist)*2+Mt.target.distanceTo(wt.target)*4,Ht=y/(2*Math.tan(Bn(b.fov)/2)),Ft=w*.5;Cs=(Bn(Math.abs(wt.az-Mt.az)+Math.abs(wt.el-Mt.el))*ht*Ft/Mt.dist+Math.abs(wt.dist-Mt.dist)*ht/Mt.dist*(Ft/Mt.dist)+Mt.target.distanceTo(wt.target)*ht/Mt.dist)*Ht,Mt.az+=(wt.az-Mt.az)*ht,Mt.el+=(wt.el-Mt.el)*ht,Mt.dist+=(wt.dist-Mt.dist)*ht,Mt.target.lerp(wt.target,ht),ft(Mt.az,Mt.el),b.position.copy(Mt.target).addScaledVector(dt,-Mt.dist),b.up.set(0,1,0),b.lookAt(Mt.target);const qt=w*1.2+8,ye=Mt.dist+qt,Ee=Math.max(.3,Math.min(Mt.dist-qt,Mt.dist*.5));(Math.abs(b.far-ye)>ye*.02||Math.abs(b.near-Ee)>Ee*.1)&&(b.far=ye,b.near=Ee,b.updateProjectionMatrix());const Qn=Bn(Mt.az);for(const{house:Yo}of M.values())Yo.view(Math.sin(Qn),Math.cos(Qn));return sn(Mt.az),Yt>.002}function De(U){let Z=!1;for(const{house:ot}of M.values()){const ht=ot.update(U);ht&&(Z=!0),ht==="stopped"&&(O=!0)}return Z}function Dt(U={}){let Z=0;for(const[ot,ht]of lt)ht.apply(e.state.lights[ot],{...U,delay:U.stagger?.25+Z++*.06:0}),Q(ht);for(const[ot,ht]of ve)ht.apply(e.state.acs[ot],U);$e()}const kt=e.on(U=>{U.type!=="tick"&&(U.type==="light"?(lt.get(U.id).apply(e.state.lights[U.id]),Q(lt.get(U.id))):U.type==="ac"?ve.get(U.id).apply(e.state.acs[U.id]):Dt(),$e())}),oe=new Sv,Ue=new ne;let be=null,Bt=null;function Pe(U,{zones:Z=!1}={}){const ot=n.getBoundingClientRect();Ue.set((U.clientX-ot.left)/ot.width*2-1,-((U.clientY-ot.top)/ot.height)*2+1),oe.setFromCamera(Ue,b);const ht=oe.intersectObjects(Je,!1),wt=ht.find(Yt=>Yt.object.userData.kind!=="room");if(wt)return wt.object.userData;if(Z){const Yt=[...D].filter(([Ft])=>Ft.startsWith(`${k.id}|`)).map(([,Ft])=>Ft);let Ht=null;for(const Ft of oe.intersectObjects(Yt,!1)){const qt=Ft.object.userData;if(!qt.mask||!Ft.uv)continue;const ye=Math.min(qt.W-1,Math.floor(Ft.uv.x*qt.W)),Ee=Math.min(qt.H-1,Math.floor((1-Ft.uv.y)*qt.H));qt.mask[ye+Ee*qt.W]&&(!Ht||Ft.object.renderOrder>Ht.renderOrder)&&(Ht=Ft.object)}if(Ht)return{kind:"group",id:Ht.userData.id,x:U.clientX-ot.left,y:U.clientY-ot.top}}return ht.length?ht[0].object.userData:null}const te=36;function At(U){const Z=n.getBoundingClientRect(),ot=U.clientX-Z.left,ht=U.clientY-Z.top;Ue.set(ot/Z.width*2-1,-(ht/Z.height)*2+1),oe.setFromCamera(Ue,b);const wt=new Map;for(const Yt of oe.intersectObjects(Je,!1)){const Ht=Yt.object.userData;Ht.kind!=="room"&&wt.set(`${Ht.kind}|${Ht.id}`,{kind:Ht.kind,id:Ht.id,d:0})}for(const Yt of[...lt.values(),...ve.values()]){if(!Yt.group.visible||(Yt.anchor(st).project(b),st.z>1))continue;const Ht=Math.hypot((st.x*.5+.5)*I-ot,(-st.y*.5+.5)*y-ht),Ft=Yt.hit.userData,qt=`${Ft.kind}|${Ft.id}`;Ht<te&&(!wt.has(qt)||wt.get(qt).d>Ht)&&wt.set(qt,{kind:Ft.kind,id:Ft.id,d:Ht})}return[...wt.values()].sort((Yt,Ht)=>Yt.d-Ht.d)}function ue(U){return U?.kind==="light"?lt.get(U.id):U?.kind==="ac"?ve.get(U.id):null}function Xt(U){const Z=ue(U);return Z?(Z.anchor(st).project(b),{x:(st.x*.5+.5)*I,y:(-st.y*.5+.5)*y}):null}function Be(U,Z){for(const[ot,ht]of D)ot.endsWith(`|${U}`)&&(ht.userData.goal=Z?1:J)}function fn(U){if(be?.kind===U?.kind&&be?.id===U?.id)return;const ot=ue(be);ot&&(ot.hoverGoal=0),be?.kind==="group"&&Be(be.id,!1),be=U&&U.kind!=="room"?U:null;const ht=ue(be);ht&&(ht.hoverGoal=1),be?.kind==="group"&&Be(be.id,!0),n.style.cursor=be?"pointer":Bt?.moved?"grabbing":"grab",i(be?{...be,...Xt(be)}:null),$e()}const fe=new Map;let we=null,je=null,Jn=null,jn=0,ai=0;const $i=()=>{const[U,Z=U]=fe.values();return[U,Z]},hs=()=>{const[U,Z]=$i();return Math.max(1,Math.hypot(U.x-Z.x,U.y-Z.y))},li=(U,Z)=>{const ot=n.getBoundingClientRect();return{x:U-ot.left-I/2+$/2,y:Z-ot.top-y/2-(F-G)/2}},fs=()=>{const[U,Z]=$i();return li((U.x+Z.x)/2,(U.y+Z.y)/2)},Wo=U=>{const Z=xt(U.x,U.y,Mt.goal.dist);return{x:Mt.goal.target.x+Z.x,z:Mt.goal.target.z+Z.z}};function He(U,Z){const ot=xt(Z.x,Z.y,Mt.goal.dist);Mt.pan.set(U.x-ot.x-Mt.framed.x,0,U.z-ot.z-Mt.framed.z),St(),ce(),$e()}function an(U,Z,ot){Mt.zoom=Oa(U,Q2,tb),St(),He(Z,ot)}function ci(){we={fingers:Math.min(2,fe.size),spread:hs(),zoom:Mt.zoom,spot:Wo(fs())}}const $o=()=>an(we.zoom*we.spread/hs(),we.spot,fs());S("pointerdown",U=>{n.setPointerCapture(U.pointerId),fe.set(U.pointerId,{x:U.clientX,y:U.clientY});const Z=U.pointerType==="mouse"&&(U.button===1||U.button===2||U.shiftKey);if(fe.size===2||Z){ci(),Bt=null,fn(null),Z&&(n.style.cursor="grabbing");return}if(fe.size>2)return;Bt={x:U.clientX,y:U.clientY,az:Mt.goal.az,el:Mt.goal.el,moved:!1};const ot=o?Pe(U,{zones:!0}):null,ht=r?At(U):[];if(ot&&ot.kind!=="room"||ht.length>1){const wt=Bt,Yt={x:U.clientX,y:U.clientY};wt.hold=setTimeout(()=>{Bt!==wt||wt.moved||(wt.held=!0,ht.length>1?r(ht,Yt,"hold"):(ue(ot)?.bump?.(),o(ot)),$e())},450)}}),S("pointermove",U=>{if(fe.has(U.pointerId)&&fe.set(U.pointerId,{x:U.clientX,y:U.clientY}),we){fe.size>=we.fingers&&$o();return}if(Bt){const Z=U.clientX-Bt.x,ot=U.clientY-Bt.y;!Bt.moved&&Math.hypot(Z,ot)>5&&(Bt.moved=!0,clearTimeout(Bt.hold),fn(null),n.style.cursor="grabbing"),Bt.moved&&(Mt.goal.az=Bt.az-Z*.35,Mt.goal.el=Oa(Bt.el+ot*.3,J2,j2),St(),ce(),$e());return}fn(Pe(U,{zones:!0}))}),S("pointerup",U=>{if(fe.delete(U.pointerId),we){fe.size?fe.size>=2&&ci():(we=null,n.style.cursor="grab");return}if(!Bt)return;const Z=Bt.moved||Bt.held;if(clearTimeout(Bt.hold),Bt=null,n.style.cursor="grab",Z)return;if(r){const ht=At(U);if(ht.length>1){r(ht,{x:U.clientX,y:U.clientY},"tap"),$e();return}}const ot=Pe(U);if(!ot){s(null);return}ot.kind==="light"&&lt.get(ot.id).bump(),s(ot),$e()}),S("pointercancel",U=>{fe.delete(U.pointerId),fe.size?we&&fe.size>=2&&ci():(we=null,n.style.cursor="grab"),Bt&&clearTimeout(Bt.hold),Bt=null}),S("contextmenu",U=>U.preventDefault()),S("pointerleave",()=>{Bt||fn(null)}),S("wheel",U=>{U.preventDefault();const Z=U.ctrlKey||U.metaKey,ot=U.deltaMode===1||U.deltaX===0&&U.wheelDeltaY!==0&&U.wheelDeltaY%120===0;U.timeStamp-jn>160&&(Jn=ot?"zoom":"pan"),jn=U.timeStamp,ai=performance.now()+200;const ht=U.deltaMode===1?16:1;if(Z||Jn==="zoom"){const Yt=li(U.clientX,U.clientY);an(Mt.zoom*Math.exp(U.deltaY*ht*(Z?.0075:.0015)),Wo(Yt),Yt);return}const wt=xt(U.deltaX*ht,U.deltaY*ht,Mt.goal.dist);Mt.pan.x+=wt.x,Mt.pan.z+=wt.z,St(),ce(),$e()},{passive:!1}),S("gesturestart",U=>{if(fe.size)return;U.preventDefault();const Z=li(U.clientX,U.clientY);je={zoom:Mt.zoom,spot:Wo(Z),m:Z}}),S("gesturechange",U=>{je&&(U.preventDefault(),an(je.zoom/U.scale,je.spot,je.m))}),S("gestureend",()=>{je=null}),n.style.cursor="grab";let Rn=0,Rs=0,eo=0,Xo=!1,Bd=X;function $e(U=2){eo=Math.max(eo,U),Xo&&!Rn&&(Rs=performance.now(),Hr=0,Rn=requestAnimationFrame(Ll))}let zr=0,Hr=0;function z0(U){if(!(m.maxFps>0))return!1;const Z=1e3/m.maxFps;return zr+=Hr?U-Hr:Z,Hr=U,zr<Z-1.5?!0:(zr=Math.min(zr-Z,Z),!1)}const Pl=.08,H0=.5,qo=()=>Math.min(window.devicePixelRatio||1,m.pixelRatio),zd=()=>m.motionPixelRatio>0?Math.min(qo(),m.motionPixelRatio):qo();let Gr=Pl,no=0;function Hd(U,Z=!1,ot=!1){return!Z&&U===no?!1:(no=U,p.setPixelRatio(U),p.setSize(I,y,!1),pt?.setPixelRatio(U),pt?.setSize(I,y),_t&&(p.getDrawingBufferSize(Jt),_t.setSize(Jt.x,Jt.y,ot)),!0)}function Ll(U){if(Rn=0,z0(U)){Xo&&(Rn=requestAnimationFrame(Ll));return}const Z=Math.min(.05,(U-Rs)/1e3);Rs=U;let ot=he(Z);Gr=ot&&Cs>=H0||Bt?0:Gr+Z;const ht=Ct.some(Ft=>Ft.movie.playing),wt=Lt.animating;wt&&(se+=Z,se>=1/EM-.004&&(Lt.update(se)&&(ot=!0),Le.intensity=ee+Lt.flash*1.8,se=0)),Rt.animating&&(Y+=Z,Y>=1/E2-.004&&(Rt.update(Y)&&(ot=!0),Y=0));const Yt=Gr<Pl||ht||wt&&m.batch?zd():qo(),Ht=Yt>no&&no>0&&m.sharpFade>0&&!!_t&&m.glow&&m.glowLite;Hd(Yt,!1,Ht)&&(ot=!0,Ht&&_t.startFade(m.sharpFade)),_t?.fading&&(ot=!0),ot=De(Z)||ot;for(const Ft of lt.values())ot=Ft.update(Z)||ot;for(const Ft of ve.values())ot=Ft.update(Z)||ot;ot=yt.update(Z)||ot;for(const Ft of D.values()){const qt=Ft.material.opacity,ye=Ft.userData.goal;Math.abs(qt-ye)>.005?(Ft.material.opacity=qt+(ye-qt)*(1-Math.exp(-Z*8)),ot=!0):qt!==ye&&(Ft.material.opacity=ye,ot=!0)}if(T>0||!ot&&(O||Math.abs(Mt.az-Bd)>1)){if(T>0||O)for(const Ft of Tt)Ft.needsUpdate=!0;p.shadowMap.needsUpdate=!0,T=Math.max(0,T-1),O=!1,Bd=Mt.az,ot=!0}(ot||eo>0)&&(As(Z),G0(U),eo=Math.max(0,eo-1),be&&ot&&i({...be,...Xt(be)})),Xo&&(ot||eo>0||Lt.animating||Rt.animating||no!==qo()&&!Ct.some(Ft=>Ft.movie.playing))&&(Rn=requestAnimationFrame(Ll))}let Gd=0,Vd=!u;const Dl=[];function G0(U){if(Vd)return;const Z=U-Gd;if(Gd=U,Z>0&&Z<1e3&&Dl.push(Z),Dl.length<60)return;Vd=!0;const ot=[...Dl].sort((ht,wt)=>ht-wt)[30];ot>50&&u(Math.round(1e3/ot))}function Vr(){const U=n.getBoundingClientRect();!U.width||!U.height||(I=U.width,y=U.height,Hd(Gr<Pl?zd():qo(),!0),b.aspect=I/y,b.setViewOffset(I,y,$/2,-(F-G)/2,I,y),b.updateProjectionMatrix(),St(),$e(3))}const Wr={lights:lt,acs:ve,zoneMeshes:D,get camera(){return b},setInsets(U,Z,ot=0){F=U,G=Z,$=ot,Vr()},resize:Vr,get level(){return k.id},setLevel(U){const Z=B.get(U);!Z||Z===k||(k=Z,nt(),Mt.focus&&$d(Mt.focus)!==k.id&&(Mt.focus=null),sn(Mt.az),St(),ce(),$e(4),a(k.id))},focus(U){const Z=U&&$d(U);Z&&Z!==k.id&&Wr.setLevel(Z),Mt.focus=U,Mt.zoom=U?1:Cn.zoom,U?Mt.pan.set(0,0,0):Mt.pan.copy(Cn.pan),Mt.goal.az=ds(U?.kind==="ac"?Wd(ve.get(U.id).cfg):Cn.az,Mt.goal.az),Mt.goal.el=U?.kind==="ac"?30:Cn.el,St(),le(),$e()},setTimers(U){let Z=!1;for(const[ot,ht]of lt)Z=ht.setTimer(U.get(ot)||null)||Z;Z&&$e(2)},setPresence(U,Z){yt.set(U,Z),lt.get(U)?.apply({on:!!(Z?.present||Z?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),$e(3)},setGraphics(U){const Z=m.batch;if(Object.assign(m,U),m.batch!==Z&&Lt.refresh(),("pixelRatio"in U||"motionPixelRatio"in U)&&Vr(),("glow"in U||"glowLite"in U)&&m.glow&&(m.glowLite?Zt():$t()),"glowSamples"in U&&_t&&(_t.dispose(),_t=null),m.glowLite&&pt&&Ot(),"shadowMix"in U&&m.shadowMix!==!1&&(Et.castShadow=m.sunShadows),"lampShadows"in U||"lampShadowCap"in U||"lightBudget"in U||"shadowMix"in U){Wn="",Ze();for(const ot of Tt)ot.needsUpdate=!0}if("sunShadows"in U&&(Et.castShadow=m.sunShadows),"sunDetail"in U&&(Et.shadow.mapSize.setScalar(m.sunDetail),Et.shadow.map?.dispose(),Et.shadow.map=null),"windowLight"in U)for(const{beam:ot}of vt)ot.visible=m.windowLight;return T=3,p.shadowMap.needsUpdate=!0,$e(4),"antialias"in U&&U.antialias!==p.getContextAttributes()?.antialias||"batch"in U&&!!U.batch!=!!Z||"fastShaders"in U&&!!U.fastShaders!==_.oneTapLampShadows||"lightCull"in U&&!!U.lightCull!==_.lightCull},get graphics(){return{...m,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(I),Math.round(y)],fault:us}},measure(U=3){return new Promise(Z=>{const ot=Mt.goal.az;let ht=0;const wt=performance.now(),Yt=Ht=>{ht++,Mt.goal.az=ot+(Ht-wt)/1e3*40,St(),$e(2),Ht-wt<U*1e3?requestAnimationFrame(Yt):(Mt.goal.az=ot,St(),$e(3),Z(Math.round(ht/(Ht-wt)*1e4)/10))};requestAnimationFrame(Yt)})},bench(U=4){return new Promise(Z=>{const ot=Mt.goal.az;Kn=[],Zn=[],p.info.autoReset=!1;const ht=performance.now(),wt=(Ht,Ft)=>{const qt=[...Ht].sort((ye,Ee)=>ye-Ee);return qt.length?Math.round(qt[Math.min(qt.length-1,Math.floor(qt.length*Ft))]*10)/10:null},Yt=Ht=>{if(Mt.goal.az=ot+(Ht-ht)/1e3*40,St(),$e(2),Ht-ht<U*1e3){requestAnimationFrame(Yt);return}const Ft=Kn,qt=Zn,ye=qt.slice(1).map((Ee,Qn)=>Ee-qt[Qn]);Kn=null,p.info.autoReset=!0,Mt.goal.az=ot,St(),$e(3),Z({fps:Math.round(qt.length/((Ht-ht)/1e3)*10)/10,frameMed:wt(ye,.5),frameP90:wt(ye,.9),frameP99:wt(ye,.99),maxFps:m.maxFps||0,cpuMed:wt(Ft,.5),cpuP90:wt(Ft,.9),calls:gi.calls,tris:gi.tris,programs:p.info.programs?.length,lights:yn?.filter(Ee=>Ee.visible&&cs(Ee)).length??null,fastShaders:{...Ou},renderPixelRatio:no,graphics:Wr.graphics})};requestAnimationFrame(Yt)})},setBackground(U){L.background?.isColor?L.background.set(U):L.background=new Wt(U),$e(2)},setWeather(U){Lt.set(U),tt(),$e(3)},setSun(U){de=U&&Number.isFinite(U.azimuth)&&Number.isFinite(U.elevation)?U:null,tt(),T=2,$e(3)},setGroups(U){for(const Z of D.values())Z.parent?.remove(Z),Z.material.map?.dispose(),Z.material.dispose(),Z.geometry.dispose();D.clear();for(const Z of t.levels){const{group:ot,meshes:ht}=M2(t,U,Z);M.get(Z.id).group.add(ot);for(const[wt,Yt]of ht)Yt.userData.goal=J,Yt.material.opacity=J,D.set(`${Z.id}|${wt}`,Yt)}$e(3)},showGroup(U,Z){for(const[ot,ht]of D)ot.endsWith(`|${U}`)&&(ht.userData.goal=Z?1:J);$e()},highlight(U,Z){const ot=lt.get(U);return ot?(ot.cfg.level!==k.id&&Wr.setLevel(ot.cfg.level),ot.highlight(Z),$e(),!0):!1},resetView(){Cn.az=X,Cn.el=q,Cn.zoom=1,Cn.pan.set(0,0,0),Mt.zoom=1,Mt.pan.set(0,0,0),Mt.goal.az=ds(Mt.focus?.kind==="ac"?Wd(ve.get(Mt.focus.id).cfg):X,Mt.goal.az),Mt.goal.el=Mt.focus?.kind==="ac"?30:q,St(),le(),$e()},intro(){Dt({instant:!0});for(const U of lt.values())U.level=0,U.write();for(const U of ve.values())U.power=0;Dt({stagger:!0}),St(),Mt.az=Mt.goal.az-16,Mt.el=Mt.goal.el+9,Mt.dist=Mt.goal.dist*1.28,Mt.target.copy(Mt.goal.target),$e(4)},setRunning(U){Xo=U,U?$e(4):Rn&&(cancelAnimationFrame(Rn),Rn=0)},renderer:p,dispose({keepRenderer:U=!1}={}){kt(),g.abort(),Xo=!1,Rn&&cancelAnimationFrame(Rn),Rn=0,Lt.dispose(),Ot(),Nt?.dispose(),_t?.dispose();for(const ht of N)ht.dispose();if(!U){p.dispose(),p.forceContextLoss();return}const Z=new Set,ot=ht=>{ht&&!Z.has(ht)&&(Z.add(ht),ht.dispose())};L.traverse(ht=>{ot(ht.geometry);for(const wt of[].concat(ht.material||[]))if(!BM(wt)){for(const Yt of Object.values(wt))Yt?.isTexture&&!Yt.userData.shared&&ot(Yt);ot(wt)}ht.isLight&&ht.shadow?.map&&ht.shadow.dispose()}),L.environment?.isTexture&&ot(L.environment),L.background?.isTexture&&ot(L.background)},settle(U=6){for(let Z=0;Z<U;Z+=.05){he(.05),De(.05);for(const ot of lt.values())ot.update(.05);for(const ot of ve.values())ot.update(.05)}for(const Z of Tt)Z.needsUpdate=!0;p.shadowMap.needsUpdate=!0,As(0)}},Wd=U=>X+(nb[U.wall]??0);function $d(U){return U.kind==="room"?t.rooms.find(Z=>Z.id===U.id)?.level:(U.kind==="ac"?ve:lt).get(U.id)?.cfg.level}return Dt({instant:!0}),Vr(),he(0,!0),Wr}const nb={north:-14,west:14,south:0,east:0};function v(n,t,...e){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),t&&(t instanceof Node||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(const[r,a]of Object.entries(t||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,u]of Object.entries(a))o.style.setProperty(l,u);else o.setAttribute(r,a===!0?"":a);for(const r of e.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const Gn=(n,t,e)=>Math.min(e,Math.max(t,n));function gr({min:n,max:t,step:e=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=e}){const u=v("div.slider-fill"),c=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},u,c),d=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const m=S=>{f=S,_(),a(f)},_=()=>{d.style.setProperty("--p",String(Gn((f-n)/(t-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=S=>{const L=h.getBoundingClientRect(),b=L.height,A=Gn((S.clientX-L.left-b/2)/(L.width-b),0,1),R=n+A*(t-n);return Gn(Math.round(R/e)*e,n,t)};h.addEventListener("pointerdown",S=>{h.setPointerCapture(S.pointerId),d.classList.add("dragging");const L=p(S);L!==f&&m(L)}),h.addEventListener("pointermove",S=>{if(!d.classList.contains("dragging"))return;const L=p(S);L!==f&&m(L)});const g=()=>d.classList.remove("dragging");return h.addEventListener("pointerup",g),h.addEventListener("pointercancel",g),_(),{el:d,set(S){S!==f&&!d.classList.contains("dragging")&&(f=S,_())}}}function ib(n,t,e,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(t.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of e){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=t.getBoundingClientRect(),h=s.offsetWidth,d=s.offsetHeight,f=c.top-u.top<d+16,m=Gn(c.right-u.left-h,10,u.width-h-10);s.style.left=`${m}px`,s.style.top=f?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const _=Gn((c.left+c.width/2-u.left-m)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function sb(n){const t=parseInt(String(n).replace("#",""),16);if(Number.isNaN(t))return null;const e=(t>>16&255)/255,i=(t>>8&255)/255,s=(t&255)/255,o=Math.max(e,i,s),r=o-Math.min(e,i,s);let a=0;return r>0&&(o===e?a=(i-s)/r%6:o===i?a=(s-e)/r+2:a=(e-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function Ec(n,t,e=1){const i=s=>{const o=(s+n/60)%6;return Math.round((e-e*t*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Tc=.12;function ob({value:n,onInput:t}){const e=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},e);let s=!1;const o=(u,c,h)=>{i.classList.remove("empty"),e.style.left=`${u*100}%`,e.style.top=`${c*100}%`,e.style.background=h},r=u=>{const c=u&&sb(u);if(!c){i.classList.add("empty");return}o(c.h/360,Gn((1-c.s)/(1-Tc),0,1),Ec(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),h=Gn((u.clientX-c.left)/c.width,0,1),d=Gn((u.clientY-c.top)/c.height,0,1),f=Ec(Math.min(359.9,h*360),1-d*(1-Tc),1);o(h,d,f),t(f)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const h=Gn((parseFloat(e.style.left)||0)/100+c[0],0,1),d=Gn((parseFloat(e.style.top)||0)/100+c[1],0,1),f=Ec(Math.min(359.9,h*360),1-d*(1-Tc),1);o(h,d,f),t(f)}),r(n),{el:i,set(u){s||r(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S0=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=S0(s);i.appendChild(o)}),i},ab=(n,t={})=>{const i={...rb,...t};return S0(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zf=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ac=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97"}],["path",{d:"M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"}],["path",{d:"M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"}],["path",{d:"M2 21v-4"}],["path",{d:"M7 9h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cc=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hf=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["line",{x1:"22",x2:"2",y1:"12",y2:"12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gf=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vf=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wf=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $f=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xf=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qf=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sw=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aw=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lw=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uw=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hw=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pw=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gw=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _w=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xw=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yw=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kf=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mw=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bw=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aw=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],Zf={wxCloud:Hb,wxCloudSun:zb,wxCloudMoon:Fb,wxRain:kb,wxDrizzle:Ib,wxStorm:Ob,wxSnow:Bb,wxFog:Ub,wxHail:Nb,wxArrow:AS,wxGauge:eS,wxWind:uw,pin:MS,power:OS,sun:Yf,sofa:jS,film:Zb,moon:TS,door:$b,ceiling:lS,pendant:fS,spots:Gf,floor:uS,table:cS,strip:qf,chandelier:nS,sconce:hS,track:tw,linear:Vf,cove:LS,mirror:FS,garden:Jb,downlight:Lb,pictureLight:tS,stepLight:Qb,uplight:rw,lantern:dS,cluster:cb,ring:dw,flood:Yf,utensils:vw,pencil:IS,wand:yw,car:Mb,evCharger:Kb,curtain:PS,shutter:_b,cool:JS,heat:Hf,dry:Yb,fan:Cc,auto:BS,wind:Sw,leaf:gS,down:wb,back:Eb,plus:NS,minus:Vf,thermo:lw,sliders:KS,check:Sb,home:oS,settings:WS,ac:zf,folder:jb,plug:Wf,dim:ow,bright:sw,tv:pw,bed:gb,palette:RS,sparkles:qf,close:ww,shield:$S,link:vS,copy:Vb,chat:wS,book:xb,terminal:aw,rotate:zS,globe:iS,laptop:pS,clock:Db,box:Ac,download:Xb,undo:mw,activity:lb,key:aS,external:fb,camera:yb,stop:iw,homeassistant:rS,phone:ZS,radar:$f,ok:Pb,alert:Rb,next:Tb,unlink:gw,spinner:xS,bridge:Xf,bulb:Gf,list:_S,trash:hw,fit:GS,redo:kS,map:bS,opening:Wb,furniture:db,layers:mS,stairs:Cb,rotateCw:HS,zoomIn:Tw,zoomOut:Aw,split:nw,duplicate:Gb,window:ub,room:ew,switch:cw,outlet:Wf,ceilingFan:Cc,speaker:QS,soundbar:mb,appliance:Ac,washer:Kf,dryer:Kf,fridge:Ac,maximize:SS,minimize:ES,lock:yS,presence:$f,bike:vb,floorFan:Cc,arrowDown:hb,arrowUp:pb,router:Xf,network:CS,wifi:bw,wifiOff:Mw,cctv:bb,hdd:sS,server:VS,leak:qb,gas:Hf,co2:zf,valve:Ew,siren:XS,warning:fw,volume:_w,muted:xw,play:US,pause:DS,skipBack:qS,skipFwd:YS,up:Ab};function bt(n,t=18,e=1.8){const i=ab(Zf[n]||Zf.sparkles);return i.setAttribute("width",t),i.setAttribute("height",t),i.setAttribute("stroke-width",e),i.classList.add("icon"),i}const zu="house3d.theme",Zs={acs:{name:"ACS",swatch:["#F47B2A","#C52551","#FBB31A"],accent:"#F47B2A",accentRgb:"244, 123, 42",accentHi:"#FFA56B",accent2:"#C52551",accent3:"#FBB31A",bg:"#0e0b0a",panelRgb:"26, 19, 16",mood:"#2c1509",body:["#7a4a2c","#5c2234","#1b1513"],muted:"rgba(246, 236, 228, 0.6)",faint:"rgba(246, 236, 228, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},crimson:{name:"ACS Crimson",swatch:["#E0446E","#F47B2A","#2b0d17"],accent:"#D93A64",accentRgb:"217, 58, 100",accentHi:"#FF86A6",accent2:"#F47B2A",accent3:"#FBB31A",bg:"#0f090b",panelRgb:"28, 15, 20",mood:"#2e0c18",body:["#6e2a3c","#6a3a22","#1a1215"],muted:"rgba(246, 232, 236, 0.6)",faint:"rgba(246, 232, 236, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},midnight:{name:"Midnight",swatch:["#3d8bff","#17274f","#ffb46b"],accent:"#3d8bff",accentRgb:"61, 139, 255",accentHi:"#6fb0ff",accent2:"#2f7cf6",accent3:"#ffb46b",bg:"#0a0e1a",panelRgb:"14, 18, 30",mood:"#17274f",body:["#5b6f8f","#6e5a4a","#2b3140"],muted:"rgba(222, 230, 247, 0.58)",faint:"rgba(222, 230, 247, 0.34)",display:null},emerald:{name:"Emerald",swatch:["#22b573","#0d2a1d","#f3c969"],accent:"#1fa868",accentRgb:"31, 168, 104",accentHi:"#6fe3a8",accent2:"#0f7a4a",accent3:"#f3c969",bg:"#070f0c",panelRgb:"12, 22, 18",mood:"#0c2a1d",body:["#2f6a52","#5a5a34","#121a17"],muted:"rgba(226, 244, 236, 0.58)",faint:"rgba(226, 244, 236, 0.34)",display:null},royal:{name:"Royal",swatch:["#8b5cf6","#24164a","#f0abfc"],accent:"#7c4dff",accentRgb:"124, 77, 255",accentHi:"#b49bff",accent2:"#5b2fd6",accent3:"#f0abfc",bg:"#0b0915",panelRgb:"20, 15, 36",mood:"#23154a",body:["#4e3d8a","#6a3a5c","#16131f"],muted:"rgba(234, 228, 250, 0.58)",faint:"rgba(234, 228, 250, 0.34)",display:null}},Nd="acs";let Hu=Nd;const Gu=new Set;function Vu(){try{return localStorage.getItem(zu)}catch{return null}}function w0(){const n=Vu();return Zs[n]?n:Zs[Hu]?Hu:Nd}function Wu(){return Zs[w0()]}function Cw(n){return Gu.add(n),()=>Gu.delete(n)}let Jf=!1;function Rw(){if(Jf)return;Jf=!0;const n=document.createElement("link");n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&display=swap",document.head.appendChild(n)}function Od(){const n=w0(),t=Zs[n],e=document.documentElement.style;document.documentElement.dataset.theme=n,e.setProperty("--accent",t.accent),e.setProperty("--accent-rgb",t.accentRgb),e.setProperty("--accent-hi",t.accentHi),e.setProperty("--accent-2",t.accent2),e.setProperty("--accent-3",t.accent3),e.setProperty("--bg",t.bg),e.setProperty("--panel-rgb",t.panelRgb),e.setProperty("--mood-idle",t.mood),e.setProperty("--muted",t.muted),e.setProperty("--faint",t.faint),e.setProperty("--body-a",t.body[0]),e.setProperty("--body-b",t.body[1]),e.setProperty("--body-c",t.body[2]),t.display?(Rw(),e.setProperty("--f-display",t.display)):e.removeProperty("--f-display");for(const i of Gu)i(t,n);return t}function Pw(n){return Hu=Zs[n]?n:Nd,Od()}function jf(n){try{n&&Zs[n]?localStorage.setItem(zu,n):localStorage.removeItem(zu)}catch{}return Od()}const Fs={isp:{name:"Provider router",icon:"router",hub:!0},router:{name:"Router",icon:"router",hub:!0},switch:{name:"Switch",icon:"network",hub:!0},ap:{name:"Access point",icon:"wifi",hub:!1},camera:{name:"Camera",icon:"cctv",hub:!1},nvr:{name:"Recorder (NVR)",icon:"hdd",hub:!1},server:{name:"Server",icon:"server",hub:!1},device:{name:"Device",icon:"laptop",hub:!1}},E0=new Set(["on","home","online","connected","true","up"]);function Lw(n,t){if(!n.entity)return{status:t.has(n.id)?"off":"on",linked:!1};const e=Ge()?.states?.[n.entity];return!e||e.state==="unavailable"||e.state==="unknown"?{status:"unknown",linked:!0}:{status:E0.has(String(e.state).toLowerCase())?"on":"off",linked:!0,since:e.last_changed}}function Qf(n){if(!n)return"";const t=Math.round((Date.now()-new Date(n).getTime())/6e4);return t<1?"just now":t<60?`${t} min ago`:t<1440?`${Math.round(t/60)} h ago`:`${Math.round(t/1440)} d ago`}function Dw(n,t){const e=t.network,i=new Set,s=v("div.netmap.hidden",{role:"dialog","aria-label":"Network"}),o=v("div.nm-scroll"),r=v("div.nm-stage"),l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.classList.add("nm-links"),r.append(l),o.append(r);const u=v("div.nm-title"),c=v("div.nm-sum"),h=v("div.nm-speed");s.append(v("div.nm-head",v("div",u,c),h,v("button.round.nm-close",{"aria-label":"Close the network map",onclick:()=>b()},bt("close",18,2.2))),o),n.append(s);let d=0,f=!1;const m=()=>new Map(e.nodes.map(A=>[A.id,A])),_=A=>e.nodes.filter(R=>(R.parent||"internet")===A);function p(){const A=o.clientWidth||s.clientWidth||800,R=A<600,H=R?Math.max(118,Math.floor((A-24-116)/2)):230,E=R?50:52,x=R?58:64,w=R?54:132,B=A/2,k=[],X=T=>{for(const O of _(T))Fs[O.type]?.hub&&(k.push(O),X(O.id))};X("internet");const q=[];let N=120;const z=new Map([["internet",{x:R?36:B,y:46,r:26}]]);if(R){const M=A-78-12,D=56;N=108;for(const P of k){const J=P.type==="isp"?22:26;z.set(P.id,{x:36,y:N+J,r:J,side:!0}),N+=J*2+14;for(const et of _(P.id).filter(lt=>!Fs[lt.type]?.hub))q.push({n:et,x:78,y:N,w:M,h:48,side:1}),z.set(et.id,{x:78,y:N+24,card:!0,bus:36}),N+=D;N+=18}return{W:A,H:N+20,cx:36,hubs:k,placed:q,pos:z,phone:R}}for(const T of k){const O=_(T.id).filter(Rt=>!Fs[Rt.type]?.hub),M=O.filter((Rt,Y)=>Y%2===0),D=O.filter((Rt,Y)=>Y%2===1),J=Math.max(M.length,D.length,1)*x,et=N+Math.max(J/2,50),lt=T.type==="isp"?26:34;z.set(T.id,{x:B,y:et,r:lt});const yt=(Rt,Y)=>Rt.forEach((Q,Tt)=>{const Vt=et-(Rt.length-1)*x/2+Tt*x-E/2,Ct=Y<0?B-w-H:B+w;q.push({n:Q,x:Ct,y:Vt,w:H,h:E,side:Y}),z.set(Q.id,{x:Y<0?Ct+H:Ct,y:Vt+E/2,card:!0})});yt(M,-1),yt(D,1),N=et+Math.max(J/2,50)+(R?70:74)}return{W:A,H:N+20,cx:B,hubs:k,placed:q,pos:z,phone:R}}function g(){if(!e)return;const A=p(),R=m(),H=new Map(e.nodes.map(M=>[M.id,Lw(M,i)])),E=M=>{let D=R.get(M)?.parent;for(;D&&D!=="internet";){if(H.get(D)?.status==="off")return!1;D=R.get(D)?.parent}return!0},x=M=>{const D=H.get(M);return E(M)?D.status:"lost"},w=e.internet?(()=>{const M=Ge()?.states?.[e.internet];return M?E0.has(String(M.state).toLowerCase())?"on":"off":"unknown"})():"on";r.style.height=`${A.H}px`,l.setAttribute("viewBox",`0 0 ${A.W} ${A.H}`),l.setAttribute("width",A.W),l.setAttribute("height",A.H);const B=[],k=(M,D,P,J)=>{const et=A.pos.get(M),lt=A.pos.get(D);if(!et||!lt)return;let yt;if(lt.card&&lt.bus!=null)yt=`M${et.x},${et.y+(et.r||0)} L${et.x},${lt.y-12} Q${et.x},${lt.y} ${et.x+12},${lt.y} L${lt.x},${lt.y}`;else if(lt.card){const Rt=et.x+Math.sign(lt.x-et.x)*(et.r||0),Y=(Rt+lt.x)/2;yt=`M${Rt},${et.y} C${Y},${et.y} ${Y},${lt.y} ${lt.x},${lt.y}`}else yt=`M${et.x},${et.y+(et.r||0)} L${lt.x},${lt.y-(lt.r||0)}`;B.push(`<path class="nm-wire ${P}" d="${yt}"/><path class="nm-flow ${P}" d="${yt}"/>`)};for(const M of e.nodes)k(M.parent||"internet",M.id,`${x(M.id)}${(M.parent||"internet")==="internet"&&w==="off"?" off":""}${Fs[M.type]?.hub?" trunk":""}`);l.innerHTML=B.join("");for(const M of r.querySelectorAll(".nm-node, .nm-card, .nm-globe"))M.remove();const X=A.pos.get("internet");r.append(v(`div.nm-globe.${w}`,{style:{left:`${X.x}px`,top:`${X.y}px`}},bt("globe",24,2),v("span.nm-glabel",`Internet${e.provider?` · ${e.provider}`:""}`)));for(const M of A.hubs){const D=A.pos.get(M.id),P=H.get(M.id),J=x(M.id);r.append(v(`div.nm-node.${J}${M.type==="isp"?".isp":""}${D.side?".side":""}`,{style:{left:`${D.x}px`,top:`${D.y}px`,"--r":`${D.r}px`},onclick:()=>S(M)},v("span.nm-hub",bt(Fs[M.type].icon,M.type==="isp"?20:26,2)),v("span.nm-hlabel",v("b",M.name),v("small",J==="off"?`Down${P.since?` · ${Qf(P.since)}`:""}`:J==="lost"?"Unreachable":M.model||Fs[M.type].name))))}for(const M of A.placed){const D=H.get(M.n.id),P=x(M.n.id),J=P==="off"?`Not answering${D.since?` · ${Qf(D.since)}`:""}`:P==="lost"?"Unreachable":P==="unknown"?"No data":[M.n.ip,D.linked?"online":"not monitored"].filter(Boolean).join(" · ");r.append(v(`div.nm-card.${P}${M.side<0?".left":".right"}`,{style:{left:`${M.x}px`,top:`${M.y}px`,width:`${M.w}px`,height:`${M.h}px`},onclick:()=>S(M.n)},v("span.nm-ico",bt(P==="off"&&M.n.type==="ap"?"wifiOff":Fs[M.n.type]?.icon||"laptop",17,2)),v("span.nm-txt",v("b",M.n.name),v("small",J)),v("span.nm-dot")))}const q=e.nodes.filter(M=>x(M.id)==="off"),N=e.nodes.filter(M=>x(M.id)==="lost");u.textContent="Network",c.replaceChildren(w==="off"?v("span.bad","No internet"):q.length?v("span.bad",`${q.length} not working · ${q.map(M=>M.name).join(", ")}${N.length?` · ${N.length} unreachable`:""}`):v("span.ok",`All ${e.nodes.length} devices working`));const z=M=>{const D=M&&Ge()?.states?.[M],P=Number(D?.state);return Number.isFinite(P)?Math.round(P):null},T=z(e.download),O=z(e.upload);h.replaceChildren(...T!=null||O!=null?[v("span",bt("arrowDown",14,2.4),`${T??"–"}`),v("span",bt("arrowUp",14,2.4),`${O??"–"}`),v("small","Mbit/s")]:[])}function S(A){A.entity||(i.has(A.id)?i.delete(A.id):i.add(A.id),g())}function L(){e&&(f=!0,s.classList.remove("hidden"),document.documentElement.classList.add("netmap-open"),g(),clearInterval(d),d=setInterval(g,3e3))}function b(){f=!1,s.classList.add("hidden"),document.documentElement.classList.remove("netmap-open"),clearInterval(d)}return window.addEventListener("resize",()=>{f&&g()}),window.addEventListener("keydown",A=>{f&&A.key==="Escape"&&b()}),{open:L,close:b,get isOpen(){return f},available:!!e?.nodes?.length}}const $u="house3d:kiosk",Xu="house3d-kiosk",Iw=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,Uw=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function T0(){try{const t=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=t?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:t,root:i}}catch{return{}}}function tp(n,t){if(!n||n.getElementById(Xu))return!!n;const e=document.createElement("style");return e.id=Xu,e.textContent=t,n.appendChild(e),!0}function ep(n){n?.getElementById(Xu)?.remove()}const Fd=()=>{try{return localStorage.getItem($u)==="1"}catch{return!1}};function A0(){const{main:n,root:t}=T0(),e=tp(n,Iw),i=tp(t,Uw);return e&&i}function C0(){const{main:n,root:t}=T0();ep(n),ep(t)}function Nw(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function Ow(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function Fw(){const n=!Fd();try{n?localStorage.setItem($u,"1"):localStorage.removeItem($u)}catch{}return n?(Nw(),{on:n,ok:A0()}):(C0(),Ow(),{on:n,ok:!0})}function kw(){if(Fd()){let n=0;const t=setInterval(()=>{(A0()||++n>20)&&clearInterval(t)},250)}window.addEventListener("pagehide",C0)}const nn=(n,...t)=>n.replaceChildren(...t.flat(1/0).filter(e=>e!=null&&e!==!1)),Rc="house3d_auto_",Bw=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],Pc=n=>String(Math.abs(n)).padStart(2,"0"),Or=n=>JSON.parse(JSON.stringify(n??null)),Ye=n=>n==null?[]:Array.isArray(n)?n:[n],ts=n=>String(n||"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase());let Ti=null,ka=null;function qu(){return Ti?Promise.resolve(Ti):ka||(ka=(async()=>{const n=Ge(),t=_=>new Promise(p=>{let g=!1;n.connection.subscribeMessage(S=>{g||(g=!0,p(S))},{type:_}).then(S=>setTimeout(()=>S(),1e3)).catch(()=>p({})),setTimeout(()=>{g||(g=!0,p({}))},5e3)}),e=async _=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:_}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([t("trigger_platforms/subscribe"),t("condition_platforms/subscribe"),e("triggers"),e("conditions"),e("services"),e("title")]),u=_=>l[`component.${_}.title`]||ts(_),c={...o,...r,...a},h=(_,p,g)=>{const[S,L]=p.split(".");return c[`component.${S}.${_}.${L}.${g}`]},d=Object.entries(i).map(([_,p])=>({key:_,kind:"smart",group:u(_.split(".")[0]),name:h("triggers",_,"name")||ts(_.split(".")[1]),desc:h("triggers",_,"description")||"",def:p,field:g=>h("triggers",_,`fields.${g}.name`)||ts(g)})),f=Object.entries(s).map(([_,p])=>({key:_,kind:"smart",group:u(_.split(".")[0]),name:h("conditions",_,"name")||ts(_.split(".")[1]),desc:h("conditions",_,"description")||"",def:p,field:g=>h("conditions",_,`fields.${g}.name`)||ts(g)})),m=[];for(const[_,p]of Object.entries(n.services))for(const[g,S]of Object.entries(p)){const L=`${_}.${g}`;m.push({key:L,kind:"service",group:u(_),name:h("services",L,"name")||S.name||ts(g),desc:h("services",L,"description")||S.description||"",def:S,field:b=>h("services",L,`fields.${b}.name`)||S.fields?.[b]?.name||ts(b)})}return Ti={triggers:d,conditions:f,actions:m,domainName:u},Ti})(),ka)}function kd(){const n=Ge(),t=e=>{const i=n.entities?.[e],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(e=>({id:e.entity_id,domain:e.entity_id.split(".")[0],name:e.attributes.friendly_name||e.entity_id,area:t(e.entity_id),dc:e.attributes.device_class||"",unit:e.attributes.unit_of_measurement||""})).sort((e,i)=>(e.area+e.name).localeCompare(i.area+i.name))}const hl=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function R0(n){const t=Ye(n).filter(Boolean);return t.length?e=>t.some(i=>(!i.domain||Ye(i.domain).includes(e.domain))&&(!i.device_class||Ye(i.device_class).includes(e.dc))):()=>!0}function kr(n,t,{multi:e=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=kd().filter(i);let r=e?Ye(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),u=v("div.au-chips"),c=()=>{nn(u,...(e?r:r?[r]:[]).map(d=>v("span.au-chip",hl(o.find(f=>f.id===d))||d,v("button",{"aria-label":"Remove",onclick:()=>{r=e?r.filter(f=>f!==d):null,c(),t(r)}},"×")))),a.hidden=!e&&!!r},h=()=>{const d=a.value.trim().toLowerCase(),f=(d?o.filter(m=>`${m.area} ${m.name} ${m.id}`.toLowerCase().includes(d)):o).slice(0,d?10:6);nn(l,...f.map(m=>v("button.au-opt",{onmousedown:_=>_.preventDefault(),onclick:()=>{r=e?[...new Set([...r,m.id])]:m.id,a.value="",nn(l),c(),t(r)}},v("b",m.name),v("small",m.area||m.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>nn(l),150)),c(),v("div.au-picker",u,a,l)}const Un=(n,t,e)=>{const i=v("div.disp-seg"),s=()=>nn(i,...n.map(([o,r])=>v(`button.pill${t()===o?".on":""}`,{onclick:()=>{e(o),s()}},r)));return s(),i},rs=(n,t,{min:e,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:e,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>t(a.target.value===""?void 0:Number(a.target.value))}),Hs=(n,t,e="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:e,oninput:s=>t(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:e,oninput:s=>t(s.target.value)});function fl(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const t=String(n).trim().startsWith("-"),[e,i,s]=String(n).replace("-","").split(":").map(Number);return(t?-1:1)*((e||0)*3600+(i||0)*60+(s||0))}const zw=n=>`${n<0?"-":""}${Pc(Math.floor(Math.abs(n)/3600))}:${Pc(Math.floor(Math.abs(n)%3600/60))}:${Pc(Math.abs(n)%60)}`;function br(n,t,{signed:e=!1}={}){const i=fl(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>t(zw((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",e?Un([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,rs(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),rs(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),rs(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function Fr(n,t,e=3){const i=v("textarea.rt-input.au-text.au-json",{rows:e,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){t(void 0),i.classList.remove("bad");return}try{t(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function pl(n,t,e){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",rs(t(),e,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return Un([[!0,"Yes"],[!1,"No"]],()=>!!t(),e);case"text":case"state":case"theme":case"conversation_agent":return Hs(t(),e,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(t()||"").slice(0,8),oninput:r=>e(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:t()||"",oninput:r=>e(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(t()||"").replace(" ","T").slice(0,16),oninput:r=>e(`${r.target.value.replace("T"," ")}:00`)});case"duration":return br(t(),e,{signed:o.mode==="offset"});case"select":{const r=Ye(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,ts(a)]);if(o.multiple){const a=()=>Ye(t()),l=v("div.disp-seg"),u=()=>nn(l,...r.map(([c,h])=>v(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const d=a();e(d.includes(c)?d.filter(f=>f!==c):[...d,c]),u()}},h)));return u(),l}return r.length<=8?Un(r,t,e):v("select.rt-input",{onchange:a=>e(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:t()===a},l)))}case"automation_behavior":return o.mode==="condition"?Un([["any","Any one of them"],["all","All of them"]],()=>t()||"any",e):Un([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>t()||"each",e);case"entity":return kr(t(),e,{multi:!!o.multiple,filter:R0(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Ye(t()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const u=l.target.value;e([1,3,5].map(c=>parseInt(u.slice(c,c+2),16)))}})}case"color_temp":return v("div.au-line",rs(t(),e,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Ye(o.unit_of_measurement),a=t()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return t()||e(a),v("div.au-line",Un([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,e({...a})}),rs(a.value?.number,l=>{a.value={...a.value,number:l},e({...a})},{width:90}),r.length>1?Un(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},e({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return Fr(t(),e)}}function Hw(n,t,e){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",e(r),a.required?null:v("small"," optional")),pl(a.selector,()=>t[r],l=>{l===void 0||l===""?delete t[r]:t[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,u]of Object.entries(a.fields))s.push([l,u]);continue}a.required||t[r]!==void 0?(t[r]===void 0&&a.default!==void 0&&(t[r]=Or(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>t[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},bt("sliders",13),`More options (${s.length})`);for(const[l,u]of s)r.append(o(l,u));i.append(a,r)}return i}const P0=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],L0=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],D0=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],Gw={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function Vw(n,t){const e=n==="trigger"?Ti.triggers:n==="condition"?Ti.conditions:Ti.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?P0:n==="condition"?L0:D0).map(p=>({...p,group:i,kind:"classic"})),...e],r=Gw[n].map(p=>o.find(g=>g.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,g)=>p===i?-1:g===i?1:p.localeCompare(g));let l=null;const u=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=v("div.au-groups"),h=v("div.au-cat");let d=null;const f=p=>{d.remove(),t(p)},m=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),_=()=>{const p=u.value.trim().toLowerCase();nn(c,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,_()}},"Popular"),a.map(S=>v(`button.pill${l===S?".on":""}`,{onclick:()=>{l=S,u.value="",_()}},S)));const g=p?o.filter(S=>`${S.name} ${S.desc} ${S.group} ${S.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(S=>S.group===l):r;nn(h,g.length?g.map(m):v("div.au-note","Nothing found"))};u.addEventListener("input",_),d=v("div.au-overlay",{onclick:p=>{p.target===d&&d.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>d.remove()},bt("close",15))),u,c,h)),_(),document.body.append(d),u.focus()}function Ww(n,t){if(t.kind==="classic")return t.make();const e={};for(const[s,o]of Object.entries(t.def.fields||{}))o.required&&o.default!==void 0&&(e[s]=Or(o.default));if(n==="action"){const s={action:t.key};return t.def.target&&(s.target={entity_id:[]}),Object.keys(e).length&&(s.data=e),s}const i={[n]:t.key};return t.def.target&&(i.target={entity_id:[]}),i.options=e,i}function $w(n,t){if(n==="action"){const o=t.action||t.service;if(o){const l=Ti.actions.find(u=>u.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in t)||(t.condition?"condition":"");return{title:D0.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const e=t[n]||t.platform,i=(n==="trigger"?Ti.triggers:Ti.conditions).find(o=>o.key===e);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&e==="state"&&Ye(t.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?P0:L0).find(o=>o.key===e)?.name||ts(e),sub:"Classic",classic:e}}const Ba=new WeakSet,Xw=n=>{const t=Ye(n.target?.entity_id??n.entity_id);if(!t.length)return"";const e=Ge()?.states||{},i=s=>e[s]?.attributes?.friendly_name||s;return t.length===1?i(t[0]):`${i(t[0])} +${t.length-1}`};function Si(n,t){const e=v("div.au-steps"),i=(o,r)=>{const a=$w(n,o),l=o.enabled===!1,u=Ba.has(o),c=Xw(o),h=()=>{u?Ba.delete(o):Ba.add(o),s()};return v(`div.au-step${l?".off":""}${u?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:u?"Open":"Fold",onclick:h},bt(u?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{t.splice(r-1,0,t.splice(r,1)[0]),s()}},bt("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},bt(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{t.splice(r+1,0,Or(o)),s()}},bt("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{t.splice(r,1),s(),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},bt("close",13)))),u?null:I0(n,o,a))};function s(){nn(e,t.map(i),v("button.pill.au-add",{onclick:async()=>{await qu(),Vw(n,o=>{t.forEach(a=>Ba.add(a));const r=Ww(n,o);t.push(r),s(),requestAnimationFrame(()=>e.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},bt("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),e}function qw(n,t){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),kr(Ye(n.target.entity_id),e=>{n.target.entity_id=e},{multi:!0,filter:R0(t?.entity),placeholder:"Add devices… (search by room or name)"}))}const ml=(n,t)=>{if(t){for(const e of Object.keys(n))delete n[e];Object.assign(n,t)}};function I0(n,t,e){if(e.it){const i=n==="action"?t.data||={}:t.options||={};return v("div.au-fields",e.it.def.target?qw(t,e.it.def.target):null,Hw(e.it.def.fields,i,e.it.field))}if(n==="trigger")switch(e.classic){case"time":return v("div.au-field",v("label","At"),pl({time:{}},()=>t.at,i=>{t.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),Un([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>t.hours==="/1"?"hour":t.minutes,i=>{i==="hour"?(t.hours="/1",t.minutes=0):(delete t.hours,t.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),kr(Ye(t.entity_id),i=>{t.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),Hs(t.from,i=>{i?t.from=i:delete t.from},"any"),v("span","To"),Hs(t.to,i=>{i?t.to=i:delete t.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),br(t.for,i=>{fl(i)?t.for=i:delete t.for})));case"numeric_state":return U0(t);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),Hs(Ye(t.command).join(`
`),i=>{t.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return Un([["start","Starts"],["shutdown","Shuts down"]],()=>t.event,i=>{t.event=i});case"template":return v("div.au-field",v("label","Template"),Hs(t.value_template,i=>{t.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return Fr(t,i=>ml(t,i),4)}if(n==="condition"||e.block==="condition")return Yw(t);switch(e.block){case"delay":return v("div.au-field",v("label","Wait for"),br(t.delay,i=>{t.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),Si("trigger",t.wait_for_trigger=Ye(t.wait_for_trigger)),v("div.au-field",v("label","Give up after"),br(t.timeout,i=>{fl(i)?t.timeout=i:delete t.timeout})),v("div.au-field",v("label","If it gives up"),Un([[!0,"Carry on"],[!1,"Stop"]],()=>t.continue_on_timeout!==!1,i=>{t.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),Si("condition",t.if=Ye(t.if)),v("div.au-sub","Then"),Si("action",t.then=Ye(t.then)),v("div.au-sub","Else (optional)"),Si("action",t.else=Ye(t.else)));case"repeat":{const i=t.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>nn(o,s()==="count"?v("div.au-line",v("span","Times"),rs(i.count,a=>{i.count=a||1},{min:1,width:70})):Si("condition",i[s()]=Ye(i[s()])));return r(),v("div.au-fields",Un([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),Si("action",i.sequence=Ye(i.sequence)))}case"parallel":return Si("action",t.parallel=Ye(t.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),Hs(t.stop,i=>{t.stop=i}));default:return Fr(t,i=>ml(t,i),4)}}function U0(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),kr(Ye(n.entity_id),t=>{n.entity_id=t},{multi:!0,filter:t=>["sensor","number","input_number","climate"].includes(t.domain)})),v("div.au-line",v("span","Above"),rs(n.above,t=>{t===void 0?delete n.above:n.above=t}),v("span","Below"),rs(n.below,t=>{t===void 0?delete n.below:n.below=t})))}function Yw(n){const t=n.condition;if(t==="state"&&Ye(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(t==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),kr(Ye(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),Un([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),br(n.for,i=>{fl(i)?n.for=i:delete n.for})));if(t==="numeric_state")return U0(n);if(t==="time"){const i=()=>Ye(n.weekday),s=v("div.disp-seg"),o=()=>nn(s,...Bw.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(u=>u!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),pl({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),pl({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(t==="and"||t==="or"||t==="not")return Si("condition",n.conditions=Ye(n.conditions));if(t==="template")return v("div.au-field",v("label","Template"),Hs(n.value_template,i=>{n.value_template=i},"",!0));if(t==="sun")return v("div.au-line",v("span","After"),Un([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),Un([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const e=Ti.conditions.find(i=>i.key===t);return e?I0("condition",n,{it:e}):Fr(n,i=>ml(n,i),4)}function Kw(){const n=kd(),t=n.filter(l=>l.domain==="light"),e=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(Ge()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=t.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=e&&(t.find(l=>l.area&&l.area===e.area)||t[0]);return[t[0]&&{title:`Tell me when ${hl(t[0])} turns on`,cfg:{alias:`${t[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[t[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${hl(t[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${e.area||e.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[e.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},t.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}}]}},t.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const N0=()=>Object.keys(Ge()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function Zw(n){const t=Ge(),e=N0();if(!e)throw new Error("no-ai");const i=kd().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${hl(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(t.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await t.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:e},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function Jw(n,t){const e=Ge();if(!e?.callApi||!e.user?.is_admin){nn(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}qu();function i(){nn(t.headSlot);const o=Object.values(e.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(Rc)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(Rc)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),u=v("button.pill.primary",{onclick:()=>h()},bt("sparkles",14),"Make it"),c=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){t.toast("Write your idea first");return}if(!N0()){nn(c,bt("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}u.disabled=!0,nn(c,bt("spinner",14),v("span","Thinking…"));try{const m=await Zw(f);nn(c),t.toast("Here is a draft: check it, then Save"),s(m,null)}catch(m){nn(c,bt("alert",14),v("span",`The AI could not make it: ${m?.message||m}. Try saying it differently, or build it below.`))}finally{u.disabled=!1}}const d=(f,m)=>{const _=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",bt("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",_?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{e.callService("automation","trigger",{entity_id:f.entity_id}),t.toast("Running")}},bt("play",15)),v(`button.round${_?".on":""}`,{title:_?"Turn off":"Turn on",onclick:async()=>{await e.callService("automation",_?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},bt("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await e.callApi("GET",`config/automation/config/${p}`),p)}catch{t.toast("This one is in YAML: edit it in Home Assistant")}}},bt("pencil",15)):null,m?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await e.callApi("DELETE",`config/automation/config/${p}`),t.toast("Deleted"),setTimeout(i,600))}},bt("trash",15)):null)};nn(n,v("div.au-ai",l,v("div.au-ai-row",u,v("button.pill",{onclick:()=>s(null,null)},bt("plus",14),"Build step by step"))),c,v("div.field-label",v("span","Ideas")),v("div.au-ideas",Kw().map(f=>v("button.au-idea-btn",{onclick:()=>s(Or(f.cfg),null)},bt("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>d(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>d(f,!1))):null)}async function s(o,r){nn(n,v("div.au-note",bt("spinner",14)," Loading Home Assistant’s triggers and actions…")),await qu();const a=o?Or(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Ye(a.triggers??a.trigger),delete a.trigger,a.conditions=Ye(a.conditions??a.condition),delete a.condition,a.actions=Ye(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),u=v("div.au-editor");let c=!1;const h=()=>{if(c){nn(u,Fr(a,L=>ml(a,L),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),m=v("div.field-label.au-sec",v("span","2 · And if (optional)")),_=v("div.field-label.au-sec",v("span","3 · Then do")),p=L=>L.scrollIntoView({block:"start",behavior:"smooth"}),g=v("div.au-jump"),S=()=>nn(g,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(m)},"And if"),v("button.pill",{onclick:()=>p(_)},"Then do"));S(),u.addEventListener("au-changed",S),nn(u,g,f,Si("trigger",a.triggers),m,Si("condition",a.conditions),_,Si("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),Un([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,L=>{a.mode=L}))};async function d(){if(!String(a.alias||"").trim()){t.toast("Give it a name"),l.focus();return}if(!a.triggers.length){t.toast("Add at least one trigger (When)");return}if(!a.actions.length){t.toast("Add at least one action (Then do)");return}const f=await e.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),m=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(m){t.toast(`Check “${m==="triggers"?"When":m==="conditions"?"And if":"Then do"}”: ${f[m].error}`);return}const _=r||`${Rc}${Date.now().toString(36)}`;try{await e.callApi("POST",`config/automation/config/${_}`,{...a,id:_,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),t.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){t.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}nn(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),Un([[!1,"Simple"],[!0,"JSON"]],()=>c,f=>{c=f,h()})),u,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:d},bt("check",15),"Save"))),nn(t.headSlot,v("button.pill.primary.rt-save-top",{onclick:d},bt("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&u.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const Lc=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),jw=["sun","moon","bed","sofa","film","utensils","door","sparkles"],Yu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],Qw=[-60,-30,-15,0,15,30,60],tE=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function O0(n){if(!n||n.kind==="none")return"Button only";const t=!n.days||n.days.length===7?"every day":Yu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${t}`;const e=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${e} · ${t}`}function eE(n,t){const e={};for(const[i,s]of Object.entries(n)){const o=t.lightCfg.get(i),r=o&&Nn(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?e[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?e[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:e[r]={state:s.on?"on":"off"}}return e}function nE(n){if(!n||n.kind==="none")return null;const t=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,e=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:t(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[e],conditions:i}}async function np(n,t,{remove:e=!1}={}){const i=Ge();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(e)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=eE(n.lights,t);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=nE(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${O0(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function ip(){return structuredClone(await xp()||await id())}function iE(n,t,e,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=e.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const u=v("div.disp-seg.rt-tabs"),c=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([L,b])=>v(`button.pill${l===L?".on":""}`,{onclick:()=>{l=L,c(),h()}},b))),h=()=>l==="autos"?Jw(s,{toast:e.toast,headSlot:r}):p(),d=[a,u,s],f=n.lights.filter(L=>!L.dumb&&!(L.plate&&!Nn(L))),m=new Map(n.rooms.map(L=>[L.id,L.name])),_=new Map;for(const L of f)_.has(L.room)||_.set(L.room,[]),_.get(L.room).push(L);function p(){r.replaceChildren();const L=n.scenes;Lc(s,v("button.pill.primary.rt-new",{onclick:()=>{g(null)}},bt("plus",15),"New scene"),L.length?v("div.rt-list",L.map(b=>v("div.rt-row",v("span.rt-ic",bt(b.icon,18)),v("div.rt-txt",v("b",b.name),v("small",b.routine?O0(b.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{t.applyScene(b.id),e.toast(`${b.name} on`)}},bt("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>g(b)},bt("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>S(b)},bt("trash",15))))):null,v("div.sheet-note",bt("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function g(L){const b=L?structuredClone({...L,routine:L.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},A=b.routine.when;A.days||=Yu.map(([O])=>O),A.at||="22:30",A.offset??=0;const R=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:b.name,oninput:O=>{b.name=O.target.value}}),H=v("div.disp-seg"),E=()=>H.replaceChildren(...jw.map(O=>v(`button.pill.rt-icon${b.icon===O?".on":""}`,{onclick:()=>{b.icon=O,E()}},bt(O,16)))),x=v("div.rt-devices"),w=()=>x.replaceChildren(...[..._].map(([O,M])=>v("div.rt-room",v("div.rt-room-head",v("b",m.get(O)||O),v("button.pill",{onclick:()=>{for(const D of M)b.lights[D.id]={on:!0,...D.capabilities.includes("brightness")?{brightness:1}:{}};w()}},"All on"),v("button.pill",{onclick:()=>{for(const D of M)b.lights[D.id]={on:!1};w()}},"All off"),v("button.pill",{onclick:()=>{for(const D of M)delete b.lights[D.id];w()}},"Not in scene")),M.map(D=>{const P=b.lights[D.id],J=P?P.on?"on":"off":"skip",et=yt=>{yt==="skip"?delete b.lights[D.id]:yt==="off"?b.lights[D.id]={on:!1}:b.lights[D.id]={on:!0,...D.capabilities.includes("brightness")?{brightness:P?.brightness??1}:{}},w()},lt=J==="on"&&D.capabilities.includes("brightness")?gr({min:5,max:100,step:1,value:Math.round((P.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:yt=>{b.lights[D.id].brightness=yt/100}}).el:null;return v(`div.rt-dev${J!=="skip"?".picked":""}`,{"data-id":D.id},v("div.rt-dev-top",v("span.rt-dev-ic",bt(D.type,15)),v("span.rt-dev-name",D.name,Nn(D)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([yt,Rt])=>v(`button.pill${J===yt?".on":""}`,{onclick:()=>et(yt)},Rt)))),lt)})))),B=v("div.disp-seg"),k=v("div.rt-when"),X=()=>{B.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([M,D])=>v(`button.pill${A.kind===M?".on":""}`,{onclick:()=>{A.kind=M,X()}},D)));const O=v("div.disp-seg",Yu.map(([M,D])=>v(`button.pill${A.days.includes(M)?".on":""}`,{onclick:()=>{A.days=A.days.includes(M)?A.days.filter(P=>P!==M):[...A.days,M],A.days.length||(A.days=[M]),X()}},D)));Lc(k,A.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:A.at,oninput:M=>{A.at=M.target.value||"22:30"}}):null,A.kind==="sunset"||A.kind==="sunrise"?v("div.disp-seg",Qw.map(M=>v(`button.pill${A.offset===M?".on":""}`,{onclick:()=>{A.offset=M,X()}},M===0?"On time":`${M>0?"+":"−"}${Math.abs(M)} min`))):null,A.kind!=="none"?v("div.field-label",v("span","Days")):null,A.kind!=="none"?O:null)},q=new Set(f.map(O=>O.id)),N=t.on(O=>{if(!x.isConnected){N();return}if(O.type!=="light"||!q.has(O.id))return;const M=f.find(J=>J.id===O.id),D=t.state.lights[O.id];b.lights[O.id]=D.on?{on:!0,...M.capabilities.includes("brightness")&&D.brightness!=null?{brightness:D.brightness}:{}}:{on:!1},w();const P=x.querySelector(`[data-id="${CSS.escape(O.id)}"]`);P&&(P.scrollIntoView({block:"nearest",behavior:"smooth"}),P.classList.add("flash"),setTimeout(()=>P.classList.remove("flash"),900))}),z=v("button.pill.primary",{onclick:()=>T()},bt("check",15),"Save");async function T(){if(!b.name.trim()){e.toast("Give the scene a name"),R.focus();return}if(!Object.keys(b.lights).length){e.toast("Pick at least one light (On or Off)");return}z.disabled=!0;try{const O=await ip();O.scenes||=[],b.name=b.name.trim(),b.id||=`${tE(b.name)}_${Math.random().toString(36).slice(2,6)}`;const M={id:b.id,name:b.name,icon:b.icon,lights:b.lights,routine:{when:{...A}}};A.kind==="none"&&(M.routine.when={kind:"none"});const D=O.scenes.findIndex(J=>J.id===b.id);D>=0?O.scenes[D]={...O.scenes[D],...M}:O.scenes.push(M);const P=await np(M,t);await Hc(O),e.toast(P.skipped?"Saved in House 3D (Home Assistant automations need an admin)":P.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${P.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(O){z.disabled=!1,e.toast(`Could not save: ${O?.message||O}`)}}Lc(s,v("div.field-label",v("span","Name")),R,v("div.field-label",v("span","Icon")),H,v("div.field-label",v("span","Lights")),v("div.rt-tip",bt("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{b.lights={};for(const O of f){const M=t.state.lights[O.id];M?.on&&(b.lights[O.id]={on:!0,...O.capabilities.includes("brightness")&&M.brightness!=null?{brightness:M.brightness}:{}})}w(),e.toast(Object.keys(b.lights).length?`${Object.keys(b.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const O of f)b.lights[O.id]={on:!1};w()}},"Everything off"),v("button.pill",{onclick:()=>{b.lights={},w()}},"Clear")),x,v("div.field-label",v("span","When")),B,k,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),z)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>T()},bt("check",15),"Save")),E(),w(),X(),R.focus()}async function S(L){if(confirm(`Delete “${L.name}”? Its Home Assistant scene and automation go too.`))try{const b=await ip();b.scenes=(b.scenes||[]).filter(A=>A.id!==L.id),await np(L,t,{remove:!0}),await Hc(b),e.toast(`${L.name} deleted`),setTimeout(()=>location.reload(),700)}catch(b){e.toast(`Could not delete: ${b?.message||b}`)}}return c(),h(),{nodes:d,update(){}}}const Ku={none:"",good:"Good",fair:"Fair",poor:"Poor",bad:"Bad"},Bs=(n,t)=>Number.isFinite(t?.value)?t.value:n.link?.id?null:t?.on?1480:620,Zu=n=>`${Math.round(n).toLocaleString("en-US")} ppm`,Dc={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},sE={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},oE={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},sp=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],rE="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",op="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",aE="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",ur=new Wt("#17274f"),lE=["curtain","shutter","car","evCharger","bike"],cE=n=>!n.device&&!n.plate&&!lE.includes(n.type),zs=new Wt,Ic=n=>`#${n.getHexString()}`;function za(n,t){if(n.type==="bike"||n.type==="car")return t.on?"Charging":"Not charging";if(n.type==="evCharger")return t.on?"Charging":"Idle";if(n.cover)return t.on?n.capabilities.includes("brightness")?`Open ${Math.round(t.brightness*100)}%`:"Open":"Closed";if(n.type==="leak")return t.on?"Water detected":"Dry";if(n.type==="gas")return t.on?"Gas detected":"Clear";if(n.type==="co2"){const e=Bs(n,t);return e!=null?`${Zu(e)} · ${Ku[Nr(e)]} air`:"No reading"}if(n.type==="valve")return t.on?"Open":"Closed";if(n.type==="siren")return t.on?"Sounding":"Silent";if(!t.on)return"Off";if(n.type==="ceilingFan"){const e=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return e&&i?"On · light and fan":e?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(t.brightness*100)}%`:"On"}function uE(n,t){const e=Gn((n-t.min)/(t.max-t.min),0,1);return zs.set("#1c4fc0").lerp(new Wt("#8a3d12"),e).clone()}function dE(n,t,e,{onFocus:i,onMenu:s,onSunMode:o=null}){ur.set(Wu().mood);const{state:r}=e,a={room:"all",sheet:null,level:t.levels[0].id};let l=null;const u=new Map(t.rooms.map(y=>[y.id,y.name])),c=t.lights.filter(y=>!y.plate&&!y.dumb&&!y.device);let h=new Map,d=new Map;const f=[];function m(y,F){const G=y.members.filter($=>e.lightCfg.get($)?.critical);if(!G.length){g.toggle(y,F);return}for(const $ of y.members)G.includes($)||e.setLight($,{on:F});Re(`${y.name}: left ${G.map($=>e.lightCfg.get($).name).join(", ")} as it is (critical)`)}let _=0;const p=y=>(y?.link?.id||"").startsWith("media_player.");let g=null,S=new Map;const L=new Map(t.rooms.map(y=>[y.id,y.level])),b=t.levels.length>1,A=v("canvas",{tabindex:-1}),R=v("div.tooltip"),H=v("div.home-sub"),E=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:de},bt("power",21,2.2)),x=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(x)},bt("settings",17)),w=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(w,"scan")},bt("camera",17)),B=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(B,"kiosk")},bt(Fd()?"minimize":"maximize",17));let k=null;const X=v("button.round",{title:"Network map","aria-label":"Network map",hidden:!t.network,onclick:()=>{k?.open()}},bt("network",17)),q=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>yn({kind:"routines",tab:"autos"})},bt("wand",17)),N={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},z=v("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function T(y){const[F,G]=N[y]||N.auto;z.title=G,z.dataset.mode=y,z.replaceChildren(bt(F,17))}T("auto");const O=v("div.alarms",{hidden:!0,role:"alert"});let M="";const D=y=>u.get(y.room)||"";function P(y,F){const G=t.lights.filter(st=>st.type==="valve"&&st.medium==="gas"==(F==="gas")),$=G.filter(st=>st.room===y.room);return $.length?$:G}function J(){const y=[];for(const $ of t.lights){if(!$.safety||$.type==="valve")continue;const st=r.lights[$.id];st?.on&&($.type==="co2"&&(Bs($,st)??0)<u0||y.push($))}const F=y.map($=>$.id).join("|")+"#"+t.lights.filter($=>$.type==="valve").map($=>r.lights[$.id].on?1:0).join("")+"#"+y.map($=>Math.round(Bs($,r.lights[$.id])||0)).join(",");if(F===M)return;y.some($=>!M.split("#")[0].split("|").includes($.id)),M=F,O.hidden=!y.length,document.documentElement.classList.toggle("alarming",y.length>0);const G=($,st)=>{const ct=P($,st);if(!ct.length)return v("span.al-note",`No ${st} valve on the plan`);const at=ct.filter(dt=>r.lights[dt.id].on);return at.length?v("button.al-act",{onclick:()=>{for(const dt of at)e.setLight(dt.id,{on:!1}),l?.highlight(dt.id,4)}},bt("valve",15,2.2),`Close ${st} valve`):v("span.al-done",bt("ok",14,2.4),`${st==="gas"?"Gas":"Water"} valve closed`)};O.replaceChildren(...y.map($=>{const st=r.lights[$.id],ct=Nn($)?"":" (test)",[at,dt,ft]=$.type==="leak"?["leak",`Water leak · ${D($)}${ct}`,G($,"water")]:$.type==="gas"?["gas",`Gas leak · ${D($)}${ct}`,G($,"gas")]:$.type==="co2"?["co2",`CO₂ ${Zu(Bs($,st))} · ${Ku[Nr(Bs($,st))]} air · ${D($)}${ct}`,v("span.al-note","Open a window")]:["siren",`${$.name} sounding${ct}`,v("button.al-act",{onclick:()=>{e.setLight($.id,{on:!1})}},"Stop")];return v(`div.al-item.al-${$.type}`,v("button.al-what",{onclick:()=>{Kt($.room),l?.highlight($.id,5)}},v("span.al-icon",bt(at,17,2.2)),v("b",dt)),ft)}))}const et=v("div.weather",{hidden:!0}),lt={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},yt={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},Rt=["N","NE","E","SE","S","SW","W","NW"],Y=(y,F=0)=>Number.isFinite(Number(y))?Number(y).toFixed(F):null;function Q(y){if(!y||t.showWeather===!1){et.hidden=!0;return}et.hidden=!1;const F=Y(y.temperature),G=Y(y.windSpeed),$=Number.isFinite(Number(y.windBearing))?Rt[Math.round(Number(y.windBearing)/45)%8]:"",st=bt("wxArrow",12,2.2);$&&(st.style.transform=`rotate(${(Number(y.windBearing)+180)%360}deg)`);const ct=(t.city||y.city||"").trim(),at=[ct?v("span.wx-city",{title:"City"},bt("pin",13),ct):null,v("span.wx-now",bt(lt[y.condition]||"wxCloud",17),v("b",F!=null?`${F}°`:"–"),v("span.wx-cond",yt[y.condition]||y.condition)),G!=null?v("span.wx-item",{title:"Wind"},bt("wind",14),`${G} ${y.windUnit}`,$?v("span.wx-dir",st,$):null):null,Y(y.humidity)!=null?v("span.wx-item",{title:"Humidity"},bt("dry",14),`${Y(y.humidity)}%`):null].filter(Boolean);et.replaceChildren(...at),et.classList.toggle("stale",!!y.stale),et.title=y.stale?`Weather service not answering. Last reading ${new Date(y.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:y.name?`Weather: ${y.name}`:"Weather"}const Tt=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(Tt,"layout")},bt("split",17)),Vt=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(Vt,"agent")},bt("sparkles",13,2.2),v("span","AI")),Ct=v("div.scenes"),re=v("div.groups");re.style.display="none";const pe=v("div.rooms"),ae=v("span.title"),ge=v("div.grid"),Se=v("section.panel",Ct,re,pe,v("div.list-head",ae,v("button.pill",{onclick:()=>se(!0)},"All on"),v("button.pill",{onclick:()=>se(!1)},"All off")),v("div.devices",ge));t.hideRoomList&&Se.classList.add("no-list");const _e=v("section.sheet.hidden");_e.inert=!0;const Ie=v("div.panel-toast");function Re(y,F=null){Ie.replaceChildren(...F?[v("span.toast-ai",bt("sparkles",13,2.2),F),v("span",y)]:[y]),Ie.classList.toggle("ai",!!F),Ie.classList.add("show"),clearTimeout(Ie.timer),Ie.timer=setTimeout(()=>Ie.classList.remove("show"),3200)}const Ze=v("div.confirm.hidden"),ve=v("div.ring.hidden"),Je=new Map,nt=v("div.floors",{role:"group","aria-label":"Floors",hidden:!b},t.levels.map(y=>{const F=v("span.count.zero","0"),G=v("button.floor",{"aria-label":y.name,onclick:()=>{zt(y.id)}},v("span",y.name),F);return Je.set(y.id,{b:G,count:F}),G})),sn=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},bt("fit",15,2)),Le=v("div.card-clip",v("div.stage",A,nt,sn),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>gt()},bt("home",17)),v("div",v("div.home-name",t.name),H)),Vt,B,Tt,w,z,X,q,x,E),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),et,O,R,Se,_e,Ie,Ze,ve),W=v("div.card.booting",v("div.notch"),Le);n.replaceChildren(W),k=t.network?Dw(Le,t):null;const C=new Map;for(const y of t.scenes){const F=v("button.scene",{onclick:()=>{e.applyScene(y.id)}},bt(y.icon,19),y.name);C.set(y.id,F),Ct.append(F)}Ct.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{yn({kind:"routines"})}},bt("plus",19),"New"));const rt="house3d:room",ut=120*1e3,mt=()=>{try{return localStorage.getItem(rt)||null}catch{return null}},Et=y=>{try{y?localStorage.setItem(rt,y):localStorage.removeItem(rt)}catch{}};let It=Date.now();for(const y of["pointerdown","keydown","wheel"])n.addEventListener(y,()=>{It=Date.now()},{capture:!0,passive:!0});function gt(){a.sheet&&ri(),a.room!=="all"&&Kt("all"),l?.resetView()}function vt(){const y=mt();y&&Ut.has(y)&&a.room!==y&&Kt(y)}setInterval(()=>{!a.sheet&&mt()&&Date.now()-It>ut&&vt()},15e3);const Ut=new Map;for(const y of[{id:"all",name:"All"},...t.rooms.filter(F=>!F.hidden&&F.active!==!1)]){const F=v("span.count.zero","0"),G=v("button.room",{onclick:()=>{Kt(y.id)}},y.name,F);Ut.set(y.id,{b:G,count:F}),pe.append(G)}function Kt(y){y!=="all"&&!Ut.has(y)||(a.room===y&&(y="all"),a.room=y,rn(),I(),Ut.get(y).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(y==="all"?null:{kind:"room",id:y}))}function zt(y){a.room!=="all"&&L.get(a.room)!==y&&(a.room="all",rn()),l?.setLevel(y),Lt(y)}function Lt(y){a.level!==y&&(a.level=y,b&&a.room==="all"&&rn(),I())}function ee(y){return a.room==="all"||y.room===a.room}function se(y){if(a.room==="all"){e.setAllLights(y);return}for(const F of c)F.room===a.room&&!F.critical&&e.setLight(F.id,{on:y})}function de(){if(c.some(F=>r.lights[F.id].on)||Object.values(r.acs).some(F=>F.on)){e.setAllLights(!1);for(const F of Object.keys(r.acs))e.acCfg.get(F).critical||e.setAC(F,{on:!1})}else e.setAllLights(!0)}const tt=new Map;function Nt(y){const F=y.capabilities.includes("brightness"),G=()=>y.capabilities.length>0||p(y)||h.has(y.id),$=v("div.tile-sub"),st=$n?null:v("button.tile-more",{"aria-label":`${y.name} settings`,onclick:ft=>{ft.stopPropagation(),yn({kind:"light",id:y.id})}},bt("sliders",15)),ct=v(`div.tile${F?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":y.name},v("div.bubble",bt(y.plate||y.device||y.capabilities.length?y.type:"plug",19)),v("div.tile-text",v("div.tile-name",y.name),$),y.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},bt("lock",14,2.2)):null,st,v("div.tile-level"));let at=null;ct.addEventListener("pointerdown",ft=>{if(ft.target.closest(".tile-more")||ft.button!==0)return;ct.setPointerCapture(ft.pointerId);const Pt=r.lights[y.id];at={x:ft.clientX,y:ft.clientY,start:Pt.on?Pt.brightness:0,moved:!1,step:null},ct.classList.add("pressed"),$n&&G()&&(at.hold=setTimeout(()=>{!at||at.moved||(at=null,ct.classList.remove("pressed"),yn({kind:"light",id:y.id}))},420))}),ct.addEventListener("pointermove",ft=>{if(!at)return;const Pt=ft.clientX-at.x;if(Math.hypot(Pt,ft.clientY-at.y)>8&&clearTimeout(at.hold),!at.moved&&F&&Math.abs(Pt)>6&&Math.abs(Pt)>Math.abs(ft.clientY-at.y)&&(at.moved=!0,ct.classList.add("dragging")),at.moved){const St=Gn(at.start+Pt/ct.clientWidth,0,1),xt=Math.round(St*20);xt!==at.step&&(at.step,at.step=xt),e.setLight(y.id,St<.04?{on:!1}:{on:!0,brightness:St})}});const dt=ft=>{if(!at)return;const Pt=!at.moved&&ft.type==="pointerup";clearTimeout(at.hold),at=null,ct.classList.remove("pressed","dragging"),Pt&&Zt(y.id)};return ct.addEventListener("pointerup",dt),ct.addEventListener("pointercancel",dt),ct.addEventListener("keydown",ft=>{(ft.key===" "||ft.key==="Enter")&&(ft.preventDefault(),Zt(y.id))}),{el:ct,cfg:y,kind:"light",update(){const ft=r.lights[y.id];ct.classList.toggle("on",ft.on),ct.style.setProperty("--c",Ic(Ja(ft,zs))),ct.style.setProperty("--level",ft.on?String(ft.brightness):"0");const Pt=d.get(y.id),St=Pt?`${za(y,ft)} · off in ${c0(Pt.left)}`:za(y,ft);$.textContent=a.room==="all"&&!$n?`${St} · ${u.get(y.room)}`:St,ct.classList.toggle("timing",!!Pt),st&&(st.hidden=!G())}}}function pt(y){const F=v("div.tile-sub"),G=v("div.value"),$=v("div.bubble"),st=dt=>ft=>{ft.stopPropagation();const Pt=r.acs[y.id];e.setAC(y.id,{on:!0,target:Pt.target+dt})},ct=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":y.name,onclick:()=>yn({kind:"ac",id:y.id})},$,v("div.tile-text",v("div.tile-name",y.name),F),y.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},bt("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:st(-1)},bt("minus",15,2.2)),G,v("button",{"aria-label":"Warmer",onclick:st(1)},bt("plus",15,2.2))),v("button.mini-power",{"aria-label":`${y.name} power`,onclick:dt=>{dt.stopPropagation();const ft=!r.acs[y.id].on;vn(y,ft,()=>{e.setAC(y.id,{on:ft})})}},bt("power",16,2.2)));ct.addEventListener("keydown",dt=>{dt.key==="Enter"&&yn({kind:"ac",id:y.id})});let at=null;return{el:ct,cfg:y,kind:"ac",update(){const dt=r.acs[y.id];ct.classList.toggle("on",dt.on),ct.classList.toggle("idle",dt.on&&dt.idle),ct.style.setProperty("--c",Hn[dt.mode]),at!==dt.mode&&($.replaceChildren(bt(y.type==="thermostat"?"thermo":dt.mode,19)),at=dt.mode),G.textContent=`${dt.target}°`,F.textContent=`${dt.on?dt.idle?"Idle":Dc[dt.mode]:"Off"} · Room ${dt.roomTemp.toFixed($n?0:1)}°`}}}for(const y of t.acs)tt.set(y.id,pt(y));const Ot=new Set(t.lights.filter(y=>Nn(y)).map(y=>y.id)),$t=new Set(t.lights.filter(y=>y.plate).map(y=>y.id)),_t=y=>y.plate?Ot.has(y.id):y.dumb?Ot.has(y.poweredBy)&&$t.has(y.poweredBy):!0;for(const y of t.lights)_t(y)&&tt.set(y.id,Nt(y));function Jt(y){if(l?.highlight(y.id,3),Nn(y)){Re(`${y.name}: ${za(y,r.lights[y.id])}`);return}e.toggleLight(y.id);const F=r.lights[y.id];y.type==="co2"?Re(`Test: CO₂ ${Zu(Bs(y,F))} · ${Ku[Nr(Bs(y,F))]} air (not linked to a sensor yet)`):Re(F.on?`Test: ${y.name} alarm (not linked to a sensor yet)`:`Test over: ${y.name}`)}function Zt(y){const F=e.lightCfg.get(y);if(yp.includes(F.type)){Jt(F);return}vn(F,!r.lights[y].on,()=>{l?.lights.get(y)?.bump(),e.toggleLight(y)})}const Ve=y=>["tv","soundbar"].includes(y?.type)||(y?.link?.id||"").startsWith("media_player."),ke=(y,F)=>y?.confirm===!0||Ve(y)&&y?.confirm!==!1||!F&&y?.confirmOff===!0||["valve","siren"].includes(y?.type);function vn(y,F,G){if(!ke(y,F)){G();return}const $=()=>{Ze.classList.add("hidden"),Ze.replaceChildren()},[st,ct]=y.type==="valve"?[`${F?"Open":"Close"} ${y.name}?`,F?"Open":"Close"]:y.type==="siren"?[F?`Sound ${y.name}?`:`Stop ${y.name}?`,F?"Sound siren":"Stop"]:[`Turn ${y.name} ${F?"on":"off"}?`,F?"Turn on":"Turn off"];Ze.replaceChildren(v("div.confirm-box",v("div.confirm-title",st),v("div.confirm-actions",v("button.pill",{onclick:$},"Cancel"),v(`button.pill.primary${y.type==="siren"&&F?".danger":""}`,{onclick:()=>{$(),G()}},ct)))),Ze.classList.remove("hidden"),Ze.onclick=at=>{at.target===Ze&&$()}}function rn(){const y=[];let F=0;const G=st=>{st.el.style.setProperty("--i",F++),y.push(st.el)},$=[...t.levels].sort((st,ct)=>(ct.id===a.level)-(st.id===a.level));for(const st of $){const ct=y.length;for(const at of t.rooms){if(at.level!==st.id||a.room!=="all"&&at.id!==a.room)continue;const dt=[...tt.values()].filter(ft=>ft.cfg.room===at.id);dt.length&&(a.room==="all"&&y.push(v("div.group-label",at.name)),dt.filter(ft=>ft.kind==="ac").forEach(G),dt.filter(ft=>ft.kind==="light").forEach(G))}b&&a.room==="all"&&y.length>ct&&y.splice(ct,0,v("div.level-label",st.name))}y.length?$n&&t.lights.some(st=>st.capabilities.length&&ee(st))&&y.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):y.push(v("div.group-label","No devices in this room yet")),ge.replaceChildren(...y),ge.parentElement.scrollTop=0}let oi=null;function yn(y){a.sheet=y,y.kind==="group"&&g?.show(S.get(y.id),!0),oi=y.kind==="routines"?iE(t,e,{sheetHead:Wn,toast:Re,close:ri},{tab:y.tab||"scenes"}):y.kind==="display"?Kn():y.kind==="ac"?Qs(y.id):y.kind==="group"?As(y.id):p(e.lightCfg.get(y.id))?to(y.id):Cs(y.id),clearInterval(_),oi.live&&(_=setInterval(()=>oi?.update(),1e3)),_e.replaceChildren(...oi.nodes),Se.classList.add("hidden"),_e.classList.remove("hidden"),document.documentElement.classList.add("sheet-open"),Se.inert=!0,_e.inert=!1,W.classList.add("detail"),Mt(),y.kind!=="display"&&y.kind!=="routines"&&i(y.kind==="ac"?y:{kind:"room",id:e.lightCfg.get(y.kind==="group"?S.get(y.id).members[0]:y.id).room}),I()}function ri(){return a.sheet?(clearInterval(_),a.sheet.kind==="group"&&g?.show(S.get(a.sheet.id),!1),a.sheet=null,oi=null,_e.classList.add("hidden"),document.documentElement.classList.remove("sheet-open"),Se.classList.remove("hidden"),Se.inert=!1,_e.inert=!0,W.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),I(),!0):!1}function Wn(y,F,G){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:ri},bt("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",y),F),G)}function cs(y){const F=v("span.num"),G=v("div.big",F,v("small",y));let $=null;return{el:G,set(st,ct){G.classList.toggle("off",ct),st!==$&&($!==null&&(F.classList.remove("tick-up","tick-down"),F.offsetWidth,F.classList.add(st>$?"tick-up":"tick-down")),F.textContent=st,$=st)}}}function Qs(y){const F=e.acCfg.get(y),G=()=>r.acs[y],$=kt=>e.setAC(y,kt),st=e.acCfg.get(y),ct=v("div.sheet-sub"),at=v("button.round.power",{"aria-label":"Power",onclick:()=>{const kt=!G().on;vn(st,kt,()=>{$({on:kt})})}},bt("power",21,2.2)),dt=cs("°C"),ft=v("button.toggle-chip",{onclick:()=>{$({eco:!G().eco})}},bt("leaf",17),"Eco Mode",v("span.switch")),Pt=gr({min:F.min,max:F.max,value:G().target,gradient:rE,labels:[`${F.min}°`,`${F.max}°`],onInput:kt=>$({on:!0,target:kt})}),St=()=>e.acFeatures(y),xt=(kt,oe,Ue,be,Bt)=>{const Pe=v("div.option-value");let te=v("span");const At=v("button.option",{onclick:()=>{At.classList.add("open"),ib(Le,At,be().map(Xt=>({label:Ue[Xt],selected:G()[kt]===Xt,icon:G()[kt]===Xt?bt("check",16,2.4):null,action:()=>{$(kt==="mode"?{on:!0,mode:Xt}:{[kt]:Xt})}})),{onClose:()=>At.classList.remove("open")})}},te,v("span.corner",bt("down",15,2.2)),v("div.option-label",oe),Pe);let ue=null;return{el:At,update(){Pe.textContent=Ue[G()[kt]];const Xt=Bt||G().mode;if(ue!==Xt){const Be=bt(Xt,24,1.6);te.replaceWith(Be),te=Be,ue=Xt}}}},jt=xt("mode","Mode",Dc,()=>St().modes,null),le=xt("fan",$n?"Fan":"Fan speed",sE,()=>St().fans,"fan"),ce=xt("swing","Airflow",oE,()=>Cm,"wind"),he=v("div.option-value"),De=v("button.option",{onclick:()=>{$({sleep:!G().sleep})}},bt("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),he),Dt=v("div.options",jt.el,le.el,De,ce.el);return{nodes:[Wn(F.name,ct,at),v("div.readout",dt.el,ft),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{$({on:!0,target:G().target-1})}},bt("minus",18,2.2)),Pt.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{$({on:!0,target:G().target+1})}},bt("plus",18,2.2))),Dt],update(){const kt=G(),oe=St(),Ue=[[jt.el,oe.modes.length>0],[le.el,oe.fans.length>0],[De,oe.sleep],[ce.el,oe.swing]];for(const[be,Bt]of Ue)be.hidden=!Bt;ft.hidden=!oe.eco,Dt.style.gridTemplateColumns=`repeat(${Ue.filter(([,be])=>be).length||1}, 1fr)`,at.classList.toggle("on",kt.on),ct.replaceChildren(bt("thermo",14),"Room ",v("b",`${kt.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:kt.on?Hn[kt.mode]:"rgba(255,255,255,.25)",boxShadow:kt.on&&!kt.idle?`0 0 8px ${Hn[kt.mode]}`:"none"}})),dt.set(kt.target,!kt.on),Pt.set(kt.target),ft.classList.toggle("on",kt.eco),jt.update(),le.update(),ce.update(),De.classList.toggle("active",kt.sleep),he.textContent=kt.sleep?"On":"Off"}}}function Kn(){const y=v("div.sheet-sub"),F=()=>l?l.graphics:ni();let G=null;const $=At=>{Bu(At),dl(),l?.setGraphics(At)&&Re("This one takes effect after a refresh (button below)"),te.update()},st=(At,ue,Xt)=>{const Be=v("div.disp-seg");return{el:Be,draw:()=>Be.replaceChildren(...At.map(([fe,we])=>v(`button.pill${ue()===fe?".on":""}`,{onclick:()=>{Xt(fe)}},we)))}},ct=(()=>{const At=v("button.disp-toggle",{onclick:()=>{$({maxFps:(F().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:At,draw:()=>At.classList.toggle("on",(F().maxFps||0)>0)}})(),at=(At,ue,Xt)=>{const Be=v("button.disp-toggle",{onclick:()=>{$({[At]:!F()[At]})}},v("span.disp-knob"),v("span",v("b",ue),Xt?v("small",Xt):null));return{el:Be,draw:()=>Be.classList.toggle("on",!!F()[At])}},dt=(()=>{const At=v("div.theme-row");return{el:At,draw:()=>At.replaceChildren(v(`button.theme-pick.theme-home${Vu()?"":".on"}`,{onclick:()=>{jf(null),te.update()}},v("span.theme-sw",v("i",{style:{background:"linear-gradient(135deg,#555,#222)"}})),v("span","Home default")),...Object.entries(Zs).map(([Xt,Be])=>v(`button.theme-pick${Vu()===Xt?".on":""}`,{onclick:()=>{jf(Xt),te.update()}},v("span.theme-sw",...Be.swatch.map(fn=>v("i",{style:{background:fn}}))),v("span",Be.name))))}})(),ft=st([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],_0,At=>{q2(At),te.update()}),Pt=st([[null,"Whole home"],...[...Ut.keys()].filter(At=>At!=="all").map(At=>[At,u.get(At)])],mt,At=>{Et(At),At&&vt(),te.update()}),St=st([["low","Low power"],["full","Full"],["device","Device default"]],()=>M0()?Object.entries(ku).find(([,At])=>Object.entries(At).every(([ue,Xt])=>ni()[ue]===Xt))?.[0]||null:"device",At=>{const ue=At==="device"?K2():Bu(ku[At]);dl(),l?.setGraphics({...ue})&&Re("This one takes effect after a refresh (button below)"),te.update()}),xt=st([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>ni().pixelRatio,At=>$({pixelRatio:At})),jt=st([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>ni().motionPixelRatio>0?ni().motionPixelRatio:null,At=>$({motionPixelRatio:At})),le=st([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>ni().sharpFade??0,At=>$({sharpFade:At})),ce=st([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>ni().sunDetail,At=>$({sunDetail:At})),he=st([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>ni().lampShadowCap,At=>$({lampShadowCap:At})),De=st([[0,"Off"],[4,"4×"]],()=>ni().glowSamples,At=>$({glowSamples:At})),Dt=[ct,at("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),at("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),at("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),at("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),at("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],kt=[at("glow","Glow","bloom around lit lamps"),at("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),at("sunShadows","Sun shadows"),at("windowLight","Window light","soft daylight beams"),at("antialias","Smooth edges","MSAA; after a refresh"),at("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],oe=v("span.disp-fps","—"),Ue=v("p.timer-note.disp-note.disp-fault"),be=v("button.pill",{onclick:async()=>{l&&(be.disabled=!0,oe.textContent="measuring for 4 s…",G=l.bench?await l.bench(4):{fps:await l.measure(3)},be.disabled=!1,te.update())}},bt("activity",14),"Benchmark"),Bt=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},bt("rotate",14),"Refresh dashboard (load updates)"),te={nodes:[Wn("Display",y,null),v("div.field-label",v("span","Theme")),dt.el,v("div.field-label",v("span","Layout")),ft.el,v("div.field-label",v("span","Room on this device")),Pt.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),St.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),xt.el,v("div.field-label",v("span","Resolution while moving")),jt.el,v("div.field-label",v("span","Sharpen after moving")),le.el,v("div.disp-toggles",kt.map(At=>At.el)),v("div.field-label",v("span","Sun shadow detail")),ce.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",Dt.map(At=>At.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),he.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),De.el,v("div.disp-row",be,oe),Ue,Bt,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const At=F();dt.draw(),ft.draw(),Pt.draw(),St.draw(),xt.draw(),jt.draw(),le.draw(),ce.draw(),he.draw(),De.draw();for(const Be of[...kt,...Dt])Be.draw();y.replaceChildren(`${os.gpu||"GPU unknown"} · started ${os.low?"low power":"full"} (${os.source})`),Ue.hidden=!At.fault,Ue.textContent=At.fault?`Graphics fallback: ${At.fault}. Refresh to try again.`:"";const ue=At.size?`${At.size[0]}×${At.size[1]}`:"",Xt=G;oe.textContent=Xt==null?`drawing ${ue} at ${At.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${Xt.fps} fps`,Xt.frameP90!=null?`p90 ${Xt.frameP90} ms`:null,Xt.calls!=null?`${Xt.calls} draws`:null,Xt.cpuMed!=null?`CPU ${Xt.cpuMed} ms`:null,Xt.renderPixelRatio?`while moving at ${Xt.renderPixelRatio}× (${ue})`:`${ue} at ${At.drawnPixelRatio}×`,Xt.fastShaders?`fast shaders ${Object.values(Xt.fastShaders).filter(Boolean).length}/${Object.keys(Xt.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return te}const Zn={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},gi=y=>y?.tvColour?{...y.tvColour}:{...Zn},vi=y=>y?.tvColour?t.lights.find(F=>F.id===y.tvColour.light&&F.follow):t.lights.find(F=>F.follow),Ts=()=>t.lights.filter(y=>(y.capabilities||[]).includes("color")&&y.link?.service==="homeassistant"&&String(y.link.id||"").startsWith("light.")),_i=y=>!!en(`script.lamp_step_${String(y).split(".")[1]}`)||/KAJPLATS/i.test(Kd(y));function us(y){let F=!1;for(const G of t.lights){if(G.type!=="tv")continue;const $=vi(G),st=en(gi(G).target)?.state;if(!(!$||!st)){if(st===y.link?.id)return $.follow;$.id===y.id&&(F=!0)}}return F?null:y.follow||null}function Wi(y){const F=gi(y);if(!en(F.interval)&&!en(F.band))return null;const G=vi(y),$=(Bt,Pe)=>ps("input_number","set_value",{value:Pe},Bt).catch(te=>Re(te.message||String(te))),st=Bt=>t.lights.find(Pe=>Pe.link?.id===Bt)?.name||en(Bt)?.attributes?.friendly_name||Bt,ct=()=>en(F.target)?en(F.target).state:null,at=v("b"),dt=G?v("button.disp-toggle",{onclick:Bt=>{Bt.currentTarget.classList.toggle("on"),ps("input_boolean","toggle",{},G.follow).catch(Pe=>Re(Pe.message||String(Pe)))}},v("span.disp-knob"),v("span",at,v("small","takes the colour of the top of the screen"))):null,ft=async Bt=>{const Pe=en(F.target)?.attributes?.options||[];try{Pe.includes(Bt)||await ps("input_select","set_options",{options:[...Pe,Bt]},F.target),await ps("input_select","select_option",{option:Bt},F.target)}catch(te){Re(te.message||String(te))}},Pt=v("div.field-label",v("span","Light that follows")),St=v("div.tv-target");let xt=null;const jt=()=>{const Bt=ct();Pt.style.display=St.style.display=Bt==null?"none":"";const Pe=Ts(),te=JSON.stringify([Bt,Pe.map(ue=>[ue.id,ue.name])]);if(Bt==null||te===xt)return;xt=te;const At=Pe.filter((ue,Xt)=>Pe.findIndex(Be=>Be.link.id===ue.link.id)===Xt).map(ue=>[ue.link.id,ue.name]);if(At.some(([ue])=>ue===Bt)||At.push([Bt,st(Bt)]),At.length<=4)St.replaceChildren(v("div.disp-seg",...At.map(([ue,Xt])=>v(`button.pill${ue===Bt?".on":""}`,{onclick:()=>{ft(ue)}},Xt))));else{const ue=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>ft(ue.value)},...At.map(([Xt,Be])=>v("option",{value:Xt},Be)));ue.value=Bt,St.replaceChildren(ue)}},le=(Bt,Pe)=>{const te=v("div.disp-seg");let At=null;return{row:te,draw:()=>{const Xt=Number(en(Bt)?.state);Xt!==At&&(At=Xt,te.replaceChildren(...Pe.map(([Be,fn])=>v(`button.pill${Xt===Be?".on":""}`,{onclick:()=>{$(Bt,Be)}},fn))))}}},ce=le(F.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),he=le(F.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),De=le(F.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),Dt=v("div.field-label",v("span","Fade")),kt=v("p.timer-note","This lamp can’t fade; steps only."),oe=v("span"),Ue=v("span");return{el:v("div.tv-colour",dt,Pt,St,v("div.field-label",v("span","Colour sampled every"),oe),ce.row,v("div.field-label",v("span","Top band of the picture"),Ue),he.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){dt?.classList.toggle("on",en(G.follow)?.state==="on");const Bt=ct();dt&&(at.textContent=`${Bt?st(Bt):G.name} follows the picture`),jt();const Pe=!!(Bt&&en(F.fade)),te=Pe&&!_i(Bt);Dt.style.display=De.row.style.display=te?"":"none",kt.style.display=Pe&&!te?"":"none",Pe&&!te&&(kt.textContent=/KAJPLATS/i.test(Kd(Bt))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),te&&De.draw(),ce.draw(),he.draw();const At=Number(en(F.interval)?.state),ue=Number(en(F.band)?.state);oe.textContent=Number.isFinite(At)?At===0?"as fast as it can":`${At} s + sampling`:"—",Ue.textContent=Number.isFinite(ue)?`top ${ue} %`:"—"}}}function to(y){const F=e.lightCfg.get(y),G=F.link.id,$=()=>en(G),st=(fe,we)=>Xr(G,fe,we).catch(je=>Re(`${F.name}: ${je.message||je.code||je}`)),ct=v("div.sheet-sub"),at=v("button.round.power",{"aria-label":"Power",onclick:()=>Zt(y)},bt("power",21,2.2)),dt=cs("%"),ft=[Wn(F.name,ct,at),v("div.readout",dt.el)];let Pt=0;const St=gr({min:0,max:100,value:Math.round(($()?.attributes?.volume_level??0)*100),gradient:op,detent:5,onInput:fe=>{Pt=Date.now(),dt.set(fe,!1),clearTimeout(St.t),St.t=setTimeout(()=>st("volume_set",{volume_level:fe/100}),150)}}),xt=v("button.round",{"aria-label":"Mute",onclick:()=>{st("volume_mute",{is_volume_muted:!$()?.attributes?.is_volume_muted})}},bt("speaker",18)),jt=v("div.slider-row",xt,St.el,v("button.round",{"aria-label":"Louder",onclick:()=>{st("volume_up")}},bt("plus",18))),le=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>st("media_previous_track")},bt("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{st("media_play_pause")}},bt("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>st("media_next_track")},bt("skipFwd",18,2.2))),ce=le.children[1],he=v("select.media-select",{onchange:()=>st("select_source",{source:he.value})}),De=v("select.media-select",{onchange:()=>st("select_sound_mode",{sound_mode:De.value})}),Dt=v("label.media-field",v("span","Input"),he),kt=v("label.media-field",v("span","Sound mode"),De),oe=v("div.sheet-note");let Ue=null,be=null,Bt=null,Pe=null,te=null,At=null;if(F.remote||F.volumeScript){const fe=He=>ps("remote","send_command",{command:He},F.remote).catch(an=>Re(`Remote: ${an.message||an.code||an}`)),we=He=>(F.volumeScript?ps("script",F.volumeScript.replace(/^script\./,""),{steps:He}):Xr(G,He>0?"volume_up":"volume_down")).catch(an=>Re(`Volume: ${an.message||an.code||an}`)),je=(He,an,ci,$o="")=>{let Br=0;const Rn=()=>{clearInterval(Br),Br=0};return v(`button.round${$o}`,{"aria-label":He,onpointerdown:Rs=>{Rs.preventDefault(),ci(),Rn(),Br=setInterval(ci,260)},onpointerup:Rn,onpointerleave:Rn,onpointercancel:Rn,oncontextmenu:Rs=>Rs.preventDefault()},an)},Jn=(He,an,ci,$o="")=>v(`button.round${$o}`,{"aria-label":He,onclick:()=>{ci()}},an);be=F.volumeScript?t.lights.find(He=>He.type==="soundbar"&&He.room===F.room&&He.link?.service==="homeassistant"&&He.link.id.startsWith("media_player."))?.link.id||null:G;const jn=be;Bt=v("div.vol-track",v("i.vol-fill")),Pe=v("span.vol-pct",""),te=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{jn&&Xr(jn,"volume_mute",{is_volume_muted:!en(jn)?.attributes?.is_volume_muted}).catch(He=>Re(`Mute: ${He.message||He.code||He}`))}},bt("volume",20,2));let ai=null;const $i=He=>{const an=Bt.getBoundingClientRect();return Gn(1-(He.clientY-an.top)/an.height,0,1)},hs=He=>{Pt=Date.now(),Bt.style.setProperty("--v",String(He)),Pe.textContent=`${Math.round(He*100)}%`};Bt.addEventListener("pointerdown",He=>{!jn||en(jn)?.attributes?.volume_level==null||(He.preventDefault(),Bt.setPointerCapture(He.pointerId),ai=!0,hs($i(He)))}),Bt.addEventListener("pointermove",He=>{ai&&hs($i(He))});const li=He=>{if(!ai)return;ai=null;const an=$i(He);hs(an),Xr(jn,"volume_set",{volume_level:Math.round(an*100)/100}).catch(ci=>Re(`Volume: ${ci.message||ci.code||ci}`))};Bt.addEventListener("pointerup",li),Bt.addEventListener("pointercancel",()=>{ai=null});const fs=F.remote?v("div.dpad-ring",je("Up",bt("up",26,2.4),()=>fe("DPAD_UP"),".arrow.up"),je("Left",bt("back",26,2.4),()=>fe("DPAD_LEFT"),".arrow.left"),je("Right",bt("next",26,2.4),()=>fe("DPAD_RIGHT"),".arrow.right"),je("Down",bt("down",26,2.4),()=>fe("DPAD_DOWN"),".arrow.down"),Jn("OK",v("span","OK"),()=>fe("DPAD_CENTER"),".ok")):null;At=F.remote?Jn("Play or pause",bt("play",20,2.2),()=>fe("MEDIA_PLAY_PAUSE")):null;const Wo=F.remote?v("div.remote-keys",Jn("Back",bt("undo",20,2.2),()=>fe("BACK")),Jn("Home",bt("home",20,2),()=>fe("HOME")),At):null;Ue=v("div.remote-body",v("div.remote-main",fs,Wo),v("div.vol-pill",te,je("Volume up",bt("plus",20,2.4),()=>we(1),".vol-key"),Bt,je("Volume down",bt("minus",20,2.4),()=>we(-1),".vol-key"),Pe))}const ue=F.type==="tv"?Wi(F):null,Xt=v("div.field-label",v("span","Volume")),Be=v("div.field-label",v("span","Playback"));ft.push(...Ue?[v("div.field-label",v("span","Remote")),Ue]:[],Xt,jt,Be,le,...ue?[v("div.field-label",v("span","Backlight from the picture")),ue.el]:[],Dt,kt,oe);const fn=(fe,we,je)=>{const Jn=JSON.stringify(we);fe.dataset.key!==Jn&&(fe.dataset.key=Jn,fe.replaceChildren(...we.map(jn=>v("option",{value:jn},jn)))),je!=null&&document.activeElement!==fe&&(fe.value=je)};return{nodes:ft,live:!0,update(){const fe=$(),we=fe?.attributes||{},je=r.lights[y].on;at.classList.toggle("on",je);const Jn=[we.app_name,we.media_title].filter(Boolean).join(" · ");ct.replaceChildren(u.get(F.room)," · ",v("b",fe?fe.state==="unavailable"?"Offline":fe.state[0].toUpperCase()+fe.state.slice(1):"Not found"),Jn?` · ${Jn}`:"");const ai=we.volume_level!=null&&!F.volumeScript&&!Ue;jt.style.display=Xt.style.display=ai?"":"none",ai&&Date.now()-Pt>2500&&(St.set(Math.round(we.volume_level*100)),dt.set(Math.round(we.volume_level*100),!je||we.is_volume_muted)),ai||dt.set(je?100:0,!je),ft[1].style.display=Ue?"none":"",xt.classList.toggle("on",!!we.is_volume_muted);const $i=fe?.state==="playing";ce.replaceChildren(bt($i?"pause":"play",20,2.2)),At?.replaceChildren(bt($i?"pause":"play",20,2.2));const hs=["playing","paused","buffering"].includes(fe?.state)||!!we.media_title;if(Be.style.display=le.style.display=hs?"":"none",Bt){const li=be?en(be)?.attributes||{}:{},fs=li.volume_level!=null;Bt.classList.toggle("unknown",!fs),fs&&Date.now()-Pt>2500&&(Bt.style.setProperty("--v",String(li.volume_level)),Pe.textContent=li.is_volume_muted?"muted":`${Math.round(li.volume_level*100)}%`),fs||(Pe.textContent=""),te.replaceChildren(bt(li.is_volume_muted?"muted":"volume",20,2)),te.classList.toggle("on",!!li.is_volume_muted)}Dt.style.display=Array.isArray(we.source_list)&&we.source_list.length?"":"none",Array.isArray(we.source_list)&&fn(he,we.source_list,we.source),kt.style.display=Array.isArray(we.sound_mode_list)&&we.sound_mode_list.length?"":"none",Array.isArray(we.sound_mode_list)&&fn(De,we.sound_mode_list,we.sound_mode),oe.textContent=fe?`${G}${we.source?` · input ${we.source}`:""}`:`${G} is not in Home Assistant right now`,ue?.update()}}}function As(y){const F=S.get(y),G=F.members.filter(ct=>r.lights[ct]),$=[...new Set(G.flatMap(ct=>e.lightCfg.get(ct).capabilities))],st=()=>r.lights[G.find(ct=>r.lights[ct].on)||G[0]];return Cs(G[0],{name:F.name,caps:$,s:st,set:ct=>{for(const at of G)e.setLight(at,ct)},toggle:()=>{const ct=!G.some(at=>r.lights[at].on);m(F,ct)},sub:()=>{const ct=G.filter(at=>r.lights[at].on).length;return[`Group · ${G.length} lamps`," · ",v("b",ct?`${ct} on`:"Off")]}})}function Vo(y){const F=h.get(y);if(!F)return null;const G=v("span.timer-text"),$=v("i"),st=(St,xt,jt,le)=>ps(St,xt,jt,le).catch(ce=>Re(ce.message||String(ce))),ct=[v("div.timer-line",bt("clock",15,2.2),G),v("div.timer-bar",$)];let at=null,dt=null;const ft=F.tplink;if(ft?.enabled||ft?.minutes){const St=[];if(ft.enabled&&(at=v("button.disp-toggle.timer-auto",{onclick:()=>{st("switch","toggle",{},ft.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),St.push(at)),ft.minutes){dt=v("span.timer-mins");const xt=jt=>()=>{const le=en(ft.minutes),ce=le?.attributes||{},he=Math.min(ce.max??1440,Math.max(ce.min??1,(Number(le?.state)||0)+jt));st("number","set_value",{value:he},ft.minutes)};St.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:xt(-15)},bt("minus",16,2.4)),dt,v("button.round",{"aria-label":"15 minutes more",onclick:xt(15)},bt("plus",16,2.4))))}ct.push(...St)}if(F.countdown){const St=()=>en(F.countdown),xt=()=>({s:1,sec:1,min:60,h:3600})[St()?.attributes?.unit_of_measurement]||1,jt=le=>()=>{st("number","set_value",{value:Math.round(le/xt())},F.countdown)};ct.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:jt(1800)},"30 min"),v("button.pill",{onclick:jt(3600)},"1 h"),v("button.pill",{onclick:jt(2*3600)},"2 h"),v("button.pill",{onclick:jt(0)},"Cancel")))}for(const St of F.autos)ct.push(v("p.timer-note",`“${St.name}” switches it off ${_c(St.delay)} after it comes on.`));const Pt=v("div.timer-box",...ct);return{el:Pt,update(){const St=d.get(y);if(Pt.classList.toggle("running",!!St),St)G.replaceChildren("Turns off in ",v("b",i2(St.left)),v("span.timer-how",` · ${St.how}`)),$.style.width=`${Math.max(0,Math.min(100,St.left/St.total*100))}%`;else{const xt=ft?.enabled?en(ft.enabled)?.state==="on":!!ft,jt=Number(en(ft?.minutes)?.state);G.replaceChildren(ft&&xt&&jt>0?`Auto-off ${_c(jt*60)} after it comes on`:F.autos.length?"Switched off by an automation after a while":ft&&!xt?"Auto-off is off":"No timer running"),$.style.width="0%"}if(at?.classList.toggle("on",en(ft.enabled)?.state==="on"),dt){const xt=Number(en(ft.minutes)?.state);dt.textContent=Number.isFinite(xt)?`after ${_c(xt*60)}`:"—"}}}}function Cs(y,F=null){const G=F?{...e.lightCfg.get(y),name:F.name,capabilities:F.caps}:e.lightCfg.get(y),$=F?F.s:()=>r.lights[y],st=F?F.set:kt=>e.setLight(y,kt),ct=G.capabilities,at=v("div.sheet-sub"),dt=v("button.round.power",{"aria-label":"Power",onclick:()=>F?F.toggle():Zt(y)},bt("power",21,2.2)),ft=cs("%"),Pt=[Wn(G.name,at,dt),v("div.readout",ft.el)],St={};ct.includes("brightness")&&(St.brightness=gr({min:5,max:100,value:Math.round($().brightness*100),gradient:op,detent:5,onInput:kt=>st({on:!0,brightness:kt/100})}),Pt.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{st({on:!0,brightness:$().brightness-.1})}},bt("dim",18)),St.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{st({on:!0,brightness:$().brightness+.1})}},bt("bright",18)))));let xt=null;ct.includes("temp")&&(xt=v("span"),St.temp=gr({min:2200,max:6500,step:100,value:$().temp,gradient:aE,compact:!0,detent:500,onInput:kt=>st({on:!0,temp:kt})}),Pt.push(v("div.field-label",v("span","Colour temperature"),xt),v("div.slider-row",St.temp.el)));let jt=null;const le=F?null:us(G);le&&(jt=v("button.disp-toggle.follow",{onclick:()=>{jt.classList.toggle("on"),ps("input_boolean","toggle",{},le).catch(kt=>Re(kt.message||String(kt)))}},v("span.disp-knob"),v("span",v("b",G.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),Pt.push(jt));const ce=F?null:Vo(y);ce&&Pt.push(ce.el);let he=[],De=null,Dt=null;return ct.includes("color")?(Dt=v("span"),De=ob({value:$().color,onInput:kt=>st({on:!0,color:kt})}),he=sp.map(kt=>v("button.swatch",{"aria-label":`Colour ${kt}`,vars:{"--sw":kt},onclick:()=>{st({on:!0,color:kt})}})),Pt.push(v("div.field-label",v("span","Colour"),Dt),De.el,v("div.swatches",he))):Pt.push(v("div.sheet-note",bt(G.type,20),`${u.get(G.room)} · drag across a light tile to dim it, or ${$n?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:Pt,live:!!jt,update(){const kt=$();dt.classList.toggle("on",kt.on),jt&&jt.classList.toggle("on",en(le)?.state==="on"),ce?.update(),F?at.replaceChildren(...F.sub()):at.replaceChildren(u.get(G.room)," · ",v("b",kt.on?"On":"Off")),ft.set(ct.includes("brightness")?Math.round(kt.brightness*100):kt.on?100:0,!kt.on),St.brightness?.set(Math.round(kt.brightness*100)),St.temp?.set(kt.temp),xt&&(xt.textContent=kt.color?"—":`${kt.temp} K`),he.forEach((oe,Ue)=>oe.classList.toggle("selected",kt.color?.toLowerCase()===sp[Ue])),De?.set(kt.color),Dt&&(Dt.textContent=kt.color?kt.color.toUpperCase():"White")}}}function Mt(){R.classList.remove("show")}function Cn(y){if(!y){Mt();return}let F,G,$,st;if(y.kind==="light"){const ct=e.lightCfg.get(y.id),at=r.lights[y.id];F=ct.name,G=za(ct,at),$=at.on,st=Ic(Ja(at,zs))}else if(y.kind==="group"){const ct=S.get(y.id);if(!ct){Mt();return}const at=ct.members.filter(dt=>r.lights[dt]?.on).length;F=ct.name,G=`${at}/${ct.members.length} on · hold for controls`,$=at>0,st=ct.color||"#7fb0ff"}else{const ct=e.acCfg.get(y.id),at=r.acs[y.id];F=ct.name,G=at.on?`${at.idle?"Idle":Dc[at.mode]} ${at.target}°`:"Off",$=at.on&&!at.idle,st=Hn[at.mode]}R.replaceChildren(v("i.dot"),F,v("span",G)),R.classList.toggle("on",$),R.style.setProperty("--dot",st),R.style.left=`${Gn(y.x,70,W.clientWidth-70)}px`,R.style.top=`${Math.max(64,y.y)}px`,R.classList.add("show")}function ds(){if(a.sheet?.kind==="ac"){const G=r.acs[a.sheet.id];return G.on?G.mode==="cool"||G.mode==="heat"||G.mode==="auto"?uE(G.target,e.acCfg.get(a.sheet.id)):new Wt(Hn[G.mode]).multiplyScalar(.38):ur.clone().multiplyScalar(.8)}const y=new Wt(0,0,0);let F=0;for(const G of t.lights){const $=r.lights[G.id];if(!$.on||!cE(G))continue;const st=G.capabilities.includes("brightness")?$.brightness:1;Ja($,zs),y.r+=zs.r*st,y.g+=zs.g*st,y.b+=zs.b*st,F+=st}return F?(y.multiplyScalar(.42/F),ur.clone().lerp(y,Gn(F/3.5,.25,.8))):ur.clone()}function I(){J();const y=c.map(dt=>r.lights[dt.id]),F=y.filter(dt=>dt.on).length,G=Object.values(r.acs).filter(dt=>dt.on),$=F>0||G.length>0;H.replaceChildren(v("span.hs-count",v("span.live",{style:$?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",F?`${F} of ${y.length}`:"No")),v("span.hs-label",`lights on${G.length?` · AC ${G[0].target}°`:""}`)),E.classList.toggle("on",$);for(const[dt,ft]of C)ft.classList.toggle("active",e.sceneActive(dt));for(const[dt,{b:ft,count:Pt}]of Ut){ft.classList.toggle("active",a.room===dt);const St=c.filter(xt=>(dt==="all"||xt.room===dt)&&r.lights[xt.id].on).length;Pt.textContent=St,Pt.classList.toggle("zero",St===0||dt==="all")}for(const[dt,{b:ft,count:Pt}]of Je){ft.classList.toggle("active",a.level===dt),ft.setAttribute("aria-pressed",String(a.level===dt));const St=c.filter(xt=>xt.level===dt&&r.lights[xt.id].on).length;Pt.textContent=St,Pt.classList.toggle("zero",St===0)}const st=c.filter(ee),ct=st.filter(dt=>r.lights[dt.id].on).length;ae.replaceChildren(v("b",a.room==="all"?"Whole home":u.get(a.room)),` · ${ct} of ${st.length} on`);for(const dt of tt.values())dt.update();for(const dt of f)dt();oi?.update();const at=Ic(ds());W.style.setProperty("--mood",at)}return e.on(()=>I()),window.addEventListener("keydown",y=>{y.key==="Escape"&&!ri()&&s(null,"escape")}),rn(),I(),{canvas:A,card:W,attach(y){l=y,W.classList.remove("booting"),Lt(y.level),vt()},setTimerSources(y){h=y;for(const F of y.keys())tt.get(F)?.update()},setTimers(y){const F=new Set([...d.keys(),...y.keys()]);d=y;for(const G of F)tt.get(G)?.update();a.sheet?.kind==="light"&&(F.has(a.sheet.id)||h.has(a.sheet.id))&&oi?.update()},levelShown:Lt,viewMoved(y){sn.classList.toggle("show",y)},showTooltip:Cn,openSheet:yn,closeSheet:ri,selectRoom:Kt,toggleLight:Zt,get room(){return a.room},setNotch(y){W.style.setProperty("--notch-x",`${y}px`)},setAgentLive(y){Vt.hidden=!y},relayout(){W.classList.remove("relayout"),W.offsetWidth,W.classList.add("relayout"),clearTimeout(W.relayoutTimer),W.relayoutTimer=setTimeout(()=>W.classList.remove("relayout"),600)},setGroups(y,F){f.length=0,g=F,S=new Map(y.map(G=>[G.id,G])),re.replaceChildren(...y.map(G=>{const $=v("span.group-dot",{style:{background:G.color}}),st=v("span.group-n");let ct=0,at=!1;const dt=v("button.group",{title:`${G.name}: ${G.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(at){at=!1;return}const ft=!G.members.some(Pt=>r.lights[Pt]?.on);m(G,ft),F.show(G,!0),setTimeout(()=>F.show(G,!1),1600)},onpointerdown:()=>{at=!1,ct=setTimeout(()=>{at=!0,yn({kind:"group",id:G.id})},450)},onpointerup:()=>clearTimeout(ct),onpointercancel:()=>clearTimeout(ct),onpointerenter:()=>F.show(G,!0),onpointerleave:()=>{clearTimeout(ct),a.sheet?.id!==G.id&&F.show(G,!1)},oncontextmenu:ft=>ft.preventDefault()},$,v("span.group-name",G.name),st);return f.push(()=>{const ft=G.members.filter(Pt=>r.lights[Pt]?.on).length;dt.classList.toggle("on",ft>0),st.textContent=`${ft}/${G.members.length}`}),dt})),re.style.display=y.length?"":"none",I()},confirmPower:vn,setKioskIcon(y){B.replaceChildren(bt(y?"minimize":"maximize",17))},choose(y,F,G,{onHover:$=()=>{}}={}){const st=W.getBoundingClientRect(),ct=F.x-st.left,at=F.y-st.top,dt=y.length,ft=dt<=2?62:dt<=4?74:88,Pt=()=>{ve.classList.add("hidden"),ve.replaceChildren(),$(null)},St=y.slice(0,8).map((xt,jt)=>{const le=xt.kind==="ac"?e.acCfg.get(xt.id):e.lightCfg.get(xt.id),ce=-Math.PI/2+jt*2*Math.PI/Math.min(dt,8),he=xt.kind==="ac"?r.acs[xt.id]?.on:r.lights[xt.id]?.on,De=(le?.name||xt.id).length>16?`${(le?.name||xt.id).slice(0,15)}…`:le?.name||xt.id;return v(`button.ring-item${he?".on":""}`,{style:{left:`${ct+Math.cos(ce)*ft}px`,top:`${at+Math.sin(ce)*ft}px`},onclick:Dt=>{Dt.stopPropagation(),Pt(),G(xt)},onpointerenter:()=>$(xt),onpointerleave:()=>$(null)},v("span.ring-icon",bt(xt.kind==="ac"?le?.type==="thermostat"?"thermo":"ac":le?.type||"bulb",17)),v("span.ring-name",De))});ve.replaceChildren(v("div.ring-dot",{style:{left:`${ct}px`,top:`${at}px`}}),...St),ve.classList.remove("hidden"),ve.onpointerdown=xt=>{xt.target===ve&&Pt()}},toast:Re,setSunMode:T,setWeather:Q,safetyTap:Jt,themeChanged(){ur.set(Wu().mood),I()},anchorMenu:Le}}const Ju=["sun","sofa","film","moon","door","bed","tv","sparkles"],ju=["north","south","east","west"],hE=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],rp=["id","name","room","type","pos","y","rot","length","capabilities","color"],ap=["id","name","room","wall","pos","y","min","max"];class F0 extends Error{}const xe=n=>{throw new F0(n)},es=n=>typeof n=="number"&&Number.isFinite(n),gl=n=>Array.isArray(n)&&n.length===2&&n.every(es),Ui=n=>Math.round(n*100)/100,Sr=(n,t)=>Object.fromEntries(Object.entries(n||{}).filter(([e])=>t.includes(e)));function fE(n){const t=structuredClone(n);for(const e of[t.lights||[],t.acs||[]])for(const i of e)if(Tr.some(s=>i[s])){for(const s of Tr)delete i[s];i.linked=!0}return t}function pE(n,t){for(const e of["lights","acs"]){const i=new Map((t[e]||[]).map(s=>[s.id,Sr(s,Tr)]));for(const s of n[e]||[]){delete s.linked;for(const o of Tr)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function ja(n,t){(!n||typeof n!="object")&&xe(`${t}: a furniture item must be an object`),cl.includes(n.type)||xe(`${t}: unknown furniture type "${n.type}". Use one of: ${cl.join(", ")}`),gl(n.pos)||xe(`${t}: "pos" must be [x, z] in metres (the centre of the piece)`);const e=Sr(n,hE);e.pos=e.pos.map(Ui),e.rot!=null&&(es(e.rot)||xe(`${t}: "rot" must be a number of degrees`),e.rot=Math.round(e.rot));for(const i of["width","height","depth"])e[i]!=null&&!(es(e[i])&&e[i]>.1&&e[i]<12)&&xe(`${t}: "${i}" must be metres between 0.1 and 12`);e.size!=null&&!(gl(e.size)&&e.size.every(i=>i>.1&&i<15))&&xe(`${t}: "size" must be [width, depth] in metres`),e.color!=null&&!/^#[0-9a-f]{6}$/i.test(e.color)&&xe(`${t}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])e[i]!=null&&!(Number.isInteger(e[i])&&e[i]>=0&&e[i]<=12)&&xe(`${t}: "${i}" must be a whole number 0–12`);return e.upper!=null&&(e.upper=!!e.upper),e.rot===0&&delete e.rot,e}function wr(n,[t,e],i){const s=nd(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&t>=o.rect[0]-.01&&t<=o.rect[0]+o.rect[2]+.01&&e>=o.rect[1]-.01&&e<=o.rect[1]+o.rect[3]+.01)}const Qu=(n,t)=>t?.level??nd(n)[0].id,Uc=(n,t,e)=>Qu(n,t)===Qu(n,e);function ks(n,t,e){const i=n.findIndex(s=>s.id===t);return i<0&&xe(`There is no ${e} with id "${t}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function lp(n,t){return Array.isArray(n)&&n.length===4&&n.every(es)&&n[2]>.3&&n[3]>.3||xe(`${t}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Ui)}function mE(n,t){(!Array.isArray(t)||!t.length)&&xe('"operations" must be a non-empty list');const e=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])e[c]=e[c]||[];const i=e.furniture.length,s=e.openings.length,o=new Set,r=new Set,a=[],l=[],u=(c,h)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&xe(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&xe(`${h}: furniture #${c.index} is already removed in this edit`),c.index);return t.forEach((c,h)=>{const d=`Operation ${h+1} (${c?.op})`;switch((!c||typeof c!="object")&&xe(`Operation ${h+1} must be an object`),c.op){case"set_home":{c.name!=null&&(e.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(es(c.outdoorTemp)||xe(`${d}: outdoorTemp must be a number`),e.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(es(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||xe(`${d}: wallHeight must be 1.8–6 m`),e.wallHeight=c.wallHeight),c.camera!=null&&(e.camera={...e.camera,...Sr(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&xe(`${d}: "id" must be a short word like "office"`),e.rooms.some(m=>m.id===c.id)&&xe(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!fr.includes(c.floor)&&xe(`${d}: "floor" must be one of ${fr.join(", ")}`);const f={id:c.id,name:String(c.name||c.id),rect:lp(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(f.level=String(c.level)),e.rooms.push(f),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const f=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&xe(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(e.levels)||!e.levels.length){e.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const p of e[_])p.level??="ground"}let m=e.levels.find(_=>_.id===c.id);f&&m&&xe(`${d}: a floor "${c.id}" already exists`),!f&&!m&&xe(`${d}: there is no floor "${c.id}". Floors: ${e.levels.map(_=>_.id).join(", ")}`),f&&(m={id:c.id,name:String(c.name||c.id)},c.below?e.levels.unshift(m):e.levels.push(m)),c.name!=null&&(m.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(es(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||xe(`${d}: wallHeight must be 1.8–6 m`),m.wallHeight=c.wallHeight),l.push(`${f?"added":"changed"} floor ${m.name}`);break}case"update_room":{const f=e.rooms[ks(e.rooms,c.id,"room")];if(c.name!=null&&(f.name=String(c.name)),c.rect!=null){const m=lp(c.rect,d),[_,p]=[m[0]-f.rect[0],m[1]-f.rect[1]];if(c.moveContents!==!1&&(_||p)){const g=S=>wr({rooms:[f]},S);for(const S of e.furniture)Uc(e,S,f)&&g(S.pos)&&(S.pos=[Ui(S.pos[0]+_),Ui(S.pos[1]+p)]);for(const S of[...e.lights,...e.acs])S.room===f.id&&(S.pos=[Ui(S.pos[0]+_),Ui(S.pos[1]+p)])}f.rect=m}c.floor!=null&&(fr.includes(c.floor)||xe(`${d}: "floor" must be one of ${fr.join(", ")}`),f.floor=c.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=ks(e.rooms,c.id,"room");[...e.lights,...e.acs].filter(p=>p.room===c.id).some(Nn)&&xe(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const _=e.rooms[f];e.furniture.forEach((p,g)=>{g<i&&Uc(e,p,_)&&wr({rooms:[_]},p.pos)&&o.add(g)}),e.lights=e.lights.filter(p=>p.room!==c.id),e.acs=e.acs.filter(p=>p.room!==c.id),e.rooms.splice(f,1),l.push(`removed room ${_.name}`);break}case"furnish_room":{const f=e.rooms[ks(e.rooms,c.room,"room")];Array.isArray(c.items)||xe(`${d}: "items" must be a list of furniture`),e.furniture.forEach((m,_)=>{_<i&&Array.isArray(m.pos)&&Uc(e,m,f)&&wr({rooms:[f]},m.pos)?.id===f.id&&o.add(_)}),c.items.forEach((m,_)=>a.push(ja(f.level&&!m?.level?{...m,level:f.level}:m,`${d}, item ${_+1}`))),l.push(`refurnished ${f.name} (${c.items.length} pieces)`);break}case"add_furniture":{const f=c.items||[c.item];f.forEach((m,_)=>a.push(ja(m,`${d}, item ${_+1}`))),l.push(`added ${f.map(m=>m.type).join(", ")}`);break}case"update_furniture":{const f=u(c,d);e.furniture[f]=ja({...e.furniture[f],...c.set||{}},d),l.push(`changed ${e.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=u(c,d);o.add(f),l.push(`removed ${e.furniture[f].type} #${f}`);break}case"add_opening":{const f=c.type||"door";["door","window","open"].includes(f)||xe(`${d}: "type" must be door, window or open`),(!gl(c.from)||!gl(c.to))&&xe(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&xe(`${d}: an opening must be horizontal or vertical`);const m={type:f,from:c.from.map(Ui),to:c.to.map(Ui)};c.level!=null&&(m.level=String(c.level)),f==="window"&&(es(c.sill)&&(m.sill=c.sill),es(c.head)&&(m.head=c.head)),e.openings.push(m),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&xe(`${d}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${e.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const f=c.op==="add_light",m=f?e.lights:e.acs,_=Sr(c,f?rp:ap);(typeof _.id!="string"||!_.id)&&xe(`${d}: "id" is required, e.g. "living.reading"`),[...e.lights,...e.acs].some(p=>p.id===_.id)&&xe(`${d}: id "${_.id}" is taken`),f&&!Wc.includes(_.type)&&xe(`${d}: "type" must be one of ${Wc.join(", ")}`),!f&&!ju.includes(_.wall)&&xe(`${d}: "wall" must be one of ${ju.join(", ")}`),m.push(_),l.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=c.op==="update_light",m=f?e.lights:e.acs,_=ks(m,c.id,f?"light":"AC"),p=Sr(c.set,(f?rp:ap).filter(g=>g!=="id"));(Tr.some(g=>c.set?.[g])||c.set?.linked!=null)&&xe(`${d}: links to real devices are made in the editor, not here`),Object.assign(m[_],p),l.push(`changed ${m[_].name||m[_].id}`);break}case"remove_light":case"remove_ac":{const f=c.op==="remove_light",m=f?e.lights:e.acs,_=ks(m,c.id,f?"light":"AC");Nn(m[_])&&xe(`${d}: "${m[_].name}" is a real device; unlink it in the editor before removing it`);const[p]=m.splice(_,1);for(const g of e.scenes)delete g[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=c.op==="add_scene",m=f?c:{...e.scenes[ks(e.scenes,c.id,"scene")],...c.set||{}};f&&e.scenes.some(p=>p.id===c.id)&&xe(`${d}: a scene "${c.id}" already exists`),(typeof m.id!="string"||!m.id)&&xe(`${d}: "id" is required`),m.icon!=null&&!Ju.includes(m.icon)&&xe(`${d}: "icon" must be one of ${Ju.join(", ")}`);const _={id:m.id,name:String(m.name||m.id),icon:m.icon||"sparkles",lights:m.lights||{},acs:m.acs||{}};for(const[p,g]of Object.entries(_.lights))p!=="*"&&!e.lights.some(S=>S.id===p)&&xe(`${d}: unknown light "${p}"`),g.brightness!=null&&!(g.brightness>0&&g.brightness<=1)&&xe(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(_.acs))p!=="*"&&!e.acs.some(g=>g.id===p)&&xe(`${d}: unknown AC "${p}"`);f?e.scenes.push(_):e.scenes[e.scenes.findIndex(p=>p.id===c.id)]=_,l.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=ks(e.scenes,c.id,"scene");l.push(`removed scene ${e.scenes[f].name}`),e.scenes.splice(f,1);break}default:xe(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),e.furniture=e.furniture.filter((c,h)=>!o.has(h)).concat(a),e.openings=e.openings.filter((c,h)=>!r.has(h)),{plan:e,changes:l,warnings:k0(e)}}function k0(n){try{sd(structuredClone(n))}catch(e){xe(e.message)}const t=[];n.furniture.forEach((e,i)=>{cl.includes(e.type)||xe(`Furniture #${i} has unknown type "${e.type}"`),wr(n,e.pos,Qu(n,e))||t.push(`furniture #${i} (${e.type}) stands outside every room of its floor`)});for(const e of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===e.room);i&&wr({rooms:[i]},e.pos)?.id!==i.id&&t.push(`${e.name||e.id} is outside its room "${i.name}"`)}return t}function gE(n,t){(!t||typeof t!="object"||!Array.isArray(t.rooms))&&xe('"plan" must be a floor plan object with a "rooms" list');const e=pE(structuredClone(t),n);e.furniture=(e.furniture||[]).map((s,o)=>ja(s,`Furniture #${o}`)),n.version!=null&&e.version==null&&(e.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Nn(s)&&![...e.lights||[],...e.acs||[]].some(o=>o.id===s.id));return i.length&&xe(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:e,warnings:k0(e)}}const vE={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Nc(){return cl.map(n=>{const[t,e]=JM({type:n});return{type:n,footprint:[Ui(t),Ui(e)],about:vE[n]||n}})}const dr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},hr={warm:2700,neutral:4e3,cool:6500},Ha=(n,t,e)=>Math.min(e,Math.max(t,n)),cp=n=>`${Math.round(n*100)}%`;class td extends Error{}const In=n=>{throw new td(n)};function _E({store:n,config:t,raw:e,render:i,onAction:s}){const{state:o}=n,r=new Map(t.rooms.map(T=>[T.id,T.name]));function a(T){const O=T.capabilities;return O.length?[O.includes("brightness")&&"dims",O.includes("temp")&&"white temperature",O.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(T,O=o.lights[T.id]){if(!O.on)return"off";const M=["on"];return T.capabilities.includes("brightness")&&M.push(cp(O.brightness)),O.color&&T.capabilities.includes("color")?M.push(`colour ${O.color}`):T.capabilities.includes("temp")&&M.push(`${O.temp} K`),M.join(", ")}function u(T,O=o.acs[T.id]){const M=`room ${O.roomTemp.toFixed(1)}°C`;return O.on?`on, ${O.mode}, target ${O.target}°C, fan ${O.fan} (${M})`:`off (${M})`}const c=T=>({id:T.id,name:T.name,room:T.room,type:T.type,abilities:T.capabilities,real:Nn(T),...o.lights[T.id],brightness:Math.round(o.lights[T.id].brightness*100)}),h=T=>({id:T.id,name:T.name,room:T.room,real:Nn(T),min:T.min,max:T.max,modes:n.acFeatures(T.id).modes,fans:n.acFeatures(T.id).fans,on:o.acs[T.id].on,target:o.acs[T.id].target,mode:o.acs[T.id].mode,fan:o.acs[T.id].fan,roomTemp:o.acs[T.id].roomTemp});function d(){const T=t.lights.filter(P=>o.lights[P.id].on).length,O=t.acs.filter(P=>o.acs[P.id].on).length,M=t.scenes.find(P=>P.id===o.scene),D=[`Home "${t.name}": ${t.rooms.length} rooms, ${t.lights.length} lights (${T} on), ${t.acs.length} air conditioners (${O} running).${M?` Active scene: ${M.name}.`:""}`];for(const P of t.rooms){const J=t.lights.filter(lt=>lt.room===P.id),et=t.acs.filter(lt=>lt.room===P.id);if(!J.length&&!et.length){D.push("",`${P.name} [${P.id}] — no devices`);continue}D.push("",`${P.name} [${P.id}]`);for(const lt of J)D.push(`  • ${lt.name} [${lt.id}] — light (${lt.type}; ${a(lt)}): ${l(lt)}`);for(const lt of et)D.push(`  • ${lt.name} [${lt.id}] — air conditioner (${lt.min}–${lt.max}°C): ${u(lt)}`)}return t.scenes.length&&D.push("",`Scenes: ${t.scenes.map(P=>`${P.name} [${P.id}]`).join(", ")}`),D.join(`
`)}function f(){return{home:t.name,scene:o.scene,rooms:t.rooms.map(T=>({id:T.id,name:T.name,lights:t.lights.filter(O=>O.room===T.id).map(c),acs:t.acs.filter(O=>O.room===T.id).map(h)})),scenes:t.scenes.map(T=>({id:T.id,name:T.name}))}}const m=T=>String(T).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(T,O,M){T==null&&In(`Say which ${M} to change: ids, room ids, names, or "all".`);const D=Array.isArray(T)?T:[T];D.length||In(`The list of ${M} is empty.`);const P=new Set;for(const J of D){const et=m(J);if(et==="all"||et==="*"||et==="everything"){for(const Q of O)P.add(Q);continue}const lt=O.find(Q=>Q.id===J);if(lt){P.add(lt);continue}const yt=t.rooms.find(Q=>Q.id===J||m(Q.name)===et);if(yt){const Q=O.filter(Tt=>Tt.room===yt.id);Q.length||In(`${yt.name} has no ${M}.`);for(const Tt of Q)P.add(Tt);continue}const Rt=O.filter(Q=>m(Q.name)===et||m(`${r.get(Q.room)} ${Q.name}`)===et);if(Rt.length===1){P.add(Rt[0]);continue}const Y=O.filter(Q=>m(`${r.get(Q.room)} ${Q.name} ${Q.id}`).includes(et));if((Rt.length>1||Y.length>1)&&In(`"${J}" matches several ${M}: ${(Rt.length>1?Rt:Y).map(Q=>`${Q.name} [${Q.id}]`).join(", ")}. Use an id.`),Y.length===1){P.add(Y[0]);continue}In(`No ${M.replace(/s$/,"")} matches "${J}". Known: ${O.map(Q=>`${Q.name} [${Q.id}]`).join(", ")}.`)}return[...P]}function p(T){const O=m(T);if(dr[O])return dr[O];const M=String(T).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(M)?M.toLowerCase():(In(`Colour "${T}" is not understood. Use #rrggbb or one of ${Object.keys(dr).join(", ")}.`),null)}function g(T){const O=_(T.lights??T.targets??T.target,t.lights,"lights"),M=[],D=[];for(const P of O){const J=P.capabilities,et={};if(T.on!=null&&(et.on=!!T.on),T.brightness!=null){const lt=Number(T.brightness);Number.isFinite(lt)||In('"brightness" is a percentage, 1–100.'),J.includes("brightness")?(et.brightness=Ha(lt>1||lt===0?lt/100:lt,.05,1),et.on??=!0):M.push(`${P.name} cannot dim.`)}T.white!=null&&T.color_temperature==null&&(T.color_temperature=hr[m(T.white)]??In('"white" is warm, neutral or cool.')),T.color_temperature!=null&&(J.includes("temp")?(et.temp=Ha(Number(T.color_temperature),2200,6500),et.color=null,et.on??=!0):M.push(`${P.name} has no adjustable white.`)),T.color!=null&&(J.includes("color")?(et.color=p(T.color),et.on??=!0):M.push(`${P.name} cannot change colour.`)),T.toggle&&(et.on=!o.lights[P.id].on),Object.keys(et).length&&(n.setLight(P.id,et),D.push(P))}return!D.length&&!M.length&&In('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:D,notes:M}}function S(T){const O=_(T.acs??T.targets??T.target,t.acs,"air conditioners"),M=[],D=[];for(const P of O){const J=n.acFeatures(P.id),et={};if(T.temperature!=null){const lt=Math.round(Number(T.temperature));Number.isFinite(lt)||In('"temperature" is in °C.'),(lt<P.min||lt>P.max)&&M.push(`${P.name} goes from ${P.min} to ${P.max}°C; set to ${Ha(lt,P.min,P.max)}.`),et.target=Ha(lt,P.min,P.max)}T.mode!=null&&(J.modes.includes(T.mode)||In(`${P.name} modes: ${J.modes.join(", ")}.`),et.mode=T.mode),T.fan!=null&&(J.fans.includes(T.fan)||In(`${P.name} fan speeds: ${J.fans.join(", ")}.`),et.fan=T.fan),T.on!=null?et.on=!!T.on:Object.keys(et).length&&(et.on=!0),Object.keys(et).length&&(n.setAC(P.id,et),D.push(P))}return D.length||In('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:D,notes:M}}function L(T){const O=m(T.scene??""),M=t.scenes.find(D=>D.id===T.scene||m(D.name)===O);return M||In(`No scene "${T.scene}". Scenes: ${t.scenes.map(D=>`${D.name} [${D.id}]`).join(", ")||"none"}.`),n.applyScene(M.id),M}function b(T,O,M){return[...T.map(P=>M==="light"?`${r.get(P.room)} · ${P.name}: ${l(P)}`:`${r.get(P.room)} · ${P.name}: ${u(P)}`),...O].join(`
`)}function A(T,O){const M=T.map(J=>J.name),D=M.length>3?`${M.length} ${O==="light"?"lights":"ACs"}`:M.join(", ");if(O==="light"){const J=T.filter(Rt=>o.lights[Rt.id].on).length,et=J===T.length?"On":J===0?"Off":"Set",lt=o.lights[T[0].id],yt=T.length===1&&lt.on&&T[0].capabilities.includes("brightness")?` · ${cp(lt.brightness)}`:"";return`${et}: ${D}${yt}`}const P=o.acs[T[0].id];return P.on?`${D} → ${P.target}° ${P.mode}`:`Off: ${D}`}const R={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},H={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Nc().map(T=>T.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},E=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:R,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(hr)},color:{type:"string",description:`#rrggbb or ${Object.keys(dr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const{changed:O,notes:M}=g(T);return{text:b(O,M,"light")||M.join(`
`),summary:O.length?A(O,"light"):M[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...R,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:bp},fan:{type:"string",enum:Sp}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const{changed:O,notes:M}=S(T);return{text:b(O,M,"ac"),summary:A(O,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const O=L(T),M=t.lights.filter(D=>o.lights[D.id].on);return{text:`Scene "${O.name}" is on. Lights on now: ${M.map(D=>`${D.name} (${l(D)})`).join(", ")||"none"}.`,summary:`Scene · ${O.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const T=fE(e),O=(T.furniture||[]).map((M,D)=>({index:D,...M}));return{text:`${up}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Nc().map(M=>`  ${M.type} — [${M.footprint.join(", ")}] — ${M.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...T,furniture:O},null,1)}`,data:{plan:{...T,furniture:O},catalogue:Nc()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:fr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:H},item:H,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Wc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:ju},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Ju},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(T){const{plan:O,changes:M,warnings:D}=mE(e,T.operations);return{text:`Saved: ${M.join("; ")}. The 3D model on the user's screen is updating now.`+(D.length?`
Check: ${D.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:T.note||xE(M.join(", ")),savePlan:O}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(T){const O=typeof T.plan=="string"?JSON.parse(T.plan):T.plan;for(const P of O?.furniture||[])delete P.index;const{plan:M,warnings:D}=gE(e,O);return{text:"Saved. The 3D model on the user's screen is updating now."+(D.length?`
Check: ${D.join("; ")}.`:""),summary:T.note||"Replaced the floor plan",savePlan:M}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(T){T.room&&!t.rooms.some(P=>P.id===T.room)&&In(`No room "${T.room}".`);const O=await i?.(T.room||null);O||In("The 3D view cannot draw right now.");const[M,D]=O.split(",");return{image:{data:D,mimeType:M.slice(5).split(";")[0]},text:`The 3D model${T.room?` of ${r.get(T.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],x=(T,O)=>T.group==="read"||T.group==="control"&&O?.control!==!1||T.group==="edit"&&O?.edit!==!1;function w(T){return E.filter(O=>x(O,T)).map(({name:O,title:M,description:D,inputSchema:P,annotations:J})=>({name:O,title:M,description:D,inputSchema:P,annotations:J}))}async function B(T,O,M,D){const P=E.find(J=>J.name===T);if(!P)return k(`Unknown tool "${T}". Tools: ${w(M).map(J=>J.name).join(", ")}.`,`Unknown tool ${T}`);if(!x(P,M))return k(`The owner of this home has not allowed ${P.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${P.title}`);try{const J=await P.run(O||{});P.group==="control"&&s?.({client:D,summary:J.summary});const et=[];J.image&&et.push({type:"image",...J.image}),et.push({type:"text",text:J.text});const lt={content:et,isError:!1,summary:J.summary,quiet:J.quiet||!1};return J.data&&(lt.structuredContent=J.data),J.savePlan&&(lt.savePlan=J.savePlan),J.undo&&(lt.undo=!0),lt}catch(J){return!(J instanceof td)&&!(J instanceof F0)&&!(J instanceof SyntaxError)&&console.error(J),k(J.message,`${P.title} failed: ${J.message.length>80?`${J.message.slice(0,78)}…`:J.message}`)}}function k(T,O){return{content:[{type:"text",text:`Error: ${T}`}],isError:!0,summary:O}}function X(T,O,M,D){const[P,J,et,lt]=T,yt=(Y,Q)=>({text:`${Y}

${q(O)}`,summary:Q,ok:!0}),Rt=(Y,Q=400)=>({text:`Not done: ${Y}

The guide with every link: ${O}`,status:Q,ok:!1,summary:`Link refused: ${Y}`});try{if(P==="state"||!P)return{text:`${d()}

${q(O)}`,summary:"Looked at the home",ok:!0};if(M?.control===!1)return Rt("the owner has not allowed controlling devices through this link.",403);let Y;if(P==="light"){const Q={lights:[J]};if(et==="on"||et==="off")Q.on=et==="on";else if(et==="toggle")Q.toggle=!0;else if(et==="brightness")Q.brightness=Number(lt);else if(hr[et])Q.color_temperature=hr[et];else if(et==="kelvin")Q.color_temperature=Number(lt);else if(et==="color")Q.color=lt;else return Rt(`unknown light action "${et}".`);return Y=g(Q),s?.({client:D,summary:A(Y.changed,"light")}),yt(`Done.
${b(Y.changed,Y.notes,"light")}`,A(Y.changed,"light"))}if(P==="ac"){const Q={acs:[J]};if(et==="on"||et==="off")Q.on=et==="on";else if(et==="temp")Q.temperature=Number(lt);else if(et==="mode")Q.mode=lt;else if(et==="fan")Q.fan=lt;else return Rt(`unknown AC action "${et}".`);return Y=S(Q),s?.({client:D,summary:A(Y.changed,"ac")}),yt(`Done.
${b(Y.changed,Y.notes,"ac")}`,A(Y.changed,"ac"))}if(P==="scene"){const Q=L({scene:J});return s?.({client:D,summary:`Scene · ${Q.name}`}),yt(`Done. Scene "${Q.name}" is on.`,`Scene · ${Q.name}`)}if(P==="room"||P==="all"){const Q=P==="room"?J:"all",[Tt,Vt]=P==="room"?[et,lt]:[J,et];if(P==="all"&&Tt==="off"){n.setAllLights(!1);for(const Ct of t.acs)n.setAC(Ct.id,{on:!1});return s?.({client:D,summary:"Everything off"}),yt("Done. Every light and air conditioner is off.","Everything off")}if(Tt==="lights"&&(Vt==="on"||Vt==="off")){Y=g({lights:[Q],on:Vt==="on"});const Ct=`${Vt==="on"?"On":"Off"}: ${Q==="all"?"all lights":`${r.get(Q)||Q} lights`}`;return s?.({client:D,summary:Ct}),yt(`Done.
${b(Y.changed,Y.notes,"light")}`,Ct)}if(Tt==="acs"&&(Vt==="on"||Vt==="off")){Y=S({acs:[Q],on:Vt==="on"});const Ct=`${Vt==="on"?"On":"Off"}: ${Q==="all"?"all ACs":`${r.get(Q)||Q} ACs`}`;return s?.({client:D,summary:Ct}),yt(`Done.
${b(Y.changed,Y.notes,"ac")}`,Ct)}}return Rt(`"${T.join("/")}" is not an action link.`,404)}catch(Y){return Y instanceof td||console.error(Y),Rt(Y.message)}}const q=T=>`The home now:
${d()}

All actions: ${T}`;function N(T){const O=[T?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",T?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${O.length?` and ${O.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(T?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function z(T,O){const M=O?.control!==!1,D=O?.edit!==!1,P=[];if(P.push(`# House Control — ${t.name}`,""),P.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),P.push("## Rules",""),P.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),P.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),P.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),P.push("- Air conditioners may be infrared: the state below is what was last sent to them."),M||P.push("- The owner made this link read-only for devices: you can look, but not switch anything."),P.push(""),P.push("## How to act",""),P.push("Use the first of these that you can:",""),P.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${T}/mcp\` (Streamable HTTP, no sign-in). Tools: ${w(O).map(J=>J.name).join(", ")}.`),P.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${T}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${T}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${T}/api/tools\`; OpenAPI: \`${T}/openapi.json\`.`),P.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${T}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),P.push(""),P.push("## The home right now","","```",d(),"```",""),P.push(`Fresh state at any time: ${T}/do/state`,""),M){P.push("## Action links",""),P.push("### Everything"),P.push(`- All lights on: ${T}/do/all/lights/on`),P.push(`- All lights off: ${T}/do/all/lights/off`),t.acs.length&&P.push(`- Every air conditioner off: ${T}/do/all/acs/off`),P.push(`- Everything off (lights and air conditioners): ${T}/do/all/off`);for(const J of t.scenes)P.push(`- Scene "${J.name}": ${T}/do/scene/${encodeURIComponent(J.id)}`);for(const J of t.rooms){const et=t.lights.filter(yt=>yt.room===J.id),lt=t.acs.filter(yt=>yt.room===J.id);if(!(!et.length&&!lt.length)){P.push("",`### ${J.name}`),et.length>1&&P.push(`- All ${J.name} lights: on ${T}/do/room/${J.id}/lights/on · off ${T}/do/room/${J.id}/lights/off`);for(const yt of et){const Rt=`${T}/do/light/${encodeURIComponent(yt.id)}`,Y=[`on ${Rt}/on`,`off ${Rt}/off`];if(yt.capabilities.includes("brightness"))for(const Q of[10,30,50,75,100])Y.push(`${Q}% ${Rt}/brightness/${Q}`);if(yt.capabilities.includes("temp"))for(const Q of Object.keys(hr))Y.push(`${Q} white ${Rt}/${Q}`);if(yt.capabilities.includes("color"))for(const Q of Object.keys(dr))Y.push(`${Q} ${Rt}/color/${Q}`);P.push(`- ${yt.name} [${l(yt)}]: ${Y.join(" · ")}`)}for(const yt of lt){const Rt=`${T}/do/ac/${encodeURIComponent(yt.id)}`,Y=n.acFeatures(yt.id),Q=[];for(let Tt=Math.max(yt.min,17);Tt<=Math.min(yt.max,28);Tt++)Q.push(`${Tt}° ${Rt}/temp/${Tt}`);P.push(`- ${yt.name} [${u(yt)}]: on ${Rt}/on · off ${Rt}/off`),P.push(`  - temperature (switches it on): ${Q.join(" · ")}`),P.push(`  - mode: ${Y.modes.map(Tt=>`${Tt} ${Rt}/mode/${Tt}`).join(" · ")}`),P.push(`  - fan: ${Y.fans.map(Tt=>`${Tt} ${Rt}/fan/${Tt}`).join(" · ")}`)}}}P.push("")}if(D){P.push("## Changing the home itself (the 3D model)",""),P.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),P.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${T}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),P.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),P.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),P.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const J=t.rooms[0]?.id||"living";P.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${J}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),P.push(up,"")}return P.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),P.join(`
`)}return{async handle(T){const{op:O,permissions:M,base:D,client:P}=T;switch(O){case"tools":return{tools:w(M)};case"call":return B(T.tool,T.arguments,M,P);case"guide":return{text:z(D,M)};case"instructions":return{text:N(M)};case"link":return X(T.path||[],D,M,P);default:return{error:`Unknown request ${O}`}}}}}const xE=n=>n.charAt(0).toUpperCase()+n.slice(1),up=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,yE=720,dp=360,hp=480,ME=600;function bE(n,t,e,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(hp,Math.max(dp,n/2));return{kind:"split",start:n-s,end:n-s}}if(e&&e.width>0&&e.height>e.width)return{kind:"split",start:e.x,end:e.x+e.width};if(e&&e.height>0)return{kind:"table",start:e.y,end:e.y+e.height};if(n>=yE&&n>t*.8){const s=Math.min(hp,Math.max(dp,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=ME&&t>n?{kind:"stack",start:Math.round(t/2)}:{kind:"stack",start:null}}const SE=(n,t)=>n&&t&&n.kind===t.kind&&n.start===t.start&&n.end===t.end;function wE(n,t,e){const{kind:i,id:s}=e;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:e.on??!n.state.lights[s].on});break;case"room":{const o=t.lights.filter(a=>a.room===s).map(a=>a.id),r=e.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(e.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:e.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(e.target)&&n.setAC(s,{target:e.target});break;default:return!1}return!0}const EE=900;let Oc=0,fp=0;function TE(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function pp(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function mp(n,t){try{const e=t.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new e(t,{bubbles:!0}))}catch{}}const Fc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function AE(){const n=TE();if(n){for(const t of["pointerdown","pointermove","keydown"])window.addEventListener(t,e=>{const i=performance.now();if(pp(n)){mp(n,t),Oc=i+EE,Fc(e);return}if(i<Oc){Fc(e);return}t!=="pointermove"&&i-fp>1e3&&(fp=i,mp(n,t))},{capture:!0,passive:!1});for(const t of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(t,e=>{(performance.now()<Oc||pp(n))&&Fc(e)},{capture:!0,passive:!1})}}Od();dl();const kc=[62,50],Lo=document.getElementById("app");$n&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const t=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));$n&&t&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${t}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function Bc(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),t=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),t}function CE(n,t){const e=new URL(location.href);e.searchParams.set("mode",n),t&&e.searchParams.set("room",t),location.href=e.toString()}function RE(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Er(n,t){console.error(t),Lo.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(t?.message||t)))),String(t?.message||t)}async function PE(){let n,t;try{t=await id(),n=sd(structuredClone(t))}catch(M){Er("Could not open this home",M);return}Pw(n.theme);const e=Lm(n);nm(n);const i=[...n.lights,...n.acs].some(Nn);if(!e.restored&&!i){const M=n.scenes.find(D=>D.id==="cozy")||n.scenes[1]||n.scenes[0];M&&e.applyScene(M.id),n.acs[0]&&e.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=dE(Lo,n,e,{onFocus:M=>s?.focus(M),onSunMode:()=>f(),onMenu:(M,D)=>{if(D!=="escape"){if(D!=="agent")if(D==="scan")CE("scan",o.room!=="all"?o.room:null);else if(D==="kiosk"){const{on:P,ok:J}=Fw();o.setKioskIcon(P),o.toast(J?P?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else D==="layout"?o.openSheet({kind:"display"}):RE()}}});try{let M=function(P){if(P.kind==="ac"||P.kind==="group"){o.openSheet({kind:P.kind,id:P.id});return}const J=e.lightCfg.get(P.id);if(J.dumb||J.plate&&!Nn(J)){D(P);return}o.openSheet({kind:"light",id:P.id})},D=function(P){if(P)if(P.kind==="light"){const J=e.lightCfg.get(P.id);if(["leak","gas","co2"].includes(J.type)){o.safetyTap(J);return}if(["valve","siren"].includes(J.type)){o.confirmPower(J,!e.state.lights[J.id]?.on,()=>{e.toggleLight(J.id)});return}if(!n.explainSwitches&&(J.dumb||J.plate&&!Nn(J))){const et=J.dumb&&J.poweredBy?e.lightCfg.get(J.poweredBy):null,lt=et?et.id:P.id;o.confirmPower(e.lightCfg.get(lt),!e.state.lights[lt]?.on,()=>{e.toggleLight(lt);for(const yt of n.lights)yt.poweredBy===lt&&s.highlight(yt.id,2)});return}if(J.dumb){const et=J.poweredBy&&e.lightCfg.get(J.poweredBy);et&&s.highlight(et.id),o.toast(et?`${J.name} is powered by ${et.name}${Nn(et)?"":" (a plain switch)"}`:`${J.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(J.plate&&!Nn(J)){s.highlight(J.id,2);const et=n.lights.filter(lt=>lt.poweredBy===J.id).map(lt=>lt.name);o.toast(`${J.name} is a plain switch${et.length?` for ${et.join(", ")}`:""}`);for(const lt of n.lights)lt.poweredBy===J.id&&s.highlight(lt.id,2);return}o.confirmPower(J,!e.state.lights[P.id].on,()=>{e.toggleLight(P.id);for(const et of n.lights)et.poweredBy===P.id&&s.highlight(et.id,2)})}else P.kind==="ac"?o.openSheet(P):P.kind==="room"&&o.selectRoom(P.id)};s=b0(o.canvas,n,e,{background:Wu().bg,level:LE(n),onLevel(P){o.levelShown(P);try{localStorage.setItem(B0(n),P)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:P=>{if(os.low||os.source==="pinned"||M0())return;const J=Bu(ku.low);s?.setGraphics({...J}),dl(),o.toast(`Switched to Low power for smooth motion on this device (${P} fps). Display settings change it back.`)},onPick:P=>D(P),onAmbiguous:(P,J,et)=>o.choose(P,J,lt=>et==="hold"?M(lt):D(lt),{onHover:lt=>{lt?.kind==="light"&&s.highlight(lt.id,1.2)}}),onHold:P=>M(P)})}catch(M){Er("3D view failed to start",M);return}o.attach(s),kw(),dm(n,(M,D)=>s.setPresence(M,D));let r=new Map;s2(n,{sources(M){o.setTimerSources(M);const D=new Map;for(const[P,J]of M)D.set(J.entity,[...D.get(J.entity)||[],P]);r=new Map;for(const P of D.values()){const J=P.filter(et=>!n.lights.find(lt=>lt.id===et)?.plate);for(const et of J.length?J:P)r.set(et,!0)}},tick(M){o.setTimers(M),s.setTimers(new Map([...M].filter(([D])=>r.has(D))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",u={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let c="auto";try{const M=localStorage.getItem(l);(M==="day"||M==="night")&&(c=M)}catch{}let h=null;function d(){a||(s.setSun(c==="auto"?h:u[c]),o.setSunMode(c))}function f(){c={auto:"day",day:"night",night:"auto"}[c];try{c==="auto"?localStorage.removeItem(l):localStorage.setItem(l,c)}catch{}d()}if(Cw(M=>{s?.setBackground?.(M.bg),o.themeChanged?.()}),(n.showWeather!==!1||n.weatherFx!==!1)&&um(M=>{o.setWeather(M),n.weatherFx!==!1&&s.setWeather(M&&!M.stale?M:null)},{entity:n.weather||null}),a){const[M,D]=a.split(",").map(Number);s.setSun({azimuth:M,elevation:D})}else cm(M=>{h=M,c==="auto"&&s.setSun(M)}),d();const m=am(n).map((M,D)=>({...M,color:ul[D%ul.length]}));m.length&&(s.setGroups(m),o.setGroups(m,{toggle:(M,D)=>lm(M.id,D).catch(P=>o.toast(`${M.name}: ${P.message||P}`)),show:(M,D)=>s.showGroup(M.id,D)}));const _=document.documentElement,[p,g,S,L]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let b=window.__HOUSE_BOOT__?.fold||(L?{x:p,y:g,width:S,height:L}:null),A=null,R=innerWidth>=600;function H(){if(!$n)return;const M=bE(innerWidth,innerHeight,b,_0()),D=innerWidth>=600;if(A&&D&&!R&&s.intro(),R=D,SE(A,M))return;const P=A&&A.kind!==M.kind;A=M,_.classList.toggle("split",M.kind==="split"),_.classList.toggle("table",M.kind==="table");for(const[J,et]of[["--split-start",M.start],["--split-end",M.end]])et==null?_.style.removeProperty(J):_.style.setProperty(J,`${Math.round(et)}px`);P&&(o.relayout(),X())}ui.setFold=M=>{b=M||null,H()},window.addEventListener("house3d:layout",H),window.addEventListener("resize",H),H();const E=n.levels.length>1?44:0,x=n.hideRoomList===!0;_.classList.toggle("no-list",x);const w=n.scenesDock;_.dataset.dock=w;let B=0;function k(){let M=0;try{const D=window.frameElement;if(D){const P=window.parent.visualViewport?.height||window.parent.innerHeight;M=Math.max(0,Math.min(innerHeight*.5,Math.round(D.getBoundingClientRect().bottom-P)))}}catch{}M!==B&&(B=M,document.documentElement.style.setProperty("--frame-cut",`${M}px`),X())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(k)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(k)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(k),{capture:!0,passive:!0})}catch{}function X(){const M=$n?50+Bc():kc[0],D=innerWidth<600;x&&D?s.setInsets(Bc()+140,E+86+B):x&&w==="top"?s.setInsets(M+84,E):x&&w==="bottomRight"?s.setInsets(M,E+90):x?s.setInsets(M,E,w==="rail"?84:112):$n?s.setInsets(50+Bc(),(A?.kind==="stack"?36:0)+E):s.setInsets(kc[0],kc[1]+E)}X(),k(),setTimeout(k,800),new ResizeObserver(()=>{k(),$n?X():s.resize()}).observe(o.canvas);const q=()=>{s.setRunning(!0),s.intro()},N=()=>{s.setRunning(!1)};if(ui.shown=q,ui.hidden=()=>{N(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},ui.setNotch=M=>o.setNotch(M),$n){let M=null;window.addEventListener("pointerdown",D=>{const P=A?.kind==="split"?A.end:0;M=D.clientX>=P&&D.clientX-P<28?{x:D.clientX,y:D.clientY}:null},!0),window.addEventListener("pointerup",D=>{const P=M&&D.clientX-M.x>56&&Math.abs(D.clientY-M.y)<80;M=null,P&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{M=null},!0)}ui.applyRemote=M=>e.applyRemote(M),e.onSettled=sm,om(M=>e.applyRemote(M)),ui.adopt=M=>e.adopt(M),ui.share=()=>e.share(),ui.widget=M=>{e.source="Widget";try{for(const D of[].concat(M))wE(e,n,D)}finally{e.source=null}},ui.openDevice=M=>{e.acCfg.has(M)?o.openSheet({kind:"ac",id:M}):e.lightCfg.has(M)?o.openSheet({kind:"light",id:M}):n.rooms.some(D=>D.id===M)&&(o.closeSheet(),o.selectRoom(M))};const z=_E({store:e,config:n,raw:t,render:M=>DE(n,e,M),onAction:({client:M,summary:D})=>{D&&o.toast(D,M||"AI")}});ui.agent=async M=>{e.source=M.client||"AI";try{return JSON.stringify(await z.handle(M))}finally{e.source=null}},ui.agentLive=M=>o.setAgentLive(!!M),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,ui.openAtLogin=M=>{},e.onDeviceError=(M,D)=>{const P=e.lightCfg.get(M)?.name||e.acCfg.get(M)?.name||M;o.toast(`${P}: ${D}`)};const T=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?N():T());for(const M of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(M,T,{passive:!0});const O=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");e.acCfg.has(O)?o.openSheet({kind:"ac",id:O}):e.lightCfg.has(O)&&o.openSheet({kind:"light",id:O}),q(),e.summary(),window.__house={store:e,world:s,panel:o,config:n}}const B0=n=>`house.level:${n.name}`;function LE(n){try{return localStorage.getItem(B0(n))}catch{return null}}async function DE(n,t,e){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=b0(i,n,t,{onHover(){},onPick(){}}),o.setInsets(0,0),e&&o.focus({kind:"room",id:e}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}AE();const Ga=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";Ga==="editor"?(document.documentElement.classList.add("mode-editor"),$r(()=>import("./editor-DFyR1oXB.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(Lo)).catch(n=>Er("Editor failed to start",n))):Ga==="scan"?(document.documentElement.classList.add("mode-scan"),$r(()=>import("./scan-BpMx6Mqi.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(Lo)).catch(n=>Er("Scan page failed to start",n))):Ga==="agent"?$r(()=>import("./console-CFNiyZER.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(Lo)).catch(n=>Er("AI Access failed to start",n)):Ga==="island"?(document.documentElement.classList.add("mode-island"),$r(()=>import("./island-CRgWpH0Z.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(Lo)).catch(n=>console.error(n))):PE();export{Pw as A,Wu as B,Wt as C,Lm as D,Ja as E,cl as F,IE as L,Hn as M,Fs as N,os as Q,Jd as R,UE as S,Zs as T,pm as W,Am as a,OE as b,Mp as c,id as d,nd as e,$n as f,Ge as g,v as h,bt as i,Nn as j,b0 as k,Sm as l,JM as m,sd as n,gm as o,Gn as p,ui as q,vm as r,bm as s,FE as t,kE as u,W2 as v,$2 as w,fr as x,Wc as y,NE as z};

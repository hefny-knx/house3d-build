const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-Dzqv8wNW.js","./editor-BJSQDGUr.css","./scan-DcgK6KgL.js","./scan-DrPONqNR.css","./console-K9KtdT7F.js","./console-keppEKOa.css","./island-BT2oRkpY.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const j0="modulepreload",Q0=function(n,t){return new URL(n,t).href},ju={},Kr=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),d=l?.nonce||l?.getAttribute("nonce");s=r(e.map(c=>{if(c=Q0(c,i),c in ju)return;ju[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const p=a[_];if(p.href===c&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":j0,h||(m.as="script"),m.crossOrigin="",m.href=c,d&&m.setAttribute("nonce",d),document.head.appendChild(m),h)return new Promise((_,p)=>{m.addEventListener("load",_),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},au="homeassistant";function Be(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const qa=(n,t,e)=>Math.min(e,Math.max(t,n)),tm=(n,t,e)=>"#"+[n,t,e].map(i=>Math.round(qa(i,0,255)).toString(16).padStart(2,"0")).join(""),em=n=>{const t=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!t)return null;const e=parseInt(t[1],16);return[e>>16&255,e>>8&255,e&255]},Ml=n=>!n||n.state==="unavailable"||n.state==="unknown";function wp(n=[]){const t={};for(const[e,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(t[e]=s)}return t}const nm=["auto","low","medium","high","turbo"],im={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Sp(n=[]){const t={};for(const[e,i]of Object.entries(im)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(t[e]=s)}return t}function sm(n){if(Ml(n))return null;const t=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(t.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:qa(s,.05,1)}:{on:!1}}if(n.entity_id?.startsWith("valve."))return{on:["open","opening"].includes(n.state)};if(n.entity_id?.startsWith("sensor.")){const i=Number(n.state);return Number.isFinite(i)?{on:i>=1200,value:i}:null}const e={on:n.state==="on"};return n.state==="on"&&Number.isFinite(t.brightness)&&(e.brightness=qa(t.brightness/255,.05,1)),t.color_mode==="color_temp"&&Number.isFinite(t.color_temp_kelvin)?(e.temp=qa(t.color_temp_kelvin,2200,6500),e.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(t.color_mode)&&Array.isArray(t.rgb_color)&&(e.color=tm(...t.rgb_color)),e}function om(n){if(Ml(n))return null;const t=n.attributes||{},e=wp(t.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(t.hvac_action==="idle"||t.hvac_action==="off");const s=Object.entries(e).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(t.temperature)?i.target=t.temperature:Number.isFinite(t.target_temp_low)&&Number.isFinite(t.target_temp_high)&&(i.target=Math.round((t.target_temp_low+t.target_temp_high)/2)),Number.isFinite(t.current_temperature)&&(i.roomTemp=t.current_temperature);const o=Sp(t.fan_modes),r=Object.entries(o).find(([,c])=>c===t.fan_mode)?.[0];r&&(i.fan=r);const a=t.swing_modes||[];t.swing_mode&&a.length&&(i.swing=t.swing_mode==="off"?"off":"swing");const l=t.preset_modes||[];l.includes("sleep")&&(i.sleep=t.preset_mode==="sleep"),l.includes("eco")&&(i.eco=t.preset_mode==="eco");const d={modes:["cool","heat","dry","fan","auto"].filter(c=>e[c]),fans:nm.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:d}}function rm(n){if(Ml(n))return null;const t=Number(n.state);return Number.isFinite(t)?n.attributes?.unit_of_measurement==="°F"?(t-32)*5/9:t:null}const Qu="script.light_soft_fade",am=.6;function lm([n,t,e]){const i=Math.max(n,t,e)/255,s=Math.min(n,t,e)/255,o=i-s,[r,a,l]=[n/255,t/255,e/255];let d=0;return o>0&&(d=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(d*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function cm(n,t,e,i){const s=t?.attributes||{},o={};if(e)o.hs=lm(e);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(t?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(t?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:t?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function dm(n,t,e,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(u,f={},m=o)=>[m,u,{...r,...f}];if(o==="valve")return typeof t.on!="boolean"?[]:[a(t.on?"open_valve":"close_valve")];if(o==="binary_sensor"||o==="sensor")return[];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player"||o==="siren")return typeof t.on!="boolean"?[]:[a(t.on?"turn_on":"turn_off")];if(o==="cover")return t.on===!1?[a("close_cover")]:Number.isFinite(t.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(t.brightness*100)})]:t.on===!0||Number.isFinite(t.brightness)?[a("open_cover")]:[];if(o==="light"){if(t.on===!1)return[a("turn_off")];const u={};Number.isFinite(t.brightness)&&(u.brightness_pct=Math.round(t.brightness*100)),Number.isFinite(t.temp)&&(u.color_temp_kelvin=Math.round(t.temp));const f=em(t.color);if(f&&(u.rgb_color=f),!Object.keys(u).length&&t.on!==!0)return[];const m=Object.keys(u).length&&s?.[Qu]?cm(t,i,f,e):null;return m?[["script","turn_on",{entity_id:Qu,variables:{lights:n,to:m,seconds:am}}]]:[a("turn_on",u)]}if(o!=="climate")return[];const l=i?.attributes||{},d=wp(l.hvac_modes),c=Sp(l.fan_modes),h=[];if(t.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(t.on===!0||t.mode){const u=!i||i.state==="off",f=Number.isFinite(e?.roomTemp)&&Number.isFinite(e?.target)&&e.roomTemp<e.target?"heat":"cool",m=t.mode||(u?f:e?.mode)||f,_=d[m]||Object.values(d)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(t.target)&&h.push(a("set_temperature",{temperature:t.target})),t.fan&&c[t.fan]&&h.push(a("set_fan_mode",{fan_mode:c[t.fan]})),t.swing&&h.push(a("set_swing_mode",{swing_mode:t.swing==="off"?"off":"on"}));for(const u of["sleep","eco"])typeof t[u]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:t[u]?u:"none"}));return h}const Mr=new Map;function um(n){Mr.clear();const t=e=>e?.service===au&&e.id?e.id:null;for(const e of n.lights)t(e.link)&&Mr.set(e.id,{kind:"light",entity:e.link.id});for(const e of n.acs)(t(e.link)||t(e.sensor))&&Mr.set(e.id,{kind:"ac",entity:t(e.link),sensor:t(e.sensor)})}async function hm({id:n,patch:t,state:e}){const i=Mr.get(n),s=Be();if(!i?.entity||!s)return;const o=dm(i.entity,t,e,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:d,...c}=l;await s.callService(r,a,c,{entity_id:d})}}const Ep=new Set,fm=n=>{Ep.add(n)};function pm(n,{interval:t=250}={}){const e=new Map;let i=!0;const s=()=>{const r=Be();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[d,c]of Mr){const h=c.entity?r.states[c.entity]:null,u=c.sensor?r.states[c.sensor]:null,f=e.get(d);if(Ep.delete(d)||i||!f||f.s!==h||f.t!==u)if(e.set(d,{s:h,t:u}),c.kind==="light"){const p=sm(h);p&&(a.lights[d]=p,l=!0)}else{const p=h?om(h):null,g=p?{...p.ac}:{},b=rm(u);b!=null&&(g.roomTemp=b),Object.keys(g).length&&(a.acs[d]=g,l=!0),p&&(a.features[d]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,t);return()=>clearInterval(o)}function mm(){const n=Be();if(!n)return[];const t=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},e=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:au,id:i,name:a.friendly_name||i,room:t(i),online:!Ml(s)};if(r==="light"){const d=a.supported_color_modes||[],c=[];d.some(h=>h!=="onoff")&&c.push("brightness"),d.includes("color_temp")&&c.push("temp"),d.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&c.push("color"),e.push({...l,kind:"light",capabilities:c,detail:`light · ${d.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))e.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const d=a.supported_features&4?["brightness"]:[];e.push({...l,kind:"light",capabilities:d,detail:`cover · ${a.device_class||"cover"}${d.length?" · position":""}`})}else r==="media_player"?e.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="valve"||r==="siren"?e.push({...l,kind:"light",capabilities:[],detail:r==="valve"?`valve · ${a.device_class||"open/close"}`:"siren"}):r==="binary_sensor"&&["moisture","gas","smoke","carbon_monoxide","safety","problem"].includes(a.device_class)?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class} sensor`}):r==="sensor"&&(a.device_class==="carbon_dioxide"||/ppm/i.test(a.unit_of_measurement||""))?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class||"air"} sensor · ${a.unit_of_measurement||""}`}):r==="climate"?e.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&e.push({...l,kind:"sensor",detail:"temperature sensor"})}return e.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const Xc="house3d-data";async function Tp(){const n=Be();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:Xc}))?.house3d_plan||null}catch{return null}}async function qc(n){const t=Be();if(!t?.callWS)throw new Error("Open this page from Home Assistant to save");if(!t.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let e=null;try{e=(await t.callWS({type:"lovelace/config",url_path:Xc}))?.house3d_plan||null}catch{}await t.callWS({type:"lovelace/config/save",url_path:Xc,config:{views:[],house3d_plan:n,house3d_plan_prev:e,saved:new Date().toISOString(),by:t.user?.name||null}})}function gm(n){const t=Be();if(!t)return[];const e=new Map;for(const o of n.lights)o.link?.service===au&&o.link.id&&e.set(o.link.id,[...e.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=t.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(t.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>e.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function vm(n,t){const e=Be();if(!e)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await e.callService(i,t?"turn_on":"turn_off",{},{entity_id:n})}function _m(n,{interval:t=5e3}={}){let e=null;const i=()=>{const o=Be()?.states?.["sun.sun"];!o||o===e||(e=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,t);return()=>clearInterval(s)}function th(){const n=Be()?.config||{},t=(n.location_name||"").trim();if(t&&!/^(home|my home|house)$/i.test(t))return t;const e=n.time_zone||"";return e.includes("/")?e.split("/").pop().replace(/_/g," "):""}function xm(n,{entity:t=null,interval:e=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const u=Be()?.states||{};return t&&u[t]?t:Object.keys(u).find(f=>f.startsWith("weather."))||null},l=()=>{const u=r&&Be()?.states?.[r];if(!u){n(null);return}if(u.state==="unavailable"||u.state==="unknown"){let _=null;try{_=JSON.parse(localStorage.getItem("house3d.lastWeather")||"null")}catch{}n(_&&Date.now()-_.at<12*36e5?{..._,stale:!0,city:th()}:null);return}const f=u.attributes||{},m={entity:r,condition:u.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:th()};try{localStorage.setItem("house3d.lastWeather",JSON.stringify({...m,at:Date.now()}))}catch{}n(m)},d=async()=>{const u=Be()?.connection;if(!(!u||!r||o))try{o=await u.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},c=()=>{const u=a();if(u!==r){r=u;try{o?.()}catch{}o=null,s=null,d()}const f=r&&Be()?.states?.[r];f!==i&&(i=f,l())};c();const h=setInterval(c,e);return()=>{clearInterval(h);try{o?.()}catch{}}}const nn=n=>Be()?.states?.[n]||null;function eh(n){const t=Be();return t?.devices?.[t?.entities?.[n]?.device_id]?.model||""}async function Zr(n,t,e={}){const i=Be();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",t,e,{entity_id:n})}async function xs(n,t,e={},i=null){const s=Be();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,t,e,i?{entity_id:i}:void 0)}function ym(n,t,{interval:e=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=Be()?.states;if(l)for(const d of i){const c=l[d.distance];let h=c?Number(c.state):NaN;const u=c?.attributes?.unit_of_measurement;u==="cm"?h/=100:u==="mm"?h/=1e3:u==="ft"&&(h*=.3048);const f={present:o(l[d.presence]),moving:o(l[d.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[d.inBed])},m=JSON.stringify(f);s.get(d.id)!==m&&(s.set(d.id,m),t(d.id,f))}};r();const a=setInterval(r,e);return()=>clearInterval(a)}const Yc=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","leak","gas","co2","valve","siren"],Mm=["switch","outlet"],bm=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],ZE=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],wm=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter","gas","co2","valve","siren"],Sm=["curtain","shutter"],Em=n=>bm.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(t=>t==="color"||t==="temp"),Tm=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},nh=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter","leak","gas","co2","valve","siren"],Ap=["leak","gas","co2"],Am=[...Ap,"valve","siren"],Cm={switch:1.2,outlet:.3},Jr={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},Rm={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},Pm={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},ih={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function Lm([n,t],e=[],i=null){let s=null;for(const o of e){if(!(o.type in Jr)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??Pm[o.type])+.04,a=Rm[o.type]+.04,l=(o.rot||0)*Math.PI/180,d=n-o.pos[0],c=t-o.pos[1],h=d*Math.cos(l)-c*Math.sin(l),u=d*Math.sin(l)+c*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(u)>a/2)continue;const f=typeof Jr[o.type]=="function"?Jr[o.type](o):Jr[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function sh([n,t],e,i=[]){const s=(l,d)=>e.some(c=>l>c.x&&l<c.x+c.w&&d>c.z&&d<c.z+c.d),o=(l,d)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&d>=Math.min(c.from[1],c.to[1])-.01&&d<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of e){const d=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,h,u,f,[m,_],p]of d)for(let g=c+.1;g<=h-.1+1e-6;g+=a){const[b,R]=f==="x"?[g,u]:[u,g];if(s(b+m*.06,R+_*.06)||o(b,R))continue;const M=Math.hypot(n-b,t-R);(!r||M<r.d)&&(r={d:M,pos:[Math.round(b*1e3)/1e3,Math.round(R*1e3)/1e3],rot:p})}}return r}const oh=["north","south","east","west"];class Kc extends Error{}const Zc=Yc,Lr=["tuya","link","sensor"];function Dm(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Nn=n=>!!Dm(n),JE={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},vr=["oak","walnut","tile","stone","marble","carpet","paving","grass"],il=.3;function lu(n){const t=Array.isArray(n?.levels)?n.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:"Ground floor"}]}async function cu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await Tp();if(i)return i}const t=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",e=await fetch(`./plans/${t}.json`,{cache:"no-cache"});if(!e.ok)throw new Kc(`Plan "${t}" not found (HTTP ${e.status})`);try{return await e.json()}catch(i){throw new Kc(`Plan "${t}" is not valid JSON: ${i.message}`)}}async function jE(){return du(await cu())}function dn(n,t){if(!n)throw new Kc(t)}const jr=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function du(n){dn(n&&typeof n=="object","Plan must be a JSON object"),dn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const t=new Set,e=(x,w)=>{dn(typeof x=="string"&&x,`${w} is missing an "id"`),dn(!t.has(x),`Duplicate id "${x}"`),t.add(x)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=lu(n).map(x=>{dn(!s.has(x.id),`Duplicate floor id "${x.id}"`),s.add(x.id);const w=Number.isFinite(x.wallHeight)&&x.wallHeight>0?x.wallHeight:i,B={id:x.id,name:x.name||x.id,wallHeight:w,elevation:o,wallColor:[x.wallColor,n.wallColor].find(k=>typeof k=="string"&&/^#[0-9a-f]{6}$/i.test(k))||null};return o+=w+il,B}),a=r[0].id,l=(x,w)=>x.level==null?a:(dn(s.has(x.level),`${w} is on unknown floor "${x.level}"`),x.level),d=[],c=n.rooms.map(x=>{e(x.id,"A room"),dn(Array.isArray(x.rect)&&x.rect.length===4&&x.rect.every(Number.isFinite),`Room "${x.id}" needs "rect": [x, z, width, depth]`);const[w,B,k,V]=x.rect;return dn(k>0&&V>0,`Room "${x.id}" has an empty rect`),{id:x.id,partOf:x.partOf||null,name:x.name||x.id,x:w,z:B,w:k,d:V,floor:x.floor||"oak",level:l(x,`Room "${x.id}"`),hidden:x.hidden===!0,active:x.active!==!1,showHuman:x.showHuman!==!1,outdoor:x.outdoor===!0}}),h=new Map(c.filter(x=>!x.partOf).map(x=>[x.id,x]));for(const x of c){const w=x.partOf?h.get(x.partOf):x;dn(w,`Room "${x.id}" is part of unknown room "${x.partOf}"`),d.push({id:w.id,part:x.id,name:w.name,x:x.x,z:x.z,w:x.w,d:x.d,floor:x.partOf?w.floor:x.floor,level:w.level,active:w.active,outdoor:w.outdoor})}const u=[...h.values()].map(x=>{const w=d.filter(N=>N.id===x.id),B=Math.min(...w.map(N=>N.x)),k=Math.min(...w.map(N=>N.z)),V=Math.max(...w.map(N=>N.x+N.w)),W=Math.max(...w.map(N=>N.z+N.d));return{id:x.id,name:x.name,x:B,z:k,w:V-B,d:W-k,floor:x.floor,level:x.level,hidden:x.hidden,active:x.active,showHuman:x.showHuman}}),f=new Set(u.map(x=>x.id)),m=new Map(c.map(x=>[x.id,x.partOf||x.id])),_=new Map(u.map(x=>[x.id,x.level])),p=(n.openings||[]).map((x,w)=>(dn(jr(x.from)&&jr(x.to),`Opening #${w+1} needs "from" and "to" points`),dn(x.from[0]===x.to[0]||x.from[1]===x.to[1],`Opening #${w+1} must be axis-aligned`),{type:x.type||"door",from:x.from,to:x.to,sill:x.sill??.85,head:x.head??2.1,level:l(x,`Opening #${w+1}`)})),g=(n.lights||[]).map(x=>{const w={...x,room:m.get(x.room)??x.room};return e(w.id,"A light"),dn(f.has(w.room),`Light "${w.id}" refers to unknown room "${w.room}"`),dn(Yc.includes(w.type),`Light "${w.id}" has unknown type "${w.type}" (use ${Yc.join(", ")})`),dn(jr(w.pos),`Light "${w.id}" needs "pos": [x, z]`),{...w,name:w.name||w.id,rot:w.rot||0,capabilities:w.capabilities||[],level:_.get(w.room),...R(w)}}),b=new Set(g.map(x=>x.id));for(const x of g)dn(!x.poweredBy||b.has(x.poweredBy),`"${x.id}" is powered by unknown "${x.poweredBy}"`),dn(x.poweredBy!==x.id,`"${x.id}" cannot power itself`);function R(x){const w=Mm.includes(x.type),B=!!(x.link?.id||x.tuya?.deviceId),k=Sm.includes(x.type),V={plate:w,dumb:!w&&!k&&!B&&(!!x.poweredBy||nh.includes(x.type)),device:nh.includes(x.type),poweredBy:x.poweredBy||null};if(w){V.capabilities=[];const W=sh(x.pos,d.filter(N=>N.id===x.room),p);W&&W.d<.6&&(V.pos=W.pos,V.rot=W.rot),V.y=x.y??Cm[x.type]}if(wm.includes(x.type)){const W=sh(x.pos,d.filter(N=>N.id===x.room),p);W&&W.d<.6&&(V.pos=W.pos,V.rot=W.rot)}if((V.dumb||V.device)&&!k&&(V.capabilities=[]),k&&(V.cover=!0),x.type==="tv"&&(V.color=x.color||"#7fb0ff"),x.type==="washer"&&(V.color=x.color||"#9cc8ff"),x.type==="dryer"&&(V.color=x.color||"#ffb27a"),x.type==="bike"&&(V.color=x.color||"#5dff9a"),(x.type==="car"||x.type==="evCharger")&&(V.color=x.color||"#4dff9a"),x.type==="leak"&&(V.color="#3fa0ff"),x.type==="gas"&&(V.color="#ff3b2f"),x.type==="valve"&&(V.color=x.medium==="gas"?"#ffd24a":"#4dd2ff"),x.type==="siren"&&(V.color="#ff2020"),Am.includes(x.type)&&(V.safety=x.type),ih[x.type]&&x.ySnap!==!1){const W=Lm(x.pos,n.furniture||[],x.level);W&&(V.surface=W,V.y=Math.round((W.top+ih[x.type](x))*1e3)/1e3)}return V}const M=(n.acs||[]).map(x=>{const w={...x,room:m.get(x.room)??x.room};e(w.id,"An AC"),dn(f.has(w.room),`AC "${w.id}" refers to unknown room "${w.room}"`),dn(jr(w.pos),`AC "${w.id}" needs "pos": [x, z]`),dn(oh.includes(w.wall),`AC "${w.id}" needs "wall": one of ${oh.join(", ")}`);const B=["thermostat","cassette","ducted","floor"].includes(w.type)?w.type:"ac",k=n.wallHeight??2.6,V={thermostat:1.5,cassette:k,ducted:k,floor:0,ac:2.2}[B];return{...w,name:w.name||w.id,type:B,y:w.y??V,min:w.min??16,max:w.max??30,level:_.get(w.room)}}),T=(n.scenes||[]).map(x=>(dn(typeof x.id=="string"&&x.id,'A scene is missing an "id"'),{id:x.id,name:x.name||x.id,icon:x.icon||"sun",lights:x.lights||{},acs:x.acs||{},toggle:x.toggle===!0,routine:x.routine||null})),P=(n.furniture||[]).map((x,w)=>{const B=l(x,`Furniture #${w+1}`),k=r.find(V=>V.id===B).wallHeight;return x.type==="stairs"&&x.height==null?{...x,level:B,height:k+il}:{...x,level:B}}),z=x=>({minX:Math.min(...x.map(w=>w.x)),minZ:Math.min(...x.map(w=>w.z)),maxX:Math.max(...x.map(w=>w.x+w.w)),maxZ:Math.max(...x.map(w=>w.z+w.d))}),E=z(u);for(const x of r){const w=u.filter(B=>B.level===x.id);x.bounds=w.length?z(w):E}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,theme:typeof n.theme=="string"?n.theme:null,showWeather:n.showWeather!==!1,weatherFx:n.weatherFx!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:u,roomParts:d,openings:p,furniture:P,lights:g,acs:M,scenes:T,bounds:E,network:Um(n.network)}}const Im=["isp","router","switch","ap","camera","nvr","server","device"];function Um(n){if(!n||!Array.isArray(n.nodes)||!n.nodes.length)return null;const t=new Set,e=n.nodes.filter(s=>s&&s.id&&!t.has(s.id)&&t.add(s.id)).map(s=>({id:String(s.id),name:s.name||s.id,type:Im.includes(s.type)?s.type:"device",parent:s.parent||"internet",ip:s.ip||"",entity:s.entity||null,model:s.model||""}));for(const s of e)s.parent!=="internet"&&!t.has(s.parent)&&(s.parent="internet");const i=s=>typeof s=="string"&&s.includes(".")?s:null;return{provider:n.provider||"",internet:i(n.internet),download:i(n.download),upload:i(n.upload),nodes:e}}const QE=!1,rh=new URLSearchParams(location.search),Nm=rh.get("platform")||(rh.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),Yn=Nm==="ios",Cp=()=>!!Be();function tT(){}function eT(){}const ui=window.house=window.house||{};async function Om(n,t={}){if(n==="command")return hm(t);if(n==="services.info")return{homeassistant:{connected:Cp(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:mm(),errors:{}};if(n==="savePlan")return await qc(t.config),{ok:!0};throw new Error("Not available in Home Assistant")}const ah="house-control:state:v1",Rp=["cool","heat","dry","fan","auto"],Pp=["auto","low","medium","high","turbo"],Fm=["swing","l1","l2","l3","l4","l5","off"],Fl=(n,t,e)=>Math.min(e,Math.max(t,n));function km(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Lp=n=>!n.plate&&!n.dumb&&!n.device,kl=n=>Lp(n)&&!n.critical;function Bm(n,t){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(t-2,27),idle:!1}}function zm(n){const t=new Set,e=new Map(n.lights.map(N=>[N.id,N])),i=new Map(n.acs.map(N=>[N.id,N])),s={lights:{},acs:{},scene:null};for(const N of n.lights)s.lights[N.id]=km(N);for(const N of n.acs)s.acs[N.id]=Bm(N,n.outdoorTemp);const o={};let r=!1;try{const N=JSON.parse(localStorage.getItem(ah)||"null");for(const H of n.lights)H.type==="valve"&&!(N?.lights||{})[H.id]&&(s.lights[H.id].on=!0);if(N&&N.home===n.name){for(const[H,A]of Object.entries(N.lights||{}))s.lights[H]&&Object.assign(s.lights[H],A);for(const[H,A]of Object.entries(N.acs||{}))s.acs[H]&&Object.assign(s.acs[H],A);for(const[H,A]of Object.entries(N.features||{}))s.acs[H]&&(o[H]=A);s.scene=N.scene||null,r=!0}}catch{}for(const N of n.lights)Em(N)&&Object.assign(s.lights[N.id],Tm(N));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(ah,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const d=n.lights.filter(N=>N.dumb&&N.poweredBy);function c(){for(const N of d)s.lights[N.id].on=!!s.lights[N.poweredBy]?.on}function h(N){c();for(const H of t)H(N);N.type!=="tick"&&(l(),V(),N.adopted||(s.lights,s.acs,s.scene,N.source??W.source,void 0))}const u={light:300,ac:900},f=new Map,m={light:2500,ac:6e3},_=new Map,p=N=>typeof N=="string"&&/^#[0-9a-f]{6}$/i.test(N)?[1,3,5].map(H=>parseInt(N.slice(H,H+2),16)):null,g=(N,H,A)=>{if(N===H)return!0;if(typeof N=="number"&&typeof H=="number")return Math.abs(N-H)<(A==="temp"?60:A==="target"?.5:.015);const O=p(N),y=p(H);return!!(O&&y&&O.every((D,L)=>Math.abs(D-y[L])<=8))};function b(N,H){const A=_.get(N)||{want:{},timer:0};Object.assign(A.want,H),clearTimeout(A.timer),A.timer=0,_.set(N,A)}function R(N,H){const A=_.get(H);A&&(clearTimeout(A.timer),A.timer=setTimeout(()=>{_.get(H)===A&&_.delete(H),W.onSettled?.(H)},m[N]))}function M(N,H){const A=_.get(N);if(!A)return H;const O={};for(const[y,D]of Object.entries(H))y in A.want?g(D,A.want[y],y)&&(delete A.want[y],O[y]=D):O[y]=D;return O}function T(N,H,A){if(!Cp())return Promise.resolve();const O=N==="light"?s.lights[H]:s.acs[H],y=Om("command",{id:H,patch:A,state:{...O}});return Promise.race([y,new Promise(D=>setTimeout(D,2e4))])}function P(N,H,A,O){const y=f.get(H);if(y){y.pending={...y.pending,...A},y.before={...O,...y.before};return}const D={pending:null,before:null};f.set(H,D),z(N,H,A,O,D)}function z(N,H,A,O,y){const D=performance.now();T(N,H,A).catch(L=>E(N,H,A,O,y,L)).then(()=>setTimeout(()=>{if(!y.pending){f.delete(H),R(N,H);return}const[L,q]=[y.pending,y.before];y.pending=y.before=null,z(N,H,L,q,y)},Math.max(0,u[N]-(performance.now()-D))))}function E(N,H,A,O,y,D){const L=N==="light"?s.lights[H]:s.acs[H];let q=!1;for(const tt of D.detail?.failed||Object.keys(A))if(tt in A){if(y.pending&&tt in y.pending){y.before[tt]=O[tt];continue}L[tt]===A[tt]&&(L[tt]=O[tt],q=!0)}q&&h({type:N,id:H,reverted:!0}),W.onDeviceError?.(H,D.message)}function x(N,H){const A=e.get(N).capabilities,O={};return"on"in H&&(O.on=!!H.on),"brightness"in H&&A.includes("brightness")&&(O.brightness=Fl(H.brightness,.05,1)),"temp"in H&&A.includes("temp")&&(O.temp=Fl(H.temp,2200,6500),O.color=null),"color"in H&&A.includes("color")&&(O.color=H.color),"value"in H&&(O.value=Number.isFinite(H.value)?H.value:null),O}function w(N,H,{remote:A=!1}={}){const O=s.lights[N];if(!O)return!1;const y=x(N,H),D=Object.fromEntries(Object.entries(y).filter(([q,tt])=>O[q]!==tt));if(!A&&e.get(N).tuya?.sceneSwitch&&"on"in y&&(D.on=y.on),!Object.keys(D).length)return!1;const L=Object.fromEntries(Object.keys(D).map(q=>[q,O[q]]));return Object.assign(O,y),A||(b(N,D),P("light",N,D,L)),!0}function B(N,H,{remote:A=!1}={}){const O=s.acs[N],y=i.get(N);if(!O)return!1;const D={...H};"target"in D&&(D.target=Fl(Math.round(D.target),y.min,y.max)),!A&&D.on===!0&&!O.on&&(D.idle=!1);const L=Object.fromEntries(Object.entries(D).filter(([wt,X])=>O[wt]!==X));if(!Object.keys(L).length)return!1;const q=Object.fromEntries(Object.keys(L).map(wt=>[wt,O[wt]]));Object.assign(O,D);const{roomTemp:tt,idle:ct,...at}=L;return!A&&Object.keys(at).length&&(b(N,at),P("ac",N,at,q)),!0}function k(N,H="lights"){const A=N[H]||{},O=Object.keys(H==="lights"?s.lights:s.acs),y=D=>H==="lights"?kl(e.get(D))?A["*"]?.on:void 0:i.get(D)?.critical?void 0:A["*"]?.on;return O.filter(D=>(A[D]?.on??y(D))===!0)}function V(){const N=Object.entries(s.lights).filter(([A])=>Lp(e.get(A))).map(([,A])=>A),H=Object.entries(s.acs).filter(([,A])=>A.on);return{lightsOn:N.filter(A=>A.on).length,lightsTotal:N.length,acOn:H.length,acTarget:H.length?H[0][1].target:null,acMode:H.length?H[0][1].mode:null}}const W={state:s,config:n,restored:r,lightCfg:e,acCfg:i,summary:V,onDeviceError:null,source:null,acFeatures(N){return o[N]||{modes:Rp,fans:Pp,sleep:!0,eco:!0,swing:!0}},on(N){return t.add(N),()=>t.delete(N)},setLight(N,H){const A=e.get(N);if(A?.dumb&&A.poweredBy){"on"in H&&W.setLight(A.poweredBy,{on:H.on});return}if(A?.circuit&&!H.solo){let O=!1;const y={};for(const D of["on","brightness"])D in H&&(y[D]=H[D]);for(const D of e.values())D.circuit!==A.circuit||D.dumb||(O=w(D.id,D.id===N?H:y)||O);O&&(s.scene=null,h({type:"bulk"}));return}w(N,H)&&(s.scene=null,h({type:"light",id:N}))},toggleLight(N){W.setLight(N,{on:!s.lights[N].on})},setAllLights(N){let H=!1;for(const A of Object.keys(s.lights))kl(e.get(A))&&(H=w(A,{on:N})||H);H&&(s.scene=null,h({type:"bulk"}))},setAC(N,H){B(N,H)&&h({type:"ac",id:N})},sceneActive(N){const H=n.scenes.find(A=>A.id===N);return H?.toggle?k(H).some(A=>s.lights[A]?.on):s.scene===N},applyScene(N){const H=n.scenes.find(A=>A.id===N);if(H){if(H.toggle&&W.sceneActive(N)){for(const A of k(H))w(A,{on:!1});for(const A of k(H,"acs"))B(A,{on:!1});s.scene===N&&(s.scene=null),h({type:"bulk"});return}for(const A of Object.keys(s.lights)){if(e.get(A).dumb)continue;const O={...kl(e.get(A))?H.lights["*"]||{}:{},...H.lights[A]||{}};!("color"in O)&&"temp"in O&&(O.color=null),w(A,O)}for(const A of Object.keys(s.acs)){const O={...i.get(A).critical?{}:H.acs["*"]||{},...H.acs[A]||{}};Object.keys(O).length&&B(A,O)}s.scene=N,h({type:"bulk",scene:N})}},share(){s.lights,s.acs,s.scene},adopt(N){let H=!1;for(const[O,y]of Object.entries(N.lights||{}))H=w(O,y,{remote:!0})||H;for(const[O,y]of Object.entries(N.acs||{}))H=B(O,y,{remote:!0})||H;const A=N.scene??null;A!==s.scene&&(s.scene=A,H=!0),H&&h({type:"bulk",remote:!0,adopted:!0,source:N.source||null})},applyRemote(N){let H=!1;for(const[A,O]of Object.entries(N.lights||{}))H=w(A,M(A,O),{remote:!0})||H;for(const[A,O]of Object.entries(N.acs||{}))H=B(A,M(A,O),{remote:!0})||H;for(const[A,O]of Object.entries(N.features||{}))!s.acs[A]||JSON.stringify(o[A])===JSON.stringify(O)||(o[A]=O,H=!0);H&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let N=!1;for(const[H,A]of Object.entries(s.acs)){const O=i.get(H);if(O.tuya?.sensorId||O.sensor?.id||O.link?.id)continue;const y=Math.min(n.outdoorTemp-2,27),D=A.on&&A.mode!=="fan"?A.target:y,L=A.on?.2:.1,q=Math.abs(D-A.roomTemp)<=L?D:A.roomTemp+Math.sign(D-A.roomTemp)*L;q!==A.roomTemp&&(A.roomTemp=Math.round(q*10)/10,N=!0)}if(N){for(const H of t)H({type:"tick"});l()}},3e3),W}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uu="186",Hm=0,lh=1,Gm=2,br=1,Vm=2,_r=3,Js=0,Jn=1,pi=2,$i=0,wr=1,sl=2,ch=3,dh=4,Wm=5,Io=100,$m=101,Xm=102,qm=103,Ym=104,Km=200,Zm=201,Jm=202,jm=203,Dp=204,Ip=205,Qm=206,tg=207,eg=208,ng=209,ig=210,sg=211,og=212,rg=213,ag=214,Jc=0,jc=1,Qc=2,Dr=3,td=4,ed=5,nd=6,id=7,Up=0,lg=1,cg=2,Xi=0,hu=1,fu=2,pu=3,bl=4,mu=5,gu=6,vu=7,Np=300,js=301,Bo=302,Bl=303,zl=304,wl=306,Ir=1e3,cs=1001,sd=1002,An=1003,dg=1004,Qr=1005,yn=1006,Hl=1007,Ys=1008,ri=1009,Op=1010,Fp=1011,Ur=1012,_u=1013,qi=1014,Gi=1015,Fn=1016,xu=1017,yu=1018,Nr=1020,kp=35902,Bp=35899,zp=1021,Hp=1022,Si=1023,ps=1026,Ks=1027,Gp=1028,Mu=1029,Qs=1030,bu=1031,wu=1033,Ya=33776,Ka=33777,Za=33778,Ja=33779,od=35840,rd=35841,ad=35842,ld=35843,cd=36196,dd=37492,ud=37496,hd=37488,fd=37489,ol=37490,pd=37491,md=37808,gd=37809,vd=37810,_d=37811,xd=37812,yd=37813,Md=37814,bd=37815,wd=37816,Sd=37817,Ed=37818,Td=37819,Ad=37820,Cd=37821,Rd=36492,Pd=36494,Ld=36495,Dd=36283,Id=36284,rl=36285,Ud=36286,ug=3200,Nd=0,hg=1,Cs="",cn="srgb",al="srgb-linear",ll="linear",$e="srgb",Gl=7680,fg=519,pg=512,mg=513,gg=514,Su=515,vg=516,_g=517,Eu=518,xg=519,Vp=35044,cl=35048,uh="300 es",Vi=2e3,Or=2001;function yg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mg(){const n=Fr("canvas");return n.style.display="block",n}const hh={};function dl(...n){const t="THREE."+n.shift();console.log(t,...n)}function Wp(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ge(...n){n=Wp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function He(...n){n=Wp(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Fo(...n){const t=n.join(" ");t in hh||(hh[t]=!0,ge(...n))}function bg(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const wg={[Jc]:jc,[Qc]:nd,[td]:id,[Dr]:ed,[jc]:Jc,[nd]:Qc,[id]:td,[ed]:Dr};class io{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fh=1234567;const Sr=Math.PI/180,zo=180/Math.PI;function ds(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function Tu(n,t){return(n%t+t)%t}function Sg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Eg(n,t,e){return n!==t?(e-n)/(t-n):0}function Er(n,t,e){return(1-e)*n+e*t}function Tg(n,t,e,i){return Er(n,t,1-Math.exp(-e*i))}function Ag(n,t=1){return t-Math.abs(Tu(n,t*2)-t)}function Cg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Rg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Pg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Lg(n,t){return n+Math.random()*(t-n)}function Dg(n){return n*(.5-Math.random())}function Ig(n){n!==void 0&&(fh=n);let t=fh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ug(n){return n*Sr}function Ng(n){return n*zo}function Og(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Fg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bg(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),d=o((t+i)/2),c=r((t+i)/2),h=o((t-i)/2),u=r((t-i)/2),f=o((i-t)/2),m=r((i-t)/2);switch(s){case"XYX":n.set(a*c,l*h,l*u,a*d);break;case"YZY":n.set(l*u,a*c,l*h,a*d);break;case"ZXZ":n.set(l*h,l*u,a*c,a*d);break;case"XZX":n.set(a*c,l*m,l*f,a*d);break;case"YXY":n.set(l*f,a*c,l*m,a*d);break;case"ZYZ":n.set(l*m,l*f,a*c,a*d);break;default:ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ms={DEG2RAD:Sr,RAD2DEG:zo,generateUUID:ds,clamp:Ce,euclideanModulo:Tu,mapLinear:Sg,inverseLerp:Eg,lerp:Er,damp:Tg,pingpong:Ag,smoothstep:Cg,smootherstep:Rg,randInt:Pg,randFloat:Lg,randFloatSpread:Dg,seededRandom:Ig,degToRad:Ug,radToDeg:Ng,isPowerOfTwo:Og,ceilPowerOfTwo:Fg,floorPowerOfTwo:kg,setQuaternionFromProperEuler:Bg,normalize:Ye,denormalize:wi};class ie{static{ie.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],d=i[s+1],c=i[s+2],h=i[s+3],u=o[r+0],f=o[r+1],m=o[r+2],_=o[r+3];if(h!==_||l!==u||d!==f||c!==m){let p=l*u+d*f+c*m+h*_;p<0&&(u=-u,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){const b=Math.acos(p),R=Math.sin(b);g=Math.sin(g*b)/R,a=Math.sin(a*b)/R,l=l*g+u*a,d=d*g+f*a,c=c*g+m*a,h=h*g+_*a}else{l=l*g+u*a,d=d*g+f*a,c=c*g+m*a,h=h*g+_*a;const b=1/Math.sqrt(l*l+d*d+c*c+h*h);l*=b,d*=b,c*=b,h*=b}}t[e]=l,t[e+1]=d,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],d=i[s+2],c=i[s+3],h=o[r],u=o[r+1],f=o[r+2],m=o[r+3];return t[e]=a*m+c*h+l*f-d*u,t[e+1]=l*m+c*u+d*h-a*f,t[e+2]=d*m+c*f+a*u-l*h,t[e+3]=c*m-a*h-l*u-d*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,d=a(i/2),c=a(s/2),h=a(o/2),u=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=u*c*h+d*f*m,this._y=d*f*h-u*c*m,this._z=d*c*m+u*f*h,this._w=d*c*h-u*f*m;break;case"YXZ":this._x=u*c*h+d*f*m,this._y=d*f*h-u*c*m,this._z=d*c*m-u*f*h,this._w=d*c*h+u*f*m;break;case"ZXY":this._x=u*c*h-d*f*m,this._y=d*f*h+u*c*m,this._z=d*c*m+u*f*h,this._w=d*c*h-u*f*m;break;case"ZYX":this._x=u*c*h-d*f*m,this._y=d*f*h+u*c*m,this._z=d*c*m-u*f*h,this._w=d*c*h+u*f*m;break;case"YZX":this._x=u*c*h+d*f*m,this._y=d*f*h+u*c*m,this._z=d*c*m-u*f*h,this._w=d*c*h-u*f*m;break;case"XZY":this._x=u*c*h-d*f*m,this._y=d*f*h-u*c*m,this._z=d*c*m+u*f*h,this._w=d*c*h+u*f*m;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],d=e[2],c=e[6],h=e[10],u=i+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-d)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+d)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-d)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+d)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,d=e._z,c=e._w;return this._x=i*c+r*a+s*d-o*l,this._y=s*c+r*l+o*a-i*d,this._z=o*c+r*d+i*l-s*a,this._w=r*c-i*a-s*l-o*d,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const d=Math.acos(a),c=Math.sin(d);l=Math.sin(l*d)/c,e=Math.sin(e*d)/c,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{static{Y.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ph.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,d=2*(r*s-a*i),c=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*d+r*h-a*c,this.y=i+l*c+a*d-o*h,this.z=s+l*h+o*c-r*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vl=new Y,ph=new Wo;class we{static{we.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,d)}set(t,e,i,s,o,r,a,l,d){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],d=i[1],c=i[4],h=i[7],u=i[2],f=i[5],m=i[8],_=s[0],p=s[3],g=s[6],b=s[1],R=s[4],M=s[7],T=s[2],P=s[5],z=s[8];return o[0]=r*_+a*b+l*T,o[3]=r*p+a*R+l*P,o[6]=r*g+a*M+l*z,o[1]=d*_+c*b+h*T,o[4]=d*p+c*R+h*P,o[7]=d*g+c*M+h*z,o[2]=u*_+f*b+m*T,o[5]=u*p+f*R+m*P,o[8]=u*g+f*M+m*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],d=t[7],c=t[8];return e*r*c-e*a*d-i*o*c+i*a*l+s*o*d-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],d=t[7],c=t[8],h=c*r-a*d,u=a*l-c*o,f=d*o-r*l,m=e*h+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*d-c*i)*_,t[2]=(a*i-s*r)*_,t[3]=u*_,t[4]=(c*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-d*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),d=Math.sin(o);return this.set(i*l,i*d,-i*(l*r+d*a)+r+t,-s*d,s*l,-s*(-d*r+l*a)+a+e,0,0,1),this}scale(t,e){return Fo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return Fo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return Fo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wl=new we,mh=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zg(){const n={enabled:!0,workingColorSpace:al,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===$e&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===$e&&(s.r=ko(s.r),s.g=ko(s.g),s.b=ko(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?ll:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Fo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Fo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[al]:{primaries:t,whitePoint:i,transfer:ll,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:$e,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}const ke=zg();function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let lo;class Hg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lo===void 0&&(lo=Fr("canvas")),lo.width=t.width,lo.height=t.height;const s=lo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=lo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=us(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(us(e[i]/255)*255):e[i]=us(e[i]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gg=0;class Au{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push($l(s[r].image)):o.push($l(s[r]))}else o=$l(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function $l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}let Vg=0;const Xl=new Y;class Cn extends io{constructor(t=Cn.DEFAULT_IMAGE,e=Cn.DEFAULT_MAPPING,i=cs,s=cs,o=yn,r=Ys,a=Si,l=ri,d=Cn.DEFAULT_ANISOTROPY,c=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ds(),this.name="",this.source=new Au(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Np)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case sd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case sd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Np;Cn.DEFAULT_ANISOTROPY=1;class Je{static{Je.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,d=l[0],c=l[4],h=l[8],u=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(c-u)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(d+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const R=(d+1)/2,M=(f+1)/2,T=(g+1)/2,P=(c+u)/4,z=(h+_)/4,E=(m+p)/4;return R>M&&R>T?R<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(R),s=P/i,o=z/i):M>T?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=P/s,o=E/s):T<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),i=z/o,s=E/o),this.set(i,s,o,e),this}let b=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(u-c)*(u-c));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(h-_)/b,this.z=(u-c)/b,this.w=Math.acos((d+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wg extends io{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:i.depth},o=new Cn(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Au(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends Wg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class $p extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $g extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ke{static{Ke.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,d,c,h,u,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,d,c,h,u,f,m,_,p)}set(t,e,i,s,o,r,a,l,d,c,h,u,f,m,_,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=d,g[6]=c,g[10]=h,g[14]=u,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/co.setFromMatrixColumn(t,0).length(),o=1/co.setFromMatrixColumn(t,1).length(),r=1/co.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),d=Math.sin(s),c=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*c,f=r*h,m=a*c,_=a*h;e[0]=l*c,e[4]=-l*h,e[8]=d,e[1]=f+m*d,e[5]=u-_*d,e[9]=-a*l,e[2]=_-u*d,e[6]=m+f*d,e[10]=r*l}else if(t.order==="YXZ"){const u=l*c,f=l*h,m=d*c,_=d*h;e[0]=u+_*a,e[4]=m*a-f,e[8]=r*d,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=f*a-m,e[6]=_+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*c,f=l*h,m=d*c,_=d*h;e[0]=u-_*a,e[4]=-r*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*c,e[9]=_-u*a,e[2]=-r*d,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*c,f=r*h,m=a*c,_=a*h;e[0]=l*c,e[4]=m*d-f,e[8]=u*d+_,e[1]=l*h,e[5]=_*d+u,e[9]=f*d-m,e[2]=-d,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*d,m=a*l,_=a*d;e[0]=l*c,e[4]=_-u*h,e[8]=m*h+f,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-d*c,e[6]=f*h+m,e[10]=u-_*h}else if(t.order==="XZY"){const u=r*l,f=r*d,m=a*l,_=a*d;e[0]=l*c,e[4]=-h,e[8]=d*c,e[1]=u*h+_,e[5]=r*c,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*c,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xg,t,qg)}lookAt(t,e,i){const s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),ys.crossVectors(i,ii),ys.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),ys.crossVectors(i,ii)),ys.normalize(),ta.crossVectors(ii,ys),s[0]=ys.x,s[4]=ta.x,s[8]=ii.x,s[1]=ys.y,s[5]=ta.y,s[9]=ii.y,s[2]=ys.z,s[6]=ta.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],d=i[12],c=i[1],h=i[5],u=i[9],f=i[13],m=i[2],_=i[6],p=i[10],g=i[14],b=i[3],R=i[7],M=i[11],T=i[15],P=s[0],z=s[4],E=s[8],x=s[12],w=s[1],B=s[5],k=s[9],V=s[13],W=s[2],N=s[6],H=s[10],A=s[14],O=s[3],y=s[7],D=s[11],L=s[15];return o[0]=r*P+a*w+l*W+d*O,o[4]=r*z+a*B+l*N+d*y,o[8]=r*E+a*k+l*H+d*D,o[12]=r*x+a*V+l*A+d*L,o[1]=c*P+h*w+u*W+f*O,o[5]=c*z+h*B+u*N+f*y,o[9]=c*E+h*k+u*H+f*D,o[13]=c*x+h*V+u*A+f*L,o[2]=m*P+_*w+p*W+g*O,o[6]=m*z+_*B+p*N+g*y,o[10]=m*E+_*k+p*H+g*D,o[14]=m*x+_*V+p*A+g*L,o[3]=b*P+R*w+M*W+T*O,o[7]=b*z+R*B+M*N+T*y,o[11]=b*E+R*k+M*H+T*D,o[15]=b*x+R*V+M*A+T*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],d=t[13],c=t[2],h=t[6],u=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],b=l*f-d*u,R=a*f-d*h,M=a*u-l*h,T=r*f-d*c,P=r*u-l*c,z=r*h-a*c;return e*(_*b-p*R+g*M)-i*(m*b-p*T+g*P)+s*(m*R-_*T+g*z)-o*(m*M-_*P+p*z)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],d=t[6],c=t[10];return e*(r*c-a*d)-i*(o*c-a*l)+s*(o*d-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],d=t[7],c=t[8],h=t[9],u=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],b=e*a-i*r,R=e*l-s*r,M=e*d-o*r,T=i*l-s*a,P=i*d-o*a,z=s*d-o*l,E=c*_-h*m,x=c*p-u*m,w=c*g-f*m,B=h*p-u*_,k=h*g-f*_,V=u*g-f*p,W=b*V-R*k+M*B+T*w-P*x+z*E;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/W;return t[0]=(a*V-l*k+d*B)*N,t[1]=(s*k-i*V-o*B)*N,t[2]=(_*z-p*P+g*T)*N,t[3]=(u*P-h*z-f*T)*N,t[4]=(l*w-r*V-d*x)*N,t[5]=(e*V-s*w+o*x)*N,t[6]=(p*M-m*z-g*R)*N,t[7]=(c*z-u*M+f*R)*N,t[8]=(r*k-a*w+d*E)*N,t[9]=(i*w-e*k-o*E)*N,t[10]=(m*P-_*M+g*b)*N,t[11]=(h*M-c*P-f*b)*N,t[12]=(a*x-r*B-l*E)*N,t[13]=(e*B-i*x+s*E)*N,t[14]=(_*R-m*T-p*b)*N,t[15]=(c*T-h*R+u*b)*N,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,d=o*r,c=o*a;return this.set(d*r+i,d*a-s*l,d*l+s*a,0,d*a+s*l,c*a+i,c*l-s*r,0,d*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,d=o+o,c=r+r,h=a+a,u=o*d,f=o*c,m=o*h,_=r*c,p=r*h,g=a*h,b=l*d,R=l*c,M=l*h,T=i.x,P=i.y,z=i.z;return s[0]=(1-(_+g))*T,s[1]=(f+M)*T,s[2]=(m-R)*T,s[3]=0,s[4]=(f-M)*P,s[5]=(1-(u+g))*P,s[6]=(p+b)*P,s[7]=0,s[8]=(m+R)*z,s[9]=(p-b)*z,s[10]=(1-(u+_))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=co.set(s[0],s[1],s[2]).length();const a=co.set(s[4],s[5],s[6]).length(),l=co.set(s[8],s[9],s[10]).length();o<0&&(r=-r),_i.copy(this);const d=1/r,c=1/a,h=1/l;return _i.elements[0]*=d,_i.elements[1]*=d,_i.elements[2]*=d,_i.elements[4]*=c,_i.elements[5]*=c,_i.elements[6]*=c,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,e.setFromRotationMatrix(_i),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=Vi,l=!1){const d=this.elements,c=2*o/(e-t),h=2*o/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let m,_;if(l)m=o/(r-o),_=r*o/(r-o);else if(a===Vi)m=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===Or)m=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return d[0]=c,d[4]=0,d[8]=u,d[12]=0,d[1]=0,d[5]=h,d[9]=f,d[13]=0,d[2]=0,d[6]=0,d[10]=m,d[14]=_,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Vi,l=!1){const d=this.elements,c=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let m,_;if(l)m=1/(r-o),_=r/(r-o);else if(a===Vi)m=-2/(r-o),_=-(r+o)/(r-o);else if(a===Or)m=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return d[0]=c,d[4]=0,d[8]=0,d[12]=u,d[1]=0,d[5]=h,d[9]=0,d[13]=f,d[2]=0,d[6]=0,d[10]=m,d[14]=_,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const co=new Y,_i=new Ke,Xg=new Y(0,0,0),qg=new Y(1,1,1),ys=new Y,ta=new Y,ii=new Y,vh=new Ke,_h=new Wo;class Rs{constructor(t=0,e=0,i=0,s=Rs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],d=s[5],c=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,d)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,d));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,d),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,d),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _h.setFromEuler(this),this.setFromQuaternion(_h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rs.DEFAULT_ORDER="XYZ";let Cu=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yg=0;const xh=new Y,uo=new Wo,Qi=new Ke,ea=new Y,jo=new Y,Kg=new Y,Zg=new Wo,yh=new Y(1,0,0),Mh=new Y(0,1,0),bh=new Y(0,0,1),wh={type:"added"},Jg={type:"removed"},ho={type:"childadded",child:null},ql={type:"childremoved",child:null};class rn extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const t=new Y,e=new Rs,i=new Wo,s=new Y(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new we}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return uo.setFromAxisAngle(t,e),this.quaternion.multiply(uo),this}rotateOnWorldAxis(t,e){return uo.setFromAxisAngle(t,e),this.quaternion.premultiply(uo),this}rotateX(t){return this.rotateOnAxis(yh,t)}rotateY(t){return this.rotateOnAxis(Mh,t)}rotateZ(t){return this.rotateOnAxis(bh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yh,t)}translateY(t){return this.translateOnAxis(Mh,t)}translateZ(t){return this.translateOnAxis(bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ea.copy(t):ea.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(jo,ea,this.up):Qi.lookAt(ea,jo,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),uo.setFromRotationMatrix(Qi),this.quaternion.premultiply(uo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(He("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wh),ho.child=t,this.dispatchEvent(ho),ho.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jg),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wh),ho.child=t,this.dispatchEvent(ho),ho.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,Kg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,Zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let d=0,c=l.length;d<c;d++){const h=l[d];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,d=this.material.length;l<d;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),d=r(t.textures),c=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),d.length>0&&(i.textures=d),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const d in a){const c=a[d];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}rn.DEFAULT_UP=new Y(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ie extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jg={type:"move"};class Yl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),g=this._getHandJoint(d,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const c=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],u=c.position.distanceTo(h.position),f=.02,m=.005;d.inputState.pinching&&u>f+m?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&u<=f-m&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),d!==null&&(d.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},na={h:0,s:0,l:0};function Kl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class $t{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=i,ke.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ke.workingColorSpace){if(t=Tu(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Kl(r,o,t+1/3),this.g=Kl(r,o,t),this.b=Kl(r,o,t-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(o){o!==void 0&&parseFloat(o)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const i=Xp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ke.workingToColorSpace(Ln.copy(this),t),Math.round(Ce(Ln.r*255,0,255))*65536+Math.round(Ce(Ln.g*255,0,255))*256+Math.round(Ce(Ln.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(Ln.copy(this),e);const i=Ln.r,s=Ln.g,o=Ln.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,d;const c=(a+r)/2;if(a===r)l=0,d=0;else{const h=r-a;switch(d=c<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=d,t.l=c,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=cn){ke.workingToColorSpace(Ln.copy(this),t);const e=Ln.r,i=Ln.g,s=Ln.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(na);const i=Er(Ms.h,na.h,e),s=Er(Ms.s,na.s,e),o=Er(Ms.l,na.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new $t;$t.NAMES=Xp;class Qg extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rs,this.environmentIntensity=1,this.environmentRotation=new Rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const xi=new Y,ts=new Y,Zl=new Y,es=new Y,fo=new Y,po=new Y,Sh=new Y,Jl=new Y,jl=new Y,Ql=new Y,tc=new Je,ec=new Je,nc=new Je;class mi{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),xi.subVectors(t,e),s.cross(xi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){xi.subVectors(s,e),ts.subVectors(i,e),Zl.subVectors(t,e);const r=xi.dot(xi),a=xi.dot(ts),l=xi.dot(Zl),d=ts.dot(ts),c=ts.dot(Zl),h=r*d-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(d*l-a*c)*u,m=(r*c-a*l)*u;return o.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,es.x),l.addScaledVector(r,es.y),l.addScaledVector(a,es.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,i),nc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(tc,o.x),r.addScaledVector(ec,o.y),r.addScaledVector(nc,o.z),r}static isFrontFacing(t,e,i,s){return xi.subVectors(i,e),ts.subVectors(t,e),xi.cross(ts).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),xi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return mi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;fo.subVectors(s,i),po.subVectors(o,i),Jl.subVectors(t,i);const l=fo.dot(Jl),d=po.dot(Jl);if(l<=0&&d<=0)return e.copy(i);jl.subVectors(t,s);const c=fo.dot(jl),h=po.dot(jl);if(c>=0&&h<=c)return e.copy(s);const u=l*h-c*d;if(u<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(fo,r);Ql.subVectors(t,o);const f=fo.dot(Ql),m=po.dot(Ql);if(m>=0&&f<=m)return e.copy(o);const _=f*d-l*m;if(_<=0&&d>=0&&m<=0)return a=d/(d-m),e.copy(i).addScaledVector(po,a);const p=c*m-f*h;if(p<=0&&h-c>=0&&f-m>=0)return Sh.subVectors(o,s),a=(h-c)/(h-c+(f-m)),e.copy(s).addScaledVector(Sh,a);const g=1/(p+_+u);return r=_*g,a=u*g,e.copy(i).addScaledVector(fo,r).addScaledVector(po,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ti{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,yi):yi.fromBufferAttribute(o,r),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ia.copy(i.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qo),sa.subVectors(this.max,Qo),mo.subVectors(t.a,Qo),go.subVectors(t.b,Qo),vo.subVectors(t.c,Qo),bs.subVectors(go,mo),ws.subVectors(vo,go),Ns.subVectors(mo,vo);let e=[0,-bs.z,bs.y,0,-ws.z,ws.y,0,-Ns.z,Ns.y,bs.z,0,-bs.x,ws.z,0,-ws.x,Ns.z,0,-Ns.x,-bs.y,bs.x,0,-ws.y,ws.x,0,-Ns.y,Ns.x,0];return!ic(e,mo,go,vo,sa)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,mo,go,vo,sa))?!1:(oa.crossVectors(bs,ws),e=[oa.x,oa.y,oa.z],ic(e,mo,go,vo,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ns=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],yi=new Y,ia=new Ti,mo=new Y,go=new Y,vo=new Y,bs=new Y,ws=new Y,Ns=new Y,Qo=new Y,sa=new Y,oa=new Y,Os=new Y;function ic(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Os.fromArray(n,o);const a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=t.dot(Os),d=e.dot(Os),c=i.dot(Os);if(Math.max(-Math.max(l,d,c),Math.min(l,d,c))>a)return!1}return!0}const un=new Y,ra=new ie;let tv=0;class On extends io{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vp,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class qp extends On{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Yp extends On{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Oe extends On{constructor(t,e,i){super(new Float32Array(t),e,i)}}const ev=new Ti,tr=new Y,sc=new Y;class so{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):ev.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);const e=tr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(sc)),this.expandByPoint(tr.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let nv=0;const hi=new Ke,oc=new rn,_o=new Y,si=new Ti,er=new Ti,xn=new Y;class en extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yg(t)?Yp:qp)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new we().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,i){return hi.makeTranslation(t,e,i),this.applyMatrix4(hi),this}scale(t,e,i){return hi.makeScale(t,e,i),this.applyMatrix4(hi),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Oe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];si.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){const i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];er.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(si.min,er.min),si.expandByPoint(xn),xn.addVectors(si.max,er.max),si.expandByPoint(xn)):(si.expandByPoint(er.min),si.expandByPoint(er.max))}si.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)xn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(xn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let d=0,c=a.count;d<c;d++)xn.fromBufferAttribute(a,d),l&&(_o.fromBufferAttribute(t,d),xn.add(_o)),s=Math.max(s,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new On(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new Y,l[E]=new Y;const d=new Y,c=new Y,h=new Y,u=new ie,f=new ie,m=new ie,_=new Y,p=new Y;function g(E,x,w){d.fromBufferAttribute(i,E),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,w),u.fromBufferAttribute(o,E),f.fromBufferAttribute(o,x),m.fromBufferAttribute(o,w),c.sub(d),h.sub(d),f.sub(u),m.sub(u);const B=1/(f.x*m.y-m.x*f.y);isFinite(B)&&(_.copy(c).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(B),p.copy(h).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(B),a[E].add(_),a[x].add(_),a[w].add(_),l[E].add(p),l[x].add(p),l[w].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,x=b.length;E<x;++E){const w=b[E],B=w.start,k=w.count;for(let V=B,W=B+k;V<W;V+=3)g(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const R=new Y,M=new Y,T=new Y,P=new Y;function z(E){T.fromBufferAttribute(s,E),P.copy(T);const x=a[E];R.copy(x),R.sub(T.multiplyScalar(T.dot(x))).normalize(),M.crossVectors(P,x);const B=M.dot(l[E])<0?-1:1;r.setXYZW(E,R.x,R.y,R.z,B)}for(let E=0,x=b.length;E<x;++E){const w=b[E],B=w.start,k=w.count;for(let V=B,W=B+k;V<W;V+=3)z(t.getX(V+0)),z(t.getX(V+1)),z(t.getX(V+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new Y,o=new Y,r=new Y,a=new Y,l=new Y,d=new Y,c=new Y,h=new Y;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),d.fromBufferAttribute(i,p),a.add(c),l.add(c),d.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,d.x,d.y,d.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,l){const d=a.array,c=a.itemSize,h=a.normalized,u=new d.constructor(l.length*c);let f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let g=0;g<c;g++)u[m++]=d[f++]}return new On(u,c,h)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new en,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],d=t(l,i);e.setAttribute(a,d)}const o=this.morphAttributes;for(const a in o){const l=[],d=o[a];for(let c=0,h=d.length;c<h;c++){const u=d[c],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const d=r[a];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(t[d]=l[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const d=i[l];t.data.attributes[l]=d.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],c=[];for(let h=0,u=d.length;h<u;h++){const f=d[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const d in s){const c=s[d];this.setAttribute(d,c.clone(e))}const o=t.morphAttributes;for(const d in o){const c=[],h=o[d];for(let u=0,f=h.length;u<f;u++)c.push(h[u].clone(e));this.morphAttributes[d]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let d=0,c=r.length;d<c;d++){const h=r[d];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vp,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const Hn=new Y;class Wi{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){dl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new On(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Wi(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){dl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const rc=new Y,iv=new Y,sv=new we;class As{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=rc.subVectors(i,e).cross(iv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(rc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||sv.getNormalMatrix(t),s=this.coplanarPoint(rc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ov=0;class Ls extends io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=wr,this.side=Js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dp,this.blendDst=Ip,this.blendEquation=Io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gl,this.stencilZFail=Gl,this.stencilZPass=Gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new As().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ie().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ho extends Ls{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let xo;const nr=new Y,yo=new Y,Mo=new Y,bo=new ie,ir=new ie,Zp=new Ke,aa=new Y,sr=new Y,la=new Y,Eh=new ie,ac=new ie,Th=new ie;class kr extends rn{constructor(t=new Ho){if(super(),this.isSprite=!0,this.type="Sprite",xo===void 0){xo=new en;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Kp(e,5);xo.setIndex([0,1,2,0,2,3]),xo.setAttribute("position",new Wi(i,3,0,!1)),xo.setAttribute("uv",new Wi(i,2,3,!1))}this.geometry=xo,this.material=t,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yo.setFromMatrixScale(this.matrixWorld),Zp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yo.multiplyScalar(-Mo.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;ca(aa.set(-.5,-.5,0),Mo,r,yo,s,o),ca(sr.set(.5,-.5,0),Mo,r,yo,s,o),ca(la.set(.5,.5,0),Mo,r,yo,s,o),Eh.set(0,0),ac.set(1,0),Th.set(1,1);let a=t.ray.intersectTriangle(aa,sr,la,!1,nr);if(a===null&&(ca(sr.set(-.5,.5,0),Mo,r,yo,s,o),ac.set(0,1),a=t.ray.intersectTriangle(aa,la,sr,!1,nr),a===null))return;const l=t.ray.origin.distanceTo(nr);l<t.near||l>t.far||e.push({distance:l,point:nr.clone(),uv:mi.getInterpolation(nr,aa,sr,la,Eh,ac,Th,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ca(n,t,e,i,s,o){bo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ir.x=o*bo.x-s*bo.y,ir.y=s*bo.x+o*bo.y):ir.copy(bo),n.copy(t),n.x+=ir.x,n.y+=ir.y,n.applyMatrix4(Zp)}const is=new Y,lc=new Y,da=new Y,ua=new Y;class Sl{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){lc.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(lc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(da),a=ua.dot(this.direction),l=-ua.dot(da),d=ua.lengthSq(),c=Math.abs(1-r*r);let h,u,f,m;if(c>0)if(h=r*l-a,u=r*a-l,m=o*c,h>=0)if(u>=-m)if(u<=m){const _=1/c;h*=_,u*=_,f=h*(h+r*u+2*a)+u*(r*h+u+2*l)+d}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+d;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+d;else u<=-m?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+d):u<=m?(h=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+d):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+d);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lc).addScaledVector(da,u),f}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);const i=is.dot(this.direction),s=is.dot(is)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const d=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return d>=0?(i=(t.min.x-u.x)*d,s=(t.max.x-u.x)*d):(i=(t.max.x-u.x)*d,s=(t.min.x-u.x)*d),c>=0?(o=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c):(o=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,d=a.y,c=a.z,h=t.x-r.x,u=t.y-r.y,f=t.z-r.z,m=e.x-r.x,_=e.y-r.y,p=e.z-r.z,g=i.x-r.x,b=i.y-r.y,R=i.z-r.z,M=Math.abs(l),T=Math.abs(d),P=Math.abs(c);let z,E,x,w,B,k,V,W,N,H,A,O;if(M>=T&&M>=P?(x=l,k=h,N=m,O=g,l>=0?(z=d,E=c,w=u,B=f,V=_,W=p,H=b,A=R):(z=c,E=d,w=f,B=u,V=p,W=_,H=R,A=b)):T>=P?(x=d,k=u,N=_,O=b,d>=0?(z=c,E=l,w=f,B=h,V=p,W=m,H=R,A=g):(z=l,E=c,w=h,B=f,V=m,W=p,H=g,A=R)):(x=c,k=f,N=p,O=R,c>=0?(z=l,E=d,w=h,B=u,V=m,W=_,H=g,A=b):(z=d,E=l,w=u,B=h,V=_,W=m,H=b,A=g)),x===0)return null;const y=z/x,D=E/x,L=1/x,q=w-y*k,tt=B-D*k,ct=V-y*N,at=W-D*N,wt=H-y*O,X=A-D*O,Q=wt*at-X*ct,Rt=q*X-tt*wt,qt=ct*tt-at*q;if(s){if(Q<0||Rt<0||qt<0)return null}else if((Q<0||Rt<0||qt<0)&&(Q>0||Rt>0||qt>0))return null;const Pt=Q+Rt+qt;if(Pt===0)return null;const de=L*(Q*k+Rt*N+qt*O);return(Pt>0?de<0:de>0)?null:this.at(de/Pt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ai extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.combine=Up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ah=new Ke,Fs=new Sl,ha=new so,Ch=new Y,fa=new Y,pa=new Y,ma=new Y,cc=new Y,ga=new Y,Rh=new Y,va=new Y;class oe extends rn{constructor(t=new en,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){ga.set(0,0,0);for(let l=0,d=o.length;l<d;l++){const c=a[l],h=o[l];c!==0&&(cc.fromBufferAttribute(h,t),r?ga.addScaledVector(cc,c):ga.addScaledVector(cc.sub(e),c))}e.add(ga)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(o),Fs.copy(t.ray).recast(t.near),!(ha.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(ha,Ch)===null||Fs.origin.distanceToSquared(Ch)>(t.far-t.near)**2))&&(Ah.copy(o).invert(),Fs.copy(t.ray).applyMatrix4(Ah),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,d=o.attributes.uv,c=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=u.length;m<_;m++){const p=u[m],g=r[p.materialIndex],b=Math.max(p.start,f.start),R=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,T=R;M<T;M+=3){const P=a.getX(M),z=a.getX(M+1),E=a.getX(M+2);s=_a(this,g,t,i,d,c,h,P,z,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const b=a.getX(p),R=a.getX(p+1),M=a.getX(p+2);s=_a(this,r,t,i,d,c,h,b,R,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=u.length;m<_;m++){const p=u[m],g=r[p.materialIndex],b=Math.max(p.start,f.start),R=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,T=R;M<T;M+=3){const P=M,z=M+1,E=M+2;s=_a(this,g,t,i,d,c,h,P,z,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const b=p,R=p+1,M=p+2;s=_a(this,r,t,i,d,c,h,b,R,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function rv(n,t,e,i,s,o,r,a){let l;if(t.side===Jn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===Js,a),l===null)return null;va.copy(a),va.applyMatrix4(n.matrixWorld);const d=e.ray.origin.distanceTo(va);return d<e.near||d>e.far?null:{distance:d,point:va.clone(),object:n}}function _a(n,t,e,i,s,o,r,a,l,d){n.getVertexPosition(a,fa),n.getVertexPosition(l,pa),n.getVertexPosition(d,ma);const c=rv(n,t,e,i,fa,pa,ma,Rh);if(c){const h=new Y;mi.getBarycoord(Rh,fa,pa,ma,h),s&&(c.uv=mi.getInterpolatedAttribute(s,a,l,d,h,new ie)),o&&(c.uv1=mi.getInterpolatedAttribute(o,a,l,d,h,new ie)),r&&(c.normal=mi.getInterpolatedAttribute(r,a,l,d,h,new Y),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const u={a,b:l,c:d,normal:new Y,materialIndex:0};mi.getNormal(fa,pa,ma,u.normal),c.face=u,c.barycoord=h}return c}class av extends Cn{constructor(t=null,e=1,i=1,s,o,r,a,l,d=An,c=An,h,u){super(null,r,a,l,d,c,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ks=new so,lv=new ie(.5,.5),xa=new Y;class Ru{constructor(t=new As,e=new As,i=new As,s=new As,o=new As,r=new As){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vi,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],d=o[3],c=o[4],h=o[5],u=o[6],f=o[7],m=o[8],_=o[9],p=o[10],g=o[11],b=o[12],R=o[13],M=o[14],T=o[15];if(s[0].setComponents(d-r,f-c,g-m,T-b).normalize(),s[1].setComponents(d+r,f+c,g+m,T+b).normalize(),s[2].setComponents(d+a,f+h,g+_,T+R).normalize(),s[3].setComponents(d-a,f-h,g-_,T-R).normalize(),i)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(d-l,f-u,g-p,T-M).normalize();else if(s[4].setComponents(d-l,f-u,g-p,T-M).normalize(),e===Vi)s[5].setComponents(d+l,f+u,g+p,T+M).normalize();else if(e===Or)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);const e=lv.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jp extends Ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ul=new Y,hl=new Y,Ph=new Ke,or=new Sl,ya=new so,dc=new Y,Lh=new Y;class cv extends rn{constructor(t=new en,e=new Jp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)ul.fromBufferAttribute(e,s-1),hl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ul.distanceTo(hl);t.setAttribute("lineDistance",new Oe(i,1))}else ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(s),ya.radius+=o,t.ray.intersectsSphere(ya)===!1)return;Ph.copy(s).invert(),or.copy(t.ray).applyMatrix4(Ph);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,d=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=d){const g=c.getX(_),b=c.getX(_+1),R=Ma(this,t,or,l,g,b,_);R&&e.push(R)}if(this.isLineLoop){const _=c.getX(m-1),p=c.getX(f),g=Ma(this,t,or,l,_,p,m-1);g&&e.push(g)}}else{const f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=d){const g=Ma(this,t,or,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){const _=Ma(this,t,or,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ma(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(ul.fromBufferAttribute(a,s),hl.fromBufferAttribute(a,o),e.distanceSqToSegment(ul,hl,dc,Lh)>i)return;dc.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(dc);if(!(d<t.near||d>t.far))return{distance:d,point:Lh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Dh=new Y,Ih=new Y;class dv extends cv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)Dh.fromBufferAttribute(e,s),Ih.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Dh.distanceTo(Ih);t.setAttribute("lineDistance",new Oe(i,1))}else ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jp extends Ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Uh=new Ke,Od=new Sl,ba=new so,wa=new Y;class uv extends rn{constructor(t=new en,e=new jp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(s),ba.radius+=o,t.ray.intersectsSphere(ba)===!1)return;Uh.copy(s).invert(),Od.copy(t.ray).applyMatrix4(Uh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,d=i.index,h=i.attributes.position;if(d!==null){const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let m=u,_=f;m<_;m++){const p=d.getX(m);wa.fromBufferAttribute(h,p),Nh(wa,p,l,s,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let m=u,_=f;m<_;m++)wa.fromBufferAttribute(h,m),Nh(wa,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Nh(n,t,e,i,s,o,r){const a=Od.distanceSqToPoint(n);if(a<e){const l=new Y;Od.closestPointToPoint(n,l),l.applyMatrix4(i);const d=s.ray.origin.distanceTo(l);if(d<s.near||d>s.far)return;o.push({distance:d,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Qp extends Cn{constructor(t=[],e=js,i,s,o,r,a,l,d,c){super(t,e,i,s,o,r,a,l,d,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yi extends Cn{constructor(t,e,i,s,o,r,a,l,d){super(t,e,i,s,o,r,a,l,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Br extends Cn{constructor(t,e,i=qi,s,o,r,a=An,l=An,d,c=ps,h=1){if(c!==ps&&c!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,o,r,a,l,c,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Au(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class hv extends Br{constructor(t,e=qi,i=js,s,o,r=An,a=An,l,d=ps){const c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,s,o,r,a,l,d),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class t0 extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Xn extends en{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],d=[],c=[],h=[];let u=0,f=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2));function m(_,p,g,b,R,M,T,P,z,E,x){const w=M/z,B=T/E,k=M/2,V=T/2,W=P/2,N=z+1,H=E+1;let A=0,O=0;const y=new Y;for(let D=0;D<H;D++){const L=D*B-V;for(let q=0;q<N;q++){const tt=q*w-k;y[_]=tt*b,y[p]=L*R,y[g]=W,d.push(y.x,y.y,y.z),y[_]=0,y[p]=0,y[g]=P>0?1:-1,c.push(y.x,y.y,y.z),h.push(q/z),h.push(1-D/E),A+=1}}for(let D=0;D<E;D++)for(let L=0;L<z;L++){const q=u+L+N*D,tt=u+L+N*(D+1),ct=u+(L+1)+N*(D+1),at=u+(L+1)+N*D;l.push(q,tt,at),l.push(tt,ct,at),O+=6}a.addGroup(f,O,x),f+=O,u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Pu extends en{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],d=[],c=e/2,h=Math.PI/2*t,u=e,f=2*h+u,m=i*2+o,_=s+1,p=new Y,g=new Y;for(let b=0;b<=m;b++){let R=0,M=0,T=0,P=0;if(b<=i){const x=b/i,w=x*Math.PI/2;M=-c-t*Math.cos(w),T=t*Math.sin(w),P=-t*Math.cos(w),R=x*h}else if(b<=i+o){const x=(b-i)/o;M=-c+x*e,T=t,P=0,R=h+x*u}else{const x=(b-i-o)/i,w=x*Math.PI/2;M=c+t*Math.sin(w),T=t*Math.cos(w),P=t*Math.sin(w),R=h+u+x*h}const z=Math.max(0,Math.min(1,R/f));let E=0;b===0?E=.5/s:b===m&&(E=-.5/s);for(let x=0;x<=s;x++){const w=x/s,B=w*Math.PI*2,k=Math.sin(B),V=Math.cos(B);g.x=-T*V,g.y=M,g.z=T*k,a.push(g.x,g.y,g.z),p.set(-T*V,P,T*k),p.normalize(),l.push(p.x,p.y,p.z),d.push(w+E,z)}if(b>0){const x=(b-1)*_;for(let w=0;w<s;w++){const B=x+w,k=x+w+1,V=b*_+w,W=b*_+w+1;r.push(B,k,V),r.push(k,W,V)}}}this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pu(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class El extends en{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],d=new Y,c=new ie;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=i+h/e*s;d.x=t*Math.cos(f),d.y=t*Math.sin(f),r.push(d.x,d.y,d.z),a.push(0,0,1),c.x=(r[u]/t+1)/2,c.y=(r[u+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class En extends en{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const d=this;s=Math.floor(s),o=Math.floor(o);const c=[],h=[],u=[],f=[];let m=0;const _=[],p=i/2;let g=0;b(),r===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(c),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(f,2));function b(){const M=new Y,T=new Y;let P=0;const z=(e-t)/i;for(let E=0;E<=o;E++){const x=[],w=E/o,B=w*(e-t)+t;for(let k=0;k<=s;k++){const V=k/s,W=V*l+a,N=Math.sin(W),H=Math.cos(W);T.x=B*N,T.y=-w*i+p,T.z=B*H,h.push(T.x,T.y,T.z),M.set(N,z,H).normalize(),u.push(M.x,M.y,M.z),f.push(V,1-w),x.push(m++)}_.push(x)}for(let E=0;E<s;E++)for(let x=0;x<o;x++){const w=_[x][E],B=_[x+1][E],k=_[x+1][E+1],V=_[x][E+1];(t>0||x!==0)&&(c.push(w,B,V),P+=3),(e>0||x!==o-1)&&(c.push(B,k,V),P+=3)}d.addGroup(g,P,0),g+=P}function R(M){const T=m,P=new ie,z=new Y;let E=0;const x=M===!0?t:e,w=M===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,p*w,0),u.push(0,w,0),f.push(.5,.5),m++;const B=m;for(let k=0;k<=s;k++){const W=k/s*l+a,N=Math.cos(W),H=Math.sin(W);z.x=x*H,z.y=p*w,z.z=x*N,h.push(z.x,z.y,z.z),u.push(0,w,0),P.x=N*.5+.5,P.y=H*.5*w+.5,f.push(P.x,P.y),m++}for(let k=0;k<s;k++){const V=T+k,W=B+k;M===!0?c.push(W,W+1,V):c.push(W+1,W,V),E+=3}d.addGroup(g,E,M===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Tl extends en{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),d(i),c(),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(o.slice(),3)),this.setAttribute("uv",new Oe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const R=new Y,M=new Y,T=new Y;for(let P=0;P<e.length;P+=3)f(e[P+0],R),f(e[P+1],M),f(e[P+2],T),l(R,M,T,b)}function l(b,R,M,T){const P=T+1,z=[];for(let E=0;E<=P;E++){z[E]=[];const x=b.clone().lerp(M,E/P),w=R.clone().lerp(M,E/P),B=P-E;for(let k=0;k<=B;k++)k===0&&E===P?z[E][k]=x:z[E][k]=x.clone().lerp(w,k/B)}for(let E=0;E<P;E++)for(let x=0;x<2*(P-E)-1;x++){const w=Math.floor(x/2);x%2===0?(u(z[E][w+1]),u(z[E+1][w]),u(z[E][w])):(u(z[E][w+1]),u(z[E+1][w+1]),u(z[E+1][w]))}}function d(b){const R=new Y;for(let M=0;M<o.length;M+=3)R.x=o[M+0],R.y=o[M+1],R.z=o[M+2],R.normalize().multiplyScalar(b),o[M+0]=R.x,o[M+1]=R.y,o[M+2]=R.z}function c(){const b=new Y;for(let R=0;R<o.length;R+=3){b.x=o[R+0],b.y=o[R+1],b.z=o[R+2];const M=p(b)/2/Math.PI+.5,T=g(b)/Math.PI+.5;r.push(M,1-T)}m(),h()}function h(){for(let b=0;b<r.length;b+=6){const R=r[b+0],M=r[b+2],T=r[b+4],P=Math.max(R,M,T),z=Math.min(R,M,T);P>.9&&z<.1&&(R<.2&&(r[b+0]+=1),M<.2&&(r[b+2]+=1),T<.2&&(r[b+4]+=1))}}function u(b){o.push(b.x,b.y,b.z)}function f(b,R){const M=b*3;R.x=t[M+0],R.y=t[M+1],R.z=t[M+2]}function m(){const b=new Y,R=new Y,M=new Y,T=new Y,P=new ie,z=new ie,E=new ie;for(let x=0,w=0;x<o.length;x+=9,w+=6){b.set(o[x+0],o[x+1],o[x+2]),R.set(o[x+3],o[x+4],o[x+5]),M.set(o[x+6],o[x+7],o[x+8]),P.set(r[w+0],r[w+1]),z.set(r[w+2],r[w+3]),E.set(r[w+4],r[w+5]),T.copy(b).add(R).add(M).divideScalar(3);const B=p(T);_(P,w+0,b,B),_(z,w+2,R,B),_(E,w+4,M,B)}}function _(b,R,M,T){T<0&&b.x===1&&(r[R]=b.x-1),M.x===0&&M.z===0&&(r[R]=T/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.vertices,t.indices,t.radius,t.detail)}}class Lu extends Tl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lu(t.radius,t.detail)}}class Du extends Tl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Du(t.radius,t.detail)}}class Ai extends en{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),d=a+1,c=l+1,h=t/a,u=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<c;g++){const b=g*u-r;for(let R=0;R<d;R++){const M=R*h-o;m.push(M,-b,0),_.push(0,0,1),p.push(R/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){const R=b+d*g,M=b+d*(g+1),T=b+1+d*(g+1),P=b+1+d*g;f.push(R,M,P),f.push(M,T,P)}this.setIndex(f),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.width,t.height,t.widthSegments,t.heightSegments)}}class Iu extends en{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],d=[],c=[];let h=t;const u=(e-t)/s,f=new Y,m=new ie;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const g=o+p/i*r;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),d.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,c.push(m.x,m.y)}h+=u}for(let _=0;_<s;_++){const p=_*(i+1);for(let g=0;g<i;g++){const b=g+p,R=b,M=b+i+1,T=b+i+2,P=b+1;a.push(R,M,P),a.push(M,T,P)}}this.setIndex(a),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Iu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zi extends en{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let d=0;const c=[],h=new Y,u=new Y,f=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){const b=[],R=g/i,M=r+R*a,T=t*Math.cos(M),P=Math.sqrt(t*t-T*T);let z=0;g===0&&r===0?z=.5/e:g===i&&l===Math.PI&&(z=-.5/e);for(let E=0;E<=e;E++){const x=E/e,w=s+x*o;h.x=-P*Math.cos(w),h.y=T,h.z=P*Math.sin(w),m.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),p.push(x+z,1-R),b.push(d++)}c.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){const R=c[g][b+1],M=c[g][b],T=c[g+1][b],P=c[g+1][b+1];(g!==0||r>0)&&f.push(R,M,P),(g!==i-1||l<Math.PI)&&f.push(M,T,P)}this.setIndex(f),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(_,3)),this.setAttribute("uv",new Oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Mi extends en{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],d=[],c=[],h=[],u=new Y,f=new Y,m=new Y;for(let _=0;_<=i;_++){const p=r+_/i*a;for(let g=0;g<=s;g++){const b=g/s*o;f.x=(t+e*Math.cos(p))*Math.cos(b),f.y=(t+e*Math.cos(p))*Math.sin(b),f.z=e*Math.sin(p),d.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),m.subVectors(f,u).normalize(),c.push(m.x,m.y,m.z),h.push(g/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const g=(s+1)*_+p-1,b=(s+1)*(_-1)+p-1,R=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(g,b,M),l.push(b,R,M)}this.setIndex(l),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class fv extends en{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new Y,o=new Y;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let d=0,c=l.length;d<c;++d){const h=l[d],u=h.start,f=h.count;for(let m=u,_=u+f;m<_;m+=3)for(let p=0;p<3;p++){const g=a.getX(m+p),b=a.getX(m+(p+1)%3);s.fromBufferAttribute(r,g),o.fromBufferAttribute(r,b),Oh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let d=0;d<3;d++){const c=3*a+d,h=3*a+(d+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,h),Oh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new Oe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Oh(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Go(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Fh(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Fh(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Vn(n){const t={};for(let e=0;e<n.length;e++){const i=Go(n[e]);for(const s in i)t[s]=i[s]}return t}function Fh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function pv(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function e0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}const to={clone:Go,merge:Vn};var mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hn extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mv,this.fragmentShader=gv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Go(t.uniforms),this.uniformsGroups=pv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(s.value);break;case"v2":this.uniforms[i].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[i].value=new we().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class n0 extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gi extends Ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nd,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vv extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ug,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _v extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const uc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(kh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!kh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function kh(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class xv{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,l;const d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,o===!1&&s.onStart!==void 0&&s.onStart(c,r,a),o=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return d.push(c,h),this},this.removeHandler=function(c){const h=d.indexOf(c);return h!==-1&&d.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=d.length;h<u;h+=2){const f=d[h],m=d[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const yv=new xv;class Uu{constructor(t){this.manager=t!==void 0?t:yv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Uu.DEFAULT_MATERIAL_NAME="__DEFAULT";const wo=new WeakMap;class Mv extends Uu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=uc.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let h=wo.get(r);h===void 0&&(h=[],wo.set(r,h)),h.push({onLoad:e,onError:s})}return r}const a=Fr("img");function l(){c(),e&&e(this);const h=wo.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}wo.delete(this),o.manager.itemEnd(t)}function d(h){c(),s&&s(h),uc.remove(`image:${t}`);const u=wo.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onError&&m.onError(h)}wo.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",d,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",d,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),uc.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class bv extends Uu{constructor(t){super(t)}load(t,e,i,s){const o=new Cn,r=new Mv(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class Al extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class wv extends Al{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const hc=new Ke,Bh=new Y,zh=new Y;class Nu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ru,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Bh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bh),zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(hc,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,d=s?s.y/o.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+d,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+d,0,0,.5,.5,0,0,0,1),e.multiply(hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Sa=new Y,Ea=new Wo,Ui=new Y;let i0=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,Ea,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ea,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Sa,Ea,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ea,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Ss=new Y,Hh=new ie,Gh=new ie;class Kn extends i0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Gh),e.subVectors(Gh,Hh)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,d=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/d,s*=r.width/l,i*=r.height/d}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Sv extends Nu{constructor(){super(new Kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=zo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class s0 extends Al{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Sv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Ev extends Nu{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0}}class Cl extends Al{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ev}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Rl extends i0{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,r=o+d*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Tv extends Nu{constructor(){super(new Rl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vh extends Al{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Tv}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Av extends en{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const So=-90,Eo=1;class Cv extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Kn(So,Eo,t,e);s.layers=this.layers,this.add(s);const o=new Kn(So,Eo,t,e);o.layers=this.layers,this.add(o);const r=new Kn(So,Eo,t,e);r.layers=this.layers,this.add(r);const a=new Kn(So,Eo,t,e);a.layers=this.layers,this.add(a);const l=new Kn(So,Eo,t,e);l.layers=this.layers,this.add(l);const d=new Kn(So,Eo,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const d of e)this.remove(d);if(t===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,d,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Rv extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Pv{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Lv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Lv(){this._document.hidden===!1&&this.reset()}class Fd extends Kp{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const Wh=new Ke;class Dv{constructor(t,e,i=0,s=1/0){this.ray=new Sl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Cu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):He("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wh),this}intersectObject(t,e=!0,i=[]){return kd(t,this,i,e),i.sort($h),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)kd(t[s],this,i,e);return i.sort($h),i}}function $h(n,t){return n.distance-t.distance}function kd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)kd(o[r],t,e,!0)}}class o0{static{o0.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}}const Xh=new Y,Ta=new Y,To=new Y,Ao=new Y,fc=new Y,Iv=new Y,Uv=new Y;class Nv{constructor(t=new Y,e=new Y){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Xh.subVectors(t,this.start),Ta.subVectors(this.end,this.start);const i=Ta.dot(Ta);if(i===0)return 0;let o=Ta.dot(Xh)/i;return e&&(o=Ce(o,0,1)),o}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Iv,i=Uv){const s=10000000000000001e-32;let o,r;const a=this.start,l=t.start,d=this.end,c=t.end;To.subVectors(d,a),Ao.subVectors(c,l),fc.subVectors(a,l);const h=To.dot(To),u=Ao.dot(Ao),f=Ao.dot(fc);if(h<=s&&u<=s)return e.copy(a),i.copy(l),e.sub(i),e.dot(e);if(h<=s)o=0,r=f/u,r=Ce(r,0,1);else{const m=To.dot(fc);if(u<=s)r=0,o=Ce(-m/h,0,1);else{const _=To.dot(Ao),p=h*u-_*_;p!==0?o=Ce((_*f-m*u)/p,0,1):o=0,r=(_*o+f)/u,r<0?(r=0,o=Ce(-m/h,0,1)):r>1&&(r=1,o=Ce((_-m)/h,0,1))}}return e.copy(a).addScaledVector(To,o),i.copy(l).addScaledVector(Ao,r),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function qh(n,t,e,i){const s=Ov(i);switch(e){case zp:return n*t;case Gp:return n*t/s.components*s.byteLength;case Mu:return n*t/s.components*s.byteLength;case Qs:return n*t*2/s.components*s.byteLength;case bu:return n*t*2/s.components*s.byteLength;case Hp:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case wu:return n*t*4/s.components*s.byteLength;case Ya:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rd:case ld:return Math.max(n,16)*Math.max(t,8)/4;case od:case ad:return Math.max(n,8)*Math.max(t,8)/2;case cd:case dd:case hd:case fd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ud:case ol:case pd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case md:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gd:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vd:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _d:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case xd:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yd:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Md:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case bd:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case wd:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sd:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ed:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Td:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ad:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Cd:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Rd:case Pd:case Ld:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Dd:case Id:return Math.ceil(n/4)*Math.ceil(t/4)*8;case rl:case Ud:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ov(n){switch(n){case ri:case Op:return{byteLength:1,components:1};case Ur:case Fp:case Fn:return{byteLength:2,components:1};case xu:case yu:return{byteLength:2,components:4};case qi:case _u:case Gi:return{byteLength:4,components:1};case kp:case Bp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uu}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function r0(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Fv(n){const t=new WeakMap;function e(a,l){const d=a.array,c=a.usage,h=d.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,d,c),a.onUploadCallback();let f;if(d instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=n.HALF_FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=n.SHORT;else if(d instanceof Uint32Array)f=n.UNSIGNED_INT;else if(d instanceof Int32Array)f=n.INT;else if(d instanceof Int8Array)f=n.BYTE;else if(d instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,d){const c=l.array,h=l.updateRanges;if(n.bindBuffer(d,a),h.length===0)n.bufferSubData(d,0,c);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){const m=h[u],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];n.bufferSubData(d,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const d=t.get(a);if(d===void 0)t.set(a,e(a,l));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,a,l),d.version=a.version}}return{get:s,remove:o,update:r}}var kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bv=`#ifdef USE_ALPHAHASH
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
#endif`,zv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wv=`#ifdef USE_AOMAP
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
#endif`,$v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xv=`#ifdef USE_BATCHING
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
#endif`,qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jv=`#ifdef USE_IRIDESCENCE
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
#endif`,jv=`#ifdef USE_BUMPMAP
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a1=`#define PI 3.141592653589793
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
} // validated`,l1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c1=`vec3 transformedNormal = objectNormal;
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
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p1="gl_FragColor = linearToOutputTexel( gl_FragColor );",m1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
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
}`,T1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N1=`PhysicalMaterial material;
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
#endif`,O1=`uniform sampler2D dfgLUT;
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
}`,F1=`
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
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
#endif`,B1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y1=`#if defined( USE_POINTS_UV )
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
#endif`,K1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a_=`#ifdef USE_NORMALMAP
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
#endif`,l_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,S_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,T_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,C_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const k_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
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
}`,$_=`#if DEPTH_PACKING == 3200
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
}`,X_=`#define DISTANCE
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
}`,q_=`#define DISTANCE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`uniform float scale;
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
}`,J_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,lx=`#define STANDARD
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
}`,cx=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,ux=`#define TOON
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
}`,hx=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:kv,alphahash_pars_fragment:Bv,alphamap_fragment:zv,alphamap_pars_fragment:Hv,alphatest_fragment:Gv,alphatest_pars_fragment:Vv,aomap_fragment:Wv,aomap_pars_fragment:$v,batching_pars_vertex:Xv,batching_vertex:qv,begin_vertex:Yv,beginnormal_vertex:Kv,bsdfs:Zv,iridescence_fragment:Jv,bumpmap_pars_fragment:jv,clipping_planes_fragment:Qv,clipping_planes_pars_fragment:t1,clipping_planes_pars_vertex:e1,clipping_planes_vertex:n1,color_fragment:i1,color_pars_fragment:s1,color_pars_vertex:o1,color_vertex:r1,common:a1,cube_uv_reflection_fragment:l1,defaultnormal_vertex:c1,displacementmap_pars_vertex:d1,displacementmap_vertex:u1,emissivemap_fragment:h1,emissivemap_pars_fragment:f1,colorspace_fragment:p1,colorspace_pars_fragment:m1,envmap_fragment:g1,envmap_common_pars_fragment:v1,envmap_pars_fragment:_1,envmap_pars_vertex:x1,envmap_physical_pars_fragment:P1,envmap_vertex:y1,fog_vertex:M1,fog_pars_vertex:b1,fog_fragment:w1,fog_pars_fragment:S1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:T1,lights_lambert_fragment:A1,lights_lambert_pars_fragment:C1,lights_pars_begin:R1,lights_toon_fragment:L1,lights_toon_pars_fragment:D1,lights_phong_fragment:I1,lights_phong_pars_fragment:U1,lights_physical_fragment:N1,lights_physical_pars_fragment:O1,lights_fragment_begin:F1,lights_fragment_maps:k1,lights_fragment_end:B1,lightprobes_pars_fragment:z1,logdepthbuf_fragment:H1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:V1,logdepthbuf_vertex:W1,map_fragment:$1,map_pars_fragment:X1,map_particle_fragment:q1,map_particle_pars_fragment:Y1,metalnessmap_fragment:K1,metalnessmap_pars_fragment:Z1,morphinstance_vertex:J1,morphcolor_vertex:j1,morphnormal_vertex:Q1,morphtarget_pars_vertex:t_,morphtarget_vertex:e_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:o_,normal_vertex:r_,normalmap_pars_fragment:a_,clearcoat_normal_fragment_begin:l_,clearcoat_normal_fragment_maps:c_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:u_,opaque_fragment:h_,packing:f_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:v_,roughnessmap_fragment:__,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:M_,shadowmap_vertex:b_,shadowmask_pars_fragment:w_,skinbase_vertex:S_,skinning_pars_vertex:E_,skinning_vertex:T_,skinnormal_vertex:A_,specularmap_fragment:C_,specularmap_pars_fragment:R_,tonemapping_fragment:P_,tonemapping_pars_fragment:L_,transmission_fragment:D_,transmission_pars_fragment:I_,uv_pars_fragment:U_,uv_pars_vertex:N_,uv_vertex:O_,worldpos_vertex:F_,background_vert:k_,background_frag:B_,backgroundCube_vert:z_,backgroundCube_frag:H_,cube_vert:G_,cube_frag:V_,depth_vert:W_,depth_frag:$_,distance_vert:X_,distance_frag:q_,equirect_vert:Y_,equirect_frag:K_,linedashed_vert:Z_,linedashed_frag:J_,meshbasic_vert:j_,meshbasic_frag:Q_,meshlambert_vert:tx,meshlambert_frag:ex,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:sx,meshnormal_frag:ox,meshphong_vert:rx,meshphong_frag:ax,meshphysical_vert:lx,meshphysical_frag:cx,meshtoon_vert:dx,meshtoon_frag:ux,points_vert:hx,points_frag:fx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:vx},Wt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Y},probesMax:{value:new Y},probesResolution:{value:new Y}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Zn={basic:{uniforms:Vn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Vn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Vn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Vn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Vn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Vn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Vn([Wt.points,Wt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Vn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Vn([Wt.common,Wt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Vn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Vn([Wt.sprite,Wt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:Vn([Wt.common,Wt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:Vn([Wt.lights,Wt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Zn.physical={uniforms:Vn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};const Aa={r:0,b:0,g:0},_x=new Ke,a0=new we;a0.set(-1,0,0,0,1,0,0,0,1);function xx(n,t,e,i,s,o){const r=new $t(0);let a=s===!0?0:1,l,d,c=null,h=0,u=null;function f(b){let R=b.isScene===!0?b.background:null;if(R&&R.isTexture){const M=b.backgroundBlurriness>0;R=t.get(R,M)}return R}function m(b){let R=!1;const M=f(b);M===null?p(r,a):M&&M.isColor&&(p(M,1),R=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,R){const M=f(R);M&&(M.isCubeTexture||M.mapping===wl)?(d===void 0&&(d=new oe(new Xn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Go(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,P,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=M,d.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(_x.makeRotationFromEuler(R.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(a0),d.material.toneMapped=ke.getTransfer(M.colorSpace)!==$e,(c!==M||h!==M.version||u!==n.toneMapping)&&(d.material.needsUpdate=!0,c=M,h=M.version,u=n.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new oe(new Ai(2,2),new hn({name:"BackgroundMaterial",uniforms:Go(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=ke.getTransfer(M.colorSpace)!==$e,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,R){b.getRGB(Aa,e0(n)),e.buffers.color.setClear(Aa.r,Aa.g,Aa.b,R,o)}function g(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,R=1){r.set(b),a=R,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(r,a)},render:m,addToRenderList:_,dispose:g}}function yx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function a(B,k,V,W,N){let H=!1;const A=h(B,W,V,k);o!==A&&(o=A,d(o.object)),H=f(B,W,V,N),H&&m(B,W,V,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,M(B,k,V,W),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function d(B){return n.bindVertexArray(B)}function c(B){return n.deleteVertexArray(B)}function h(B,k,V,W){const N=W.wireframe===!0;let H=i[k.id];H===void 0&&(H={},i[k.id]=H);const A=B.isInstancedMesh===!0?B.id:0;let O=H[A];O===void 0&&(O={},H[A]=O);let y=O[V.id];y===void 0&&(y={},O[V.id]=y);let D=y[N];return D===void 0&&(D=u(l()),y[N]=D),D}function u(B){const k=[],V=[],W=[];for(let N=0;N<e;N++)k[N]=0,V[N]=0,W[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:W,object:B,attributes:{},index:null}}function f(B,k,V,W){const N=o.attributes,H=k.attributes;let A=0;const O=V.getAttributes();for(const y in O)if(O[y].location>=0){const L=N[y];let q=H[y];if(q===void 0&&(y==="instanceMatrix"&&B.instanceMatrix&&(q=B.instanceMatrix),y==="instanceColor"&&B.instanceColor&&(q=B.instanceColor)),L===void 0||L.attribute!==q||q&&L.data!==q.data)return!0;A++}return o.attributesNum!==A||o.index!==W}function m(B,k,V,W){const N={},H=k.attributes;let A=0;const O=V.getAttributes();for(const y in O)if(O[y].location>=0){let L=H[y];L===void 0&&(y==="instanceMatrix"&&B.instanceMatrix&&(L=B.instanceMatrix),y==="instanceColor"&&B.instanceColor&&(L=B.instanceColor));const q={};q.attribute=L,L&&L.data&&(q.data=L.data),N[y]=q,A++}o.attributes=N,o.attributesNum=A,o.index=W}function _(){const B=o.newAttributes;for(let k=0,V=B.length;k<V;k++)B[k]=0}function p(B){g(B,0)}function g(B,k){const V=o.newAttributes,W=o.enabledAttributes,N=o.attributeDivisors;V[B]=1,W[B]===0&&(n.enableVertexAttribArray(B),W[B]=1),N[B]!==k&&(n.vertexAttribDivisor(B,k),N[B]=k)}function b(){const B=o.newAttributes,k=o.enabledAttributes;for(let V=0,W=k.length;V<W;V++)k[V]!==B[V]&&(n.disableVertexAttribArray(V),k[V]=0)}function R(B,k,V,W,N,H,A){A===!0?n.vertexAttribIPointer(B,k,V,N,H):n.vertexAttribPointer(B,k,V,W,N,H)}function M(B,k,V,W){_();const N=W.attributes,H=V.getAttributes(),A=k.defaultAttributeValues;for(const O in H){const y=H[O];if(y.location>=0){let D=N[O];if(D===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(D=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(D=B.instanceColor)),D!==void 0){const L=D.normalized,q=D.itemSize,tt=t.get(D);if(tt===void 0)continue;const ct=tt.buffer,at=tt.type,wt=tt.bytesPerElement,X=at===n.INT||at===n.UNSIGNED_INT||D.gpuType===_u;if(D.isInterleavedBufferAttribute){const Q=D.data,Rt=Q.stride,qt=D.offset;if(Q.isInstancedInterleavedBuffer){for(let Pt=0;Pt<y.locationSize;Pt++)g(y.location+Pt,Q.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Pt=0;Pt<y.locationSize;Pt++)p(y.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let Pt=0;Pt<y.locationSize;Pt++)R(y.location+Pt,q/y.locationSize,at,L,Rt*wt,(qt+q/y.locationSize*Pt)*wt,X)}else{if(D.isInstancedBufferAttribute){for(let Q=0;Q<y.locationSize;Q++)g(y.location+Q,D.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Q=0;Q<y.locationSize;Q++)p(y.location+Q);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let Q=0;Q<y.locationSize;Q++)R(y.location+Q,q/y.locationSize,at,L,q*wt,q/y.locationSize*Q*wt,X)}}else if(A!==void 0){const L=A[O];if(L!==void 0)switch(L.length){case 2:n.vertexAttrib2fv(y.location,L);break;case 3:n.vertexAttrib3fv(y.location,L);break;case 4:n.vertexAttrib4fv(y.location,L);break;default:n.vertexAttrib1fv(y.location,L)}}}}b()}function T(){x();for(const B in i){const k=i[B];for(const V in k){const W=k[V];for(const N in W){const H=W[N];for(const A in H)c(H[A].object),delete H[A];delete W[N]}}delete i[B]}}function P(B){if(i[B.id]===void 0)return;const k=i[B.id];for(const V in k){const W=k[V];for(const N in W){const H=W[N];for(const A in H)c(H[A].object),delete H[A];delete W[N]}}delete i[B.id]}function z(B){for(const k in i){const V=i[k];for(const W in V){const N=V[W];if(N[B.id]===void 0)continue;const H=N[B.id];for(const A in H)c(H[A].object),delete H[A];delete N[B.id]}}}function E(B){for(const k in i){const V=i[k],W=B.isInstancedMesh===!0?B.id:0,N=V[W];if(N!==void 0){for(const H in N){const A=N[H];for(const O in A)c(A[O].object),delete A[O];delete N[H]}delete V[W],Object.keys(V).length===0&&delete i[k]}}}function x(){w(),r=!0,o!==s&&(o=s,d(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:x,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:P,releaseStatesOfObject:E,releaseStatesOfProgram:z,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function Mx(n,t,e){let i;function s(l){i=l}function o(l,d){n.drawArrays(i,l,d),e.update(d,i,1)}function r(l,d,c){c!==0&&(n.drawArraysInstanced(i,l,d,c),e.update(d,i,c))}function a(l,d,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,c);let u=0;for(let f=0;f<c;f++)u+=d[f];e.update(u,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function bx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(z){return!(z!==Si&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(z){const E=z===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==ri&&z!==Gi&&!E&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const c=l(d);c!==d&&(ge("WebGLRenderer:",d,"not supported, using",c,"instead."),d=c);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:M,maxSamples:T,samples:P}}function wx(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new As,a=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,f){const m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||o&&!p)o?c(null):d();else{const b=o?0:i,R=b*4;let M=g.clippingState||null;l.value=M,M=c(m,u,R,f);for(let T=0;T!==R;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function d(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,u,f,m){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=f+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let R=0,M=f;R!==_;++R,M+=4)r.copy(h[R]).applyMatrix4(b,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const No=4,Sx=6,Ex=20,Tx=256,rr=new Rl,Yh=new $t;let pc=null,mc=0,gc=0,vc=!1;const Ax=new Y,Bs=new Y;class Kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=Ax}=o;pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=vc,t.scissorTest=!1,Co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Bo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Fn,format:Si,colorSpace:al,depthBuffer:!1},s=Zh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zh(t,e,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Cx(o)),this._blurMaterial=Px(o,t,e),this._ggxMaterial=Rx(o,t,e)}return s}_compileMaterial(t){const e=new oe(new en,t);this._renderer.compile(e,rr)}_sceneToCubeUV(t,e,i,s,o){const l=new Kn(90,1,e,i),d=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Yh),h.toneMapping=Xi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new oe(new Xn,new ai({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let g=!1;const b=t.background;b?b.isColor&&(p.color.copy(b),t.background=null,g=!0):(p.color.copy(Yh),g=!0);for(let R=0;R<6;R++){const M=R%3;M===0?(l.up.set(0,d[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[R],o.y,o.z)):M===1?(l.up.set(0,0,d[R]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[R],o.z)):(l.up.set(0,d[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[R]));const T=this._cubeSize;Co(s,M*T,R>2?T:0,T,T),h.setRenderTarget(s),g&&h.render(_,l),h.render(t,l)}h.toneMapping=f,h.autoClear=u,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===js||t.mapping===Bo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Co(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,rr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,d=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),h=Math.sqrt(d*d-c*c),u=d*1.25,f=h*u,{_lodMax:m}=this,_=this._sizeLods[i],p=3*_*(i>m-No?i-m+No:0),g=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,Co(o,p,g,3*_,2*_),s.setRenderTarget(o),s.render(a,rr),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=m-i,Co(t,p,g,3*_,2*_),s.setRenderTarget(t),s.render(a,rr)}_blur(t,e,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,r),this._blurPass(o,t,i,i,r)}_blurPass(t,e,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const d=a.uniforms;d.envMap.value=t.texture,d.sigma.value=o,d.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],h=3*c*(s>this._lodMax-No?s-this._lodMax+No:0),u=4*(this._cubeSize-c);Co(e,h,u,3*c,2*c),r.setRenderTarget(e),r.render(l,rr)}}function Cx(n){const t=[],e=[];let i=n;const s=n-No+1+Sx;for(let o=0;o<s;o++){const r=Math.pow(2,i);t.push(r);const a=1/(r-2),l=-a,d=1+a,c=[l,l,d,l,d,d,l,l,d,d,l,d],h=6,u=6,f=3,m=new Float32Array(f*u*h),_=new Float32Array(f*u*h);for(let g=0;g<h;g++){const b=g%3*2/3-1,R=g>2?0:-1,M=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];m.set(M,f*u*g);for(let T=0;T<u;T++){const P=c[T*2]*2-1,z=c[T*2+1]*2-1;g===0?Bs.set(1,z,P):g===1?Bs.set(-P,1,-z):g===2?Bs.set(-P,z,1):g===3?Bs.set(-1,z,-P):g===4?Bs.set(-P,-1,z):Bs.set(P,z,-1),Bs.toArray(_,(g*u+T)*f)}}const p=new en;p.setAttribute("position",new On(m,f)),p.setAttribute("outputDirection",new On(_,f)),e.push(new oe(p,null)),i>No&&i--}return{lodMeshes:e,sizeLods:t}}function Zh(n,t,e){const i=new Rn(n,t,e);return i.texture.mapping=wl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Co(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Rx(n,t,e){return new hn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Tx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Px(n,t,e){return new hn({name:"SphericalGaussianBlur",defines:{SAMPLES:Ex,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Jh(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function jh(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Pl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class l0 extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),o=new hn({name:"CubemapFromEquirect",uniforms:Go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:$i});o.uniforms.tEquirect.value=e;const r=new oe(s,o),a=e.minFilter;return e.minFilter===Ys&&(e.minFilter=yn),new Cv(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}function Lx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?r(u):o(u)}function o(u){if(u&&u.isTexture){const f=u.mapping;if(f===Bl||f===zl)if(t.has(u)){const m=t.get(u).texture;return a(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const _=new l0(m.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",d),a(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){const f=u.mapping,m=f===Bl||f===zl,_=f===js||f===Bo;if(m||_){let p=e.get(u);const g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Kh(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const b=u.image;return m&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new Kh(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function a(u,f){return f===Bl?u.mapping=js:f===zl&&(u.mapping=Bo),u}function l(u){let f=0;const m=6;for(let _=0;_<m;_++)u[_]!==void 0&&f++;return f===m}function d(u){const f=u.target;f.removeEventListener("dispose",d);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function c(u){const f=u.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Dx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Fo("WebGLRenderer: "+i+" extension not supported."),s}}}function Ix(n,t,e,i){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)t.update(u[f],n.ARRAY_BUFFER)}function d(h){const u=[],f=h.index,m=h.attributes.position;let _=0;if(m===void 0)return;if(f!==null){const b=f.array;_=f.version;for(let R=0,M=b.length;R<M;R+=3){const T=b[R+0],P=b[R+1],z=b[R+2];u.push(T,P,P,z,z,T)}}else{const b=m.array;_=m.version;for(let R=0,M=b.length/3-1;R<M;R+=3){const T=R+0,P=R+1,z=R+2;u.push(T,P,P,z,z,T)}}const p=new(m.count>=65535?Yp:qp)(u,1);p.version=_;const g=o.get(h);g&&t.remove(g),o.set(h,p)}function c(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&d(h)}else d(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function Ux(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,u){n.drawElements(i,u,o,h*r),e.update(u,i,1)}function d(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,o,h*r,f),e.update(u,i,f))}function c(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,h,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=d,this.renderMultiDraw=c}function Nx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:He("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ox(n,t,e){const i=new WeakMap,s=new Je;function o(r,a,l){const d=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let x=function(){z.dispose(),i.delete(a),a.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let R=0;f===!0&&(R=1),m===!0&&(R=2),_===!0&&(R=3);let M=a.attributes.position.count*R,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const P=new Float32Array(M*T*4*h),z=new $p(P,M,T,h);z.type=Gi,z.needsUpdate=!0;const E=R*4;for(let w=0;w<h;w++){const B=p[w],k=g[w],V=b[w],W=M*T*4*w;for(let N=0;N<B.count;N++){const H=N*E;f===!0&&(s.fromBufferAttribute(B,N),P[W+H+0]=s.x,P[W+H+1]=s.y,P[W+H+2]=s.z,P[W+H+3]=0),m===!0&&(s.fromBufferAttribute(k,N),P[W+H+4]=s.x,P[W+H+5]=s.y,P[W+H+6]=s.z,P[W+H+7]=0),_===!0&&(s.fromBufferAttribute(V,N),P[W+H+8]=s.x,P[W+H+9]=s.y,P[W+H+10]=s.z,P[W+H+11]=V.itemSize===4?s.w:1)}}u={count:h,texture:z,size:new ie(M,T)},i.set(a,u),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<d.length;_++)f+=d[_];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",d)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function Fx(n,t,e,i,s){let o=new WeakMap;function r(d){const c=s.render.frame,h=d.geometry,u=t.get(d,h);if(o.get(u)!==c&&(t.update(u),o.set(u,c)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),o.get(d)!==c&&(e.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,n.ARRAY_BUFFER),o.set(d,c))),d.isSkinnedMesh){const f=d.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return u}function a(){o=new WeakMap}function l(d){const c=d.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const kx={[hu]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[bl]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function Bx(n,t,e,i,s,o){const r=new Rn(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const d=new en;d.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Oe([0,2,0,0,2,0],2));const c=new n0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new oe(d,c),u=new Rl(-1,1,1,-1,0,1);let f=null,m=null,_=!1,p,g=null,b=[],R=!1;this.setSize=function(M,T){r.setSize(M,T),a!==null&&a.setSize(M,T),l!==null&&l.setSize(M,T);for(let P=0;P<b.length;P++){const z=b[P];z.setSize&&z.setSize(M,T)}},this.setEffects=function(M){b=M,R=b.length>0&&b[0].isRenderPass===!0;const T=r.width,P=r.height;b.length>0&&a===null&&(a=new Rn(T,P,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(T,P,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));for(let z=0;z<b.length;z++){const E=b[z];E.setSize&&E.setSize(T,P)}},this.begin=function(M,T){if(_||M.toneMapping===Xi&&b.length===0)return!1;if(g=T,T!==null){const P=T.width,z=T.height;(r.width!==P||r.height!==z)&&this.setSize(P,z)}return R===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=Xi,!0},this.hasRenderPass=function(){return R},this.end=function(M,T){M.toneMapping=p,_=!0;let P=r,z=a;for(let E=0;E<b.length;E++){const x=b[E];x.enabled!==!1&&(x.render(M,z,P,T),x.needsSwap!==!1&&(P=z,z=z===a?l:a))}if(f!==M.outputColorSpace||m!==M.toneMapping){f=M.outputColorSpace,m=M.toneMapping,c.defines={},ke.getTransfer(f)===$e&&(c.defines.SRGB_TRANSFER="");const E=kx[m];E&&(c.defines[E]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(g),M.render(h,u),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),d.dispose(),c.dispose()}}const c0=new Cn,Bd=new Br(1,1),d0=new $p,u0=new $g,h0=new Qp,Qh=[],tf=[],ef=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function $o(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Qh[s];if(o===void 0&&(o=new Float32Array(s),Qh[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function vn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ll(n,t){let e=tf[t];e===void 0&&(e=new Int32Array(t),tf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function zx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Hx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),vn(e,t)}}function Gx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),vn(e,t)}}function Vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),vn(e,t)}}function Wx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,i))return;sf.set(i),n.uniformMatrix2fv(this.addr,!1,sf),vn(e,i)}}function $x(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,i))return;nf.set(i),n.uniformMatrix3fv(this.addr,!1,nf),vn(e,i)}}function Xx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,i))return;ef.set(i),n.uniformMatrix4fv(this.addr,!1,ef),vn(e,i)}}function qx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),vn(e,t)}}function Kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),vn(e,t)}}function Zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),vn(e,t)}}function Jx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),vn(e,t)}}function Qx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),vn(e,t)}}function ty(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),vn(e,t)}}function ey(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Bd.compareFunction=e.isReversedDepthBuffer()?Eu:Su,o=Bd):o=c0,e.setTexture2D(t||o,s)}function ny(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||u0,s)}function iy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||h0,s)}function sy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||d0,s)}function oy(n){switch(n){case 5126:return zx;case 35664:return Hx;case 35665:return Gx;case 35666:return Vx;case 35674:return Wx;case 35675:return $x;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Kx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return jx;case 36295:return Qx;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ry(n,t){n.uniform1fv(this.addr,t)}function ay(n,t){const e=$o(t,this.size,2);n.uniform2fv(this.addr,e)}function ly(n,t){const e=$o(t,this.size,3);n.uniform3fv(this.addr,e)}function cy(n,t){const e=$o(t,this.size,4);n.uniform4fv(this.addr,e)}function dy(n,t){const e=$o(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function uy(n,t){const e=$o(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hy(n,t){const e=$o(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fy(n,t){n.uniform1iv(this.addr,t)}function py(n,t){n.uniform2iv(this.addr,t)}function my(n,t){n.uniform3iv(this.addr,t)}function gy(n,t){n.uniform4iv(this.addr,t)}function vy(n,t){n.uniform1uiv(this.addr,t)}function _y(n,t){n.uniform2uiv(this.addr,t)}function xy(n,t){n.uniform3uiv(this.addr,t)}function yy(n,t){n.uniform4uiv(this.addr,t)}function My(n,t,e){const i=this.cache,s=t.length,o=Ll(e,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Bd:r=c0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function by(n,t,e){const i=this.cache,s=t.length,o=Ll(e,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||u0,o[r])}function wy(n,t,e){const i=this.cache,s=t.length,o=Ll(e,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||h0,o[r])}function Sy(n,t,e){const i=this.cache,s=t.length,o=Ll(e,s);gn(i,o)||(n.uniform1iv(this.addr,o),vn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||d0,o[r])}function Ey(n){switch(n){case 5126:return ry;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return dy;case 35675:return uy;case 35676:return hy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return vy;case 36294:return _y;case 36295:return xy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Sy}}class Ty{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=oy(e.type)}}class Ay{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ey(e.type)}}class Cy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const _c=/(\w+)(\])?(\[|\.)?/g;function of(n,t){n.seq.push(t),n.map[t.id]=t}function Ry(n,t,e){const i=n.name,s=i.length;for(_c.lastIndex=0;;){const o=_c.exec(i),r=_c.lastIndex;let a=o[1];const l=o[2]==="]",d=o[3];if(l&&(a=a|0),d===void 0||d==="["&&r+2===s){of(e,d===void 0?new Ty(a,n,t):new Ay(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Cy(a),of(e,h)),e=h}}}class ja{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Ry(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function rf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Py=37297;let Ly=0;function Dy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const af=new we;function Iy(n){ke._getMatrix(af,ke.workingColorSpace,n);const t=`mat3( ${af.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(n)){case ll:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function lf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Dy(n.getShaderSource(t),a)}else return o}function Uy(n,t){const e=Iy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Ny={[hu]:"Linear",[fu]:"Reinhard",[pu]:"Cineon",[bl]:"ACESFilmic",[gu]:"AgX",[vu]:"Neutral",[mu]:"Custom"};function Oy(n,t){const e=Ny[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ca=new Y;function Fy(){ke.getLuminanceCoefficients(Ca);const n=Ca.x.toFixed(4),t=Ca.y.toFixed(4),e=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ky(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function By(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function zy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function xr(n){return n!==""}function cf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function df(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(n){return n.replace(Hy,Vy)}const Gy=new Map;function Vy(n,t){let e=Re[t];if(e===void 0){const i=Gy.get(t);if(i!==void 0)e=Re[i],ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return zd(e)}const Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(n){return n.replace(Wy,$y)}function $y(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function hf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const Xy={[br]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function qy(n){return Xy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Yy={[js]:"ENVMAP_TYPE_CUBE",[Bo]:"ENVMAP_TYPE_CUBE",[wl]:"ENVMAP_TYPE_CUBE_UV"};function Ky(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Yy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Zy={[Bo]:"ENVMAP_MODE_REFRACTION"};function Jy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Zy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const jy={[Up]:"ENVMAP_BLENDING_MULTIPLY",[lg]:"ENVMAP_BLENDING_MIX",[cg]:"ENVMAP_BLENDING_ADD"};function Qy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jy[n.combine]||"ENVMAP_BLENDING_NONE"}function tM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function eM(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=qy(e),d=Ky(e),c=Jy(e),h=Qy(e),u=tM(e),f=ky(e),m=By(o),_=s.createProgram();let p,g,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xr).join(`
`),g.length>0&&(g+=`
`)):(p=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),g=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?Re.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Oy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,Uy("linearToOutputTexel",e.outputColorSpace),Fy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),r=zd(r),r=cf(r,e),r=df(r,e),a=zd(a),a=cf(a,e),a=df(a,e),r=uf(r),a=uf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const R=b+p+r,M=b+g+a,T=rf(s,s.VERTEX_SHADER,R),P=rf(s,s.FRAGMENT_SHADER,M);s.attachShader(_,T),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function z(B){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(T)||"",W=s.getShaderInfoLog(P)||"",N=k.trim(),H=V.trim(),A=W.trim();let O=!0,y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,P);else{const D=lf(s,T,"vertex"),L=lf(s,P,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+N+`
`+D+`
`+L)}else N!==""?ge("WebGLProgram: Program Info Log:",N):(H===""||A==="")&&(y=!1);y&&(B.diagnostics={runnable:O,programLog:N,vertexShader:{log:H,prefix:p},fragmentShader:{log:A,prefix:g}})}s.deleteShader(T),s.deleteShader(P),E=new ja(s,_),x=zy(s,_)}let E;this.getUniforms=function(){return E===void 0&&z(this),E};let x;this.getAttributes=function(){return x===void 0&&z(this),x};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Py)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ly++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=P,this}let nM=0;class iM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new sM(t),e.set(t,i)),i}}class sM{constructor(t){this.id=nM++,this.code=t,this.usedTimes=0}}function oM(n){return n===Qs||n===ol||n===rl}function rM(n,t,e,i,s,o){const r=new Cu,a=new iM,l=new Set,d=[],c=new Map,h=i.logarithmicDepthBuffer;let u=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(E){return l.add(E),E===0?"uv":`uv${E}`}function _(E,x,w,B,k,V){const W=B.fog,N=k.geometry,H=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,A=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,O=t.get(E.envMap||H,A),y=O&&O.mapping===wl?O.image.height:null,D=f[E.type];E.precision!==null&&(u=i.getMaxPrecision(E.precision),u!==E.precision&&ge("WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));const L=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=L!==void 0?L.length:0;let tt=0;N.morphAttributes.position!==void 0&&(tt=1),N.morphAttributes.normal!==void 0&&(tt=2),N.morphAttributes.color!==void 0&&(tt=3);let ct,at,wt,X;if(D){const We=Zn[D];ct=We.vertexShader,at=We.fragmentShader}else{ct=E.vertexShader,at=E.fragmentShader;const We=a.getVertexShaderStage(E),Pe=a.getFragmentShaderStage(E);a.update(E,We,Pe),wt=We.id,X=Pe.id}const Q=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),qt=k.isInstancedMesh===!0,Pt=k.isBatchedMesh===!0,de=!!E.map,me=!!E.matcap,re=!!O,_e=!!E.aoMap,De=!!E.lightMap,Se=!!E.bumpMap&&E.wireframe===!1,Ue=!!E.normalMap,Xe=!!E.displacementMap,je=!!E.emissiveMap,ae=!!E.metalnessMap,Ve=!!E.roughnessMap,et=E.anisotropy>0,on=E.clearcoat>0,Fe=E.dispersion>0,$=E.retroreflectivity>0,C=E.iridescence>0,ot=E.sheen>0,ft=E.transmission>0,vt=et&&!!E.anisotropyMap,At=on&&!!E.clearcoatMap,Ut=on&&!!E.clearcoatNormalMap,_t=on&&!!E.clearcoatRoughnessMap,yt=C&&!!E.iridescenceMap,Bt=C&&!!E.iridescenceThicknessMap,Zt=ot&&!!E.sheenColorMap,Nt=ot&&!!E.sheenRoughnessMap,Lt=!!E.specularMap,te=!!E.specularColorMap,se=!!E.specularIntensityMap,fe=ft&&!!E.transmissionMap,nt=ft&&!!E.thicknessMap,Ot=!!E.gradientMap,mt=!!E.alphaMap,Ft=E.alphaTest>0,Xt=!!E.alphaHash,Mt=!!E.extensions;let jt=Xi;E.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(jt=n.toneMapping);const Qt={shaderID:D,shaderType:E.type,shaderName:E.name,vertexShader:ct,fragmentShader:at,defines:E.defines,customVertexShaderID:wt,customFragmentShaderID:X,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:Pt,batchingColor:Pt&&k._colorsTexture!==null,instancing:qt,instancingColor:qt&&k.instanceColor!==null,instancingMorph:qt&&k.morphTexture!==null,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:de,matcap:me,envMap:re,envMapMode:re&&O.mapping,envMapCubeUVHeight:y,aoMap:_e,lightMap:De,bumpMap:Se,normalMap:Ue,displacementMap:Xe,emissiveMap:je,normalMapObjectSpace:Ue&&E.normalMapType===hg,normalMapTangentSpace:Ue&&E.normalMapType===Nd,packedNormalMap:Ue&&E.normalMapType===Nd&&oM(E.normalMap.format),metalnessMap:ae,roughnessMap:Ve,anisotropy:et,anisotropyMap:vt,clearcoat:on,clearcoatMap:At,clearcoatNormalMap:Ut,clearcoatRoughnessMap:_t,dispersion:Fe,retroreflection:$,iridescence:C,iridescenceMap:yt,iridescenceThicknessMap:Bt,sheen:ot,sheenColorMap:Zt,sheenRoughnessMap:Nt,specularMap:Lt,specularColorMap:te,specularIntensityMap:se,transmission:ft,transmissionMap:fe,thicknessMap:nt,gradientMap:Ot,opaque:E.transparent===!1&&E.blending===wr&&E.alphaToCoverage===!1,alphaMap:mt,alphaTest:Ft,alphaHash:Xt,combine:E.combine,mapUv:de&&m(E.map.channel),aoMapUv:_e&&m(E.aoMap.channel),lightMapUv:De&&m(E.lightMap.channel),bumpMapUv:Se&&m(E.bumpMap.channel),normalMapUv:Ue&&m(E.normalMap.channel),displacementMapUv:Xe&&m(E.displacementMap.channel),emissiveMapUv:je&&m(E.emissiveMap.channel),metalnessMapUv:ae&&m(E.metalnessMap.channel),roughnessMapUv:Ve&&m(E.roughnessMap.channel),anisotropyMapUv:vt&&m(E.anisotropyMap.channel),clearcoatMapUv:At&&m(E.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&m(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&m(E.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&m(E.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&m(E.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&m(E.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&m(E.sheenRoughnessMap.channel),specularMapUv:Lt&&m(E.specularMap.channel),specularColorMapUv:te&&m(E.specularColorMap.channel),specularIntensityMapUv:se&&m(E.specularIntensityMap.channel),transmissionMapUv:fe&&m(E.transmissionMap.channel),thicknessMapUv:nt&&m(E.thicknessMap.channel),alphaMapUv:mt&&m(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ue||et),vertexNormals:!!N.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(de||mt),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||N.attributes.normal===void 0&&Ue===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Rt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:tt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:de&&E.map.isVideoTexture===!0&&ke.getTransfer(E.map.colorSpace)===$e,decodeVideoTextureEmissive:je&&E.emissiveMap.isVideoTexture===!0&&ke.getTransfer(E.emissiveMap.colorSpace)===$e,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===pi,flipSided:E.side===Jn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Mt&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&E.extensions.multiDraw===!0||Pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function p(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const w in E.defines)x.push(w),x.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(g(x,E),b(x,E),x.push(n.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function g(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numSunLights),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numSunLightShadows),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function b(E,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),E.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),E.push(r.mask)}function R(E){const x=f[E.type];let w;if(x){const B=Zn[x];w=to.clone(B.uniforms)}else w=E.uniforms;return w}function M(E,x){let w=c.get(x);return w!==void 0?++w.usedTimes:(w=new eM(n,x,E,s),d.push(w),c.set(x,w)),w}function T(E){if(--E.usedTimes===0){const x=d.indexOf(E);d[x]=d[d.length-1],d.pop(),c.delete(E.cacheKey),E.destroy()}}function P(E){a.remove(E)}function z(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:R,acquireProgram:M,releaseProgram:T,releaseShaderCache:P,programs:d,dispose:z}}function aM(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function lM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ff(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pf(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,_,p,g){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:m,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},n[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=m,b.materialVariant=r(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=p,b.group=g),t++,b}function l(u,f,m,_,p,g,b){b.reversedDepth===!0&&(p=-p);const R=a(u,f,m,_,p,g);m.transmission>0?i.push(R):m.transparent===!0?s.push(R):e.push(R)}function d(u,f,m,_,p,g){const b=a(u,f,m,_,p,g);m.transmission>0?i.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function c(u,f){e.length>1&&e.sort(u||lM),i.length>1&&i.sort(f||ff),s.length>1&&s.sort(f||ff)}function h(){for(let u=t,f=n.length;u<f;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:d,finish:h,sort:c}}function cM(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new pf,n.set(i,[r])):s>=o.length?(r=new pf,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function dM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new $t};break;case"SpotLight":e={position:new Y,direction:new Y,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[t.id]=e,e}}}function uM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let hM=0;function fM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function pM(n){const t=new dM,e=uM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new Y);const s=new Y,o=new Ke,r=new Ke;function a(d){let c=0,h=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,b=0,R=0,M=0,T=0,P=0,z=0,E=0,x=0,w=0;d.sort(fM);for(let k=0,V=d.length;k<V;k++){const W=d[k],N=W.color,H=W.intensity,A=W.distance;let O=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===Qs?O=W.shadow.map.texture:O=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)c+=N.r*H,h+=N.g*H,u+=N.b*H;else if(W.isLightProbe){for(let y=0;y<9;y++)i.probe[y].addScaledVector(W.sh.coefficients[y],H);w++}else if(W.isSunLight){const y=t.get(W);if(y.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const D=W.shadow,L=e.get(W);L.shadowIntensity=D.intensity,L.shadowBias=D.bias,L.shadowNormalBias=D.normalBias,L.shadowRadius=D.radius,L.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[m]=L,i.sunShadowMap[m]=O;const q=D.getViewportCount();for(let tt=0;tt<q;tt++)i.sunShadowMatrix[_+tt]=D.getMatrix(tt),i.sunShadowCascade[_+tt]=D._cascadeData[tt];_+=q,m++}i.sun[f]=y,f++}else if(W.isDirectionalLight){const y=t.get(W);if(y.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const D=W.shadow,L=e.get(W);L.shadowIntensity=D.intensity,L.shadowBias=D.bias,L.shadowNormalBias=D.normalBias,L.shadowRadius=D.radius,L.shadowMapSize=D.mapSize,i.directionalShadow[p]=L,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=W.shadow.matrix,T++}i.directional[p]=y,p++}else if(W.isSpotLight){const y=t.get(W);y.position.setFromMatrixPosition(W.matrixWorld),y.color.copy(N).multiplyScalar(H),y.distance=A,y.coneCos=Math.cos(W.angle),y.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),y.decay=W.decay,i.spot[b]=y;const D=W.shadow;if(W.map&&(i.spotLightMap[E]=W.map,E++,D.updateMatrices(W),W.castShadow&&x++),i.spotLightMatrix[b]=D.matrix,W.castShadow){const L=e.get(W);L.shadowIntensity=D.intensity,L.shadowBias=D.bias,L.shadowNormalBias=D.normalBias,L.shadowRadius=D.radius,L.shadowMapSize=D.mapSize,i.spotShadow[b]=L,i.spotShadowMap[b]=O,z++}b++}else if(W.isRectAreaLight){const y=t.get(W);y.color.copy(N).multiplyScalar(H),y.halfWidth.set(W.width*.5,0,0),y.halfHeight.set(0,W.height*.5,0),i.rectArea[R]=y,R++}else if(W.isPointLight){const y=t.get(W);if(y.color.copy(W.color).multiplyScalar(W.intensity),y.distance=W.distance,y.decay=W.decay,W.castShadow){const D=W.shadow,L=e.get(W);L.shadowIntensity=D.intensity,L.shadowBias=D.bias,L.shadowNormalBias=D.normalBias,L.shadowRadius=D.radius,L.shadowMapSize=D.mapSize,L.shadowCameraNear=D.camera.near,L.shadowCameraFar=D.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=W.shadow.matrix,P++}i.point[g]=y,g++}else if(W.isHemisphereLight){const y=t.get(W);y.skyColor.copy(W.color).multiplyScalar(H),y.groundColor.copy(W.groundColor).multiplyScalar(H),i.hemi[M]=y,M++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2):(i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=u;const B=i.hash;(B.sunLength!==f||B.directionalLength!==p||B.pointLength!==g||B.spotLength!==b||B.rectAreaLength!==R||B.hemiLength!==M||B.numSunShadows!==m||B.numDirectionalShadows!==T||B.numPointShadows!==P||B.numSpotShadows!==z||B.numSpotMaps!==E||B.numLightProbes!==w)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=R,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=z,i.spotShadowMap.length=z,i.spotLightMatrix.length=z+E-x,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=w,B.sunLength=f,B.directionalLength=p,B.pointLength=g,B.spotLength=b,B.rectAreaLength=R,B.hemiLength=M,B.numSunShadows=m,B.numDirectionalShadows=T,B.numPointShadows=P,B.numSpotShadows=z,B.numSpotMaps=E,B.numLightProbes=w,i.version=hM++)}function l(d,c){let h=0,u=0,f=0,m=0,_=0,p=0;const g=c.matrixWorldInverse;for(let b=0,R=d.length;b<R;b++){const M=d[b];if(M.isSunLight){const T=i.sun[h];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),h++}else if(M.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(M.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),r.identity(),o.copy(M.matrixWorld),o.premultiply(g),r.extractRotation(o),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const T=i.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function mf(n){const t=new pM(n),e=[],i=[],s=[];function o(u){h.camera=u,e.length=0,i.length=0,s.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function d(){t.setup(e)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:d,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function mM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new mf(n),t.set(s,[a])):o>=r.length?(a=new mf(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const gM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vM=`uniform sampler2D shadow_pass;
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
}`,_M=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],xM=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],gf=new Ke,ar=new Y,xc=new Y;function yM(n,t,e){let i=new Ru;const s=new ie,o=new ie,r=new Je,a=new vv,l=new _v,d={},c=e.maxTextureSize,h={[Js]:Jn,[Jn]:Js,[pi]:pi},u=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:gM,fragmentShader:vM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new en;m.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new oe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let g=this.type;this.render=function(P,z,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;this.type===Vm&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=br);const x=n.getRenderTarget(),w=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),k=n.state;k.setBlending($i),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const V=g!==this.type;V&&z.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(N=>N.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,N=P.length;W<N;W++){const H=P[W],A=H.shadow;if(A===void 0){ge("WebGLShadowMap:",H,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);const O=A.getFrameExtents();s.multiply(O),o.copy(A.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/O.x),s.x=o.x*O.x,A.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/O.y),s.y=o.y*O.y,A.mapSize.y=o.y));const y=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=y,A.map===null||V===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===_r){if(H.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Rn(s.x,s.y,{format:Qs,type:Fn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),A.map.texture.name=H.name+".shadowMap",A.map.depthTexture=new Br(s.x,s.y,Gi),A.map.depthTexture.name=H.name+".shadowMapDepth",A.map.depthTexture.format=ps,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=An,A.map.depthTexture.magFilter=An}else H.isPointLight?(A.map=new l0(s.x),A.map.depthTexture=new hv(s.x,qi)):(A.map=new Rn(s.x,s.y),A.map.depthTexture=new Br(s.x,s.y,qi)),A.map.depthTexture.name=H.name+".shadowMap",A.map.depthTexture.format=ps,this.type===br?(A.map.depthTexture.compareFunction=y?Eu:Su,A.map.depthTexture.minFilter=yn,A.map.depthTexture.magFilter=yn):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=An,A.map.depthTexture.magFilter=An);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);const D=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();H.isPointLight!==!0&&A.updateMatrices(H,E);for(let L=0;L<D;L++){const q=A.getCamera(L);if(H.isPointLight){const tt=A.camera,ct=A.matrix,at=H.distance||tt.far;at!==tt.far&&(tt.far=at,tt.updateProjectionMatrix()),ar.setFromMatrixPosition(H.matrixWorld),tt.position.copy(ar),xc.copy(tt.position),xc.add(_M[L]),tt.up.copy(xM[L]),tt.lookAt(xc),tt.updateMatrixWorld(),ct.makeTranslation(-ar.x,-ar.y,-ar.z),gf.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),A._frustum.setFromProjectionMatrix(gf,tt.coordinateSystem,tt.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,L),n.clear();else{L===0&&(n.setRenderTarget(A.map),n.clear());const tt=A.getViewport(L);r.set(o.x*tt.x,o.y*tt.y,o.x*tt.z,o.y*tt.w),k.viewport(r)}i=A.getFrustum(L),M(z,E,q,H,this.type)}A.isPointLightShadow!==!0&&this.type===_r&&b(A,E),A.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(x,w,B)};function b(P,z){const E=t.update(_);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null?P.mapPass=new Rn(s.x,s.y,{format:Qs,type:Fn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),u.uniforms.shadow_pass.value=P.map.depthTexture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(z,null,E,u,_,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(z,null,E,f,_,null)}function R(P,z,E,x){let w=null;const B=E.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(B!==void 0)w=B;else if(w=E.isPointLight===!0?l:a,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const k=w.uuid,V=z.uuid;let W=d[k];W===void 0&&(W={},d[k]=W);let N=W[V];N===void 0&&(N=w.clone(),W[V]=N,z.addEventListener("dispose",T)),w=N}if(w.visible=z.visible,w.wireframe=z.wireframe,x===_r?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:h[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const k=n.properties.get(w);k.light=E}return w}function M(P,z,E,x,w){if(P.visible===!1)return;if(P.layers.test(z.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&w===_r)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,P.matrixWorld);const V=t.update(P),W=P.material;if(Array.isArray(W)){const N=V.groups;for(let H=0,A=N.length;H<A;H++){const O=N[H],y=W[O.materialIndex];if(y&&y.visible){const D=R(P,y,x,w);P.onBeforeShadow(n,P,z,E,V,D,O),n.renderBufferDirect(E,null,V,D,P,O),P.onAfterShadow(n,P,z,E,V,D,O)}}}else if(W.visible){const N=R(P,W,x,w);P.onBeforeShadow(n,P,z,E,V,N,null),n.renderBufferDirect(E,null,V,N,P,null),P.onAfterShadow(n,P,z,E,V,N,null)}}const k=P.children;for(let V=0,W=k.length;V<W;V++)M(k[V],z,E,x,w)}function T(P){P.target.removeEventListener("dispose",T);for(const E in d){const x=d[E],w=P.target.uuid;w in x&&(x[w].dispose(),delete x[w])}}}function MM(n,t){function e(){let nt=!1;const Ot=new Je;let mt=null;const Ft=new Je(0,0,0,0);return{setMask:function(Xt){mt!==Xt&&!nt&&(n.colorMask(Xt,Xt,Xt,Xt),mt=Xt)},setLocked:function(Xt){nt=Xt},setClear:function(Xt,Mt,jt,Qt,We){We===!0&&(Xt*=Qt,Mt*=Qt,jt*=Qt),Ot.set(Xt,Mt,jt,Qt),Ft.equals(Ot)===!1&&(n.clearColor(Xt,Mt,jt,Qt),Ft.copy(Ot))},reset:function(){nt=!1,mt=null,Ft.set(-1,0,0,0)}}}function i(){let nt=!1,Ot=!1,mt=null,Ft=null,Xt=null;return{setReversed:function(Mt){if(Ot!==Mt){const jt=t.get("EXT_clip_control");Mt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Ot=Mt;const Qt=Xt;Xt=null,this.setClear(Qt)}},getReversed:function(){return Ot},setTest:function(Mt){Mt?Q(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(Mt){mt!==Mt&&!nt&&(n.depthMask(Mt),mt=Mt)},setFunc:function(Mt){if(Ot&&(Mt=wg[Mt]),Ft!==Mt){switch(Mt){case Jc:n.depthFunc(n.NEVER);break;case jc:n.depthFunc(n.ALWAYS);break;case Qc:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case td:n.depthFunc(n.EQUAL);break;case ed:n.depthFunc(n.GEQUAL);break;case nd:n.depthFunc(n.GREATER);break;case id:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ft=Mt}},setLocked:function(Mt){nt=Mt},setClear:function(Mt){Xt!==Mt&&(Xt=Mt,Ot&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){nt=!1,mt=null,Ft=null,Xt=null,Ot=!1}}}function s(){let nt=!1,Ot=null,mt=null,Ft=null,Xt=null,Mt=null,jt=null,Qt=null,We=null;return{setTest:function(Pe){nt||(Pe?Q(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(Pe){Ot!==Pe&&!nt&&(n.stencilMask(Pe),Ot=Pe)},setFunc:function(Pe,kn,_n){(mt!==Pe||Ft!==kn||Xt!==_n)&&(n.stencilFunc(Pe,kn,_n),mt=Pe,Ft=kn,Xt=_n)},setOp:function(Pe,kn,_n){(Mt!==Pe||jt!==kn||Qt!==_n)&&(n.stencilOp(Pe,kn,_n),Mt=Pe,jt=kn,Qt=_n)},setLocked:function(Pe){nt=Pe},setClear:function(Pe){We!==Pe&&(n.clearStencil(Pe),We=Pe)},reset:function(){nt=!1,Ot=null,mt=null,Ft=null,Xt=null,Mt=null,jt=null,Qt=null,We=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,d=new WeakMap;let c={},h={},u={},f=new WeakMap,m=[],_=null,p=!1,g=null,b=null,R=null,M=null,T=null,P=null,z=null,E=new $t(0,0,0),x=0,w=!1,B=null,k=null,V=null,W=null,N=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let A=!1,O=0;const y=n.getParameter(n.VERSION);y.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(y)[1]),A=O>=1):y.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(y)[1]),A=O>=2);let D=null,L={};const q=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),ct=new Je().fromArray(q),at=new Je().fromArray(tt);function wt(nt,Ot,mt,Ft){const Xt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(nt,Mt),n.texParameteri(nt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(nt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<mt;jt++)nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?n.texImage3D(Ot,0,n.RGBA,1,1,Ft,0,n.RGBA,n.UNSIGNED_BYTE,Xt):n.texImage2D(Ot+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xt);return Mt}const X={};X[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),r.setFunc(Dr),Se(!1),Ue(lh),Q(n.CULL_FACE),_e($i);function Q(nt){c[nt]!==!0&&(n.enable(nt),c[nt]=!0)}function Rt(nt){c[nt]!==!1&&(n.disable(nt),c[nt]=!1)}function qt(nt,Ot){return u[nt]!==Ot?(n.bindFramebuffer(nt,Ot),u[nt]=Ot,nt===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ot),nt===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Pt(nt,Ot){let mt=m,Ft=!1;if(nt){mt=f.get(Ot),mt===void 0&&(mt=[],f.set(Ot,mt));const Xt=nt.textures;if(mt.length!==Xt.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,jt=Xt.length;Mt<jt;Mt++)mt[Mt]=n.COLOR_ATTACHMENT0+Mt;mt.length=Xt.length,Ft=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,Ft=!0);Ft&&n.drawBuffers(mt)}function de(nt){return _!==nt?(n.useProgram(nt),_=nt,!0):!1}const me={[Io]:n.FUNC_ADD,[$m]:n.FUNC_SUBTRACT,[Xm]:n.FUNC_REVERSE_SUBTRACT};me[qm]=n.MIN,me[Ym]=n.MAX;const re={[Km]:n.ZERO,[Zm]:n.ONE,[Jm]:n.SRC_COLOR,[Dp]:n.SRC_ALPHA,[ig]:n.SRC_ALPHA_SATURATE,[eg]:n.DST_COLOR,[Qm]:n.DST_ALPHA,[jm]:n.ONE_MINUS_SRC_COLOR,[Ip]:n.ONE_MINUS_SRC_ALPHA,[ng]:n.ONE_MINUS_DST_COLOR,[tg]:n.ONE_MINUS_DST_ALPHA,[sg]:n.CONSTANT_COLOR,[og]:n.ONE_MINUS_CONSTANT_COLOR,[rg]:n.CONSTANT_ALPHA,[ag]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(nt,Ot,mt,Ft,Xt,Mt,jt,Qt,We,Pe){if(nt===$i){p===!0&&(Rt(n.BLEND),p=!1);return}if(p===!1&&(Q(n.BLEND),p=!0),nt!==Wm){if(nt!==g||Pe!==w){if((b!==Io||T!==Io)&&(n.blendEquation(n.FUNC_ADD),b=Io,T=Io),Pe)switch(nt){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sl:n.blendFunc(n.ONE,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:He("WebGLState: Invalid blending: ",nt);break}else switch(nt){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ch:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",nt);break}R=null,M=null,P=null,z=null,E.set(0,0,0),x=0,g=nt,w=Pe}return}Xt=Xt||Ot,Mt=Mt||mt,jt=jt||Ft,(Ot!==b||Xt!==T)&&(n.blendEquationSeparate(me[Ot],me[Xt]),b=Ot,T=Xt),(mt!==R||Ft!==M||Mt!==P||jt!==z)&&(n.blendFuncSeparate(re[mt],re[Ft],re[Mt],re[jt]),R=mt,M=Ft,P=Mt,z=jt),(Qt.equals(E)===!1||We!==x)&&(n.blendColor(Qt.r,Qt.g,Qt.b,We),E.copy(Qt),x=We),g=nt,w=!1}function De(nt,Ot){nt.side===pi?Rt(n.CULL_FACE):Q(n.CULL_FACE);let mt=nt.side===Jn;Ot&&(mt=!mt),Se(mt),nt.blending===wr&&nt.transparent===!1?_e($i):_e(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),r.setFunc(nt.depthFunc),r.setTest(nt.depthTest),r.setMask(nt.depthWrite),o.setMask(nt.colorWrite);const Ft=nt.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),je(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(nt){B!==nt&&(nt?n.frontFace(n.CW):n.frontFace(n.CCW),B=nt)}function Ue(nt){nt!==Hm?(Q(n.CULL_FACE),nt!==k&&(nt===lh?n.cullFace(n.BACK):nt===Gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),k=nt}function Xe(nt){nt!==V&&(A&&n.lineWidth(nt),V=nt)}function je(nt,Ot,mt){nt?(Q(n.POLYGON_OFFSET_FILL),(W!==Ot||N!==mt)&&(W=Ot,N=mt,r.getReversed()&&(Ot=-Ot),n.polygonOffset(Ot,mt))):Rt(n.POLYGON_OFFSET_FILL)}function ae(nt){nt?Q(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function Ve(nt){nt===void 0&&(nt=n.TEXTURE0+H-1),D!==nt&&(n.activeTexture(nt),D=nt)}function et(nt,Ot,mt){mt===void 0&&(D===null?mt=n.TEXTURE0+H-1:mt=D);let Ft=L[mt];Ft===void 0&&(Ft={type:void 0,texture:void 0},L[mt]=Ft),(Ft.type!==nt||Ft.texture!==Ot)&&(D!==mt&&(n.activeTexture(mt),D=mt),n.bindTexture(nt,Ot||X[nt]),Ft.type=nt,Ft.texture=Ot)}function on(){const nt=L[D];nt!==void 0&&nt.type!==void 0&&(n.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Fe(){try{n.compressedTexImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function C(){try{n.texSubImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function ot(){try{n.texSubImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function ft(){try{n.compressedTexSubImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function vt(){try{n.compressedTexSubImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function At(){try{n.texStorage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function Ut(){try{n.texStorage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function _t(){try{n.texImage2D(...arguments)}catch(nt){He("WebGLState:",nt)}}function yt(){try{n.texImage3D(...arguments)}catch(nt){He("WebGLState:",nt)}}function Bt(nt){return h[nt]!==void 0?h[nt]:n.getParameter(nt)}function Zt(nt,Ot){h[nt]!==Ot&&(n.pixelStorei(nt,Ot),h[nt]=Ot)}function Nt(nt){ct.equals(nt)===!1&&(n.scissor(nt.x,nt.y,nt.z,nt.w),ct.copy(nt))}function Lt(nt){at.equals(nt)===!1&&(n.viewport(nt.x,nt.y,nt.z,nt.w),at.copy(nt))}function te(nt,Ot){let mt=d.get(Ot);mt===void 0&&(mt=new WeakMap,d.set(Ot,mt));let Ft=mt.get(nt);Ft===void 0&&(Ft=n.getUniformBlockIndex(Ot,nt.name),mt.set(nt,Ft))}function se(nt,Ot){const Ft=d.get(Ot).get(nt);l.get(Ot)!==Ft&&(n.uniformBlockBinding(Ot,Ft,nt.__bindingPointIndex),l.set(Ot,Ft))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},D=null,L={},u={},f=new WeakMap,m=[],_=null,p=!1,g=null,b=null,R=null,M=null,T=null,P=null,z=null,E=new $t(0,0,0),x=0,w=!1,B=null,k=null,V=null,W=null,N=null,ct.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Q,disable:Rt,bindFramebuffer:qt,drawBuffers:Pt,useProgram:de,setBlending:_e,setMaterial:De,setFlipSided:Se,setCullFace:Ue,setLineWidth:Xe,setPolygonOffset:je,setScissorTest:ae,activeTexture:Ve,bindTexture:et,unbindTexture:on,compressedTexImage2D:Fe,compressedTexImage3D:$,texImage2D:_t,texImage3D:yt,pixelStorei:Zt,getParameter:Bt,updateUBOMapping:te,uniformBlockBinding:se,texStorage2D:At,texStorage3D:Ut,texSubImage2D:C,texSubImage3D:ot,compressedTexSubImage2D:ft,compressedTexSubImage3D:vt,scissor:Nt,viewport:Lt,reset:fe}}function bM(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ie,c=new WeakMap,h=new Set;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _($,C){return m?new OffscreenCanvas($,C):Fr("canvas")}function p($,C,ot){let ft=1;const vt=Fe($);if((vt.width>ot||vt.height>ot)&&(ft=ot/Math.max(vt.width,vt.height)),ft<1)if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap||typeof VideoFrame<"u"&&$ instanceof VideoFrame){const At=Math.floor(ft*vt.width),Ut=Math.floor(ft*vt.height);u===void 0&&(u=_(At,Ut));const _t=C?_(At,Ut):u;return _t.width=At,_t.height=Ut,_t.getContext("2d").drawImage($,0,0,At,Ut),ge("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+At+"x"+Ut+")."),_t}else return"data"in $&&ge("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),$;return $}function g($){return $.generateMipmaps}function b($){n.generateMipmap($)}function R($){return $.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:$.isWebGL3DRenderTarget?n.TEXTURE_3D:$.isWebGLArrayRenderTarget||$.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M($,C,ot,ft,vt,At=!1){if($!==null){if(n[$]!==void 0)return n[$];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+$+"'")}let Ut;ft&&(Ut=t.get("EXT_texture_norm16"),Ut||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=C;if(C===n.RED&&(ot===n.FLOAT&&(_t=n.R32F),ot===n.HALF_FLOAT&&(_t=n.R16F),ot===n.UNSIGNED_BYTE&&(_t=n.R8),ot===n.UNSIGNED_SHORT&&Ut&&(_t=Ut.R16_EXT),ot===n.SHORT&&Ut&&(_t=Ut.R16_SNORM_EXT)),C===n.RED_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.R8UI),ot===n.UNSIGNED_SHORT&&(_t=n.R16UI),ot===n.UNSIGNED_INT&&(_t=n.R32UI),ot===n.BYTE&&(_t=n.R8I),ot===n.SHORT&&(_t=n.R16I),ot===n.INT&&(_t=n.R32I)),C===n.RG&&(ot===n.FLOAT&&(_t=n.RG32F),ot===n.HALF_FLOAT&&(_t=n.RG16F),ot===n.UNSIGNED_BYTE&&(_t=n.RG8),ot===n.UNSIGNED_SHORT&&Ut&&(_t=Ut.RG16_EXT),ot===n.SHORT&&Ut&&(_t=Ut.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.RG8UI),ot===n.UNSIGNED_SHORT&&(_t=n.RG16UI),ot===n.UNSIGNED_INT&&(_t=n.RG32UI),ot===n.BYTE&&(_t=n.RG8I),ot===n.SHORT&&(_t=n.RG16I),ot===n.INT&&(_t=n.RG32I)),C===n.RGB_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.RGB8UI),ot===n.UNSIGNED_SHORT&&(_t=n.RGB16UI),ot===n.UNSIGNED_INT&&(_t=n.RGB32UI),ot===n.BYTE&&(_t=n.RGB8I),ot===n.SHORT&&(_t=n.RGB16I),ot===n.INT&&(_t=n.RGB32I)),C===n.RGBA_INTEGER&&(ot===n.UNSIGNED_BYTE&&(_t=n.RGBA8UI),ot===n.UNSIGNED_SHORT&&(_t=n.RGBA16UI),ot===n.UNSIGNED_INT&&(_t=n.RGBA32UI),ot===n.BYTE&&(_t=n.RGBA8I),ot===n.SHORT&&(_t=n.RGBA16I),ot===n.INT&&(_t=n.RGBA32I)),C===n.RGB&&(ot===n.UNSIGNED_SHORT&&Ut&&(_t=Ut.RGB16_EXT),ot===n.SHORT&&Ut&&(_t=Ut.RGB16_SNORM_EXT),ot===n.UNSIGNED_INT_5_9_9_9_REV&&(_t=n.RGB9_E5),ot===n.UNSIGNED_INT_10F_11F_11F_REV&&(_t=n.R11F_G11F_B10F)),C===n.RGBA){const yt=At?ll:ke.getTransfer(vt);ot===n.FLOAT&&(_t=n.RGBA32F),ot===n.HALF_FLOAT&&(_t=n.RGBA16F),ot===n.UNSIGNED_BYTE&&(_t=yt===$e?n.SRGB8_ALPHA8:n.RGBA8),ot===n.UNSIGNED_SHORT&&Ut&&(_t=Ut.RGBA16_EXT),ot===n.SHORT&&Ut&&(_t=Ut.RGBA16_SNORM_EXT),ot===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),ot===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function T($,C){let ot;return $?C===null||C===qi||C===Nr?ot=n.DEPTH24_STENCIL8:C===Gi?ot=n.DEPTH32F_STENCIL8:C===Ur&&(ot=n.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===qi||C===Nr?ot=n.DEPTH_COMPONENT24:C===Gi?ot=n.DEPTH_COMPONENT32F:C===Ur&&(ot=n.DEPTH_COMPONENT16),ot}function P($,C){return g($)===!0||$.isFramebufferTexture&&$.minFilter!==An&&$.minFilter!==yn?Math.log2(Math.max(C.width,C.height))+1:$.mipmaps!==void 0&&$.mipmaps.length>0?$.mipmaps.length:$.isCompressedTexture&&Array.isArray($.image)?C.mipmaps.length:1}function z($){const C=$.target;C.removeEventListener("dispose",z),x(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&h.delete(C)}function E($){const C=$.target;C.removeEventListener("dispose",E),B(C)}function x($){const C=i.get($);if(C.__webglInit===void 0)return;const ot=$.source,ft=f.get(ot);if(ft){const vt=ft[C.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&w($),Object.keys(ft).length===0&&f.delete(ot)}i.remove($)}function w($){const C=i.get($);n.deleteTexture(C.__webglTexture);const ot=$.source,ft=f.get(ot);delete ft[C.__cacheKey],r.memory.textures--}function B($){const C=i.get($);if($.depthTexture&&($.depthTexture.dispose(),i.remove($.depthTexture)),$.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(C.__webglFramebuffer[ft]))for(let vt=0;vt<C.__webglFramebuffer[ft].length;vt++)n.deleteFramebuffer(C.__webglFramebuffer[ft][vt]);else n.deleteFramebuffer(C.__webglFramebuffer[ft]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ft])}else{if(Array.isArray(C.__webglFramebuffer))for(let ft=0;ft<C.__webglFramebuffer.length;ft++)n.deleteFramebuffer(C.__webglFramebuffer[ft]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ft=0;ft<C.__webglColorRenderbuffer.length;ft++)C.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ft]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ot=$.textures;for(let ft=0,vt=ot.length;ft<vt;ft++){const At=i.get(ot[ft]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),r.memory.textures--),i.remove(ot[ft])}i.remove($)}let k=0;function V(){k=0}function W(){return k}function N($){k=$}function H(){const $=k;return $>=s.maxTextures&&ge("WebGLTextures: Trying to use "+($+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,$}function A($){const C=[];return C.push($.wrapS),C.push($.wrapT),C.push($.wrapR||0),C.push($.magFilter),C.push($.minFilter),C.push($.anisotropy),C.push($.internalFormat),C.push($.format),C.push($.type),C.push($.generateMipmaps),C.push($.premultiplyAlpha),C.push($.flipY),C.push($.unpackAlignment),C.push($.colorSpace),C.join()}function O($,C){const ot=i.get($);if($.isVideoTexture&&et($),$.isRenderTargetTexture===!1&&$.isExternalTexture!==!0&&$.version>0&&ot.__version!==$.version){const ft=$.image;if(ft===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(ot,$,C);return}}else $.isExternalTexture&&(ot.__webglTexture=$.sourceTexture?$.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture,n.TEXTURE0+C)}function y($,C){const ot=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&ot.__version!==$.version){Rt(ot,$,C);return}else $.isExternalTexture&&(ot.__webglTexture=$.sourceTexture?$.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ot.__webglTexture,n.TEXTURE0+C)}function D($,C){const ot=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&ot.__version!==$.version){Rt(ot,$,C);return}e.bindTexture(n.TEXTURE_3D,ot.__webglTexture,n.TEXTURE0+C)}function L($,C){const ot=i.get($);if($.isCubeDepthTexture!==!0&&$.version>0&&ot.__version!==$.version){qt(ot,$,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture,n.TEXTURE0+C)}const q={[Ir]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[sd]:n.MIRRORED_REPEAT},tt={[An]:n.NEAREST,[dg]:n.NEAREST_MIPMAP_NEAREST,[Qr]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[Hl]:n.LINEAR_MIPMAP_NEAREST,[Ys]:n.LINEAR_MIPMAP_LINEAR},ct={[pg]:n.NEVER,[xg]:n.ALWAYS,[mg]:n.LESS,[Su]:n.LEQUAL,[gg]:n.EQUAL,[Eu]:n.GEQUAL,[vg]:n.GREATER,[_g]:n.NOTEQUAL};function at($,C){if(C.type===Gi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===yn||C.magFilter===Hl||C.magFilter===Qr||C.magFilter===Ys||C.minFilter===yn||C.minFilter===Hl||C.minFilter===Qr||C.minFilter===Ys)&&ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri($,n.TEXTURE_WRAP_S,q[C.wrapS]),n.texParameteri($,n.TEXTURE_WRAP_T,q[C.wrapT]),($===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY)&&n.texParameteri($,n.TEXTURE_WRAP_R,q[C.wrapR]),n.texParameteri($,n.TEXTURE_MAG_FILTER,tt[C.magFilter]),n.texParameteri($,n.TEXTURE_MIN_FILTER,tt[C.minFilter]),C.compareFunction&&(n.texParameteri($,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri($,n.TEXTURE_COMPARE_FUNC,ct[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===An||C.minFilter!==Qr&&C.minFilter!==Ys||C.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf($,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function wt($,C){let ot=!1;$.__webglInit===void 0&&($.__webglInit=!0,C.addEventListener("dispose",z));const ft=C.source;let vt=f.get(ft);vt===void 0&&(vt={},f.set(ft,vt));const At=A(C);if(At!==$.__cacheKey){vt[At]===void 0&&(vt[At]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ot=!0),vt[At].usedTimes++;const Ut=vt[$.__cacheKey];Ut!==void 0&&(vt[$.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(C)),$.__cacheKey=At,$.__webglTexture=vt[At].texture}return ot}function X($,C,ot){return Math.floor(Math.floor($/ot)/C)}function Q($,C,ot,ft){const At=$.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,ot,ft,C.data);else{At.sort((Zt,Nt)=>Zt.start-Nt.start);let Ut=0;for(let Zt=1;Zt<At.length;Zt++){const Nt=At[Ut],Lt=At[Zt],te=Nt.start+Nt.count,se=X(Lt.start,C.width,4),fe=X(Nt.start,C.width,4);Lt.start<=te+1&&se===fe&&X(Lt.start+Lt.count-1,C.width,4)===se?Nt.count=Math.max(Nt.count,Lt.start+Lt.count-Nt.start):(++Ut,At[Ut]=Lt)}At.length=Ut+1;const _t=e.getParameter(n.UNPACK_ROW_LENGTH),yt=e.getParameter(n.UNPACK_SKIP_PIXELS),Bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Zt=0,Nt=At.length;Zt<Nt;Zt++){const Lt=At[Zt],te=Math.floor(Lt.start/4),se=Math.ceil(Lt.count/4),fe=te%C.width,nt=Math.floor(te/C.width),Ot=se,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),e.pixelStorei(n.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(n.TEXTURE_2D,0,fe,nt,Ot,mt,ot,ft,C.data)}$.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,_t),e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Bt)}}function Rt($,C,ot){let ft=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ft=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ft=n.TEXTURE_3D);const vt=wt($,C),At=C.source;e.bindTexture(ft,$.__webglTexture,n.TEXTURE0+ot);const Ut=i.get(At);if(At.version!==Ut.__version||vt===!0){if(e.activeTexture(n.TEXTURE0+ot),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const mt=ke.getPrimaries(ke.workingColorSpace),Ft=C.colorSpace===Cs?null:ke.getPrimaries(C.colorSpace),Xt=C.colorSpace===Cs||mt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let yt=p(C.image,!1,s.maxTextureSize);yt=on(C,yt);const Bt=o.convert(C.format,C.colorSpace),Zt=o.convert(C.type);let Nt=M(C.internalFormat,Bt,Zt,C.normalized,C.colorSpace,C.isVideoTexture);at(ft,C);let Lt;const te=C.mipmaps,se=C.isVideoTexture!==!0,fe=Ut.__version===void 0||vt===!0,nt=At.dataReady,Ot=P(C,yt);if(C.isDepthTexture)Nt=T(C.format===Ks,C.type),fe&&(se?e.texStorage2D(n.TEXTURE_2D,1,Nt,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,Nt,yt.width,yt.height,0,Bt,Zt,null));else if(C.isDataTexture)if(te.length>0){se&&fe&&e.texStorage2D(n.TEXTURE_2D,Ot,Nt,te[0].width,te[0].height);for(let mt=0,Ft=te.length;mt<Ft;mt++)Lt=te[mt],se?nt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Lt.width,Lt.height,Bt,Zt,Lt.data):e.texImage2D(n.TEXTURE_2D,mt,Nt,Lt.width,Lt.height,0,Bt,Zt,Lt.data);C.generateMipmaps=!1}else se?(fe&&e.texStorage2D(n.TEXTURE_2D,Ot,Nt,yt.width,yt.height),nt&&Q(C,yt,Bt,Zt)):e.texImage2D(n.TEXTURE_2D,0,Nt,yt.width,yt.height,0,Bt,Zt,yt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){se&&fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Nt,te[0].width,te[0].height,yt.depth);for(let mt=0,Ft=te.length;mt<Ft;mt++)if(Lt=te[mt],C.format!==Si)if(Bt!==null)if(se){if(nt)if(C.layerUpdates.size>0){const Xt=qh(Lt.width,Lt.height,C.format,C.type);for(const Mt of C.layerUpdates){const jt=Lt.data.subarray(Mt*Xt/Lt.data.BYTES_PER_ELEMENT,(Mt+1)*Xt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,Mt,Lt.width,Lt.height,1,Bt,jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Lt.width,Lt.height,yt.depth,Bt,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,Nt,Lt.width,Lt.height,yt.depth,0,Lt.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Lt.width,Lt.height,yt.depth,Bt,Zt,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,Nt,Lt.width,Lt.height,yt.depth,0,Bt,Zt,Lt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{se&&fe&&e.texStorage2D(n.TEXTURE_2D,Ot,Nt,te[0].width,te[0].height);for(let mt=0,Ft=te.length;mt<Ft;mt++)Lt=te[mt],C.format!==Si?Bt!==null?se?nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,Lt.width,Lt.height,Bt,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,Nt,Lt.width,Lt.height,0,Lt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?nt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Lt.width,Lt.height,Bt,Zt,Lt.data):e.texImage2D(n.TEXTURE_2D,mt,Nt,Lt.width,Lt.height,0,Bt,Zt,Lt.data)}else if(C.isDataArrayTexture)if(se){if(fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,Nt,yt.width,yt.height,yt.depth),nt)if(C.layerUpdates.size>0){const mt=qh(yt.width,yt.height,C.format,C.type);for(const Ft of C.layerUpdates){const Xt=yt.data.subarray(Ft*mt/yt.data.BYTES_PER_ELEMENT,(Ft+1)*mt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,yt.width,yt.height,1,Bt,Zt,Xt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Bt,Zt,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,yt.width,yt.height,yt.depth,0,Bt,Zt,yt.data);else if(C.isData3DTexture)se?(fe&&e.texStorage3D(n.TEXTURE_3D,Ot,Nt,yt.width,yt.height,yt.depth),nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Bt,Zt,yt.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,yt.width,yt.height,yt.depth,0,Bt,Zt,yt.data);else if(C.isFramebufferTexture){if(fe)if(se)e.texStorage2D(n.TEXTURE_2D,Ot,Nt,yt.width,yt.height);else{let mt=yt.width,Ft=yt.height;for(let Xt=0;Xt<Ot;Xt++)e.texImage2D(n.TEXTURE_2D,Xt,Nt,mt,Ft,0,Bt,Zt,null),mt>>=1,Ft>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){const mt=n.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),yt.parentNode!==mt){mt.appendChild(yt),h.add(C),mt.onpaint=Ft=>{const Xt=Ft.changedElements;for(const Mt of h)Xt.includes(Mt.image)&&(Mt.needsUpdate=!0)},mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,yt);else{const Xt=n.RGBA,Mt=n.RGBA,jt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xt,Mt,jt,yt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(se&&fe){const mt=Fe(te[0]);e.texStorage2D(n.TEXTURE_2D,Ot,Nt,mt.width,mt.height)}for(let mt=0,Ft=te.length;mt<Ft;mt++)Lt=te[mt],se?nt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Bt,Zt,Lt):e.texImage2D(n.TEXTURE_2D,mt,Nt,Bt,Zt,Lt);C.generateMipmaps=!1}else if(se){if(fe){const mt=Fe(yt);e.texStorage2D(n.TEXTURE_2D,Ot,Nt,mt.width,mt.height)}nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Bt,Zt,yt)}else e.texImage2D(n.TEXTURE_2D,0,Nt,Bt,Zt,yt);g(C)&&b(ft),Ut.__version=At.version,C.onUpdate&&C.onUpdate(C)}$.__version=C.version}function qt($,C,ot){if(C.image.length!==6)return;const ft=wt($,C),vt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+ot);const At=i.get(vt);if(vt.version!==At.__version||ft===!0){e.activeTexture(n.TEXTURE0+ot);const Ut=ke.getPrimaries(ke.workingColorSpace),_t=C.colorSpace===Cs?null:ke.getPrimaries(C.colorSpace),yt=C.colorSpace===Cs||Ut===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Bt=C.isCompressedTexture||C.image[0].isCompressedTexture,Zt=C.image[0]&&C.image[0].isDataTexture,Nt=[];for(let Mt=0;Mt<6;Mt++)!Bt&&!Zt?Nt[Mt]=p(C.image[Mt],!0,s.maxCubemapSize):Nt[Mt]=Zt?C.image[Mt].image:C.image[Mt],Nt[Mt]=on(C,Nt[Mt]);const Lt=Nt[0],te=o.convert(C.format,C.colorSpace),se=o.convert(C.type),fe=M(C.internalFormat,te,se,C.normalized,C.colorSpace),nt=C.isVideoTexture!==!0,Ot=At.__version===void 0||ft===!0,mt=vt.dataReady;let Ft=P(C,Lt);at(n.TEXTURE_CUBE_MAP,C);let Xt;if(Bt){nt&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,fe,Lt.width,Lt.height);for(let Mt=0;Mt<6;Mt++){Xt=Nt[Mt].mipmaps;for(let jt=0;jt<Xt.length;jt++){const Qt=Xt[jt];C.format!==Si?te!==null?nt?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,0,0,Qt.width,Qt.height,te,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,fe,Qt.width,Qt.height,0,Qt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,0,0,Qt.width,Qt.height,te,se,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,fe,Qt.width,Qt.height,0,te,se,Qt.data)}}}else{if(Xt=C.mipmaps,nt&&Ot){Xt.length>0&&Ft++;const Mt=Fe(Nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,fe,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Zt){nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Nt[Mt].width,Nt[Mt].height,te,se,Nt[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,fe,Nt[Mt].width,Nt[Mt].height,0,te,se,Nt[Mt].data);for(let jt=0;jt<Xt.length;jt++){const We=Xt[jt].image[Mt].image;nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,0,0,We.width,We.height,te,se,We.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,fe,We.width,We.height,0,te,se,We.data)}}else{nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,te,se,Nt[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,fe,te,se,Nt[Mt]);for(let jt=0;jt<Xt.length;jt++){const Qt=Xt[jt];nt?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,0,0,te,se,Qt.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,fe,te,se,Qt.image[Mt])}}}g(C)&&b(n.TEXTURE_CUBE_MAP),At.__version=vt.version,C.onUpdate&&C.onUpdate(C)}$.__version=C.version}function Pt($,C,ot,ft,vt,At){const Ut=o.convert(ot.format,ot.colorSpace),_t=o.convert(ot.type),yt=M(ot.internalFormat,Ut,_t,ot.normalized,ot.colorSpace),Bt=i.get(C),Zt=i.get(ot);if(Zt.__renderTarget=C,!Bt.__hasExternalTextures){const Nt=Math.max(1,C.width>>At),Lt=Math.max(1,C.height>>At);vt===n.TEXTURE_3D||vt===n.TEXTURE_2D_ARRAY?e.texImage3D(vt,At,yt,Nt,Lt,C.depth,0,Ut,_t,null):e.texImage2D(vt,At,yt,Nt,Lt,0,Ut,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,$),Ve(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,vt,Zt.__webglTexture,0,ae(C)):(vt===n.TEXTURE_2D||vt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ft,vt,Zt.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function de($,C,ot){if(n.bindRenderbuffer(n.RENDERBUFFER,$),C.depthBuffer){const ft=C.depthTexture,vt=ft&&ft.isDepthTexture?ft.type:null,At=T(C.stencilBuffer,vt),Ut=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ve(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae(C),At,C.width,C.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae(C),At,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,At,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,$)}else{const ft=C.textures;for(let vt=0;vt<ft.length;vt++){const At=ft[vt],Ut=o.convert(At.format,At.colorSpace),_t=o.convert(At.type),yt=M(At.internalFormat,Ut,_t,At.normalized,At.colorSpace);Ve(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae(C),yt,C.width,C.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae(C),yt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,yt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me($,C,ot){const ft=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,$),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const vt=i.get(C.depthTexture);if(vt.__renderTarget=C,(!vt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ft){if(vt.__webglInit===void 0&&(vt.__webglInit=!0,C.depthTexture.addEventListener("dispose",z)),vt.__webglTexture===void 0){vt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),at(n.TEXTURE_CUBE_MAP,C.depthTexture);const Bt=o.convert(C.depthTexture.format),Zt=o.convert(C.depthTexture.type);let Nt;C.depthTexture.format===ps?Nt=n.DEPTH_COMPONENT24:C.depthTexture.format===Ks&&(Nt=n.DEPTH24_STENCIL8);for(let Lt=0;Lt<6;Lt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Nt,C.width,C.height,0,Bt,Zt,null)}}else O(C.depthTexture,0);const At=vt.__webglTexture,Ut=ae(C),_t=ft?n.TEXTURE_CUBE_MAP_POSITIVE_X+ot:n.TEXTURE_2D,yt=C.depthTexture.format===Ks?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===ps)Ve(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,_t,At,0,Ut):n.framebufferTexture2D(n.FRAMEBUFFER,yt,_t,At,0);else if(C.depthTexture.format===Ks)Ve(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,_t,At,0,Ut):n.framebufferTexture2D(n.FRAMEBUFFER,yt,_t,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re($){const C=i.get($),ot=$.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==$.depthTexture){const ft=$.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ft){const vt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ft.removeEventListener("dispose",vt)};ft.addEventListener("dispose",vt),C.__depthDisposeCallback=vt}C.__boundDepthTexture=ft}if($.depthTexture&&!C.__autoAllocateDepthBuffer)if(ot)for(let ft=0;ft<6;ft++)me(C.__webglFramebuffer[ft],$,ft);else{const ft=$.texture.mipmaps;ft&&ft.length>0?me(C.__webglFramebuffer[0],$,0):me(C.__webglFramebuffer,$,0)}else if(ot){C.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ft]),C.__webglDepthbuffer[ft]===void 0)C.__webglDepthbuffer[ft]=n.createRenderbuffer(),de(C.__webglDepthbuffer[ft],$,!1);else{const vt=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=C.__webglDepthbuffer[ft];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,At)}}else{const ft=$.texture.mipmaps;if(ft&&ft.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),de(C.__webglDepthbuffer,$,!1);else{const vt=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,At)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _e($,C,ot){const ft=i.get($);C!==void 0&&Pt(ft.__webglFramebuffer,$,$.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ot!==void 0&&re($)}function De($){const C=$.texture,ot=i.get($),ft=i.get(C);$.addEventListener("dispose",E);const vt=$.textures,At=$.isWebGLCubeRenderTarget===!0,Ut=vt.length>1;if(Ut||(ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture()),ft.__version=C.version,r.memory.textures++),At){ot.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer[_t]=[];for(let yt=0;yt<C.mipmaps.length;yt++)ot.__webglFramebuffer[_t][yt]=n.createFramebuffer()}else ot.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer=[];for(let _t=0;_t<C.mipmaps.length;_t++)ot.__webglFramebuffer[_t]=n.createFramebuffer()}else ot.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let _t=0,yt=vt.length;_t<yt;_t++){const Bt=i.get(vt[_t]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),r.memory.textures++)}if($.samples>0&&Ve($)===!1){ot.__webglMultisampledFramebuffer=n.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let _t=0;_t<vt.length;_t++){const yt=vt[_t];ot.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ot.__webglColorRenderbuffer[_t]);const Bt=o.convert(yt.format,yt.colorSpace),Zt=o.convert(yt.type),Nt=M(yt.internalFormat,Bt,Zt,yt.normalized,yt.colorSpace,$.isXRRenderTarget===!0),Lt=ae($);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Nt,$.width,$.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,ot.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),$.depthBuffer&&(ot.__webglDepthRenderbuffer=n.createRenderbuffer(),de(ot.__webglDepthRenderbuffer,$,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),at(n.TEXTURE_CUBE_MAP,C);for(let _t=0;_t<6;_t++)if(C.mipmaps&&C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)Pt(ot.__webglFramebuffer[_t][yt],$,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,yt);else Pt(ot.__webglFramebuffer[_t],$,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(C)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let _t=0,yt=vt.length;_t<yt;_t++){const Bt=vt[_t],Zt=i.get(Bt);let Nt=n.TEXTURE_2D;($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(Nt=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Nt,Zt.__webglTexture),at(Nt,Bt),Pt(ot.__webglFramebuffer,$,Bt,n.COLOR_ATTACHMENT0+_t,Nt,0),g(Bt)&&b(Nt)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if(($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(_t=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,ft.__webglTexture),at(_t,C),C.mipmaps&&C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)Pt(ot.__webglFramebuffer[yt],$,C,n.COLOR_ATTACHMENT0,_t,yt);else Pt(ot.__webglFramebuffer,$,C,n.COLOR_ATTACHMENT0,_t,0);g(C)&&b(_t),e.unbindTexture()}$.depthBuffer&&re($)}function Se($){const C=$.textures;for(let ot=0,ft=C.length;ot<ft;ot++){const vt=C[ot];if(g(vt)){const At=R($),Ut=i.get(vt).__webglTexture;e.bindTexture(At,Ut),b(At),e.unbindTexture()}}}const Ue=[],Xe=[];function je($){if($.samples>0){if(Ve($)===!1){const C=$.textures,ot=$.width,ft=$.height;let vt=n.COLOR_BUFFER_BIT;const At=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get($),_t=C.length>1;if(_t)for(let Bt=0;Bt<C.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const yt=$.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Bt=0;Bt<C.length;Bt++){if($.resolveDepthBuffer&&($.depthBuffer&&(vt|=n.DEPTH_BUFFER_BIT),$.stencilBuffer&&$.resolveStencilBuffer&&(vt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Bt]);const Zt=i.get(C[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,ot,ft,0,0,ot,ft,vt,n.NEAREST),l===!0&&(Ue.length=0,Xe.length=0,Ue.push(n.COLOR_ATTACHMENT0+Bt),$.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&(Ue.push(At),Xe.push(At),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Xe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Bt=0;Bt<C.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Bt]);const Zt=i.get(C[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if($.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&l){const C=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ae($){return Math.min(s.maxSamples,$.samples)}function Ve($){const C=i.get($);return $.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function et($){const C=r.render.frame;c.get($)!==C&&(c.set($,C),$.update())}function on($,C){const ot=$.colorSpace,ft=$.format,vt=$.type;return $.isCompressedTexture===!0||$.isVideoTexture===!0||ot!==al&&ot!==Cs&&(ke.getTransfer(ot)===$e?(ft!==Si||vt!==ri)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",ot)),C}function Fe($){return typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement?(d.width=$.naturalWidth||$.width,d.height=$.naturalHeight||$.height):typeof VideoFrame<"u"&&$ instanceof VideoFrame?(d.width=$.displayWidth,d.height=$.displayHeight):(d.width=$.width,d.height=$.height),d}this.allocateTextureUnit=H,this.resetTextureUnits=V,this.getTextureUnits=W,this.setTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=y,this.setTexture3D=D,this.setTextureCube=L,this.rebindTextures=_e,this.setupRenderTarget=De,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function wM(n,t){function e(i,s=Cs){let o;const r=ke.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===xu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Op)return n.BYTE;if(i===Fp)return n.SHORT;if(i===Ur)return n.UNSIGNED_SHORT;if(i===_u)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===Gi)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===zp)return n.ALPHA;if(i===Hp)return n.RGB;if(i===Si)return n.RGBA;if(i===ps)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===Gp)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===bu)return n.RG_INTEGER;if(i===wu)return n.RGBA_INTEGER;if(i===Ya||i===Ka||i===Za||i===Ja)if(r===$e)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ya)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ya)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ja)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===od||i===rd||i===ad||i===ld)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===od)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ad)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ld)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cd||i===dd||i===ud||i===hd||i===fd||i===ol||i===pd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===cd||i===dd)return r===$e?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===ud)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===hd)return o.COMPRESSED_R11_EAC;if(i===fd)return o.COMPRESSED_SIGNED_R11_EAC;if(i===ol)return o.COMPRESSED_RG11_EAC;if(i===pd)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===md||i===gd||i===vd||i===_d||i===xd||i===yd||i===Md||i===bd||i===wd||i===Sd||i===Ed||i===Td||i===Ad||i===Cd)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===md)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gd)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vd)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_d)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xd)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yd)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Md)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bd)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wd)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sd)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ed)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Td)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ad)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cd)return r===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rd||i===Pd||i===Ld)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Rd)return r===$e?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ld)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dd||i===Id||i===rl||i===Ud)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Dd)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Id)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ud)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const SM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EM=`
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

}`;class TM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new t0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new hn({vertexShader:SM,fragmentShader:EM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class AM extends io{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,d=null,c=null,h=null,u=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",p=new TM,g={},b=e.getContextAttributes();let R=null,M=null;const T=[],P=[],z=new ie;let E=null,x=null;const w=new Kn;w.viewport=new Je;const B=new Kn;B.viewport=new Je;const k=[w,B],V=new Rv;let W=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=T[X];return Q===void 0&&(Q=new Yl,T[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=T[X];return Q===void 0&&(Q=new Yl,T[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=T[X];return Q===void 0&&(Q=new Yl,T[X]=Q),Q.getHandSpace()};function H(X){const Q=P.indexOf(X.inputSource);if(Q===-1)return;const Rt=T[Q];Rt!==void 0&&(Rt.update(X.inputSource,X.frame,d||r),Rt.dispatchEvent({type:X.type,data:X.inputSource}))}function A(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",O);for(let X=0;X<T.length;X++){const Q=P[X];Q!==null&&(P[X]=null,T[X].disconnect(Q))}W=null,N=null,p.reset();for(const X in g)delete g[X];if(t.setRenderTarget(R),f=null,u=null,h=null,s=null,M=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(z.width,z.height,!1),x!==null){const X=x.camera;X.fov=x.fov,X.zoom=x.zoom,X.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,i.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||r},this.setReferenceSpace=function(X){d=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",A),s.addEventListener("inputsourceschange",O),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(z),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,qt=null,Pt=null;b.depth&&(Pt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=b.stencil?Ks:ps,qt=b.stencil?Nr:qi);const de={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:o};h=this.getBinding(),u=h.createProjectionLayer(de),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Rn(u.textureWidth,u.textureHeight,{format:Si,type:ri,depthTexture:new Br(u.textureWidth,u.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Rt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Rn(f.framebufferWidth,f.framebufferHeight,{format:Si,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),d=null,r=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(X){for(let Q=0;Q<X.removed.length;Q++){const Rt=X.removed[Q],qt=P.indexOf(Rt);qt>=0&&(P[qt]=null,T[qt].disconnect(Rt))}for(let Q=0;Q<X.added.length;Q++){const Rt=X.added[Q];let qt=P.indexOf(Rt);if(qt===-1){for(let de=0;de<T.length;de++)if(de>=P.length){P.push(Rt),qt=de;break}else if(P[de]===null){P[de]=Rt,qt=de;break}if(qt===-1)break}const Pt=T[qt];Pt&&Pt.connect(Rt)}}const y=new Y,D=new Y;function L(X,Q,Rt){y.setFromMatrixPosition(Q.matrixWorld),D.setFromMatrixPosition(Rt.matrixWorld);const qt=y.distanceTo(D),Pt=Q.projectionMatrix.elements,de=Rt.projectionMatrix.elements,me=Pt[14]/(Pt[10]-1),re=Pt[14]/(Pt[10]+1),_e=(Pt[9]+1)/Pt[5],De=(Pt[9]-1)/Pt[5],Se=(Pt[8]-1)/Pt[0],Ue=(de[8]+1)/de[0],Xe=me*Se,je=me*Ue,ae=qt/(-Se+Ue),Ve=ae*-Se;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ve),X.translateZ(ae),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Pt[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const et=me+ae,on=re+ae,Fe=Xe-Ve,$=je+(qt-Ve),C=_e*re/on*et,ot=De*re/on*et;X.projectionMatrix.makePerspective(Fe,$,C,ot,et,on),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function q(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,Rt=X.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),V.near=B.near=w.near=Q,V.far=B.far=w.far=Rt,(W!==V.near||N!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),W=V.near,N=V.far),V.layers.mask=X.layers.mask|6,w.layers.mask=V.layers.mask&-5,B.layers.mask=V.layers.mask&-3;const qt=X.parent,Pt=V.cameras;q(V,qt);for(let de=0;de<Pt.length;de++)q(Pt[de],qt);Pt.length===2?L(V,w,B):V.projectionMatrix.copy(w.projectionMatrix),x===null&&X.isPerspectiveCamera&&(x={camera:X,fov:X.fov,zoom:X.zoom}),tt(X,V,qt)};function tt(X,Q,Rt){Rt===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(Rt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=zo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(X){return g[X]};let ct=null;function at(X,Q){if(c=Q.getViewerPose(d||r),m=Q,c!==null){const Rt=c.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let qt=!1;Rt.length!==V.cameras.length&&(V.cameras.length=0,qt=!0);for(let re=0;re<Rt.length;re++){const _e=Rt[re];let De=null;if(f!==null)De=f.getViewport(_e);else{const Ue=h.getViewSubImage(u,_e);De=Ue.viewport,re===0&&(t.setRenderTargetTextures(M,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(M))}let Se=k[re];Se===void 0&&(Se=new Kn,Se.layers.enable(re),Se.viewport=new Je,k[re]=Se),Se.matrix.fromArray(_e.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(_e.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(De.x,De.y,De.width,De.height),re===0&&(V.matrix.copy(Se.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),qt===!0&&V.cameras.push(Se)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const re=h.getDepthInformation(Rt[0]);re&&re.isValid&&re.texture&&p.init(re,s.renderState)}if(Pt&&Pt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let re=0;re<Rt.length;re++){const _e=Rt[re].camera;if(_e){let De=g[_e];De||(De=new t0,g[_e]=De);const Se=h.getCameraImage(_e);De.sourceTexture=Se}}}}for(let Rt=0;Rt<T.length;Rt++){const qt=P[Rt],Pt=T[Rt];qt!==null&&Pt!==void 0&&Pt.update(qt,Q,d||r)}ct&&ct(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}const wt=new r0;wt.setAnimationLoop(at),this.setAnimationLoop=function(X){ct=X},this.dispose=function(){}}}const CM=new Ke,f0=new we;f0.set(-1,0,0,0,1,0,0,0,1);function RM(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,e0(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,b,R,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(p,g):g.isMeshLambertMaterial?(o(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(p,g),h(p,g)):g.isMeshPhongMaterial?(o(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(o(p,g),m(p,g)):g.isMeshDepthMaterial?o(p,g):g.isMeshDistanceMaterial?(o(p,g),_(p,g)):g.isMeshNormalMaterial?o(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,b,R):g.isSpriteMaterial?d(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Jn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Jn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const b=t.get(g),R=b.envMap,M=b.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(f0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,b,R){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=R*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,b){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const b=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function PM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,T){const P=T.program;i.uniformBlockBinding(M,P)}function d(M,T){let P=s[M.id];P===void 0&&(p(M),P=c(M),s[M.id]=P,M.addEventListener("dispose",b));const z=T.program;i.updateUBOMapping(M,z);const E=t.render.frame;o[M.id]!==E&&(u(M),o[M.id]=E)}function c(M){const T=h();M.__bindingPointIndex=T;const P=n.createBuffer(),z=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,z,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,P),P}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return He("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const T=s[M.id],P=M.uniforms,z=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,x=P.length;E<x;E++){const w=P[E];if(Array.isArray(w))for(let B=0,k=w.length;B<k;B++)f(w[B],E,B,z);else f(w,E,0,z)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,T,P,z){if(_(M,T,P,z)===!0){const E=M.__offset,x=M.value;if(Array.isArray(x)){let w=0;for(let B=0;B<x.length;B++){const k=x[B],V=g(k);m(k,M.__data,w),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(w+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function m(M,T,P){typeof M=="number"||typeof M=="boolean"?T[0]=M:M.isMatrix3?(T[0]=M.elements[0],T[1]=M.elements[1],T[2]=M.elements[2],T[3]=0,T[4]=M.elements[3],T[5]=M.elements[4],T[6]=M.elements[5],T[7]=0,T[8]=M.elements[6],T[9]=M.elements[7],T[10]=M.elements[8],T[11]=0):ArrayBuffer.isView(M)?T.set(new M.constructor(M.buffer,M.byteOffset,T.length)):M.toArray(T,P)}function _(M,T,P,z){const E=M.value,x=T+"_"+P;if(z[x]===void 0)return typeof E=="number"||typeof E=="boolean"?z[x]=E:ArrayBuffer.isView(E)?z[x]=E.slice():z[x]=E.clone(),!0;{const w=z[x];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return z[x]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(w.equals(E)===!1)return w.copy(E),!0}}return!1}function p(M){const T=M.uniforms;let P=0;const z=16;for(let x=0,w=T.length;x<w;x++){const B=Array.isArray(T[x])?T[x]:[T[x]];for(let k=0,V=B.length;k<V;k++){const W=B[k],N=Array.isArray(W.value)?W.value:[W.value];for(let H=0,A=N.length;H<A;H++){const O=N[H],y=g(O),D=P%z,L=D%y.boundary,q=D+L;P+=L,q!==0&&z-q<y.storage&&(P+=z-q),W.__data=new Float32Array(y.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=P,P+=y.storage}}}const E=P%z;return E>0&&(P+=z-E),M.__size=P,M.__cache={},this}function g(M){const T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",M),T}function b(M){const T=M.target;T.removeEventListener("dispose",b);const P=r.indexOf(T.__bindingPointIndex);r.splice(P,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete o[T.id]}function R(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:d,dispose:R}}const LM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ni=null;function DM(){return Ni===null&&(Ni=new av(LM,16,16,Qs,Fn),Ni.name="DFG_LUT",Ni.minFilter=yn,Ni.magFilter=yn,Ni.wrapS=cs,Ni.wrapT=cs,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}class IM{constructor(t={}){const{canvas:e=Mg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ri}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const _=f,p=new Set([wu,bu,Mu]),g=new Set([ri,qi,Ur,Nr,xu,yu]),b=new Uint32Array(4),R=new Int32Array(4),M=new Y;let T=null,P=null;const z=[],E=[];let x=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let B=!1,k=null,V=null,W=null,N=null;this._outputColorSpace=cn;let H=0,A=0,O=null,y=-1,D=null;const L=new Je,q=new Je;let tt=null;const ct=new $t(0);let at=0,wt=e.width,X=e.height,Q=1,Rt=null,qt=null;const Pt=new Je(0,0,wt,X),de=new Je(0,0,wt,X);let me=!1;const re=new Ru;let _e=!1,De=!1;const Se=new Ke,Ue=new Y,Xe=new Je,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function Ve(){return O===null?Q:1}let et=i;function on(I,Z){return e.getContext(I,Z)}let Fe,$,C,ot,ft,vt,At,Ut,_t,yt,Bt,Zt,Nt,Lt,te,se,fe,nt,Ot,mt,Ft,Xt,Mt;try{const I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${uu}`),e.addEventListener("webglcontextlost",We,!1),e.addEventListener("webglcontextrestored",Pe,!1),e.addEventListener("webglcontextcreationerror",kn,!1),et===null){const Z="webgl2";if(et=on(Z,I),et===null)throw on(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(I){throw e.removeEventListener("webglcontextlost",We,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",kn,!1),He("WebGLRenderer: "+I.message),I}function jt(){Fe=new Dx(et),Fe.init(),Ft=new wM(et,Fe),$=new bx(et,Fe,t,Ft),C=new MM(et,Fe),$.reversedDepthBuffer&&u&&C.buffers.depth.setReversed(!0),V=et.createFramebuffer(),W=et.createFramebuffer(),N=et.createFramebuffer(),ot=new Nx(et),ft=new aM,vt=new bM(et,Fe,C,ft,$,Ft,ot),At=new Lx(w),Ut=new Fv(et),Xt=new yx(et,Ut),_t=new Ix(et,Ut,ot,Xt),yt=new Fx(et,_t,Ut,Xt,ot),nt=new Ox(et,$,vt),te=new wx(ft),Bt=new rM(w,At,Fe,$,Xt,te),Zt=new RM(w,ft),Nt=new cM,Lt=new mM(Fe),fe=new xx(w,At,C,yt,m,l),se=new yM(w,yt,$),Mt=new PM(et,ot,$,C),Ot=new Mx(et,Fe,ot),mt=new Ux(et,Fe,ot),ot.programs=Bt.programs,w.capabilities=$,w.extensions=Fe,w.properties=ft,w.renderLists=Nt,w.shadowMap=se,w.state=C,w.info=ot}_!==ri&&(x=new Bx(_,e.width,e.height,a,s,o));const Qt=new AM(w,et);this.xr=Qt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){const I=Fe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Fe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(I){I!==void 0&&(Q=I,this.setSize(wt,X,!1))},this.getSize=function(I){return I.set(wt,X)},this.setSize=function(I,Z,ht=!0){if(Qt.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=I,X=Z,e.width=Math.floor(I*Q),e.height=Math.floor(Z*Q),ht===!0&&(e.style.width=I+"px",e.style.height=Z+"px"),x!==null&&x.setSize(e.width,e.height),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(wt*Q,X*Q).floor()},this.setDrawingBufferSize=function(I,Z,ht){wt=I,X=Z,Q=ht,e.width=Math.floor(I*ht),e.height=Math.floor(Z*ht),this.setViewport(0,0,I,Z)},this.setEffects=function(I){if(_===ri){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Z=0;Z<I.length;Z++)if(I[Z].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(Pt)},this.setViewport=function(I,Z,ht,S){I.isVector4?Pt.set(I.x,I.y,I.z,I.w):Pt.set(I,Z,ht,S),C.viewport(L.copy(Pt).multiplyScalar(Q).round())},this.getScissor=function(I){return I.copy(de)},this.setScissor=function(I,Z,ht,S){I.isVector4?de.set(I.x,I.y,I.z,I.w):de.set(I,Z,ht,S),C.scissor(q.copy(de).multiplyScalar(Q).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(I){C.setScissorTest(me=I)},this.setOpaqueSort=function(I){Rt=I},this.setTransparentSort=function(I){qt=I},this.getClearColor=function(I){return I.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,ht=!0){let S=0;if(I){let F=!1;if(O!==null){const J=O.texture.format;F=p.has(J)}if(F){const J=O.texture.type,it=g.has(J),lt=fe.getClearColor(),dt=fe.getClearAlpha(),ut=lt.r,xt=lt.g,gt=lt.b;it?(b[0]=ut,b[1]=xt,b[2]=gt,b[3]=dt,et.clearBufferuiv(et.COLOR,0,b)):(R[0]=ut,R[1]=xt,R[2]=gt,R[3]=dt,et.clearBufferiv(et.COLOR,0,R))}else S|=et.COLOR_BUFFER_BIT}Z&&(S|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(S|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S!==0&&et.clear(S)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),k=I},this.dispose=function(){e.removeEventListener("webglcontextlost",We,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",kn,!1),fe.dispose(),Nt.dispose(),Lt.dispose(),ft.dispose(),At.dispose(),yt.dispose(),Xt.dispose(),Mt.dispose(),Bt.dispose(),Qt.dispose(),Qt.removeEventListener("sessionstart",Ri),Qt.removeEventListener("sessionend",Bn),Qn.stop()};function We(I){I.preventDefault(),dl("WebGLRenderer: Context Lost."),B=!0}function Pe(){dl("WebGLRenderer: Context Restored."),B=!1;const I=ot.autoReset,Z=se.enabled,ht=se.autoUpdate,S=se.needsUpdate,F=se.type;jt(),ot.autoReset=I,se.enabled=Z,se.autoUpdate=ht,se.needsUpdate=S,se.type=F}function kn(I){He("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function _n(I){const Z=I.target;Z.removeEventListener("dispose",_n),Ki(Z)}function Ki(I){jn(I),ft.remove(I)}function jn(I){const Z=ft.get(I).programs;Z!==void 0&&(Z.forEach(function(ht){Bt.releaseProgram(ht)}),I.isShaderMaterial&&Bt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,ht,S,F,J){Z===null&&(Z=je);const it=F.isMesh&&F.matrixWorld.determinantAffine()<0,lt=ro(I,Z,ht,S,F);C.setMaterial(S,it);let dt=ht.index,ut=1;if(S.wireframe===!0){if(dt=_t.getWireframeAttribute(ht),dt===void 0)return;ut=2}const xt=ht.drawRange,gt=ht.attributes.position;let bt=xt.start*ut,It=(xt.start+xt.count)*ut;J!==null&&(bt=Math.max(bt,J.start*ut),It=Math.min(It,(J.start+J.count)*ut)),dt!==null?(bt=Math.max(bt,0),It=Math.min(It,dt.count)):gt!=null&&(bt=Math.max(bt,0),It=Math.min(It,gt.count));const Gt=It-bt;if(Gt<0||Gt===1/0)return;Xt.setup(F,S,lt,ht,dt);let ee,ne=Ot;if(dt!==null&&(ee=Ut.get(dt),ne=mt,ne.setIndex(ee)),F.isMesh)S.wireframe===!0?(C.setLineWidth(S.wireframeLinewidth*Ve()),ne.setMode(et.LINES)):ne.setMode(et.TRIANGLES);else if(F.isLine){let be=S.linewidth;be===void 0&&(be=1),C.setLineWidth(be*Ve()),F.isLineSegments?ne.setMode(et.LINES):F.isLineLoop?ne.setMode(et.LINE_LOOP):ne.setMode(et.LINE_STRIP)}else F.isPoints?ne.setMode(et.POINTS):F.isSprite&&ne.setMode(et.TRIANGLES);if(F.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))ne.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const be=F._multiDrawStarts,Dt=F._multiDrawCounts,Ne=F._multiDrawCount,ce=dt?Ut.get(dt).bytesPerElement:1,zt=ft.get(S).currentProgram.getUniforms();for(let xe=0;xe<Ne;xe++)zt.setValue(et,"_gl_DrawID",xe),ne.render(be[xe]/ce,Dt[xe])}else if(F.isInstancedMesh)ne.renderInstances(bt,Gt,F.count);else if(ht.isInstancedBufferGeometry){const be=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Dt=Math.min(ht.instanceCount,be);ne.renderInstances(bt,Gt,Dt)}else ne.render(bt,Gt)};function qn(I,Z,ht,S){k!==null&&I.isNodeMaterial&&k.setObject(S,I),_e===!0&&te.setState(I,ht,!1),I.transparent===!0&&I.side===pi&&I.forceSinglePass===!1?(I.side=Jn,I.needsUpdate=!0,Zi(I,Z,S),I.side=Js,I.needsUpdate=!0,Zi(I,Z,S),I.side=pi):Zi(I,Z,S)}this.compile=function(I,Z,ht=null){ht===null&&(ht=I),k!==null&&k.renderStart(I,Z,ht),P=Lt.get(ht),P.init(Z),E.push(P),ht.traverseVisible(function(F){F.isLight&&F.layers.test(Z.layers)&&(P.pushLight(F),F.castShadow&&P.pushShadow(F))}),I!==ht&&I.traverseVisible(function(F){F.isLight&&F.layers.test(Z.layers)&&(P.pushLight(F),F.castShadow&&P.pushShadow(F))}),P.setupLights(),k!==null&&k.updateLights(P.state.lightsArray),De=this.localClippingEnabled,_e=te.init(this.clippingPlanes,De),_e===!0&&te.setGlobalState(this.clippingPlanes,Z),k!==null&&se.render(P.state.shadowsArray,ht,Z);const S=new Set;return I.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const J=F.material;if(J)if(Array.isArray(J))for(let it=0;it<J.length;it++){const lt=J[it];qn(lt,ht,Z,F),S.add(lt)}else qn(J,ht,Z,F),S.add(J)}),P=E.pop(),k!==null&&k.renderEnd(),S},this.compileAsync=function(I,Z,ht=null){const S=this.compile(I,Z,ht);return new Promise(F=>{function J(){if(S.forEach(function(it){const dt=ft.get(it).currentProgram;(dt===void 0||dt.isReady())&&S.delete(it)}),S.size===0){F(I);return}setTimeout(J,10)}Fe.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Mn=null;function Ci(I){Mn&&Mn(I)}function Ri(){Qn.stop()}function Bn(){Qn.start()}const Qn=new r0;Qn.setAnimationLoop(Ci),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(I){Mn=I,Qt.setAnimationLoop(I),I===null?Qn.stop():Qn.start()},Qt.addEventListener("sessionstart",Ri),Qt.addEventListener("sessionend",Bn),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(I,Z);const ht=Qt.enabled===!0&&Qt.isPresenting===!0,S=x!==null&&(O===null||ht)&&x.begin(w,O);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Qt.enabled===!0&&Qt.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(Qt.cameraAutoUpdate===!0&&Qt.updateCamera(Z),Z=Qt.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,Z,O),P=Lt.get(I,E.length),P.init(Z),P.state.textureUnits=vt.getTextureUnits(),E.push(P),Se.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),re.setFromProjectionMatrix(Se,Vi,Z.reversedDepth),De=this.localClippingEnabled,_e=te.init(this.clippingPlanes,De),T=Nt.get(I,z.length),T.init(),z.push(T),Qt.enabled===!0&&Qt.isPresenting===!0){const it=w.xr.getDepthSensingMesh();it!==null&&Pi(it,Z,-1/0,w.sortObjects)}Pi(I,Z,0,w.sortObjects),T.finish(),k!==null&&k.updateLights(P.state.lightsArray),w.sortObjects===!0&&T.sort(Rt,qt),ae=Qt.enabled===!1||Qt.isPresenting===!1||Qt.hasDepthSensing()===!1,ae&&fe.addToRenderList(T,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),_e===!0&&te.beginShadows();const F=P.state.shadowsArray;if(se.render(F,I,Z),_e===!0&&te.endShadows(),(S&&x.hasRenderPass())===!1){const it=T.opaque,lt=T.transmissive;if(P.setupLights(),Z.isArrayCamera){const dt=Z.cameras;if(lt.length>0)for(let ut=0,xt=dt.length;ut<xt;ut++){const gt=dt[ut];gs(it,lt,I,gt)}ae&&fe.render(I);for(let ut=0,xt=dt.length;ut<xt;ut++){const gt=dt[ut];Li(T,I,gt,gt.viewport)}}else lt.length>0&&gs(it,lt,I,Z),ae&&fe.render(I),Li(T,I,Z)}O!==null&&A===0&&(vt.updateMultisampleRenderTarget(O),vt.updateRenderTargetMipmap(O)),S&&x.end(w),I.isScene===!0&&I.onAfterRender(w,I,Z),Xt.resetDefaultState(),y=-1,D=null,E.pop(),E.length>0?(P=E[E.length-1],vt.setTextureUnits(P.state.textureUnits),_e===!0&&te.setGlobalState(w.clippingPlanes,P.state.camera)):P=null,z.pop(),z.length>0?T=z[z.length-1]:T=null,k!==null&&k.renderEnd()};function Pi(I,Z,ht,S){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)ht=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLightProbeGrid)P.pushLightProbeGrid(I);else if(I.isLight)P.pushLight(I),I.castShadow&&P.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(re)){S&&Xe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Se);const it=yt.update(I),lt=I.material;lt.visible&&T.push(I,it,lt,ht,Xe.z,null,Z)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(re))){const it=yt.update(I),lt=I.material;if(S&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Xe.copy(I.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),Xe.copy(it.boundingSphere.center)),Xe.applyMatrix4(I.matrixWorld).applyMatrix4(Se)),Array.isArray(lt)){const dt=it.groups;for(let ut=0,xt=dt.length;ut<xt;ut++){const gt=dt[ut],bt=lt[gt.materialIndex];bt&&bt.visible&&T.push(I,it,bt,ht,Xe.z,gt,Z)}}else lt.visible&&T.push(I,it,lt,ht,Xe.z,null,Z)}}const J=I.children;for(let it=0,lt=J.length;it<lt;it++)Pi(J[it],Z,ht,S)}function Li(I,Z,ht,S){const{opaque:F,transmissive:J,transparent:it}=I;P.setupLightsView(ht),_e===!0&&te.setGlobalState(w.clippingPlanes,ht),S&&C.viewport(L.copy(S)),F.length>0&&li(F,Z,ht),J.length>0&&li(J,Z,ht),it.length>0&&li(it,Z,ht),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function gs(I,Z,ht,S){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[S.id]===void 0){const bt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[S.id]=new Rn(1,1,{generateMipmaps:!0,type:bt?Fn:ri,minFilter:Ys,samples:Math.max(4,$.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}const J=P.state.transmissionRenderTarget[S.id],it=S.viewport||L;J.setSize(it.z*w.transmissionResolutionScale,it.w*w.transmissionResolutionScale);const lt=w.getRenderTarget(),dt=w.getActiveCubeFace(),ut=w.getActiveMipmapLevel();w.setRenderTarget(J),w.getClearColor(ct),at=w.getClearAlpha(),at<1&&w.setClearColor(16777215,.5),w.clear(),ae&&fe.render(ht);const xt=w.toneMapping;w.toneMapping=Xi;const gt=S.viewport;if(S.viewport!==void 0&&(S.viewport=void 0),P.setupLightsView(S),_e===!0&&te.setGlobalState(w.clippingPlanes,S),li(I,ht,S),vt.updateMultisampleRenderTarget(J),vt.updateRenderTargetMipmap(J),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let It=0,Gt=Z.length;It<Gt;It++){const ee=Z[It],{object:ne,geometry:be,material:Dt,group:Ne}=ee;if(Dt.side===pi&&ne.layers.test(S.layers)){const ce=Dt.side;Dt.side=Jn,Dt.needsUpdate=!0,vs(ne,ht,S,be,Dt,Ne),Dt.side=ce,Dt.needsUpdate=!0,bt=!0}}bt===!0&&(vt.updateMultisampleRenderTarget(J),vt.updateRenderTargetMipmap(J))}w.setRenderTarget(lt,dt,ut),w.setClearColor(ct,at),gt!==void 0&&(S.viewport=gt),w.toneMapping=xt}function li(I,Z,ht){const S=Z.isScene===!0?Z.overrideMaterial:null;for(let F=0,J=I.length;F<J;F++){const it=I[F],{object:lt,geometry:dt,group:ut}=it;let xt=it.material;xt.allowOverride===!0&&S!==null&&(xt=S),lt.layers.test(ht.layers)&&vs(lt,Z,ht,dt,xt,ut)}}function vs(I,Z,ht,S,F,J){k!==null&&F.isNodeMaterial&&k.setObject(I,F),I.onBeforeRender(w,Z,ht,S,F,J),I.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),F.onBeforeRender(w,Z,ht,S,I,J),F.transparent===!0&&F.side===pi&&F.forceSinglePass===!1?(F.side=Jn,F.needsUpdate=!0,w.renderBufferDirect(ht,Z,S,F,I,J),F.side=Js,F.needsUpdate=!0,w.renderBufferDirect(ht,Z,S,F,I,J),F.side=pi):w.renderBufferDirect(ht,Z,S,F,I,J),I.onAfterRender(w,Z,ht,S,F,J)}function Zi(I,Z,ht){Z.isScene!==!0&&(Z=je);const S=ft.get(I),F=P.state.lights,J=P.state.shadowsArray,it=F.state.version,lt=Bt.getParameters(I,F.state,J,Z,ht,P.state.lightProbeGridArray),dt=Bt.getProgramCacheKey(lt);let ut=S.programs;S.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Z.environment:null,S.fog=Z.fog;const xt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;S.envMap=At.get(I.envMap||S.environment,xt),S.envMapRotation=S.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,ut===void 0&&(I.addEventListener("dispose",_n),ut=new Map,S.programs=ut);let gt=ut.get(dt);if(gt!==void 0){if(S.currentProgram===gt&&S.lightsStateVersion===it)return Ds(I,lt),gt}else lt.uniforms=Bt.getUniforms(I),k!==null&&I.isNodeMaterial&&k.build(I,ht,lt),I.onBeforeCompile(lt,w),gt=Bt.acquireProgram(lt,dt),ut.set(dt,gt),S.uniforms=lt.uniforms;const bt=S.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(bt.clippingPlanes=te.uniform),Ds(I,lt),S.needsLights=bn(I),S.lightsStateVersion=it,S.needsLights&&(bt.ambientLightColor.value=F.state.ambient,bt.lightProbe.value=F.state.probe,bt.sunLights.value=F.state.sun,bt.sunLightShadows.value=F.state.sunShadow,bt.directionalLights.value=F.state.directional,bt.directionalLightShadows.value=F.state.directionalShadow,bt.spotLights.value=F.state.spot,bt.spotLightShadows.value=F.state.spotShadow,bt.rectAreaLights.value=F.state.rectArea,bt.ltc_1.value=F.state.rectAreaLTC1,bt.ltc_2.value=F.state.rectAreaLTC2,bt.pointLights.value=F.state.point,bt.pointLightShadows.value=F.state.pointShadow,bt.hemisphereLights.value=F.state.hemi,bt.sunShadowMatrix.value=F.state.sunShadowMatrix,bt.sunShadowCascade.value=F.state.sunShadowCascade,bt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,bt.spotLightMatrix.value=F.state.spotLightMatrix,bt.spotLightMap.value=F.state.spotLightMap,bt.pointShadowMatrix.value=F.state.pointShadowMatrix),S.lightProbeGrid=P.state.lightProbeGridArray.length>0,S.currentProgram=gt,S.uniformsList=null,gt}function oo(I){if(I.uniformsList===null){const Z=I.currentProgram.getUniforms();I.uniformsList=ja.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function Ds(I,Z){const ht=ft.get(I);ht.outputColorSpace=Z.outputColorSpace,ht.batching=Z.batching,ht.batchingColor=Z.batchingColor,ht.instancing=Z.instancing,ht.instancingColor=Z.instancingColor,ht.instancingMorph=Z.instancingMorph,ht.skinning=Z.skinning,ht.morphTargets=Z.morphTargets,ht.morphNormals=Z.morphNormals,ht.morphColors=Z.morphColors,ht.morphTargetsCount=Z.morphTargetsCount,ht.numClippingPlanes=Z.numClippingPlanes,ht.numIntersection=Z.numClipIntersection,ht.vertexAlphas=Z.vertexAlphas,ht.vertexTangents=Z.vertexTangents,ht.toneMapping=Z.toneMapping}function Yo(I,Z){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;M.setFromMatrixPosition(Z.matrixWorld);for(let ht=0,S=I.length;ht<S;ht++){const F=I[ht];if(F.texture!==null&&F.boundingBox.containsPoint(M))return F}return null}function ro(I,Z,ht,S,F){Z.isScene!==!0&&(Z=je),vt.resetTextureUnits();const J=Z.fog,it=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?Z.environment:null,lt=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ke.workingColorSpace,dt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,ut=At.get(S.envMap||it,dt),xt=S.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,gt=!!ht.attributes.tangent&&(!!S.normalMap||S.anisotropy>0),bt=!!ht.morphAttributes.position,It=!!ht.morphAttributes.normal,Gt=!!ht.morphAttributes.color;let ee=Xi;S.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ee=w.toneMapping);const ne=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,be=ne!==void 0?ne.length:0,Dt=ft.get(S),Ne=P.state.lights;if(_e===!0&&(De===!0||I!==D)){const Ct=I===D&&S.id===y;te.setState(S,I,Ct)}let ce=!1;S.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ne.state.version||Dt.outputColorSpace!==lt||F.isBatchedMesh&&Dt.batching===!1||!F.isBatchedMesh&&Dt.batching===!0||F.isBatchedMesh&&Dt.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Dt.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Dt.instancing===!1||!F.isInstancedMesh&&Dt.instancing===!0||F.isSkinnedMesh&&Dt.skinning===!1||!F.isSkinnedMesh&&Dt.skinning===!0||F.isInstancedMesh&&Dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Dt.instancingMorph===!1&&F.morphTexture!==null||Dt.envMap!==ut||S.fog===!0&&Dt.fog!==J||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==te.numPlanes||Dt.numIntersection!==te.numIntersection)||Dt.vertexAlphas!==xt||Dt.vertexTangents!==gt||Dt.morphTargets!==bt||Dt.morphNormals!==It||Dt.morphColors!==Gt||Dt.toneMapping!==ee||Dt.morphTargetsCount!==be||!!Dt.lightProbeGrid!=P.state.lightProbeGridArray.length>0)&&(ce=!0):(ce=!0,Dt.__version=S.version);let zt=Dt.currentProgram;ce===!0&&(zt=Zi(S,Z,F),k&&S.isNodeMaterial&&k.onUpdateProgram(S,zt,Dt));let xe=!1,ue=!1,Qe=!1;const Vt=zt.getUniforms(),he=Dt.uniforms;if(C.useProgram(zt.program)&&(xe=!0,ue=!0,Qe=!0),S.id!==y&&(y=S.id,ue=!0),Dt.needsLights){const Ct=Yo(P.state.lightProbeGridArray,F);Dt.lightProbeGrid!==Ct&&(Dt.lightProbeGrid=Ct,ue=!0)}if(xe||D!==I){C.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Vt.setValue(et,"projectionMatrix",I.projectionMatrix),Vt.setValue(et,"viewMatrix",I.matrixWorldInverse);const pe=Vt.map.cameraPosition;pe!==void 0&&pe.setValue(et,Ue.setFromMatrixPosition(I.matrixWorld)),$.logarithmicDepthBuffer&&Vt.setValue(et,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(S.isMeshPhongMaterial||S.isMeshToonMaterial||S.isMeshLambertMaterial||S.isMeshBasicMaterial||S.isMeshStandardMaterial||S.isShaderMaterial)&&Vt.setValue(et,"isOrthographic",I.isOrthographicCamera===!0),D!==I&&(D=I,ue=!0,Qe=!0)}if(Dt.needsLights&&(Ne.state.sunShadowMap.length>0&&Vt.setValue(et,"sunShadowMap",Ne.state.sunShadowMap,vt),Ne.state.directionalShadowMap.length>0&&Vt.setValue(et,"directionalShadowMap",Ne.state.directionalShadowMap,vt),Ne.state.spotShadowMap.length>0&&Vt.setValue(et,"spotShadowMap",Ne.state.spotShadowMap,vt),Ne.state.pointShadowMap.length>0&&Vt.setValue(et,"pointShadowMap",Ne.state.pointShadowMap,vt)),F.isSkinnedMesh){Vt.setOptional(et,F,"bindMatrix"),Vt.setOptional(et,F,"bindMatrixInverse");const Ct=F.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),Vt.setValue(et,"boneTexture",Ct.boneTexture,vt))}F.isBatchedMesh&&(Vt.setOptional(et,F,"batchingTexture"),Vt.setValue(et,"batchingTexture",F._matricesTexture,vt),Vt.setOptional(et,F,"batchingIdTexture"),Vt.setValue(et,"batchingIdTexture",F._indirectTexture,vt),Vt.setOptional(et,F,"batchingColorTexture"),F._colorsTexture!==null&&Vt.setValue(et,"batchingColorTexture",F._colorsTexture,vt));const ve=ht.morphAttributes;if((ve.position!==void 0||ve.normal!==void 0||ve.color!==void 0)&&nt.update(F,ht,zt),(ue||Dt.receiveShadow!==F.receiveShadow)&&(Dt.receiveShadow=F.receiveShadow,Vt.setValue(et,"receiveShadow",F.receiveShadow)),(S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial)&&S.envMap===null&&Z.environment!==null&&(he.envMapIntensity.value=Z.environmentIntensity),he.dfgLUT!==void 0&&(he.dfgLUT.value=DM()),ue){if(Vt.setValue(et,"toneMappingExposure",w.toneMappingExposure),Dt.needsLights&&St(he,Qe),J&&S.fog===!0&&Zt.refreshFogUniforms(he,J),Zt.refreshMaterialUniforms(he,S,Q,X,P.state.transmissionRenderTarget[I.id]),Dt.needsLights&&Dt.lightProbeGrid){const Ct=Dt.lightProbeGrid;he.probesSH.value=Ct.texture,he.probesMin.value.copy(Ct.boundingBox.min),he.probesMax.value.copy(Ct.boundingBox.max),he.probesResolution.value.copy(Ct.resolution)}ja.upload(et,oo(Dt),he,vt)}if(S.isShaderMaterial&&S.uniformsNeedUpdate===!0&&(ja.upload(et,oo(Dt),he,vt),S.uniformsNeedUpdate=!1),S.isSpriteMaterial&&Vt.setValue(et,"center",F.center),Vt.setValue(et,"modelViewMatrix",F.modelViewMatrix),Vt.setValue(et,"normalMatrix",F.normalMatrix),Vt.setValue(et,"modelMatrix",F.matrixWorld),S.uniformsGroups!==void 0){const Ct=S.uniformsGroups;for(let pe=0,le=Ct.length;pe<le;pe++){const Ee=Ct[pe];Mt.update(Ee,zt),Mt.bind(Ee,zt)}}return zt}function St(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.sunLights.needsUpdate=Z,I.sunLightShadows.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function bn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(I,Z,ht){const S=ft.get(I);S.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,S.__autoAllocateDepthBuffer===!1&&(S.__useRenderToTexture=!1),ft.get(I.texture).__webglTexture=Z,ft.get(I.depthTexture).__webglTexture=S.__autoAllocateDepthBuffer?void 0:ht,S.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){const ht=ft.get(I);ht.__webglFramebuffer=Z,ht.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,ht=0){O=I,H=Z,A=ht;let S=null,F=!1,J=!1;if(I){const lt=ft.get(I);if(lt.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(et.FRAMEBUFFER,lt.__webglFramebuffer),L.copy(I.viewport),q.copy(I.scissor),tt=I.scissorTest,C.viewport(L),C.scissor(q),C.setScissorTest(tt),y=-1;return}else if(lt.__webglFramebuffer===void 0)vt.setupRenderTarget(I);else if(lt.__hasExternalTextures)vt.rebindTextures(I,ft.get(I.texture).__webglTexture,ft.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const xt=I.depthTexture;if(lt.__boundDepthTexture!==xt){if(xt!==null&&ft.has(xt)&&(I.width!==xt.image.width||I.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(I)}}const dt=I.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(J=!0);const ut=ft.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ut[Z])?S=ut[Z][ht]:S=ut[Z],F=!0):I.samples>0&&vt.useMultisampledRTT(I)===!1?S=ft.get(I).__webglMultisampledFramebuffer:Array.isArray(ut)?S=ut[ht]:S=ut,L.copy(I.viewport),q.copy(I.scissor),tt=I.scissorTest}else L.copy(Pt).multiplyScalar(Q).floor(),q.copy(de).multiplyScalar(Q).floor(),tt=me;if(ht!==0&&(S=V),C.bindFramebuffer(et.FRAMEBUFFER,S)&&C.drawBuffers(I,S),C.viewport(L),C.scissor(q),C.setScissorTest(tt),F){const lt=ft.get(I.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt.__webglTexture,ht)}else if(J){const lt=Z;for(let dt=0;dt<I.textures.length;dt++){const ut=ft.get(I.textures[dt]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+dt,ut.__webglTexture,ht,lt)}}else if(I!==null&&ht!==0){const lt=ft.get(I.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,lt.__webglTexture,ht)}y=-1};function Di(I){const Z=ft.get(I);return(Z.__readFormat!==I.format||Z.__readType!==I.type)&&(Z.__readFormat=I.format,Z.__readType=I.type,Z.__formatReadable=$.textureFormatReadable(I.format),Z.__typeReadable=$.textureTypeReadable(I.type)),Z}this.readRenderTargetPixels=function(I,Z,ht,S,F,J,it,lt=0){if(!(I&&I.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=ft.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&it!==void 0&&(dt=dt[it]),dt){C.bindFramebuffer(et.FRAMEBUFFER,dt);try{const ut=I.textures[lt],xt=ut.format,gt=ut.type;I.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+lt);const bt=Di(ut);if(bt.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-S&&ht>=0&&ht<=I.height-F&&et.readPixels(Z,ht,S,F,Ft.convert(xt),Ft.convert(gt),J)}finally{const ut=O!==null?ft.get(O).__webglFramebuffer:null;C.bindFramebuffer(et.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(I,Z,ht,S,F,J,it,lt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=ft.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&it!==void 0&&(dt=dt[it]),dt)if(Z>=0&&Z<=I.width-S&&ht>=0&&ht<=I.height-F){C.bindFramebuffer(et.FRAMEBUFFER,dt);const ut=I.textures[lt],xt=ut.format,gt=ut.type;I.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+lt);const bt=Di(ut);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const It=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,It),et.bufferData(et.PIXEL_PACK_BUFFER,J.byteLength,et.STREAM_READ),et.readPixels(Z,ht,S,F,Ft.convert(xt),Ft.convert(gt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);const Gt=O!==null?ft.get(O).__webglFramebuffer:null;C.bindFramebuffer(et.FRAMEBUFFER,Gt);const ee=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await bg(et,ee,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,It),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,J),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(It),et.deleteSync(ee),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,ht=0){const S=Math.pow(2,-ht),F=Math.floor(I.image.width*S),J=Math.floor(I.image.height*S),it=Z!==null?Z.x:0,lt=Z!==null?Z.y:0;vt.setTexture2D(I,0),et.copyTexSubImage2D(et.TEXTURE_2D,ht,0,0,it,lt,F,J),C.unbindTexture()},this.copyTextureToTexture=function(I,Z,ht=null,S=null,F=0,J=0){let it,lt,dt,ut,xt,gt,bt,It,Gt;const ee=I.isCompressedTexture?I.mipmaps[J]:I.image;if(ht!==null)it=ht.max.x-ht.min.x,lt=ht.max.y-ht.min.y,dt=ht.isBox3?ht.max.z-ht.min.z:1,ut=ht.min.x,xt=ht.min.y,gt=ht.isBox3?ht.min.z:0;else{const he=Math.pow(2,-F);it=Math.floor(ee.width*he),lt=Math.floor(ee.height*he),I.isDataArrayTexture?dt=ee.depth:I.isData3DTexture?dt=Math.floor(ee.depth*he):dt=1,ut=0,xt=0,gt=0}S!==null?(bt=S.x,It=S.y,Gt=S.z):(bt=0,It=0,Gt=0);const ne=Ft.convert(Z.format),be=Ft.convert(Z.type);let Dt;Z.isData3DTexture?(vt.setTexture3D(Z,0),Dt=et.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(vt.setTexture2DArray(Z,0),Dt=et.TEXTURE_2D_ARRAY):(vt.setTexture2D(Z,0),Dt=et.TEXTURE_2D),C.activeTexture(et.TEXTURE0),C.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,Z.flipY),C.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),C.pixelStorei(et.UNPACK_ALIGNMENT,Z.unpackAlignment);const Ne=C.getParameter(et.UNPACK_ROW_LENGTH),ce=C.getParameter(et.UNPACK_IMAGE_HEIGHT),zt=C.getParameter(et.UNPACK_SKIP_PIXELS),xe=C.getParameter(et.UNPACK_SKIP_ROWS),ue=C.getParameter(et.UNPACK_SKIP_IMAGES);C.pixelStorei(et.UNPACK_ROW_LENGTH,ee.width),C.pixelStorei(et.UNPACK_IMAGE_HEIGHT,ee.height),C.pixelStorei(et.UNPACK_SKIP_PIXELS,ut),C.pixelStorei(et.UNPACK_SKIP_ROWS,xt),C.pixelStorei(et.UNPACK_SKIP_IMAGES,gt);const Qe=I.isDataArrayTexture||I.isData3DTexture,Vt=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){const he=ft.get(I),ve=ft.get(Z),Ct=ft.get(he.__renderTarget),pe=ft.get(ve.__renderTarget);C.bindFramebuffer(et.READ_FRAMEBUFFER,Ct.__webglFramebuffer),C.bindFramebuffer(et.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let le=0;le<dt;le++)Qe&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ft.get(I).__webglTexture,F,gt+le),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ft.get(Z).__webglTexture,J,Gt+le)),et.blitFramebuffer(ut,xt,it,lt,bt,It,it,lt,et.DEPTH_BUFFER_BIT,et.NEAREST);C.bindFramebuffer(et.READ_FRAMEBUFFER,null),C.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(F!==0||I.isRenderTargetTexture||ft.has(I)){const he=ft.get(I),ve=ft.get(Z);C.bindFramebuffer(et.READ_FRAMEBUFFER,W),C.bindFramebuffer(et.DRAW_FRAMEBUFFER,N);for(let Ct=0;Ct<dt;Ct++)Qe?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,he.__webglTexture,F,gt+Ct):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,he.__webglTexture,F),Vt?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ve.__webglTexture,J,Gt+Ct):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,ve.__webglTexture,J),F!==0?et.blitFramebuffer(ut,xt,it,lt,bt,It,it,lt,et.COLOR_BUFFER_BIT,et.NEAREST):Vt?et.copyTexSubImage3D(Dt,J,bt,It,Gt+Ct,ut,xt,it,lt):et.copyTexSubImage2D(Dt,J,bt,It,ut,xt,it,lt);C.bindFramebuffer(et.READ_FRAMEBUFFER,null),C.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Vt?I.isDataTexture||I.isData3DTexture?et.texSubImage3D(Dt,J,bt,It,Gt,it,lt,dt,ne,be,ee.data):Z.isCompressedArrayTexture?et.compressedTexSubImage3D(Dt,J,bt,It,Gt,it,lt,dt,ne,ee.data):et.texSubImage3D(Dt,J,bt,It,Gt,it,lt,dt,ne,be,ee):I.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,J,bt,It,it,lt,ne,be,ee.data):I.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,J,bt,It,ee.width,ee.height,ne,ee.data):et.texSubImage2D(et.TEXTURE_2D,J,bt,It,it,lt,ne,be,ee);C.pixelStorei(et.UNPACK_ROW_LENGTH,Ne),C.pixelStorei(et.UNPACK_IMAGE_HEIGHT,ce),C.pixelStorei(et.UNPACK_SKIP_PIXELS,zt),C.pixelStorei(et.UNPACK_SKIP_ROWS,xe),C.pixelStorei(et.UNPACK_SKIP_IMAGES,ue),J===0&&Z.generateMipmaps&&et.generateMipmap(Dt),C.unbindTexture()},this.initRenderTarget=function(I){ft.get(I).__webglFramebuffer===void 0&&vt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?vt.setTextureCube(I,0):I.isData3DTexture?vt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?vt.setTexture2DArray(I,0):vt.setTexture2D(I,0),C.unbindTexture()},this.resetState=function(){H=0,A=0,O=null,C.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}}const UM=30,NM={"clear-night":{clouds:0},sunny:{clouds:0},exceptional:{clouds:.5},partlycloudy:{clouds:.45},cloudy:{clouds:1},fog:{clouds:1},windy:{clouds:.6},"windy-variant":{clouds:.8},rainy:{clouds:1,rain:.55},pouring:{clouds:1,rain:1},hail:{clouds:1,rain:.8},lightning:{clouds:1,storm:!0},"lightning-rainy":{clouds:1,rain:.8,storm:!0},snowy:{clouds:1,snow:.7},"snowy-rainy":{clouds:1,rain:.4,snow:.4}};function OM(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=[[70,82,44],[118,64,56],[170,78,46],[205,90,32],[42,96,28],[140,92,44]];for(const[s,o,r]of e){const a=t.createRadialGradient(s,o,r*.15,s,o,r);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.6,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const i=new Yi(n);return i.colorSpace=cn,i}function FM(n,{center:t,span:e,bounds:i,low:s=()=>!1,host:o=null}){const r=new Ie;r.name="weather",n.add(r);const a=()=>{},l=OM(),d=[],c=7;for(let y=0;y<c;y++){const D=new Ho({map:l,transparent:!0,depthWrite:!1,opacity:0,fog:!1}),L=new kr(D);L.raycast=a,L.renderOrder=2;const q=e*(.26+.14*(y*37%10)/10);L.scale.set(q,q*.5,1),L.userData={a:y/c*Math.PI*2+y%2*.3,r:e*(.62+.12*(y%3)),h:4.6+y%3*.9,rank:y*3%c},L.visible=!1,r.add(L),d.push(L)}const h=900,u=new Float32Array(h*6),f=new Float32Array(h*3);for(let y=0;y<h;y++)f[y*3]=Math.random(),f[y*3+1]=Math.random(),f[y*3+2]=Math.random();const m=new en;m.setAttribute("position",new On(u,3).setUsage(cl));const _=new Jp({color:11454719,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),p=new dv(m,_);p.frustumCulled=!1,p.raycast=a,p.visible=!1,p.renderOrder=3,r.add(p);let g=null;function b(){if(g||!o)return;const y=document.createElement("canvas");y.className="rain-flat",o.insertBefore(y,o.firstChild?.nextSibling||null),g={cvs:y,ctx:y.getContext("2d"),raf:0,last:0,drops:[]};for(let L=0;L<140;L++)g.drops.push({x:Math.random(),y:Math.random(),s:.7+Math.random()*.6});const D=L=>{if(g.raf=requestAnimationFrame(D),L-g.last<1e3/24)return;const q=Math.min(.1,(L-(g.last||L))/1e3);g.last=L;const{cvs:tt,ctx:ct}=g,at=Math.min(1.5,window.devicePixelRatio||1),wt=tt.clientWidth,X=tt.clientHeight;(tt.width!==Math.round(wt*at)||tt.height!==Math.round(X*at))&&(tt.width=Math.round(wt*at),tt.height=Math.round(X*at)),ct.setTransform(at,0,0,at,0,0),ct.clearRect(0,0,wt,X);const Q=(M.snow||0)>(M.rain||0),Rt=Math.min(1,Math.max(M.rain||0,M.snow||0)),qt=Math.round(g.drops.length*Rt),Pt=w*.25;ct.strokeStyle=Q?"rgba(255,255,255,0.8)":`rgba(174,200,255,${.22+.18*P})`,ct.fillStyle="rgba(255,255,255,0.85)",ct.lineWidth=1,ct.beginPath();for(let de=0;de<qt;de++){const me=g.drops[de];me.y+=q*(Q?.08:1.1)*me.s,me.x+=q*Pt*(Q?.3:1),me.y>1&&(me.y-=1,me.x=Math.random()),me.x>1?me.x-=1:me.x<0&&(me.x+=1);const re=me.x*wt+(Q?Math.sin(L/700+de)*6:0),_e=me.y*X;Q?(ct.moveTo(re+1.6,_e),ct.arc(re,_e,1.6*me.s,0,Math.PI*2)):(ct.moveTo(re,_e),ct.lineTo(re-Pt*14,_e-16*me.s))}Q?ct.fill():ct.stroke()};g.raf=requestAnimationFrame(D)}function R(){g&&(cancelAnimationFrame(g.raf),g.cvs.remove(),g=null)}let M={clouds:0},T=0,P=1,z=0,E=6,x=3,w=.15,B=0,k=0,V=0,W=3;const N=e*.62;function H(y){const D=M.rain||0,L=M.snow||0,q=Math.round(h*Math.min(1,Math.max(D,L)));m.setDrawRange(0,q*2);const tt=L>D?1.4:9,ct=L>D?.06:.32;for(let at=0;at<q;at++){const wt=at*3,X=t.x-N+f[wt]*N*2,Q=t.z-N+f[wt+2]*N*2,Rt=X>i.minX&&X<i.maxX&&Q>i.minZ&&Q<i.maxZ,qt=E-(Rt?x:z);f[wt+1]=(f[wt+1]+y*tt/qt)%1;const Pt=f[wt+1],de=L>D?Math.sin(k*1.3+at)*.12:0,me=X+w*Pt*.6+de,re=Q+B*Pt*.6,_e=E-Pt*qt,De=at*6;u[De]=me,u[De+1]=_e,u[De+2]=re,u[De+3]=me-w*ct*.6,u[De+4]=_e+ct,u[De+5]=re-B*ct*.6}m.attributes.position.needsUpdate=!0,_.color.set(L>D?16777215:11454719),_.opacity=(L>D?.85:.38)*(.6+.4*P)}function A(){const y=new $t("#5d6679").lerp(new $t(M.rain||M.storm?"#c9ced8":"#ffffff"),P);d.forEach(D=>{const L=D.userData.rank<Math.round(T*c)?1:0;D.material.opacity=L*(.42+.3*P)*Math.min(1,T*1.6),D.material.color.copy(y),V>0&&D.material.color.lerp(new $t("#ffffff"),V),D.visible=D.material.opacity>.01})}function O(){for(const y of d){const{a:D,r:L,h:q}=y.userData;y.position.set(t.x+Math.cos(D)*L,z+q,t.z+Math.sin(D)*L)}}return{root:r,set(y){M={clouds:0,...y?NM[y.condition]||{}:{}};const D=Number(y?.windBearing),L=Math.min(1.2,(Number(y?.windSpeed)||10)/30);if(Number.isFinite(D)){const q=(D+180)*Math.PI/180;w=Math.sin(q)*L,B=-Math.cos(q)*L}this.refresh(),O(),A()},refresh(){const y=!!(M.rain||M.snow);p.visible=y&&!s(),p.visible&&H(0),y&&s()?b():R()},place(y,D){z=y.elevation,x=z+(y.wallHeight||3)+.05,E=x+3.5,P=D,O(),A(),p.visible&&H(0)},get overcast(){return M.clouds||0},get flash(){return V},get animating(){return p.visible||!!M.storm||Math.abs(T-(M.clouds||0))>.01||V>0},update(y){k+=y;let D=!1;const L=M.clouds||0;if(Math.abs(T-L)>.01?(T+=(L-T)*(1-Math.exp(-y*1.5)),D=!0):T!==L&&(T=L,D=!0),T>0)for(const q of d)q.userData.a+=y*.012;return M.storm&&(W-=y,W<=0&&(V=1,W=4+Math.random()*8)),V>0&&(V=Math.max(0,V-y*3.2),D=!0),T>0&&(O(),A()),p.visible&&(H(y),D=!0),D},dispose(){R(),l.dispose(),m.dispose(),_.dispose(),d.forEach(y=>y.material.dispose()),r.parent?.remove(r)}}}const kM=new URL("media/acs-tv.jpg",document.baseURI).href;class Dl{constructor(){this.color=new $t("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new bv().load(kM,t=>{try{const e=document.createElement("canvas");e.width=e.height=8;const i=e.getContext("2d");i.drawImage(t.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let d=0;d<s.length;d+=4)o+=s[d],r+=s[d+1],a+=s[d+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,cn).multiplyScalar(2.2)}catch{}this.pending=!0,Dl.onReady?.()}),this.texture.colorSpace=cn}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const Qa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Xo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const BM=new Rl(-1,1,1,-1,0,1);class zM extends en{constructor(){super(),this.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Oe([0,2,0,0,2,0],2))}}const HM=new zM;class Il{constructor(t){this._mesh=new oe(HM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,BM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class GM extends Xo{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof hn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=to.clone(t.uniforms),this.material=new hn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Il(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class vf extends Xo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class VM extends Xo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class WM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ie);this._width=i.width,this._height=i.height,e=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new GM(Qa),this.copyPass.material.blending=$i,this.timer=new Pv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}vf!==void 0&&(r instanceof vf?i=!0:r instanceof VM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $M extends Xo{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $t}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const XM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Vo extends Xo{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ie(t.x,t.y):new ie(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(o,r,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Rn(o,r,{type:Fn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new Rn(o,r,{type:Fn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),r=Math.round(r/2)}const a=XM;this.highPassUniforms=to.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ie(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=to.clone(Qa.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader,premultipliedAlpha:!0,blending:sl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new ai,this._fsQuad=new Il(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ie(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Vo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Vo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],l=r+1<t?e[r+1]:0,d=a+l;s.push((r*a+(r+1)*l)/d),o.push(d)}return new hn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}}Vo.BlurDirectionX=new ie(1,0);Vo.BlurDirectionY=new ie(0,1);const Ra={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class qM extends Xo{constructor(){super(),this.isOutputPass=!0,this.uniforms=to.clone(Ra.uniforms),this.material=new n0({name:Ra.name,uniforms:this.uniforms,vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader}),this._fsQuad=new Il(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ke.getTransfer(this._outputColorSpace)===$e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const lr=new Y;function fi(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;lr.copy(t),lr[i]=0,lr.normalize();const d=.5*r/(r+a),c=1-lr.angleTo(n)/l;return Math.sign(lr[e])===1?c*d:a/(r+a)+d+d*(1-c)}class Ou extends Xn{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new Y,d=new Y,c=new Y(t,e,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,_=new Y,p=.5/r;for(let g=0,b=0;g<h.length;g+=3,b+=2)switch(l.fromArray(h,g),d.copy(l),d.x-=Math.sign(d.x)*p,d.y-=Math.sign(d.y)*p,d.z-=Math.sign(d.z)*p,d.normalize(),h[g+0]=c.x*Math.sign(l.x)+d.x*o,h[g+1]=c.y*Math.sign(l.y)+d.y*o,h[g+2]=c.z*Math.sign(l.z)+d.z*o,u[g+0]=d.x,u[g+1]=d.y,u[g+2]=d.z,Math.floor(g/m)){case 0:_.set(1,0,0),f[b+0]=fi(_,d,"z","y",o,i),f[b+1]=1-fi(_,d,"y","z",o,e);break;case 1:_.set(-1,0,0),f[b+0]=1-fi(_,d,"z","y",o,i),f[b+1]=1-fi(_,d,"y","z",o,e);break;case 2:_.set(0,1,0),f[b+0]=1-fi(_,d,"x","z",o,t),f[b+1]=fi(_,d,"z","x",o,i);break;case 3:_.set(0,-1,0),f[b+0]=1-fi(_,d,"x","z",o,t),f[b+1]=1-fi(_,d,"z","x",o,i);break;case 4:_.set(0,0,1),f[b+0]=1-fi(_,d,"x","y",o,t),f[b+1]=1-fi(_,d,"y","x",o,e);break;case 5:_.set(0,0,-1),f[b+0]=fi(_,d,"x","y",o,t),f[b+1]=1-fi(_,d,"y","x",o,e);break}}static fromJSON(t){return new Ou(t.width,t.height,t.depth,t.segments,t.radius)}}const _f=new Map,Fu=new WeakSet,YM=n=>Fu.has(n);function st(n,{rough:t=.85,metal:e=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,t,e,i,s,o].join("|");let a=_f.get(r);return a||(a=new gi({color:n,roughness:t,metalness:e}),i&&(a.emissive=new $t(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),Fu.add(a),_f.set(r,a)),a}function j(n,t,e,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,t,e)/2-.001)),r=o>.002?new Ou(n,t,e,2,o):new Xn(n,t,e);return r.translate(0,t/2,0),new oe(r,i)}function Jt(n,t,e,i,s=28){const o=new En(n,t,e,s);return o.translate(0,e/2,0),new oe(o,i)}function G(n,t=0,e=0,i=0){return n.position.set(t,e,i),n}function Ps(n){let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const xf=2.4;function qo(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new Yi(e);return i.wrapS=i.wrapT=Ir,i.colorSpace=cn,i.anisotropy=8,i}function eo(n,t){const e=new $t(n),i={};return e.getHSL(i),e.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+t))),`#${e.getHexString()}`}function yf(n){return qo(1024,(t,e)=>{const i=Ps(n.length*97+n.charCodeAt(3)),s=16,o=e/s;for(let r=0;r<s;r++){let a=-i()*e*.5;for(;a<e;){const l=e*(.35+i()*.35);t.fillStyle=eo(n,(i()-.5)*.09),t.fillRect(a,r*o,l,o),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*o,1.5,o),t.strokeStyle="rgba(0,0,0,0.05)";for(let d=0;d<3;d++){const c=r*o+i()*o;t.beginPath(),t.moveTo(a,c),t.lineTo(a+l,c+(i()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*o,e,1.5)}})}function Mf(n,t,e){return qo(512,(i,s)=>{const o=Ps(t*31+n.charCodeAt(2)),r=s/t;i.fillStyle=e,i.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)i.fillStyle=eo(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function KM(){return qo(512,(n,t)=>{const e=Ps(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,t,t);const i=12,s=t/6,o=t/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<t+s;l+=s)n.fillStyle=eo("#9b958c",(e()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function ZM(){return qo(512,(n,t)=>{const e=Ps(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,t,t);for(let i=0;i<9e3;i++)n.fillStyle=eo("#5d8a44",(e()-.5)*.18),n.fillRect(e()*t,e()*t,1.5,3)})}function JM(){return qo(512,(n,t)=>{const e=Ps(9091),i=2,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=eo("#ecebe7",(e()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+e()*.18})`,n.lineWidth=.6+e()*1.6;let l=o*s+e()*s,d=r*s;for(n.beginPath(),n.moveTo(l,d);d<(r+1)*s;)l+=(e()-.5)*34,d+=10+e()*18,n.lineTo(l,d);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,t),n.fillRect(0,o*s-.75,t,1.5)})}function jM(){return qo(512,(n,t)=>{const e=Ps(5150),i=4,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=eo("#6b7079",(e()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=eo("#6b7079",(e()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+e()*s,r*s+e()*s,l?3:1,l?1:3)}}})}const bf={marble:JM,carpet:jM,paving:KM,grass:ZM,oak:()=>yf("#c7a47c"),walnut:()=>yf("#94705a"),tile:()=>Mf("#d5dade",4,"#aab0b8"),stone:()=>Mf("#a2a7ae",3,"#7c828b")},Pa=new Map;function QM(n){const t=bf[n]?n:"oak";return Pa.has(t)||(Pa.set(t,new gi({map:bf[t](),roughness:t==="marble"?.28:t==="tile"||t==="stone"?.55:t==="grass"||t==="paving"||t==="carpet"?.95:.75})),Fu.add(Pa.get(t))),Pa.get(t)}function t2(n,t){const e=new Ai(n.w,n.d);e.rotateX(-Math.PI/2),e.translate(n.x+n.w/2,0,n.z+n.d/2);const i=e.attributes.position,s=e.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/xf,i.getZ(r)/xf);const o=new oe(e,QM(t));return o.receiveShadow=!0,o}const Uo=.2,p0=.1,wf=.14,Ro=1e-4,Sf=.15,Ef=.05,e2=.28,cr=n=>Math.round(n*1e3);function n2(n){const t=new Map,e=(a,l)=>{const d=`${a}:${cr(l)}`;return t.has(d)||t.set(d,{axis:a,c:l,edges:[],openings:[]}),t.get(d)};for(const a of n.roomParts)e("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),e("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),e("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),e("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],d=l?`x:${cr(a.from[1])}`:`z:${cr(a.from[0])}`,c=t.get(d);if(!c)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of t.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[cr(c.a),cr(c.b)]))].sort((c,h)=>c-h).map(c=>c/1e3),d=[];for(let c=0;c<l.length-1;c++){const h=(l[c]+l[c+1])/2,u=a.edges.filter(_=>_.a<h&&h<_.b);if(!u.length||u.length>1&&u.every(_=>_.room===u[0].room))continue;const f={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:u.length>1?"interior":"exterior",inside:u[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},m=d[d.length-1];m&&Math.abs(m.b-f.a)<Ro&&m.kind===f.kind&&m.inside===f.inside&&m.opening===f.opening?m.b=f.b:d.push(f)}d.forEach((c,h)=>{c.freeA=!(d[h-1]&&Math.abs(d[h-1].b-c.a)<Ro),c.freeB=!(d[h+1]&&Math.abs(d[h+1].a-c.b)<Ro)}),i.push(...d)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?Uo:p0)/2,r=(a,l)=>i.filter(d=>d.axis!==a.axis&&s(d)&&Math.abs(d.c-l)<Ro&&d.a-Ro<=a.c&&a.c<=d.b+Ro);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function i2(n){const t=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,d,c,h,u,f]of a){const m=u==="h"?d:l;let _=[[u==="h"?l:d,u==="h"?c:h]];for(const p of n){if(!(u==="h"?f<0?Math.abs(p.z+p.d-m)<1e-6:Math.abs(p.z-m)<1e-6:f<0?Math.abs(p.x+p.w-m)<1e-6:Math.abs(p.x-m)<1e-6))continue;const[b,R]=u==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];_=_.flatMap(([M,T])=>[[M,Math.min(T,b)],[Math.max(M,R),T]].filter(([P,z])=>z-P>1e-6))}for(const[p,g]of _)t.push(u==="h"?[p,m,g,m]:[m,p,m,g])}}return t}function s2(n,t=n.levels[0]){const e=new Ie,i=[],s=t.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(w=>w.level===t.id),a=n.openings.filter(w=>w.level===t.id),{minX:l,minZ:d,maxX:c,maxZ:h}=t.bounds;if(t.elevation===0){const w=j(c-l+.7,.3,h-d+.7,st("#141927",{rough:.9}),{r:.12});G(w,(l+c)/2,-.305,(d+h)/2),w.receiveShadow=!0,e.add(w)}else{const w=st("#1d2232",{rough:.9});for(const B of r){const k=j(B.w+Uo,il-.01,B.d+Uo,w,{r:0});G(k,B.x+B.w/2,-il,B.z+B.d/2),k.receiveShadow=!0,e.add(k)}}for(const w of r){const B=t2(w,w.floor);B.userData={kind:"room",id:w.id},i.push(B),e.add(B)}const u=new ai({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:pi}),f=o+.06;for(const w of new Set(r.filter(B=>B.active===!1).map(B=>B.id))){const B=r.filter(k=>k.id===w);for(const k of B){const V=new oe(new Ai(k.w,k.d),u);V.rotation.x=-Math.PI/2,V.position.set(k.x+k.w/2,f+.002,k.z+k.d/2),V.renderOrder=5,e.add(V)}for(const[k,V,W,N]of i2(B)){const H=Math.hypot(W-k,N-V),A=new oe(new Ai(H,f),u);A.position.set((k+W)/2,f/2+.002,(V+N)/2),V===N?A.rotation.y=0:A.rotation.y=Math.PI/2,A.renderOrder=5,e.add(A)}}const m=st(t.wallColor||"#e7e3db",{rough:.95}),_=st("#262b3a",{rough:.8}),p=[m,m,_,m,m,m],g=new ai({colorWrite:!1,depthWrite:!1}),b=new gi({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),R=st("#2c3142",{rough:.6}),M=(w,B,k,V,W,N,H=p,A=e)=>{const O=k-B,y=w.axis==="x"?new Xn(O,W-V,N):new Xn(N,W-V,O),D=new oe(y,H),L=(B+k)/2;return D.position.set(w.axis==="x"?L:w.c,(V+W)/2,w.axis==="x"?w.c:L),D.castShadow=D.receiveShadow=!0,A.add(D),D},T=new Map,P=(w,B)=>{const k=`${w},${B}`;if(!T.has(k)){const V={nx:w,nz:B,tall:new Ie,curb:new Ie,near:null,up:1};e.add(V.tall,V.curb),T.set(k,V)}return T.get(k)},z=r.filter(w=>!w.outdoor);for(const w of n2({roomParts:z,openings:a})){const B=w.kind==="exterior",k=B?Uo:p0,V=w.a-w.extA,W=w.b+w.extB,N=w.opening?.type;let H=e;if(B&&N!=="open"){const O=(y,D)=>{const L=M(w,V,W,y,D,k+.02,g,e);L.receiveShadow=!1};N==="window"?(O(0,w.opening.sill),O(Math.min(w.opening.head,s),s+.05)):O(0,s+.05)}if(B){const O=P(w.axis==="z"?-w.inside:0,w.axis==="x"?-w.inside:0);N!=="door"&&M(w,V,W,0,wf,k,p,O.curb),H=O.tall}if(N==="door"||N==="open")continue;const A=B?s:o;if(N==="window"&&B){const{sill:O,head:y}=w.opening;M(w,V,W,0,O,k,p,H),M(w,V,W,Math.min(y,s),s,k,p,H);const D=M(w,V,W,O,y,.03,b,H);D.castShadow=!1;const L=.05,q=[[V,V+L,O,y],[W-L,W,O,y],[V,W,O,O+L],[V,W,y-L,y]];W-V>1.2&&q.push([(V+W)/2-L/2,(V+W)/2+L/2,O,y]);for(const[tt,ct,at,wt]of q)M(w,tt,ct,at,wt,.07,R,H);continue}N!=="window"&&(M(w,V,W,0,A,k,p,H),!B&&o<s&&(M(w,V,W,o,s,.04,g).receiveShadow=!1))}for(const w of z){const B=new oe(new Xn(w.w+Uo,.06,w.d+Uo),g);B.position.set(w.x+w.w/2,s+.03,w.z+w.d/2),B.castShadow=!0,e.add(B)}const E=wf/s,x=w=>{const B=w.up===0;w.curb.visible=B,w.tall.visible=!B,w.tall.scale.y=E+(1-E)*w.up*w.up*(3-2*w.up)};return{group:e,floors:i,glass:b,view(w,B){for(const k of T.values()){const V=k.nx*w+k.nz*B;k.near===null?(k.near=V>Sf,k.up=k.near?0:1,x(k)):k.near=V>Sf+(k.near?-Ef:Ef)}},update(w){let B=!1,k=!1;for(const V of T.values()){const W=V.near?0:1;if(V.up===W)continue;const N=w/e2;V.up=W>V.up?Math.min(W,V.up+N):Math.max(W,V.up-N),x(V),V.up===W?k=!0:B=!0}return B?"moving":k?"stopped":null}}}const Ts="#a98459",Po="#5a4334",ss="#eceae5",mn="#1b1c21",Lo="#9a9fa8",tn=(...n)=>{const t=new Ie;return t.add(...n.flat().filter(Boolean)),t};function tl(n,t=.75){return`#${new $t(n).multiplyScalar(t).getHexString()}`}function ki(n,t,e,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(G(Jt(o,o*.8,e,i,10),a*(n/2-s),0,l*(t/2-s)));return r}function Tf(n,t,e,i){const s=st(e,{rough:1}),o=st(tl(e,.82),{rough:1}),r=.2,a=n-r*2,l=[...ki(n,t,.1,st(mn,{rough:.5}),.08),G(j(n,.2,t,o,{r:.05}),0,.1,0),G(j(a,.52,.24,o,{r:.09}),0,.3,-t/2+.12)];for(const c of[-1,1])l.push(G(j(r,.36,t,o,{r:.08}),c*(n/2-r/2),.3,0));const d=a/i;for(let c=0;c<i;c++){const h=-a/2+d*(c+.5);l.push(G(j(d-.02,.17,t-.3,s,{r:.06}),h,.3,.1));const u=G(j(d-.04,.36,.16,s,{r:.07}),h,.46,-t/2+.3);u.rotation.x=-.14,l.push(u)}return tn(l)}function La(n=mn){const t=st(n,{rough:.7}),e=G(j(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,tn(...ki(.42,.42,.44,t,.04,.015),G(j(.44,.05,.44,t,{r:.02}),0,.42,0),e)}const Af=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],Cf=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],Rf=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function Da({pose:n="stand",look:t=0,shirt:e,pants:i="#232a3a"}={}){const s=st(e||Af[t%Af.length],{rough:.85}),o=st(i,{rough:.85}),r=st(Cf[t%Cf.length],{rough:.7}),a=st(Rf[t%Rf.length],{rough:.9}),l=st("#141414",{rough:.6}),d=new oe(new zi(.105,18,14),r),c=new oe(new zi(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new Ie;return n==="sit"?(h.add(G(j(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),G(j(.3,.47,.12,o,{r:.04}),0,.02,.36),G(j(.3,.05,.22,l,{r:.02}),0,0,.42),G(j(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),G(j(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),G(j(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),G(j(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),G(j(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),G(j(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),d.position.set(0,.49+.8,-.05)):(h.add(G(j(.13,.82,.15,o,{r:.05}),-.085,.03,0),G(j(.13,.82,.15,o,{r:.05}),.085,.03,0),G(j(.14,.05,.26,l,{r:.02}),-.085,0,.04),G(j(.14,.05,.26,l,{r:.02}),.085,0,.04),G(j(.4,.6,.23,s,{r:.08}),0,.82,0),G(j(.085,.58,.1,s,{r:.04}),-.245,.84,0),G(j(.085,.58,.1,s,{r:.04}),.245,.84,0),G(j(.08,.08,.08,r,{r:.03}),0,1.4,0)),d.position.set(0,1.56,0)),c.position.copy(d.position).add(new Y(0,.012,-.012)),h.add(d,c),h}function o2(n){return[G(j(n,.04,.65,st(Ts,{rough:.55}),{r:.012}),0,.72,0),...ki(n,.65,.72,st(mn),.06,.02),G(j(.56,.34,.025,st(mn,{rough:.3}),{r:.008}),0,.86,-.18),G(j(.2,.1,.12,st(mn),{r:.008}),0,.76,-.18)]}function zs(n,t,e,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(G(j(.008,t,.006,o,{r:0}),-n/2+n/s*a,e,i));return r}const m0={rug({size:n=[2,1.4],color:t="#3b4a66"}){const e=tn(G(j(n[0],.016,n[1],st(t,{rough:1}),{r:.006}),0,0,0),G(j(n[0]-.24,.018,n[1]-.24,st(tl(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:n=2.2,color:t="#8b93a7"}){const e=Tf(n,.95,t,n>2?3:2),i=G(j(.36,.36,.12,st("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),e.add(i),e},armchair({color:n="#c28a5a"}){return Tf(.92,.88,n,1)},coffeeTable({width:n=1.1}){const t=st(Ts,{rough:.6});return tn(G(j(n,.04,.58,t,{r:.015}),0,.36,0),G(j(n-.16,.02,.44,st(mn,{rough:.5}),{r:.008}),0,.14,0),...ki(n,.58,.36,st(mn,{rough:.5}),.07,.015),G(j(.24,.035,.17,st("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),G(Jt(.05,.04,.09,st(ss,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const t=n*.84,e=t*.5625,i=new gi({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return tn(G(j(n,.36,.4,st(Po,{rough:.6}),{r:.015}),0,.1,0),...ki(n,.4,.1,st(mn),.08,.015),...zs(n,.3,.13,.2,3,st(mn)),G(j(t+.03,e+.03,.035,st(mn,{rough:.4}),{r:.008}),0,.72,-.15),G(j(t-.02,e-.02,.01,i,{r:0}),0,.745,-.129),G(j(.5,.07,.09,st("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return tn(G(j(n,.36,.4,st(Po,{rough:.6}),{r:.015}),0,.1,0),...ki(n,.4,.1,st(mn),.08,.015),...zs(n,.3,.13,.2,3,st(mn)))},sideboard({width:n=1.6}){return tn(...ki(n,.42,.16,st(mn),.07,.015),G(j(n,.6,.42,st(Ts,{rough:.6}),{r:.015}),0,.16,0),...zs(n,.54,.19,.21,4,st(Po)),G(Jt(.07,.05,.26,st("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),G(j(.3,.05,.2,st("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:t=6}){const i=st("#b48d63",{rough:.55}),s=tn(G(j(n,.05,.95,i,{r:.02}),0,.71,0),...ki(n,.95,.71,st(mn,{rough:.5}),.1,.028),G(Jt(.16,.1,.07,st(ss,{rough:.4})),0,.76,0)),o=Math.ceil(t/2);for(let r=0;r<t;r++){const a=r<o?1:-1,l=r<o?r:r-o,d=r<o?o:t-o,c=La("#2b2e37");c.position.set(-n/2+n/d*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:t=3}){const e=tn(G(j(n-.12,.88,.62,st("#39424f",{rough:.7}),{r:.015}),0,0,-.04),G(j(n,.05,.86,st("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<t;i++){const s=-n/2+n/t*(i+.5);e.add(tn(G(Jt(.16,.16,.012,st(mn,{rough:.4})),s,0,.62),G(Jt(.015,.015,.64,st(Lo,{rough:.3,metal:.8}),10),s,0,.62),G(Jt(.17,.15,.05,st("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:n=3,upper:t=!0}){const e=st("#e4e1da",{rough:.6}),i=st("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=tn(G(j(n,.86,.6,e,{r:.008}),0,0,0),...zs(n,.78,.06,.3,s,i),G(j(n+.02,.04,.63,st("#33363d",{rough:.35}),{r:.008}),0,.86,.005),G(j(.58,.012,.5,st("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),G(j(.5,.012,.38,st(Lo,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),G(Jt(.015,.015,.24,st(Lo,{rough:.25,metal:.9}),10),n/4,.9,-.22));return t&&o.add(G(j(n,.72,.35,e,{r:.008}),0,1.48,-.125),...zs(n,.66,1.51,.05,s,i),G(j(.7,.1,.42,st("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=st("#c5c9d0",{rough:.35,metal:.5});return tn(G(j(.7,1.92,.68,n,{r:.025}),0,0,0),G(j(.66,.008,.005,st("#7c8088"),{r:0}),0,1.25,.34),G(j(.02,.5,.03,st("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),G(j(.02,.4,.03,st("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:t="#7f8fb5"}){const i=st("#f1efea",{rough:1}),s=tn(G(j(n+.1,.26,2.1+.04,st(Po,{rough:.7}),{r:.03}),0,.04,0),G(j(n+.16,1.02,.1,st(tl(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),G(j(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),G(j(n+.05,.13,2.1*.63,st(t,{rough:1}),{r:.06}),0,.4,2.1*.17),G(j(n+.06,.05,.3,st(tl(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=G(j(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return tn(G(j(.46,.44,.4,st(Ts,{rough:.6}),{r:.015}),0,.06,0),...ki(.46,.4,.06,st(mn),.06,.014),G(j(.4,.006,.005,st(Po),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const t=tn(...ki(n,.45,.1,st(mn),.06,.015),G(j(n,.74,.45,st(ss,{rough:.6}),{r:.015}),0,.1,0),G(Jt(.09,.07,.18,st("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let e=1;e<3;e++)t.add(G(j(n-.06,.006,.005,st("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:n=1.2}){const t=Ps(Math.round(n*1e3)),e=[st("#3f7d52",{rough:.9}),st("#4f9462",{rough:.9}),st("#35694a",{rough:.9})],i=tn(G(Jt(.17,.12,.3,st("#d7d0c4",{rough:.8})),0,0,0),G(Jt(.15,.15,.02,st("#3a2c22",{rough:1})),0,.285,0),G(Jt(.015,.02,n*.55,st("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),d=t()*Math.PI*2,c=new oe(new Lu(.13+t()*.1,1),e[o%3]);c.position.set(Math.cos(d)*l*t(),a,Math.sin(d)*l*t()),c.scale.y=.75+t()*.3,i.add(c)}return i},vanity({width:n=1}){const t=new gi({color:"#b9c7dc",roughness:.12,metalness:.9});return tn(G(j(n,.62,.48,st(Ts,{rough:.6}),{r:.012}),0,.2,0),...zs(n,.56,.23,.24,2,st(Po)),G(j(n+.03,.04,.5,st(ss,{rough:.25}),{r:.012}),0,.82,0),G(Jt(.19,.15,.1,st(ss,{rough:.2})),0,.86,.02),G(Jt(.012,.012,.2,st(Lo,{rough:.2,metal:.9}),10),0,.86,-.18),G(j(n*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return tn(G(j(1.7,.56,.78,st(ss,{rough:.25}),{r:.1}),0,0,0),G(j(1.5,.02,.58,st("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),G(Jt(.014,.014,.2,st(Lo,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=st(ss,{rough:.25}),t=G(Jt(.19,.13,.4,n),0,0,.1);t.scale.z=1.25;const e=G(Jt(.2,.2,.03,n),0,.4,.1);return e.scale.z=1.25,tn(G(j(.38,.78,.17,n,{r:.03}),0,0,-.24),t,e)},desk({width:n=1.4,staff:t=!1,look:e=0}){const i=La("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...o2(n),i];if(t){const o=Da({pose:"sit",look:e});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return tn(...s)},person({pose:n="stand",look:t=0,shirt:e,pants:i}){return n!=="sit"?Da({pose:n,look:t,shirt:e,pants:i}):tn(La("#2b2e37"),Da({pose:n,look:t,shirt:e,pants:i}))},wardrobe({width:n=1.6,height:t=2.1}){return tn(G(j(n,t,.6,st(ss,{rough:.6}),{r:.015}),0,0,0),...zs(n,t-.08,.04,.3,Math.max(2,Math.round(n/.55)),st("#b9b6ae")))},bookshelf({width:n=1,height:t=1.8}){const e=Ps(Math.round(n*100+t*7)),i=st(Ts,{rough:.6}),s=tn(G(j(n,t,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(G(j(.03,t,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(t-.03)*(a/o);if(s.add(G(j(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let d=-n/2+.06;for(;d<n/2-.12;){const c=.03+e()*.04,h=.2+e()*.1;s.add(G(j(c,h,.2,st(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),d+c/2,l+.03,0)),d+=c+.004,e()<.12&&(d+=.12)}}return s},counter({width:n=2.4,depth:t=1.6,staff:e=!1,look:i=1}){const s=st(ss,{rough:.45}),o=st(Ts,{rough:.5}),r=t/2,a=La("#2b2e37");return a.position.z=r-1,tn(G(j(n,1.08,.1,s,{r:.02}),0,0,r-.05),G(j(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),G(j(.1,1.08,t,s,{r:.02}),-n/2+.05,0,0),G(j(.1,1.08,t,s,{r:.02}),n/2-.05,0,0),G(j(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),G(j(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),G(j(.5,.32,.025,st(mn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...e?[G(Da({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:t=.9,height:e=1.78}){const i=t/2,s=st("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return tn(G(j(n,e-.09,t,st("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),G(j(n*.62,e*.17,.02,s,{r:.005}),0,e*.58,i+.012),G(j(n*.7,.04,.16,st(Lo,{rough:.35,metal:.6}),{r:.01}),0,e*.47,i+.07),G(j(n+.016,.09,t+.016,st("#1f4e9c",{rough:.4}),{r:.02}),0,e-.09,0))},stairs({width:n=1,depth:t=2.8,height:e=2.9}){const i=Math.max(3,Math.round(e/.18)),s=e/i,o=t/i,r=st("#d9d4cb",{rough:.9}),a=st(Ts,{rough:.6}),l=new Ie;for(let f=0;f<i;f++){const m=t/2-o*(f+.5);l.add(G(j(n,s*f+s-.03,o,r,{r:0}),0,0,m)),l.add(G(j(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,m))}const d=st(mn,{rough:.5}),c=Math.atan2(e,t),h=Math.hypot(e,t),u=G(j(.04,.04,h,d,{r:.015}),n/2-.03,e/2+.9,0);u.rotation.x=c,l.add(u);for(const f of[.1,.5,.9])l.add(G(j(.025,.9,.025,d,{r:0}),n/2-.03,e*f,t/2-t*f));return l}},fl=Object.keys(m0);function r2(n){const t=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"tvStand":return[t||1.5,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,n.depth||2.8];case"counter":return[t||2.4,n.depth||1.6];case"atm":return[t||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function a2(n){const t=new Ie;for(const e of n){const i=m0[e.type];if(!i||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}const s=i(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=ms.degToRad(e.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),t.add(s)}return t}const yc=n=>n==null?[]:Array.isArray(n)?n:[n],Mc=n=>n.split(".")[1]||"",l2=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),c2={s:1,sec:1,min:60,h:3600};function Pf(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const t=n.split(":").map(Number);return t.some(e=>!Number.isFinite(e))?null:t.length===3?t[0]*3600+t[1]*60+t[2]:t.length===2?t[0]*3600+t[1]*60:t[0]}if(typeof n=="object"){const t=e=>Number(n[e])||0;return t("days")*86400+t("hours")*3600+t("minutes")*60+t("seconds")+t("milliseconds")/1e3}return null}async function d2(n){const t=Be(),e=new Map;if(!t?.states)return e;const i=t.states,s=t.entities||{},o=new Map;for(const[p,g]of Object.entries(s))g?.device_id&&o.set(g.device_id,[...o.get(g.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,d=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(d.map(p=>t.callWS?.({type:"automation/config",entity_id:p}).then(g=>[p,g?.config],()=>[p,null])));let h=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await t.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,m=p=>yc(p).map(f).filter(Boolean),_=(p,g)=>{const b=p.action??p.service;return typeof b=="string"&&/\.turn_off$/.test(b)?[...m(p.target?.entity_id),...m(p.entity_id),...m(p.data?.entity_id)].includes(g):p.type==="turn_off"&&f(p.entity_id)===g};for(const[p,g]of c){if(!g)continue;const b=yc(g.actions??g.action).filter(R=>R&&R.enabled!==!1);for(const R of yc(g.triggers??g.trigger)){if(!R||R.enabled===!1)continue;const M=R.trigger??R.platform;if(M==="state"&&String(R.to)==="on"||M==="device"&&R.type==="turned_on")for(const P of m(R.entity_id)){const z=b.findIndex(w=>_(w,P));if(z<0)continue;const E=Pf(R.for);let x=null;if(E)x={mode:"for",delay:E};else{const w=b.slice(0,z).filter(B=>B.delay!=null).reduce((B,k)=>B+(Pf(k.delay)??NaN),0);w>0&&(x={mode:"delay",delay:w})}x&&l.set(P,[...l.get(P)||[],{...x,automation:p,name:i[p]?.attributes?.friendly_name||g.alias||p}])}}}for(const p of n.lights){const g=p.link?.service==="homeassistant"?p.link.id:null;if(!g)continue;const b=r(g),R=Mc(g),M=(w,B)=>b.find(k=>a(k)===w)||(i[B]?B:null),T={entity:g,autos:l.get(g)||[]},P=M("auto_off_at",`sensor.${R}_auto_off_at`);P&&(T.tplink={at:P,enabled:M("auto_off_enabled",`switch.${R}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${R}_turn_off_in`)});const z=b.filter(w=>w.startsWith("number.")&&/timer|countdown/i.test(`${w} ${s[w]?.name||""}`)),E=(w,B)=>{let k=0;for(;k<w.length&&w[k]===B[k];)k++;return k},x=z.sort((w,B)=>E(Mc(B),R)-E(Mc(w),R))[0];x&&(T.countdown=x),(T.tplink||T.countdown||T.autos.length)&&e.set(p.id,T)}return e}function u2(n,t,e=Date.now(),i=new Map){const s=t[n.entity];if(!l2(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||t[n.tplink.enabled]?.state==="on")){const l=Date.parse(t[n.tplink.at]?.state),d=Number(t[n.tplink.minutes]?.state);l>e&&o.push({ends:l,total:Number.isFinite(d)&&d>0?d*60:0,how:"Auto-off"})}if(n.countdown){const l=t[n.countdown],d=Number(l?.state)*(c2[l?.attributes?.unit_of_measurement]||1);if(d>0){const c=Date.parse(l.last_updated)+d*1e3,h=i.get(n.countdown),u=h&&h.since===s.last_changed?Math.max(h.total,d):d;i.set(n.countdown,{since:s.last_changed,total:u}),c>e&&o.push({ends:c,total:u,how:"Timer"})}}for(const l of n.autos){const d=t[l.automation];if(!d||d.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(d.attributes?.current>0){const h=Date.parse(d.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(c=h+l.delay*1e3)}c>e&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,d)=>l.ends-d.ends)[0],a=(r.ends-e)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function g0(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function h2(n){n=Math.max(0,Math.ceil(n));const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return t?`${t}:${s(e)}:${s(i)}`:`${e}:${s(i)}`}function bc(n){const t=Math.floor(n/3600),e=Math.round(n%3600/60);return[t?`${t} h`:"",e?`${e} min`:""].filter(Boolean).join(" ")||"0 min"}function f2(n,{sources:t,tick:e},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await d2(n)}catch{s=new Map}r||t?.(s)};a();const l=setInterval(a,600*1e3),d=setInterval(()=>{const c=Be()?.states;if(!c||!s.size)return;const h=new Map;for(const[u,f]of s){const m=u2(f,c,Date.now(),o);m&&h.set(u,m)}e?.(h)},i);return()=>{r=!0,clearInterval(d),clearInterval(l)}}const Ia=128,p2=.024;function m2(){const n=document.createElement("canvas");n.width=n.height=Ia;const t=n.getContext("2d"),e=new Yi(n);e.colorSpace=cn;const i=new kr(new Ho({map:e,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(p2),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=g0(r.left),d=r.left<60,c=`${l}|${Math.round(a*240)}|${d}`;if(c===s)return!1;s=c;const h=Ia/2;return t.clearRect(0,0,Ia,Ia),t.beginPath(),t.arc(h,h,60,0,Math.PI*2),t.fillStyle="rgba(12, 16, 24, 0.82)",t.fill(),t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(h,h,50,0,Math.PI*2),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke(),t.beginPath(),t.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),t.strokeStyle=d?"#ff8a5c":"#ffc24d",t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,t.fillText(l,h,h-6),t.font="600 17px system-ui, sans-serif",t.globalAlpha=.7,t.fillText("off in",h,h+24),t.globalAlpha=1,e.needsUpdate=!0,!0}return{sprite:i,set:o}}const v0=1200,zr=n=>n==null?"none":n<800?"good":n<1200?"fair":n<2e3?"poor":"bad",Lf={none:"#8d96a8",good:"#3ccf7a",fair:"#f3c13a",poor:"#ff8a2a",bad:"#ff3b3b"},dr=[[2200,new $t("#ff9438")],[3e3,new $t("#ffbd7a")],[4200,new $t("#ffe2c2")],[6500,new $t("#dfe9ff")]];function g2(n,t=new $t){const e=Math.min(6500,Math.max(2200,n));for(let i=0;i<dr.length-1;i++){const[s,o]=dr[i],[r,a]=dr[i+1];if(e<=r)return t.copy(o).lerp(a,(e-s)/(r-s))}return t.copy(dr[dr.length-1][1])}function el(n,t=new $t){return n.color?t.set(n.color):g2(n.temp,t)}const os="#23262e";function Ae(){return new gi({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Do(n,t){const e=new s0(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=n,e.userData.canShadow=!0,e}function ln(n,t,{shadow:e=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new Cl(16777215,0,i,2);return r.position.set(s,t,o),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const v2={ceiling(n,t){const e=n.y??t-.14;return{parts:[G(Jt(.012,.012,t-e-.05,st(os),8),0,e+.05,0)],glow:[G(Jt(.27,.27,.055,Ae(),40),0,e,0)],lights:[Do(n.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(n,t){const e=n.y??1.8,i=new oe(new zi(.17,32,20),Ae());return i.position.set(0,e,0),{parts:[G(Jt(.006,.006,t-e-.15,st(os),6),0,e+.15,0),G(Jt(.04,.05,.05,st(os,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[i],lights:[Do(n.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(n,t){const e=n.y??t-.16,i=[-.32,0,.32].map(s=>G(Jt(.055,.045,.1,Ae(),20),s,e-.05,0));return{parts:[G(j(.95,.03,.05,st(os,{rough:.5}),{r:.01}),0,e+.05,0)],glow:i,lights:[Do(n.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(n){const t=Jt(.14,.19,.3,Ae(),32);return{parts:[G(Jt(.15,.16,.025,st(os,{rough:.4,metal:.5})),0,0,0),G(Jt(.011,.011,1.3,st(os,{rough:.4,metal:.5}),8),0,.02,0)],glow:[G(t,0,1.28,0)],lights:[ln(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const t=n.y??.5;return{parts:[G(Jt(.065,.075,.02,st(os,{rough:.4,metal:.5})),0,t,0),G(Jt(.01,.01,.18,st(os,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[G(Jt(.085,.125,.17,Ae(),28),0,t+.18,0)],lights:[ln(n.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},strip(n){const t=n.y??1,e=n.length??1,i=Math.max(1,Math.round(e/1)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(ln((n.intensity??1.6)/i,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[G(j(e,.022,.022,Ae(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}},chandelier(n,t){const e=n.y??t-.75,i=st("#c9a25a",{rough:.28,metal:.85}),s=Ae(),o=[G(Jt(.008,.008,t-e-.12,i,8),0,e+.12,0),G(Jt(.07,.03,.06,i,20),0,t-.06,0),G(new oe(new zi(.075,24,16),i),0,e+.05,0),G(Jt(.02,.05,.12,i,16),0,e-.1,0)],r=new oe(new Mi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(G(r,0,e-.02,0));const a=[],l=6;for(let d=0;d<l;d++){const c=d/l*Math.PI*2,h=Math.cos(c)*.4,u=Math.sin(c)*.4,f=j(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-c,o.push(G(f,0,e+.03,0)),o.push(G(Jt(.028,.02,.05,i,14),h,e+.03,u));const m=new oe(new zi(.038,16,12),s);m.scale.y=1.35,a.push(G(m,h,e+.12,u))}for(let d=0;d<12;d++){const c=(d+.5)/12*Math.PI*2,h=new oe(new Du(.022),s);h.scale.y=1.8,a.push(G(h,Math.cos(c)*.4,e-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[ln(n.intensity??9,e+.05)],hit:[1,.9,1,e]}},sconce(n){const t=n.y??1.8,e=st("#b8925a",{rough:.35,metal:.75});return{parts:[G(j(.07,.16,.02,e,{r:.006}),0,t-.08,.11),G(j(.03,.025,.07,e,{r:.004}),0,t-.012,.14)],glow:[G(Jt(.05,.05,.2,Ae(),24),0,t-.1,.2)],lights:[ln(n.intensity??1.6,t+.14,{shadow:!1,distance:2.6,z:.2}),ln(n.intensity??1.6,t-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,t]}},mirror(n){const t=n.y??1.95,e=n.length??.8,i=Math.max(1,Math.round(e/.8)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(ln((n.intensity??2.2)/i,t-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[G(j(e,.045,.04,st("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,t-.0225,.12)],glow:[G(j(e-.02,.014,.012,Ae(),{r:.004}),0,t-.04,.142)],lights:s,hit:[e+.2,.3,.4,t]}},track(n,t){const e=n.y??t-.03,i=n.length??2,s=st("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[G(j(i,.035,.045,s,{r:.006}),0,e-.035,0)],a=[];for(let c=0;c<o;c++){const h=-i/2+i/o*(c+.5);r.push(G(Jt(.008,.008,.05,s,8),h,e-.085,0)),r.push(G(Jt(.035,.04,.12,s,18),h,e-.2,0)),a.push(G(Jt(.03,.03,.006,Ae(),18),h,e-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),d=[];for(let c=0;c<l;c++){const h=-i/2+i/l*(c+.5),u=Do((n.intensity??18)/l,e-.22);u.position.x=h,u.target.position.x=h,c>0&&(u.castShadow=!1,u.userData.canShadow=!1),d.push(u)}return{parts:r,glow:a,lights:d,hit:[i+.2,.4,.4,e-.15]}},linear(n,t){const e=n.y??t-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(ln((n.intensity??4)/s,e-.18,{shadow:!1,distance:4,x:a}))}return{parts:[G(j(i,.02,.07,st("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,e-.02,0)],glow:[G(j(i-.02,.008,.05,Ae(),{r:.002}),0,e-.026,0)],lights:o,hit:[i+.2,.35,.4,e-.1]}},cove(n,t){const e=n.y??t-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(ln((n.intensity??2)/s,e+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[G(j(i,.1,.035,st("#ece9e2",{rough:.9}),{r:.004}),0,e,.05),G(j(i,.02,.16,st("#ece9e2",{rough:.9}),{r:.004}),0,e,-.03)],glow:[G(j(i-.04,.012,.012,Ae(),{r:.003}),0,e+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,e]}},garden(n){const t=n.y??0,e=st("#2b2e33",{rough:.55,metal:.35});return{parts:[G(Jt(.05,.06,.5,e,20),0,t,0),G(Jt(.075,.075,.025,e,24),0,t+.58,0)],glow:[G(Jt(.052,.052,.08,Ae(),20),0,t+.5,0)],lights:[ln(n.intensity??1.4,t+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,t+.3]}},downlight(n,t){const e=n.y??t-.01;return{parts:[G(Jt(.065,.065,.012,st("#e9e9ea",{rough:.4}),28),0,e-.012,0)],glow:[G(Jt(.047,.047,.006,Ae(),24),0,e-.017,0)],lights:[Do(n.intensity??8,e-.03)],hit:[.35,.3,.35,e-.08]}},pictureLight(n){const t=n.y??2,e=n.length??.6,i=st("#b8925a",{rough:.3,metal:.8}),s=j(.02,.02,.14,i,{r:.006});return{parts:[G(j(.06,.08,.015,i,{r:.006}),0,t-.04,.11),G(s,0,t-.01,.18),G(j(e,.03,.06,i,{r:.012}),0,t-.015,.26)],glow:[G(j(e-.04,.006,.03,Ae(),{r:.002}),0,t-.021,.255)],lights:[ln(n.intensity??1.1,t-.15,{shadow:!1,distance:1.8,z:.2})],hit:[e+.2,.3,.4,t]}},stepLight(n){const t=n.y??.3;return{parts:[G(j(.12,.07,.015,st("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,t-.035,.11)],glow:[G(j(.09,.012,.01,Ae(),{r:.003}),0,t-.026,.118)],lights:[ln(n.intensity??.6,t-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,t]}},uplight(n){const t=n.y??0;return{parts:[G(Jt(.075,.075,.012,st("#8d9299",{rough:.35,metal:.8}),28),0,t,0)],glow:[G(Jt(.055,.055,.014,Ae(),24),0,t+.001,0)],lights:[ln(n.intensity??1.4,t+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,t+.1]}},lantern(n){const t=n.y??2.1,e=st("#1f2125",{rough:.5,metal:.4}),i=Jt(.01,.13,.08,e,4);return i.rotation.y=Math.PI/4,{parts:[G(j(.06,.16,.02,e,{r:.006}),0,t-.08,.11),G(j(.03,.03,.1,e,{r:.006}),0,t+.02,.16),G(j(.17,.02,.17,e,{r:.004}),0,t-.3,.27),G(i,0,t-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>G(j(.015,.26,.015,e,{r:0}),s*.078,t-.28,.27+o*.078))],glow:[G(j(.13,.22,.13,Ae(),{r:.01}),0,t-.27,.27)],lights:[ln(n.intensity??1.8,t-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,t-.15]}},cluster(n,t){const e=n.y??t-.9,i=st("#1d1f24",{rough:.5}),s=[G(Jt(.12,.12,.025,i,28),0,t-.025,0)],o=[],r=Ae(),a=[0,.18,.08,.26,.12];return a.forEach((l,d)=>{const c=d/a.length*Math.PI*2,h=d===0?0:.17,u=Math.cos(c)*h,f=Math.sin(c)*h,m=e+.15-l;s.push(G(Jt(.004,.004,t-m-.07,i,6),u,m+.07,f)),o.push(G(new oe(new zi(.075,24,16),r),u,m,f))}),{parts:s,glow:o,lights:[ln(n.intensity??7,e)],hit:[.7,.8,.7,e]}},ring(n,t){const e=n.y??t-.8,i=(n.length??.8)/2,s=new oe(new Mi(i,.022,12,96),Ae());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(G(Jt(.003,.003,t-e,st("#1d1f24"),6),Math.cos(a)*i,e,Math.sin(a)*i))}return{parts:o,glow:[G(s,0,e,0)],lights:[ln(n.intensity??7,e-.05)],hit:[i*2+.2,.4,i*2+.2,e]}},flood(n){const t=n.y??2.6,e=st("#2a2c30",{rough:.45,metal:.5}),i=new Ie;i.add(G(j(.24,.17,.07,e,{r:.012}),0,-.085,0)),i.add(G(j(.2,.13,.01,Ae(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,t-.05,.24);const s=i.children[1],o=Do(n.intensity??14,t-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[G(j(.05,.05,.14,e,{r:.008}),0,t-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,t-.1]}},evCharger(n){const t=n.y??1.2,e=st("#eceef0",{rough:.35}),i=st("#18191d",{rough:.6}),s=new oe(new Mi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new oe(new Mi(.045,.008,8,40),Ae());return{parts:[G(j(.24,.36,.1,e,{r:.03}),0,t-.18,.16),G(j(.19,.3,.004,i,{r:.02}),0,t-.15,.211),G(s,.17,t-.06,.16),G(j(.05,.09,.05,i,{r:.012}),.17,t-.24,.17)],glow:[G(o,0,t+.02,.215)],lights:[ln(.25,t,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,t-.05]}},car(n){if(n.body==="suv")return y2(n);const t=st(n.paint||"#d6d9dc",{rough:.25,metal:.55}),e=st("#1b2633",{rough:.08,metal:.4}),i=st("#141518",{rough:.8}),s=st("#b9bdc3",{rough:.3,metal:.85}),o=[G(j(1.86,.5,4.6,t,{r:.16}),0,.2,0),G(j(1.62,.5,2.5,e,{r:.22}),0,.64,-.25),G(j(1.5,.06,2,t,{r:.03}),0,1.11,-.3),G(j(1.7,.05,1.2,t,{r:.03}),0,.68,1.55),G(j(1.66,.12,.04,st("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),G(j(1.66,.06,.04,st("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const d of[-1,1]){const c=Jt(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(G(c,l*.82,.34,d*1.45));const h=Jt(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(G(h,l*.95,.34,d*1.45))}o.push(G(j(.08,.06,.2,t,{r:.02}),l*.95,.78,.55))}const r=j(.02,.09,.14,Ae(),{r:.01}),a=j(1.2,.015,.02,Ae(),{r:.006});return{parts:o,glow:[G(r,-.935,.66,-1.5),G(a,0,.74,.7)],lights:[ln(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,t){const e=n.length??2.4,i=n.y??t-.08,s=st(n.color||"#d8cbb8",{rough:.95}),o=Jt(.014,.014,e+.2,st("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(e+.2)/2,0),o.rotation.z=Math.PI/2;const r=d=>{const c=new Ie,h=8,u=e/2/h;for(let f=0;f<h;f++){const m=(f+.5)*u*-d;c.add(G(j(u*1.08,i-.04,.025,s,{r:.008}),m,.02,.2+(f%2?.025:-.005)))}return c.position.x=d*e/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[G(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:d=>{const c=1-.82*d;a.scale.x=c,l.scale.x=c},hit:[e,i,.5,i/2]}},shutter(n){const t=n.length??1.4,e=n.y??2.25,i=n.drop??1.4,s=st("#e6e4df",{rough:.5}),o=st("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new Ie;l.userData.anim=!0;const d=[];for(let h=0;h<a;h++){const u=G(j(t,r-.008,.02,o,{r:.006}),0,e-.18-(h+1)*r,.2);d.push(u),l.add(u)}const c=G(j(t,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[G(j(t+.08,.18,.22,s,{r:.02}),0,e-.18,.21),G(j(.03,i,.04,s,{r:.006}),-t/2-.015,e-.18-i,.2),G(j(.03,i,.04,s,{r:.006}),t/2+.015,e-.18-i,.2),l],glow:[],lights:[],cover:h=>{const u=Math.round(a*(1-h));d.forEach((f,m)=>{f.visible=m<u}),c.position.y=e-.18-u*r-.035},hit:[t+.2,i+.2,.5,e-i/2]}},switch(n){const t=n.y??1.2;return{parts:[G(j(.085,.125,.012,st("#ecebe6",{rough:.5}),{r:.006}),0,t-.0625,.11)],glow:[G(j(.032,.062,.014,Ae(),{r:.004}),0,t-.031,.12)],lights:[],hit:[.32,.34,.32,t]}},outlet(n){const t=n.y??.3,e=st("#3a3d44",{rough:.6});return{parts:[G(j(.075,.12,.012,st("#ecebe6",{rough:.5}),{r:.006}),0,t-.06,.11),G(j(.03,.028,.004,e,{r:.003}),0,t+.014,.118),G(j(.03,.028,.004,e,{r:.003}),0,t-.042,.118)],glow:[G(j(.012,.012,.006,Ae(),{r:.002}),.026,t+.042,.12)],lights:[],hit:[.3,.32,.3,t]}},ceilingFan(n,t){const e=n.y??t-.42,i=st("#9aa0a8",{rough:.35,metal:.7}),s=new Ie;for(let o=0;o<4;o++){const r=G(j(.62,.012,.13,st("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ie;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=e+.08,{parts:[G(Jt(.012,.012,t-e-.12,i,8),0,e+.12,0),G(Jt(.11,.13,.1,i,24),0,e+.04,0),s],glow:n.hasLight===!1?[]:[G(new oe(new zi(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Ae()),0,e+.04,0)],lights:n.hasLight===!1?[]:[ln(n.intensity??6,e-.1)],spin:s,hit:[1.2,.5,1.2,e+.05]}},floorFan(n){const t=n.y??0,e=t+.2,i=.16,s=st("#1c1e22",{rough:.55}),o=st("#2c3036",{rough:.45,metal:.3}),r=(_,p,g,b,R)=>{const M=new oe(_,p);return M.position.set(g,b,R),M},a=(_,p,g,b=o)=>r(new Mi(_,p,6,48),b,0,e,g),l=r(new En(i,i,.11,48,1,!0),s,0,e,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=pi;const d=_=>Array.from({length:8},(p,g)=>{const b=r(new En(.0025,.0025,i*2-.01,4),o,0,e,_);return b.rotation.z=g*Math.PI/8,b}),c=r(new En(.065,.075,.07,28),s,0,e,-.085);c.rotation.x=Math.PI/2;const h=r(new En(.035,.035,.008,24),st("#3a3e46",{rough:.4,metal:.4}),0,e,.06);h.rotation.x=Math.PI/2;const u=new Ie;for(let _=0;_<3;_++){const p=new Ie;p.add(G(j(.12,.075,.006,st("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=_*Math.PI*2/3,u.add(p)}u.position.set(0,e,.012);const f=_=>G(j(.022,e-t+.01,.035,s,{r:.008}),_,t+.02,0),m=_=>{const p=r(new En(.026,.026,.02,20),o,_,e,0);return p.rotation.z=Math.PI/2,p};return{parts:[G(j(.38,.035,.2,s,{r:.016}),0,t,-.01),G(Jt(.022,.022,.014,o,20),.12,t+.035,.05),f(-i-.014),f(i+.014),m(-i-.03),m(i+.03),l,c,h,u,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...d(.055),a(i,.008,-.055),a(.11,.003,-.055),...d(-.055)],glow:[],lights:[],spin:u,spinAxis:"z",hit:[.45,.45,.35,e]}},fan(n){const t=st(os,{rough:.5,metal:.3}),e=new Ie;for(let i=0;i<3;i++){const s=new Ie;s.add(G(j(.16,.06,.01,st("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,e.add(s)}return e.position.set(0,1.05,.08),{parts:[G(Jt(.16,.18,.03,t,24),0,0,0),G(Jt(.015,.015,.97,t,8),0,.03,0),G(Jt(.07,.07,.12,t,20),0,1,0),G(new oe(new Mi(.2,.008,6,40),t),0,1.05,.09),e],glow:[G(j(.02,.02,.01,Ae()),0,.98,.07)],lights:[],spin:e,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const t=n.y??.95,e=n.length??1.25,i=new gi({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new Dl;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[G(j(e+.03,e*.58,.04,st("#15171c",{rough:.4}),{r:.01}),0,t-e*.29,0),...n.surface?[G(j(.3,.02,.18,st("#15171c",{rough:.4}),{r:.006}),0,t-e*.29-.03,.02),G(j(.06,.03,.03,st("#15171c",{rough:.4})),0,t-e*.29-.03,0)]:[]],glow:[G(j(e,e*.55,.01,i,{r:.004}),0,t-e*.275,.022)],glowScale:s?.42:.3,lights:[ln(n.intensity??1.2,t,{shadow:!1,distance:3,z:.4})],hit:[e+.2,e*.65,.4,t]}},soundbar(n){const t=n.y??.55,e=n.length??1.2;return{parts:[G(j(e,.065,.12,st("#16181d",{rough:.55}),{r:.025}),0,t-.0325,0),G(j(e-.04,.045,.004,st("#23262d",{rough:.9}),{r:.01}),0,t-.022,.061)],glow:[G(j(.05,.008,.004,Ae(),{r:.002}),e*.3,t-.014,.064)],lights:[],hit:[e+.2,.35,.4,t+.03]}},speaker(n){const t=n.y??.9,e=st("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[G(Jt(.11,.12,.02,e,20),0,0,0),G(Jt(.012,.012,t-.1,e,8),0,.02,0)],G(j(.14,.2,.13,e,{r:.015}),0,t-.1,0),G(Jt(.045,.045,.006,st("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,t-.03,.066),G(Jt(.018,.018,.006,st("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,t+.045,.066)],glow:[G(j(.012,.012,.004,Ae()),.045,t+.08,.066)],lights:[],hit:[.4,t+.3,.4,(t+.3)/2]}},washer(n){return Df(n,"#9cc8ff")},fridge(){const n=st("#c5c9d0",{rough:.35,metal:.5}),t=st("#70747c",{metal:.7,rough:.3});return{parts:[G(j(.7,1.92,.68,n,{r:.025}),0,0,0),G(j(.66,.008,.005,st("#7c8088"),{r:0}),0,1.25,.34),G(j(.02,.5,.03,t,{r:.008}),-.26,1.34,.35),G(j(.02,.4,.03,t,{r:.008}),-.26,.76,.35)],glow:[G(j(.06,.02,.006,Ae(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Df(n,"#ffc48a")},presence(n){const t=n.y??1;return{parts:[G(j(.07,.05,.025,st("#e9ebee",{rough:.5}),{r:.008}),0,t-.025,0)],glow:[G(j(.012,.012,.004,Ae(),{r:.002}),.02,t+.008,.014)],lights:[],hit:[.35,.35,.35,t]}},leak(){const n=st("#eef0f2",{rough:.45}),t=new oe(new El(.5,40),new gi({color:"#2f8fff",emissive:"#0a3a8a",roughness:.05,metalness:.2,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.rotation.x=-Math.PI/2,t.position.y=.03,t.visible=!1,t.userData.anim=!0,t.material.userData.live=!0,{parts:[G(Jt(.045,.05,.024,n),0,0,0),t],glow:[G(Jt(.012,.012,.004,Ae(),16),0,.024,0)],lights:[],hit:[.35,.25,.35,.05],fx:e=>{t.visible=e>.01,t.material.opacity=.55*Math.min(1,e*1.5),t.scale.setScalar(.25+.75*e)}}},gas(n){const t=n.y??2.1,e=st("#eceef0",{rough:.4}),i=st("#b9bec6",{rough:.6});return{parts:[G(j(.1,.13,.045,e,{r:.012}),0,t-.065,.13),G(j(.06,.05,.004,i,{r:.004}),0,t-.045,.153)],glow:[G(j(.016,.016,.006,Ae(),{r:.003}),0,t+.03,.153)],lights:[],hit:[.35,.38,.35,t]}},co2(n){const t=n.y??1.5;return{parts:[G(j(.11,.11,.03,st("#f1f2f4",{rough:.4}),{r:.014}),0,t-.055,.12),G(j(.075,.045,.003,st("#1b1e24",{rough:.3}),{r:.004}),0,t-.005,.136)],glow:[G(j(.06,.012,.004,Ae(),{r:.002}),0,t-.04,.136)],lights:[],hit:[.35,.35,.35,t],readout:!0}},valve(n){const t=n.y??.5,e=n.medium==="gas",i=.18,s=st(e?"#c9a227":"#a7b0ba",{rough:.3,metal:.85}),o=st("#c8a050",{rough:.28,metal:.9}),r=st(e?"#f2c230":"#2f7fd8",{rough:.4}),a=(g,b,R,M=20)=>{const T=new oe(new En(g,g,b,M),R);return T.rotation.z=Math.PI/2,T},l=a(.03,.9,s);l.position.set(0,t,i);const d=a(.07,.16,o,24);d.position.set(0,t,i);const c=a(.05,.04,o,6);c.position.set(-.1,t,i);const h=a(.05,.04,o,6);h.position.set(.1,t,i);const u=new oe(new En(.018,.018,.07,12),o);u.position.set(0,t+.1,i);const f=new Ie;f.position.set(0,t+.14,i);const m=new oe(new En(.036,.036,.035,20),r),_=j(.34,.03,.06,r,{r:.012});_.position.set(.15,-.015,0);const p=j(.12,.045,.075,st("#1d2026",{rough:.8}),{r:.018});return p.position.set(.27,-.022,0),f.add(m,_,p),f.userData.anim=!0,{parts:[l,c,h,d,u,f],glow:[G(Jt(.014,.014,.006,Ae(),16),0,t+.158,i)],lights:[],hit:[.6,.45,.5,t+.05],fx:g=>{f.rotation.y=-(1-g)*Math.PI/2},slow:!0}},siren(n){const t=n.y??2.5,e=st("#e9ebee",{rough:.45}),i=Ae();return{parts:[G(j(.22,.26,.08,e,{r:.03}),0,t-.13,.14),G(j(.16,.1,.01,st("#2b2e35",{rough:.7}),{r:.01}),0,t-.1,.183)],glow:[G(j(.18,.06,.05,i,{r:.02}),0,t+.06,.15)],lights:[],hit:[.5,.5,.45,t],strobe:!0}},bike(){const n=st("#2b3038",{rough:.35,metal:.6}),t=st("#15171b",{rough:.8}),e=st("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(P,z,E=.022,x=n)=>{const w=new Y(0,P[0],P[1]),B=new Y(0,z[0],z[1]),k=new oe(new En(E,E,w.distanceTo(B),12),x);return k.position.copy(w).add(B).multiplyScalar(.5),k.quaternion.setFromUnitVectors(new Y(0,1,0),B.clone().sub(w).normalize()),k},a=P=>{const z=[],E=new oe(new Mi(i,.03,10,48),t),x=new oe(new Mi(i-.035,.011,8,48),e);for(const B of[E,x])B.rotation.y=Math.PI/2,B.position.set(0,s,P),z.push(B);for(let B=0;B<8;B++){const k=new oe(new En(.003,.003,(i-.04)*2,4),e);k.rotation.x=B*Math.PI/8,k.position.set(0,s,P),z.push(k)}const w=new oe(new En(.03,.03,.1,16),e);return w.rotation.z=Math.PI/2,w.position.set(0,s,P),z.push(w),z},l=[.3,-.05],d=[.8,-.2],c=[.9,.4],h=[.7,.46],u=new oe(new En(.075,.075,.07,24),st("#3a3f48",{rough:.5,metal:.4}));u.rotation.z=Math.PI/2,u.position.set(0,s,-o);const f=new oe(new En(.09,.09,.008,28),e);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const m=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,e);m.position.x=.07;const _=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],g=[Math.sin(_)*.06,-Math.cos(_)*.06],b=new oe(new Xn(.09,.4,.085),st("#1d2026",{rough:.45}));b.rotation.x=_,b.position.set(0,p[0]+g[0]*.9,p[1]+g[1]*.9);const R=new oe(new Xn(.094,.16,.012),Ae());R.rotation.x=_,R.position.set(0,p[0]+g[0]*1.55,p[1]+g[1]*1.55);const M=G(j(.15,.05,.26,t,{r:.02}),0,.93,-.28),T=new oe(new En(.014,.014,.62,12),t);return T.rotation.z=Math.PI/2,T.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),u,f,m,b,M,T,r(l,h,.03),r(l,d,.024),r(d,c,.022),r(h,c,.03),r(l,[s,-o],.015),r([d[0]-.03,d[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(d,[.93,-.25],.014,e),r(c,[1.02,.34],.016)],glow:[R],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const t=n.length??.4,e=n.y??0;return{parts:[G(j(t,t,t,st("#c9ccd2",{rough:.6}),{r:.03}),0,e,0)],glow:[G(j(.03,.03,.006,Ae()),t*.3,e+t*.8,t/2+.003)],lights:[],hit:[t+.2,t+.2,t+.2,e+t/2]}}};function Df(n,t){const o=st("#eef0f2",{rough:.45}),r=st("#b9bec7",{rough:.25,metal:.8}),a=st("#2a2e36",{rough:.5}),l=new Ie,d=new gi({color:"#1b2230",roughness:.15,emissive:t,emissiveIntensity:0}),c=G(new oe(new El(.14,32),d),0,.4,.6/2+.01);for(let u=0;u<3;u++){const f=G(j(.025,.1,.01,st("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),m=new Ie;m.add(f),m.rotation.z=u*Math.PI*2/3,l.add(m)}l.position.set(0,.4,.6/2+.012);const h=new oe(new Mi(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[G(j(.6,.85,.6,o,{r:.03}),0,0,0),G(j(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),G(Jt(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[c,G(j(.03,.012,.006,Ae(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let ur=null;function _2(){if(ur)return ur;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.strokeStyle="#ffffff",t.lineWidth=10,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),t.globalAlpha=.35,t.lineWidth=22,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),ur=new Yi(n),ur.userData.shared=!0,ur}const If=new $t,Ua={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class x2{constructor(t,e){this.cfg=t,this.id=t.id;const i=v2[t.type](t,e);this.group=new Ie,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=ms.degToRad(t.rot||0),this.model=new Ie,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.fx=i.fx||null,this.slow=!!i.slow,this.strobe=!!i.strobe,this.alarm=["leak","gas","co2","siren"].includes(t.type),this.alarmClock=0,this.spinOn=t.fanString!=="off",this.lightOn=!(t.type==="ceilingFan"&&t.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new kr(new Ho({map:_2(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Ua[t.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Ua[t.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring),this.readout=null,this.isCo2=!!i.readout,this.co2Value=null,this.readout&&(this.readout.sprite.position.set(0,i.hit[3]+.5,Ua[t.type]??.12),this.group.add(this.readout.sprite)),this.tag=null,this.tag&&(this.tag.sprite.position.set(0,i.hit[3]+.3,Ua[t.type]??.12),this.group.add(this.tag.sprite));for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new oe(new Xn(s,o,r),new ai),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new $t("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:i=0}={}){if(this.isCo2){const o=Number.isFinite(t.value)?t.value:this.cfg.link?.id?null:t.on?1480:620;this.co2Value=o,this.readout?.set(o),this.co2Alarm=(o??0)>=v0,t={...t,value:o,on:o!=null,color:Lf[zr(o)]}}this.tag&&this.paintTag(t);const s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,el(t,this.goalColor),this.delay=i,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}paintTag(t){const e=this.cfg.type,i={leak:"#1f6fd1",gas:"#d9480f",co2:"#2b2f38",valve:this.cfg.medium==="gas"?"#c79a00":"#1f7fd1",siren:"#b3261e"}[e];let s;e==="valve"?s=t.on?"#3ccf7a":"#ff3b3b":e==="siren"?s=t.on?"#ff3b3b":"rgba(255,255,255,0.55)":e==="co2"?s=Lf[zr(Number.isFinite(t.value)?t.value:t.on?1500:null)]:s=t.on?"#ff3b3b":"#3ccf7a",this.tag.set(s,e==="valve"&&!t.on?"#4a4f58":i),this.readout&&Number.isFinite(t.value)?this.tag.sprite.visible=!1:this.tag.sprite.visible=!0}bump(){this.pulse=1}setTimer(t){if(!t)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=m2(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=t.left;const e=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(t)||e}highlight(t=4){this.flash=t,this.ring.visible=!0}update(t){let e=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-t);const s=this.flash,o=Math.min(1,s/.4);this.ring.material.opacity=o*(.55+.45*Math.sin(s*9)),this.ring.scale.setScalar(.55+.12*Math.sin(s*9)),s===0&&(this.ring.visible=!1),e=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+t,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),e=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.alarm&&this.goal>.5&&(this.cfg.type!=="co2"||this.co2Alarm)){this.alarmClock+=t;const s=this.alarmClock;if(this.flash||(this.ring.visible=!0,this.ring.material.color.set("#ff3030"),this.ring.material.opacity=.45+.45*Math.abs(Math.sin(s*4)),this.ring.scale.setScalar(.7+.35*(s*1.3%1))),this.strobe){const o=s*2.5%1<.35;for(const r of this.glow)r.emissive.set(o?"#ff1a1a":"#330000"),r.emissiveIntensity=o?4:.3}e=!0}else this.alarmClock&&(this.alarmClock=0,this.flash||(this.ring.visible=!1,this.ring.material.color.set("#59a8ff")),this.write(),e=!0);if(this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=t*9*this.level,e=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const s of this.lights)s.color.copy(this.movie.color);e=!0}return this.step(t)||e}step(t){if(this.delay>0)return this.delay-=t,!0;const e=1-Math.exp(-t*(this.coverFx||this.slow?1.4:this.fx?2:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const t=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);const e=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=e+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(If.set("#5b6b93")),s.color.copy(If.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level),this.fx&&this.fx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function y2(n){const t=st(n.paint||"#4a4f57",{rough:.22,metal:.6}),e=st("#141c26",{rough:.06,metal:.45}),i=st("#121316",{rough:.85}),s=st("#2a2c31",{rough:.6}),o=st("#c3c7cd",{rough:.28,metal:.85}),r=[G(j(1.96,.2,4.7,s,{r:.06}),0,.26,0),G(j(1.94,.62,4.74,t,{r:.12}),0,.42,0),G(j(1.8,.6,2.9,e,{r:.08}),0,1.02,-.32),G(j(1.84,.08,2.95,t,{r:.04}),0,1.6,-.32),G(j(1.86,.05,1.55,t,{r:.03}),0,1,1.55),G(j(1.86,.08,.05,st("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),G(j(1.3,.22,.04,i,{r:.03}),0,.6,2.37),G(j(1.8,.07,.04,st("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const d of[-1,1]){r.push(G(j(.04,.04,2.4,o,{r:.015}),d*.78,1.66,-.32)),r.push(G(j(.1,.08,.22,t,{r:.02}),d*1.02,1.08,.95));for(const c of[-1,1]){const h=Jt(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(G(h,d*.86,.4,c*1.5));const u=Jt(.27,.27,.02,o,22);u.geometry.translate(0,-.01,0),u.rotation.z=Math.PI/2,r.push(G(u,d*1.01,.4,c*1.5)),r.push(G(j(.06,.12,1.02,s,{r:.03}),d*.99,.78,c*1.5))}}const a=j(.02,.09,.14,Ae(),{r:.01}),l=j(1.4,.015,.02,Ae(),{r:.006});return{parts:r,glow:[G(a,-.985,.9,-1.6),G(l,0,1.04,.85)],lights:[ln(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const Uf=new Ti,Na=new Y;class _0 extends Av{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Oe(t,3)),this.setAttribute("uv",new Oe(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Fd(e,6,1);return this.setAttribute("instanceStart",new Wi(i,3,0)),this.setAttribute("instanceEnd",new Wi(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Fd(e,6,1);return this.setAttribute("instanceColorStart",new Wi(i,3,0)),this.setAttribute("instanceColorEnd",new Wi(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new fv(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Uf.setFromBufferAttribute(e),this.boundingBox.union(Uf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Na.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Na)),Na.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Na));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Wt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ie},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Zn.line={uniforms:to.merge([Wt.common,Wt.fog,Wt.line]),vertexShader:`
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
		`};class x0 extends hn{constructor(t){super({type:"LineMaterial",uniforms:to.clone(Zn.line.uniforms),vertexShader:Zn.line.vertexShader,fragmentShader:Zn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const wc=new Je,Nf=new Y,Of=new Y,wn=new Je,Sn=new Je,Oi=new Je,Sc=new Y,Ec=new Ke,Tn=new Nv,Ff=new Y,Oa=new Ti,Fa=new so,Fi=new Je;let Hi,Zs;function kf(n,t,e){return Fi.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Fi.multiplyScalar(1/Fi.w),Fi.x=Zs/e.width,Fi.y=Zs/e.height,Fi.applyMatrix4(n.projectionMatrixInverse),Fi.multiplyScalar(1/Fi.w),Math.abs(Math.max(Fi.x,Fi.y))}function M2(n,t){const e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){Tn.start.fromBufferAttribute(s,a),Tn.end.fromBufferAttribute(o,a),Tn.applyMatrix4(e);const d=new Y,c=new Y;Hi.distanceSqToSegment(Tn.start,Tn.end,c,d),c.distanceTo(d)<Zs*.5&&t.push({point:c,pointOnLine:d,distance:Hi.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function b2(n,t,e){const i=t.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,d=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),h=-t.near;Hi.at(1,Oi),Oi.w=1,Oi.applyMatrix4(t.matrixWorldInverse),Oi.applyMatrix4(i),Oi.multiplyScalar(1/Oi.w),Oi.x*=o.x/2,Oi.y*=o.y/2,Oi.z=0,Sc.copy(Oi),Ec.multiplyMatrices(t.matrixWorldInverse,r);for(let u=0,f=c;u<f;u++){if(wn.fromBufferAttribute(l,u),Sn.fromBufferAttribute(d,u),wn.w=1,Sn.w=1,wn.applyMatrix4(Ec),Sn.applyMatrix4(Ec),wn.z>h&&Sn.z>h)continue;if(wn.z>h){const R=wn.z-Sn.z,M=(wn.z-h)/R;wn.lerp(Sn,M)}else if(Sn.z>h){const R=Sn.z-wn.z,M=(Sn.z-h)/R;Sn.lerp(wn,M)}wn.applyMatrix4(i),Sn.applyMatrix4(i),wn.multiplyScalar(1/wn.w),Sn.multiplyScalar(1/Sn.w),wn.x*=o.x/2,wn.y*=o.y/2,Sn.x*=o.x/2,Sn.y*=o.y/2,Tn.start.copy(wn),Tn.start.z=0,Tn.end.copy(Sn),Tn.end.z=0;const _=Tn.closestPointToPointParameter(Sc,!0);Tn.at(_,Ff);const p=ms.lerp(wn.z,Sn.z,_),g=p>=-1&&p<=1,b=Sc.distanceTo(Ff)<Zs*.5;if(g&&b){Tn.start.fromBufferAttribute(l,u),Tn.end.fromBufferAttribute(d,u),Tn.start.applyMatrix4(r),Tn.end.applyMatrix4(r);const R=new Y,M=new Y;Hi.distanceSqToSegment(Tn.start,Tn.end,M,R),e.push({point:M,pointOnLine:R,distance:Hi.origin.distanceTo(M),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class Bf extends oe{constructor(t=new _0,e=new x0({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let r=0,a=0,l=e.count;r<l;r++,a+=2)Nf.fromBufferAttribute(e,r),Of.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Nf.distanceTo(Of);const o=new Fd(s,2,1);return t.setAttribute("instanceDistanceStart",new Wi(o,1,0)),t.setAttribute("instanceDistanceEnd",new Wi(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Hi=t.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Zs=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),Fa.copy(a.boundingSphere).applyMatrix4(r);let d;if(i)d=Zs*.5;else{const h=Math.max(s.near,Fa.distanceToPoint(Hi.origin));d=kf(s,h,l.resolution)}if(Fa.radius+=d,Hi.intersectsSphere(Fa)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Oa.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=Zs*.5;else{const h=Math.max(s.near,Oa.distanceToPoint(Hi.origin));c=kf(s,h,l.resolution)}Oa.expandByScalar(c),Hi.intersectsBox(Oa)!==!1&&(i?M2(this,e):b2(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(wc),this.material.uniforms.resolution.value.set(wc.z,wc.w))}}const Wn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Tc={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},w2={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},y0={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},ka=72,S2=2.5,zf=.02;class E2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ie,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=y0[t.wall];const e=new Ie;e.position.z=.1+.105;const i=st("#f3f4f6",{rough:.35});this.led=new gi({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=j(.8,.012,.075,st("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ie,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Yi(this.canvas),this.tex.colorSpace=cn;const s=st("#fbfbfc",{rough:.18}),o=st("#d9dce1",{rough:.5}),r=[];for(let d=0;d<7;d++)r.push(G(j(.84,.004,.008,o,{r:0}),0,.145,-.075+d*.022));this.screen=new oe(new Ai(.1,.0375),new ai({map:this.tex,toneMapped:!1}));const a=t.type||"ac";a==="ac"?e.add(G(j(.94,.29,.21,i,{r:.05}),0,-.145,0),G(j(.9,.2,.012,s,{r:.006}),0,-.075,.104),G(j(.82,.03,.09,st("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),G(j(.94,.006,.012,st("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,G(j(.115,.05,.004,st("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),G(this.screen,.3,.005,.1135),G(j(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,e,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),e.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),this.group.add(e),this.body=e,e.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new Cl(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new _0;if(l.setPositions(new Float32Array(ka*6)),l.setColors(new Float32Array(ka*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(cl),this.flowCol.setUsage(cl),this.flow=new Bf(l,new x0({linewidth:2.4,vertexColors:!0,blending:sl,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=zf-(t.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let d=1;d<4;d++){const c=new Ie;c.rotation.y=d*Math.PI/2;const h=new Bf(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,c.add(h),this.group.add(c),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=zf-(t.y+this.flow.position.y),this.seeds=Array.from({length:ka},(d,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new oe(new Xn(1.2,.6,.6),new ai),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new $t(Wn.cool),this.goalColor=this.color.clone(),this.speed=Tc.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(t,e,{shell:i,fascia:s,grille:o}){const r=st("#2b2e34",{rough:.6});if(t==="cassette"){e.position.z=0,e.add(G(j(.64,.035,.64,s,{r:.012}),0,-.035,0),G(j(.38,.004,.38,o,{r:.004}),0,-.038,0),G(this.screen,.2,-.039,.2),G(j(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=j(.46,.006,.05,r,{r:.004}),d=new Ie;d.rotation.y=a*Math.PI/2,d.add(G(l,0,-.04,.25)),e.add(d)}this.flapPivot.visible=!1}else if(t==="ducted"){e.position.z=.5,e.add(G(j(1.2,.02,.16,s,{r:.006}),0,-.02,0),G(j(1.12,.004,.1,r,{r:.002}),0,-.022,0),G(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)e.add(G(j(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else t==="floor"&&(e.position.z=.1+.16,e.add(G(j(.52,1.76,.3,i,{r:.05}),0,0,0),G(j(.48,1.3,.012,s,{r:.01}),0,.08,.15),G(j(.42,.2,.012,r,{r:.01}),0,1.42,.152),G(this.screen,0,1.2,.158),G(j(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),e.add(this.flapPivot))}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(t){const e=`${t.on}|${t.mode}|${Math.round(t.target??0)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),t.on&&Number.isFinite(t.target)&&(i.fillStyle=`#${new $t(Wn[t.mode]||Wn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(t.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.drawScreen(t),this.goal=t.on&&!t.idle?1:0,this.goalColor.set(Wn[t.mode]||Wn.cool),this.speed=Tc[t.fan]??Tc.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;const e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:w2[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=ms.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const t=this.flowPos,e=this.flowCol,i=ms.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,d=(c,h,u,f)=>{const m=S2*h,_=.36+.5*h,p=Math.sin(this.clock*1.6+c.wobble+h*5)*.035*h,g=-s*m-.35*h*h,b=Math.max(0,this.floorY-g);u[f]=c.u*(_+b*.5)+p,u[f+1]=g+b,u[f+2]=o*m+b*.6};for(let c=0;c<ka;c++){const h=this.seeds[c],u=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,u-.085);d(h,u,t.array,c*6),d(h,f,t.array,c*6+3);const m=Math.pow(Math.sin(Math.PI*u),.7)*this.power*1.25;e.array[c*6]=r*m,e.array[c*6+1]=a*m,e.array[c*6+2]=l*m,e.array[c*6+3]=r*m*.1,e.array[c*6+4]=a*m*.1,e.array[c*6+5]=l*m*.1}t.needsUpdate=!0,e.needsUpdate=!0}}class T2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ie,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=y0[t.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Yi(this.canvas),this.tex.colorSpace=cn;const e=new Ie;e.position.z=.11,this.led=new gi({color:"#30343c",emissive:"#000000",roughness:.4}),e.add(G(j(.11,.14,.022,st("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),G(new oe(new Ai(.084,.105),new ai({map:this.tex,toneMapped:!1})),0,.008,.0125),G(j(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(e),this.body=e,e.userData.anim=!0,this.led.userData.live=!0,e.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new Cl(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new oe(new Xn(.45,.45,.4),new ai),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new $t(Wn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(t){return t.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(t){const e=`${t.on}|${t.idle}|${t.mode}|${Math.round(t.target??0)}|${t.roomTemp==null?"":Math.round(t.roomTemp)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d"),s=`#${new $t(Wn[t.mode]||Wn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=t.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(t.on?`${Math.round(t.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=t.on?s:"#5d6472",i.fillText(t.on?t.idle?`${t.mode} · idle`:t.mode:"",64,118),t.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(t.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.color.set(Wn[t.mode]||Wn.heat),this.draw(t),e&&(this.power=this.goal)}update(t){return this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const A2=n=>n.type==="thermostat"?new T2(n):new E2(n),pl=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Dn=.04,C2=1/0,R2=.45,Hf=.6;function Gf(n,t,e,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(t*e);for(let a=0;a<3;a++){for(let l=0;l<e;l++){const d=l*t;let c=0;for(let h=0;h<=i&&h<t;h++)c+=o[d+h];for(let h=0;h<t;h++)r[d+h]=c/s,h+i+1<t&&(c+=o[d+h+i+1]),h-i>=0&&(c-=o[d+h-i])}for(let l=0;l<t;l++){let d=0;for(let c=0;c<=i&&c<e;c++)d+=r[c*t+l];for(let c=0;c<e;c++)o[c*t+l]=d/s,c+i+1<e&&(d+=r[(c+i+1)*t+l]),c-i>=0&&(d-=r[(c-i)*t+l])}}return o}const Vf=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function P2(n,t,e){const i=new Ie,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=e.bounds,d=Math.max(1,Math.ceil((a-o)/Dn)),c=Math.max(1,Math.ceil((l-r)/Dn)),h=n.roomParts.filter(T=>T.level===e.id),u=[...new Set(h.map(T=>T.id))],f=new Int16Array(d*c).fill(-1);for(const T of h){const P=u.indexOf(T.id),z=Math.max(0,Math.floor((T.x-o)/Dn)),E=Math.min(d,Math.ceil((T.x+T.w-o)/Dn)),x=Math.max(0,Math.floor((T.z-r)/Dn)),w=Math.min(c,Math.ceil((T.z+T.d-r)/Dn));for(let B=x;B<w;B++)f.fill(P,B*d+z,B*d+E)}const m=new Set(t.flatMap(T=>T.members)),_=n.lights.filter(T=>T.level===e.id&&!T.plate&&(m.has(T.id)||!T.dumb&&!T.device));if(!_.length)return{group:i,meshes:s};const p=_.map(T=>u.indexOf(T.room)),g=u.map((T,P)=>_.map((z,E)=>E).filter(z=>p[z]===P)),b=new Int16Array(d*c).fill(-1),R=new Float32Array(d*c).fill(1/0);for(let T=0;T<c;T++){const P=r+(T+.5)*Dn;for(let z=0;z<d;z++){const E=f[T*d+z];if(E<0)continue;const x=o+(z+.5)*Dn;let w=1/0,B=-1;for(const k of g[E]){const V=x-_[k].pos[0],W=P-_[k].pos[1],N=V*V+W*W;N<w&&(w=N,B=k)}b[T*d+z]=B,R[T*d+z]=Math.sqrt(w)}}const M=Math.max(1,Math.round(R2/Dn));return t.forEach((T,P)=>{const z=new Set(_.map((X,Q)=>T.members.includes(X.id)?Q:-1).filter(X=>X>=0));if(!z.size)return;const E=new Set([...z].map(X=>u.indexOf(_[X].room)));let x=0;const w=[...z];for(let X=0;X<w.length;X++)for(let Q=X+1;Q<w.length;Q++)x=Math.max(x,Math.hypot(_[w[X]].pos[0]-_[w[Q]].pos[0],_[w[X]].pos[1]-_[w[Q]].pos[1]));const B=Math.max(Hf+.3,Math.min(C2,1.05*x/2)),k=new Float32Array(d*c);for(let X=0;X<d*c;X++)z.has(b[X])&&R[X]<B&&E.has(f[X])&&(k[X]=1);for(const X of z){const[Q,Rt]=_[X].pos,qt=Math.ceil(Hf/Dn),Pt=Math.round((Q-o)/Dn),de=Math.round((Rt-r)/Dn);for(let me=Math.max(0,de-qt);me<Math.min(c,de+qt+1);me++)for(let re=Math.max(0,Pt-qt);re<Math.min(d,Pt+qt+1);re++)(re-Pt)**2+(me-de)**2<=qt*qt&&E.has(f[me*d+re])&&(k[me*d+re]=1)}const V=new Float32Array(d*c);for(let X=0;X<d*c;X++)E.has(f[X])&&(V[X]=1);const W=Gf(k,d,c,M),N=Gf(V,d,c,M),H=new Float32Array(d*c);for(let X=0;X<d*c;X++)H[X]=V[X]&&N[X]>.001?W[X]/N[X]:0;const A=document.createElement("canvas");A.width=d,A.height=c;const O=A.getContext("2d"),y=O.createImageData(d,c),D=new $t(T.color||pl[P%pl.length]),[L,q,tt]=[D.r*255,D.g*255,D.b*255];for(let X=0;X<d*c;X++){const Q=H[X],Rt=Vf(.4,.5,Q),qt=Rt*(1-Vf(.5,.62,Q)),Pt=Rt*.32+qt*.68;y.data[X*4]=L,y.data[X*4+1]=q,y.data[X*4+2]=tt,y.data[X*4+3]=Math.round(Pt*255)}O.putImageData(y,0,0);const ct=new Yi(A);ct.colorSpace=cn;const at=new oe(new Ai(d*Dn,c*Dn),new ai({map:ct,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));at.rotation.x=-Math.PI/2,at.position.set(o+d*Dn/2,.008+(t.length-P)*.002,r+c*Dn/2),at.renderOrder=2+t.length-P;const wt=new Uint8Array(d*c);for(let X=0;X<d*c;X++)wt[X]=H[X]>.45?1:0;at.userData={kind:"zone",id:T.id,level:0,goal:0,mask:wt,W:d,H:c},i.add(at),s.set(T.id,at)}),{group:i,meshes:s}}const L2=4;function D2(){const n=new gi({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),t=new oe(new Pu(.16,.78,6,16),n);t.position.y=.16+.39+.04;const e=new oe(new zi(.12,20,14),n);e.position.y=1.08+.12;const i=new Ie;i.add(t,e);const s=new oe(new Iu(.22,.3,40),new ai({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:pi}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ie;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function I2(n,t){const e=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(d=>d.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,d,c)=>l.find(h=>d>=h.x&&d<=h.x+h.w&&c>=h.z&&c<=h.z+h.d);for(const l of n.lights.filter(d=>d.type==="presence")){const d=D2();t(l.level)?.add(d.g),e.set(l.id,{cfg:l,...d,state:null,level:0,goal:0,clock:0,target:new Y,lying:!1})}function a(l,d){const{cfg:c}=l,h=s(c.room);if(d.inBed){const p=i.filter(g=>r(h,g.pos[0],g.pos[1])).sort((g,b)=>Math.hypot(g.pos[0]-c.pos[0],g.pos[1]-c.pos[1])-Math.hypot(b.pos[0]-c.pos[0],b.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=ms.degToRad(p.rot||0),!0}l.lying=!1;const u=ms.degToRad(c.rot||0);let f,m;if(Number.isFinite(d.distance)&&d.distance>0)f=c.pos[0]+Math.sin(u)*d.distance,m=c.pos[1]+Math.cos(u)*d.distance;else{const p=h[0];f=p?p.x+p.w/2:c.pos[0],m=p?p.z+p.d/2:c.pos[1]}let _=null;for(const p of h){const g=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),b=Math.min(Math.max(m,p.z+.3),p.z+p.d-.3),R=Math.hypot(g-f,b-m);(!_||R<_.d)&&(_={d:R,cx:g,cz:b})}return _&&(f=_.cx,m=_.cz),l.target.set(f,0,m),l.yaw=Math.atan2(c.pos[0]-f,c.pos[1]-m),!0}return{figures:e,set(l,d){const c=e.get(l);if(!c)return;c.state=d;const h=!o.has(c.cfg.room)&&!!(d&&(d.present||d.inBed))&&a(c,d);c.goal=h?1:0,h&&c.level<.01&&c.g.position.copy(c.target)},update(l){let d=!1;for(const c of e.values()){const h=1-Math.exp(-l*L2);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*h,d=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const u=c.target.clone().sub(c.g.position);u.length()>.005&&(c.g.position.addScaledVector(u,1-Math.exp(-l*3)),d=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,d=!0):c.person.rotation.z=0}return d}}}const U2=24,N2=n=>Number.isFinite(n)?Math.min(1,Math.max(0,(n-650)/1350)):0,rs=[[0,"#d7e7a0"],[.3,"#f0d070"],[.6,"#ff9a48"],[1,"#d9553a"]].map(([n,t])=>[n,new $t(t)]);function O2(n,t){for(let e=1;e<rs.length;e++)if(n<=rs[e][0])return t.copy(rs[e-1][1]).lerp(rs[e][1],(n-rs[e-1][0])/(rs[e][0]-rs[e-1][0]));return t.copy(rs[rs.length-1][1])}let Hs=null;function F2(){if(Hs)return Hs;const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();for(let i=0;i<70;i++){const s=e()*256,o=e()*256,r=18+e()*46,a=.05+e()*.12;for(const l of[-256,0,256])for(const d of[-256,0,256]){const c=t.createRadialGradient(s+l,o+d,0,s+l,o+d,r);c.addColorStop(0,`rgba(255,255,255,${a})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(s+l-r,o+d-r,r*2,r*2)}}return Hs=new Yi(n),Hs.wrapS=Hs.wrapT=Ir,Hs.userData.shared=!0,Hs}let hr=null;function k2(){if(hr)return hr;const n=document.createElement("canvas");n.width=n.height=32;const t=n.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),hr=new Yi(n),hr.userData.shared=!0,hr}const B2=[.55,1.2,1.85],Wf=()=>{};function z2(n,t,{low:e=()=>!1}={}){const i=new Map,s=new $t;for(const r of n.lights.filter(a=>a.type==="co2")){const a=n.roomParts.filter(b=>b.id===r.room);if(!a.length)continue;const l=n.levels.find(b=>b.id===r.level)?.wallHeight??2.6,d=new Ie;d.name=`air:${r.id}`,d.visible=!1;const c=[];for(const b of a)B2.forEach((R,M)=>{const T=F2().clone();T.repeat.set(b.w/2.2,b.d/2.2),T.userData.shared=!1;const P=new oe(new Ai(b.w-.1,b.d-.1),new ai({map:T,color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1,fog:!1}));P.rotation.x=-Math.PI/2,P.position.set(b.x+b.w/2,R*(l/2.6),b.z+b.d/2),P.raycast=Wf,P.renderOrder=4,d.add(P),c.push({m:P,tex:T,vx:(M%2?-1:1)*(.012+.006*M),vz:M%2?.008:-.01})});const h=a.reduce((b,R)=>b+R.w*R.d,0),u=Math.min(260,Math.round(h*10)),f=new Float32Array(u*3),m=[];for(let b=0;b<u;b++){const R=a[Math.floor(Math.random()*a.length)],M={x:R.x+.1+Math.random()*(R.w-.2),z:R.z+.1+Math.random()*(R.d-.2),y:Math.random()*l*.9,ph:Math.random()*6.28,sp:.05+Math.random()*.08};m.push(M),f.set([M.x,M.y,M.z],b*3)}const _=new en;_.setAttribute("position",new On(f,3).setUsage(cl));const p=new jp({map:k2(),color:"#ffffff",size:.07,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),g=new uv(_,p);g.raycast=Wf,g.frustumCulled=!1,g.renderOrder=4,d.add(g),t(r.level)?.add(d),i.set(r.id,{g:d,layers:c,motes:g,geo:_,pos:f,seeds:m,N:u,H:l,shown:0,goal:0,t:0})}function o(r){const a=r.shown;O2(a,s);for(const{m:l}of r.layers)l.material.color.copy(s),l.material.opacity=.55*a;r.motes.material.color.copy(s),r.motes.material.opacity=.25+.6*a,r.geo.setDrawRange(0,Math.round(r.N*a)),r.g.visible=a>.01}return{set(r,a){const l=i.get(r);l&&(l.goal=N2(a))},get animating(){for(const r of i.values())if(Math.abs(r.shown-r.goal)>.005||r.shown>.01&&!e())return!0;return!1},update(r){let a=!1;for(const l of i.values()){const d=Math.abs(l.shown-l.goal)>.005;if(d&&(l.shown+=(l.goal-l.shown)*(1-Math.exp(-r*1.2)),Math.abs(l.shown-l.goal)<=.005&&(l.shown=l.goal)),d&&(o(l),a=!0),!(l.shown<=.01||e())){l.t+=r;for(const c of l.layers)c.tex.offset.x+=c.vx*r,c.tex.offset.y+=c.vz*r;for(let c=0;c<l.N;c++){const h=l.seeds[c];h.y+=h.sp*r,h.y>l.H*.92&&(h.y=.05),l.pos[c*3]=h.x+Math.sin(l.t*.6+h.ph)*.12,l.pos[c*3+1]=h.y,l.pos[c*3+2]=h.z+Math.cos(l.t*.5+h.ph)*.12}l.geo.attributes.position.needsUpdate=!0,a=!0}}return a}}}const M0=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],H2=n=>M0.some(t=>n[t]),G2=n=>n.userData?.live===!0;function b0(n){return!G2(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function V2(n){return b0(n)?["bake",n.type,...M0.map(t=>n[t]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function Ac(n,{isScope:t=()=>!1,skip:e=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=u=>{for(let f=u.parent;f;f=f.parent)if(f===n||t(f))return f;return n},s=(u,f)=>{for(let m=u;m&&m!==f;m=m.parent)if(!m.visible)return!1;return!0},o=[];n.traverse(u=>{u.isMesh&&!u.isInstancedMesh&&!u.isSkinnedMesh&&!u.isBatchedMesh&&!u.morphTargetInfluences&&o.push(u)});const r=new Map,a=[],l=[],d=new Ke;for(const u of o){if(t(u)||e(u)||u.userData.batched)continue;const f=i(u);if(!s(u,f))continue;const m=u.geometry;if(!m?.attributes?.position||m.attributes.position.itemSize!==3||m.isInstancedBufferGeometry)continue;const _=m.index?m.toNonIndexed():m.clone();l.push(_),_.attributes.normal||_.computeVertexNormals(),d.copy(f.matrixWorld).invert().multiply(u.matrixWorld),_.applyMatrix4(d);const p=d.determinant()<0,g=_.attributes.position.count,b=[].concat(u.material),R=Array.isArray(u.material)&&_.groups.length?_.groups:[{start:0,count:g,materialIndex:0}];let M=!1;for(const T of R){const P=b[T.materialIndex];if(!P)continue;const z=Math.min(T.count,g-T.start);if(z<=0)continue;const E=`${V2(P)}|${u.castShadow}|${u.receiveShadow}|${u.renderOrder}|${u.layers.mask}`;r.has(f)||r.set(f,new Map);const x=r.get(f);x.has(E)||x.set(E,{mat:P,bake:b0(P),cast:u.castShadow,recv:u.receiveShadow,order:u.renderOrder,layers:u.layers.mask,parts:[]}),x.get(E).parts.push({g:_,start:T.start,count:z,color:P.color,vc:P.vertexColors,flip:p}),M=!0}M&&a.push(u)}const c=[],h=[];for(const[u,f]of r)for(const m of f.values()){const _=m.parts.reduce((x,w)=>x+w.count,0),p=H2(m.mat),g=new Float32Array(_*3),b=new Float32Array(_*3),R=p?new Float32Array(_*2):null,M=m.bake?new Float32Array(_*3):null;let T=0;for(const x of m.parts){const w=x.g.attributes.position,B=x.g.attributes.normal,k=x.g.attributes.uv,V=x.g.attributes.color;for(let W=0;W<x.count;W++){let N=x.start+W;if(x.flip){const A=W%3;A&&(N+=A===1?1:-1)}const H=T+W;if(g[H*3]=w.getX(N),g[H*3+1]=w.getY(N),g[H*3+2]=w.getZ(N),b[H*3]=B.getX(N),b[H*3+1]=B.getY(N),b[H*3+2]=B.getZ(N),R&&(R[H*2]=k?k.getX(N):0,R[H*2+1]=k?k.getY(N):0),M){let A=x.color.r,O=x.color.g,y=x.color.b;x.vc&&V&&(A*=V.getX(N),O*=V.getY(N),y*=V.getZ(N)),M[H*3]=A,M[H*3+1]=O,M[H*3+2]=y}}T+=x.count}const P=new en;P.setAttribute("position",new On(g,3)),P.setAttribute("normal",new On(b,3)),R&&P.setAttribute("uv",new On(R,2)),M&&P.setAttribute("color",new On(M,3)),P.computeBoundingSphere(),P.computeBoundingBox(),h.push(P);let z=m.mat;m.bake&&(z=m.mat.clone(),z.vertexColors=!0,z.color.setRGB(1,1,1),h.push(z));const E=new oe(P,z);E.castShadow=m.cast,E.receiveShadow=m.recv,E.renderOrder=m.order,E.layers.mask=m.layers,E.userData.batched=!0,m.mat.colorWrite===!1&&(E.userData.blocker=!0),E.matrixAutoUpdate=!1,u.add(E),c.push(E)}for(const u of l)u.dispose();for(const u of a)u.visible=!1,u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const u of c)u.removeFromParent();for(const u of a)u.visible=!0,u.matrixAutoUpdate=!0,u.matrixWorldAutoUpdate=!0;for(const u of h)u.dispose();c.length=0}}}const Cc=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,W2=`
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
}`,$2=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,X2=`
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
}`,Ba=(n,t,e={})=>new Rn(Math.max(1,n),Math.max(1,t),{type:Fn,minFilter:yn,magFilter:yn,depthBuffer:!1,...e});class q2{constructor(t,{strength:e=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=t,this.samples=o,this.sceneA=Ba(4,4,{depthBuffer:!0,samples:o}),this.sceneB=Ba(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:Ba(4,4),b:Ba(4,4)})),this.down=new hn({uniforms:{tex:{value:null},texel:{value:new ie},threshold:{value:i},knee:{value:s}},vertexShader:Cc,fragmentShader:W2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new hn({uniforms:{tex:{value:null},dir:{value:new ie}},vertexShader:Cc,fragmentShader:$2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new hn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:e},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:Cc,fragmentShader:X2,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Il(null)}setSize(t,e,i=!1){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(t,e),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(t/4),o=Math.ceil(e/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.quad.render(this.renderer)}startFade(t){if(!this.prev||!(t>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=t}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(t,e){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(t,e);const o=this.down.uniforms,r=this.blur.uniforms;for(let d=0;d<this.levels.length;d++){const c=this.levels[d],h=d===0?this.scene:this.levels[d-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=d===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const d=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);d>=1?this.prev=null:l=d*d*(3-2*d)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const t of this.levels)t.a.dispose(),t.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Hd=null;const Gd={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},$f="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function Y2(n,t,e,i){const s=n.indexOf(t);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(e,s),a=n.indexOf($f,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+e.length,d=a+$f.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,d)}
		} /* house3d */${n.slice(d)}`}function K2({lightCull:n=!1,oneTapLampShadows:t=!1}={}){if(Hd)return;Hd={lightCull:n,oneTapLampShadows:t};const e=Re;if(n){let i=e.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const d=Y2(i,r,a,l);d?(i=d,Gd[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}e.lights_fragment_begin=i}if(t){const i=e.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(e.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Gd.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const Z2=()=>Hd,Vd="house3d.quality",J2=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function j2(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}}function Q2(){try{const n=localStorage.getItem(Vd);return n==="low"||n==="high"?n:null}catch{return null}}function tb(n){try{n==="low"||n==="high"?localStorage.setItem(Vd,n):localStorage.removeItem(Vd)}catch{}}function eb(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&tb(n==="auto"?null:n);const t=j2(),e=Q2();if(e)return{low:e==="low",source:"pinned",gpu:t};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:J2.test(t)||i,source:"auto",gpu:t}}const hs=eb();console.info(`[house3d] quality: ${hs.low?"low":"high"} (${hs.source}; GPU: ${hs.gpu||"unknown"})`);const w0="house3d:layout",ku="house3d.gfx",S0=n=>{try{return localStorage.getItem(n)}catch{return null}},Bu=(n,t)=>{try{t==null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{}};function E0(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const t=S0(w0);return t==="split"||t==="stack"?t:null}function nb(n){Bu(w0,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const T0={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},A0={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},ib=hs.low?{...T0}:{...A0},Wd={low:{...T0},full:{...A0}};function zu(){try{return JSON.parse(S0(ku)||"{}")||{}}catch{return{}}}const oi=()=>({...ib,...zu()});function $d(n){return Bu(ku,JSON.stringify({...zu(),...n})),oi()}function sb(){return Bu(ku,null),oi()}const C0=()=>Object.keys(zu()).length>0;function ml(){document.documentElement.classList.toggle("lowpower",!!oi().flatUI)}const ob="#0a0e1a",Gn=ms.degToRad,za=ms.clamp,rb=6,ab=89,lb=.3,cb=1.2,Ha=1,db=.35;function R0(n,t,e,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:d=null,level:c,background:h=ob,renderer:u=null,graphics:f=null}){const m={...oi(),...f};K2({lightCull:!!m.lightCull,oneTapLampShadows:!!m.fastShaders});const _=Z2(),p=u||new IM({canvas:n,antialias:m.antialias,alpha:!1,powerPreference:"high-performance"}),g=new AbortController,b=(U,K,rt={})=>n.addEventListener(U,K,{...rt,signal:g.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,m.pixelRatio)),p.toneMapping=bl,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=br,p.shadowMap.autoUpdate=!1;const R=new Qg;R.background=new $t(h);const M=new Kn(24,1,.5,120),{minX:T,minZ:P,maxX:z,maxZ:E}=t.bounds,x=new Y((T+z)/2,0,(P+E)/2),w=Math.max(z-T,E-P),B=new Map(t.levels.map(U=>[U.id,U]));let k=B.get(c)||t.levels[0];const V=t.camera.azimuth,W=t.camera.elevation,N=[];let H=null,A=3,O=!1;const y=new Map,D=new Map;let L=null;const q=.15;for(const U of t.levels){const K=new Ie;K.position.y=U.elevation;const rt=s2(t,U),pt=a2(t.furniture.filter(Tt=>Tt.level===U.id));K.add(rt.group,pt),R.add(K),y.set(U.id,{group:K,house:rt}),m.batch&&(N.push(Ac(rt.group,{isScope:Tt=>Tt.parent===rt.group&&Tt.isGroup})),N.push(Ac(pt)))}const tt=N.flatMap(U=>U.made.filter(K=>K.userData.blocker));for(const U of tt)U.visible=!1;const ct=new Map,at=I2(t,U=>y.get(U)?.group),wt=z2(t,U=>y.get(U)?.group,{low:()=>!!m.batch});let X=0;const Q=U=>{U?.isCo2&&wt.set(U.id,U.co2Value)},Rt=[],qt=[];for(const U of t.lights){const K=new x2(U,B.get(U.level).wallHeight);ct.set(U.id,K),y.get(U.level).group.add(K.group);for(const rt of K.lights)rt.userData.canShadow&&(rt.shadow.autoUpdate=!1,Rt.push(rt.shadow),qt.push(rt))}const Pt=[...ct.values()].filter(U=>U.movie);Dl.onReady=()=>qe(2);const de={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},me=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),re=()=>m.lampShadows?Math.max(0,Math.min(me,m.lampShadowCap??me)):0,_e=U=>U.lights.some(K=>K.intensity>0);function De(U){if(m.shadowMix!==!1)return null;if(H?.castShadow)return"SpotLight";for(const K of U){const rt=K.lights.find(pt=>pt.userData.canShadow);if(rt)return rt.type}return null}const Se=(U,K)=>U.lights.some(rt=>rt.userData.canShadow&&(!K||rt.type===K));let Ue=null;const Xe=(U,K)=>U.lights.find(rt=>rt.userData.canShadow&&(!K||rt.type===K))?.type;function je(U=!1){const K=[...ct.values()].filter(Ht=>Ht.cfg.level===k.id).sort((Ht,kt)=>(m.lightBudget?_e(kt)-_e(Ht):0)||(de[Ht.cfg.type]??9)-(de[kt.cfg.type]??9)),rt=De(K);if(U&&Ue&&Ue.level===k.id&&Ue.only===rt){const Ht={...Ue.counts},kt=new Set,Yt=new Set,Me=Te=>{const ni=Xe(Te,rt);ni&&Ht[ni]>0&&!kt.has(Te)&&(kt.add(Te),Ht[ni]--,Yt.add(Te.cfg.room))};for(const Te of K)Yt.has(Te.cfg.room)||Me(Te);for(const Te of K)Me(Te);for(const Te of ct.values()){const ni=kt.has(Te);for(const Jo of Te.lights)Jo.userData.canShadow&&(Jo.castShadow=ni&&(!rt||Jo.type===rt))}return}const pt=[],Tt=new Set;for(const Ht of K){if(pt.length>=re())break;Se(Ht,rt)&&!Tt.has(Ht.cfg.room)&&(pt.push(Ht),Tt.add(Ht.cfg.room))}for(const Ht of K){if(pt.length>=re())break;Se(Ht,rt)&&!pt.includes(Ht)&&pt.push(Ht)}for(const Ht of ct.values()){const kt=pt.includes(Ht);for(const Yt of Ht.lights)Yt.userData.canShadow&&(Yt.castShadow=kt&&(!rt||Yt.type===rt))}const Kt={PointLight:0,SpotLight:0};for(const Ht of pt){const kt=Xe(Ht,rt);kt in Kt&&Kt[kt]++}Ue={level:k.id,only:rt,counts:Kt}}const ae=new Map;for(const U of t.acs){const K=A2(U);ae.set(U.id,K),y.get(U.level).group.add(K.group)}if(m.batch){const U=K=>K.userData?.anim===!0;for(const K of[...ct.values(),...ae.values()])N.push(Ac(K.group,{isScope:U}))}let Ve=[];function et(){for(const[U,{group:K}]of y)K.visible=B.get(U).elevation<=k.elevation;for(const U of[...ct.values(),...ae.values()])U.group.visible=U.cfg.level===k.id;Ve=[...[...ct.values()].filter(U=>U.group.visible).map(U=>U.hit),...[...ae.values()].filter(U=>U.group.visible).map(U=>U.hit),...y.get(k.id).house.floors],je(),$.target.position.set(x.x,k.elevation,x.z),L?.(),A=3}function on(U){const K=Gn(V),rt=Math.sin(K)*3.2+1.5,pt=Math.cos(K)*3.2-1.5,Tt=Gn(U-V),Kt=Math.cos(Tt),Ht=Math.sin(Tt);$.position.set(x.x+rt*Kt+pt*Ht,k.elevation+10,x.z+pt*Kt-rt*Ht)}const Fe=new wv(9348863,724503,.42);R.add(Fe);const $=new Vh(11124991,.6);$.castShadow=!1,$.shadow.mapSize.set(2048,2048);const C=$.shadow.camera;C.left=C.bottom=-w*.85,C.right=C.top=w*.85,C.near=1,C.far=30,et(),$.shadow.bias=-8e-4,$.shadow.normalBias=.04,$.shadow.radius=4,R.add($,$.target);const ot=Gn(t.north||0),ft=new Y(Math.sin(ot),0,-Math.cos(ot)),vt=new Y(Math.cos(ot),0,Math.sin(ot)),At=new Vh(16771010,0);At.castShadow=!0,H=At,At.shadow.mapSize.setScalar(m.sunDetail),Object.assign(At.shadow.camera,{left:-w*.85,bottom:-w*.85,right:w*.85,top:w*.85,near:1,far:40}),At.shadow.bias=-8e-4,At.shadow.normalBias=.04,At.shadow.radius=3,R.add(At,At.target);const Ut=new Map;for(const U of t.openings){if(U.type!=="window")continue;const K=U.from[1]===U.to[1],rt=Math.abs(K?U.to[0]-U.from[0]:U.to[1]-U.from[1]),pt=[(U.from[0]+U.to[0])/2,(U.from[1]+U.to[1])/2],Tt=(Kt,Ht)=>t.roomParts.find(kt=>kt.level===U.level&&Kt>kt.x&&Kt<kt.x+kt.w&&Ht>kt.z&&Ht<kt.z+kt.d);for(const Kt of[1,-1]){const Ht=K?0:Kt,kt=K?Kt:0,Yt=Tt(pt[0]-Ht*.15,pt[1]-kt*.15);!Yt||Tt(pt[0]+Ht*.15,pt[1]+kt*.15)||(Ut.has(Yt.id)||Ut.set(Yt.id,[]),Ut.get(Yt.id).push({nx:Ht,nz:kt,area:rt*Math.max(.3,(U.head??2.1)-(U.sill??.85)),level:U.level,mid:pt,len:rt,sill:U.sill??.85,head:U.head??2.1}))}}const _t=[];for(const[U,K]of Ut){const rt=t.roomParts.filter(Me=>Me.id===U),pt=Math.min(...rt.map(Me=>Me.x)),Tt=Math.max(...rt.map(Me=>Me.x+Me.w)),Kt=Math.min(...rt.map(Me=>Me.z)),Ht=Math.max(...rt.map(Me=>Me.z+Me.d)),kt=B.get(rt[0].level),Yt=new Cl(16773596,0,Math.max(Tt-pt,Ht-Kt)*1.3,1.4);Yt.position.set((pt+Tt)/2,kt.elevation+kt.wallHeight*.75,(Kt+Ht)/2),R.add(Yt),_t.push({light:Yt,wins:K,level:kt.id})}const yt=[];for(const U of Ut.values())for(const K of U){const rt=B.get(K.level),pt=rt.elevation+(K.sill+K.head)/2,Tt=new s0(14674687,0,7,1.05,1,1.6);Tt.position.set(K.mid[0]+K.nx*.25,pt,K.mid[1]+K.nz*.25),Tt.target.position.set(K.mid[0]-K.nx*2.4,rt.elevation,K.mid[1]-K.nz*2.4),Tt.castShadow=!1,Tt.visible=m.windowLight,R.add(Tt,Tt.target),yt.push({beam:Tt,w:K,level:rt.id})}const Bt=(U,K=null)=>{const rt=document.createElement("canvas");rt.width=rt.height=128;const pt=rt.getContext("2d");if(K)pt.fillStyle="rgba(10,14,24,.75)",pt.beginPath(),pt.arc(64,64,46,0,Math.PI*2),pt.fill(),pt.fillStyle=U,pt.font="bold 64px system-ui, sans-serif",pt.textAlign="center",pt.textBaseline="middle",pt.fillText(K,64,68);else{const Kt=pt.createRadialGradient(64,64,0,64,64,64);Kt.addColorStop(0,U),Kt.addColorStop(.25,U),Kt.addColorStop(1,"rgba(255,200,120,0)"),pt.fillStyle=Kt,pt.fillRect(0,0,128,128)}const Tt=new Yi(rt);return Tt.colorSpace=cn,Tt},Zt=new kr(new Ho({map:Bt("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));Zt.scale.setScalar(w*.16),Zt.visible=!1,R.add(Zt);const Nt=new kr(new Ho({map:Bt("#ff6b5a","N"),transparent:!0,depthWrite:!1}));Nt.scale.setScalar(.9),R.add(Nt);const Lt=FM(R,{center:x,span:w,bounds:t.bounds,low:()=>!!m.batch,host:n.parentElement});let te=.42,se=0,fe=null;function nt(){const U=new Y(x.x,k.elevation,x.z);Nt.position.copy(U).addScaledVector(ft,w*.5+.45).setY(k.elevation+.35);const K=fe?Gn(fe.elevation):-1,rt=Math.max(0,Math.sin(K)),pt=Math.min(1,Math.max(0,fe?fe.elevation/25:0)),Tt=fe?Gn(fe.azimuth):0,Kt=ft.clone().multiplyScalar(Math.cos(Tt)).addScaledVector(vt,Math.sin(Tt)).multiplyScalar(Math.cos(K)).setY(Math.sin(K)).normalize();At.position.copy(U).addScaledVector(Kt,18),At.target.position.copy(U);const Ht=Lt.overcast;At.intensity=(rt>0?.6+2.6*pt:0)*(1-.7*Ht);for(const kt of _t){let Yt=0,Me=0;for(const Te of kt.wins)Yt+=Te.area,Me+=Te.area*Math.max(0,Te.nx*Kt.x+Te.nz*Kt.z);kt.light.intensity=rt>0&&kt.level===k.id?pt*(.2*Yt+.8*Me*(1-.8*Ht)):0,kt.light.color.set("#dfe9ff").lerp(new $t("#ffe2b8"),Math.min(1,Me/Math.max(Yt,.01)))}At.color.set("#ff9a52").lerp(new $t("#fff3dc"),pt),$.intensity=.6*(1-pt),te=.42+.3*pt-.08*Ht*pt,Fe.intensity=te;for(const{beam:kt,w:Yt,level:Me}of yt){const Te=Math.max(0,Yt.nx*Kt.x+Yt.nz*Kt.z)*Math.cos(K);kt.intensity=rt>0&&Me===k.id?pt*Yt.area*(2.2+9*Te*(1-.85*Ht)):0,kt.color.set("#dfeaff").lerp(new $t("#ffd7a0"),Math.min(1,Te*1.5))}for(const kt of y.values()){const Yt=kt.house.glass;Yt&&(Yt.emissive.set("#3d5fae").lerp(new $t("#e6f0ff"),pt),Yt.emissiveIntensity=.5+1.1*pt,Yt.opacity=.22+.25*pt)}Fe.color.set("#8ea6ff").lerp(new $t("#bcd4ff"),pt).lerp(new $t("#b9bfca"),.6*Ht*pt),Zt.visible=rt>0&&Ht<.7,Lt.place(k,pt),Zt.position.copy(U).addScaledVector(Kt,w*1.15),Zt.material.color.set("#ffb36b").lerp(new $t("#ffffff"),pt)}nt(),L=nt;let Ot=null,mt=null;function Ft(){if(mt){for(const U of mt.passes)U.dispose?.();mt.dispose(),Ot?.dispose(),mt=null,Ot=null}}function Xt(){mt||(Ot=new Rn(4,4,{type:Fn,samples:4}),mt=new WM(p,Ot),mt.addPass(new $M(R,M)),mt.addPass(new Vo(new ie(4,4),.34,.5,1)),mt.addPass(new qM),mt.setPixelRatio(p.getPixelRatio()),I&&Z&&mt.setSize(I,Z))}let Mt=null;const jt=new ie;function Qt(){Mt||(Mt=new q2(p,{samples:m.glowSamples??0}),p.getDrawingBufferSize(jt),Mt.setSize(jt.x,jt.y))}const We={PointLight:3,SpotLight:2},Pe=4,kn=8,_n={PointLight:0,SpotLight:0},Ki=new Set(yt.map(U=>U.beam));let jn=null,qn=!1,Mn="";const Ci=U=>{for(let K=U.parent;K;K=K.parent)if(!K.visible)return!1;return!0};function Ri(){if(jn||(jn=[],R.traverse(U=>{(U.isPointLight||U.isSpotLight)&&jn.push(U)})),!m.lightBudget){if(qn){for(const U of jn)U.visible=Ki.has(U)?m.windowLight:!0;qn=!1}return}if(qn=!0,m.shadowMix===!1&&H){const U=!!m.sunShadows&&H.intensity>0;H.castShadow!==U&&(H.castShadow=U,p.shadowMap.needsUpdate=!0)}if(m.lampShadows){const U=[...ct.values()].filter(K=>K.cfg.level===k.id&&_e(K)).map(K=>K.cfg.id).join(",")+`|sun:${!!H?.castShadow}`;if(U!==Mn){Mn=U;const K=new Map(qt.map(pt=>[pt,pt.castShadow]));je(!0);let rt=!1;for(const[pt,Tt]of K)pt.castShadow!==Tt&&(pt.shadow.needsUpdate=!0,rt=!0);rt&&(p.shadowMap.needsUpdate=!0)}}for(const U of["PointLight","SpotLight"]){const K=[],rt=[];for(const Tt of jn)if(Tt.type===U){if(Ki.has(Tt)&&!m.windowLight){Tt.visible=!1;continue}Ci(Tt)&&(Tt.intensity>0||Tt.castShadow?K:rt).push(Tt)}K.length>_n[U]&&(_n[U]=Math.min(kn,Math.max(We[U],Math.ceil(K.length/Pe)*Pe))),_n[U]=Math.max(_n[U],We[U]),K.sort((Tt,Kt)=>Kt.castShadow-Tt.castShadow||Kt.intensity-Tt.intensity);let pt=_n[U];for(const Tt of K)Tt.visible=pt>0,pt--;for(const Tt of rt)Tt.visible=pt>0,pt--}}let Bn=null,Qn=[];const Pi={calls:0,tris:0},Li=p.getContext();let gs=0,li=0,vs=null;function Zi(){R.traverse(U=>{U.isLight&&U.shadow?.map&&(U.shadow.map.dispose(),U.shadow.map=null,U.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,A=3}function oo(U){if(U<gs)return;gs=U+2e3;const K=Li.getError();for(let rt=0;rt<8&&Li.getError()!==Li.NO_ERROR;rt++);if(K!==Li.INVALID_OPERATION&&K!==Li.OUT_OF_MEMORY){li=0;return}li++,li===2?(console.warn(`[house3d] GL error ${K} on every frame: freeing and rebuilding the shadow maps`),m.glowLite&&mt&&Ft(),Zi()):li===4&&m.lampShadows&&(vs=`lamp shadows off for this session (GL error ${K})`,console.warn(`[house3d] ${vs}`),m.lampShadows=!1,Mn="",je(),Zi())}const Ds=U=>{const K=Bn?performance.now():0;Bn&&Qn.push(K),Bn&&p.info.reset(),Yo(U),oo(performance.now()),Bn&&(Bn.push(performance.now()-K),Pi.calls=p.info.render.calls,Pi.tris=p.info.render.triangles)},Yo=U=>{Ri();const K=tt.length>0&&p.shadowMap.needsUpdate;if(K)for(const rt of tt)rt.visible=!0;if(m.glow?m.glowLite?(Qt(),Mt.render(R,M)):(Xt(),mt.render(U)):p.render(R,M),K)for(const rt of tt)rt.visible=!1};let ro=0;const St={az:V,el:W,dist:30,target:x.clone(),goal:{az:V,el:W,dist:30,target:x.clone()},zoom:1,focus:null,pan:new Y,framed:x.clone()},bn={az:V,el:W,zoom:1,pan:new Y},Di=(U,K)=>K+((U-K)%360+540)%360-180;let I=1,Z=1,ht=0,S=0,F=0;const J=new Y,it=new Y,lt=new Y,dt=new Y;function ut(U,K){const rt=Gn(U),pt=Gn(K);dt.set(-Math.sin(rt)*Math.cos(pt),-Math.sin(pt),-Math.cos(rt)*Math.cos(pt)),it.set(Math.cos(rt),0,-Math.sin(rt)),lt.crossVectors(it,dt)}function xt(U,K,rt,pt){ut(K,rt);const Tt=U.getCenter(new Y),Kt=Math.max(.3,(Z-ht-S)/Z),Ht=Math.tan(Gn(M.fov/2))*pt*Kt,kt=Math.max(.4,(I-F)/I),Yt=Math.tan(Gn(M.fov/2))*M.aspect*pt*kt;let Me=0;for(let Te=0;Te<8;Te++){J.set(Te&1?U.max.x:U.min.x,Te&2?U.max.y:U.min.y,Te&4?U.max.z:U.min.z).sub(Tt);const ni=J.dot(dt);Me=Math.max(Me,Math.abs(J.dot(it))/Yt-ni,Math.abs(J.dot(lt))/Ht-ni)}return{dist:Me,center:Tt}}function gt(){const U=St.focus;let K,rt=.96;const pt=k.elevation,Tt=k.wallHeight;if(U?.kind==="room"){const Yt=t.rooms.find(Me=>Me.id===U.id);K=new Ti(new Y(Yt.x,pt,Yt.z),new Y(Yt.x+Yt.w,pt+Tt*.75,Yt.z+Yt.d)),rt=.84}else if(U?.kind==="ac"){const Yt=ae.get(U.id),Me=Yt.group.getWorldPosition(new Y),Te=new Y(0,0,1).applyQuaternion(Yt.group.quaternion);K=new Ti().setFromCenterAndSize(new Y(Me.x+Te.x*1.3,pt+1.25,Me.z+Te.z*1.3),new Y(3.6,2.6,3.6)),rt=.92}else{const Yt=k.bounds;K=new Ti(new Y(Yt.minX,pt,Yt.minZ),new Y(Yt.maxX,pt+Tt*.8,Yt.maxZ))}const{dist:Kt,center:Ht}=xt(K,St.goal.az,St.goal.el,rt);St.goal.dist=Kt*St.zoom,St.framed.copy(Ht);const kt=k.bounds;St.goal.target.copy(Ht).add(St.pan),St.goal.target.x=za(St.goal.target.x,kt.minX-Ha,kt.maxX+Ha),St.goal.target.z=za(St.goal.target.z,kt.minZ-Ha,kt.maxZ+Ha),St.pan.subVectors(St.goal.target,Ht)}function bt(U,K,rt){const pt=Gn(St.goal.az),Tt=2*rt*Math.tan(Gn(M.fov/2))/Z,Kt=-K*Tt/Math.max(db,Math.sin(Gn(St.goal.el)));return{x:Math.cos(pt)*U*Tt-Math.sin(pt)*Kt,z:-Math.sin(pt)*U*Tt-Math.cos(pt)*Kt}}let It=!1;function Gt(){const U=Math.abs(Di(St.goal.az,V)-V)>1||Math.abs(St.goal.el-W)>1||Math.abs(St.zoom-1)>.01||St.pan.lengthSq()>.01;U!==It&&(It=U,l(U))}function ee(){St.focus?.kind!=="ac"&&(bn.az=St.goal.az,bn.el=St.goal.el),St.focus||(bn.zoom=St.zoom,bn.pan.copy(St.pan)),Gt()}function ne(U,K=!1){const rt=fn||Le||performance.now()<ti,pt=K?1:1-Math.exp(-U*(rt?28:5.5)),Tt=St.goal,Kt=Math.abs(Tt.az-St.az)+Math.abs(Tt.el-St.el)+Math.abs(Tt.dist-St.dist)*2+St.target.distanceTo(Tt.target)*4,Ht=Z/(2*Math.tan(Gn(M.fov)/2)),kt=w*.5;ro=(Gn(Math.abs(Tt.az-St.az)+Math.abs(Tt.el-St.el))*pt*kt/St.dist+Math.abs(Tt.dist-St.dist)*pt/St.dist*(kt/St.dist)+St.target.distanceTo(Tt.target)*pt/St.dist)*Ht,St.az+=(Tt.az-St.az)*pt,St.el+=(Tt.el-St.el)*pt,St.dist+=(Tt.dist-St.dist)*pt,St.target.lerp(Tt.target,pt),ut(St.az,St.el),M.position.copy(St.target).addScaledVector(dt,-St.dist),M.up.set(0,1,0),M.lookAt(St.target);const Yt=w*1.2+8,Me=St.dist+Yt,Te=Math.max(.3,Math.min(St.dist-Yt,St.dist*.5));(Math.abs(M.far-Me)>Me*.02||Math.abs(M.near-Te)>Te*.1)&&(M.far=Me,M.near=Te,M.updateProjectionMatrix());const ni=Gn(St.az);for(const{house:Jo}of y.values())Jo.view(Math.sin(ni),Math.cos(ni));return on(St.az),Kt>.002}function be(U){let K=!1;for(const{house:rt}of y.values()){const pt=rt.update(U);pt&&(K=!0),pt==="stopped"&&(O=!0)}return K}function Dt(U={}){let K=0;for(const[rt,pt]of ct)pt.apply(e.state.lights[rt],{...U,delay:U.stagger?.25+K++*.06:0}),Q(pt);for(const[rt,pt]of ae)pt.apply(e.state.acs[rt],U);qe()}const Ne=e.on(U=>{U.type!=="tick"&&(U.type==="light"?(ct.get(U.id).apply(e.state.lights[U.id]),Q(ct.get(U.id))):U.type==="ac"?ae.get(U.id).apply(e.state.acs[U.id]):Dt(),qe())}),ce=new Dv,zt=new ie;let xe=null,ue=null;function Qe(U,{zones:K=!1}={}){const rt=n.getBoundingClientRect();zt.set((U.clientX-rt.left)/rt.width*2-1,-((U.clientY-rt.top)/rt.height)*2+1),ce.setFromCamera(zt,M);const pt=ce.intersectObjects(Ve,!1),Tt=pt.find(Kt=>Kt.object.userData.kind!=="room");if(Tt)return Tt.object.userData;if(K){const Kt=[...D].filter(([kt])=>kt.startsWith(`${k.id}|`)).map(([,kt])=>kt);let Ht=null;for(const kt of ce.intersectObjects(Kt,!1)){const Yt=kt.object.userData;if(!Yt.mask||!kt.uv)continue;const Me=Math.min(Yt.W-1,Math.floor(kt.uv.x*Yt.W)),Te=Math.min(Yt.H-1,Math.floor((1-kt.uv.y)*Yt.H));Yt.mask[Me+Te*Yt.W]&&(!Ht||kt.object.renderOrder>Ht.renderOrder)&&(Ht=kt.object)}if(Ht)return{kind:"group",id:Ht.userData.id,x:U.clientX-rt.left,y:U.clientY-rt.top}}return pt.length?pt[0].object.userData:null}const Vt=36;function he(U){const K=n.getBoundingClientRect(),rt=U.clientX-K.left,pt=U.clientY-K.top;zt.set(rt/K.width*2-1,-(pt/K.height)*2+1),ce.setFromCamera(zt,M);const Tt=new Map;for(const Kt of ce.intersectObjects(Ve,!1)){const Ht=Kt.object.userData;Ht.kind!=="room"&&Tt.set(`${Ht.kind}|${Ht.id}`,{kind:Ht.kind,id:Ht.id,d:0})}for(const Kt of[...ct.values(),...ae.values()]){if(!Kt.group.visible||(Kt.anchor(J).project(M),J.z>1))continue;const Ht=Math.hypot((J.x*.5+.5)*I-rt,(-J.y*.5+.5)*Z-pt),kt=Kt.hit.userData,Yt=`${kt.kind}|${kt.id}`;Ht<Vt&&(!Tt.has(Yt)||Tt.get(Yt).d>Ht)&&Tt.set(Yt,{kind:kt.kind,id:kt.id,d:Ht})}return[...Tt.values()].sort((Kt,Ht)=>Kt.d-Ht.d)}function ve(U){return U?.kind==="light"?ct.get(U.id):U?.kind==="ac"?ae.get(U.id):null}function Ct(U){const K=ve(U);return K?(K.anchor(J).project(M),{x:(J.x*.5+.5)*I,y:(-J.y*.5+.5)*Z}):null}function pe(U,K){for(const[rt,pt]of D)rt.endsWith(`|${U}`)&&(pt.userData.goal=K?1:q)}function le(U){if(xe?.kind===U?.kind&&xe?.id===U?.id)return;const rt=ve(xe);rt&&(rt.hoverGoal=0),xe?.kind==="group"&&pe(xe.id,!1),xe=U&&U.kind!=="room"?U:null;const pt=ve(xe);pt&&(pt.hoverGoal=1),xe?.kind==="group"&&pe(xe.id,!0),n.style.cursor=xe?"pointer":ue?.moved?"grabbing":"grab",i(xe?{...xe,...Ct(xe)}:null),qe()}const Ee=new Map;let fn=null,Le=null,Ge=null,an=0,ti=0;const ei=()=>{const[U,K=U]=Ee.values();return[U,K]},ci=()=>{const[U,K]=ei();return Math.max(1,Math.hypot(U.x-K.x,U.y-K.y))},Ii=(U,K)=>{const rt=n.getBoundingClientRect();return{x:U-rt.left-I/2+F/2,y:K-rt.top-Z/2-(ht-S)/2}},_s=()=>{const[U,K]=ei();return Ii((U.x+K.x)/2,(U.y+K.y)/2)},di=U=>{const K=bt(U.x,U.y,St.goal.dist);return{x:St.goal.target.x+K.x,z:St.goal.target.z+K.z}};function Is(U,K){const rt=bt(K.x,K.y,St.goal.dist);St.pan.set(U.x-rt.x-St.framed.x,0,U.z-rt.z-St.framed.z),gt(),ee(),qe()}function Ko(U,K,rt){St.zoom=za(U,lb,cb),gt(),Is(K,rt)}function ze(){fn={fingers:Math.min(2,Ee.size),spread:ci(),zoom:St.zoom,spot:di(_s())}}const pn=()=>Ko(fn.zoom*fn.spread/ci(),fn.spot,_s());b("pointerdown",U=>{n.setPointerCapture(U.pointerId),Ee.set(U.pointerId,{x:U.clientX,y:U.clientY});const K=U.pointerType==="mouse"&&(U.button===1||U.button===2||U.shiftKey);if(Ee.size===2||K){ze(),ue=null,le(null),K&&(n.style.cursor="grabbing");return}if(Ee.size>2)return;ue={x:U.clientX,y:U.clientY,az:St.goal.az,el:St.goal.el,moved:!1};const rt=o?Qe(U,{zones:!0}):null,pt=r?he(U):[];if(rt&&rt.kind!=="room"||pt.length>1){const Tt=ue,Kt={x:U.clientX,y:U.clientY};Tt.hold=setTimeout(()=>{ue!==Tt||Tt.moved||(Tt.held=!0,pt.length>1?r(pt,Kt,"hold"):(ve(rt)?.bump?.(),o(rt)),qe())},450)}}),b("pointermove",U=>{if(Ee.has(U.pointerId)&&Ee.set(U.pointerId,{x:U.clientX,y:U.clientY}),fn){Ee.size>=fn.fingers&&pn();return}if(ue){const K=U.clientX-ue.x,rt=U.clientY-ue.y;!ue.moved&&Math.hypot(K,rt)>5&&(ue.moved=!0,clearTimeout(ue.hold),le(null),n.style.cursor="grabbing"),ue.moved&&(St.goal.az=ue.az-K*.35,St.goal.el=za(ue.el+rt*.3,rb,ab),gt(),ee(),qe());return}le(Qe(U,{zones:!0}))}),b("pointerup",U=>{if(Ee.delete(U.pointerId),fn){Ee.size?Ee.size>=2&&ze():(fn=null,n.style.cursor="grab");return}if(!ue)return;const K=ue.moved||ue.held;if(clearTimeout(ue.hold),ue=null,n.style.cursor="grab",K)return;if(r){const pt=he(U);if(pt.length>1){r(pt,{x:U.clientX,y:U.clientY},"tap"),qe();return}}const rt=Qe(U);if(!rt){s(null);return}rt.kind==="light"&&ct.get(rt.id).bump(),s(rt),qe()}),b("pointercancel",U=>{Ee.delete(U.pointerId),Ee.size?fn&&Ee.size>=2&&ze():(fn=null,n.style.cursor="grab"),ue&&clearTimeout(ue.hold),ue=null}),b("contextmenu",U=>U.preventDefault()),b("pointerleave",()=>{ue||le(null)}),b("wheel",U=>{U.preventDefault();const K=U.ctrlKey||U.metaKey,rt=U.deltaMode===1||U.deltaX===0&&U.wheelDeltaY!==0&&U.wheelDeltaY%120===0;U.timeStamp-an>160&&(Ge=rt?"zoom":"pan"),an=U.timeStamp,ti=performance.now()+200;const pt=U.deltaMode===1?16:1;if(K||Ge==="zoom"){const Kt=Ii(U.clientX,U.clientY);Ko(St.zoom*Math.exp(U.deltaY*pt*(K?.0075:.0015)),di(Kt),Kt);return}const Tt=bt(U.deltaX*pt,U.deltaY*pt,St.goal.dist);St.pan.x+=Tt.x,St.pan.z+=Tt.z,gt(),ee(),qe()},{passive:!1}),b("gesturestart",U=>{if(Ee.size)return;U.preventDefault();const K=Ii(U.clientX,U.clientY);Le={zoom:St.zoom,spot:di(K),m:K}}),b("gesturechange",U=>{Le&&(U.preventDefault(),Ko(Le.zoom/U.scale,Le.spot,Le.m))}),b("gestureend",()=>{Le=null}),n.style.cursor="grab";let zn=0,Us=0,vi=0,ji=!1,$u=V;function qe(U=2){vi=Math.max(vi,U),ji&&!zn&&(Us=performance.now(),$r=0,zn=requestAnimationFrame(Nl))}let Wr=0,$r=0;function K0(U){if(!(m.maxFps>0))return!1;const K=1e3/m.maxFps;return Wr+=$r?U-$r:K,$r=U,Wr<K-1.5?!0:(Wr=Math.min(Wr-K,K),!1)}const Ul=.08,Z0=.5,Zo=()=>Math.min(window.devicePixelRatio||1,m.pixelRatio),Xu=()=>m.motionPixelRatio>0?Math.min(Zo(),m.motionPixelRatio):Zo();let Xr=Ul,ao=0;function qu(U,K=!1,rt=!1){return!K&&U===ao?!1:(ao=U,p.setPixelRatio(U),p.setSize(I,Z,!1),mt?.setPixelRatio(U),mt?.setSize(I,Z),Mt&&(p.getDrawingBufferSize(jt),Mt.setSize(jt.x,jt.y,rt)),!0)}function Nl(U){if(zn=0,K0(U)){ji&&(zn=requestAnimationFrame(Nl));return}const K=Math.min(.05,(U-Us)/1e3);Us=U;let rt=ne(K);Xr=rt&&ro>=Z0||ue?0:Xr+K;const pt=Pt.some(kt=>kt.movie.playing),Tt=Lt.animating;Tt&&(se+=K,se>=1/UM-.004&&(Lt.update(se)&&(rt=!0),Fe.intensity=te+Lt.flash*1.8,se=0)),wt.animating&&(X+=K,X>=1/U2-.004&&(wt.update(X)&&(rt=!0),X=0));const Kt=Xr<Ul||pt||Tt&&m.batch?Xu():Zo(),Ht=Kt>ao&&ao>0&&m.sharpFade>0&&!!Mt&&m.glow&&m.glowLite;qu(Kt,!1,Ht)&&(rt=!0,Ht&&Mt.startFade(m.sharpFade)),Mt?.fading&&(rt=!0),rt=be(K)||rt;for(const kt of ct.values())rt=kt.update(K)||rt;for(const kt of ae.values())rt=kt.update(K)||rt;rt=at.update(K)||rt;for(const kt of D.values()){const Yt=kt.material.opacity,Me=kt.userData.goal;Math.abs(Yt-Me)>.005?(kt.material.opacity=Yt+(Me-Yt)*(1-Math.exp(-K*8)),rt=!0):Yt!==Me&&(kt.material.opacity=Me,rt=!0)}if(A>0||!rt&&(O||Math.abs(St.az-$u)>1)){if(A>0||O)for(const kt of Rt)kt.needsUpdate=!0;p.shadowMap.needsUpdate=!0,A=Math.max(0,A-1),O=!1,$u=St.az,rt=!0}(rt||vi>0)&&(Ds(K),J0(U),vi=Math.max(0,vi-1),xe&&rt&&i({...xe,...Ct(xe)})),ji&&(rt||vi>0||Lt.animating||wt.animating||ao!==Zo()&&!Pt.some(kt=>kt.movie.playing))&&(zn=requestAnimationFrame(Nl))}let Yu=0,Ku=!d;const Ol=[];function J0(U){if(Ku)return;const K=U-Yu;if(Yu=U,K>0&&K<1e3&&Ol.push(K),Ol.length<60)return;Ku=!0;const rt=[...Ol].sort((pt,Tt)=>pt-Tt)[30];rt>50&&d(Math.round(1e3/rt))}function qr(){const U=n.getBoundingClientRect();!U.width||!U.height||(I=U.width,Z=U.height,qu(Xr<Ul?Xu():Zo(),!0),M.aspect=I/Z,M.setViewOffset(I,Z,F/2,-(ht-S)/2,I,Z),M.updateProjectionMatrix(),gt(),qe(3))}const Yr={lights:ct,acs:ae,zoneMeshes:D,get camera(){return M},setInsets(U,K,rt=0){ht=U,S=K,F=rt,qr()},resize:qr,get level(){return k.id},setLevel(U){const K=B.get(U);!K||K===k||(k=K,et(),St.focus&&Ju(St.focus)!==k.id&&(St.focus=null),on(St.az),gt(),ee(),qe(4),a(k.id))},focus(U){const K=U&&Ju(U);K&&K!==k.id&&Yr.setLevel(K),St.focus=U,St.zoom=U?1:bn.zoom,U?St.pan.set(0,0,0):St.pan.copy(bn.pan),St.goal.az=Di(U?.kind==="ac"?Zu(ae.get(U.id).cfg):bn.az,St.goal.az),St.goal.el=U?.kind==="ac"?30:bn.el,gt(),Gt(),qe()},setTimers(U){let K=!1;for(const[rt,pt]of ct)K=pt.setTimer(U.get(rt)||null)||K;K&&qe(2)},setPresence(U,K){at.set(U,K),ct.get(U)?.apply({on:!!(K?.present||K?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),qe(3)},setGraphics(U){const K=m.batch;if(Object.assign(m,U),m.batch!==K&&Lt.refresh(),("pixelRatio"in U||"motionPixelRatio"in U)&&qr(),("glow"in U||"glowLite"in U)&&m.glow&&(m.glowLite?Qt():Xt()),"glowSamples"in U&&Mt&&(Mt.dispose(),Mt=null),m.glowLite&&mt&&Ft(),"shadowMix"in U&&m.shadowMix!==!1&&(At.castShadow=m.sunShadows),"lampShadows"in U||"lampShadowCap"in U||"lightBudget"in U||"shadowMix"in U){Mn="",je();for(const rt of Rt)rt.needsUpdate=!0}if("sunShadows"in U&&(At.castShadow=m.sunShadows),"sunDetail"in U&&(At.shadow.mapSize.setScalar(m.sunDetail),At.shadow.map?.dispose(),At.shadow.map=null),"windowLight"in U)for(const{beam:rt}of yt)rt.visible=m.windowLight;return A=3,p.shadowMap.needsUpdate=!0,qe(4),"antialias"in U&&U.antialias!==p.getContextAttributes()?.antialias||"batch"in U&&!!U.batch!=!!K||"fastShaders"in U&&!!U.fastShaders!==_.oneTapLampShadows||"lightCull"in U&&!!U.lightCull!==_.lightCull},get graphics(){return{...m,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(I),Math.round(Z)],fault:vs}},measure(U=3){return new Promise(K=>{const rt=St.goal.az;let pt=0;const Tt=performance.now(),Kt=Ht=>{pt++,St.goal.az=rt+(Ht-Tt)/1e3*40,gt(),qe(2),Ht-Tt<U*1e3?requestAnimationFrame(Kt):(St.goal.az=rt,gt(),qe(3),K(Math.round(pt/(Ht-Tt)*1e4)/10))};requestAnimationFrame(Kt)})},bench(U=4){return new Promise(K=>{const rt=St.goal.az;Bn=[],Qn=[],p.info.autoReset=!1;const pt=performance.now(),Tt=(Ht,kt)=>{const Yt=[...Ht].sort((Me,Te)=>Me-Te);return Yt.length?Math.round(Yt[Math.min(Yt.length-1,Math.floor(Yt.length*kt))]*10)/10:null},Kt=Ht=>{if(St.goal.az=rt+(Ht-pt)/1e3*40,gt(),qe(2),Ht-pt<U*1e3){requestAnimationFrame(Kt);return}const kt=Bn,Yt=Qn,Me=Yt.slice(1).map((Te,ni)=>Te-Yt[ni]);Bn=null,p.info.autoReset=!0,St.goal.az=rt,gt(),qe(3),K({fps:Math.round(Yt.length/((Ht-pt)/1e3)*10)/10,frameMed:Tt(Me,.5),frameP90:Tt(Me,.9),frameP99:Tt(Me,.99),maxFps:m.maxFps||0,cpuMed:Tt(kt,.5),cpuP90:Tt(kt,.9),calls:Pi.calls,tris:Pi.tris,programs:p.info.programs?.length,lights:jn?.filter(Te=>Te.visible&&Ci(Te)).length??null,fastShaders:{...Gd},renderPixelRatio:ao,graphics:Yr.graphics})};requestAnimationFrame(Kt)})},setBackground(U){R.background?.isColor?R.background.set(U):R.background=new $t(U),qe(2)},setWeather(U){Lt.set(U),nt(),qe(3)},setSun(U){fe=U&&Number.isFinite(U.azimuth)&&Number.isFinite(U.elevation)?U:null,nt(),A=2,qe(3)},setGroups(U){for(const K of D.values())K.parent?.remove(K),K.material.map?.dispose(),K.material.dispose(),K.geometry.dispose();D.clear();for(const K of t.levels){const{group:rt,meshes:pt}=P2(t,U,K);y.get(K.id).group.add(rt);for(const[Tt,Kt]of pt)Kt.userData.goal=q,Kt.material.opacity=q,D.set(`${K.id}|${Tt}`,Kt)}qe(3)},showGroup(U,K){for(const[rt,pt]of D)rt.endsWith(`|${U}`)&&(pt.userData.goal=K?1:q);qe()},highlight(U,K){const rt=ct.get(U);return rt?(rt.cfg.level!==k.id&&Yr.setLevel(rt.cfg.level),rt.highlight(K),qe(),!0):!1},resetView(){bn.az=V,bn.el=W,bn.zoom=1,bn.pan.set(0,0,0),St.zoom=1,St.pan.set(0,0,0),St.goal.az=Di(St.focus?.kind==="ac"?Zu(ae.get(St.focus.id).cfg):V,St.goal.az),St.goal.el=St.focus?.kind==="ac"?30:W,gt(),Gt(),qe()},intro(){Dt({instant:!0});for(const U of ct.values())U.level=0,U.write();for(const U of ae.values())U.power=0;Dt({stagger:!0}),gt(),St.az=St.goal.az-16,St.el=St.goal.el+9,St.dist=St.goal.dist*1.28,St.target.copy(St.goal.target),qe(4)},setRunning(U){ji=U,U?qe(4):zn&&(cancelAnimationFrame(zn),zn=0)},renderer:p,dispose({keepRenderer:U=!1}={}){Ne(),g.abort(),ji=!1,zn&&cancelAnimationFrame(zn),zn=0,Lt.dispose(),Ft(),Ot?.dispose(),Mt?.dispose();for(const pt of N)pt.dispose();if(!U){p.dispose(),p.forceContextLoss();return}const K=new Set,rt=pt=>{pt&&!K.has(pt)&&(K.add(pt),pt.dispose())};R.traverse(pt=>{rt(pt.geometry);for(const Tt of[].concat(pt.material||[]))if(!YM(Tt)){for(const Kt of Object.values(Tt))Kt?.isTexture&&!Kt.userData.shared&&rt(Kt);rt(Tt)}pt.isLight&&pt.shadow?.map&&pt.shadow.dispose()}),R.environment?.isTexture&&rt(R.environment),R.background?.isTexture&&rt(R.background)},settle(U=6){for(let K=0;K<U;K+=.05){ne(.05),be(.05);for(const rt of ct.values())rt.update(.05);for(const rt of ae.values())rt.update(.05)}for(const K of Rt)K.needsUpdate=!0;p.shadowMap.needsUpdate=!0,Ds(0)}},Zu=U=>V+(ub[U.wall]??0);function Ju(U){return U.kind==="room"?t.rooms.find(K=>K.id===U.id)?.level:(U.kind==="ac"?ae:ct).get(U.id)?.cfg.level}return Dt({instant:!0}),qr(),ne(0,!0),Yr}const ub={north:-14,west:14,south:0,east:0};function v(n,t,...e){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),t&&(t instanceof Node||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(const[r,a]of Object.entries(t||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,d]of Object.entries(a))o.style.setProperty(l,d);else o.setAttribute(r,a===!0?"":a);for(const r of e.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const $n=(n,t,e)=>Math.min(e,Math.max(t,n));function yr({min:n,max:t,step:e=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=e}){const d=v("div.slider-fill"),c=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},d,c),u=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const m=b=>{f=b,_(),a(f)},_=()=>{u.style.setProperty("--p",String($n((f-n)/(t-n),0,1)))};new ResizeObserver(()=>u.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=b=>{const R=h.getBoundingClientRect(),M=R.height,T=$n((b.clientX-R.left-M/2)/(R.width-M),0,1),P=n+T*(t-n);return $n(Math.round(P/e)*e,n,t)};h.addEventListener("pointerdown",b=>{h.setPointerCapture(b.pointerId),u.classList.add("dragging");const R=p(b);R!==f&&m(R)}),h.addEventListener("pointermove",b=>{if(!u.classList.contains("dragging"))return;const R=p(b);R!==f&&m(R)});const g=()=>u.classList.remove("dragging");return h.addEventListener("pointerup",g),h.addEventListener("pointercancel",g),_(),{el:u,set(b){b!==f&&!u.classList.contains("dragging")&&(f=b,_())}}}function hb(n,t,e,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(t.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of e){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const d=n.getBoundingClientRect(),c=t.getBoundingClientRect(),h=s.offsetWidth,u=s.offsetHeight,f=c.top-d.top<u+16,m=$n(c.right-d.left-h,10,d.width-h-10);s.style.left=`${m}px`,s.style.top=f?`${c.bottom-d.top+8}px`:`${c.top-d.top-u-8}px`;const _=$n((c.left+c.width/2-d.left-m)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function fb(n){const t=parseInt(String(n).replace("#",""),16);if(Number.isNaN(t))return null;const e=(t>>16&255)/255,i=(t>>8&255)/255,s=(t&255)/255,o=Math.max(e,i,s),r=o-Math.min(e,i,s);let a=0;return r>0&&(o===e?a=(i-s)/r%6:o===i?a=(s-e)/r+2:a=(e-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function Rc(n,t,e=1){const i=s=>{const o=(s+n/60)%6;return Math.round((e-e*t*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Pc=.12;function pb({value:n,onInput:t}){const e=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},e);let s=!1;const o=(d,c,h)=>{i.classList.remove("empty"),e.style.left=`${d*100}%`,e.style.top=`${c*100}%`,e.style.background=h},r=d=>{const c=d&&fb(d);if(!c){i.classList.add("empty");return}o(c.h/360,$n((1-c.s)/(1-Pc),0,1),Rc(c.h,c.s,1))},a=d=>{const c=i.getBoundingClientRect(),h=$n((d.clientX-c.left)/c.width,0,1),u=$n((d.clientY-c.top)/c.height,0,1),f=Rc(Math.min(359.9,h*360),1-u*(1-Pc),1);o(h,u,f),t(f)};i.addEventListener("pointerdown",d=>{try{i.setPointerCapture(d.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(d)}),i.addEventListener("pointermove",d=>{s&&a(d)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",d=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[d.key];if(!c)return;d.preventDefault();const h=$n((parseFloat(e.style.left)||0)/100+c[0],0,1),u=$n((parseFloat(e.style.top)||0)/100+c[1],0,1),f=Rc(Math.min(359.9,h*360),1-u*(1-Pc),1);o(h,u,f),t(f)}),r(n),{el:i,set(d){s||r(d)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P0=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=P0(s);i.appendChild(o)}),i},gb=(n,t={})=>{const i={...mb,...t};return P0(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xf=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lc=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97"}],["path",{d:"M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"}],["path",{d:"M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"}],["path",{d:"M2 21v-4"}],["path",{d:"M7 9h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sw=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dc=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qf=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aw=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lw=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uw=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["line",{x1:"22",x2:"2",y1:"12",y2:"12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pw=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gw=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _w=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xw=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yw=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mw=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bw=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yf=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aw=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cw=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rw=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pw=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lw=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dw=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iw=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kf=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nw=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fw=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hw=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vw=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zf=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jf=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xw=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qw=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jf=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qf=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ep=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],np={wxCloud:Zb,wxCloudSun:Kb,wxCloudMoon:Xb,wxRain:qb,wxDrizzle:Gb,wxStorm:$b,wxSnow:Yb,wxFog:Vb,wxHail:Wb,wxArrow:Ow,wxGauge:dw,wxWind:xS,pin:Pw,power:$w,sun:tp,sofa:aS,film:ow,moon:Nw,door:tw,ceiling:vw,pendant:bw,spots:Yf,floor:xw,table:_w,strip:Qf,chandelier:uw,sconce:Mw,track:cS,linear:Kf,cove:zw,mirror:Xw,garden:rw,downlight:zb,pictureLight:cw,stepLight:lw,uplight:mS,lantern:yw,cluster:_b,ring:yS,flood:tp,utensils:TS,pencil:Gw,wand:RS,car:Pb,evCharger:sw,curtain:Bw,shutter:Ab,cool:rS,heat:qf,dry:iw,fan:Dc,auto:Yw,wind:DS,leaf:Ew,down:Ib,back:Ub,plus:Ww,minus:Kf,thermo:vS,sliders:sS,check:Db,home:pw,settings:Qw,ac:Xf,folder:aw,plug:Zf,dim:pS,bright:fS,tv:wS,bed:Eb,palette:kw,sparkles:Qf,close:IS,shield:tS,link:Tw,copy:jb,chat:Iw,book:Cb,terminal:gS,rotate:Kw,globe:hw,laptop:ww,clock:Hb,box:Lc,download:ew,undo:SS,activity:vb,key:gw,external:bb,camera:Rb,stop:hS,homeassistant:mw,phone:oS,radar:Jf,ok:Bb,alert:kb,next:Nb,unlink:ES,spinner:Cw,bridge:jf,bulb:Yf,list:Aw,trash:MS,fit:Jw,redo:qw,map:Lw,opening:Qb,furniture:yb,layers:Sw,stairs:Fb,rotateCw:Zw,zoomIn:OS,zoomOut:FS,split:uS,duplicate:Jb,window:xb,room:dS,switch:_S,outlet:Zf,ceilingFan:Dc,speaker:lS,soundbar:Sb,appliance:Lc,washer:ep,dryer:ep,fridge:Lc,maximize:Dw,minimize:Uw,lock:Rw,presence:Jf,bike:Tb,floorFan:Dc,zap:NS,arrowDown:Mb,arrowUp:wb,router:jf,network:Fw,wifi:LS,wifiOff:PS,cctv:Lb,hdd:fw,server:jw,leak:nw,gas:qf,co2:Xf,valve:US,siren:eS,warning:bS,volume:AS,muted:CS,play:Vw,pause:Hw,skipBack:nS,skipFwd:iS,up:Ob};function Et(n,t=18,e=1.8){const i=gb(np[n]||np.sparkles);return i.setAttribute("width",t),i.setAttribute("height",t),i.setAttribute("stroke-width",e),i.classList.add("icon"),i}const Xd="house3d.theme",no={acs:{name:"ACS",swatch:["#F47B2A","#C52551","#FBB31A"],accent:"#F47B2A",accentRgb:"244, 123, 42",accentHi:"#FFA56B",accent2:"#C52551",accent3:"#FBB31A",bg:"#0e0b0a",panelRgb:"26, 19, 16",mood:"#2c1509",body:["#7a4a2c","#5c2234","#1b1513"],muted:"rgba(246, 236, 228, 0.6)",faint:"rgba(246, 236, 228, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},crimson:{name:"ACS Crimson",swatch:["#E0446E","#F47B2A","#2b0d17"],accent:"#D93A64",accentRgb:"217, 58, 100",accentHi:"#FF86A6",accent2:"#F47B2A",accent3:"#FBB31A",bg:"#0f090b",panelRgb:"28, 15, 20",mood:"#2e0c18",body:["#6e2a3c","#6a3a22","#1a1215"],muted:"rgba(246, 232, 236, 0.6)",faint:"rgba(246, 232, 236, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},midnight:{name:"Midnight",swatch:["#3d8bff","#17274f","#ffb46b"],accent:"#3d8bff",accentRgb:"61, 139, 255",accentHi:"#6fb0ff",accent2:"#2f7cf6",accent3:"#ffb46b",bg:"#0a0e1a",panelRgb:"14, 18, 30",mood:"#17274f",body:["#5b6f8f","#6e5a4a","#2b3140"],muted:"rgba(222, 230, 247, 0.58)",faint:"rgba(222, 230, 247, 0.34)",display:null},emerald:{name:"Emerald",swatch:["#22b573","#0d2a1d","#f3c969"],accent:"#1fa868",accentRgb:"31, 168, 104",accentHi:"#6fe3a8",accent2:"#0f7a4a",accent3:"#f3c969",bg:"#070f0c",panelRgb:"12, 22, 18",mood:"#0c2a1d",body:["#2f6a52","#5a5a34","#121a17"],muted:"rgba(226, 244, 236, 0.58)",faint:"rgba(226, 244, 236, 0.34)",display:null},royal:{name:"Royal",swatch:["#8b5cf6","#24164a","#f0abfc"],accent:"#7c4dff",accentRgb:"124, 77, 255",accentHi:"#b49bff",accent2:"#5b2fd6",accent3:"#f0abfc",bg:"#0b0915",panelRgb:"20, 15, 36",mood:"#23154a",body:["#4e3d8a","#6a3a5c","#16131f"],muted:"rgba(234, 228, 250, 0.58)",faint:"rgba(234, 228, 250, 0.34)",display:null}},Hu="acs";let qd=Hu;const Yd=new Set;function Kd(){try{return localStorage.getItem(Xd)}catch{return null}}function L0(){const n=Kd();return no[n]?n:no[qd]?qd:Hu}function Zd(){return no[L0()]}function kS(n){return Yd.add(n),()=>Yd.delete(n)}let ip=!1;function BS(){if(ip)return;ip=!0;const n=document.createElement("link");n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&display=swap",document.head.appendChild(n)}function Gu(){const n=L0(),t=no[n],e=document.documentElement.style;document.documentElement.dataset.theme=n,e.setProperty("--accent",t.accent),e.setProperty("--accent-rgb",t.accentRgb),e.setProperty("--accent-hi",t.accentHi),e.setProperty("--accent-2",t.accent2),e.setProperty("--accent-3",t.accent3),e.setProperty("--bg",t.bg),e.setProperty("--panel-rgb",t.panelRgb),e.setProperty("--mood-idle",t.mood),e.setProperty("--muted",t.muted),e.setProperty("--faint",t.faint),e.setProperty("--body-a",t.body[0]),e.setProperty("--body-b",t.body[1]),e.setProperty("--body-c",t.body[2]),t.display?(BS(),e.setProperty("--f-display",t.display)):e.removeProperty("--f-display");for(const i of Yd)i(t,n);return t}function zS(n){return qd=no[n]?n:Hu,Gu()}function sp(n){try{n&&no[n]?localStorage.setItem(Xd,n):localStorage.removeItem(Xd)}catch{}return Gu()}const Gs={isp:{name:"Provider router",icon:"router",hub:!0},router:{name:"Router",icon:"router",hub:!0},switch:{name:"Switch",icon:"network",hub:!0},ap:{name:"Access point",icon:"wifi",hub:!1},camera:{name:"Camera",icon:"cctv",hub:!1},nvr:{name:"Recorder (NVR)",icon:"hdd",hub:!1},server:{name:"Server",icon:"server",hub:!1},device:{name:"Device",icon:"laptop",hub:!1}},D0=new Set(["on","home","online","connected","true","up"]);function HS(n,t){if(!n.entity)return{status:t.has(n.id)?"off":"on",linked:!1};const e=Be()?.states?.[n.entity];return!e||e.state==="unavailable"||e.state==="unknown"?{status:"unknown",linked:!0}:{status:D0.has(String(e.state).toLowerCase())?"on":"off",linked:!0,since:e.last_changed}}function op(n){if(!n)return"";const t=Math.round((Date.now()-new Date(n).getTime())/6e4);return t<1?"just now":t<60?`${t} min ago`:t<1440?`${Math.round(t/60)} h ago`:`${Math.round(t/1440)} d ago`}function GS(n,t){const e=t.network,i=new Set,s=v("div.netmap.hidden",{role:"dialog","aria-label":"Network"}),o=v("div.nm-scroll"),r=v("div.nm-stage"),l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.classList.add("nm-links"),r.append(l),o.append(r);const d=v("div.nm-title"),c=v("div.nm-sum"),h=v("div.nm-speed");s.append(v("div.nm-head",v("div",d,c),h,v("button.round.nm-close",{"aria-label":"Close the network map",onclick:()=>M()},Et("close",18,2.2))),o),n.append(s);let u=0,f=!1;const m=()=>new Map(e.nodes.map(T=>[T.id,T])),_=T=>e.nodes.filter(P=>(P.parent||"internet")===T);function p(){const T=o.clientWidth||s.clientWidth||800,P=T<600,z=P?Math.max(118,Math.floor((T-24-116)/2)):230,E=P?50:52,x=P?58:64,w=P?54:132,B=T/2,k=[],V=A=>{for(const O of _(A))Gs[O.type]?.hub&&(k.push(O),V(O.id))};V("internet");const W=[];let N=120;const H=new Map([["internet",{x:P?36:B,y:46,r:26}]]);if(P){const y=T-78-12,D=56;N=108;for(const L of k){const q=L.type==="isp"?22:26;H.set(L.id,{x:36,y:N+q,r:q,side:!0}),N+=q*2+14;for(const tt of _(L.id).filter(ct=>!Gs[ct.type]?.hub))W.push({n:tt,x:78,y:N,w:y,h:48,side:1}),H.set(tt.id,{x:78,y:N+24,card:!0,bus:36}),N+=D;N+=18}return{W:T,H:N+20,cx:36,hubs:k,placed:W,pos:H,phone:P}}for(const A of k){const O=_(A.id).filter(wt=>!Gs[wt.type]?.hub),y=O.filter((wt,X)=>X%2===0),D=O.filter((wt,X)=>X%2===1),q=Math.max(y.length,D.length,1)*x,tt=N+Math.max(q/2,50),ct=A.type==="isp"?26:34;H.set(A.id,{x:B,y:tt,r:ct});const at=(wt,X)=>wt.forEach((Q,Rt)=>{const qt=tt-(wt.length-1)*x/2+Rt*x-E/2,Pt=X<0?B-w-z:B+w;W.push({n:Q,x:Pt,y:qt,w:z,h:E,side:X}),H.set(Q.id,{x:X<0?Pt+z:Pt,y:qt+E/2,card:!0})});at(y,-1),at(D,1),N=tt+Math.max(q/2,50)+(P?70:74)}return{W:T,H:N+20,cx:B,hubs:k,placed:W,pos:H,phone:P}}function g(){if(!e)return;const T=p(),P=m(),z=new Map(e.nodes.map(y=>[y.id,HS(y,i)])),E=y=>{let D=P.get(y)?.parent;for(;D&&D!=="internet";){if(z.get(D)?.status==="off")return!1;D=P.get(D)?.parent}return!0},x=y=>{const D=z.get(y);return E(y)?D.status:"lost"},w=e.internet?(()=>{const y=Be()?.states?.[e.internet];return y?D0.has(String(y.state).toLowerCase())?"on":"off":"unknown"})():"on";r.style.height=`${T.H}px`,l.setAttribute("viewBox",`0 0 ${T.W} ${T.H}`),l.setAttribute("width",T.W),l.setAttribute("height",T.H);const B=[],k=(y,D,L,q)=>{const tt=T.pos.get(y),ct=T.pos.get(D);if(!tt||!ct)return;let at;if(ct.card&&ct.bus!=null)at=`M${tt.x},${tt.y+(tt.r||0)} L${tt.x},${ct.y-12} Q${tt.x},${ct.y} ${tt.x+12},${ct.y} L${ct.x},${ct.y}`;else if(ct.card){const wt=tt.x+Math.sign(ct.x-tt.x)*(tt.r||0),X=(wt+ct.x)/2;at=`M${wt},${tt.y} C${X},${tt.y} ${X},${ct.y} ${ct.x},${ct.y}`}else at=`M${tt.x},${tt.y+(tt.r||0)} L${ct.x},${ct.y-(ct.r||0)}`;B.push(`<path class="nm-wire ${L}" d="${at}"/><path class="nm-flow ${L}" d="${at}"/>`)};for(const y of e.nodes)k(y.parent||"internet",y.id,`${x(y.id)}${(y.parent||"internet")==="internet"&&w==="off"?" off":""}${Gs[y.type]?.hub?" trunk":""}`);l.innerHTML=B.join("");for(const y of r.querySelectorAll(".nm-node, .nm-card, .nm-globe"))y.remove();const V=T.pos.get("internet");r.append(v(`div.nm-globe.${w}`,{style:{left:`${V.x}px`,top:`${V.y}px`}},Et("globe",24,2),v("span.nm-glabel",`Internet${e.provider?` · ${e.provider}`:""}`)));for(const y of T.hubs){const D=T.pos.get(y.id),L=z.get(y.id),q=x(y.id);r.append(v(`div.nm-node.${q}${y.type==="isp"?".isp":""}${D.side?".side":""}`,{style:{left:`${D.x}px`,top:`${D.y}px`,"--r":`${D.r}px`},onclick:()=>b(y)},v("span.nm-hub",Et(Gs[y.type].icon,y.type==="isp"?20:26,2)),v("span.nm-hlabel",v("b",y.name),v("small",q==="off"?`Down${L.since?` · ${op(L.since)}`:""}`:q==="lost"?"Unreachable":y.model||Gs[y.type].name))))}for(const y of T.placed){const D=z.get(y.n.id),L=x(y.n.id),q=L==="off"?`Not answering${D.since?` · ${op(D.since)}`:""}`:L==="lost"?"Unreachable":L==="unknown"?"No data":[y.n.ip,D.linked?"online":"not monitored"].filter(Boolean).join(" · ");r.append(v(`div.nm-card.${L}${y.side<0?".left":".right"}`,{style:{left:`${y.x}px`,top:`${y.y}px`,width:`${y.w}px`,height:`${y.h}px`},onclick:()=>b(y.n)},v("span.nm-ico",Et(L==="off"&&y.n.type==="ap"?"wifiOff":Gs[y.n.type]?.icon||"laptop",17,2)),v("span.nm-txt",v("b",y.n.name),v("small",q)),v("span.nm-dot")))}const W=e.nodes.filter(y=>x(y.id)==="off"),N=e.nodes.filter(y=>x(y.id)==="lost");d.textContent="Network",c.replaceChildren(w==="off"?v("span.bad","No internet"):W.length?v("span.bad",`${W.length} not working · ${W.map(y=>y.name).join(", ")}${N.length?` · ${N.length} unreachable`:""}`):v("span.ok",`All ${e.nodes.length} devices working`));const H=y=>{const D=y&&Be()?.states?.[y],L=Number(D?.state);return Number.isFinite(L)?Math.round(L):null},A=H(e.download),O=H(e.upload);h.replaceChildren(...A!=null||O!=null?[v("span",Et("arrowDown",14,2.4),`${A??"–"}`),v("span",Et("arrowUp",14,2.4),`${O??"–"}`),v("small","Mbit/s")]:[])}function b(T){T.entity||(i.has(T.id)?i.delete(T.id):i.add(T.id),g())}function R(){e&&(f=!0,s.classList.remove("hidden"),document.documentElement.classList.add("netmap-open"),g(),clearInterval(u),u=setInterval(g,3e3))}function M(){f=!1,s.classList.add("hidden"),document.documentElement.classList.remove("netmap-open"),clearInterval(u)}return window.addEventListener("resize",()=>{f&&g()}),window.addEventListener("keydown",T=>{f&&T.key==="Escape"&&M()}),{open:R,close:M,get isOpen(){return f},available:!!e?.nodes?.length}}const I0={t1:.68,t2:.87,t3:1.06,t4:1.74,t5:2.18,t6:2.35,t7:2.89,from:"August 2026"};function fr(n,t=I0){const e=Math.max(0,n);return e<=50?e*t.t1:e<=100?50*t.t1+(e-50)*t.t2:e<=650?Math.min(e,200)*t.t3+Math.max(0,Math.min(e,350)-200)*t.t4+Math.max(0,e-350)*t.t5:e<=1e3?e*t.t6:e*t.t7}const rp=[50,100,200,350,650,1e3],Tr={ceiling:18,pendant:12,spots:18,floor:10,table:7,strip:9,chandelier:40,sconce:6,track:24,linear:18,cove:9,mirror:12,garden:8,downlight:7,pictureLight:6,stepLight:2,uplight:8,lantern:8,cluster:20,ring:24,flood:30},VS=new Set(["strip","cove","linear"]),WS={tv:90,soundbar:25,speaker:10,fan:45,floorFan:45,ceilingFan:55,washer:500,dryer:2e3,fridge:60,appliance:300,bike:250,evCharger:7e3},U0=1200;function Ic(n){return Number.isFinite(n.watts)&&n.watts>0?n.watts:n.kind==="ac"||n.ac?U0:Tr[n.type]!=null?VS.has(n.type)?Tr[n.type]*(n.length||1):Tr[n.type]:WS[n.type]??0}const $S=(n,t)=>n==="climate"?t!=="off"&&t!=="unavailable"&&t!=="unknown":n==="media_player"?!["off","standby","unavailable","unknown"].includes(t):t==="on";function XS(n,t){const e=t.a||{};return n==="light"?Number.isFinite(e.brightness)?Math.max(.05,e.brightness/255):1:n==="climate"?e.hvac_action?["cooling","heating","drying"].includes(e.hvac_action)?1:e.hvac_action==="fan"?.08:.05:.65:1}async function qS(n,t,e){const i=Be(),s=[...new Set(n.map(l=>l.entity))],o=s.length?await i.callWS({type:"history/history_during_period",start_time:t.toISOString(),end_time:e.toISOString(),entity_ids:s,minimal_response:!1,no_attributes:!1,significant_changes_only:!1}):{};let r=e.getTime();const a=new Map;for(const l of n){const d=o[l.entity]||[],c=l.entity.split(".")[0];let h=0,u=0,f=null,m={};for(let _=0;_<d.length;_++){const p=d[_];p.a&&(m={...m,...p.a});const g=Math.max(t.getTime(),(p.lu??p.lc)*1e3),b=Math.min(e.getTime(),_+1<d.length?(d[_+1].lu??d[_+1].lc)*1e3:e.getTime());if(_===0&&(r=Math.min(r,g)),b<=g||!$S(c,p.s))continue;const R=(b-g)/36e5;h+=R,u+=R*l.watts*XS(c,{a:m}),f=b}a.set(l.id,{hours:h,kwh:u/1e3,lastOn:f})}return{usage:a,firstData:new Date(r)}}async function YS(n,t,e,i){const s=Be(),o=n.filter(h=>h.cat==="Lighting");if(!o.length)return{count:0,kwh:0,byAuto:new Map};let r=[];try{r=await s.callWS({type:"logbook/get_events",start_time:t.toISOString(),end_time:e.toISOString(),entity_ids:[...new Set(o.map(h=>h.entity))]})}catch{}const a=new Map;for(const h of r)a.has(h.entity_id)||a.set(h.entity_id,[]),a.get(h.entity_id).push(h);let l=0,d=0;const c=new Map;for(const h of o){const u=(a.get(h.entity)||[]).sort((f,m)=>f.when-m.when);u.forEach((f,m)=>{if(f.state!=="off"||!(f.context_domain==="automation"||f.context_event_type==="automation_triggered"))return;const _=u.slice(m+1).find(M=>M.state==="on"),p=_?_.when*1e3:e.getTime(),b=Math.min(i,Math.max(0,(p-f.when*1e3)/36e5))*h.watts/1e3;l++,d+=b;const R=f.context_name||"An automation";c.set(R,(c.get(R)||0)+b)})}return{count:l,kwh:d,byAuto:c}}const Vs=n=>`${n>=100?Math.round(n).toLocaleString("en-US"):n.toFixed(n>=10?0:1)} EGP`,Es=n=>`${n>=100?Math.round(n):n.toFixed(n>=10?1:2)} kWh`,Uc=n=>n>=10?`${Math.round(n)} h`:n>=1?`${n.toFixed(1)} h`:`${Math.round(n*60)} min`;function KS(n,t){const e=v("div.netmap.energy.hidden",{role:"dialog","aria-label":"Energy"}),i=v("div.nm-scroll.en-body"),s=v("div.nm-sum"),o=v("div.en-tabs");e.append(v("div.nm-head",v("div",v("div.nm-title","Energy"),s),o,v("button.round.nm-close",{"aria-label":"Close energy",onclick:()=>h()},Et("close",18,2.2))),i),n.append(e);let r=!1,a=0;function l(){const u=Be(),f=[],m=new Set;new Map(t.lights.map(_=>[_.id,_]));for(const _ of t.lights){const p=_.link?.service==="homeassistant"&&_.link.id;if(!p||!u?.states?.[p])continue;let g=Ic(_);if(_.plate&&(g=t.lights.filter(R=>R.poweredBy===_.id).reduce((R,M)=>R+Ic(M),0)||(Number.isFinite(_.watts)?_.watts:0)),!g||["leak","gas","co2","valve","siren","presence","curtain","shutter"].includes(_.type))continue;m.add(p);const b=Tr[_.type]!=null||_.plate&&t.lights.some(R=>R.poweredBy===_.id&&Tr[R.type]!=null);f.push({id:_.id,name:_.name,room:_.room,entity:p,watts:g,cat:b?"Lighting":"Devices",energy:_.energy||null,plan:!0})}for(const _ of t.acs){const p=_.link?.id;!p||!u?.states?.[p]||m.has(p)||(m.add(p),f.push({id:_.id,name:_.name,room:_.room,entity:p,watts:Ic({..._,ac:!0}),cat:"Air conditioning",energy:_.energy||null,plan:!0}))}if(t.energyAll!==!1)for(const[_,p]of Object.entries(u?.states||{})){if(m.has(_))continue;const g=_.split(".")[0];g!=="light"&&g!=="climate"||Array.isArray(p.attributes?.entity_id)||f.push({id:_,name:p.attributes?.friendly_name||_,room:null,entity:_,watts:g==="climate"?U0:10,cat:g==="climate"?"Air conditioning":"Lighting",plan:!1})}return f}async function d(){const u=new Date,f=new Date(u.getFullYear(),u.getMonth()-a,1),m=a?new Date(u.getFullYear(),u.getMonth(),1):u,_=f.toLocaleString("en-US",{month:"long",year:"numeric"});o.replaceChildren(v(`button.pill${a===0?".on":""}`,{onclick:()=>{a=0,d()}},"This month"),v(`button.pill${a===1?".on":""}`,{onclick:()=>{a=1,d()}},"Last month")),s.textContent=`${_} · working it out…`,i.replaceChildren(v("div.en-loading","Reading Home Assistant’s history…"));const p=l();if(!p.length){s.textContent=_,i.replaceChildren(v("div.en-empty","No lamps or ACs linked to Home Assistant yet."));return}let g,b,R;try{({usage:g,firstData:b}=await qS(p,f,m)),R=await YS(p,f,m,t.energySaveCap||2)}catch(at){i.replaceChildren(v("div.en-empty",`Could not read the history: ${at.message||at}`));return}if(!r)return;const M=p.map(at=>({...at,...g.get(at.id)})).filter(at=>at.hours>.01).sort((at,wt)=>wt.kwh-at.kwh),T=M.reduce((at,wt)=>at+wt.kwh,0),P=Math.max(1/24,(m-Math.max(f.getTime(),b.getTime()))/864e5),z=new Date(f.getFullYear(),f.getMonth()+1,0).getDate(),E=(m-f)/864e5,x=b.getTime()-f.getTime()>864e5,w=a===0?T/P*z:T,B=fr(w),k=["Air conditioning","Lighting","Devices"].map(at=>({c:at,kwh:M.filter(wt=>wt.cat===at).reduce((wt,X)=>wt+X.kwh,0)})).filter(at=>at.kwh>0),V=k.find(at=>at.c==="Lighting")?.kwh||0;s.textContent=`${_}${x?` · history from ${b.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}`:""}`;const W=v("div.en-big",v("div.en-stat",v("small",a===0?"Used so far":"Used"),v("b",Es(T)),v("span",`${M.length} devices measured`)),a===0?v("div.en-stat",v("small","By the end of the month"),v("b",Es(w)),v("span",`at today’s pace · ${Math.round(T/P*10)/10} kWh a day`)):null,v("div.en-stat.money",v("small",a===0?"Bill for this (estimate)":"Cost (estimate)"),v("b",Vs(B)),v("span",`home tariff, ${I0.from}`))),N=v("div.en-share",...k.map(at=>v(`div.en-seg.${at.c.split(" ")[0].toLowerCase()}`,{style:{flex:String(at.kwh)},title:`${at.c}: ${Es(at.kwh)}`}))),H=v("div.en-legend",...k.map(at=>v(`span.${at.c.split(" ")[0].toLowerCase()}`,v("i"),`${at.c} ${Math.round(at.kwh/(T||1)*100)}% · ${Es(at.kwh)}`))),A=v("div.en-card.en-save",v("div.en-card-head",Et("leaf",18,2.2),v("b","Saved by automations")),R.count?[v("div.en-save-big",v("b",Es(R.kwh)),v("span",`${Vs(fr(w+R.kwh*(a===0?z/P:1))-B)} · ${Math.round(R.kwh/(V+R.kwh||1)*100)}% of the lighting`)),v("p",`Motion sensors and timers turned lamps off ${R.count} times. Counted as if each lamp would otherwise have stayed on until it was next used, at most ${t.energySaveCap||2} h.`),v("div.en-autos",...[...R.byAuto.entries()].sort((at,wt)=>wt[1]-at[1]).slice(0,4).map(([at,wt])=>v("div",v("span",at),v("b",Es(wt)))))]:v("p","No lamp was switched off by an automation in this period. Motion sensors in corridors, bathrooms and stairs, or an auto-off timer, are where lamps are most often left on.")),O=[],y=M[0];y&&T>0&&O.push(`${y.name} used the most: ${Math.round(y.kwh/T*100)}% (${Es(y.kwh)}, ${Uc(y.hours)}).`);const D=M.filter(at=>at.cat==="Air conditioning");D.length&&O.push(`ACs are ${Math.round(D.reduce((at,wt)=>at+wt.kwh,0)/(T||1)*100)}% of the total. A degree warmer when cooling, and switching them off with the windows or when nobody is in, cut this the most.`);const L=M.filter(at=>at.cat==="Lighting"&&at.hours/Math.max(1,P)>8).slice(0,3);L.length&&O.push(`On more than 8 hours a day: ${L.map(at=>`${at.name} (${Uc(at.hours/Math.max(1,P))}/day)`).join(", ")}. A motion sensor or an auto-off timer would catch these.`);const q=rp.find(at=>w<at&&w>at*.85)??rp.find(at=>w>at&&w<at*1.12);if(a===0&&q){const at=Math.min(w,q-1);O.push(w>q?`On course for ${Math.round(w)} kWh, just over the ${q} kWh line: ${Math.ceil(w-q+1)} kWh less this month would bring the bill to about ${Vs(fr(q-1))} instead of ${Vs(B)}.`:`On course for ${Math.round(w)} kWh, close to the ${q} kWh line: crossing it would raise the bill from about ${Vs(fr(at))} to ${Vs(fr(q+1))}.`)}x&&O.push(`Home Assistant keeps only ${Math.max(1,Math.round(E-(b-f)/864e5))} days of history here, so the month is worked out from them. Keeping 35 days (recorder → purge_keep_days) gives whole months.`);const tt=(at,wt,...X)=>v("div.en-card",v("div.en-card-head",Et(wt,18,2.2),v("b",at)),...X),ct=v("div.en-list",...M.slice(0,40).map(at=>v(`div.en-row.${at.cat.split(" ")[0].toLowerCase()}`,v("span.en-name",v("b",at.name),v("small",`${at.cat}${at.plan?"":" · not on the plan"} · ${at.watts} W`)),v("span.en-h",Uc(at.hours)),v("span.en-k",Es(at.kwh)),v("span.en-c",Vs(at.kwh*(B/(w||1)))))));i.replaceChildren(v("div.en-wrap",W,N,H,v("div.en-grid",A,tt("What would help","sparkles",v("ul.en-tips",...O.map(at=>v("li",at))))),tt("Each device","list",v("div.en-row.en-headrow",v("span.en-name","Device"),v("span.en-h","On"),v("span.en-k","Energy"),v("span.en-c","Cost")),ct),v("p.en-note","Worked out from how long each device was on in Home Assistant and its power (set it per device in the editor; LED lamps and 1.5 HP ACs are assumed otherwise). The cost is the home tariff for this energy alone, not the whole meter.")))}function c(){r=!0,e.classList.remove("hidden"),document.documentElement.classList.add("netmap-open"),d()}function h(){r=!1,e.classList.add("hidden"),document.documentElement.classList.remove("netmap-open")}return window.addEventListener("keydown",u=>{r&&u.key==="Escape"&&h()}),{open:c,close:h}}const Jd="house3d:kiosk",jd="house3d-kiosk",ZS=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,JS=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function N0(){try{const t=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=t?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:t,root:i}}catch{return{}}}function ap(n,t){if(!n||n.getElementById(jd))return!!n;const e=document.createElement("style");return e.id=jd,e.textContent=t,n.appendChild(e),!0}function lp(n){n?.getElementById(jd)?.remove()}const Vu=()=>{try{return localStorage.getItem(Jd)==="1"}catch{return!1}};function O0(){const{main:n,root:t}=N0(),e=ap(n,ZS),i=ap(t,JS);return e&&i}function F0(){const{main:n,root:t}=N0();lp(n),lp(t)}function jS(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function QS(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function tE(){const n=!Vu();try{n?localStorage.setItem(Jd,"1"):localStorage.removeItem(Jd)}catch{}return n?(jS(),{on:n,ok:O0()}):(F0(),QS(),{on:n,ok:!0})}function eE(){if(Vu()){let n=0;const t=setInterval(()=>{(O0()||++n>20)&&clearInterval(t)},250)}window.addEventListener("pagehide",F0)}const sn=(n,...t)=>n.replaceChildren(...t.flat(1/0).filter(e=>e!=null&&e!==!1)),Nc="house3d_auto_",nE=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],Oc=n=>String(Math.abs(n)).padStart(2,"0"),Hr=n=>JSON.parse(JSON.stringify(n??null)),Ze=n=>n==null?[]:Array.isArray(n)?n:[n],as=n=>String(n||"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase());let Ei=null,Ga=null;function Qd(){return Ei?Promise.resolve(Ei):Ga||(Ga=(async()=>{const n=Be(),t=_=>new Promise(p=>{let g=!1;n.connection.subscribeMessage(b=>{g||(g=!0,p(b))},{type:_}).then(b=>setTimeout(()=>b(),1e3)).catch(()=>p({})),setTimeout(()=>{g||(g=!0,p({}))},5e3)}),e=async _=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:_}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([t("trigger_platforms/subscribe"),t("condition_platforms/subscribe"),e("triggers"),e("conditions"),e("services"),e("title")]),d=_=>l[`component.${_}.title`]||as(_),c={...o,...r,...a},h=(_,p,g)=>{const[b,R]=p.split(".");return c[`component.${b}.${_}.${R}.${g}`]},u=Object.entries(i).map(([_,p])=>({key:_,kind:"smart",group:d(_.split(".")[0]),name:h("triggers",_,"name")||as(_.split(".")[1]),desc:h("triggers",_,"description")||"",def:p,field:g=>h("triggers",_,`fields.${g}.name`)||as(g)})),f=Object.entries(s).map(([_,p])=>({key:_,kind:"smart",group:d(_.split(".")[0]),name:h("conditions",_,"name")||as(_.split(".")[1]),desc:h("conditions",_,"description")||"",def:p,field:g=>h("conditions",_,`fields.${g}.name`)||as(g)})),m=[];for(const[_,p]of Object.entries(n.services))for(const[g,b]of Object.entries(p)){const R=`${_}.${g}`;m.push({key:R,kind:"service",group:d(_),name:h("services",R,"name")||b.name||as(g),desc:h("services",R,"description")||b.description||"",def:b,field:M=>h("services",R,`fields.${M}.name`)||b.fields?.[M]?.name||as(M)})}return Ei={triggers:u,conditions:f,actions:m,domainName:d},Ei})(),Ga)}function Wu(){const n=Be(),t=e=>{const i=n.entities?.[e],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(e=>({id:e.entity_id,domain:e.entity_id.split(".")[0],name:e.attributes.friendly_name||e.entity_id,area:t(e.entity_id),dc:e.attributes.device_class||"",unit:e.attributes.unit_of_measurement||""})).sort((e,i)=>(e.area+e.name).localeCompare(i.area+i.name))}const gl=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function k0(n){const t=Ze(n).filter(Boolean);return t.length?e=>t.some(i=>(!i.domain||Ze(i.domain).includes(e.domain))&&(!i.device_class||Ze(i.device_class).includes(e.dc))):()=>!0}function Vr(n,t,{multi:e=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=Wu().filter(i);let r=e?Ze(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),d=v("div.au-chips"),c=()=>{sn(d,...(e?r:r?[r]:[]).map(u=>v("span.au-chip",gl(o.find(f=>f.id===u))||u,v("button",{"aria-label":"Remove",onclick:()=>{r=e?r.filter(f=>f!==u):null,c(),t(r)}},"×")))),a.hidden=!e&&!!r},h=()=>{const u=a.value.trim().toLowerCase(),f=(u?o.filter(m=>`${m.area} ${m.name} ${m.id}`.toLowerCase().includes(u)):o).slice(0,u?10:6);sn(l,...f.map(m=>v("button.au-opt",{onmousedown:_=>_.preventDefault(),onclick:()=>{r=e?[...new Set([...r,m.id])]:m.id,a.value="",sn(l),c(),t(r)}},v("b",m.name),v("small",m.area||m.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>sn(l),150)),c(),v("div.au-picker",d,a,l)}const Un=(n,t,e)=>{const i=v("div.disp-seg"),s=()=>sn(i,...n.map(([o,r])=>v(`button.pill${t()===o?".on":""}`,{onclick:()=>{e(o),s()}},r)));return s(),i},fs=(n,t,{min:e,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:e,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>t(a.target.value===""?void 0:Number(a.target.value))}),qs=(n,t,e="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:e,oninput:s=>t(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:e,oninput:s=>t(s.target.value)});function vl(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const t=String(n).trim().startsWith("-"),[e,i,s]=String(n).replace("-","").split(":").map(Number);return(t?-1:1)*((e||0)*3600+(i||0)*60+(s||0))}const iE=n=>`${n<0?"-":""}${Oc(Math.floor(Math.abs(n)/3600))}:${Oc(Math.floor(Math.abs(n)%3600/60))}:${Oc(Math.abs(n)%60)}`;function Ar(n,t,{signed:e=!1}={}){const i=vl(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>t(iE((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",e?Un([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,fs(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),fs(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),fs(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function Gr(n,t,e=3){const i=v("textarea.rt-input.au-text.au-json",{rows:e,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){t(void 0),i.classList.remove("bad");return}try{t(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function _l(n,t,e){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",fs(t(),e,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return Un([[!0,"Yes"],[!1,"No"]],()=>!!t(),e);case"text":case"state":case"theme":case"conversation_agent":return qs(t(),e,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(t()||"").slice(0,8),oninput:r=>e(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:t()||"",oninput:r=>e(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(t()||"").replace(" ","T").slice(0,16),oninput:r=>e(`${r.target.value.replace("T"," ")}:00`)});case"duration":return Ar(t(),e,{signed:o.mode==="offset"});case"select":{const r=Ze(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,as(a)]);if(o.multiple){const a=()=>Ze(t()),l=v("div.disp-seg"),d=()=>sn(l,...r.map(([c,h])=>v(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const u=a();e(u.includes(c)?u.filter(f=>f!==c):[...u,c]),d()}},h)));return d(),l}return r.length<=8?Un(r,t,e):v("select.rt-input",{onchange:a=>e(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:t()===a},l)))}case"automation_behavior":return o.mode==="condition"?Un([["any","Any one of them"],["all","All of them"]],()=>t()||"any",e):Un([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>t()||"each",e);case"entity":return Vr(t(),e,{multi:!!o.multiple,filter:k0(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Ze(t()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const d=l.target.value;e([1,3,5].map(c=>parseInt(d.slice(c,c+2),16)))}})}case"color_temp":return v("div.au-line",fs(t(),e,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Ze(o.unit_of_measurement),a=t()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return t()||e(a),v("div.au-line",Un([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,e({...a})}),fs(a.value?.number,l=>{a.value={...a.value,number:l},e({...a})},{width:90}),r.length>1?Un(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},e({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return Gr(t(),e)}}function sE(n,t,e){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",e(r),a.required?null:v("small"," optional")),_l(a.selector,()=>t[r],l=>{l===void 0||l===""?delete t[r]:t[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,d]of Object.entries(a.fields))s.push([l,d]);continue}a.required||t[r]!==void 0?(t[r]===void 0&&a.default!==void 0&&(t[r]=Hr(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>t[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},Et("sliders",13),`More options (${s.length})`);for(const[l,d]of s)r.append(o(l,d));i.append(a,r)}return i}const B0=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],z0=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],H0=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],oE={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function rE(n,t){const e=n==="trigger"?Ei.triggers:n==="condition"?Ei.conditions:Ei.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?B0:n==="condition"?z0:H0).map(p=>({...p,group:i,kind:"classic"})),...e],r=oE[n].map(p=>o.find(g=>g.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,g)=>p===i?-1:g===i?1:p.localeCompare(g));let l=null;const d=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=v("div.au-groups"),h=v("div.au-cat");let u=null;const f=p=>{u.remove(),t(p)},m=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),_=()=>{const p=d.value.trim().toLowerCase();sn(c,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,_()}},"Popular"),a.map(b=>v(`button.pill${l===b?".on":""}`,{onclick:()=>{l=b,d.value="",_()}},b)));const g=p?o.filter(b=>`${b.name} ${b.desc} ${b.group} ${b.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(b=>b.group===l):r;sn(h,g.length?g.map(m):v("div.au-note","Nothing found"))};d.addEventListener("input",_),u=v("div.au-overlay",{onclick:p=>{p.target===u&&u.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>u.remove()},Et("close",15))),d,c,h)),_(),document.body.append(u),d.focus()}function aE(n,t){if(t.kind==="classic")return t.make();const e={};for(const[s,o]of Object.entries(t.def.fields||{}))o.required&&o.default!==void 0&&(e[s]=Hr(o.default));if(n==="action"){const s={action:t.key};return t.def.target&&(s.target={entity_id:[]}),Object.keys(e).length&&(s.data=e),s}const i={[n]:t.key};return t.def.target&&(i.target={entity_id:[]}),i.options=e,i}function lE(n,t){if(n==="action"){const o=t.action||t.service;if(o){const l=Ei.actions.find(d=>d.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in t)||(t.condition?"condition":"");return{title:H0.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const e=t[n]||t.platform,i=(n==="trigger"?Ei.triggers:Ei.conditions).find(o=>o.key===e);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&e==="state"&&Ze(t.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?B0:z0).find(o=>o.key===e)?.name||as(e),sub:"Classic",classic:e}}const Va=new WeakSet,cE=n=>{const t=Ze(n.target?.entity_id??n.entity_id);if(!t.length)return"";const e=Be()?.states||{},i=s=>e[s]?.attributes?.friendly_name||s;return t.length===1?i(t[0]):`${i(t[0])} +${t.length-1}`};function bi(n,t){const e=v("div.au-steps"),i=(o,r)=>{const a=lE(n,o),l=o.enabled===!1,d=Va.has(o),c=cE(o),h=()=>{d?Va.delete(o):Va.add(o),s()};return v(`div.au-step${l?".off":""}${d?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:d?"Open":"Fold",onclick:h},Et(d?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{t.splice(r-1,0,t.splice(r,1)[0]),s()}},Et("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},Et(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{t.splice(r+1,0,Hr(o)),s()}},Et("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{t.splice(r,1),s(),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},Et("close",13)))),d?null:G0(n,o,a))};function s(){sn(e,t.map(i),v("button.pill.au-add",{onclick:async()=>{await Qd(),rE(n,o=>{t.forEach(a=>Va.add(a));const r=aE(n,o);t.push(r),s(),requestAnimationFrame(()=>e.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},Et("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),e}function dE(n,t){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),Vr(Ze(n.target.entity_id),e=>{n.target.entity_id=e},{multi:!0,filter:k0(t?.entity),placeholder:"Add devices… (search by room or name)"}))}const xl=(n,t)=>{if(t){for(const e of Object.keys(n))delete n[e];Object.assign(n,t)}};function G0(n,t,e){if(e.it){const i=n==="action"?t.data||={}:t.options||={};return v("div.au-fields",e.it.def.target?dE(t,e.it.def.target):null,sE(e.it.def.fields,i,e.it.field))}if(n==="trigger")switch(e.classic){case"time":return v("div.au-field",v("label","At"),_l({time:{}},()=>t.at,i=>{t.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),Un([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>t.hours==="/1"?"hour":t.minutes,i=>{i==="hour"?(t.hours="/1",t.minutes=0):(delete t.hours,t.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),Vr(Ze(t.entity_id),i=>{t.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),qs(t.from,i=>{i?t.from=i:delete t.from},"any"),v("span","To"),qs(t.to,i=>{i?t.to=i:delete t.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),Ar(t.for,i=>{vl(i)?t.for=i:delete t.for})));case"numeric_state":return V0(t);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),qs(Ze(t.command).join(`
`),i=>{t.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return Un([["start","Starts"],["shutdown","Shuts down"]],()=>t.event,i=>{t.event=i});case"template":return v("div.au-field",v("label","Template"),qs(t.value_template,i=>{t.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return Gr(t,i=>xl(t,i),4)}if(n==="condition"||e.block==="condition")return uE(t);switch(e.block){case"delay":return v("div.au-field",v("label","Wait for"),Ar(t.delay,i=>{t.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),bi("trigger",t.wait_for_trigger=Ze(t.wait_for_trigger)),v("div.au-field",v("label","Give up after"),Ar(t.timeout,i=>{vl(i)?t.timeout=i:delete t.timeout})),v("div.au-field",v("label","If it gives up"),Un([[!0,"Carry on"],[!1,"Stop"]],()=>t.continue_on_timeout!==!1,i=>{t.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),bi("condition",t.if=Ze(t.if)),v("div.au-sub","Then"),bi("action",t.then=Ze(t.then)),v("div.au-sub","Else (optional)"),bi("action",t.else=Ze(t.else)));case"repeat":{const i=t.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>sn(o,s()==="count"?v("div.au-line",v("span","Times"),fs(i.count,a=>{i.count=a||1},{min:1,width:70})):bi("condition",i[s()]=Ze(i[s()])));return r(),v("div.au-fields",Un([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),bi("action",i.sequence=Ze(i.sequence)))}case"parallel":return bi("action",t.parallel=Ze(t.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),qs(t.stop,i=>{t.stop=i}));default:return Gr(t,i=>xl(t,i),4)}}function V0(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),Vr(Ze(n.entity_id),t=>{n.entity_id=t},{multi:!0,filter:t=>["sensor","number","input_number","climate"].includes(t.domain)})),v("div.au-line",v("span","Above"),fs(n.above,t=>{t===void 0?delete n.above:n.above=t}),v("span","Below"),fs(n.below,t=>{t===void 0?delete n.below:n.below=t})))}function uE(n){const t=n.condition;if(t==="state"&&Ze(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(t==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),Vr(Ze(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),Un([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),Ar(n.for,i=>{vl(i)?n.for=i:delete n.for})));if(t==="numeric_state")return V0(n);if(t==="time"){const i=()=>Ze(n.weekday),s=v("div.disp-seg"),o=()=>sn(s,...nE.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(d=>d!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),_l({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),_l({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(t==="and"||t==="or"||t==="not")return bi("condition",n.conditions=Ze(n.conditions));if(t==="template")return v("div.au-field",v("label","Template"),qs(n.value_template,i=>{n.value_template=i},"",!0));if(t==="sun")return v("div.au-line",v("span","After"),Un([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),Un([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const e=Ei.conditions.find(i=>i.key===t);return e?G0("condition",n,{it:e}):Gr(n,i=>xl(n,i),4)}function hE(){const n=Wu(),t=n.filter(l=>l.domain==="light"),e=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(Be()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=t.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=e&&(t.find(l=>l.area&&l.area===e.area)||t[0]);return[t[0]&&{title:`Tell me when ${gl(t[0])} turns on`,cfg:{alias:`${t[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[t[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${gl(t[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${e.area||e.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[e.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},t.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}}]}},t.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const W0=()=>Object.keys(Be()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function fE(n){const t=Be(),e=W0();if(!e)throw new Error("no-ai");const i=Wu().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${gl(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(t.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await t.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:e},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function pE(n,t){const e=Be();if(!e?.callApi||!e.user?.is_admin){sn(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}Qd();function i(){sn(t.headSlot);const o=Object.values(e.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(Nc)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(Nc)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),d=v("button.pill.primary",{onclick:()=>h()},Et("sparkles",14),"Make it"),c=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){t.toast("Write your idea first");return}if(!W0()){sn(c,Et("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}d.disabled=!0,sn(c,Et("spinner",14),v("span","Thinking…"));try{const m=await fE(f);sn(c),t.toast("Here is a draft: check it, then Save"),s(m,null)}catch(m){sn(c,Et("alert",14),v("span",`The AI could not make it: ${m?.message||m}. Try saying it differently, or build it below.`))}finally{d.disabled=!1}}const u=(f,m)=>{const _=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",Et("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",_?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{e.callService("automation","trigger",{entity_id:f.entity_id}),t.toast("Running")}},Et("play",15)),v(`button.round${_?".on":""}`,{title:_?"Turn off":"Turn on",onclick:async()=>{await e.callService("automation",_?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},Et("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await e.callApi("GET",`config/automation/config/${p}`),p)}catch{t.toast("This one is in YAML: edit it in Home Assistant")}}},Et("pencil",15)):null,m?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await e.callApi("DELETE",`config/automation/config/${p}`),t.toast("Deleted"),setTimeout(i,600))}},Et("trash",15)):null)};sn(n,v("div.au-ai",l,v("div.au-ai-row",d,v("button.pill",{onclick:()=>s(null,null)},Et("plus",14),"Build step by step"))),c,v("div.field-label",v("span","Ideas")),v("div.au-ideas",hE().map(f=>v("button.au-idea-btn",{onclick:()=>s(Hr(f.cfg),null)},Et("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>u(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>u(f,!1))):null)}async function s(o,r){sn(n,v("div.au-note",Et("spinner",14)," Loading Home Assistant’s triggers and actions…")),await Qd();const a=o?Hr(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Ze(a.triggers??a.trigger),delete a.trigger,a.conditions=Ze(a.conditions??a.condition),delete a.condition,a.actions=Ze(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),d=v("div.au-editor");let c=!1;const h=()=>{if(c){sn(d,Gr(a,R=>xl(a,R),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),m=v("div.field-label.au-sec",v("span","2 · And if (optional)")),_=v("div.field-label.au-sec",v("span","3 · Then do")),p=R=>R.scrollIntoView({block:"start",behavior:"smooth"}),g=v("div.au-jump"),b=()=>sn(g,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(m)},"And if"),v("button.pill",{onclick:()=>p(_)},"Then do"));b(),d.addEventListener("au-changed",b),sn(d,g,f,bi("trigger",a.triggers),m,bi("condition",a.conditions),_,bi("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),Un([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,R=>{a.mode=R}))};async function u(){if(!String(a.alias||"").trim()){t.toast("Give it a name"),l.focus();return}if(!a.triggers.length){t.toast("Add at least one trigger (When)");return}if(!a.actions.length){t.toast("Add at least one action (Then do)");return}const f=await e.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),m=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(m){t.toast(`Check “${m==="triggers"?"When":m==="conditions"?"And if":"Then do"}”: ${f[m].error}`);return}const _=r||`${Nc}${Date.now().toString(36)}`;try{await e.callApi("POST",`config/automation/config/${_}`,{...a,id:_,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),t.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){t.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}sn(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),Un([[!1,"Simple"],[!0,"JSON"]],()=>c,f=>{c=f,h()})),d,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:u},Et("check",15),"Save"))),sn(t.headSlot,v("button.pill.primary.rt-save-top",{onclick:u},Et("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&d.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const Fc=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),mE=["sun","moon","bed","sofa","film","utensils","door","sparkles"],tu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],gE=[-60,-30,-15,0,15,30,60],vE=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function $0(n){if(!n||n.kind==="none")return"Button only";const t=!n.days||n.days.length===7?"every day":tu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${t}`;const e=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${e} · ${t}`}function _E(n,t){const e={};for(const[i,s]of Object.entries(n)){const o=t.lightCfg.get(i),r=o&&Nn(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?e[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?e[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:e[r]={state:s.on?"on":"off"}}return e}function xE(n){if(!n||n.kind==="none")return null;const t=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,e=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:t(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[e],conditions:i}}async function cp(n,t,{remove:e=!1}={}){const i=Be();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(e)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=_E(n.lights,t);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=xE(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${$0(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function dp(){return structuredClone(await Tp()||await cu())}function yE(n,t,e,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=e.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const d=v("div.disp-seg.rt-tabs"),c=()=>d.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([R,M])=>v(`button.pill${l===R?".on":""}`,{onclick:()=>{l=R,c(),h()}},M))),h=()=>l==="autos"?pE(s,{toast:e.toast,headSlot:r}):p(),u=[a,d,s],f=n.lights.filter(R=>!R.dumb&&!(R.plate&&!Nn(R))),m=new Map(n.rooms.map(R=>[R.id,R.name])),_=new Map;for(const R of f)_.has(R.room)||_.set(R.room,[]),_.get(R.room).push(R);function p(){r.replaceChildren();const R=n.scenes;Fc(s,v("button.pill.primary.rt-new",{onclick:()=>{g(null)}},Et("plus",15),"New scene"),R.length?v("div.rt-list",R.map(M=>v("div.rt-row",v("span.rt-ic",Et(M.icon,18)),v("div.rt-txt",v("b",M.name),v("small",M.routine?$0(M.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{t.applyScene(M.id),e.toast(`${M.name} on`)}},Et("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>g(M)},Et("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>b(M)},Et("trash",15))))):null,v("div.sheet-note",Et("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function g(R){const M=R?structuredClone({...R,routine:R.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},T=M.routine.when;T.days||=tu.map(([O])=>O),T.at||="22:30",T.offset??=0;const P=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:O=>{M.name=O.target.value}}),z=v("div.disp-seg"),E=()=>z.replaceChildren(...mE.map(O=>v(`button.pill.rt-icon${M.icon===O?".on":""}`,{onclick:()=>{M.icon=O,E()}},Et(O,16)))),x=v("div.rt-devices"),w=()=>x.replaceChildren(...[..._].map(([O,y])=>v("div.rt-room",v("div.rt-room-head",v("b",m.get(O)||O),v("button.pill",{onclick:()=>{for(const D of y)M.lights[D.id]={on:!0,...D.capabilities.includes("brightness")?{brightness:1}:{}};w()}},"All on"),v("button.pill",{onclick:()=>{for(const D of y)M.lights[D.id]={on:!1};w()}},"All off"),v("button.pill",{onclick:()=>{for(const D of y)delete M.lights[D.id];w()}},"Not in scene")),y.map(D=>{const L=M.lights[D.id],q=L?L.on?"on":"off":"skip",tt=at=>{at==="skip"?delete M.lights[D.id]:at==="off"?M.lights[D.id]={on:!1}:M.lights[D.id]={on:!0,...D.capabilities.includes("brightness")?{brightness:L?.brightness??1}:{}},w()},ct=q==="on"&&D.capabilities.includes("brightness")?yr({min:5,max:100,step:1,value:Math.round((L.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:at=>{M.lights[D.id].brightness=at/100}}).el:null;return v(`div.rt-dev${q!=="skip"?".picked":""}`,{"data-id":D.id},v("div.rt-dev-top",v("span.rt-dev-ic",Et(D.type,15)),v("span.rt-dev-name",D.name,Nn(D)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([at,wt])=>v(`button.pill${q===at?".on":""}`,{onclick:()=>tt(at)},wt)))),ct)})))),B=v("div.disp-seg"),k=v("div.rt-when"),V=()=>{B.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([y,D])=>v(`button.pill${T.kind===y?".on":""}`,{onclick:()=>{T.kind=y,V()}},D)));const O=v("div.disp-seg",tu.map(([y,D])=>v(`button.pill${T.days.includes(y)?".on":""}`,{onclick:()=>{T.days=T.days.includes(y)?T.days.filter(L=>L!==y):[...T.days,y],T.days.length||(T.days=[y]),V()}},D)));Fc(k,T.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:T.at,oninput:y=>{T.at=y.target.value||"22:30"}}):null,T.kind==="sunset"||T.kind==="sunrise"?v("div.disp-seg",gE.map(y=>v(`button.pill${T.offset===y?".on":""}`,{onclick:()=>{T.offset=y,V()}},y===0?"On time":`${y>0?"+":"−"}${Math.abs(y)} min`))):null,T.kind!=="none"?v("div.field-label",v("span","Days")):null,T.kind!=="none"?O:null)},W=new Set(f.map(O=>O.id)),N=t.on(O=>{if(!x.isConnected){N();return}if(O.type!=="light"||!W.has(O.id))return;const y=f.find(q=>q.id===O.id),D=t.state.lights[O.id];M.lights[O.id]=D.on?{on:!0,...y.capabilities.includes("brightness")&&D.brightness!=null?{brightness:D.brightness}:{}}:{on:!1},w();const L=x.querySelector(`[data-id="${CSS.escape(O.id)}"]`);L&&(L.scrollIntoView({block:"nearest",behavior:"smooth"}),L.classList.add("flash"),setTimeout(()=>L.classList.remove("flash"),900))}),H=v("button.pill.primary",{onclick:()=>A()},Et("check",15),"Save");async function A(){if(!M.name.trim()){e.toast("Give the scene a name"),P.focus();return}if(!Object.keys(M.lights).length){e.toast("Pick at least one light (On or Off)");return}H.disabled=!0;try{const O=await dp();O.scenes||=[],M.name=M.name.trim(),M.id||=`${vE(M.name)}_${Math.random().toString(36).slice(2,6)}`;const y={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...T}}};T.kind==="none"&&(y.routine.when={kind:"none"});const D=O.scenes.findIndex(q=>q.id===M.id);D>=0?O.scenes[D]={...O.scenes[D],...y}:O.scenes.push(y);const L=await cp(y,t);await qc(O),e.toast(L.skipped?"Saved in House 3D (Home Assistant automations need an admin)":L.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${L.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(O){H.disabled=!1,e.toast(`Could not save: ${O?.message||O}`)}}Fc(s,v("div.field-label",v("span","Name")),P,v("div.field-label",v("span","Icon")),z,v("div.field-label",v("span","Lights")),v("div.rt-tip",Et("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{M.lights={};for(const O of f){const y=t.state.lights[O.id];y?.on&&(M.lights[O.id]={on:!0,...O.capabilities.includes("brightness")&&y.brightness!=null?{brightness:y.brightness}:{}})}w(),e.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const O of f)M.lights[O.id]={on:!1};w()}},"Everything off"),v("button.pill",{onclick:()=>{M.lights={},w()}},"Clear")),x,v("div.field-label",v("span","When")),B,k,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),H)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>A()},Et("check",15),"Save")),E(),w(),V(),P.focus()}async function b(R){if(confirm(`Delete “${R.name}”? Its Home Assistant scene and automation go too.`))try{const M=await dp();M.scenes=(M.scenes||[]).filter(T=>T.id!==R.id),await cp(R,t,{remove:!0}),await qc(M),e.toast(`${R.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){e.toast(`Could not delete: ${M?.message||M}`)}}return c(),h(),{nodes:u,update(){}}}const eu={none:"",good:"Good",fair:"Fair",poor:"Poor",bad:"Bad"},$s=(n,t)=>Number.isFinite(t?.value)?t.value:n.link?.id?null:t?.on?1480:620,nu=n=>`${Math.round(n).toLocaleString("en-US")} ppm`,kc={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},ME={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},bE={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},up=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],wE="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",hp="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",SE="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",pr=new $t("#17274f"),EE=["curtain","shutter","car","evCharger","bike"],TE=n=>!n.device&&!n.plate&&!EE.includes(n.type),Xs=new $t,Bc=n=>`#${n.getHexString()}`;function Wa(n,t){if(n.type==="bike"||n.type==="car")return t.on?"Charging":"Not charging";if(n.type==="evCharger")return t.on?"Charging":"Idle";if(n.cover)return t.on?n.capabilities.includes("brightness")?`Open ${Math.round(t.brightness*100)}%`:"Open":"Closed";if(n.type==="leak")return t.on?"Water detected":"Dry";if(n.type==="gas")return t.on?"Gas detected":"Clear";if(n.type==="co2"){const e=$s(n,t);return e!=null?`${nu(e)} · ${eu[zr(e)]} air`:"No reading"}if(n.type==="valve")return t.on?"Open":"Closed";if(n.type==="siren")return t.on?"Sounding":"Silent";if(!t.on)return"Off";if(n.type==="ceilingFan"){const e=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return e&&i?"On · light and fan":e?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(t.brightness*100)}%`:"On"}function AE(n,t){const e=$n((n-t.min)/(t.max-t.min),0,1);return Xs.set("#1c4fc0").lerp(new $t("#8a3d12"),e).clone()}function CE(n,t,e,{onFocus:i,onMenu:s,onSunMode:o=null}){pr.set(Zd().mood);const{state:r}=e,a={room:"all",sheet:null,level:t.levels[0].id};let l=null;const d=new Map(t.rooms.map(S=>[S.id,S.name])),c=t.lights.filter(S=>!S.plate&&!S.dumb&&!S.device);let h=new Map,u=new Map;const f=[];function m(S,F){const J=S.members.filter(it=>e.lightCfg.get(it)?.critical);if(!J.length){g.toggle(S,F);return}for(const it of S.members)J.includes(it)||e.setLight(it,{on:F});ae(`${S.name}: left ${J.map(it=>e.lightCfg.get(it).name).join(", ")} as it is (critical)`)}let _=0;const p=S=>(S?.link?.id||"").startsWith("media_player.");let g=null,b=new Map;const R=new Map(t.rooms.map(S=>[S.id,S.level])),M=t.levels.length>1,T=v("canvas",{tabindex:-1}),P=v("div.tooltip"),z=v("div.home-sub"),E=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:Ot},Et("power",21,2.2)),x=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(x)},Et("settings",17)),w=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(w,"scan")},Et("camera",17)),B=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(B,"kiosk")},Et(Vu()?"minimize":"maximize",17));let k=null,V=null;const W=v("button.round",{title:"Energy","aria-label":"Energy",onclick:()=>{V?.open()}},Et("zap",17)),N=v("button.round",{title:"Network map","aria-label":"Network map",hidden:!t.network,onclick:()=>{k?.open()}},Et("network",17)),H=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>Mn({kind:"routines",tab:"autos"})},Et("wand",17)),A={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},O=v("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function y(S){const[F,J]=A[S]||A.auto;O.title=J,O.dataset.mode=S,O.replaceChildren(Et(F,17))}y("auto");const D=v("div.alarms",{hidden:!0,role:"alert"});let L="";const q=S=>d.get(S.room)||"";function tt(S,F){const J=t.lights.filter(lt=>lt.type==="valve"&&lt.medium==="gas"==(F==="gas")),it=J.filter(lt=>lt.room===S.room);return it.length?it:J}function ct(){const S=[];for(const it of t.lights){if(!it.safety||it.type==="valve")continue;const lt=r.lights[it.id];lt?.on&&(it.type==="co2"&&($s(it,lt)??0)<v0||S.push(it))}const F=S.map(it=>it.id).join("|")+"#"+t.lights.filter(it=>it.type==="valve").map(it=>r.lights[it.id].on?1:0).join("")+"#"+S.map(it=>Math.round($s(it,r.lights[it.id])||0)).join(",");if(F===L)return;S.some(it=>!L.split("#")[0].split("|").includes(it.id)),L=F,D.hidden=!S.length,document.documentElement.classList.toggle("alarming",S.length>0);const J=(it,lt)=>{const dt=tt(it,lt);if(!dt.length)return v("span.al-note",`No ${lt} valve on the plan`);const ut=dt.filter(xt=>r.lights[xt.id].on);return ut.length?v("button.al-act",{onclick:()=>{for(const xt of ut)e.setLight(xt.id,{on:!1}),l?.highlight(xt.id,4)}},Et("valve",15,2.2),`Close ${lt} valve`):v("span.al-done",Et("ok",14,2.4),`${lt==="gas"?"Gas":"Water"} valve closed`)};D.replaceChildren(...S.map(it=>{const lt=r.lights[it.id],dt=Nn(it)?"":" (test)",[ut,xt,gt]=it.type==="leak"?["leak",`Water leak · ${q(it)}${dt}`,J(it,"water")]:it.type==="gas"?["gas",`Gas leak · ${q(it)}${dt}`,J(it,"gas")]:it.type==="co2"?["co2",`CO₂ ${nu($s(it,lt))} · ${eu[zr($s(it,lt))]} air · ${q(it)}${dt}`,v("span.al-note","Open a window")]:["siren",`${it.name} sounding${dt}`,v("button.al-act",{onclick:()=>{e.setLight(it.id,{on:!1})}},"Stop")];return v(`div.al-item.al-${it.type}`,v("button.al-what",{onclick:()=>{Lt(it.room),l?.highlight(it.id,5)}},v("span.al-icon",Et(ut,17,2.2)),v("b",xt)),gt)}))}const at=v("div.weather",{hidden:!0}),wt={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},X={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},Q=["N","NE","E","SE","S","SW","W","NW"],Rt=(S,F=0)=>Number.isFinite(Number(S))?Number(S).toFixed(F):null;function qt(S){if(!S||t.showWeather===!1){at.hidden=!0;return}at.hidden=!1;const F=Rt(S.temperature),J=Rt(S.windSpeed),it=Number.isFinite(Number(S.windBearing))?Q[Math.round(Number(S.windBearing)/45)%8]:"",lt=Et("wxArrow",12,2.2);it&&(lt.style.transform=`rotate(${(Number(S.windBearing)+180)%360}deg)`);const dt=(t.city||S.city||"").trim(),ut=[dt?v("span.wx-city",{title:"City"},Et("pin",13),dt):null,v("span.wx-now",Et(wt[S.condition]||"wxCloud",17),v("b",F!=null?`${F}°`:"–"),v("span.wx-cond",X[S.condition]||S.condition)),J!=null?v("span.wx-item",{title:"Wind"},Et("wind",14),`${J} ${S.windUnit}`,it?v("span.wx-dir",lt,it):null):null,Rt(S.humidity)!=null?v("span.wx-item",{title:"Humidity"},Et("dry",14),`${Rt(S.humidity)}%`):null].filter(Boolean);at.replaceChildren(...ut),at.classList.toggle("stale",!!S.stale),at.title=S.stale?`Weather service not answering. Last reading ${new Date(S.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:S.name?`Weather: ${S.name}`:"Weather"}const Pt=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(Pt,"layout")},Et("split",17)),de=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(de,"agent")},Et("sparkles",13,2.2),v("span","AI")),me=v("div.scenes"),re=v("div.groups");re.style.display="none";const _e=v("div.rooms"),De=v("span.title"),Se=v("div.grid"),Ue=v("section.panel",me,re,_e,v("div.list-head",De,v("button.pill",{onclick:()=>nt(!0)},"All on"),v("button.pill",{onclick:()=>nt(!1)},"All off")),v("div.devices",Se));t.hideRoomList&&Ue.classList.add("no-list");const Xe=v("section.sheet.hidden");Xe.inert=!0;const je=v("div.panel-toast");function ae(S,F=null){je.replaceChildren(...F?[v("span.toast-ai",Et("sparkles",13,2.2),F),v("span",S)]:[S]),je.classList.toggle("ai",!!F),je.classList.add("show"),clearTimeout(je.timer),je.timer=setTimeout(()=>je.classList.remove("show"),3200)}const Ve=v("div.confirm.hidden"),et=v("div.ring.hidden"),on=new Map,Fe=v("div.floors",{role:"group","aria-label":"Floors",hidden:!M},t.levels.map(S=>{const F=v("span.count.zero","0"),J=v("button.floor",{"aria-label":S.name,onclick:()=>{te(S.id)}},v("span",S.name),F);return on.set(S.id,{b:J,count:F}),J})),$=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},Et("fit",15,2)),C=v("div.card-clip",v("div.stage",T,Fe,$),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>Bt()},Et("home",17)),v("div",v("div.home-name",t.name),z)),de,B,Pt,w,O,W,N,H,x,E),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),at,D,P,Ue,Xe,je,Ve,et),ot=v("div.card.booting",v("div.notch"),C);n.replaceChildren(ot),k=t.network?GS(C,t):null,V=KS(C,t);const ft=new Map;for(const S of t.scenes){const F=v("button.scene",{onclick:()=>{e.applyScene(S.id)}},Et(S.icon,19),S.name);ft.set(S.id,F),me.append(F)}me.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{Mn({kind:"routines"})}},Et("plus",19),"New"));const vt="house3d:room",At=120*1e3,Ut=()=>{try{return localStorage.getItem(vt)||null}catch{return null}},_t=S=>{try{S?localStorage.setItem(vt,S):localStorage.removeItem(vt)}catch{}};let yt=Date.now();for(const S of["pointerdown","keydown","wheel"])n.addEventListener(S,()=>{yt=Date.now()},{capture:!0,passive:!0});function Bt(){a.sheet&&Ci(),a.room!=="all"&&Lt("all"),l?.resetView()}function Zt(){const S=Ut();S&&Nt.has(S)&&a.room!==S&&Lt(S)}setInterval(()=>{!a.sheet&&Ut()&&Date.now()-yt>At&&Zt()},15e3);const Nt=new Map;for(const S of[{id:"all",name:"All"},...t.rooms.filter(F=>!F.hidden&&F.active!==!1)]){const F=v("span.count.zero","0"),J=v("button.room",{onclick:()=>{Lt(S.id)}},S.name,F);Nt.set(S.id,{b:J,count:F}),_e.append(J)}function Lt(S){S!=="all"&&!Nt.has(S)||(a.room===S&&(S="all"),a.room=S,jn(),ht(),Nt.get(S).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(S==="all"?null:{kind:"room",id:S}))}function te(S){a.room!=="all"&&R.get(a.room)!==S&&(a.room="all",jn()),l?.setLevel(S),se(S)}function se(S){a.level!==S&&(a.level=S,M&&a.room==="all"&&jn(),ht())}function fe(S){return a.room==="all"||S.room===a.room}function nt(S){if(a.room==="all"){e.setAllLights(S);return}for(const F of c)F.room===a.room&&!F.critical&&e.setLight(F.id,{on:S})}function Ot(){if(c.some(F=>r.lights[F.id].on)||Object.values(r.acs).some(F=>F.on)){e.setAllLights(!1);for(const F of Object.keys(r.acs))e.acCfg.get(F).critical||e.setAC(F,{on:!1})}else e.setAllLights(!0)}const mt=new Map;function Ft(S){const F=S.capabilities.includes("brightness"),J=()=>S.capabilities.length>0||p(S)||h.has(S.id),it=v("div.tile-sub"),lt=Yn?null:v("button.tile-more",{"aria-label":`${S.name} settings`,onclick:gt=>{gt.stopPropagation(),Mn({kind:"light",id:S.id})}},Et("sliders",15)),dt=v(`div.tile${F?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":S.name},v("div.bubble",Et(S.plate||S.device||S.capabilities.length?S.type:"plug",19)),v("div.tile-text",v("div.tile-name",S.name),it),S.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Et("lock",14,2.2)):null,lt,v("div.tile-level"));let ut=null;dt.addEventListener("pointerdown",gt=>{if(gt.target.closest(".tile-more")||gt.button!==0)return;dt.setPointerCapture(gt.pointerId);const bt=r.lights[S.id];ut={x:gt.clientX,y:gt.clientY,start:bt.on?bt.brightness:0,moved:!1,step:null},dt.classList.add("pressed"),Yn&&J()&&(ut.hold=setTimeout(()=>{!ut||ut.moved||(ut=null,dt.classList.remove("pressed"),Mn({kind:"light",id:S.id}))},420))}),dt.addEventListener("pointermove",gt=>{if(!ut)return;const bt=gt.clientX-ut.x;if(Math.hypot(bt,gt.clientY-ut.y)>8&&clearTimeout(ut.hold),!ut.moved&&F&&Math.abs(bt)>6&&Math.abs(bt)>Math.abs(gt.clientY-ut.y)&&(ut.moved=!0,dt.classList.add("dragging")),ut.moved){const It=$n(ut.start+bt/dt.clientWidth,0,1),Gt=Math.round(It*20);Gt!==ut.step&&(ut.step,ut.step=Gt),e.setLight(S.id,It<.04?{on:!1}:{on:!0,brightness:It})}});const xt=gt=>{if(!ut)return;const bt=!ut.moved&&gt.type==="pointerup";clearTimeout(ut.hold),ut=null,dt.classList.remove("pressed","dragging"),bt&&Pe(S.id)};return dt.addEventListener("pointerup",xt),dt.addEventListener("pointercancel",xt),dt.addEventListener("keydown",gt=>{(gt.key===" "||gt.key==="Enter")&&(gt.preventDefault(),Pe(S.id))}),{el:dt,cfg:S,kind:"light",update(){const gt=r.lights[S.id];dt.classList.toggle("on",gt.on),dt.style.setProperty("--c",Bc(el(gt,Xs))),dt.style.setProperty("--level",gt.on?String(gt.brightness):"0");const bt=u.get(S.id),It=bt?`${Wa(S,gt)} · off in ${g0(bt.left)}`:Wa(S,gt);it.textContent=a.room==="all"&&!Yn?`${It} · ${d.get(S.room)}`:It,dt.classList.toggle("timing",!!bt),lt&&(lt.hidden=!J())}}}function Xt(S){const F=v("div.tile-sub"),J=v("div.value"),it=v("div.bubble"),lt=xt=>gt=>{gt.stopPropagation();const bt=r.acs[S.id];e.setAC(S.id,{on:!0,target:bt.target+xt})},dt=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":S.name,onclick:()=>Mn({kind:"ac",id:S.id})},it,v("div.tile-text",v("div.tile-name",S.name),F),S.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Et("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:lt(-1)},Et("minus",15,2.2)),J,v("button",{"aria-label":"Warmer",onclick:lt(1)},Et("plus",15,2.2))),v("button.mini-power",{"aria-label":`${S.name} power`,onclick:xt=>{xt.stopPropagation();const gt=!r.acs[S.id].on;Ki(S,gt,()=>{e.setAC(S.id,{on:gt})})}},Et("power",16,2.2)));dt.addEventListener("keydown",xt=>{xt.key==="Enter"&&Mn({kind:"ac",id:S.id})});let ut=null;return{el:dt,cfg:S,kind:"ac",update(){const xt=r.acs[S.id];dt.classList.toggle("on",xt.on),dt.classList.toggle("idle",xt.on&&xt.idle),dt.style.setProperty("--c",Wn[xt.mode]),ut!==xt.mode&&(it.replaceChildren(Et(S.type==="thermostat"?"thermo":xt.mode,19)),ut=xt.mode),J.textContent=`${xt.target}°`,F.textContent=`${xt.on?xt.idle?"Idle":kc[xt.mode]:"Off"} · Room ${xt.roomTemp.toFixed(Yn?0:1)}°`}}}for(const S of t.acs)mt.set(S.id,Xt(S));const Mt=new Set(t.lights.filter(S=>Nn(S)).map(S=>S.id)),jt=new Set(t.lights.filter(S=>S.plate).map(S=>S.id)),Qt=S=>S.plate?Mt.has(S.id):S.dumb?Mt.has(S.poweredBy)&&jt.has(S.poweredBy):!0;for(const S of t.lights)Qt(S)&&mt.set(S.id,Ft(S));function We(S){if(l?.highlight(S.id,3),Nn(S)){ae(`${S.name}: ${Wa(S,r.lights[S.id])}`);return}e.toggleLight(S.id);const F=r.lights[S.id];S.type==="co2"?ae(`Test: CO₂ ${nu($s(S,F))} · ${eu[zr($s(S,F))]} air (not linked to a sensor yet)`):ae(F.on?`Test: ${S.name} alarm (not linked to a sensor yet)`:`Test over: ${S.name}`)}function Pe(S){const F=e.lightCfg.get(S);if(Ap.includes(F.type)){We(F);return}Ki(F,!r.lights[S].on,()=>{l?.lights.get(S)?.bump(),e.toggleLight(S)})}const kn=S=>["tv","soundbar"].includes(S?.type)||(S?.link?.id||"").startsWith("media_player."),_n=(S,F)=>S?.confirm===!0||kn(S)&&S?.confirm!==!1||!F&&S?.confirmOff===!0||["valve","siren"].includes(S?.type);function Ki(S,F,J){if(!_n(S,F)){J();return}const it=()=>{Ve.classList.add("hidden"),Ve.replaceChildren()},[lt,dt]=S.type==="valve"?[`${F?"Open":"Close"} ${S.name}?`,F?"Open":"Close"]:S.type==="siren"?[F?`Sound ${S.name}?`:`Stop ${S.name}?`,F?"Sound siren":"Stop"]:[`Turn ${S.name} ${F?"on":"off"}?`,F?"Turn on":"Turn off"];Ve.replaceChildren(v("div.confirm-box",v("div.confirm-title",lt),v("div.confirm-actions",v("button.pill",{onclick:it},"Cancel"),v(`button.pill.primary${S.type==="siren"&&F?".danger":""}`,{onclick:()=>{it(),J()}},dt)))),Ve.classList.remove("hidden"),Ve.onclick=ut=>{ut.target===Ve&&it()}}function jn(){const S=[];let F=0;const J=lt=>{lt.el.style.setProperty("--i",F++),S.push(lt.el)},it=[...t.levels].sort((lt,dt)=>(dt.id===a.level)-(lt.id===a.level));for(const lt of it){const dt=S.length;for(const ut of t.rooms){if(ut.level!==lt.id||a.room!=="all"&&ut.id!==a.room)continue;const xt=[...mt.values()].filter(gt=>gt.cfg.room===ut.id);xt.length&&(a.room==="all"&&S.push(v("div.group-label",ut.name)),xt.filter(gt=>gt.kind==="ac").forEach(J),xt.filter(gt=>gt.kind==="light").forEach(J))}M&&a.room==="all"&&S.length>dt&&S.splice(dt,0,v("div.level-label",lt.name))}S.length?Yn&&t.lights.some(lt=>lt.capabilities.length&&fe(lt))&&S.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):S.push(v("div.group-label","No devices in this room yet")),Se.replaceChildren(...S),Se.parentElement.scrollTop=0}let qn=null;function Mn(S){a.sheet=S,S.kind==="group"&&g?.show(b.get(S.id),!0),qn=S.kind==="routines"?yE(t,e,{sheetHead:Ri,toast:ae,close:Ci},{tab:S.tab||"scenes"}):S.kind==="display"?Pi():S.kind==="ac"?Qn(S.id):S.kind==="group"?ro(S.id):p(e.lightCfg.get(S.id))?Yo(S.id):bn(S.id),clearInterval(_),qn.live&&(_=setInterval(()=>qn?.update(),1e3)),Xe.replaceChildren(...qn.nodes),Ue.classList.add("hidden"),Xe.classList.remove("hidden"),document.documentElement.classList.add("sheet-open"),Ue.inert=!0,Xe.inert=!1,ot.classList.add("detail"),Di(),S.kind!=="display"&&S.kind!=="routines"&&i(S.kind==="ac"?S:{kind:"room",id:e.lightCfg.get(S.kind==="group"?b.get(S.id).members[0]:S.id).room}),ht()}function Ci(){return a.sheet?(clearInterval(_),a.sheet.kind==="group"&&g?.show(b.get(a.sheet.id),!1),a.sheet=null,qn=null,Xe.classList.add("hidden"),document.documentElement.classList.remove("sheet-open"),Ue.classList.remove("hidden"),Ue.inert=!1,Xe.inert=!0,ot.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),ht(),!0):!1}function Ri(S,F,J){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:Ci},Et("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",S),F),J)}function Bn(S){const F=v("span.num"),J=v("div.big",F,v("small",S));let it=null;return{el:J,set(lt,dt){J.classList.toggle("off",dt),lt!==it&&(it!==null&&(F.classList.remove("tick-up","tick-down"),F.offsetWidth,F.classList.add(lt>it?"tick-up":"tick-down")),F.textContent=lt,it=lt)}}}function Qn(S){const F=e.acCfg.get(S),J=()=>r.acs[S],it=zt=>e.setAC(S,zt),lt=e.acCfg.get(S),dt=v("div.sheet-sub"),ut=v("button.round.power",{"aria-label":"Power",onclick:()=>{const zt=!J().on;Ki(lt,zt,()=>{it({on:zt})})}},Et("power",21,2.2)),xt=Bn("°C"),gt=v("button.toggle-chip",{onclick:()=>{it({eco:!J().eco})}},Et("leaf",17),"Eco Mode",v("span.switch")),bt=yr({min:F.min,max:F.max,value:J().target,gradient:wE,labels:[`${F.min}°`,`${F.max}°`],onInput:zt=>it({on:!0,target:zt})}),It=()=>e.acFeatures(S),Gt=(zt,xe,ue,Qe,Vt)=>{const he=v("div.option-value");let ve=v("span");const Ct=v("button.option",{onclick:()=>{Ct.classList.add("open"),hb(C,Ct,Qe().map(le=>({label:ue[le],selected:J()[zt]===le,icon:J()[zt]===le?Et("check",16,2.4):null,action:()=>{it(zt==="mode"?{on:!0,mode:le}:{[zt]:le})}})),{onClose:()=>Ct.classList.remove("open")})}},ve,v("span.corner",Et("down",15,2.2)),v("div.option-label",xe),he);let pe=null;return{el:Ct,update(){he.textContent=ue[J()[zt]];const le=Vt||J().mode;if(pe!==le){const Ee=Et(le,24,1.6);ve.replaceWith(Ee),ve=Ee,pe=le}}}},ee=Gt("mode","Mode",kc,()=>It().modes,null),ne=Gt("fan",Yn?"Fan":"Fan speed",ME,()=>It().fans,"fan"),be=Gt("swing","Airflow",bE,()=>Fm,"wind"),Dt=v("div.option-value"),Ne=v("button.option",{onclick:()=>{it({sleep:!J().sleep})}},Et("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),Dt),ce=v("div.options",ee.el,ne.el,Ne,be.el);return{nodes:[Ri(F.name,dt,ut),v("div.readout",xt.el,gt),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{it({on:!0,target:J().target-1})}},Et("minus",18,2.2)),bt.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{it({on:!0,target:J().target+1})}},Et("plus",18,2.2))),ce],update(){const zt=J(),xe=It(),ue=[[ee.el,xe.modes.length>0],[ne.el,xe.fans.length>0],[Ne,xe.sleep],[be.el,xe.swing]];for(const[Qe,Vt]of ue)Qe.hidden=!Vt;gt.hidden=!xe.eco,ce.style.gridTemplateColumns=`repeat(${ue.filter(([,Qe])=>Qe).length||1}, 1fr)`,ut.classList.toggle("on",zt.on),dt.replaceChildren(Et("thermo",14),"Room ",v("b",`${zt.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:zt.on?Wn[zt.mode]:"rgba(255,255,255,.25)",boxShadow:zt.on&&!zt.idle?`0 0 8px ${Wn[zt.mode]}`:"none"}})),xt.set(zt.target,!zt.on),bt.set(zt.target),gt.classList.toggle("on",zt.eco),ee.update(),ne.update(),be.update(),Ne.classList.toggle("active",zt.sleep),Dt.textContent=zt.sleep?"On":"Off"}}}function Pi(){const S=v("div.sheet-sub"),F=()=>l?l.graphics:oi();let J=null;const it=Ct=>{$d(Ct),ml(),l?.setGraphics(Ct)&&ae("This one takes effect after a refresh (button below)"),ve.update()},lt=(Ct,pe,le)=>{const Ee=v("div.disp-seg");return{el:Ee,draw:()=>Ee.replaceChildren(...Ct.map(([Le,Ge])=>v(`button.pill${pe()===Le?".on":""}`,{onclick:()=>{le(Le)}},Ge)))}},dt=(()=>{const Ct=v("button.disp-toggle",{onclick:()=>{it({maxFps:(F().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:Ct,draw:()=>Ct.classList.toggle("on",(F().maxFps||0)>0)}})(),ut=(Ct,pe,le)=>{const Ee=v("button.disp-toggle",{onclick:()=>{it({[Ct]:!F()[Ct]})}},v("span.disp-knob"),v("span",v("b",pe),le?v("small",le):null));return{el:Ee,draw:()=>Ee.classList.toggle("on",!!F()[Ct])}},xt=(()=>{const Ct=v("div.theme-row");return{el:Ct,draw:()=>Ct.replaceChildren(v(`button.theme-pick.theme-home${Kd()?"":".on"}`,{onclick:()=>{sp(null),ve.update()}},v("span.theme-sw",v("i",{style:{background:"linear-gradient(135deg,#555,#222)"}})),v("span","Home default")),...Object.entries(no).map(([le,Ee])=>v(`button.theme-pick${Kd()===le?".on":""}`,{onclick:()=>{sp(le),ve.update()}},v("span.theme-sw",...Ee.swatch.map(fn=>v("i",{style:{background:fn}}))),v("span",Ee.name))))}})(),gt=lt([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],E0,Ct=>{nb(Ct),ve.update()}),bt=lt([[null,"Whole home"],...[...Nt.keys()].filter(Ct=>Ct!=="all").map(Ct=>[Ct,d.get(Ct)])],Ut,Ct=>{_t(Ct),Ct&&Zt(),ve.update()}),It=lt([["low","Low power"],["full","Full"],["device","Device default"]],()=>C0()?Object.entries(Wd).find(([,Ct])=>Object.entries(Ct).every(([pe,le])=>oi()[pe]===le))?.[0]||null:"device",Ct=>{const pe=Ct==="device"?sb():$d(Wd[Ct]);ml(),l?.setGraphics({...pe})&&ae("This one takes effect after a refresh (button below)"),ve.update()}),Gt=lt([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>oi().pixelRatio,Ct=>it({pixelRatio:Ct})),ee=lt([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>oi().motionPixelRatio>0?oi().motionPixelRatio:null,Ct=>it({motionPixelRatio:Ct})),ne=lt([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>oi().sharpFade??0,Ct=>it({sharpFade:Ct})),be=lt([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>oi().sunDetail,Ct=>it({sunDetail:Ct})),Dt=lt([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>oi().lampShadowCap,Ct=>it({lampShadowCap:Ct})),Ne=lt([[0,"Off"],[4,"4×"]],()=>oi().glowSamples,Ct=>it({glowSamples:Ct})),ce=[dt,ut("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),ut("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),ut("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),ut("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),ut("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],zt=[ut("glow","Glow","bloom around lit lamps"),ut("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),ut("sunShadows","Sun shadows"),ut("windowLight","Window light","soft daylight beams"),ut("antialias","Smooth edges","MSAA; after a refresh"),ut("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],xe=v("span.disp-fps","—"),ue=v("p.timer-note.disp-note.disp-fault"),Qe=v("button.pill",{onclick:async()=>{l&&(Qe.disabled=!0,xe.textContent="measuring for 4 s…",J=l.bench?await l.bench(4):{fps:await l.measure(3)},Qe.disabled=!1,ve.update())}},Et("activity",14),"Benchmark"),Vt=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Et("rotate",14),"Refresh dashboard (load updates)"),ve={nodes:[Ri("Display",S,null),v("div.field-label",v("span","Theme")),xt.el,v("div.field-label",v("span","Layout")),gt.el,v("div.field-label",v("span","Room on this device")),bt.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),It.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),Gt.el,v("div.field-label",v("span","Resolution while moving")),ee.el,v("div.field-label",v("span","Sharpen after moving")),ne.el,v("div.disp-toggles",zt.map(Ct=>Ct.el)),v("div.field-label",v("span","Sun shadow detail")),be.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",ce.map(Ct=>Ct.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),Dt.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),Ne.el,v("div.disp-row",Qe,xe),ue,Vt,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const Ct=F();xt.draw(),gt.draw(),bt.draw(),It.draw(),Gt.draw(),ee.draw(),ne.draw(),be.draw(),Dt.draw(),Ne.draw();for(const Ee of[...zt,...ce])Ee.draw();S.replaceChildren(`${hs.gpu||"GPU unknown"} · started ${hs.low?"low power":"full"} (${hs.source})`),ue.hidden=!Ct.fault,ue.textContent=Ct.fault?`Graphics fallback: ${Ct.fault}. Refresh to try again.`:"";const pe=Ct.size?`${Ct.size[0]}×${Ct.size[1]}`:"",le=J;xe.textContent=le==null?`drawing ${pe} at ${Ct.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${le.fps} fps`,le.frameP90!=null?`p90 ${le.frameP90} ms`:null,le.calls!=null?`${le.calls} draws`:null,le.cpuMed!=null?`CPU ${le.cpuMed} ms`:null,le.renderPixelRatio?`while moving at ${le.renderPixelRatio}× (${pe})`:`${pe} at ${Ct.drawnPixelRatio}×`,le.fastShaders?`fast shaders ${Object.values(le.fastShaders).filter(Boolean).length}/${Object.keys(le.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return ve}const Li={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},gs=S=>S?.tvColour?{...S.tvColour}:{...Li},li=S=>S?.tvColour?t.lights.find(F=>F.id===S.tvColour.light&&F.follow):t.lights.find(F=>F.follow),vs=()=>t.lights.filter(S=>(S.capabilities||[]).includes("color")&&S.link?.service==="homeassistant"&&String(S.link.id||"").startsWith("light.")),Zi=S=>!!nn(`script.lamp_step_${String(S).split(".")[1]}`)||/KAJPLATS/i.test(eh(S));function oo(S){let F=!1;for(const J of t.lights){if(J.type!=="tv")continue;const it=li(J),lt=nn(gs(J).target)?.state;if(!(!it||!lt)){if(lt===S.link?.id)return it.follow;it.id===S.id&&(F=!0)}}return F?null:S.follow||null}function Ds(S){const F=gs(S);if(!nn(F.interval)&&!nn(F.band))return null;const J=li(S),it=(Vt,he)=>xs("input_number","set_value",{value:he},Vt).catch(ve=>ae(ve.message||String(ve))),lt=Vt=>t.lights.find(he=>he.link?.id===Vt)?.name||nn(Vt)?.attributes?.friendly_name||Vt,dt=()=>nn(F.target)?nn(F.target).state:null,ut=v("b"),xt=J?v("button.disp-toggle",{onclick:Vt=>{Vt.currentTarget.classList.toggle("on"),xs("input_boolean","toggle",{},J.follow).catch(he=>ae(he.message||String(he)))}},v("span.disp-knob"),v("span",ut,v("small","takes the colour of the top of the screen"))):null,gt=async Vt=>{const he=nn(F.target)?.attributes?.options||[];try{he.includes(Vt)||await xs("input_select","set_options",{options:[...he,Vt]},F.target),await xs("input_select","select_option",{option:Vt},F.target)}catch(ve){ae(ve.message||String(ve))}},bt=v("div.field-label",v("span","Light that follows")),It=v("div.tv-target");let Gt=null;const ee=()=>{const Vt=dt();bt.style.display=It.style.display=Vt==null?"none":"";const he=vs(),ve=JSON.stringify([Vt,he.map(pe=>[pe.id,pe.name])]);if(Vt==null||ve===Gt)return;Gt=ve;const Ct=he.filter((pe,le)=>he.findIndex(Ee=>Ee.link.id===pe.link.id)===le).map(pe=>[pe.link.id,pe.name]);if(Ct.some(([pe])=>pe===Vt)||Ct.push([Vt,lt(Vt)]),Ct.length<=4)It.replaceChildren(v("div.disp-seg",...Ct.map(([pe,le])=>v(`button.pill${pe===Vt?".on":""}`,{onclick:()=>{gt(pe)}},le))));else{const pe=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>gt(pe.value)},...Ct.map(([le,Ee])=>v("option",{value:le},Ee)));pe.value=Vt,It.replaceChildren(pe)}},ne=(Vt,he)=>{const ve=v("div.disp-seg");let Ct=null;return{row:ve,draw:()=>{const le=Number(nn(Vt)?.state);le!==Ct&&(Ct=le,ve.replaceChildren(...he.map(([Ee,fn])=>v(`button.pill${le===Ee?".on":""}`,{onclick:()=>{it(Vt,Ee)}},fn))))}}},be=ne(F.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Dt=ne(F.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),Ne=ne(F.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),ce=v("div.field-label",v("span","Fade")),zt=v("p.timer-note","This lamp can’t fade; steps only."),xe=v("span"),ue=v("span");return{el:v("div.tv-colour",xt,bt,It,v("div.field-label",v("span","Colour sampled every"),xe),be.row,v("div.field-label",v("span","Top band of the picture"),ue),Dt.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){xt?.classList.toggle("on",nn(J.follow)?.state==="on");const Vt=dt();xt&&(ut.textContent=`${Vt?lt(Vt):J.name} follows the picture`),ee();const he=!!(Vt&&nn(F.fade)),ve=he&&!Zi(Vt);ce.style.display=Ne.row.style.display=ve?"":"none",zt.style.display=he&&!ve?"":"none",he&&!ve&&(zt.textContent=/KAJPLATS/i.test(eh(Vt))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),ve&&Ne.draw(),be.draw(),Dt.draw();const Ct=Number(nn(F.interval)?.state),pe=Number(nn(F.band)?.state);xe.textContent=Number.isFinite(Ct)?Ct===0?"as fast as it can":`${Ct} s + sampling`:"—",ue.textContent=Number.isFinite(pe)?`top ${pe} %`:"—"}}}function Yo(S){const F=e.lightCfg.get(S),J=F.link.id,it=()=>nn(J),lt=(Le,Ge)=>Zr(J,Le,Ge).catch(an=>ae(`${F.name}: ${an.message||an.code||an}`)),dt=v("div.sheet-sub"),ut=v("button.round.power",{"aria-label":"Power",onclick:()=>Pe(S)},Et("power",21,2.2)),xt=Bn("%"),gt=[Ri(F.name,dt,ut),v("div.readout",xt.el)];let bt=0;const It=yr({min:0,max:100,value:Math.round((it()?.attributes?.volume_level??0)*100),gradient:hp,detent:5,onInput:Le=>{bt=Date.now(),xt.set(Le,!1),clearTimeout(It.t),It.t=setTimeout(()=>lt("volume_set",{volume_level:Le/100}),150)}}),Gt=v("button.round",{"aria-label":"Mute",onclick:()=>{lt("volume_mute",{is_volume_muted:!it()?.attributes?.is_volume_muted})}},Et("speaker",18)),ee=v("div.slider-row",Gt,It.el,v("button.round",{"aria-label":"Louder",onclick:()=>{lt("volume_up")}},Et("plus",18))),ne=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>lt("media_previous_track")},Et("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{lt("media_play_pause")}},Et("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>lt("media_next_track")},Et("skipFwd",18,2.2))),be=ne.children[1],Dt=v("select.media-select",{onchange:()=>lt("select_source",{source:Dt.value})}),Ne=v("select.media-select",{onchange:()=>lt("select_sound_mode",{sound_mode:Ne.value})}),ce=v("label.media-field",v("span","Input"),Dt),zt=v("label.media-field",v("span","Sound mode"),Ne),xe=v("div.sheet-note");let ue=null,Qe=null,Vt=null,he=null,ve=null,Ct=null;if(F.remote||F.volumeScript){const Le=ze=>xs("remote","send_command",{command:ze},F.remote).catch(pn=>ae(`Remote: ${pn.message||pn.code||pn}`)),Ge=ze=>(F.volumeScript?xs("script",F.volumeScript.replace(/^script\./,""),{steps:ze}):Zr(J,ze>0?"volume_up":"volume_down")).catch(pn=>ae(`Volume: ${pn.message||pn.code||pn}`)),an=(ze,pn,Ji,zn="")=>{let Us=0;const vi=()=>{clearInterval(Us),Us=0};return v(`button.round${zn}`,{"aria-label":ze,onpointerdown:ji=>{ji.preventDefault(),Ji(),vi(),Us=setInterval(Ji,260)},onpointerup:vi,onpointerleave:vi,onpointercancel:vi,oncontextmenu:ji=>ji.preventDefault()},pn)},ti=(ze,pn,Ji,zn="")=>v(`button.round${zn}`,{"aria-label":ze,onclick:()=>{Ji()}},pn);Qe=F.volumeScript?t.lights.find(ze=>ze.type==="soundbar"&&ze.room===F.room&&ze.link?.service==="homeassistant"&&ze.link.id.startsWith("media_player."))?.link.id||null:J;const ei=Qe;Vt=v("div.vol-track",v("i.vol-fill")),he=v("span.vol-pct",""),ve=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{ei&&Zr(ei,"volume_mute",{is_volume_muted:!nn(ei)?.attributes?.is_volume_muted}).catch(ze=>ae(`Mute: ${ze.message||ze.code||ze}`))}},Et("volume",20,2));let ci=null;const Ii=ze=>{const pn=Vt.getBoundingClientRect();return $n(1-(ze.clientY-pn.top)/pn.height,0,1)},_s=ze=>{bt=Date.now(),Vt.style.setProperty("--v",String(ze)),he.textContent=`${Math.round(ze*100)}%`};Vt.addEventListener("pointerdown",ze=>{!ei||nn(ei)?.attributes?.volume_level==null||(ze.preventDefault(),Vt.setPointerCapture(ze.pointerId),ci=!0,_s(Ii(ze)))}),Vt.addEventListener("pointermove",ze=>{ci&&_s(Ii(ze))});const di=ze=>{if(!ci)return;ci=null;const pn=Ii(ze);_s(pn),Zr(ei,"volume_set",{volume_level:Math.round(pn*100)/100}).catch(Ji=>ae(`Volume: ${Ji.message||Ji.code||Ji}`))};Vt.addEventListener("pointerup",di),Vt.addEventListener("pointercancel",()=>{ci=null});const Is=F.remote?v("div.dpad-ring",an("Up",Et("up",26,2.4),()=>Le("DPAD_UP"),".arrow.up"),an("Left",Et("back",26,2.4),()=>Le("DPAD_LEFT"),".arrow.left"),an("Right",Et("next",26,2.4),()=>Le("DPAD_RIGHT"),".arrow.right"),an("Down",Et("down",26,2.4),()=>Le("DPAD_DOWN"),".arrow.down"),ti("OK",v("span","OK"),()=>Le("DPAD_CENTER"),".ok")):null;Ct=F.remote?ti("Play or pause",Et("play",20,2.2),()=>Le("MEDIA_PLAY_PAUSE")):null;const Ko=F.remote?v("div.remote-keys",ti("Back",Et("undo",20,2.2),()=>Le("BACK")),ti("Home",Et("home",20,2),()=>Le("HOME")),Ct):null;ue=v("div.remote-body",v("div.remote-main",Is,Ko),v("div.vol-pill",ve,an("Volume up",Et("plus",20,2.4),()=>Ge(1),".vol-key"),Vt,an("Volume down",Et("minus",20,2.4),()=>Ge(-1),".vol-key"),he))}const pe=F.type==="tv"?Ds(F):null,le=v("div.field-label",v("span","Volume")),Ee=v("div.field-label",v("span","Playback"));gt.push(...ue?[v("div.field-label",v("span","Remote")),ue]:[],le,ee,Ee,ne,...pe?[v("div.field-label",v("span","Backlight from the picture")),pe.el]:[],ce,zt,xe);const fn=(Le,Ge,an)=>{const ti=JSON.stringify(Ge);Le.dataset.key!==ti&&(Le.dataset.key=ti,Le.replaceChildren(...Ge.map(ei=>v("option",{value:ei},ei)))),an!=null&&document.activeElement!==Le&&(Le.value=an)};return{nodes:gt,live:!0,update(){const Le=it(),Ge=Le?.attributes||{},an=r.lights[S].on;ut.classList.toggle("on",an);const ti=[Ge.app_name,Ge.media_title].filter(Boolean).join(" · ");dt.replaceChildren(d.get(F.room)," · ",v("b",Le?Le.state==="unavailable"?"Offline":Le.state[0].toUpperCase()+Le.state.slice(1):"Not found"),ti?` · ${ti}`:"");const ci=Ge.volume_level!=null&&!F.volumeScript&&!ue;ee.style.display=le.style.display=ci?"":"none",ci&&Date.now()-bt>2500&&(It.set(Math.round(Ge.volume_level*100)),xt.set(Math.round(Ge.volume_level*100),!an||Ge.is_volume_muted)),ci||xt.set(an?100:0,!an),gt[1].style.display=ue?"none":"",Gt.classList.toggle("on",!!Ge.is_volume_muted);const Ii=Le?.state==="playing";be.replaceChildren(Et(Ii?"pause":"play",20,2.2)),Ct?.replaceChildren(Et(Ii?"pause":"play",20,2.2));const _s=["playing","paused","buffering"].includes(Le?.state)||!!Ge.media_title;if(Ee.style.display=ne.style.display=_s?"":"none",Vt){const di=Qe?nn(Qe)?.attributes||{}:{},Is=di.volume_level!=null;Vt.classList.toggle("unknown",!Is),Is&&Date.now()-bt>2500&&(Vt.style.setProperty("--v",String(di.volume_level)),he.textContent=di.is_volume_muted?"muted":`${Math.round(di.volume_level*100)}%`),Is||(he.textContent=""),ve.replaceChildren(Et(di.is_volume_muted?"muted":"volume",20,2)),ve.classList.toggle("on",!!di.is_volume_muted)}ce.style.display=Array.isArray(Ge.source_list)&&Ge.source_list.length?"":"none",Array.isArray(Ge.source_list)&&fn(Dt,Ge.source_list,Ge.source),zt.style.display=Array.isArray(Ge.sound_mode_list)&&Ge.sound_mode_list.length?"":"none",Array.isArray(Ge.sound_mode_list)&&fn(Ne,Ge.sound_mode_list,Ge.sound_mode),xe.textContent=Le?`${J}${Ge.source?` · input ${Ge.source}`:""}`:`${J} is not in Home Assistant right now`,pe?.update()}}}function ro(S){const F=b.get(S),J=F.members.filter(dt=>r.lights[dt]),it=[...new Set(J.flatMap(dt=>e.lightCfg.get(dt).capabilities))],lt=()=>r.lights[J.find(dt=>r.lights[dt].on)||J[0]];return bn(J[0],{name:F.name,caps:it,s:lt,set:dt=>{for(const ut of J)e.setLight(ut,dt)},toggle:()=>{const dt=!J.some(ut=>r.lights[ut].on);m(F,dt)},sub:()=>{const dt=J.filter(ut=>r.lights[ut].on).length;return[`Group · ${J.length} lamps`," · ",v("b",dt?`${dt} on`:"Off")]}})}function St(S){const F=h.get(S);if(!F)return null;const J=v("span.timer-text"),it=v("i"),lt=(It,Gt,ee,ne)=>xs(It,Gt,ee,ne).catch(be=>ae(be.message||String(be))),dt=[v("div.timer-line",Et("clock",15,2.2),J),v("div.timer-bar",it)];let ut=null,xt=null;const gt=F.tplink;if(gt?.enabled||gt?.minutes){const It=[];if(gt.enabled&&(ut=v("button.disp-toggle.timer-auto",{onclick:()=>{lt("switch","toggle",{},gt.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),It.push(ut)),gt.minutes){xt=v("span.timer-mins");const Gt=ee=>()=>{const ne=nn(gt.minutes),be=ne?.attributes||{},Dt=Math.min(be.max??1440,Math.max(be.min??1,(Number(ne?.state)||0)+ee));lt("number","set_value",{value:Dt},gt.minutes)};It.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:Gt(-15)},Et("minus",16,2.4)),xt,v("button.round",{"aria-label":"15 minutes more",onclick:Gt(15)},Et("plus",16,2.4))))}dt.push(...It)}if(F.countdown){const It=()=>nn(F.countdown),Gt=()=>({s:1,sec:1,min:60,h:3600})[It()?.attributes?.unit_of_measurement]||1,ee=ne=>()=>{lt("number","set_value",{value:Math.round(ne/Gt())},F.countdown)};dt.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:ee(1800)},"30 min"),v("button.pill",{onclick:ee(3600)},"1 h"),v("button.pill",{onclick:ee(2*3600)},"2 h"),v("button.pill",{onclick:ee(0)},"Cancel")))}for(const It of F.autos)dt.push(v("p.timer-note",`“${It.name}” switches it off ${bc(It.delay)} after it comes on.`));const bt=v("div.timer-box",...dt);return{el:bt,update(){const It=u.get(S);if(bt.classList.toggle("running",!!It),It)J.replaceChildren("Turns off in ",v("b",h2(It.left)),v("span.timer-how",` · ${It.how}`)),it.style.width=`${Math.max(0,Math.min(100,It.left/It.total*100))}%`;else{const Gt=gt?.enabled?nn(gt.enabled)?.state==="on":!!gt,ee=Number(nn(gt?.minutes)?.state);J.replaceChildren(gt&&Gt&&ee>0?`Auto-off ${bc(ee*60)} after it comes on`:F.autos.length?"Switched off by an automation after a while":gt&&!Gt?"Auto-off is off":"No timer running"),it.style.width="0%"}if(ut?.classList.toggle("on",nn(gt.enabled)?.state==="on"),xt){const Gt=Number(nn(gt.minutes)?.state);xt.textContent=Number.isFinite(Gt)?`after ${bc(Gt*60)}`:"—"}}}}function bn(S,F=null){const J=F?{...e.lightCfg.get(S),name:F.name,capabilities:F.caps}:e.lightCfg.get(S),it=F?F.s:()=>r.lights[S],lt=F?F.set:zt=>e.setLight(S,zt),dt=J.capabilities,ut=v("div.sheet-sub"),xt=v("button.round.power",{"aria-label":"Power",onclick:()=>F?F.toggle():Pe(S)},Et("power",21,2.2)),gt=Bn("%"),bt=[Ri(J.name,ut,xt),v("div.readout",gt.el)],It={};dt.includes("brightness")&&(It.brightness=yr({min:5,max:100,value:Math.round(it().brightness*100),gradient:hp,detent:5,onInput:zt=>lt({on:!0,brightness:zt/100})}),bt.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{lt({on:!0,brightness:it().brightness-.1})}},Et("dim",18)),It.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{lt({on:!0,brightness:it().brightness+.1})}},Et("bright",18)))));let Gt=null;dt.includes("temp")&&(Gt=v("span"),It.temp=yr({min:2200,max:6500,step:100,value:it().temp,gradient:SE,compact:!0,detent:500,onInput:zt=>lt({on:!0,temp:zt})}),bt.push(v("div.field-label",v("span","Colour temperature"),Gt),v("div.slider-row",It.temp.el)));let ee=null;const ne=F?null:oo(J);ne&&(ee=v("button.disp-toggle.follow",{onclick:()=>{ee.classList.toggle("on"),xs("input_boolean","toggle",{},ne).catch(zt=>ae(zt.message||String(zt)))}},v("span.disp-knob"),v("span",v("b",J.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),bt.push(ee));const be=F?null:St(S);be&&bt.push(be.el);let Dt=[],Ne=null,ce=null;return dt.includes("color")?(ce=v("span"),Ne=pb({value:it().color,onInput:zt=>lt({on:!0,color:zt})}),Dt=up.map(zt=>v("button.swatch",{"aria-label":`Colour ${zt}`,vars:{"--sw":zt},onclick:()=>{lt({on:!0,color:zt})}})),bt.push(v("div.field-label",v("span","Colour"),ce),Ne.el,v("div.swatches",Dt))):bt.push(v("div.sheet-note",Et(J.type,20),`${d.get(J.room)} · drag across a light tile to dim it, or ${Yn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:bt,live:!!ee,update(){const zt=it();xt.classList.toggle("on",zt.on),ee&&ee.classList.toggle("on",nn(ne)?.state==="on"),be?.update(),F?ut.replaceChildren(...F.sub()):ut.replaceChildren(d.get(J.room)," · ",v("b",zt.on?"On":"Off")),gt.set(dt.includes("brightness")?Math.round(zt.brightness*100):zt.on?100:0,!zt.on),It.brightness?.set(Math.round(zt.brightness*100)),It.temp?.set(zt.temp),Gt&&(Gt.textContent=zt.color?"—":`${zt.temp} K`),Dt.forEach((xe,ue)=>xe.classList.toggle("selected",zt.color?.toLowerCase()===up[ue])),Ne?.set(zt.color),ce&&(ce.textContent=zt.color?zt.color.toUpperCase():"White")}}}function Di(){P.classList.remove("show")}function I(S){if(!S){Di();return}let F,J,it,lt;if(S.kind==="light"){const dt=e.lightCfg.get(S.id),ut=r.lights[S.id];F=dt.name,J=Wa(dt,ut),it=ut.on,lt=Bc(el(ut,Xs))}else if(S.kind==="group"){const dt=b.get(S.id);if(!dt){Di();return}const ut=dt.members.filter(xt=>r.lights[xt]?.on).length;F=dt.name,J=`${ut}/${dt.members.length} on · hold for controls`,it=ut>0,lt=dt.color||"#7fb0ff"}else{const dt=e.acCfg.get(S.id),ut=r.acs[S.id];F=dt.name,J=ut.on?`${ut.idle?"Idle":kc[ut.mode]} ${ut.target}°`:"Off",it=ut.on&&!ut.idle,lt=Wn[ut.mode]}P.replaceChildren(v("i.dot"),F,v("span",J)),P.classList.toggle("on",it),P.style.setProperty("--dot",lt),P.style.left=`${$n(S.x,70,ot.clientWidth-70)}px`,P.style.top=`${Math.max(64,S.y)}px`,P.classList.add("show")}function Z(){if(a.sheet?.kind==="ac"){const J=r.acs[a.sheet.id];return J.on?J.mode==="cool"||J.mode==="heat"||J.mode==="auto"?AE(J.target,e.acCfg.get(a.sheet.id)):new $t(Wn[J.mode]).multiplyScalar(.38):pr.clone().multiplyScalar(.8)}const S=new $t(0,0,0);let F=0;for(const J of t.lights){const it=r.lights[J.id];if(!it.on||!TE(J))continue;const lt=J.capabilities.includes("brightness")?it.brightness:1;el(it,Xs),S.r+=Xs.r*lt,S.g+=Xs.g*lt,S.b+=Xs.b*lt,F+=lt}return F?(S.multiplyScalar(.42/F),pr.clone().lerp(S,$n(F/3.5,.25,.8))):pr.clone()}function ht(){ct();const S=c.map(xt=>r.lights[xt.id]),F=S.filter(xt=>xt.on).length,J=Object.values(r.acs).filter(xt=>xt.on),it=F>0||J.length>0;z.replaceChildren(v("span.hs-count",v("span.live",{style:it?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",F?`${F} of ${S.length}`:"No")),v("span.hs-label",`lights on${J.length?` · AC ${J[0].target}°`:""}`)),E.classList.toggle("on",it);for(const[xt,gt]of ft)gt.classList.toggle("active",e.sceneActive(xt));for(const[xt,{b:gt,count:bt}]of Nt){gt.classList.toggle("active",a.room===xt);const It=c.filter(Gt=>(xt==="all"||Gt.room===xt)&&r.lights[Gt.id].on).length;bt.textContent=It,bt.classList.toggle("zero",It===0||xt==="all")}for(const[xt,{b:gt,count:bt}]of on){gt.classList.toggle("active",a.level===xt),gt.setAttribute("aria-pressed",String(a.level===xt));const It=c.filter(Gt=>Gt.level===xt&&r.lights[Gt.id].on).length;bt.textContent=It,bt.classList.toggle("zero",It===0)}const lt=c.filter(fe),dt=lt.filter(xt=>r.lights[xt.id].on).length;De.replaceChildren(v("b",a.room==="all"?"Whole home":d.get(a.room)),` · ${dt} of ${lt.length} on`);for(const xt of mt.values())xt.update();for(const xt of f)xt();qn?.update();const ut=Bc(Z());ot.style.setProperty("--mood",ut)}return e.on(()=>ht()),window.addEventListener("keydown",S=>{S.key==="Escape"&&!Ci()&&s(null,"escape")}),jn(),ht(),{canvas:T,card:ot,attach(S){l=S,ot.classList.remove("booting"),se(S.level),Zt()},setTimerSources(S){h=S;for(const F of S.keys())mt.get(F)?.update()},setTimers(S){const F=new Set([...u.keys(),...S.keys()]);u=S;for(const J of F)mt.get(J)?.update();a.sheet?.kind==="light"&&(F.has(a.sheet.id)||h.has(a.sheet.id))&&qn?.update()},levelShown:se,viewMoved(S){$.classList.toggle("show",S)},showTooltip:I,openSheet:Mn,closeSheet:Ci,selectRoom:Lt,toggleLight:Pe,get room(){return a.room},setNotch(S){ot.style.setProperty("--notch-x",`${S}px`)},setAgentLive(S){de.hidden=!S},relayout(){ot.classList.remove("relayout"),ot.offsetWidth,ot.classList.add("relayout"),clearTimeout(ot.relayoutTimer),ot.relayoutTimer=setTimeout(()=>ot.classList.remove("relayout"),600)},setGroups(S,F){f.length=0,g=F,b=new Map(S.map(J=>[J.id,J])),re.replaceChildren(...S.map(J=>{const it=v("span.group-dot",{style:{background:J.color}}),lt=v("span.group-n");let dt=0,ut=!1;const xt=v("button.group",{title:`${J.name}: ${J.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(ut){ut=!1;return}const gt=!J.members.some(bt=>r.lights[bt]?.on);m(J,gt),F.show(J,!0),setTimeout(()=>F.show(J,!1),1600)},onpointerdown:()=>{ut=!1,dt=setTimeout(()=>{ut=!0,Mn({kind:"group",id:J.id})},450)},onpointerup:()=>clearTimeout(dt),onpointercancel:()=>clearTimeout(dt),onpointerenter:()=>F.show(J,!0),onpointerleave:()=>{clearTimeout(dt),a.sheet?.id!==J.id&&F.show(J,!1)},oncontextmenu:gt=>gt.preventDefault()},it,v("span.group-name",J.name),lt);return f.push(()=>{const gt=J.members.filter(bt=>r.lights[bt]?.on).length;xt.classList.toggle("on",gt>0),lt.textContent=`${gt}/${J.members.length}`}),xt})),re.style.display=S.length?"":"none",ht()},confirmPower:Ki,setKioskIcon(S){B.replaceChildren(Et(S?"minimize":"maximize",17))},choose(S,F,J,{onHover:it=()=>{}}={}){const lt=ot.getBoundingClientRect(),dt=F.x-lt.left,ut=F.y-lt.top,xt=S.length,gt=xt<=2?62:xt<=4?74:88,bt=()=>{et.classList.add("hidden"),et.replaceChildren(),it(null)},It=S.slice(0,8).map((Gt,ee)=>{const ne=Gt.kind==="ac"?e.acCfg.get(Gt.id):e.lightCfg.get(Gt.id),be=-Math.PI/2+ee*2*Math.PI/Math.min(xt,8),Dt=Gt.kind==="ac"?r.acs[Gt.id]?.on:r.lights[Gt.id]?.on,Ne=(ne?.name||Gt.id).length>16?`${(ne?.name||Gt.id).slice(0,15)}…`:ne?.name||Gt.id;return v(`button.ring-item${Dt?".on":""}`,{style:{left:`${dt+Math.cos(be)*gt}px`,top:`${ut+Math.sin(be)*gt}px`},onclick:ce=>{ce.stopPropagation(),bt(),J(Gt)},onpointerenter:()=>it(Gt),onpointerleave:()=>it(null)},v("span.ring-icon",Et(Gt.kind==="ac"?ne?.type==="thermostat"?"thermo":"ac":ne?.type||"bulb",17)),v("span.ring-name",Ne))});et.replaceChildren(v("div.ring-dot",{style:{left:`${dt}px`,top:`${ut}px`}}),...It),et.classList.remove("hidden"),et.onpointerdown=Gt=>{Gt.target===et&&bt()}},toast:ae,setSunMode:y,setWeather:qt,safetyTap:We,themeChanged(){pr.set(Zd().mood),ht()},anchorMenu:C}}const iu=["sun","sofa","film","moon","door","bed","tv","sparkles"],su=["north","south","east","west"],RE=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],fp=["id","name","room","type","pos","y","rot","length","capabilities","color"],pp=["id","name","room","wall","pos","y","min","max"];class X0 extends Error{}const ye=n=>{throw new X0(n)},ls=n=>typeof n=="number"&&Number.isFinite(n),yl=n=>Array.isArray(n)&&n.length===2&&n.every(ls),Bi=n=>Math.round(n*100)/100,Cr=(n,t)=>Object.fromEntries(Object.entries(n||{}).filter(([e])=>t.includes(e)));function PE(n){const t=structuredClone(n);for(const e of[t.lights||[],t.acs||[]])for(const i of e)if(Lr.some(s=>i[s])){for(const s of Lr)delete i[s];i.linked=!0}return t}function LE(n,t){for(const e of["lights","acs"]){const i=new Map((t[e]||[]).map(s=>[s.id,Cr(s,Lr)]));for(const s of n[e]||[]){delete s.linked;for(const o of Lr)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function nl(n,t){(!n||typeof n!="object")&&ye(`${t}: a furniture item must be an object`),fl.includes(n.type)||ye(`${t}: unknown furniture type "${n.type}". Use one of: ${fl.join(", ")}`),yl(n.pos)||ye(`${t}: "pos" must be [x, z] in metres (the centre of the piece)`);const e=Cr(n,RE);e.pos=e.pos.map(Bi),e.rot!=null&&(ls(e.rot)||ye(`${t}: "rot" must be a number of degrees`),e.rot=Math.round(e.rot));for(const i of["width","height","depth"])e[i]!=null&&!(ls(e[i])&&e[i]>.1&&e[i]<12)&&ye(`${t}: "${i}" must be metres between 0.1 and 12`);e.size!=null&&!(yl(e.size)&&e.size.every(i=>i>.1&&i<15))&&ye(`${t}: "size" must be [width, depth] in metres`),e.color!=null&&!/^#[0-9a-f]{6}$/i.test(e.color)&&ye(`${t}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])e[i]!=null&&!(Number.isInteger(e[i])&&e[i]>=0&&e[i]<=12)&&ye(`${t}: "${i}" must be a whole number 0–12`);return e.upper!=null&&(e.upper=!!e.upper),e.rot===0&&delete e.rot,e}function Rr(n,[t,e],i){const s=lu(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&t>=o.rect[0]-.01&&t<=o.rect[0]+o.rect[2]+.01&&e>=o.rect[1]-.01&&e<=o.rect[1]+o.rect[3]+.01)}const ou=(n,t)=>t?.level??lu(n)[0].id,zc=(n,t,e)=>ou(n,t)===ou(n,e);function Ws(n,t,e){const i=n.findIndex(s=>s.id===t);return i<0&&ye(`There is no ${e} with id "${t}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function mp(n,t){return Array.isArray(n)&&n.length===4&&n.every(ls)&&n[2]>.3&&n[3]>.3||ye(`${t}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Bi)}function DE(n,t){(!Array.isArray(t)||!t.length)&&ye('"operations" must be a non-empty list');const e=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])e[c]=e[c]||[];const i=e.furniture.length,s=e.openings.length,o=new Set,r=new Set,a=[],l=[],d=(c,h)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&ye(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&ye(`${h}: furniture #${c.index} is already removed in this edit`),c.index);return t.forEach((c,h)=>{const u=`Operation ${h+1} (${c?.op})`;switch((!c||typeof c!="object")&&ye(`Operation ${h+1} must be an object`),c.op){case"set_home":{c.name!=null&&(e.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(ls(c.outdoorTemp)||ye(`${u}: outdoorTemp must be a number`),e.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(ls(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||ye(`${u}: wallHeight must be 1.8–6 m`),e.wallHeight=c.wallHeight),c.camera!=null&&(e.camera={...e.camera,...Cr(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&ye(`${u}: "id" must be a short word like "office"`),e.rooms.some(m=>m.id===c.id)&&ye(`${u}: a room "${c.id}" already exists`),c.floor!=null&&!vr.includes(c.floor)&&ye(`${u}: "floor" must be one of ${vr.join(", ")}`);const f={id:c.id,name:String(c.name||c.id),rect:mp(c.rect,u),floor:c.floor||"oak"};c.level!=null&&(f.level=String(c.level)),e.rooms.push(f),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const f=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&ye(`${u}: "id" must be a short word like "upstairs"`),!Array.isArray(e.levels)||!e.levels.length){e.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const p of e[_])p.level??="ground"}let m=e.levels.find(_=>_.id===c.id);f&&m&&ye(`${u}: a floor "${c.id}" already exists`),!f&&!m&&ye(`${u}: there is no floor "${c.id}". Floors: ${e.levels.map(_=>_.id).join(", ")}`),f&&(m={id:c.id,name:String(c.name||c.id)},c.below?e.levels.unshift(m):e.levels.push(m)),c.name!=null&&(m.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(ls(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||ye(`${u}: wallHeight must be 1.8–6 m`),m.wallHeight=c.wallHeight),l.push(`${f?"added":"changed"} floor ${m.name}`);break}case"update_room":{const f=e.rooms[Ws(e.rooms,c.id,"room")];if(c.name!=null&&(f.name=String(c.name)),c.rect!=null){const m=mp(c.rect,u),[_,p]=[m[0]-f.rect[0],m[1]-f.rect[1]];if(c.moveContents!==!1&&(_||p)){const g=b=>Rr({rooms:[f]},b);for(const b of e.furniture)zc(e,b,f)&&g(b.pos)&&(b.pos=[Bi(b.pos[0]+_),Bi(b.pos[1]+p)]);for(const b of[...e.lights,...e.acs])b.room===f.id&&(b.pos=[Bi(b.pos[0]+_),Bi(b.pos[1]+p)])}f.rect=m}c.floor!=null&&(vr.includes(c.floor)||ye(`${u}: "floor" must be one of ${vr.join(", ")}`),f.floor=c.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=Ws(e.rooms,c.id,"room");[...e.lights,...e.acs].filter(p=>p.room===c.id).some(Nn)&&ye(`${u}: this room has devices linked to real hardware; unlink them in the editor first`);const _=e.rooms[f];e.furniture.forEach((p,g)=>{g<i&&zc(e,p,_)&&Rr({rooms:[_]},p.pos)&&o.add(g)}),e.lights=e.lights.filter(p=>p.room!==c.id),e.acs=e.acs.filter(p=>p.room!==c.id),e.rooms.splice(f,1),l.push(`removed room ${_.name}`);break}case"furnish_room":{const f=e.rooms[Ws(e.rooms,c.room,"room")];Array.isArray(c.items)||ye(`${u}: "items" must be a list of furniture`),e.furniture.forEach((m,_)=>{_<i&&Array.isArray(m.pos)&&zc(e,m,f)&&Rr({rooms:[f]},m.pos)?.id===f.id&&o.add(_)}),c.items.forEach((m,_)=>a.push(nl(f.level&&!m?.level?{...m,level:f.level}:m,`${u}, item ${_+1}`))),l.push(`refurnished ${f.name} (${c.items.length} pieces)`);break}case"add_furniture":{const f=c.items||[c.item];f.forEach((m,_)=>a.push(nl(m,`${u}, item ${_+1}`))),l.push(`added ${f.map(m=>m.type).join(", ")}`);break}case"update_furniture":{const f=d(c,u);e.furniture[f]=nl({...e.furniture[f],...c.set||{}},u),l.push(`changed ${e.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=d(c,u);o.add(f),l.push(`removed ${e.furniture[f].type} #${f}`);break}case"add_opening":{const f=c.type||"door";["door","window","open"].includes(f)||ye(`${u}: "type" must be door, window or open`),(!yl(c.from)||!yl(c.to))&&ye(`${u}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&ye(`${u}: an opening must be horizontal or vertical`);const m={type:f,from:c.from.map(Bi),to:c.to.map(Bi)};c.level!=null&&(m.level=String(c.level)),f==="window"&&(ls(c.sill)&&(m.sill=c.sill),ls(c.head)&&(m.head=c.head)),e.openings.push(m),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&ye(`${u}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${e.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const f=c.op==="add_light",m=f?e.lights:e.acs,_=Cr(c,f?fp:pp);(typeof _.id!="string"||!_.id)&&ye(`${u}: "id" is required, e.g. "living.reading"`),[...e.lights,...e.acs].some(p=>p.id===_.id)&&ye(`${u}: id "${_.id}" is taken`),f&&!Zc.includes(_.type)&&ye(`${u}: "type" must be one of ${Zc.join(", ")}`),!f&&!su.includes(_.wall)&&ye(`${u}: "wall" must be one of ${su.join(", ")}`),m.push(_),l.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=c.op==="update_light",m=f?e.lights:e.acs,_=Ws(m,c.id,f?"light":"AC"),p=Cr(c.set,(f?fp:pp).filter(g=>g!=="id"));(Lr.some(g=>c.set?.[g])||c.set?.linked!=null)&&ye(`${u}: links to real devices are made in the editor, not here`),Object.assign(m[_],p),l.push(`changed ${m[_].name||m[_].id}`);break}case"remove_light":case"remove_ac":{const f=c.op==="remove_light",m=f?e.lights:e.acs,_=Ws(m,c.id,f?"light":"AC");Nn(m[_])&&ye(`${u}: "${m[_].name}" is a real device; unlink it in the editor before removing it`);const[p]=m.splice(_,1);for(const g of e.scenes)delete g[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=c.op==="add_scene",m=f?c:{...e.scenes[Ws(e.scenes,c.id,"scene")],...c.set||{}};f&&e.scenes.some(p=>p.id===c.id)&&ye(`${u}: a scene "${c.id}" already exists`),(typeof m.id!="string"||!m.id)&&ye(`${u}: "id" is required`),m.icon!=null&&!iu.includes(m.icon)&&ye(`${u}: "icon" must be one of ${iu.join(", ")}`);const _={id:m.id,name:String(m.name||m.id),icon:m.icon||"sparkles",lights:m.lights||{},acs:m.acs||{}};for(const[p,g]of Object.entries(_.lights))p!=="*"&&!e.lights.some(b=>b.id===p)&&ye(`${u}: unknown light "${p}"`),g.brightness!=null&&!(g.brightness>0&&g.brightness<=1)&&ye(`${u}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(_.acs))p!=="*"&&!e.acs.some(g=>g.id===p)&&ye(`${u}: unknown AC "${p}"`);f?e.scenes.push(_):e.scenes[e.scenes.findIndex(p=>p.id===c.id)]=_,l.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=Ws(e.scenes,c.id,"scene");l.push(`removed scene ${e.scenes[f].name}`),e.scenes.splice(f,1);break}default:ye(`${u}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),e.furniture=e.furniture.filter((c,h)=>!o.has(h)).concat(a),e.openings=e.openings.filter((c,h)=>!r.has(h)),{plan:e,changes:l,warnings:q0(e)}}function q0(n){try{du(structuredClone(n))}catch(e){ye(e.message)}const t=[];n.furniture.forEach((e,i)=>{fl.includes(e.type)||ye(`Furniture #${i} has unknown type "${e.type}"`),Rr(n,e.pos,ou(n,e))||t.push(`furniture #${i} (${e.type}) stands outside every room of its floor`)});for(const e of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===e.room);i&&Rr({rooms:[i]},e.pos)?.id!==i.id&&t.push(`${e.name||e.id} is outside its room "${i.name}"`)}return t}function IE(n,t){(!t||typeof t!="object"||!Array.isArray(t.rooms))&&ye('"plan" must be a floor plan object with a "rooms" list');const e=LE(structuredClone(t),n);e.furniture=(e.furniture||[]).map((s,o)=>nl(s,`Furniture #${o}`)),n.version!=null&&e.version==null&&(e.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Nn(s)&&![...e.lights||[],...e.acs||[]].some(o=>o.id===s.id));return i.length&&ye(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:e,warnings:q0(e)}}const UE={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Hc(){return fl.map(n=>{const[t,e]=r2({type:n});return{type:n,footprint:[Bi(t),Bi(e)],about:UE[n]||n}})}const mr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},gr={warm:2700,neutral:4e3,cool:6500},$a=(n,t,e)=>Math.min(e,Math.max(t,n)),gp=n=>`${Math.round(n*100)}%`;class ru extends Error{}const In=n=>{throw new ru(n)};function NE({store:n,config:t,raw:e,render:i,onAction:s}){const{state:o}=n,r=new Map(t.rooms.map(A=>[A.id,A.name]));function a(A){const O=A.capabilities;return O.length?[O.includes("brightness")&&"dims",O.includes("temp")&&"white temperature",O.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(A,O=o.lights[A.id]){if(!O.on)return"off";const y=["on"];return A.capabilities.includes("brightness")&&y.push(gp(O.brightness)),O.color&&A.capabilities.includes("color")?y.push(`colour ${O.color}`):A.capabilities.includes("temp")&&y.push(`${O.temp} K`),y.join(", ")}function d(A,O=o.acs[A.id]){const y=`room ${O.roomTemp.toFixed(1)}°C`;return O.on?`on, ${O.mode}, target ${O.target}°C, fan ${O.fan} (${y})`:`off (${y})`}const c=A=>({id:A.id,name:A.name,room:A.room,type:A.type,abilities:A.capabilities,real:Nn(A),...o.lights[A.id],brightness:Math.round(o.lights[A.id].brightness*100)}),h=A=>({id:A.id,name:A.name,room:A.room,real:Nn(A),min:A.min,max:A.max,modes:n.acFeatures(A.id).modes,fans:n.acFeatures(A.id).fans,on:o.acs[A.id].on,target:o.acs[A.id].target,mode:o.acs[A.id].mode,fan:o.acs[A.id].fan,roomTemp:o.acs[A.id].roomTemp});function u(){const A=t.lights.filter(L=>o.lights[L.id].on).length,O=t.acs.filter(L=>o.acs[L.id].on).length,y=t.scenes.find(L=>L.id===o.scene),D=[`Home "${t.name}": ${t.rooms.length} rooms, ${t.lights.length} lights (${A} on), ${t.acs.length} air conditioners (${O} running).${y?` Active scene: ${y.name}.`:""}`];for(const L of t.rooms){const q=t.lights.filter(ct=>ct.room===L.id),tt=t.acs.filter(ct=>ct.room===L.id);if(!q.length&&!tt.length){D.push("",`${L.name} [${L.id}] — no devices`);continue}D.push("",`${L.name} [${L.id}]`);for(const ct of q)D.push(`  • ${ct.name} [${ct.id}] — light (${ct.type}; ${a(ct)}): ${l(ct)}`);for(const ct of tt)D.push(`  • ${ct.name} [${ct.id}] — air conditioner (${ct.min}–${ct.max}°C): ${d(ct)}`)}return t.scenes.length&&D.push("",`Scenes: ${t.scenes.map(L=>`${L.name} [${L.id}]`).join(", ")}`),D.join(`
`)}function f(){return{home:t.name,scene:o.scene,rooms:t.rooms.map(A=>({id:A.id,name:A.name,lights:t.lights.filter(O=>O.room===A.id).map(c),acs:t.acs.filter(O=>O.room===A.id).map(h)})),scenes:t.scenes.map(A=>({id:A.id,name:A.name}))}}const m=A=>String(A).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(A,O,y){A==null&&In(`Say which ${y} to change: ids, room ids, names, or "all".`);const D=Array.isArray(A)?A:[A];D.length||In(`The list of ${y} is empty.`);const L=new Set;for(const q of D){const tt=m(q);if(tt==="all"||tt==="*"||tt==="everything"){for(const Q of O)L.add(Q);continue}const ct=O.find(Q=>Q.id===q);if(ct){L.add(ct);continue}const at=t.rooms.find(Q=>Q.id===q||m(Q.name)===tt);if(at){const Q=O.filter(Rt=>Rt.room===at.id);Q.length||In(`${at.name} has no ${y}.`);for(const Rt of Q)L.add(Rt);continue}const wt=O.filter(Q=>m(Q.name)===tt||m(`${r.get(Q.room)} ${Q.name}`)===tt);if(wt.length===1){L.add(wt[0]);continue}const X=O.filter(Q=>m(`${r.get(Q.room)} ${Q.name} ${Q.id}`).includes(tt));if((wt.length>1||X.length>1)&&In(`"${q}" matches several ${y}: ${(wt.length>1?wt:X).map(Q=>`${Q.name} [${Q.id}]`).join(", ")}. Use an id.`),X.length===1){L.add(X[0]);continue}In(`No ${y.replace(/s$/,"")} matches "${q}". Known: ${O.map(Q=>`${Q.name} [${Q.id}]`).join(", ")}.`)}return[...L]}function p(A){const O=m(A);if(mr[O])return mr[O];const y=String(A).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(y)?y.toLowerCase():(In(`Colour "${A}" is not understood. Use #rrggbb or one of ${Object.keys(mr).join(", ")}.`),null)}function g(A){const O=_(A.lights??A.targets??A.target,t.lights,"lights"),y=[],D=[];for(const L of O){const q=L.capabilities,tt={};if(A.on!=null&&(tt.on=!!A.on),A.brightness!=null){const ct=Number(A.brightness);Number.isFinite(ct)||In('"brightness" is a percentage, 1–100.'),q.includes("brightness")?(tt.brightness=$a(ct>1||ct===0?ct/100:ct,.05,1),tt.on??=!0):y.push(`${L.name} cannot dim.`)}A.white!=null&&A.color_temperature==null&&(A.color_temperature=gr[m(A.white)]??In('"white" is warm, neutral or cool.')),A.color_temperature!=null&&(q.includes("temp")?(tt.temp=$a(Number(A.color_temperature),2200,6500),tt.color=null,tt.on??=!0):y.push(`${L.name} has no adjustable white.`)),A.color!=null&&(q.includes("color")?(tt.color=p(A.color),tt.on??=!0):y.push(`${L.name} cannot change colour.`)),A.toggle&&(tt.on=!o.lights[L.id].on),Object.keys(tt).length&&(n.setLight(L.id,tt),D.push(L))}return!D.length&&!y.length&&In('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:D,notes:y}}function b(A){const O=_(A.acs??A.targets??A.target,t.acs,"air conditioners"),y=[],D=[];for(const L of O){const q=n.acFeatures(L.id),tt={};if(A.temperature!=null){const ct=Math.round(Number(A.temperature));Number.isFinite(ct)||In('"temperature" is in °C.'),(ct<L.min||ct>L.max)&&y.push(`${L.name} goes from ${L.min} to ${L.max}°C; set to ${$a(ct,L.min,L.max)}.`),tt.target=$a(ct,L.min,L.max)}A.mode!=null&&(q.modes.includes(A.mode)||In(`${L.name} modes: ${q.modes.join(", ")}.`),tt.mode=A.mode),A.fan!=null&&(q.fans.includes(A.fan)||In(`${L.name} fan speeds: ${q.fans.join(", ")}.`),tt.fan=A.fan),A.on!=null?tt.on=!!A.on:Object.keys(tt).length&&(tt.on=!0),Object.keys(tt).length&&(n.setAC(L.id,tt),D.push(L))}return D.length||In('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:D,notes:y}}function R(A){const O=m(A.scene??""),y=t.scenes.find(D=>D.id===A.scene||m(D.name)===O);return y||In(`No scene "${A.scene}". Scenes: ${t.scenes.map(D=>`${D.name} [${D.id}]`).join(", ")||"none"}.`),n.applyScene(y.id),y}function M(A,O,y){return[...A.map(L=>y==="light"?`${r.get(L.room)} · ${L.name}: ${l(L)}`:`${r.get(L.room)} · ${L.name}: ${d(L)}`),...O].join(`
`)}function T(A,O){const y=A.map(q=>q.name),D=y.length>3?`${y.length} ${O==="light"?"lights":"ACs"}`:y.join(", ");if(O==="light"){const q=A.filter(wt=>o.lights[wt.id].on).length,tt=q===A.length?"On":q===0?"Off":"Set",ct=o.lights[A[0].id],at=A.length===1&&ct.on&&A[0].capabilities.includes("brightness")?` · ${gp(ct.brightness)}`:"";return`${tt}: ${D}${at}`}const L=o.acs[A[0].id];return L.on?`${D} → ${L.target}° ${L.mode}`:`Off: ${D}`}const P={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},z={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Hc().map(A=>A.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},E=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:u(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:P,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(gr)},color:{type:"string",description:`#rrggbb or ${Object.keys(mr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(A){const{changed:O,notes:y}=g(A);return{text:M(O,y,"light")||y.join(`
`),summary:O.length?T(O,"light"):y[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...P,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:Rp},fan:{type:"string",enum:Pp}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(A){const{changed:O,notes:y}=b(A);return{text:M(O,y,"ac"),summary:T(O,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(A){const O=R(A),y=t.lights.filter(D=>o.lights[D.id].on);return{text:`Scene "${O.name}" is on. Lights on now: ${y.map(D=>`${D.name} (${l(D)})`).join(", ")||"none"}.`,summary:`Scene · ${O.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const A=PE(e),O=(A.furniture||[]).map((y,D)=>({index:D,...y}));return{text:`${vp}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Hc().map(y=>`  ${y.type} — [${y.footprint.join(", ")}] — ${y.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...A,furniture:O},null,1)}`,data:{plan:{...A,furniture:O},catalogue:Hc()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:vr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:z},item:z,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Zc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:su},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:iu},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(A){const{plan:O,changes:y,warnings:D}=DE(e,A.operations);return{text:`Saved: ${y.join("; ")}. The 3D model on the user's screen is updating now.`+(D.length?`
Check: ${D.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:A.note||OE(y.join(", ")),savePlan:O}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(A){const O=typeof A.plan=="string"?JSON.parse(A.plan):A.plan;for(const L of O?.furniture||[])delete L.index;const{plan:y,warnings:D}=IE(e,O);return{text:"Saved. The 3D model on the user's screen is updating now."+(D.length?`
Check: ${D.join("; ")}.`:""),summary:A.note||"Replaced the floor plan",savePlan:y}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(A){A.room&&!t.rooms.some(L=>L.id===A.room)&&In(`No room "${A.room}".`);const O=await i?.(A.room||null);O||In("The 3D view cannot draw right now.");const[y,D]=O.split(",");return{image:{data:D,mimeType:y.slice(5).split(";")[0]},text:`The 3D model${A.room?` of ${r.get(A.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],x=(A,O)=>A.group==="read"||A.group==="control"&&O?.control!==!1||A.group==="edit"&&O?.edit!==!1;function w(A){return E.filter(O=>x(O,A)).map(({name:O,title:y,description:D,inputSchema:L,annotations:q})=>({name:O,title:y,description:D,inputSchema:L,annotations:q}))}async function B(A,O,y,D){const L=E.find(q=>q.name===A);if(!L)return k(`Unknown tool "${A}". Tools: ${w(y).map(q=>q.name).join(", ")}.`,`Unknown tool ${A}`);if(!x(L,y))return k(`The owner of this home has not allowed ${L.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${L.title}`);try{const q=await L.run(O||{});L.group==="control"&&s?.({client:D,summary:q.summary});const tt=[];q.image&&tt.push({type:"image",...q.image}),tt.push({type:"text",text:q.text});const ct={content:tt,isError:!1,summary:q.summary,quiet:q.quiet||!1};return q.data&&(ct.structuredContent=q.data),q.savePlan&&(ct.savePlan=q.savePlan),q.undo&&(ct.undo=!0),ct}catch(q){return!(q instanceof ru)&&!(q instanceof X0)&&!(q instanceof SyntaxError)&&console.error(q),k(q.message,`${L.title} failed: ${q.message.length>80?`${q.message.slice(0,78)}…`:q.message}`)}}function k(A,O){return{content:[{type:"text",text:`Error: ${A}`}],isError:!0,summary:O}}function V(A,O,y,D){const[L,q,tt,ct]=A,at=(X,Q)=>({text:`${X}

${W(O)}`,summary:Q,ok:!0}),wt=(X,Q=400)=>({text:`Not done: ${X}

The guide with every link: ${O}`,status:Q,ok:!1,summary:`Link refused: ${X}`});try{if(L==="state"||!L)return{text:`${u()}

${W(O)}`,summary:"Looked at the home",ok:!0};if(y?.control===!1)return wt("the owner has not allowed controlling devices through this link.",403);let X;if(L==="light"){const Q={lights:[q]};if(tt==="on"||tt==="off")Q.on=tt==="on";else if(tt==="toggle")Q.toggle=!0;else if(tt==="brightness")Q.brightness=Number(ct);else if(gr[tt])Q.color_temperature=gr[tt];else if(tt==="kelvin")Q.color_temperature=Number(ct);else if(tt==="color")Q.color=ct;else return wt(`unknown light action "${tt}".`);return X=g(Q),s?.({client:D,summary:T(X.changed,"light")}),at(`Done.
${M(X.changed,X.notes,"light")}`,T(X.changed,"light"))}if(L==="ac"){const Q={acs:[q]};if(tt==="on"||tt==="off")Q.on=tt==="on";else if(tt==="temp")Q.temperature=Number(ct);else if(tt==="mode")Q.mode=ct;else if(tt==="fan")Q.fan=ct;else return wt(`unknown AC action "${tt}".`);return X=b(Q),s?.({client:D,summary:T(X.changed,"ac")}),at(`Done.
${M(X.changed,X.notes,"ac")}`,T(X.changed,"ac"))}if(L==="scene"){const Q=R({scene:q});return s?.({client:D,summary:`Scene · ${Q.name}`}),at(`Done. Scene "${Q.name}" is on.`,`Scene · ${Q.name}`)}if(L==="room"||L==="all"){const Q=L==="room"?q:"all",[Rt,qt]=L==="room"?[tt,ct]:[q,tt];if(L==="all"&&Rt==="off"){n.setAllLights(!1);for(const Pt of t.acs)n.setAC(Pt.id,{on:!1});return s?.({client:D,summary:"Everything off"}),at("Done. Every light and air conditioner is off.","Everything off")}if(Rt==="lights"&&(qt==="on"||qt==="off")){X=g({lights:[Q],on:qt==="on"});const Pt=`${qt==="on"?"On":"Off"}: ${Q==="all"?"all lights":`${r.get(Q)||Q} lights`}`;return s?.({client:D,summary:Pt}),at(`Done.
${M(X.changed,X.notes,"light")}`,Pt)}if(Rt==="acs"&&(qt==="on"||qt==="off")){X=b({acs:[Q],on:qt==="on"});const Pt=`${qt==="on"?"On":"Off"}: ${Q==="all"?"all ACs":`${r.get(Q)||Q} ACs`}`;return s?.({client:D,summary:Pt}),at(`Done.
${M(X.changed,X.notes,"ac")}`,Pt)}}return wt(`"${A.join("/")}" is not an action link.`,404)}catch(X){return X instanceof ru||console.error(X),wt(X.message)}}const W=A=>`The home now:
${u()}

All actions: ${A}`;function N(A){const O=[A?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",A?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${O.length?` and ${O.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(A?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function H(A,O){const y=O?.control!==!1,D=O?.edit!==!1,L=[];if(L.push(`# House Control — ${t.name}`,""),L.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),L.push("## Rules",""),L.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),L.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),L.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),L.push("- Air conditioners may be infrared: the state below is what was last sent to them."),y||L.push("- The owner made this link read-only for devices: you can look, but not switch anything."),L.push(""),L.push("## How to act",""),L.push("Use the first of these that you can:",""),L.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${A}/mcp\` (Streamable HTTP, no sign-in). Tools: ${w(O).map(q=>q.name).join(", ")}.`),L.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${A}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${A}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${A}/api/tools\`; OpenAPI: \`${A}/openapi.json\`.`),L.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${A}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),L.push(""),L.push("## The home right now","","```",u(),"```",""),L.push(`Fresh state at any time: ${A}/do/state`,""),y){L.push("## Action links",""),L.push("### Everything"),L.push(`- All lights on: ${A}/do/all/lights/on`),L.push(`- All lights off: ${A}/do/all/lights/off`),t.acs.length&&L.push(`- Every air conditioner off: ${A}/do/all/acs/off`),L.push(`- Everything off (lights and air conditioners): ${A}/do/all/off`);for(const q of t.scenes)L.push(`- Scene "${q.name}": ${A}/do/scene/${encodeURIComponent(q.id)}`);for(const q of t.rooms){const tt=t.lights.filter(at=>at.room===q.id),ct=t.acs.filter(at=>at.room===q.id);if(!(!tt.length&&!ct.length)){L.push("",`### ${q.name}`),tt.length>1&&L.push(`- All ${q.name} lights: on ${A}/do/room/${q.id}/lights/on · off ${A}/do/room/${q.id}/lights/off`);for(const at of tt){const wt=`${A}/do/light/${encodeURIComponent(at.id)}`,X=[`on ${wt}/on`,`off ${wt}/off`];if(at.capabilities.includes("brightness"))for(const Q of[10,30,50,75,100])X.push(`${Q}% ${wt}/brightness/${Q}`);if(at.capabilities.includes("temp"))for(const Q of Object.keys(gr))X.push(`${Q} white ${wt}/${Q}`);if(at.capabilities.includes("color"))for(const Q of Object.keys(mr))X.push(`${Q} ${wt}/color/${Q}`);L.push(`- ${at.name} [${l(at)}]: ${X.join(" · ")}`)}for(const at of ct){const wt=`${A}/do/ac/${encodeURIComponent(at.id)}`,X=n.acFeatures(at.id),Q=[];for(let Rt=Math.max(at.min,17);Rt<=Math.min(at.max,28);Rt++)Q.push(`${Rt}° ${wt}/temp/${Rt}`);L.push(`- ${at.name} [${d(at)}]: on ${wt}/on · off ${wt}/off`),L.push(`  - temperature (switches it on): ${Q.join(" · ")}`),L.push(`  - mode: ${X.modes.map(Rt=>`${Rt} ${wt}/mode/${Rt}`).join(" · ")}`),L.push(`  - fan: ${X.fans.map(Rt=>`${Rt} ${wt}/fan/${Rt}`).join(" · ")}`)}}}L.push("")}if(D){L.push("## Changing the home itself (the 3D model)",""),L.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),L.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${A}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),L.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),L.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),L.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const q=t.rooms[0]?.id||"living";L.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${q}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),L.push(vp,"")}return L.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),L.join(`
`)}return{async handle(A){const{op:O,permissions:y,base:D,client:L}=A;switch(O){case"tools":return{tools:w(y)};case"call":return B(A.tool,A.arguments,y,L);case"guide":return{text:H(D,y)};case"instructions":return{text:N(y)};case"link":return V(A.path||[],D,y,L);default:return{error:`Unknown request ${O}`}}}}}const OE=n=>n.charAt(0).toUpperCase()+n.slice(1),vp=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,FE=720,_p=360,xp=480,kE=600;function BE(n,t,e,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(xp,Math.max(_p,n/2));return{kind:"split",start:n-s,end:n-s}}if(e&&e.width>0&&e.height>e.width)return{kind:"split",start:e.x,end:e.x+e.width};if(e&&e.height>0)return{kind:"table",start:e.y,end:e.y+e.height};if(n>=FE&&n>t*.8){const s=Math.min(xp,Math.max(_p,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=kE&&t>n?{kind:"stack",start:Math.round(t/2)}:{kind:"stack",start:null}}const zE=(n,t)=>n&&t&&n.kind===t.kind&&n.start===t.start&&n.end===t.end;function HE(n,t,e){const{kind:i,id:s}=e;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:e.on??!n.state.lights[s].on});break;case"room":{const o=t.lights.filter(a=>a.room===s).map(a=>a.id),r=e.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(e.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:e.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(e.target)&&n.setAC(s,{target:e.target});break;default:return!1}return!0}const GE=900;let Gc=0,yp=0;function VE(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Mp(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function bp(n,t){try{const e=t.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new e(t,{bubbles:!0}))}catch{}}const Vc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function WE(){const n=VE();if(n){for(const t of["pointerdown","pointermove","keydown"])window.addEventListener(t,e=>{const i=performance.now();if(Mp(n)){bp(n,t),Gc=i+GE,Vc(e);return}if(i<Gc){Vc(e);return}t!=="pointermove"&&i-yp>1e3&&(yp=i,bp(n,t))},{capture:!0,passive:!1});for(const t of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(t,e=>{(performance.now()<Gc||Mp(n))&&Vc(e)},{capture:!0,passive:!1})}}Gu();ml();const Wc=[62,50],Oo=document.getElementById("app");Yn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const t=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));Yn&&t&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${t}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function $c(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),t=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),t}function $E(n,t){const e=new URL(location.href);e.searchParams.set("mode",n),t&&e.searchParams.set("room",t),location.href=e.toString()}function XE(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Pr(n,t){console.error(t),Oo.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(t?.message||t)))),String(t?.message||t)}async function qE(){let n,t;try{t=await cu(),n=du(structuredClone(t))}catch(y){Pr("Could not open this home",y);return}zS(n.theme);const e=zm(n);um(n);const i=[...n.lights,...n.acs].some(Nn);if(!e.restored&&!i){const y=n.scenes.find(D=>D.id==="cozy")||n.scenes[1]||n.scenes[0];y&&e.applyScene(y.id),n.acs[0]&&e.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=CE(Oo,n,e,{onFocus:y=>s?.focus(y),onSunMode:()=>f(),onMenu:(y,D)=>{if(D!=="escape"){if(D!=="agent")if(D==="scan")$E("scan",o.room!=="all"?o.room:null);else if(D==="kiosk"){const{on:L,ok:q}=tE();o.setKioskIcon(L),o.toast(q?L?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else D==="layout"?o.openSheet({kind:"display"}):XE()}}});try{let y=function(L){if(L.kind==="ac"||L.kind==="group"){o.openSheet({kind:L.kind,id:L.id});return}const q=e.lightCfg.get(L.id);if(q.dumb||q.plate&&!Nn(q)){D(L);return}o.openSheet({kind:"light",id:L.id})},D=function(L){if(L)if(L.kind==="light"){const q=e.lightCfg.get(L.id);if(["leak","gas","co2"].includes(q.type)){o.safetyTap(q);return}if(["valve","siren"].includes(q.type)){o.confirmPower(q,!e.state.lights[q.id]?.on,()=>{e.toggleLight(q.id)});return}if(!n.explainSwitches&&(q.dumb||q.plate&&!Nn(q))){const tt=q.dumb&&q.poweredBy?e.lightCfg.get(q.poweredBy):null,ct=tt?tt.id:L.id;o.confirmPower(e.lightCfg.get(ct),!e.state.lights[ct]?.on,()=>{e.toggleLight(ct);for(const at of n.lights)at.poweredBy===ct&&s.highlight(at.id,2)});return}if(q.dumb){const tt=q.poweredBy&&e.lightCfg.get(q.poweredBy);tt&&s.highlight(tt.id),o.toast(tt?`${q.name} is powered by ${tt.name}${Nn(tt)?"":" (a plain switch)"}`:`${q.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(q.plate&&!Nn(q)){s.highlight(q.id,2);const tt=n.lights.filter(ct=>ct.poweredBy===q.id).map(ct=>ct.name);o.toast(`${q.name} is a plain switch${tt.length?` for ${tt.join(", ")}`:""}`);for(const ct of n.lights)ct.poweredBy===q.id&&s.highlight(ct.id,2);return}o.confirmPower(q,!e.state.lights[L.id].on,()=>{e.toggleLight(L.id);for(const tt of n.lights)tt.poweredBy===L.id&&s.highlight(tt.id,2)})}else L.kind==="ac"?o.openSheet(L):L.kind==="room"&&o.selectRoom(L.id)};s=R0(o.canvas,n,e,{background:Zd().bg,level:YE(n),onLevel(L){o.levelShown(L);try{localStorage.setItem(Y0(n),L)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:L=>{if(hs.low||hs.source==="pinned"||C0())return;const q=$d(Wd.low);s?.setGraphics({...q}),ml(),o.toast(`Switched to Low power for smooth motion on this device (${L} fps). Display settings change it back.`)},onPick:L=>D(L),onAmbiguous:(L,q,tt)=>o.choose(L,q,ct=>tt==="hold"?y(ct):D(ct),{onHover:ct=>{ct?.kind==="light"&&s.highlight(ct.id,1.2)}}),onHold:L=>y(L)})}catch(y){Pr("3D view failed to start",y);return}o.attach(s),eE(),ym(n,(y,D)=>s.setPresence(y,D));let r=new Map;f2(n,{sources(y){o.setTimerSources(y);const D=new Map;for(const[L,q]of y)D.set(q.entity,[...D.get(q.entity)||[],L]);r=new Map;for(const L of D.values()){const q=L.filter(tt=>!n.lights.find(ct=>ct.id===tt)?.plate);for(const tt of q.length?q:L)r.set(tt,!0)}},tick(y){o.setTimers(y),s.setTimers(new Map([...y].filter(([D])=>r.has(D))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",d={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let c="auto";try{const y=localStorage.getItem(l);(y==="day"||y==="night")&&(c=y)}catch{}let h=null;function u(){a||(s.setSun(c==="auto"?h:d[c]),o.setSunMode(c))}function f(){c={auto:"day",day:"night",night:"auto"}[c];try{c==="auto"?localStorage.removeItem(l):localStorage.setItem(l,c)}catch{}u()}if(kS(y=>{s?.setBackground?.(y.bg),o.themeChanged?.()}),(n.showWeather!==!1||n.weatherFx!==!1)&&xm(y=>{o.setWeather(y),n.weatherFx!==!1&&s.setWeather(y&&!y.stale?y:null)},{entity:n.weather||null}),a){const[y,D]=a.split(",").map(Number);s.setSun({azimuth:y,elevation:D})}else _m(y=>{h=y,c==="auto"&&s.setSun(y)}),u();const m=gm(n).map((y,D)=>({...y,color:pl[D%pl.length]}));m.length&&(s.setGroups(m),o.setGroups(m,{toggle:(y,D)=>vm(y.id,D).catch(L=>o.toast(`${y.name}: ${L.message||L}`)),show:(y,D)=>s.showGroup(y.id,D)}));const _=document.documentElement,[p,g,b,R]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let M=window.__HOUSE_BOOT__?.fold||(R?{x:p,y:g,width:b,height:R}:null),T=null,P=innerWidth>=600;function z(){if(!Yn)return;const y=BE(innerWidth,innerHeight,M,E0()),D=innerWidth>=600;if(T&&D&&!P&&s.intro(),P=D,zE(T,y))return;const L=T&&T.kind!==y.kind;T=y,_.classList.toggle("split",y.kind==="split"),_.classList.toggle("table",y.kind==="table");for(const[q,tt]of[["--split-start",y.start],["--split-end",y.end]])tt==null?_.style.removeProperty(q):_.style.setProperty(q,`${Math.round(tt)}px`);L&&(o.relayout(),V())}ui.setFold=y=>{M=y||null,z()},window.addEventListener("house3d:layout",z),window.addEventListener("resize",z),z();const E=n.levels.length>1?44:0,x=n.hideRoomList===!0;_.classList.toggle("no-list",x);const w=n.scenesDock;_.dataset.dock=w;let B=0;function k(){let y=0;try{const D=window.frameElement;if(D){const L=window.parent.visualViewport?.height||window.parent.innerHeight;y=Math.max(0,Math.min(innerHeight*.5,Math.round(D.getBoundingClientRect().bottom-L)))}}catch{}y!==B&&(B=y,document.documentElement.style.setProperty("--frame-cut",`${y}px`),V())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(k)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(k)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(k),{capture:!0,passive:!0})}catch{}function V(){const y=Yn?50+$c():Wc[0],D=innerWidth<600;x&&D?s.setInsets($c()+140,E+86+B):x&&w==="top"?s.setInsets(y+84,E):x&&w==="bottomRight"?s.setInsets(y,E+90):x?s.setInsets(y,E,w==="rail"?84:112):Yn?s.setInsets(50+$c(),(T?.kind==="stack"?36:0)+E):s.setInsets(Wc[0],Wc[1]+E)}V(),k(),setTimeout(k,800),new ResizeObserver(()=>{k(),Yn?V():s.resize()}).observe(o.canvas);const W=()=>{s.setRunning(!0),s.intro()},N=()=>{s.setRunning(!1)};if(ui.shown=W,ui.hidden=()=>{N(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},ui.setNotch=y=>o.setNotch(y),Yn){let y=null;window.addEventListener("pointerdown",D=>{const L=T?.kind==="split"?T.end:0;y=D.clientX>=L&&D.clientX-L<28?{x:D.clientX,y:D.clientY}:null},!0),window.addEventListener("pointerup",D=>{const L=y&&D.clientX-y.x>56&&Math.abs(D.clientY-y.y)<80;y=null,L&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{y=null},!0)}ui.applyRemote=y=>e.applyRemote(y),e.onSettled=fm,pm(y=>e.applyRemote(y)),ui.adopt=y=>e.adopt(y),ui.share=()=>e.share(),ui.widget=y=>{e.source="Widget";try{for(const D of[].concat(y))HE(e,n,D)}finally{e.source=null}},ui.openDevice=y=>{e.acCfg.has(y)?o.openSheet({kind:"ac",id:y}):e.lightCfg.has(y)?o.openSheet({kind:"light",id:y}):n.rooms.some(D=>D.id===y)&&(o.closeSheet(),o.selectRoom(y))};const H=NE({store:e,config:n,raw:t,render:y=>KE(n,e,y),onAction:({client:y,summary:D})=>{D&&o.toast(D,y||"AI")}});ui.agent=async y=>{e.source=y.client||"AI";try{return JSON.stringify(await H.handle(y))}finally{e.source=null}},ui.agentLive=y=>o.setAgentLive(!!y),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,ui.openAtLogin=y=>{},e.onDeviceError=(y,D)=>{const L=e.lightCfg.get(y)?.name||e.acCfg.get(y)?.name||y;o.toast(`${L}: ${D}`)};const A=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?N():A());for(const y of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(y,A,{passive:!0});const O=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");e.acCfg.has(O)?o.openSheet({kind:"ac",id:O}):e.lightCfg.has(O)&&o.openSheet({kind:"light",id:O}),W(),e.summary(),window.__house={store:e,world:s,panel:o,config:n}}const Y0=n=>`house.level:${n.name}`;function YE(n){try{return localStorage.getItem(Y0(n))}catch{return null}}async function KE(n,t,e){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=R0(i,n,t,{onHover(){},onPick(){}}),o.setInsets(0,0),e&&o.focus({kind:"room",id:e}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}WE();const Xa=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";Xa==="editor"?(document.documentElement.classList.add("mode-editor"),Kr(()=>import("./editor-Dzqv8wNW.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(Oo)).catch(n=>Pr("Editor failed to start",n))):Xa==="scan"?(document.documentElement.classList.add("mode-scan"),Kr(()=>import("./scan-DcgK6KgL.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(Oo)).catch(n=>Pr("Scan page failed to start",n))):Xa==="agent"?Kr(()=>import("./console-K9KtdT7F.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(Oo)).catch(n=>Pr("AI Access failed to start",n)):Xa==="island"?(document.documentElement.classList.add("mode-island"),Kr(()=>import("./island-BT2oRkpY.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(Oo)).catch(n=>console.error(n))):qE();export{jE as A,zS as B,$t as C,Zd as D,zm as E,fl as F,el as G,ZE as L,Wn as M,Gs as N,hs as Q,ih as R,JE as S,no as T,wm as W,Om as a,QE as b,Cp as c,cu as d,lu as e,Yn as f,Be as g,v as h,Et as i,Nn as j,R0 as k,Dm as l,r2 as m,du as n,Em as o,$n as p,ui as q,Tm as r,Lm as s,tT as t,eT as u,Q2 as v,Ic as w,tb as x,vr as y,Zc as z};

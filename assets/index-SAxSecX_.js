const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-BEjjLxvB.js","./editor-CQM_qTBO.css","./scan-ShxtNTX2.js","./scan-DrPONqNR.css","./console-DdwRyPjM.js","./console-keppEKOa.css","./island-BC_bMiCD.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const B0="modulepreload",z0=function(n,t){return new URL(n,t).href},$d={},Vr=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");s=r(e.map(c=>{if(c=z0(c,i),c in $d)return;$d[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const p=a[_];if(p.href===c&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":B0,h||(m.as="script"),m.crossOrigin="",m.href=c,u&&m.setAttribute("nonce",u),document.head.appendChild(m),h)return new Promise((_,p)=>{m.addEventListener("load",_),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},td="homeassistant";function Ye(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const Ha=(n,t,e)=>Math.min(e,Math.max(t,n)),H0=(n,t,e)=>"#"+[n,t,e].map(i=>Math.round(Ha(i,0,255)).toString(16).padStart(2,"0")).join(""),G0=n=>{const t=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!t)return null;const e=parseInt(t[1],16);return[e>>16&255,e>>8&255,e&255]},ml=n=>!n||n.state==="unavailable"||n.state==="unknown";function fp(n=[]){const t={};for(const[e,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(t[e]=s)}return t}const V0=["auto","low","medium","high","turbo"],W0={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function pp(n=[]){const t={};for(const[e,i]of Object.entries(W0)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(t[e]=s)}return t}function $0(n){if(ml(n))return null;const t=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(t.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:Ha(s,.05,1)}:{on:!1}}if(n.entity_id?.startsWith("valve."))return{on:["open","opening"].includes(n.state)};if(n.entity_id?.startsWith("sensor.")){const i=Number(n.state);return Number.isFinite(i)?{on:i>=1200,value:i}:null}const e={on:n.state==="on"};return n.state==="on"&&Number.isFinite(t.brightness)&&(e.brightness=Ha(t.brightness/255,.05,1)),t.color_mode==="color_temp"&&Number.isFinite(t.color_temp_kelvin)?(e.temp=Ha(t.color_temp_kelvin,2200,6500),e.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(t.color_mode)&&Array.isArray(t.rgb_color)&&(e.color=H0(...t.rgb_color)),e}function X0(n){if(ml(n))return null;const t=n.attributes||{},e=fp(t.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(t.hvac_action==="idle"||t.hvac_action==="off");const s=Object.entries(e).find(([,c])=>c===n.state)?.[0];s&&(i.mode=s),Number.isFinite(t.temperature)?i.target=t.temperature:Number.isFinite(t.target_temp_low)&&Number.isFinite(t.target_temp_high)&&(i.target=Math.round((t.target_temp_low+t.target_temp_high)/2)),Number.isFinite(t.current_temperature)&&(i.roomTemp=t.current_temperature);const o=pp(t.fan_modes),r=Object.entries(o).find(([,c])=>c===t.fan_mode)?.[0];r&&(i.fan=r);const a=t.swing_modes||[];t.swing_mode&&a.length&&(i.swing=t.swing_mode==="off"?"off":"swing");const l=t.preset_modes||[];l.includes("sleep")&&(i.sleep=t.preset_mode==="sleep"),l.includes("eco")&&(i.eco=t.preset_mode==="eco");const u={modes:["cool","heat","dry","fan","auto"].filter(c=>e[c]),fans:V0.filter(c=>o[c]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:u}}function q0(n){if(ml(n))return null;const t=Number(n.state);return Number.isFinite(t)?n.attributes?.unit_of_measurement==="°F"?(t-32)*5/9:t:null}const Xd="script.light_soft_fade",Y0=.6;function K0([n,t,e]){const i=Math.max(n,t,e)/255,s=Math.min(n,t,e)/255,o=i-s,[r,a,l]=[n/255,t/255,e/255];let u=0;return o>0&&(u=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(u*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function Z0(n,t,e,i){const s=t?.attributes||{},o={};if(e)o.hs=K0(e);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(t?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(t?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:t?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function J0(n,t,e,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(d,f={},m=o)=>[m,d,{...r,...f}];if(o==="valve")return typeof t.on!="boolean"?[]:[a(t.on?"open_valve":"close_valve")];if(o==="binary_sensor"||o==="sensor")return[];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player"||o==="siren")return typeof t.on!="boolean"?[]:[a(t.on?"turn_on":"turn_off")];if(o==="cover")return t.on===!1?[a("close_cover")]:Number.isFinite(t.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(t.brightness*100)})]:t.on===!0||Number.isFinite(t.brightness)?[a("open_cover")]:[];if(o==="light"){if(t.on===!1)return[a("turn_off")];const d={};Number.isFinite(t.brightness)&&(d.brightness_pct=Math.round(t.brightness*100)),Number.isFinite(t.temp)&&(d.color_temp_kelvin=Math.round(t.temp));const f=G0(t.color);if(f&&(d.rgb_color=f),!Object.keys(d).length&&t.on!==!0)return[];const m=Object.keys(d).length&&s?.[Xd]?Z0(t,i,f,e):null;return m?[["script","turn_on",{entity_id:Xd,variables:{lights:n,to:m,seconds:Y0}}]]:[a("turn_on",d)]}if(o!=="climate")return[];const l=i?.attributes||{},u=fp(l.hvac_modes),c=pp(l.fan_modes),h=[];if(t.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(t.on===!0||t.mode){const d=!i||i.state==="off",f=Number.isFinite(e?.roomTemp)&&Number.isFinite(e?.target)&&e.roomTemp<e.target?"heat":"cool",m=t.mode||(d?f:e?.mode)||f,_=u[m]||Object.values(u)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(t.target)&&h.push(a("set_temperature",{temperature:t.target})),t.fan&&c[t.fan]&&h.push(a("set_fan_mode",{fan_mode:c[t.fan]})),t.swing&&h.push(a("set_swing_mode",{swing_mode:t.swing==="off"?"off":"on"}));for(const d of["sleep","eco"])typeof t[d]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:t[d]?d:"none"}));return h}const mr=new Map;function j0(n){mr.clear();const t=e=>e?.service===td&&e.id?e.id:null;for(const e of n.lights)t(e.link)&&mr.set(e.id,{kind:"light",entity:e.link.id});for(const e of n.acs)(t(e.link)||t(e.sensor))&&mr.set(e.id,{kind:"ac",entity:t(e.link),sensor:t(e.sensor)})}async function Q0({id:n,patch:t,state:e}){const i=mr.get(n),s=Ye();if(!i?.entity||!s)return;const o=J0(i.entity,t,e,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:u,...c}=l;await s.callService(r,a,c,{entity_id:u})}}const mp=new Set,tm=n=>{mp.add(n)};function em(n,{interval:t=250}={}){const e=new Map;let i=!0;const s=()=>{const r=Ye();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[u,c]of mr){const h=c.entity?r.states[c.entity]:null,d=c.sensor?r.states[c.sensor]:null,f=e.get(u);if(mp.delete(u)||i||!f||f.s!==h||f.t!==d)if(e.set(u,{s:h,t:d}),c.kind==="light"){const p=$0(h);p&&(a.lights[u]=p,l=!0)}else{const p=h?X0(h):null,g=p?{...p.ac}:{},b=q0(d);b!=null&&(g.roomTemp=b),Object.keys(g).length&&(a.acs[u]=g,l=!0),p&&(a.features[u]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,t);return()=>clearInterval(o)}function nm(){const n=Ye();if(!n)return[];const t=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},e=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:td,id:i,name:a.friendly_name||i,room:t(i),online:!ml(s)};if(r==="light"){const u=a.supported_color_modes||[],c=[];u.some(h=>h!=="onoff")&&c.push("brightness"),u.includes("color_temp")&&c.push("temp"),u.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&c.push("color"),e.push({...l,kind:"light",capabilities:c,detail:`light · ${u.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))e.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const u=a.supported_features&4?["brightness"]:[];e.push({...l,kind:"light",capabilities:u,detail:`cover · ${a.device_class||"cover"}${u.length?" · position":""}`})}else r==="media_player"?e.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="valve"||r==="siren"?e.push({...l,kind:"light",capabilities:[],detail:r==="valve"?`valve · ${a.device_class||"open/close"}`:"siren"}):r==="binary_sensor"&&["moisture","gas","smoke","carbon_monoxide","safety","problem"].includes(a.device_class)?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class} sensor`}):r==="sensor"&&(a.device_class==="carbon_dioxide"||/ppm/i.test(a.unit_of_measurement||""))?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class||"air"} sensor · ${a.unit_of_measurement||""}`}):r==="climate"?e.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&e.push({...l,kind:"sensor",detail:"temperature sensor"})}return e.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const Bc="house3d-data";async function gp(){const n=Ye();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:Bc}))?.house3d_plan||null}catch{return null}}async function zc(n){const t=Ye();if(!t?.callWS)throw new Error("Open this page from Home Assistant to save");if(!t.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let e=null;try{e=(await t.callWS({type:"lovelace/config",url_path:Bc}))?.house3d_plan||null}catch{}await t.callWS({type:"lovelace/config/save",url_path:Bc,config:{views:[],house3d_plan:n,house3d_plan_prev:e,saved:new Date().toISOString(),by:t.user?.name||null}})}function im(n){const t=Ye();if(!t)return[];const e=new Map;for(const o of n.lights)o.link?.service===td&&o.link.id&&e.set(o.link.id,[...e.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=t.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(t.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>e.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function sm(n,t){const e=Ye();if(!e)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await e.callService(i,t?"turn_on":"turn_off",{},{entity_id:n})}function om(n,{interval:t=5e3}={}){let e=null;const i=()=>{const o=Ye()?.states?.["sun.sun"];!o||o===e||(e=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,t);return()=>clearInterval(s)}function qd(){const n=Ye()?.config||{},t=(n.location_name||"").trim();if(t&&!/^(home|my home|house)$/i.test(t))return t;const e=n.time_zone||"";return e.includes("/")?e.split("/").pop().replace(/_/g," "):""}function rm(n,{entity:t=null,interval:e=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const d=Ye()?.states||{};return t&&d[t]?t:Object.keys(d).find(f=>f.startsWith("weather."))||null},l=()=>{const d=r&&Ye()?.states?.[r];if(!d){n(null);return}if(d.state==="unavailable"||d.state==="unknown"){let _=null;try{_=JSON.parse(localStorage.getItem("house3d.lastWeather")||"null")}catch{}n(_&&Date.now()-_.at<12*36e5?{..._,stale:!0,city:qd()}:null);return}const f=d.attributes||{},m={entity:r,condition:d.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:qd()};try{localStorage.setItem("house3d.lastWeather",JSON.stringify({...m,at:Date.now()}))}catch{}n(m)},u=async()=>{const d=Ye()?.connection;if(!(!d||!r||o))try{o=await d.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},c=()=>{const d=a();if(d!==r){r=d;try{o?.()}catch{}o=null,s=null,u()}const f=r&&Ye()?.states?.[r];f!==i&&(i=f,l())};c();const h=setInterval(c,e);return()=>{clearInterval(h);try{o?.()}catch{}}}const nn=n=>Ye()?.states?.[n]||null;function Yd(n){const t=Ye();return t?.devices?.[t?.entities?.[n]?.device_id]?.model||""}async function Wr(n,t,e={}){const i=Ye();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",t,e,{entity_id:n})}async function hs(n,t,e={},i=null){const s=Ye();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,t,e,i?{entity_id:i}:void 0)}function am(n,t,{interval:e=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=Ye()?.states;if(l)for(const u of i){const c=l[u.distance];let h=c?Number(c.state):NaN;const d=c?.attributes?.unit_of_measurement;d==="cm"?h/=100:d==="mm"?h/=1e3:d==="ft"&&(h*=.3048);const f={present:o(l[u.presence]),moving:o(l[u.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[u.inBed])},m=JSON.stringify(f);s.get(u.id)!==m&&(s.set(u.id,m),t(u.id,f))}};r();const a=setInterval(r,e);return()=>clearInterval(a)}const Hc=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","leak","gas","co2","valve","siren"],lm=["switch","outlet"],cm=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood"],_E=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter"],um=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter","gas","co2","valve","siren"],dm=["curtain","shutter"],hm=n=>cm.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(t=>t==="color"||t==="temp"),fm=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},Kd=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter","leak","gas","co2","valve","siren"],vp=["leak","gas","co2"],pm=[...vp,"valve","siren"],mm={switch:1.2,outlet:.3},$r={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},gm={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},vm={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},Zd={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function _m([n,t],e=[],i=null){let s=null;for(const o of e){if(!(o.type in $r)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??vm[o.type])+.04,a=gm[o.type]+.04,l=(o.rot||0)*Math.PI/180,u=n-o.pos[0],c=t-o.pos[1],h=u*Math.cos(l)-c*Math.sin(l),d=u*Math.sin(l)+c*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(d)>a/2)continue;const f=typeof $r[o.type]=="function"?$r[o.type](o):$r[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function Jd([n,t],e,i=[]){const s=(l,u)=>e.some(c=>l>c.x&&l<c.x+c.w&&u>c.z&&u<c.z+c.d),o=(l,u)=>i.some(c=>(c.type==="open"||c.type==="door")&&l>=Math.min(c.from[0],c.to[0])-.01&&l<=Math.max(c.from[0],c.to[0])+.01&&u>=Math.min(c.from[1],c.to[1])-.01&&u<=Math.max(c.from[1],c.to[1])+.01);let r=null;const a=.05;for(const l of e){const u=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[c,h,d,f,[m,_],p]of u)for(let g=c+.1;g<=h-.1+1e-6;g+=a){const[b,R]=f==="x"?[g,d]:[d,g];if(s(b+m*.06,R+_*.06)||o(b,R))continue;const M=Math.hypot(n-b,t-R);(!r||M<r.d)&&(r={d:M,pos:[Math.round(b*1e3)/1e3,Math.round(R*1e3)/1e3],rot:p})}}return r}const jd=["north","south","east","west"];class Gc extends Error{}const Vc=Hc,wr=["tuya","link","sensor"];function xm(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const Un=n=>!!xm(n),xE={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},dr=["oak","walnut","tile","stone","marble","carpet","paving","grass"],Ja=.3;function ed(n){const t=Array.isArray(n?.levels)?n.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:"Ground floor"}]}async function nd(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await gp();if(i)return i}const t=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",e=await fetch(`./plans/${t}.json`,{cache:"no-cache"});if(!e.ok)throw new Gc(`Plan "${t}" not found (HTTP ${e.status})`);try{return await e.json()}catch(i){throw new Gc(`Plan "${t}" is not valid JSON: ${i.message}`)}}async function yE(){return id(await nd())}function fn(n,t){if(!n)throw new Gc(t)}const Xr=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function id(n){fn(n&&typeof n=="object","Plan must be a JSON object"),fn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const t=new Set,e=(y,S)=>{fn(typeof y=="string"&&y,`${S} is missing an "id"`),fn(!t.has(y),`Duplicate id "${y}"`),t.add(y)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=ed(n).map(y=>{fn(!s.has(y.id),`Duplicate floor id "${y.id}"`),s.add(y.id);const S=Number.isFinite(y.wallHeight)&&y.wallHeight>0?y.wallHeight:i,B={id:y.id,name:y.name||y.id,wallHeight:S,elevation:o,wallColor:[y.wallColor,n.wallColor].find(k=>typeof k=="string"&&/^#[0-9a-f]{6}$/i.test(k))||null};return o+=S+Ja,B}),a=r[0].id,l=(y,S)=>y.level==null?a:(fn(s.has(y.level),`${S} is on unknown floor "${y.level}"`),y.level),u=[],c=n.rooms.map(y=>{e(y.id,"A room"),fn(Array.isArray(y.rect)&&y.rect.length===4&&y.rect.every(Number.isFinite),`Room "${y.id}" needs "rect": [x, z, width, depth]`);const[S,B,k,V]=y.rect;return fn(k>0&&V>0,`Room "${y.id}" has an empty rect`),{id:y.id,partOf:y.partOf||null,name:y.name||y.id,x:S,z:B,w:k,d:V,floor:y.floor||"oak",level:l(y,`Room "${y.id}"`),hidden:y.hidden===!0,active:y.active!==!1,showHuman:y.showHuman!==!1,outdoor:y.outdoor===!0}}),h=new Map(c.filter(y=>!y.partOf).map(y=>[y.id,y]));for(const y of c){const S=y.partOf?h.get(y.partOf):y;fn(S,`Room "${y.id}" is part of unknown room "${y.partOf}"`),u.push({id:S.id,part:y.id,name:S.name,x:y.x,z:y.z,w:y.w,d:y.d,floor:y.partOf?S.floor:y.floor,level:S.level,active:S.active,outdoor:S.outdoor})}const d=[...h.values()].map(y=>{const S=u.filter(N=>N.id===y.id),B=Math.min(...S.map(N=>N.x)),k=Math.min(...S.map(N=>N.z)),V=Math.max(...S.map(N=>N.x+N.w)),W=Math.max(...S.map(N=>N.z+N.d));return{id:y.id,name:y.name,x:B,z:k,w:V-B,d:W-k,floor:y.floor,level:y.level,hidden:y.hidden,active:y.active,showHuman:y.showHuman}}),f=new Set(d.map(y=>y.id)),m=new Map(c.map(y=>[y.id,y.partOf||y.id])),_=new Map(d.map(y=>[y.id,y.level])),p=(n.openings||[]).map((y,S)=>(fn(Xr(y.from)&&Xr(y.to),`Opening #${S+1} needs "from" and "to" points`),fn(y.from[0]===y.to[0]||y.from[1]===y.to[1],`Opening #${S+1} must be axis-aligned`),{type:y.type||"door",from:y.from,to:y.to,sill:y.sill??.85,head:y.head??2.1,level:l(y,`Opening #${S+1}`)})),g=(n.lights||[]).map(y=>{const S={...y,room:m.get(y.room)??y.room};return e(S.id,"A light"),fn(f.has(S.room),`Light "${S.id}" refers to unknown room "${S.room}"`),fn(Hc.includes(S.type),`Light "${S.id}" has unknown type "${S.type}" (use ${Hc.join(", ")})`),fn(Xr(S.pos),`Light "${S.id}" needs "pos": [x, z]`),{...S,name:S.name||S.id,rot:S.rot||0,capabilities:S.capabilities||[],level:_.get(S.room),...R(S)}}),b=new Set(g.map(y=>y.id));for(const y of g)fn(!y.poweredBy||b.has(y.poweredBy),`"${y.id}" is powered by unknown "${y.poweredBy}"`),fn(y.poweredBy!==y.id,`"${y.id}" cannot power itself`);function R(y){const S=lm.includes(y.type),B=!!(y.link?.id||y.tuya?.deviceId),k=dm.includes(y.type),V={plate:S,dumb:!S&&!k&&!B&&(!!y.poweredBy||Kd.includes(y.type)),device:Kd.includes(y.type),poweredBy:y.poweredBy||null};if(S){V.capabilities=[];const W=Jd(y.pos,u.filter(N=>N.id===y.room),p);W&&W.d<.6&&(V.pos=W.pos,V.rot=W.rot),V.y=y.y??mm[y.type]}if(um.includes(y.type)){const W=Jd(y.pos,u.filter(N=>N.id===y.room),p);W&&W.d<.6&&(V.pos=W.pos,V.rot=W.rot)}if((V.dumb||V.device)&&!k&&(V.capabilities=[]),k&&(V.cover=!0),y.type==="tv"&&(V.color=y.color||"#7fb0ff"),y.type==="washer"&&(V.color=y.color||"#9cc8ff"),y.type==="dryer"&&(V.color=y.color||"#ffb27a"),y.type==="bike"&&(V.color=y.color||"#5dff9a"),(y.type==="car"||y.type==="evCharger")&&(V.color=y.color||"#4dff9a"),y.type==="leak"&&(V.color="#3fa0ff"),y.type==="gas"&&(V.color="#ff3b2f"),y.type==="valve"&&(V.color=y.medium==="gas"?"#ffd24a":"#4dd2ff"),y.type==="siren"&&(V.color="#ff2020"),pm.includes(y.type)&&(V.safety=y.type),Zd[y.type]&&y.ySnap!==!1){const W=_m(y.pos,n.furniture||[],y.level);W&&(V.surface=W,V.y=Math.round((W.top+Zd[y.type](y))*1e3)/1e3)}return V}const M=(n.acs||[]).map(y=>{const S={...y,room:m.get(y.room)??y.room};e(S.id,"An AC"),fn(f.has(S.room),`AC "${S.id}" refers to unknown room "${S.room}"`),fn(Xr(S.pos),`AC "${S.id}" needs "pos": [x, z]`),fn(jd.includes(S.wall),`AC "${S.id}" needs "wall": one of ${jd.join(", ")}`);const B=["thermostat","cassette","ducted","floor"].includes(S.type)?S.type:"ac",k=n.wallHeight??2.6,V={thermostat:1.5,cassette:k,ducted:k,floor:0,ac:2.2}[B];return{...S,name:S.name||S.id,type:B,y:S.y??V,min:S.min??16,max:S.max??30,level:_.get(S.room)}}),C=(n.scenes||[]).map(y=>(fn(typeof y.id=="string"&&y.id,'A scene is missing an "id"'),{id:y.id,name:y.name||y.id,icon:y.icon||"sun",lights:y.lights||{},acs:y.acs||{},toggle:y.toggle===!0,routine:y.routine||null})),P=(n.furniture||[]).map((y,S)=>{const B=l(y,`Furniture #${S+1}`),k=r.find(V=>V.id===B).wallHeight;return y.type==="stairs"&&y.height==null?{...y,level:B,height:k+Ja}:{...y,level:B}}),z=y=>({minX:Math.min(...y.map(S=>S.x)),minZ:Math.min(...y.map(S=>S.z)),maxX:Math.max(...y.map(S=>S.x+S.w)),maxZ:Math.max(...y.map(S=>S.z+S.d))}),E=z(d);for(const y of r){const S=d.filter(B=>B.level===y.id);y.bounds=S.length?z(S):E}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,theme:typeof n.theme=="string"?n.theme:null,showWeather:n.showWeather!==!1,weatherFx:n.weatherFx!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:d,roomParts:u,openings:p,furniture:P,lights:g,acs:M,scenes:C,bounds:E}}const ME=!1,Qd=new URLSearchParams(location.search),ym=Qd.get("platform")||(Qd.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),Xn=ym==="ios",_p=()=>!!Ye();function bE(){}function SE(){}const ii=window.house=window.house||{};async function Mm(n,t={}){if(n==="command")return Q0(t);if(n==="services.info")return{homeassistant:{connected:_p(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:nm(),errors:{}};if(n==="savePlan")return await zc(t.config),{ok:!0};throw new Error("Not available in Home Assistant")}const th="house-control:state:v1",xp=["cool","heat","dry","fan","auto"],yp=["auto","low","medium","high","turbo"],bm=["swing","l1","l2","l3","l4","l5","off"],Dl=(n,t,e)=>Math.min(e,Math.max(t,n));function Sm(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Mp=n=>!n.plate&&!n.dumb&&!n.device,Il=n=>Mp(n)&&!n.critical;function wm(n,t){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(t-2,27),idle:!1}}function Em(n){const t=new Set,e=new Map(n.lights.map(N=>[N.id,N])),i=new Map(n.acs.map(N=>[N.id,N])),s={lights:{},acs:{},scene:null};for(const N of n.lights)s.lights[N.id]=Sm(N);for(const N of n.acs)s.acs[N.id]=wm(N,n.outdoorTemp);const o={};let r=!1;try{const N=JSON.parse(localStorage.getItem(th)||"null");for(const H of n.lights)H.type==="valve"&&!(N?.lights||{})[H.id]&&(s.lights[H.id].on=!0);if(N&&N.home===n.name){for(const[H,T]of Object.entries(N.lights||{}))s.lights[H]&&Object.assign(s.lights[H],T);for(const[H,T]of Object.entries(N.acs||{}))s.acs[H]&&Object.assign(s.acs[H],T);for(const[H,T]of Object.entries(N.features||{}))s.acs[H]&&(o[H]=T);s.scene=N.scene||null,r=!0}}catch{}for(const N of n.lights)hm(N)&&Object.assign(s.lights[N.id],fm(N));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(th,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const u=n.lights.filter(N=>N.dumb&&N.poweredBy);function c(){for(const N of u)s.lights[N.id].on=!!s.lights[N.poweredBy]?.on}function h(N){c();for(const H of t)H(N);N.type!=="tick"&&(l(),V(),N.adopted||(s.lights,s.acs,s.scene,N.source??W.source,void 0))}const d={light:300,ac:900},f=new Map,m={light:2500,ac:6e3},_=new Map,p=N=>typeof N=="string"&&/^#[0-9a-f]{6}$/i.test(N)?[1,3,5].map(H=>parseInt(N.slice(H,H+2),16)):null,g=(N,H,T)=>{if(N===H)return!0;if(typeof N=="number"&&typeof H=="number")return Math.abs(N-H)<(T==="temp"?60:T==="target"?.5:.015);const O=p(N),w=p(H);return!!(O&&w&&O.every((I,L)=>Math.abs(I-w[L])<=8))};function b(N,H){const T=_.get(N)||{want:{},timer:0};Object.assign(T.want,H),clearTimeout(T.timer),T.timer=0,_.set(N,T)}function R(N,H){const T=_.get(H);T&&(clearTimeout(T.timer),T.timer=setTimeout(()=>{_.get(H)===T&&_.delete(H),W.onSettled?.(H)},m[N]))}function M(N,H){const T=_.get(N);if(!T)return H;const O={};for(const[w,I]of Object.entries(H))w in T.want?g(I,T.want[w],w)&&(delete T.want[w],O[w]=I):O[w]=I;return O}function C(N,H,T){if(!_p())return Promise.resolve();const O=N==="light"?s.lights[H]:s.acs[H],w=Mm("command",{id:H,patch:T,state:{...O}});return Promise.race([w,new Promise(I=>setTimeout(I,2e4))])}function P(N,H,T,O){const w=f.get(H);if(w){w.pending={...w.pending,...T},w.before={...O,...w.before};return}const I={pending:null,before:null};f.set(H,I),z(N,H,T,O,I)}function z(N,H,T,O,w){const I=performance.now();C(N,H,T).catch(L=>E(N,H,T,O,w,L)).then(()=>setTimeout(()=>{if(!w.pending){f.delete(H),R(N,H);return}const[L,j]=[w.pending,w.before];w.pending=w.before=null,z(N,H,L,j,w)},Math.max(0,d[N]-(performance.now()-I))))}function E(N,H,T,O,w,I){const L=N==="light"?s.lights[H]:s.acs[H];let j=!1;for(const at of I.detail?.failed||Object.keys(T))if(at in T){if(w.pending&&at in w.pending){w.before[at]=O[at];continue}L[at]===T[at]&&(L[at]=O[at],j=!0)}j&&h({type:N,id:H,reverted:!0}),W.onDeviceError?.(H,I.message)}function y(N,H){const T=e.get(N).capabilities,O={};return"on"in H&&(O.on=!!H.on),"brightness"in H&&T.includes("brightness")&&(O.brightness=Dl(H.brightness,.05,1)),"temp"in H&&T.includes("temp")&&(O.temp=Dl(H.temp,2200,6500),O.color=null),"color"in H&&T.includes("color")&&(O.color=H.color),"value"in H&&(O.value=Number.isFinite(H.value)?H.value:null),O}function S(N,H,{remote:T=!1}={}){const O=s.lights[N];if(!O)return!1;const w=y(N,H),I=Object.fromEntries(Object.entries(w).filter(([j,at])=>O[j]!==at));if(!T&&e.get(N).tuya?.sceneSwitch&&"on"in w&&(I.on=w.on),!Object.keys(I).length)return!1;const L=Object.fromEntries(Object.keys(I).map(j=>[j,O[j]]));return Object.assign(O,w),T||(b(N,I),P("light",N,I,L)),!0}function B(N,H,{remote:T=!1}={}){const O=s.acs[N],w=i.get(N);if(!O)return!1;const I={...H};"target"in I&&(I.target=Dl(Math.round(I.target),w.min,w.max)),!T&&I.on===!0&&!O.on&&(I.idle=!1);const L=Object.fromEntries(Object.entries(I).filter(([Dt,J])=>O[Dt]!==J));if(!Object.keys(L).length)return!1;const j=Object.fromEntries(Object.keys(L).map(Dt=>[Dt,O[Dt]]));Object.assign(O,I);const{roomTemp:at,idle:ht,...Mt}=L;return!T&&Object.keys(Mt).length&&(b(N,Mt),P("ac",N,Mt,j)),!0}function k(N,H="lights"){const T=N[H]||{},O=Object.keys(H==="lights"?s.lights:s.acs),w=I=>H==="lights"?Il(e.get(I))?T["*"]?.on:void 0:i.get(I)?.critical?void 0:T["*"]?.on;return O.filter(I=>(T[I]?.on??w(I))===!0)}function V(){const N=Object.entries(s.lights).filter(([T])=>Mp(e.get(T))).map(([,T])=>T),H=Object.entries(s.acs).filter(([,T])=>T.on);return{lightsOn:N.filter(T=>T.on).length,lightsTotal:N.length,acOn:H.length,acTarget:H.length?H[0][1].target:null,acMode:H.length?H[0][1].mode:null}}const W={state:s,config:n,restored:r,lightCfg:e,acCfg:i,summary:V,onDeviceError:null,source:null,acFeatures(N){return o[N]||{modes:xp,fans:yp,sleep:!0,eco:!0,swing:!0}},on(N){return t.add(N),()=>t.delete(N)},setLight(N,H){const T=e.get(N);if(T?.dumb&&T.poweredBy){"on"in H&&W.setLight(T.poweredBy,{on:H.on});return}if(T?.circuit&&!H.solo){let O=!1;const w={};for(const I of["on","brightness"])I in H&&(w[I]=H[I]);for(const I of e.values())I.circuit!==T.circuit||I.dumb||(O=S(I.id,I.id===N?H:w)||O);O&&(s.scene=null,h({type:"bulk"}));return}S(N,H)&&(s.scene=null,h({type:"light",id:N}))},toggleLight(N){W.setLight(N,{on:!s.lights[N].on})},setAllLights(N){let H=!1;for(const T of Object.keys(s.lights))Il(e.get(T))&&(H=S(T,{on:N})||H);H&&(s.scene=null,h({type:"bulk"}))},setAC(N,H){B(N,H)&&h({type:"ac",id:N})},sceneActive(N){const H=n.scenes.find(T=>T.id===N);return H?.toggle?k(H).some(T=>s.lights[T]?.on):s.scene===N},applyScene(N){const H=n.scenes.find(T=>T.id===N);if(H){if(H.toggle&&W.sceneActive(N)){for(const T of k(H))S(T,{on:!1});for(const T of k(H,"acs"))B(T,{on:!1});s.scene===N&&(s.scene=null),h({type:"bulk"});return}for(const T of Object.keys(s.lights)){if(e.get(T).dumb)continue;const O={...Il(e.get(T))?H.lights["*"]||{}:{},...H.lights[T]||{}};!("color"in O)&&"temp"in O&&(O.color=null),S(T,O)}for(const T of Object.keys(s.acs)){const O={...i.get(T).critical?{}:H.acs["*"]||{},...H.acs[T]||{}};Object.keys(O).length&&B(T,O)}s.scene=N,h({type:"bulk",scene:N})}},share(){s.lights,s.acs,s.scene},adopt(N){let H=!1;for(const[O,w]of Object.entries(N.lights||{}))H=S(O,w,{remote:!0})||H;for(const[O,w]of Object.entries(N.acs||{}))H=B(O,w,{remote:!0})||H;const T=N.scene??null;T!==s.scene&&(s.scene=T,H=!0),H&&h({type:"bulk",remote:!0,adopted:!0,source:N.source||null})},applyRemote(N){let H=!1;for(const[T,O]of Object.entries(N.lights||{}))H=S(T,M(T,O),{remote:!0})||H;for(const[T,O]of Object.entries(N.acs||{}))H=B(T,M(T,O),{remote:!0})||H;for(const[T,O]of Object.entries(N.features||{}))!s.acs[T]||JSON.stringify(o[T])===JSON.stringify(O)||(o[T]=O,H=!0);H&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let N=!1;for(const[H,T]of Object.entries(s.acs)){const O=i.get(H);if(O.tuya?.sensorId||O.sensor?.id||O.link?.id)continue;const w=Math.min(n.outdoorTemp-2,27),I=T.on&&T.mode!=="fan"?T.target:w,L=T.on?.2:.1,j=Math.abs(I-T.roomTemp)<=L?I:T.roomTemp+Math.sign(I-T.roomTemp)*L;j!==T.roomTemp&&(T.roomTemp=Math.round(j*10)/10,N=!0)}if(N){for(const H of t)H({type:"tick"});l()}},3e3),W}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sd="186",Tm=0,eh=1,Am=2,gr=1,Cm=2,hr=3,Gs=0,Kn=1,ri=2,Bi=0,vr=1,ja=2,nh=3,ih=4,Rm=5,Co=100,Pm=101,Lm=102,Dm=103,Im=104,Um=200,Nm=201,Om=202,Fm=203,bp=204,Sp=205,km=206,Bm=207,zm=208,Hm=209,Gm=210,Vm=211,Wm=212,$m=213,Xm=214,Wc=0,$c=1,Xc=2,Er=3,qc=4,Yc=5,Kc=6,Zc=7,wp=0,qm=1,Ym=2,zi=0,od=1,rd=2,ad=3,gl=4,ld=5,cd=6,ud=7,Ep=300,Vs=301,Uo=302,Ul=303,Nl=304,vl=306,Tr=1e3,es=1001,Jc=1002,Tn=1003,Km=1004,qr=1005,Mn=1006,Ol=1007,Bs=1008,ti=1009,Tp=1010,Ap=1011,Ar=1012,dd=1013,Hi=1014,Oi=1015,On=1016,hd=1017,fd=1018,Cr=1020,Cp=35902,Rp=35899,Pp=1021,Lp=1022,_i=1023,rs=1026,zs=1027,Dp=1028,pd=1029,Ws=1030,md=1031,gd=1033,Ga=33776,Va=33777,Wa=33778,$a=33779,jc=35840,Qc=35841,tu=35842,eu=35843,nu=36196,iu=37492,su=37496,ou=37488,ru=37489,Qa=37490,au=37491,lu=37808,cu=37809,uu=37810,du=37811,hu=37812,fu=37813,pu=37814,mu=37815,gu=37816,vu=37817,_u=37818,xu=37819,yu=37820,Mu=37821,bu=36492,Su=36494,wu=36495,Eu=36283,Tu=36284,tl=36285,Au=36286,Zm=3200,Cu=0,Jm=1,ys="",hn="srgb",el="srgb-linear",nl="linear",We="srgb",Fl=7680,jm=519,Qm=512,tg=513,eg=514,vd=515,ng=516,ig=517,_d=518,sg=519,Ip=35044,il=35048,sh="300 es",Fi=2e3,Rr=2001;function og(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rg(){const n=Pr("canvas");return n.style.display="block",n}const oh={};function sl(...n){const t="THREE."+n.shift();console.log(t,...n)}function Up(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ve(...n){n=Up(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ge(...n){n=Up(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Do(...n){const t=n.join(" ");t in oh||(oh[t]=!0,ve(...n))}function ag(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const lg={[Wc]:$c,[Xc]:Kc,[qc]:Zc,[Er]:Yc,[$c]:Wc,[Kc]:Xc,[Zc]:qc,[Yc]:Er};class Ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rh=1234567;const _r=Math.PI/180,No=180/Math.PI;function ns(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function xd(n,t){return(n%t+t)%t}function cg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ug(n,t,e){return n!==t?(e-n)/(t-n):0}function xr(n,t,e){return(1-e)*n+e*t}function dg(n,t,e,i){return xr(n,t,1-Math.exp(-e*i))}function hg(n,t=1){return t-Math.abs(xd(n,t*2)-t)}function fg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function pg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function mg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function gg(n,t){return n+Math.random()*(t-n)}function vg(n){return n*(.5-Math.random())}function _g(n){n!==void 0&&(rh=n);let t=rh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xg(n){return n*_r}function yg(n){return n*No}function Mg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function bg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Sg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wg(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),u=o((t+i)/2),c=r((t+i)/2),h=o((t-i)/2),d=r((t-i)/2),f=o((i-t)/2),m=r((i-t)/2);switch(s){case"XYX":n.set(a*c,l*h,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*f,a*u);break;case"YXY":n.set(l*f,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*f,a*c,a*u);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const as={DEG2RAD:_r,RAD2DEG:No,generateUUID:ns,clamp:Ce,euclideanModulo:xd,mapLinear:cg,inverseLerp:ug,lerp:xr,damp:dg,pingpong:hg,smoothstep:fg,smootherstep:pg,randInt:mg,randFloat:gg,randFloatSpread:vg,seededRandom:_g,degToRad:xg,radToDeg:yg,isPowerOfTwo:Mg,ceilPowerOfTwo:bg,floorPowerOfTwo:Sg,setQuaternionFromProperEuler:wg,normalize:qe,denormalize:vi};class se{static{se.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],u=i[s+1],c=i[s+2],h=i[s+3],d=o[r+0],f=o[r+1],m=o[r+2],_=o[r+3];if(h!==_||l!==d||u!==f||c!==m){let p=l*d+u*f+c*m+h*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){const b=Math.acos(p),R=Math.sin(b);g=Math.sin(g*b)/R,a=Math.sin(a*b)/R,l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+_*a}else{l=l*g+d*a,u=u*g+f*a,c=c*g+m*a,h=h*g+_*a;const b=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=b,u*=b,c*=b,h*=b}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],h=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return t[e]=a*m+c*h+l*f-u*d,t[e+1]=l*m+c*d+u*h-a*f,t[e+2]=u*m+c*f+a*d-l*h,t[e+3]=c*m-a*h-l*d-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),h=a(o/2),d=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"YXZ":this._x=d*c*h+u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"ZXY":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h-d*f*m;break;case"ZYX":this._x=d*c*h-u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h+d*f*m;break;case"YZX":this._x=d*c*h+u*f*m,this._y=u*f*h+d*c*m,this._z=u*c*m-d*f*h,this._w=u*c*h-d*f*m;break;case"XZY":this._x=d*c*h-u*f*m,this._y=u*f*h-d*c*m,this._z=u*c*m+d*f*h,this._w=u*c*h+d*f*m;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],u=e[2],c=e[6],h=e[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(o-u)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+u)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-u)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=i*c+r*a+s*u-o*l,this._y=s*c+r*l+o*a-i*u,this._z=o*c+r*u+i*l-s*a,this._w=r*c-i*a-s*l-o*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{static{K.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ah.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,u=2*(r*s-a*i),c=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*u+r*h-a*c,this.y=i+l*c+a*u-o*h,this.z=s+l*h+o*c-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kl.copy(this).projectOnVector(t),this.sub(kl)}reflect(t){return this.sub(kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kl=new K,ah=new Bo;class Me{static{Me.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,u)}set(t,e,i,s,o,r,a,l,u){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=o,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],f=i[5],m=i[8],_=s[0],p=s[3],g=s[6],b=s[1],R=s[4],M=s[7],C=s[2],P=s[5],z=s[8];return o[0]=r*_+a*b+l*C,o[3]=r*p+a*R+l*P,o[6]=r*g+a*M+l*z,o[1]=u*_+c*b+h*C,o[4]=u*p+c*R+h*P,o[7]=u*g+c*M+h*z,o[2]=d*_+f*b+m*C,o[5]=d*p+f*R+m*P,o[8]=d*g+f*M+m*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*r*c-e*a*u-i*o*c+i*a*l+s*o*u-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=c*r-a*u,d=a*l-c*o,f=u*o-r*l,m=e*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*u-c*i)*_,t[2]=(a*i-s*r)*_,t[3]=d*_,t[4]=(c*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-u*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(i*l,i*u,-i*(l*r+u*a)+r+t,-s*u,s*l,-s*(-u*r+l*a)+a+e,0,0,1),this}scale(t,e){return Do("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bl.makeScale(t,e)),this}rotate(t){return Do("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bl.makeRotation(-t)),this}translate(t,e){return Do("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Bl=new Me,lh=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){const n={enabled:!0,workingColorSpace:el,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===We&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===We&&(s.r=Io(s.r),s.g=Io(s.g),s.b=Io(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?nl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Do("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Do("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[el]:{primaries:t,whitePoint:i,transfer:nl,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:i,transfer:We,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}const Be=Eg();function is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let io;class Tg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{io===void 0&&(io=Pr("canvas")),io.width=t.width,io.height=t.height;const s=io.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=io}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=is(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(is(e[i]/255)*255):e[i]=is(e[i]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ag=0;class yd{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(zl(s[r].image)):o.push(zl(s[r]))}else o=zl(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}let Cg=0;const Hl=new K;class An extends Ys{constructor(t=An.DEFAULT_IMAGE,e=An.DEFAULT_MAPPING,i=es,s=es,o=Mn,r=Bs,a=_i,l=ti,u=An.DEFAULT_ANISOTROPY,c=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=ns(),this.name="",this.source=new yd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ep)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Ep;An.DEFAULT_ANISOTROPY=1;class Je{static{Je.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(u+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const R=(u+1)/2,M=(f+1)/2,C=(g+1)/2,P=(c+d)/4,z=(h+_)/4,E=(m+p)/4;return R>M&&R>C?R<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(R),s=P/i,o=z/i):M>C?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=P/s,o=E/s):C<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),i=z/o,s=E/o),this.set(i,s,o,e),this}let b=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(d-c)*(d-c));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(h-_)/b,this.z=(d-c)/b,this.w=Math.acos((u+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rg extends Ys{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:i.depth},o=new An(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new yd(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends Rg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Np extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pg extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ke{static{Ke.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p)}set(t,e,i,s,o,r,a,l,u,c,h,d,f,m,_,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=u,g[6]=c,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/so.setFromMatrixColumn(t,0).length(),o=1/so.setFromMatrixColumn(t,1).length(),r=1/so.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const d=r*c,f=r*h,m=a*c,_=a*h;e[0]=l*c,e[4]=-l*h,e[8]=u,e[1]=f+m*u,e[5]=d-_*u,e[9]=-a*l,e[2]=_-d*u,e[6]=m+f*u,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,f=l*h,m=u*c,_=u*h;e[0]=d+_*a,e[4]=m*a-f,e[8]=r*u,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,f=l*h,m=u*c,_=u*h;e[0]=d-_*a,e[4]=-r*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*c,e[9]=_-d*a,e[2]=-r*u,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,f=r*h,m=a*c,_=a*h;e[0]=l*c,e[4]=m*u-f,e[8]=d*u+_,e[1]=l*h,e[5]=_*u+d,e[9]=f*u-m,e[2]=-u,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*u,m=a*l,_=a*u;e[0]=l*c,e[4]=_-d*h,e[8]=m*h+f,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-u*c,e[6]=f*h+m,e[10]=d-_*h}else if(t.order==="XZY"){const d=r*l,f=r*u,m=a*l,_=a*u;e[0]=l*c,e[4]=-h,e[8]=u*c,e[1]=d*h+_,e[5]=r*c,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*c,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lg,t,Dg)}lookAt(t,e,i){const s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),fs.crossVectors(i,Jn),fs.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),fs.crossVectors(i,Jn)),fs.normalize(),Yr.crossVectors(Jn,fs),s[0]=fs.x,s[4]=Yr.x,s[8]=Jn.x,s[1]=fs.y,s[5]=Yr.y,s[9]=Jn.y,s[2]=fs.z,s[6]=Yr.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],f=i[13],m=i[2],_=i[6],p=i[10],g=i[14],b=i[3],R=i[7],M=i[11],C=i[15],P=s[0],z=s[4],E=s[8],y=s[12],S=s[1],B=s[5],k=s[9],V=s[13],W=s[2],N=s[6],H=s[10],T=s[14],O=s[3],w=s[7],I=s[11],L=s[15];return o[0]=r*P+a*S+l*W+u*O,o[4]=r*z+a*B+l*N+u*w,o[8]=r*E+a*k+l*H+u*I,o[12]=r*y+a*V+l*T+u*L,o[1]=c*P+h*S+d*W+f*O,o[5]=c*z+h*B+d*N+f*w,o[9]=c*E+h*k+d*H+f*I,o[13]=c*y+h*V+d*T+f*L,o[2]=m*P+_*S+p*W+g*O,o[6]=m*z+_*B+p*N+g*w,o[10]=m*E+_*k+p*H+g*I,o[14]=m*y+_*V+p*T+g*L,o[3]=b*P+R*S+M*W+C*O,o[7]=b*z+R*B+M*N+C*w,o[11]=b*E+R*k+M*H+C*I,o[15]=b*y+R*V+M*T+C*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],u=t[13],c=t[2],h=t[6],d=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],b=l*f-u*d,R=a*f-u*h,M=a*d-l*h,C=r*f-u*c,P=r*d-l*c,z=r*h-a*c;return e*(_*b-p*R+g*M)-i*(m*b-p*C+g*P)+s*(m*R-_*C+g*z)-o*(m*M-_*P+p*z)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],u=t[6],c=t[10];return e*(r*c-a*u)-i*(o*c-a*l)+s*(o*u-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],c=t[8],h=t[9],d=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],b=e*a-i*r,R=e*l-s*r,M=e*u-o*r,C=i*l-s*a,P=i*u-o*a,z=s*u-o*l,E=c*_-h*m,y=c*p-d*m,S=c*g-f*m,B=h*p-d*_,k=h*g-f*_,V=d*g-f*p,W=b*V-R*k+M*B+C*S-P*y+z*E;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/W;return t[0]=(a*V-l*k+u*B)*N,t[1]=(s*k-i*V-o*B)*N,t[2]=(_*z-p*P+g*C)*N,t[3]=(d*P-h*z-f*C)*N,t[4]=(l*S-r*V-u*y)*N,t[5]=(e*V-s*S+o*y)*N,t[6]=(p*M-m*z-g*R)*N,t[7]=(c*z-d*M+f*R)*N,t[8]=(r*k-a*S+u*E)*N,t[9]=(i*S-e*k-o*E)*N,t[10]=(m*P-_*M+g*b)*N,t[11]=(h*M-c*P-f*b)*N,t[12]=(a*y-r*B-l*E)*N,t[13]=(e*B-i*y+s*E)*N,t[14]=(_*R-m*C-p*b)*N,t[15]=(c*C-h*R+d*b)*N,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,u=o*r,c=o*a;return this.set(u*r+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*r,0,u*l-s*a,c*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,u=o+o,c=r+r,h=a+a,d=o*u,f=o*c,m=o*h,_=r*c,p=r*h,g=a*h,b=l*u,R=l*c,M=l*h,C=i.x,P=i.y,z=i.z;return s[0]=(1-(_+g))*C,s[1]=(f+M)*C,s[2]=(m-R)*C,s[3]=0,s[4]=(f-M)*P,s[5]=(1-(d+g))*P,s[6]=(p+b)*P,s[7]=0,s[8]=(m+R)*z,s[9]=(p-b)*z,s[10]=(1-(d+_))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=so.set(s[0],s[1],s[2]).length();const a=so.set(s[4],s[5],s[6]).length(),l=so.set(s[8],s[9],s[10]).length();o<0&&(r=-r),hi.copy(this);const u=1/r,c=1/a,h=1/l;return hi.elements[0]*=u,hi.elements[1]*=u,hi.elements[2]*=u,hi.elements[4]*=c,hi.elements[5]*=c,hi.elements[6]*=c,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,e.setFromRotationMatrix(hi),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=Fi,l=!1){const u=this.elements,c=2*o/(e-t),h=2*o/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let m,_;if(l)m=o/(r-o),_=r*o/(r-o);else if(a===Fi)m=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===Rr)m=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Fi,l=!1){const u=this.elements,c=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let m,_;if(l)m=1/(r-o),_=r/(r-o);else if(a===Fi)m=-2/(r-o),_=-(r+o)/(r-o);else if(a===Rr)m=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=m,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const so=new K,hi=new Ke,Lg=new K(0,0,0),Dg=new K(1,1,1),fs=new K,Yr=new K,Jn=new K,uh=new Ke,dh=new Bo;class Ms{constructor(t=0,e=0,i=0,s=Ms.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],c=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ms.DEFAULT_ORDER="XYZ";let Md=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ig=0;const hh=new K,oo=new Bo,$i=new Ke,Kr=new K,qo=new K,Ug=new K,Ng=new Bo,fh=new K(1,0,0),ph=new K(0,1,0),mh=new K(0,0,1),gh={type:"added"},Og={type:"removed"},ro={type:"childadded",child:null},Gl={type:"childremoved",child:null};class ln extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const t=new K,e=new Ms,i=new Bo,s=new K(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Me}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Md,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.multiply(oo),this}rotateOnWorldAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.premultiply(oo),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Kr.copy(t):Kr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(qo,Kr,this.up):$i.lookAt(Kr,qo,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),oo.setFromRotationMatrix($i),this.quaternion.premultiply(oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),ro.child=t,this.dispatchEvent(ro),ro.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Og),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),ro.child=t,this.dispatchEvent(ro),ro.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,Ug),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,Ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),u=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ln.DEFAULT_UP=new K(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ie extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fg={type:"move"};class Vl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),g=this._getHandJoint(u,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,m=.005;u.inputState.pinching&&d>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Wl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=i,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Be.workingColorSpace){if(t=xd(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Wl(r,o,t+1/3),this.g=Wl(r,o,t),this.b=Wl(r,o,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function i(o){o!==void 0&&parseFloat(o)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const i=Op[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=Io(t.r),this.g=Io(t.g),this.b=Io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return Be.workingToColorSpace(Pn.copy(this),t),Math.round(Ce(Pn.r*255,0,255))*65536+Math.round(Ce(Pn.g*255,0,255))*256+Math.round(Ce(Pn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(Pn.copy(this),e);const i=Pn.r,s=Pn.g,o=Pn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,u;const c=(a+r)/2;if(a===r)l=0,u=0;else{const h=r-a;switch(u=c<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=hn){Be.workingToColorSpace(Pn.copy(this),t);const e=Pn.r,i=Pn.g,s=Pn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(Zr);const i=xr(ps.h,Zr.h,e),s=xr(ps.s,Zr.s,e),o=xr(ps.l,Zr.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Wt;Wt.NAMES=Op;class kg extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ms,this.environmentIntensity=1,this.environmentRotation=new Ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const fi=new K,Xi=new K,$l=new K,qi=new K,ao=new K,lo=new K,vh=new K,Xl=new K,ql=new K,Yl=new K,Kl=new Je,Zl=new Je,Jl=new Je;class ai{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fi.subVectors(t,e),s.cross(fi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){fi.subVectors(s,e),Xi.subVectors(i,e),$l.subVectors(t,e);const r=fi.dot(fi),a=fi.dot(Xi),l=fi.dot($l),u=Xi.dot(Xi),c=Xi.dot($l),h=r*u-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(u*l-a*c)*d,m=(r*c-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,qi.x),l.addScaledVector(r,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Kl.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),Kl.fromBufferAttribute(t,e),Zl.fromBufferAttribute(t,i),Jl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Kl,o.x),r.addScaledVector(Zl,o.y),r.addScaledVector(Jl,o.z),r}static isFrontFacing(t,e,i,s){return fi.subVectors(i,e),Xi.subVectors(t,e),fi.cross(Xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),fi.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return ai.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;ao.subVectors(s,i),lo.subVectors(o,i),Xl.subVectors(t,i);const l=ao.dot(Xl),u=lo.dot(Xl);if(l<=0&&u<=0)return e.copy(i);ql.subVectors(t,s);const c=ao.dot(ql),h=lo.dot(ql);if(c>=0&&h<=c)return e.copy(s);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(ao,r);Yl.subVectors(t,o);const f=ao.dot(Yl),m=lo.dot(Yl);if(m>=0&&f<=m)return e.copy(o);const _=f*u-l*m;if(_<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(i).addScaledVector(lo,a);const p=c*m-f*h;if(p<=0&&h-c>=0&&f-m>=0)return vh.subVectors(o,s),a=(h-c)/(h-c+(f-m)),e.copy(s).addScaledVector(vh,a);const g=1/(p+_+d);return r=_*g,a=d*g,e.copy(i).addScaledVector(ao,r).addScaledVector(lo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class yi{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,pi):pi.fromBufferAttribute(o,r),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jr.copy(i.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yo),jr.subVectors(this.max,Yo),co.subVectors(t.a,Yo),uo.subVectors(t.b,Yo),ho.subVectors(t.c,Yo),ms.subVectors(uo,co),gs.subVectors(ho,uo),Cs.subVectors(co,ho);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Cs.z,Cs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Cs.z,0,-Cs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Cs.y,Cs.x,0];return!jl(e,co,uo,ho,jr)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,co,uo,ho,jr))?!1:(Qr.crossVectors(ms,gs),e=[Qr.x,Qr.y,Qr.z],jl(e,co,uo,ho,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yi=[new K,new K,new K,new K,new K,new K,new K,new K],pi=new K,Jr=new yi,co=new K,uo=new K,ho=new K,ms=new K,gs=new K,Cs=new K,Yo=new K,jr=new K,Qr=new K,Rs=new K;function jl(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Rs.fromArray(n,o);const a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),u=e.dot(Rs),c=i.dot(Rs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const pn=new K,ta=new se;let Bg=0;class Nn extends Ys{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ip,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array),o=qe(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class Fp extends Nn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class kp extends Nn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ke extends Nn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const zg=new yi,Ko=new K,Ql=new K;class Ks{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):zg.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ko.subVectors(t,this.center);const e=Ko.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ko,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ko.copy(t.center).add(Ql)),this.expandByPoint(Ko.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Hg=0;const si=new Ke,tc=new ln,fo=new K,jn=new yi,Zo=new yi,yn=new K;class en extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(og(t)?kp:Fp)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Me().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,i){return si.makeTranslation(t,e,i),this.applyMatrix4(si),this}scale(t,e,i){return si.makeScale(t,e,i),this.applyMatrix4(si),this}lookAt(t){return tc.lookAt(t),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ke(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];jn.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(jn.min,Zo.min),jn.expandByPoint(yn),yn.addVectors(jn.max,Zo.max),jn.expandByPoint(yn)):(jn.expandByPoint(Zo.min),jn.expandByPoint(Zo.max))}jn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)yn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(yn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)yn.fromBufferAttribute(a,u),l&&(fo.fromBufferAttribute(t,u),yn.add(fo)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new K,l[E]=new K;const u=new K,c=new K,h=new K,d=new se,f=new se,m=new se,_=new K,p=new K;function g(E,y,S){u.fromBufferAttribute(i,E),c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),d.fromBufferAttribute(o,E),f.fromBufferAttribute(o,y),m.fromBufferAttribute(o,S),c.sub(u),h.sub(u),f.sub(d),m.sub(d);const B=1/(f.x*m.y-m.x*f.y);isFinite(B)&&(_.copy(c).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(B),p.copy(h).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(B),a[E].add(_),a[y].add(_),a[S].add(_),l[E].add(p),l[y].add(p),l[S].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,y=b.length;E<y;++E){const S=b[E],B=S.start,k=S.count;for(let V=B,W=B+k;V<W;V+=3)g(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const R=new K,M=new K,C=new K,P=new K;function z(E){C.fromBufferAttribute(s,E),P.copy(C);const y=a[E];R.copy(y),R.sub(C.multiplyScalar(C.dot(y))).normalize(),M.crossVectors(P,y);const B=M.dot(l[E])<0?-1:1;r.setXYZW(E,R.x,R.y,R.z,B)}for(let E=0,y=b.length;E<y;++E){const S=b[E],B=S.start,k=S.count;for(let V=B,W=B+k;V<W;V+=3)z(t.getX(V+0)),z(t.getX(V+1)),z(t.getX(V+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new K,o=new K,r=new K,a=new K,l=new K,u=new K,c=new K,h=new K;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,p),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,o),h.subVectors(s,o),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*c;for(let g=0;g<c;g++)d[m++]=u[f++]}return new Nn(d,c,h)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new en,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=t(l,i);e.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const u=i[l];t.data.attributes[l]=u.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const u in s){const c=s[u];this.setAttribute(u,c.clone(e))}const o=t.morphAttributes;for(const u in o){const c=[],h=o[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,c=r.length;u<c;u++){const h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ip,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const Fn=new K;class ki{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array),o=qe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){sl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ki(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){sl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ec=new K,Gg=new K,Vg=new Me;class xs{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ec.subVectors(i,e).cross(Gg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(ec),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Vg.getNormalMatrix(t),s=this.coplanarPoint(ec).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Wg=0;class Ss extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=vr,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bp,this.blendDst=Sp,this.blendEquation=Co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new xs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Oo extends Ss{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let po;const Jo=new K,mo=new K,go=new K,vo=new se,jo=new se,zp=new Ke,ea=new K,Qo=new K,na=new K,_h=new se,nc=new se,xh=new se;class Lr extends ln{constructor(t=new Oo){if(super(),this.isSprite=!0,this.type="Sprite",po===void 0){po=new en;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bp(e,5);po.setIndex([0,1,2,0,2,3]),po.setAttribute("position",new ki(i,3,0,!1)),po.setAttribute("uv",new ki(i,2,3,!1))}this.geometry=po,this.material=t,this.center=new se(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mo.setFromMatrixScale(this.matrixWorld),zp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),go.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mo.multiplyScalar(-go.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;ia(ea.set(-.5,-.5,0),go,r,mo,s,o),ia(Qo.set(.5,-.5,0),go,r,mo,s,o),ia(na.set(.5,.5,0),go,r,mo,s,o),_h.set(0,0),nc.set(1,0),xh.set(1,1);let a=t.ray.intersectTriangle(ea,Qo,na,!1,Jo);if(a===null&&(ia(Qo.set(-.5,.5,0),go,r,mo,s,o),nc.set(0,1),a=t.ray.intersectTriangle(ea,na,Qo,!1,Jo),a===null))return;const l=t.ray.origin.distanceTo(Jo);l<t.near||l>t.far||e.push({distance:l,point:Jo.clone(),uv:ai.getInterpolation(Jo,ea,Qo,na,_h,nc,xh,new se),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ia(n,t,e,i,s,o){vo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(jo.x=o*vo.x-s*vo.y,jo.y=s*vo.x+o*vo.y):jo.copy(vo),n.copy(t),n.x+=jo.x,n.y+=jo.y,n.applyMatrix4(zp)}const Ki=new K,ic=new K,sa=new K,oa=new K;class _l{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ic.copy(t).add(e).multiplyScalar(.5),sa.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(ic);const o=t.distanceTo(e)*.5,r=-this.direction.dot(sa),a=oa.dot(this.direction),l=-oa.dot(sa),u=oa.lengthSq(),c=Math.abs(1-r*r);let h,d,f,m;if(c>0)if(h=r*l-a,d=r*a-l,m=o*c,h>=0)if(d>=-m)if(d<=m){const _=1/c;h*=_,d*=_,f=h*(h+r*d+2*a)+d*(r*h+d+2*l)+u}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+u):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+d*(d+2*l)+u);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ic).addScaledVector(sa,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);const i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(i=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),c>=0?(o=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(o=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=t.x-r.x,d=t.y-r.y,f=t.z-r.z,m=e.x-r.x,_=e.y-r.y,p=e.z-r.z,g=i.x-r.x,b=i.y-r.y,R=i.z-r.z,M=Math.abs(l),C=Math.abs(u),P=Math.abs(c);let z,E,y,S,B,k,V,W,N,H,T,O;if(M>=C&&M>=P?(y=l,k=h,N=m,O=g,l>=0?(z=u,E=c,S=d,B=f,V=_,W=p,H=b,T=R):(z=c,E=u,S=f,B=d,V=p,W=_,H=R,T=b)):C>=P?(y=u,k=d,N=_,O=b,u>=0?(z=c,E=l,S=f,B=h,V=p,W=m,H=R,T=g):(z=l,E=c,S=h,B=f,V=m,W=p,H=g,T=R)):(y=c,k=f,N=p,O=R,c>=0?(z=l,E=u,S=h,B=d,V=m,W=_,H=g,T=b):(z=u,E=l,S=d,B=h,V=_,W=m,H=b,T=g)),y===0)return null;const w=z/y,I=E/y,L=1/y,j=S-w*k,at=B-I*k,ht=V-w*N,Mt=W-I*N,Dt=H-w*O,J=T-I*O,tt=Dt*Mt-J*ht,Et=j*J-at*Dt,$t=ht*at-Mt*j;if(s){if(tt<0||Et<0||$t<0)return null}else if((tt<0||Et<0||$t<0)&&(tt>0||Et>0||$t>0))return null;const Ct=tt+Et+$t;if(Ct===0)return null;const ue=L*(tt*k+Et*N+$t*O);return(Ct>0?ue<0:ue>0)?null:this.at(ue/Ct,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ei extends Ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const yh=new Ke,Ps=new _l,ra=new Ks,Mh=new K,aa=new K,la=new K,ca=new K,sc=new K,ua=new K,bh=new K,da=new K;class re extends ln{constructor(t=new en,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){ua.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const c=a[l],h=o[l];c!==0&&(sc.fromBufferAttribute(h,t),r?ua.addScaledVector(sc,c):ua.addScaledVector(sc.sub(e),c))}e.add(ua)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(o),Ps.copy(t.ray).recast(t.near),!(ra.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(ra,Mh)===null||Ps.origin.distanceToSquared(Mh)>(t.far-t.near)**2))&&(yh.copy(o).invert(),Ps.copy(t.ray).applyMatrix4(yh),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,c=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=r[p.materialIndex],b=Math.max(p.start,f.start),R=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,C=R;M<C;M+=3){const P=a.getX(M),z=a.getX(M+1),E=a.getX(M+2);s=ha(this,g,t,i,u,c,h,P,z,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const b=a.getX(p),R=a.getX(p+1),M=a.getX(p+2);s=ha(this,r,t,i,u,c,h,b,R,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=r[p.materialIndex],b=Math.max(p.start,f.start),R=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,C=R;M<C;M+=3){const P=M,z=M+1,E=M+2;s=ha(this,g,t,i,u,c,h,P,z,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const b=p,R=p+1,M=p+2;s=ha(this,r,t,i,u,c,h,b,R,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function $g(n,t,e,i,s,o,r,a){let l;if(t.side===Kn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===Gs,a),l===null)return null;da.copy(a),da.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(da);return u<e.near||u>e.far?null:{distance:u,point:da.clone(),object:n}}function ha(n,t,e,i,s,o,r,a,l,u){n.getVertexPosition(a,aa),n.getVertexPosition(l,la),n.getVertexPosition(u,ca);const c=$g(n,t,e,i,aa,la,ca,bh);if(c){const h=new K;ai.getBarycoord(bh,aa,la,ca,h),s&&(c.uv=ai.getInterpolatedAttribute(s,a,l,u,h,new se)),o&&(c.uv1=ai.getInterpolatedAttribute(o,a,l,u,h,new se)),r&&(c.normal=ai.getInterpolatedAttribute(r,a,l,u,h,new K),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new K,materialIndex:0};ai.getNormal(aa,la,ca,d.normal),c.face=d,c.barycoord=h}return c}class Xg extends An{constructor(t=null,e=1,i=1,s,o,r,a,l,u=Tn,c=Tn,h,d){super(null,r,a,l,u,c,s,o,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ls=new Ks,qg=new se(.5,.5),fa=new K;class bd{constructor(t=new xs,e=new xs,i=new xs,s=new xs,o=new xs,r=new xs){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],u=o[3],c=o[4],h=o[5],d=o[6],f=o[7],m=o[8],_=o[9],p=o[10],g=o[11],b=o[12],R=o[13],M=o[14],C=o[15];if(s[0].setComponents(u-r,f-c,g-m,C-b).normalize(),s[1].setComponents(u+r,f+c,g+m,C+b).normalize(),s[2].setComponents(u+a,f+h,g+_,C+R).normalize(),s[3].setComponents(u-a,f-h,g-_,C-R).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(u-l,f-d,g-p,C-M).normalize();else if(s[4].setComponents(u-l,f-d,g-p,C-M).normalize(),e===Fi)s[5].setComponents(u+l,f+d,g+p,C+M).normalize();else if(e===Rr)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);const e=qg.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hp extends Ss{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ol=new K,rl=new K,Sh=new Ke,tr=new _l,pa=new Ks,oc=new K,wh=new K;class Yg extends ln{constructor(t=new en,e=new Hp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)ol.fromBufferAttribute(e,s-1),rl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ol.distanceTo(rl);t.setAttribute("lineDistance",new ke(i,1))}else ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(s),pa.radius+=o,t.ray.intersectsSphere(pa)===!1)return;Sh.copy(s).invert(),tr.copy(t.ray).applyMatrix4(Sh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=u){const g=c.getX(_),b=c.getX(_+1),R=ma(this,t,tr,l,g,b,_);R&&e.push(R)}if(this.isLineLoop){const _=c.getX(m-1),p=c.getX(f),g=ma(this,t,tr,l,_,p,m-1);g&&e.push(g)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=f,p=m-1;_<p;_+=u){const g=ma(this,t,tr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){const _=ma(this,t,tr,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ma(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(ol.fromBufferAttribute(a,s),rl.fromBufferAttribute(a,o),e.distanceSqToSegment(ol,rl,oc,wh)>i)return;oc.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(oc);if(!(u<t.near||u>t.far))return{distance:u,point:wh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Eh=new K,Th=new K;class Kg extends Yg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)Eh.fromBufferAttribute(e,s),Th.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Eh.distanceTo(Th);t.setAttribute("lineDistance",new ke(i,1))}else ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gp extends Ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ah=new Ke,Ru=new _l,ga=new Ks,va=new K;class Zg extends ln{constructor(t=new en,e=new Gp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=o,t.ray.intersectsSphere(ga)===!1)return;Ah.copy(s).invert(),Ru.copy(t.ray).applyMatrix4(Ah);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let m=d,_=f;m<_;m++){const p=u.getX(m);va.fromBufferAttribute(h,p),Ch(va,p,l,s,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let m=d,_=f;m<_;m++)va.fromBufferAttribute(h,m),Ch(va,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ch(n,t,e,i,s,o,r){const a=Ru.distanceSqToPoint(n);if(a<e){const l=new K;Ru.closestPointToPoint(n,l),l.applyMatrix4(i);const u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;o.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Vp extends An{constructor(t=[],e=Vs,i,s,o,r,a,l,u,c){super(t,e,i,s,o,r,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gi extends An{constructor(t,e,i,s,o,r,a,l,u){super(t,e,i,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dr extends An{constructor(t,e,i=Hi,s,o,r,a=Tn,l=Tn,u,c=rs,h=1){if(c!==rs&&c!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,o,r,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Jg extends Dr{constructor(t,e=Hi,i=Vs,s,o,r=Tn,a=Tn,l,u=rs){const c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,s,o,r,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Wp extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Gn extends en{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],c=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2));function m(_,p,g,b,R,M,C,P,z,E,y){const S=M/z,B=C/E,k=M/2,V=C/2,W=P/2,N=z+1,H=E+1;let T=0,O=0;const w=new K;for(let I=0;I<H;I++){const L=I*B-V;for(let j=0;j<N;j++){const at=j*S-k;w[_]=at*b,w[p]=L*R,w[g]=W,u.push(w.x,w.y,w.z),w[_]=0,w[p]=0,w[g]=P>0?1:-1,c.push(w.x,w.y,w.z),h.push(j/z),h.push(1-I/E),T+=1}}for(let I=0;I<E;I++)for(let L=0;L<z;L++){const j=d+L+N*I,at=d+L+N*(I+1),ht=d+(L+1)+N*(I+1),Mt=d+(L+1)+N*I;l.push(j,at,Mt),l.push(at,ht,Mt),O+=6}a.addGroup(f,O,y),f+=O,d+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Sd extends en{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],u=[],c=e/2,h=Math.PI/2*t,d=e,f=2*h+d,m=i*2+o,_=s+1,p=new K,g=new K;for(let b=0;b<=m;b++){let R=0,M=0,C=0,P=0;if(b<=i){const y=b/i,S=y*Math.PI/2;M=-c-t*Math.cos(S),C=t*Math.sin(S),P=-t*Math.cos(S),R=y*h}else if(b<=i+o){const y=(b-i)/o;M=-c+y*e,C=t,P=0,R=h+y*d}else{const y=(b-i-o)/i,S=y*Math.PI/2;M=c+t*Math.sin(S),C=t*Math.cos(S),P=t*Math.sin(S),R=h+d+y*h}const z=Math.max(0,Math.min(1,R/f));let E=0;b===0?E=.5/s:b===m&&(E=-.5/s);for(let y=0;y<=s;y++){const S=y/s,B=S*Math.PI*2,k=Math.sin(B),V=Math.cos(B);g.x=-C*V,g.y=M,g.z=C*k,a.push(g.x,g.y,g.z),p.set(-C*V,P,C*k),p.normalize(),l.push(p.x,p.y,p.z),u.push(S+E,z)}if(b>0){const y=(b-1)*_;for(let S=0;S<s;S++){const B=y+S,k=y+S+1,V=b*_+S,W=b*_+S+1;r.push(B,k,V),r.push(k,W,V)}}}this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sd(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class xl extends en{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],u=new K,c=new se;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=i+h/e*s;u.x=t*Math.cos(f),u.y=t*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,l.push(c.x,c.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wn extends en{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const c=[],h=[],d=[],f=[];let m=0;const _=[],p=i/2;let g=0;b(),r===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(c),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(f,2));function b(){const M=new K,C=new K;let P=0;const z=(e-t)/i;for(let E=0;E<=o;E++){const y=[],S=E/o,B=S*(e-t)+t;for(let k=0;k<=s;k++){const V=k/s,W=V*l+a,N=Math.sin(W),H=Math.cos(W);C.x=B*N,C.y=-S*i+p,C.z=B*H,h.push(C.x,C.y,C.z),M.set(N,z,H).normalize(),d.push(M.x,M.y,M.z),f.push(V,1-S),y.push(m++)}_.push(y)}for(let E=0;E<s;E++)for(let y=0;y<o;y++){const S=_[y][E],B=_[y+1][E],k=_[y+1][E+1],V=_[y][E+1];(t>0||y!==0)&&(c.push(S,B,V),P+=3),(e>0||y!==o-1)&&(c.push(B,k,V),P+=3)}u.addGroup(g,P,0),g+=P}function R(M){const C=m,P=new se,z=new K;let E=0;const y=M===!0?t:e,S=M===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,p*S,0),d.push(0,S,0),f.push(.5,.5),m++;const B=m;for(let k=0;k<=s;k++){const W=k/s*l+a,N=Math.cos(W),H=Math.sin(W);z.x=y*H,z.y=p*S,z.z=y*N,h.push(z.x,z.y,z.z),d.push(0,S,0),P.x=N*.5+.5,P.y=H*.5*S+.5,f.push(P.x,P.y),m++}for(let k=0;k<s;k++){const V=C+k,W=B+k;M===!0?c.push(W,W+1,V):c.push(W+1,W,V),E+=3}u.addGroup(g,E,M===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yl extends en{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),u(i),c(),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(o.slice(),3)),this.setAttribute("uv",new ke(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const R=new K,M=new K,C=new K;for(let P=0;P<e.length;P+=3)f(e[P+0],R),f(e[P+1],M),f(e[P+2],C),l(R,M,C,b)}function l(b,R,M,C){const P=C+1,z=[];for(let E=0;E<=P;E++){z[E]=[];const y=b.clone().lerp(M,E/P),S=R.clone().lerp(M,E/P),B=P-E;for(let k=0;k<=B;k++)k===0&&E===P?z[E][k]=y:z[E][k]=y.clone().lerp(S,k/B)}for(let E=0;E<P;E++)for(let y=0;y<2*(P-E)-1;y++){const S=Math.floor(y/2);y%2===0?(d(z[E][S+1]),d(z[E+1][S]),d(z[E][S])):(d(z[E][S+1]),d(z[E+1][S+1]),d(z[E+1][S]))}}function u(b){const R=new K;for(let M=0;M<o.length;M+=3)R.x=o[M+0],R.y=o[M+1],R.z=o[M+2],R.normalize().multiplyScalar(b),o[M+0]=R.x,o[M+1]=R.y,o[M+2]=R.z}function c(){const b=new K;for(let R=0;R<o.length;R+=3){b.x=o[R+0],b.y=o[R+1],b.z=o[R+2];const M=p(b)/2/Math.PI+.5,C=g(b)/Math.PI+.5;r.push(M,1-C)}m(),h()}function h(){for(let b=0;b<r.length;b+=6){const R=r[b+0],M=r[b+2],C=r[b+4],P=Math.max(R,M,C),z=Math.min(R,M,C);P>.9&&z<.1&&(R<.2&&(r[b+0]+=1),M<.2&&(r[b+2]+=1),C<.2&&(r[b+4]+=1))}}function d(b){o.push(b.x,b.y,b.z)}function f(b,R){const M=b*3;R.x=t[M+0],R.y=t[M+1],R.z=t[M+2]}function m(){const b=new K,R=new K,M=new K,C=new K,P=new se,z=new se,E=new se;for(let y=0,S=0;y<o.length;y+=9,S+=6){b.set(o[y+0],o[y+1],o[y+2]),R.set(o[y+3],o[y+4],o[y+5]),M.set(o[y+6],o[y+7],o[y+8]),P.set(r[S+0],r[S+1]),z.set(r[S+2],r[S+3]),E.set(r[S+4],r[S+5]),C.copy(b).add(R).add(M).divideScalar(3);const B=p(C);_(P,S+0,b,B),_(z,S+2,R,B),_(E,S+4,M,B)}}function _(b,R,M,C){C<0&&b.x===1&&(r[R]=b.x-1),M.x===0&&M.z===0&&(r[R]=C/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yl(t.vertices,t.indices,t.radius,t.detail)}}class wd extends yl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wd(t.radius,t.detail)}}class Ed extends yl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ed(t.radius,t.detail)}}class Mi extends en{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,h=t/a,d=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<c;g++){const b=g*d-r;for(let R=0;R<u;R++){const M=R*h-o;m.push(M,-b,0),_.push(0,0,1),p.push(R/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){const R=b+u*g,M=b+u*(g+1),C=b+1+u*(g+1),P=b+1+u*g;f.push(R,M,P),f.push(M,C,P)}this.setIndex(f),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Td extends en{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],u=[],c=[];let h=t;const d=(e-t)/s,f=new K,m=new se;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const g=o+p/i*r;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),u.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,c.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){const p=_*(i+1);for(let g=0;g<i;g++){const b=g+p,R=b,M=b+i+1,C=b+i+2,P=b+1;a.push(R,M,P),a.push(M,C,P)}}this.setIndex(a),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Td(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ui extends en{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let u=0;const c=[],h=new K,d=new K,f=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){const b=[],R=g/i,M=r+R*a,C=t*Math.cos(M),P=Math.sqrt(t*t-C*C);let z=0;g===0&&r===0?z=.5/e:g===i&&l===Math.PI&&(z=-.5/e);for(let E=0;E<=e;E++){const y=E/e,S=s+y*o;h.x=-P*Math.cos(S),h.y=C,h.z=P*Math.sin(S),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(y+z,1-R),b.push(u++)}c.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){const R=c[g][b+1],M=c[g][b],C=c[g+1][b],P=c[g+1][b+1];(g!==0||r>0)&&f.push(R,M,P),(g!==i-1||l<Math.PI)&&f.push(M,C,P)}this.setIndex(f),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mi extends en{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],u=[],c=[],h=[],d=new K,f=new K,m=new K;for(let _=0;_<=i;_++){const p=r+_/i*a;for(let g=0;g<=s;g++){const b=g/s*o;f.x=(t+e*Math.cos(p))*Math.cos(b),f.y=(t+e*Math.cos(p))*Math.sin(b),f.z=e*Math.sin(p),u.push(f.x,f.y,f.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),m.subVectors(f,d).normalize(),c.push(m.x,m.y,m.z),h.push(g/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const g=(s+1)*_+p-1,b=(s+1)*(_-1)+p-1,R=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(g,b,M),l.push(b,R,M)}this.setIndex(l),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class jg extends en{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new K,o=new K;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){const h=l[u],d=h.start,f=h.count;for(let m=d,_=d+f;m<_;m+=3)for(let p=0;p<3;p++){const g=a.getX(m+p),b=a.getX(m+(p+1)%3);s.fromBufferAttribute(r,g),o.fromBufferAttribute(r,b),Rh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let u=0;u<3;u++){const c=3*a+u,h=3*a+(u+1)%3;s.fromBufferAttribute(r,c),o.fromBufferAttribute(r,h),Rh(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new ke(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Rh(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Fo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Ph(s))s.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ph(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Bn(n){const t={};for(let e=0;e<n.length;e++){const i=Fo(n[e]);for(const s in i)t[s]=i[s]}return t}function Ph(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $p(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}const $s={clone:Fo,merge:Bn};var tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends Ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tv,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fo(t.uniforms),this.uniformsGroups=Qg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new K().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Xp extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class li extends Ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nv extends Ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class iv extends Ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const rc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Lh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Lh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Lh(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class sv{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,o===!1&&s.onStart!==void 0&&s.onStart(c,r,a),o=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){const h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){const f=u[h],m=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ov=new sv;class Ad{constructor(t){this.manager=t!==void 0?t:ov,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ad.DEFAULT_MATERIAL_NAME="__DEFAULT";const _o=new WeakMap;class rv extends Ad{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=rc.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let h=_o.get(r);h===void 0&&(h=[],_o.set(r,h)),h.push({onLoad:e,onError:s})}return r}const a=Pr("img");function l(){c(),e&&e(this);const h=_o.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}_o.delete(this),o.manager.itemEnd(t)}function u(h){c(),s&&s(h),rc.remove(`image:${t}`);const d=_o.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(h)}_o.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),rc.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class av extends Ad{constructor(t){super(t)}load(t,e,i,s){const o=new An,r=new rv(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class Ml extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class lv extends Ml{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ac=new Ke,Dh=new K,Ih=new K;class Cd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bd,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dh),Ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ih),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ac,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,u=s?s.y/o.y:0;t.coordinateSystem===Rr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),e.multiply(ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const _a=new K,xa=new Bo,Ci=new K;let qp=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_a,xa,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,xa,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(_a,xa,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,xa,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const vs=new K,Uh=new se,Nh=new se;class qn extends qp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,Uh,Nh),e.subVectors(Nh,Uh)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_r*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class cv extends Cd{constructor(){super(new qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=No*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Yp extends Ml{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new cv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class uv extends Cd{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class bl extends Ml{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new uv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Sl extends qp{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class dv extends Cd{constructor(){super(new Sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Oh extends Ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new dv}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class hv extends en{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const xo=-90,yo=1;class fv extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qn(xo,yo,t,e);s.layers=this.layers,this.add(s);const o=new qn(xo,yo,t,e);o.layers=this.layers,this.add(o);const r=new qn(xo,yo,t,e);r.layers=this.layers,this.add(r);const a=new qn(xo,yo,t,e);a.layers=this.layers,this.add(a);const l=new qn(xo,yo,t,e);l.layers=this.layers,this.add(l);const u=new qn(xo,yo,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const u of e)this.remove(u);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class pv extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class mv{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=gv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function gv(){this._document.hidden===!1&&this.reset()}class Pu extends Bp{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const Fh=new Ke;class vv{constructor(t,e,i=0,s=1/0){this.ray=new _l(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Md,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fh),this}intersectObject(t,e=!0,i=[]){return Lu(t,this,i,e),i.sort(kh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Lu(t[s],this,i,e);return i.sort(kh),i}}function kh(n,t){return n.distance-t.distance}function Lu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Lu(o[r],t,e,!0)}}class Kp{static{Kp.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}}const Bh=new K,ya=new K,Mo=new K,bo=new K,lc=new K,_v=new K,xv=new K;class yv{constructor(t=new K,e=new K){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Bh.subVectors(t,this.start),ya.subVectors(this.end,this.start);const i=ya.dot(ya);if(i===0)return 0;let o=ya.dot(Bh)/i;return e&&(o=Ce(o,0,1)),o}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=_v,i=xv){const s=10000000000000001e-32;let o,r;const a=this.start,l=t.start,u=this.end,c=t.end;Mo.subVectors(u,a),bo.subVectors(c,l),lc.subVectors(a,l);const h=Mo.dot(Mo),d=bo.dot(bo),f=bo.dot(lc);if(h<=s&&d<=s)return e.copy(a),i.copy(l),e.sub(i),e.dot(e);if(h<=s)o=0,r=f/d,r=Ce(r,0,1);else{const m=Mo.dot(lc);if(d<=s)r=0,o=Ce(-m/h,0,1);else{const _=Mo.dot(bo),p=h*d-_*_;p!==0?o=Ce((_*f-m*d)/p,0,1):o=0,r=(_*o+f)/d,r<0?(r=0,o=Ce(-m/h,0,1)):r>1&&(r=1,o=Ce((_-m)/h,0,1))}}return e.copy(a).addScaledVector(Mo,o),i.copy(l).addScaledVector(bo,r),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function zh(n,t,e,i){const s=Mv(i);switch(e){case Pp:return n*t;case Dp:return n*t/s.components*s.byteLength;case pd:return n*t/s.components*s.byteLength;case Ws:return n*t*2/s.components*s.byteLength;case md:return n*t*2/s.components*s.byteLength;case Lp:return n*t*3/s.components*s.byteLength;case _i:return n*t*4/s.components*s.byteLength;case gd:return n*t*4/s.components*s.byteLength;case Ga:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wa:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:case eu:return Math.max(n,16)*Math.max(t,8)/4;case jc:case tu:return Math.max(n,8)*Math.max(t,8)/2;case nu:case iu:case ou:case ru:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case su:case Qa:case au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case uu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case du:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case pu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case mu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _u:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Mu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case bu:case Su:case wu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Eu:case Tu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case tl:case Au:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mv(n){switch(n){case ti:case Tp:return{byteLength:1,components:1};case Ar:case Ap:case On:return{byteLength:2,components:1};case hd:case fd:return{byteLength:2,components:4};case Hi:case dd:case Oi:return{byteLength:4,components:1};case Cp:case Rp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sd}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sd);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zp(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function bv(n){const t=new WeakMap;function e(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var Sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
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
#endif`,Ev=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rv=`#ifdef USE_AOMAP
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
#endif`,Pv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lv=`#ifdef USE_BATCHING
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
#endif`,Dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ov=`#ifdef USE_IRIDESCENCE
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
#endif`,Fv=`#ifdef USE_BUMPMAP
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xv=`#define PI 3.141592653589793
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
} // validated`,qv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yv=`vec3 transformedNormal = objectNormal;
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
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",t1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y1=`PhysicalMaterial material;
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
#endif`,M1=`uniform sampler2D dfgLUT;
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
}`,b1=`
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`#ifdef USE_MORPHTARGETS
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
#endif`,z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X1=`#ifdef USE_NORMALMAP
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
#endif`,q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,c_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,d_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,f_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w_=`uniform sampler2D t2D;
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`#include <common>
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
}`,P_=`#if DEPTH_PACKING == 3200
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
}`,L_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`uniform float scale;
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
}`,O_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,k_=`uniform vec3 diffuse;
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
}`,B_=`#define LAMBERT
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
}`,z_=`#define LAMBERT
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
}`,H_=`#define MATCAP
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
}`,G_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,$_=`#define PHONG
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
}`,X_=`#define PHONG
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
}`,q_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
}`,K_=`#define TOON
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
}`,Z_=`#define TOON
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
}`,J_=`uniform float size;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:Sv,alphahash_pars_fragment:wv,alphamap_fragment:Ev,alphamap_pars_fragment:Tv,alphatest_fragment:Av,alphatest_pars_fragment:Cv,aomap_fragment:Rv,aomap_pars_fragment:Pv,batching_pars_vertex:Lv,batching_vertex:Dv,begin_vertex:Iv,beginnormal_vertex:Uv,bsdfs:Nv,iridescence_fragment:Ov,bumpmap_pars_fragment:Fv,clipping_planes_fragment:kv,clipping_planes_pars_fragment:Bv,clipping_planes_pars_vertex:zv,clipping_planes_vertex:Hv,color_fragment:Gv,color_pars_fragment:Vv,color_pars_vertex:Wv,color_vertex:$v,common:Xv,cube_uv_reflection_fragment:qv,defaultnormal_vertex:Yv,displacementmap_pars_vertex:Kv,displacementmap_vertex:Zv,emissivemap_fragment:Jv,emissivemap_pars_fragment:jv,colorspace_fragment:Qv,colorspace_pars_fragment:t1,envmap_fragment:e1,envmap_common_pars_fragment:n1,envmap_pars_fragment:i1,envmap_pars_vertex:s1,envmap_physical_pars_fragment:m1,envmap_vertex:o1,fog_vertex:r1,fog_pars_vertex:a1,fog_fragment:l1,fog_pars_fragment:c1,gradientmap_pars_fragment:u1,lightmap_pars_fragment:d1,lights_lambert_fragment:h1,lights_lambert_pars_fragment:f1,lights_pars_begin:p1,lights_toon_fragment:g1,lights_toon_pars_fragment:v1,lights_phong_fragment:_1,lights_phong_pars_fragment:x1,lights_physical_fragment:y1,lights_physical_pars_fragment:M1,lights_fragment_begin:b1,lights_fragment_maps:S1,lights_fragment_end:w1,lightprobes_pars_fragment:E1,logdepthbuf_fragment:T1,logdepthbuf_pars_fragment:A1,logdepthbuf_pars_vertex:C1,logdepthbuf_vertex:R1,map_fragment:P1,map_pars_fragment:L1,map_particle_fragment:D1,map_particle_pars_fragment:I1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:N1,morphinstance_vertex:O1,morphcolor_vertex:F1,morphnormal_vertex:k1,morphtarget_pars_vertex:B1,morphtarget_vertex:z1,normal_fragment_begin:H1,normal_fragment_maps:G1,normal_pars_fragment:V1,normal_pars_vertex:W1,normal_vertex:$1,normalmap_pars_fragment:X1,clearcoat_normal_fragment_begin:q1,clearcoat_normal_fragment_maps:Y1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:Z1,opaque_fragment:J1,packing:j1,premultiplied_alpha_fragment:Q1,project_vertex:t_,dithering_fragment:e_,dithering_pars_fragment:n_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:r_,shadowmap_vertex:a_,shadowmask_pars_fragment:l_,skinbase_vertex:c_,skinning_pars_vertex:u_,skinning_vertex:d_,skinnormal_vertex:h_,specularmap_fragment:f_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:g_,transmission_fragment:v_,transmission_pars_fragment:__,uv_pars_fragment:x_,uv_pars_vertex:y_,uv_vertex:M_,worldpos_vertex:b_,background_vert:S_,background_frag:w_,backgroundCube_vert:E_,backgroundCube_frag:T_,cube_vert:A_,cube_frag:C_,depth_vert:R_,depth_frag:P_,distance_vert:L_,distance_frag:D_,equirect_vert:I_,equirect_frag:U_,linedashed_vert:N_,linedashed_frag:O_,meshbasic_vert:F_,meshbasic_frag:k_,meshlambert_vert:B_,meshlambert_frag:z_,meshmatcap_vert:H_,meshmatcap_frag:G_,meshnormal_vert:V_,meshnormal_frag:W_,meshphong_vert:$_,meshphong_frag:X_,meshphysical_vert:q_,meshphysical_frag:Y_,meshtoon_vert:K_,meshtoon_frag:Z_,points_vert:J_,points_frag:j_,shadow_vert:Q_,shadow_frag:tx,sprite_vert:ex,sprite_frag:nx},Gt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new K},probesMax:{value:new K},probesResolution:{value:new K}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Yn={basic:{uniforms:Bn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Bn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Bn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Bn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Bn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Bn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Bn([Gt.points,Gt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Bn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Bn([Gt.common,Gt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Bn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Bn([Gt.sprite,Gt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:Bn([Gt.common,Gt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:Bn([Gt.lights,Gt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Yn.physical={uniforms:Bn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};const Ma={r:0,b:0,g:0},ix=new Ke,Jp=new Me;Jp.set(-1,0,0,0,1,0,0,0,1);function sx(n,t,e,i,s,o){const r=new Wt(0);let a=s===!0?0:1,l,u,c=null,h=0,d=null;function f(b){let R=b.isScene===!0?b.background:null;if(R&&R.isTexture){const M=b.backgroundBlurriness>0;R=t.get(R,M)}return R}function m(b){let R=!1;const M=f(b);M===null?p(r,a):M&&M.isColor&&(p(M,1),R=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,R){const M=f(R);M&&(M.isCubeTexture||M.mapping===vl)?(u===void 0&&(u=new re(new Gn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Fo(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,P,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(R.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Jp),u.material.toneMapped=Be.getTransfer(M.colorSpace)!==We,(c!==M||h!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=M,h=M.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new re(new Mi(2,2),new mn({name:"BackgroundMaterial",uniforms:Fo(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Be.getTransfer(M.colorSpace)!==We,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,R){b.getRGB(Ma,$p(n)),e.buffers.color.setClear(Ma.r,Ma.g,Ma.b,R,o)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,R=1){r.set(b),a=R,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(r,a)},render:m,addToRenderList:_,dispose:g}}function ox(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(B,k,V,W,N){let H=!1;const T=h(B,W,V,k);o!==T&&(o=T,u(o.object)),H=f(B,W,V,N),H&&m(B,W,V,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,M(B,k,V,W),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function u(B){return n.bindVertexArray(B)}function c(B){return n.deleteVertexArray(B)}function h(B,k,V,W){const N=W.wireframe===!0;let H=i[k.id];H===void 0&&(H={},i[k.id]=H);const T=B.isInstancedMesh===!0?B.id:0;let O=H[T];O===void 0&&(O={},H[T]=O);let w=O[V.id];w===void 0&&(w={},O[V.id]=w);let I=w[N];return I===void 0&&(I=d(l()),w[N]=I),I}function d(B){const k=[],V=[],W=[];for(let N=0;N<e;N++)k[N]=0,V[N]=0,W[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:W,object:B,attributes:{},index:null}}function f(B,k,V,W){const N=o.attributes,H=k.attributes;let T=0;const O=V.getAttributes();for(const w in O)if(O[w].location>=0){const L=N[w];let j=H[w];if(j===void 0&&(w==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),w==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),L===void 0||L.attribute!==j||j&&L.data!==j.data)return!0;T++}return o.attributesNum!==T||o.index!==W}function m(B,k,V,W){const N={},H=k.attributes;let T=0;const O=V.getAttributes();for(const w in O)if(O[w].location>=0){let L=H[w];L===void 0&&(w==="instanceMatrix"&&B.instanceMatrix&&(L=B.instanceMatrix),w==="instanceColor"&&B.instanceColor&&(L=B.instanceColor));const j={};j.attribute=L,L&&L.data&&(j.data=L.data),N[w]=j,T++}o.attributes=N,o.attributesNum=T,o.index=W}function _(){const B=o.newAttributes;for(let k=0,V=B.length;k<V;k++)B[k]=0}function p(B){g(B,0)}function g(B,k){const V=o.newAttributes,W=o.enabledAttributes,N=o.attributeDivisors;V[B]=1,W[B]===0&&(n.enableVertexAttribArray(B),W[B]=1),N[B]!==k&&(n.vertexAttribDivisor(B,k),N[B]=k)}function b(){const B=o.newAttributes,k=o.enabledAttributes;for(let V=0,W=k.length;V<W;V++)k[V]!==B[V]&&(n.disableVertexAttribArray(V),k[V]=0)}function R(B,k,V,W,N,H,T){T===!0?n.vertexAttribIPointer(B,k,V,N,H):n.vertexAttribPointer(B,k,V,W,N,H)}function M(B,k,V,W){_();const N=W.attributes,H=V.getAttributes(),T=k.defaultAttributeValues;for(const O in H){const w=H[O];if(w.location>=0){let I=N[O];if(I===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(I=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(I=B.instanceColor)),I!==void 0){const L=I.normalized,j=I.itemSize,at=t.get(I);if(at===void 0)continue;const ht=at.buffer,Mt=at.type,Dt=at.bytesPerElement,J=Mt===n.INT||Mt===n.UNSIGNED_INT||I.gpuType===dd;if(I.isInterleavedBufferAttribute){const tt=I.data,Et=tt.stride,$t=I.offset;if(tt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<w.locationSize;Ct++)g(w.location+Ct,tt.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ct=0;Ct<w.locationSize;Ct++)p(w.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let Ct=0;Ct<w.locationSize;Ct++)R(w.location+Ct,j/w.locationSize,Mt,L,Et*Dt,($t+j/w.locationSize*Ct)*Dt,J)}else{if(I.isInstancedBufferAttribute){for(let tt=0;tt<w.locationSize;tt++)g(w.location+tt,I.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let tt=0;tt<w.locationSize;tt++)p(w.location+tt);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let tt=0;tt<w.locationSize;tt++)R(w.location+tt,j/w.locationSize,Mt,L,j*Dt,j/w.locationSize*tt*Dt,J)}}else if(T!==void 0){const L=T[O];if(L!==void 0)switch(L.length){case 2:n.vertexAttrib2fv(w.location,L);break;case 3:n.vertexAttrib3fv(w.location,L);break;case 4:n.vertexAttrib4fv(w.location,L);break;default:n.vertexAttrib1fv(w.location,L)}}}}b()}function C(){y();for(const B in i){const k=i[B];for(const V in k){const W=k[V];for(const N in W){const H=W[N];for(const T in H)c(H[T].object),delete H[T];delete W[N]}}delete i[B]}}function P(B){if(i[B.id]===void 0)return;const k=i[B.id];for(const V in k){const W=k[V];for(const N in W){const H=W[N];for(const T in H)c(H[T].object),delete H[T];delete W[N]}}delete i[B.id]}function z(B){for(const k in i){const V=i[k];for(const W in V){const N=V[W];if(N[B.id]===void 0)continue;const H=N[B.id];for(const T in H)c(H[T].object),delete H[T];delete N[B.id]}}}function E(B){for(const k in i){const V=i[k],W=B.isInstancedMesh===!0?B.id:0,N=V[W];if(N!==void 0){for(const H in N){const T=N[H];for(const O in T)c(T[O].object),delete T[O];delete N[H]}delete V[W],Object.keys(V).length===0&&delete i[k]}}}function y(){S(),r=!0,o!==s&&(o=s,u(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfObject:E,releaseStatesOfProgram:z,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function rx(n,t,e){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),e.update(u,i,c))}function a(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];e.update(d,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function ax(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(z){return!(z!==_i&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(z){const E=z===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==ti&&z!==Oi&&!E&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const c=l(u);c!==u&&(ve("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:M,maxSamples:C,samples:P}}function lx(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new xs,a=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){e=c(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||o&&!p)o?c(null):u();else{const b=o?0:i,R=b*4;let M=g.clippingState||null;l.value=M,M=c(m,d,R,f);for(let C=0;C!==R;++C)M[C]=e[C];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(h,d,f,m){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let R=0,M=f;R!==_;++R,M+=4)r.copy(h[R]).applyMatrix4(b,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const Po=4,cx=6,ux=20,dx=256,er=new Sl,Hh=new Wt;let cc=null,uc=0,dc=0,hc=!1;const hx=new K,Ds=new K;class Gh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=hx}=o;cc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(cc,uc,dc),this._renderer.xr.enabled=hc,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Uo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:On,format:_i,colorSpace:el,depthBuffer:!1},s=Vh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(t,e,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=fx(o)),this._blurMaterial=mx(o,t,e),this._ggxMaterial=px(o,t,e)}return s}_compileMaterial(t){const e=new re(new en,t);this._renderer.compile(e,er)}_sceneToCubeUV(t,e,i,s,o){const l=new qn(90,1,e,i),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Hh),h.toneMapping=zi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new re(new Gn,new ei({name:"PMREM.Background",side:Kn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let g=!1;const b=t.background;b?b.isColor&&(p.color.copy(b),t.background=null,g=!0):(p.color.copy(Hh),g=!0);for(let R=0;R<6;R++){const M=R%3;M===0?(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[R],o.y,o.z)):M===1?(l.up.set(0,0,u[R]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[R],o.z)):(l.up.set(0,u[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[R]));const C=this._cubeSize;So(s,M*C,R>2?C:0,C,C),h.setRenderTarget(s),g&&h.render(_,l),h.render(t,l)}h.toneMapping=f,h.autoClear=d,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Vs||t.mapping===Uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;So(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,er)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),h=Math.sqrt(u*u-c*c),d=u*1.25,f=h*d,{_lodMax:m}=this,_=this._sizeLods[i],p=3*_*(i>m-Po?i-m+Po:0),g=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,So(o,p,g,3*_,2*_),s.setRenderTarget(o),s.render(a,er),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=m-i,So(t,p,g,3*_,2*_),s.setRenderTarget(t),s.render(a,er)}_blur(t,e,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,r),this._blurPass(o,t,i,i,r)}_blurPass(t,e,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const u=a.uniforms;u.envMap.value=t.texture,u.sigma.value=o,u.mipInt.value=this._lodMax-i;const c=this._sizeLods[s],h=3*c*(s>this._lodMax-Po?s-this._lodMax+Po:0),d=4*(this._cubeSize-c);So(e,h,d,3*c,2*c),r.setRenderTarget(e),r.render(l,er)}}function fx(n){const t=[],e=[];let i=n;const s=n-Po+1+cx;for(let o=0;o<s;o++){const r=Math.pow(2,i);t.push(r);const a=1/(r-2),l=-a,u=1+a,c=[l,l,u,l,u,u,l,l,u,u,l,u],h=6,d=6,f=3,m=new Float32Array(f*d*h),_=new Float32Array(f*d*h);for(let g=0;g<h;g++){const b=g%3*2/3-1,R=g>2?0:-1,M=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];m.set(M,f*d*g);for(let C=0;C<d;C++){const P=c[C*2]*2-1,z=c[C*2+1]*2-1;g===0?Ds.set(1,z,P):g===1?Ds.set(-P,1,-z):g===2?Ds.set(-P,z,1):g===3?Ds.set(-1,z,-P):g===4?Ds.set(-P,-1,z):Ds.set(P,z,-1),Ds.toArray(_,(g*d+C)*f)}}const p=new en;p.setAttribute("position",new Nn(m,f)),p.setAttribute("outputDirection",new Nn(_,f)),e.push(new re(p,null)),i>Po&&i--}return{lodMeshes:e,sizeLods:t}}function Vh(n,t,e){const i=new Cn(n,t,e);return i.texture.mapping=vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function So(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function px(n,t,e){return new mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wl(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function mx(n,t,e){return new mn({name:"SphericalGaussianBlur",defines:{SAMPLES:ux,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:wl(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Wh(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function $h(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function wl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class jp extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),o=new mn({name:"CubemapFromEquirect",uniforms:Fo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kn,blending:Bi});o.uniforms.tEquirect.value=e;const r=new re(s,o),a=e.minFilter;return e.minFilter===Bs&&(e.minFilter=Mn),new fv(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}function gx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===Ul||f===Nl)if(t.has(d)){const m=t.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new jp(m.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",u),a(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const f=d.mapping,m=f===Ul||f===Nl,_=f===Vs||f===Uo;if(m||_){let p=e.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Gh(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const b=d.image;return m&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new Gh(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function a(d,f){return f===Ul?d.mapping=Vs:f===Nl&&(d.mapping=Uo),d}function l(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function u(d){const f=d.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function vx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Do("WebGLRenderer: "+i+" extension not supported."),s}}}function _x(n,t,e,i){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,m=h.attributes.position;let _=0;if(m===void 0)return;if(f!==null){const b=f.array;_=f.version;for(let R=0,M=b.length;R<M;R+=3){const C=b[R+0],P=b[R+1],z=b[R+2];d.push(C,P,P,z,z,C)}}else{const b=m.array;_=m.version;for(let R=0,M=b.length/3-1;R<M;R+=3){const C=R+0,P=R+1,z=R+2;d.push(C,P,P,z,z,C)}}const p=new(m.count>=65535?kp:Fp)(d,1);p.version=_;const g=o.get(h);g&&t.remove(g),o.set(h,p)}function c(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:c}}function xx(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,d){n.drawElements(i,d,o,h*r),e.update(d,i,1)}function u(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,o,h*r,f),e.update(d,i,f))}function c(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,h,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function yx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:Ge("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Mx(n,t,e){const i=new WeakMap,s=new Je;function o(r,a,l){const u=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let y=function(){z.dispose(),i.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let R=0;f===!0&&(R=1),m===!0&&(R=2),_===!0&&(R=3);let M=a.attributes.position.count*R,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const P=new Float32Array(M*C*4*h),z=new Np(P,M,C,h);z.type=Oi,z.needsUpdate=!0;const E=R*4;for(let S=0;S<h;S++){const B=p[S],k=g[S],V=b[S],W=M*C*4*S;for(let N=0;N<B.count;N++){const H=N*E;f===!0&&(s.fromBufferAttribute(B,N),P[W+H+0]=s.x,P[W+H+1]=s.y,P[W+H+2]=s.z,P[W+H+3]=0),m===!0&&(s.fromBufferAttribute(k,N),P[W+H+4]=s.x,P[W+H+5]=s.y,P[W+H+6]=s.z,P[W+H+7]=0),_===!0&&(s.fromBufferAttribute(V,N),P[W+H+8]=s.x,P[W+H+9]=s.y,P[W+H+10]=s.z,P[W+H+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:z,size:new se(M,C)},i.set(a,d),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function bx(n,t,e,i,s){let o=new WeakMap;function r(u){const c=s.render.frame,h=u.geometry,d=t.get(u,h);if(o.get(d)!==c&&(t.update(d),o.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),o.get(u)!==c&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),o.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return d}function a(){o=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Sx={[od]:"LINEAR_TONE_MAPPING",[rd]:"REINHARD_TONE_MAPPING",[ad]:"CINEON_TONE_MAPPING",[gl]:"ACES_FILMIC_TONE_MAPPING",[cd]:"AGX_TONE_MAPPING",[ud]:"NEUTRAL_TONE_MAPPING",[ld]:"CUSTOM_TONE_MAPPING"};function wx(n,t,e,i,s,o){const r=new Cn(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const u=new en;u.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ke([0,2,0,0,2,0],2));const c=new Xp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new re(u,c),d=new Sl(-1,1,1,-1,0,1);let f=null,m=null,_=!1,p,g=null,b=[],R=!1;this.setSize=function(M,C){r.setSize(M,C),a!==null&&a.setSize(M,C),l!==null&&l.setSize(M,C);for(let P=0;P<b.length;P++){const z=b[P];z.setSize&&z.setSize(M,C)}},this.setEffects=function(M){b=M,R=b.length>0&&b[0].isRenderPass===!0;const C=r.width,P=r.height;b.length>0&&a===null&&(a=new Cn(C,P,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(C,P,{type:On,depthBuffer:!1,stencilBuffer:!1}));for(let z=0;z<b.length;z++){const E=b[z];E.setSize&&E.setSize(C,P)}},this.begin=function(M,C){if(_||M.toneMapping===zi&&b.length===0)return!1;if(g=C,C!==null){const P=C.width,z=C.height;(r.width!==P||r.height!==z)&&this.setSize(P,z)}return R===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=zi,!0},this.hasRenderPass=function(){return R},this.end=function(M,C){M.toneMapping=p,_=!0;let P=r,z=a;for(let E=0;E<b.length;E++){const y=b[E];y.enabled!==!1&&(y.render(M,z,P,C),y.needsSwap!==!1&&(P=z,z=z===a?l:a))}if(f!==M.outputColorSpace||m!==M.toneMapping){f=M.outputColorSpace,m=M.toneMapping,c.defines={},Be.getTransfer(f)===We&&(c.defines.SRGB_TRANSFER="");const E=Sx[m];E&&(c.defines[E]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(g),M.render(h,d),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}const Qp=new An,Du=new Dr(1,1),t0=new Np,e0=new Pg,n0=new Vp,Xh=[],qh=[],Yh=new Float32Array(16),Kh=new Float32Array(9),Zh=new Float32Array(4);function zo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Xh[s];if(o===void 0&&(o=new Float32Array(s),Xh[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function El(n,t){let e=qh[t];e===void 0&&(e=new Int32Array(t),qh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ex(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Tx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function Ax(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function Cx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function Rx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;Zh.set(i),n.uniformMatrix2fv(this.addr,!1,Zh),_n(e,i)}}function Px(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;Kh.set(i),n.uniformMatrix3fv(this.addr,!1,Kh),_n(e,i)}}function Lx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;Yh.set(i),n.uniformMatrix4fv(this.addr,!1,Yh),_n(e,i)}}function Dx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ix(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function Ux(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function Nx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function Ox(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function Bx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function zx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Du.compareFunction=e.isReversedDepthBuffer()?_d:vd,o=Du):o=Qp,e.setTexture2D(t||o,s)}function Hx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||e0,s)}function Gx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||n0,s)}function Vx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||t0,s)}function Wx(n){switch(n){case 5126:return Ex;case 35664:return Tx;case 35665:return Ax;case 35666:return Cx;case 35674:return Rx;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Ix;case 35668:case 35672:return Ux;case 35669:case 35673:return Nx;case 5125:return Ox;case 36294:return Fx;case 36295:return kx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Vx}}function $x(n,t){n.uniform1fv(this.addr,t)}function Xx(n,t){const e=zo(t,this.size,2);n.uniform2fv(this.addr,e)}function qx(n,t){const e=zo(t,this.size,3);n.uniform3fv(this.addr,e)}function Yx(n,t){const e=zo(t,this.size,4);n.uniform4fv(this.addr,e)}function Kx(n,t){const e=zo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Zx(n,t){const e=zo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jx(n,t){const e=zo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function jx(n,t){n.uniform1iv(this.addr,t)}function Qx(n,t){n.uniform2iv(this.addr,t)}function ty(n,t){n.uniform3iv(this.addr,t)}function ey(n,t){n.uniform4iv(this.addr,t)}function ny(n,t){n.uniform1uiv(this.addr,t)}function iy(n,t){n.uniform2uiv(this.addr,t)}function sy(n,t){n.uniform3uiv(this.addr,t)}function oy(n,t){n.uniform4uiv(this.addr,t)}function ry(n,t,e){const i=this.cache,s=t.length,o=El(e,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Du:r=Qp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function ay(n,t,e){const i=this.cache,s=t.length,o=El(e,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||e0,o[r])}function ly(n,t,e){const i=this.cache,s=t.length,o=El(e,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||n0,o[r])}function cy(n,t,e){const i=this.cache,s=t.length,o=El(e,s);vn(i,o)||(n.uniform1iv(this.addr,o),_n(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||t0,o[r])}function uy(n){switch(n){case 5126:return $x;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Kx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return ty;case 35669:case 35673:return ey;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}class dy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Wx(e.type)}}class hy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uy(e.type)}}class fy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const fc=/(\w+)(\])?(\[|\.)?/g;function Jh(n,t){n.seq.push(t),n.map[t.id]=t}function py(n,t,e){const i=n.name,s=i.length;for(fc.lastIndex=0;;){const o=fc.exec(i),r=fc.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){Jh(e,u===void 0?new dy(a,n,t):new hy(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new fy(a),Jh(e,h)),e=h}}}class Xa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);py(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function jh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const my=37297;let gy=0;function vy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Qh=new Me;function _y(n){Be._getMatrix(Qh,Be.workingColorSpace,n);const t=`mat3( ${Qh.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(n)){case nl:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function tf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+vy(n.getShaderSource(t),a)}else return o}function xy(n,t){const e=_y(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const yy={[od]:"Linear",[rd]:"Reinhard",[ad]:"Cineon",[gl]:"ACESFilmic",[cd]:"AgX",[ud]:"Neutral",[ld]:"Custom"};function My(n,t){const e=yy[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ba=new K;function by(){Be.getLuminanceCoefficients(ba);const n=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function wy(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ey(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function fr(n){return n!==""}function ef(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(n){return n.replace(Ty,Cy)}const Ay=new Map;function Cy(n,t){let e=Re[t];if(e===void 0){const i=Ay.get(t);if(i!==void 0)e=Re[i],ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Iu(e)}const Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(n){return n.replace(Ry,Py)}function Py(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function of(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const Ly={[gr]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function Dy(n){return Ly[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Iy={[Vs]:"ENVMAP_TYPE_CUBE",[Uo]:"ENVMAP_TYPE_CUBE",[vl]:"ENVMAP_TYPE_CUBE_UV"};function Uy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Iy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Ny={[Uo]:"ENVMAP_MODE_REFRACTION"};function Oy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ny[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Fy={[wp]:"ENVMAP_BLENDING_MULTIPLY",[qm]:"ENVMAP_BLENDING_MIX",[Ym]:"ENVMAP_BLENDING_ADD"};function ky(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Fy[n.combine]||"ENVMAP_BLENDING_NONE"}function By(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function zy(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Dy(e),u=Uy(e),c=Oy(e),h=ky(e),d=By(e),f=Sy(e),m=wy(o),_=s.createProgram();let p,g,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fr).join(`
`),g.length>0&&(g+=`
`)):(p=[of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),g=[of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?Re.tonemapping_pars_fragment:"",e.toneMapping!==zi?My("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,xy("linearToOutputTexel",e.outputColorSpace),by(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),r=Iu(r),r=ef(r,e),r=nf(r,e),a=Iu(a),a=ef(a,e),a=nf(a,e),r=sf(r),a=sf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const R=b+p+r,M=b+g+a,C=jh(s,s.VERTEX_SHADER,R),P=jh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,C),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function z(B){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(C)||"",W=s.getShaderInfoLog(P)||"",N=k.trim(),H=V.trim(),T=W.trim();let O=!0,w=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,P);else{const I=tf(s,C,"vertex"),L=tf(s,P,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+N+`
`+I+`
`+L)}else N!==""?ve("WebGLProgram: Program Info Log:",N):(H===""||T==="")&&(w=!1);w&&(B.diagnostics={runnable:O,programLog:N,vertexShader:{log:H,prefix:p},fragmentShader:{log:T,prefix:g}})}s.deleteShader(C),s.deleteShader(P),E=new Xa(s,_),y=Ey(s,_)}let E;this.getUniforms=function(){return E===void 0&&z(this),E};let y;this.getAttributes=function(){return y===void 0&&z(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,my)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=P,this}let Hy=0;class Gy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Vy(t),e.set(t,i)),i}}class Vy{constructor(t){this.id=Hy++,this.code=t,this.usedTimes=0}}function Wy(n){return n===Ws||n===Qa||n===tl}function $y(n,t,e,i,s,o){const r=new Md,a=new Gy,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(E){return l.add(E),E===0?"uv":`uv${E}`}function _(E,y,S,B,k,V){const W=B.fog,N=k.geometry,H=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,T=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,O=t.get(E.envMap||H,T),w=O&&O.mapping===vl?O.image.height:null,I=f[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&ve("WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const L=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=L!==void 0?L.length:0;let at=0;N.morphAttributes.position!==void 0&&(at=1),N.morphAttributes.normal!==void 0&&(at=2),N.morphAttributes.color!==void 0&&(at=3);let ht,Mt,Dt,J;if(I){const He=Yn[I];ht=He.vertexShader,Mt=He.fragmentShader}else{ht=E.vertexShader,Mt=E.fragmentShader;const He=a.getVertexShaderStage(E),Le=a.getFragmentShaderStage(E);a.update(E,He,Le),Dt=He.id,J=Le.id}const tt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),$t=k.isInstancedMesh===!0,Ct=k.isBatchedMesh===!0,ue=!!E.map,pe=!!E.matcap,oe=!!O,he=!!E.aoMap,be=!!E.lightMap,ae=!!E.bumpMap&&E.wireframe===!1,Pe=!!E.normalMap,$e=!!E.displacementMap,rn=!!E.emissiveMap,we=!!E.metalnessMap,je=!!E.roughnessMap,nt=E.anisotropy>0,ze=E.clearcoat>0,Ue=E.dispersion>0,$=E.retroreflectivity>0,A=E.iridescence>0,rt=E.sheen>0,ut=E.transmission>0,mt=nt&&!!E.anisotropyMap,St=ze&&!!E.clearcoatMap,Lt=ze&&!!E.clearcoatNormalMap,pt=ze&&!!E.clearcoatRoughnessMap,gt=A&&!!E.iridescenceMap,Bt=A&&!!E.iridescenceThicknessMap,Zt=rt&&!!E.sheenColorMap,zt=rt&&!!E.sheenRoughnessMap,Pt=!!E.specularMap,ne=!!E.specularColorMap,ie=!!E.specularIntensityMap,fe=ut&&!!E.transmissionMap,et=ut&&!!E.thicknessMap,Ut=!!E.gradientMap,ft=!!E.alphaMap,Ft=E.alphaTest>0,Vt=!!E.alphaHash,vt=!!E.extensions;let te=zi;E.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(te=n.toneMapping);const ee={shaderID:I,shaderType:E.type,shaderName:E.name,vertexShader:ht,fragmentShader:Mt,defines:E.defines,customVertexShaderID:Dt,customFragmentShaderID:J,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&k._colorsTexture!==null,instancing:$t,instancingColor:$t&&k.instanceColor!==null,instancingMorph:$t&&k.morphTexture!==null,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:ue,matcap:pe,envMap:oe,envMapMode:oe&&O.mapping,envMapCubeUVHeight:w,aoMap:he,lightMap:be,bumpMap:ae,normalMap:Pe,displacementMap:$e,emissiveMap:rn,normalMapObjectSpace:Pe&&E.normalMapType===Jm,normalMapTangentSpace:Pe&&E.normalMapType===Cu,packedNormalMap:Pe&&E.normalMapType===Cu&&Wy(E.normalMap.format),metalnessMap:we,roughnessMap:je,anisotropy:nt,anisotropyMap:mt,clearcoat:ze,clearcoatMap:St,clearcoatNormalMap:Lt,clearcoatRoughnessMap:pt,dispersion:Ue,retroreflection:$,iridescence:A,iridescenceMap:gt,iridescenceThicknessMap:Bt,sheen:rt,sheenColorMap:Zt,sheenRoughnessMap:zt,specularMap:Pt,specularColorMap:ne,specularIntensityMap:ie,transmission:ut,transmissionMap:fe,thicknessMap:et,gradientMap:Ut,opaque:E.transparent===!1&&E.blending===vr&&E.alphaToCoverage===!1,alphaMap:ft,alphaTest:Ft,alphaHash:Vt,combine:E.combine,mapUv:ue&&m(E.map.channel),aoMapUv:he&&m(E.aoMap.channel),lightMapUv:be&&m(E.lightMap.channel),bumpMapUv:ae&&m(E.bumpMap.channel),normalMapUv:Pe&&m(E.normalMap.channel),displacementMapUv:$e&&m(E.displacementMap.channel),emissiveMapUv:rn&&m(E.emissiveMap.channel),metalnessMapUv:we&&m(E.metalnessMap.channel),roughnessMapUv:je&&m(E.roughnessMap.channel),anisotropyMapUv:mt&&m(E.anisotropyMap.channel),clearcoatMapUv:St&&m(E.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&m(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&m(E.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&m(E.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&m(E.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&m(E.sheenColorMap.channel),sheenRoughnessMapUv:zt&&m(E.sheenRoughnessMap.channel),specularMapUv:Pt&&m(E.specularMap.channel),specularColorMapUv:ne&&m(E.specularColorMap.channel),specularIntensityMapUv:ie&&m(E.specularIntensityMap.channel),transmissionMapUv:fe&&m(E.transmissionMap.channel),thicknessMapUv:et&&m(E.thicknessMap.channel),alphaMapUv:ft&&m(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Pe||nt),vertexNormals:!!N.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(ue||ft),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||N.attributes.normal===void 0&&Pe===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Et,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:at,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:ue&&E.map.isVideoTexture===!0&&Be.getTransfer(E.map.colorSpace)===We,decodeVideoTextureEmissive:rn&&E.emissiveMap.isVideoTexture===!0&&Be.getTransfer(E.emissiveMap.colorSpace)===We,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ri,flipSided:E.side===Kn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:vt&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&E.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const S in E.defines)y.push(S),y.push(E.defines[S]);return E.isRawShaderMaterial===!1&&(g(y,E),b(y,E),y.push(n.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function g(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numSunLights),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numSunLightShadows),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function b(E,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),E.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),E.push(r.mask)}function R(E){const y=f[E.type];let S;if(y){const B=Yn[y];S=$s.clone(B.uniforms)}else S=E.uniforms;return S}function M(E,y){let S=c.get(y);return S!==void 0?++S.usedTimes:(S=new zy(n,y,E,s),u.push(S),c.set(y,S)),S}function C(E){if(--E.usedTimes===0){const y=u.indexOf(E);u[y]=u[u.length-1],u.pop(),c.delete(E.cacheKey),E.destroy()}}function P(E){a.remove(E)}function z(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:R,acquireProgram:M,releaseProgram:C,releaseShaderCache:P,programs:u,dispose:z}}function Xy(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function qy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function rf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function af(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,p,g){let b=n[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:m,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},n[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=m,b.materialVariant=r(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=p,b.group=g),t++,b}function l(d,f,m,_,p,g,b){b.reversedDepth===!0&&(p=-p);const R=a(d,f,m,_,p,g);m.transmission>0?i.push(R):m.transparent===!0?s.push(R):e.push(R)}function u(d,f,m,_,p,g){const b=a(d,f,m,_,p,g);m.transmission>0?i.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function c(d,f){e.length>1&&e.sort(d||qy),i.length>1&&i.sort(f||rf),s.length>1&&s.sort(f||rf)}function h(){for(let d=t,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:u,finish:h,sort:c}}function Yy(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new af,n.set(i,[r])):s>=o.length?(r=new af,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ky(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new Wt};break;case"SpotLight":e={position:new K,direction:new K,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function Zy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Jy=0;function jy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qy(n){const t=new Ky,e=Zy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new K);const s=new K,o=new Ke,r=new Ke;function a(u){let c=0,h=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,b=0,R=0,M=0,C=0,P=0,z=0,E=0,y=0,S=0;u.sort(jy);for(let k=0,V=u.length;k<V;k++){const W=u[k],N=W.color,H=W.intensity,T=W.distance;let O=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===Ws?O=W.shadow.map.texture:O=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)c+=N.r*H,h+=N.g*H,d+=N.b*H;else if(W.isLightProbe){for(let w=0;w<9;w++)i.probe[w].addScaledVector(W.sh.coefficients[w],H);S++}else if(W.isSunLight){const w=t.get(W);if(w.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const I=W.shadow,L=e.get(W);L.shadowIntensity=I.intensity,L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),i.sunShadow[m]=L,i.sunShadowMap[m]=O;const j=I.getViewportCount();for(let at=0;at<j;at++)i.sunShadowMatrix[_+at]=I.getMatrix(at),i.sunShadowCascade[_+at]=I._cascadeData[at];_+=j,m++}i.sun[f]=w,f++}else if(W.isDirectionalLight){const w=t.get(W);if(w.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const I=W.shadow,L=e.get(W);L.shadowIntensity=I.intensity,L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,i.directionalShadow[p]=L,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=W.shadow.matrix,C++}i.directional[p]=w,p++}else if(W.isSpotLight){const w=t.get(W);w.position.setFromMatrixPosition(W.matrixWorld),w.color.copy(N).multiplyScalar(H),w.distance=T,w.coneCos=Math.cos(W.angle),w.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),w.decay=W.decay,i.spot[b]=w;const I=W.shadow;if(W.map&&(i.spotLightMap[E]=W.map,E++,I.updateMatrices(W),W.castShadow&&y++),i.spotLightMatrix[b]=I.matrix,W.castShadow){const L=e.get(W);L.shadowIntensity=I.intensity,L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,i.spotShadow[b]=L,i.spotShadowMap[b]=O,z++}b++}else if(W.isRectAreaLight){const w=t.get(W);w.color.copy(N).multiplyScalar(H),w.halfWidth.set(W.width*.5,0,0),w.halfHeight.set(0,W.height*.5,0),i.rectArea[R]=w,R++}else if(W.isPointLight){const w=t.get(W);if(w.color.copy(W.color).multiplyScalar(W.intensity),w.distance=W.distance,w.decay=W.decay,W.castShadow){const I=W.shadow,L=e.get(W);L.shadowIntensity=I.intensity,L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,L.shadowCameraNear=I.camera.near,L.shadowCameraFar=I.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=W.shadow.matrix,P++}i.point[g]=w,g++}else if(W.isHemisphereLight){const w=t.get(W);w.skyColor.copy(W.color).multiplyScalar(H),w.groundColor.copy(W.groundColor).multiplyScalar(H),i.hemi[M]=w,M++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const B=i.hash;(B.sunLength!==f||B.directionalLength!==p||B.pointLength!==g||B.spotLength!==b||B.rectAreaLength!==R||B.hemiLength!==M||B.numSunShadows!==m||B.numDirectionalShadows!==C||B.numPointShadows!==P||B.numSpotShadows!==z||B.numSpotMaps!==E||B.numLightProbes!==S)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=R,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=z,i.spotShadowMap.length=z,i.spotLightMatrix.length=z+E-y,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=S,B.sunLength=f,B.directionalLength=p,B.pointLength=g,B.spotLength=b,B.rectAreaLength=R,B.hemiLength=M,B.numSunShadows=m,B.numDirectionalShadows=C,B.numPointShadows=P,B.numSpotShadows=z,B.numSpotMaps=E,B.numLightProbes=S,i.version=Jy++)}function l(u,c){let h=0,d=0,f=0,m=0,_=0,p=0;const g=c.matrixWorldInverse;for(let b=0,R=u.length;b<R;b++){const M=u[b];if(M.isSunLight){const C=i.sun[h];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),h++}else if(M.isDirectionalLight){const C=i.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(M.isSpotLight){const C=i.spot[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const C=i.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),r.identity(),o.copy(M.matrixWorld),o.premultiply(g),r.extractRotation(o),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),_++}else if(M.isPointLight){const C=i.point[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const C=i.hemi[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function lf(n){const t=new Qy(n),e=[],i=[],s=[];function o(d){h.camera=d,e.length=0,i.length=0,s.length=0}function r(d){e.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function u(){t.setup(e)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:u,setupLightsView:c,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function tM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new lf(n),t.set(s,[a])):o>=r.length?(a=new lf(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const eM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nM=`uniform sampler2D shadow_pass;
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
}`,iM=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],sM=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],cf=new Ke,nr=new K,pc=new K;function oM(n,t,e){let i=new bd;const s=new se,o=new se,r=new Je,a=new nv,l=new iv,u={},c=e.maxTextureSize,h={[Gs]:Kn,[Kn]:Gs,[ri]:ri},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:eM,fragmentShader:nM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new en;m.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new re(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let g=this.type;this.render=function(P,z,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;this.type===Cm&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);const y=n.getRenderTarget(),S=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Bi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const V=g!==this.type;V&&z.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(N=>N.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,N=P.length;W<N;W++){const H=P[W],T=H.shadow;if(T===void 0){ve("WebGLShadowMap:",H,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);const O=T.getFrameExtents();s.multiply(O),o.copy(T.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(o.x=Math.floor(c/O.x),s.x=o.x*O.x,T.mapSize.x=o.x),s.y>c&&(o.y=Math.floor(c/O.y),s.y=o.y*O.y,T.mapSize.y=o.y));const w=n.state.buffers.depth.getReversed();if(T.camera._reversedDepth=w,T.map===null||V===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===hr){if(H.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new Cn(s.x,s.y,{format:Ws,type:On,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),T.map.texture.name=H.name+".shadowMap",T.map.depthTexture=new Dr(s.x,s.y,Oi),T.map.depthTexture.name=H.name+".shadowMapDepth",T.map.depthTexture.format=rs,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Tn,T.map.depthTexture.magFilter=Tn}else H.isPointLight?(T.map=new jp(s.x),T.map.depthTexture=new Jg(s.x,Hi)):(T.map=new Cn(s.x,s.y),T.map.depthTexture=new Dr(s.x,s.y,Hi)),T.map.depthTexture.name=H.name+".shadowMap",T.map.depthTexture.format=rs,this.type===gr?(T.map.depthTexture.compareFunction=w?_d:vd,T.map.depthTexture.minFilter=Mn,T.map.depthTexture.magFilter=Mn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Tn,T.map.depthTexture.magFilter=Tn);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);const I=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();H.isPointLight!==!0&&T.updateMatrices(H,E);for(let L=0;L<I;L++){const j=T.getCamera(L);if(H.isPointLight){const at=T.camera,ht=T.matrix,Mt=H.distance||at.far;Mt!==at.far&&(at.far=Mt,at.updateProjectionMatrix()),nr.setFromMatrixPosition(H.matrixWorld),at.position.copy(nr),pc.copy(at.position),pc.add(iM[L]),at.up.copy(sM[L]),at.lookAt(pc),at.updateMatrixWorld(),ht.makeTranslation(-nr.x,-nr.y,-nr.z),cf.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),T._frustum.setFromProjectionMatrix(cf,at.coordinateSystem,at.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)n.setRenderTarget(T.map,L),n.clear();else{L===0&&(n.setRenderTarget(T.map),n.clear());const at=T.getViewport(L);r.set(o.x*at.x,o.y*at.y,o.x*at.z,o.y*at.w),k.viewport(r)}i=T.getFrustum(L),M(z,E,j,H,this.type)}T.isPointLightShadow!==!0&&this.type===hr&&b(T,E),T.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(y,S,B)};function b(P,z){const E=t.update(_);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null?P.mapPass=new Cn(s.x,s.y,{format:Ws,type:On}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(z,null,E,d,_,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(z,null,E,f,_,null)}function R(P,z,E,y){let S=null;const B=E.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(B!==void 0)S=B;else if(S=E.isPointLight===!0?l:a,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const k=S.uuid,V=z.uuid;let W=u[k];W===void 0&&(W={},u[k]=W);let N=W[V];N===void 0&&(N=S.clone(),W[V]=N,z.addEventListener("dispose",C)),S=N}if(S.visible=z.visible,S.wireframe=z.wireframe,y===hr?S.side=z.shadowSide!==null?z.shadowSide:z.side:S.side=z.shadowSide!==null?z.shadowSide:h[z.side],S.alphaMap=z.alphaMap,S.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,S.map=z.map,S.clipShadows=z.clipShadows,S.clippingPlanes=z.clippingPlanes,S.clipIntersection=z.clipIntersection,S.displacementMap=z.displacementMap,S.displacementScale=z.displacementScale,S.displacementBias=z.displacementBias,S.wireframeLinewidth=z.wireframeLinewidth,S.linewidth=z.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=n.properties.get(S);k.light=E}return S}function M(P,z,E,y,S){if(P.visible===!1)return;if(P.layers.test(z.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===hr)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,P.matrixWorld);const V=t.update(P),W=P.material;if(Array.isArray(W)){const N=V.groups;for(let H=0,T=N.length;H<T;H++){const O=N[H],w=W[O.materialIndex];if(w&&w.visible){const I=R(P,w,y,S);P.onBeforeShadow(n,P,z,E,V,I,O),n.renderBufferDirect(E,null,V,I,P,O),P.onAfterShadow(n,P,z,E,V,I,O)}}}else if(W.visible){const N=R(P,W,y,S);P.onBeforeShadow(n,P,z,E,V,N,null),n.renderBufferDirect(E,null,V,N,P,null),P.onAfterShadow(n,P,z,E,V,N,null)}}const k=P.children;for(let V=0,W=k.length;V<W;V++)M(k[V],z,E,y,S)}function C(P){P.target.removeEventListener("dispose",C);for(const E in u){const y=u[E],S=P.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}function rM(n,t){function e(){let et=!1;const Ut=new Je;let ft=null;const Ft=new Je(0,0,0,0);return{setMask:function(Vt){ft!==Vt&&!et&&(n.colorMask(Vt,Vt,Vt,Vt),ft=Vt)},setLocked:function(Vt){et=Vt},setClear:function(Vt,vt,te,ee,He){He===!0&&(Vt*=ee,vt*=ee,te*=ee),Ut.set(Vt,vt,te,ee),Ft.equals(Ut)===!1&&(n.clearColor(Vt,vt,te,ee),Ft.copy(Ut))},reset:function(){et=!1,ft=null,Ft.set(-1,0,0,0)}}}function i(){let et=!1,Ut=!1,ft=null,Ft=null,Vt=null;return{setReversed:function(vt){if(Ut!==vt){const te=t.get("EXT_clip_control");vt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Ut=vt;const ee=Vt;Vt=null,this.setClear(ee)}},getReversed:function(){return Ut},setTest:function(vt){vt?tt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(vt){ft!==vt&&!et&&(n.depthMask(vt),ft=vt)},setFunc:function(vt){if(Ut&&(vt=lg[vt]),Ft!==vt){switch(vt){case Wc:n.depthFunc(n.NEVER);break;case $c:n.depthFunc(n.ALWAYS);break;case Xc:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case qc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case Kc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ft=vt}},setLocked:function(vt){et=vt},setClear:function(vt){Vt!==vt&&(Vt=vt,Ut&&(vt=1-vt),n.clearDepth(vt))},reset:function(){et=!1,ft=null,Ft=null,Vt=null,Ut=!1}}}function s(){let et=!1,Ut=null,ft=null,Ft=null,Vt=null,vt=null,te=null,ee=null,He=null;return{setTest:function(Le){et||(Le?tt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(Le){Ut!==Le&&!et&&(n.stencilMask(Le),Ut=Le)},setFunc:function(Le,cn,Qe){(ft!==Le||Ft!==cn||Vt!==Qe)&&(n.stencilFunc(Le,cn,Qe),ft=Le,Ft=cn,Vt=Qe)},setOp:function(Le,cn,Qe){(vt!==Le||te!==cn||ee!==Qe)&&(n.stencilOp(Le,cn,Qe),vt=Le,te=cn,ee=Qe)},setLocked:function(Le){et=Le},setClear:function(Le){He!==Le&&(n.clearStencil(Le),He=Le)},reset:function(){et=!1,Ut=null,ft=null,Ft=null,Vt=null,vt=null,te=null,ee=null,He=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,u=new WeakMap;let c={},h={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,b=null,R=null,M=null,C=null,P=null,z=null,E=new Wt(0,0,0),y=0,S=!1,B=null,k=null,V=null,W=null,N=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let T=!1,O=0;const w=n.getParameter(n.VERSION);w.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(w)[1]),T=O>=1):w.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),T=O>=2);let I=null,L={};const j=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),ht=new Je().fromArray(j),Mt=new Je().fromArray(at);function Dt(et,Ut,ft,Ft){const Vt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(et,vt),n.texParameteri(et,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(et,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<ft;te++)et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?n.texImage3D(Ut,0,n.RGBA,1,1,Ft,0,n.RGBA,n.UNSIGNED_BYTE,Vt):n.texImage2D(Ut+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Vt);return vt}const J={};J[n.TEXTURE_2D]=Dt(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),r.setFunc(Er),ae(!1),Pe(eh),tt(n.CULL_FACE),he(Bi);function tt(et){c[et]!==!0&&(n.enable(et),c[et]=!0)}function Et(et){c[et]!==!1&&(n.disable(et),c[et]=!1)}function $t(et,Ut){return d[et]!==Ut?(n.bindFramebuffer(et,Ut),d[et]=Ut,et===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ut),et===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Ct(et,Ut){let ft=m,Ft=!1;if(et){ft=f.get(Ut),ft===void 0&&(ft=[],f.set(Ut,ft));const Vt=et.textures;if(ft.length!==Vt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,te=Vt.length;vt<te;vt++)ft[vt]=n.COLOR_ATTACHMENT0+vt;ft.length=Vt.length,Ft=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,Ft=!0);Ft&&n.drawBuffers(ft)}function ue(et){return _!==et?(n.useProgram(et),_=et,!0):!1}const pe={[Co]:n.FUNC_ADD,[Pm]:n.FUNC_SUBTRACT,[Lm]:n.FUNC_REVERSE_SUBTRACT};pe[Dm]=n.MIN,pe[Im]=n.MAX;const oe={[Um]:n.ZERO,[Nm]:n.ONE,[Om]:n.SRC_COLOR,[bp]:n.SRC_ALPHA,[Gm]:n.SRC_ALPHA_SATURATE,[zm]:n.DST_COLOR,[km]:n.DST_ALPHA,[Fm]:n.ONE_MINUS_SRC_COLOR,[Sp]:n.ONE_MINUS_SRC_ALPHA,[Hm]:n.ONE_MINUS_DST_COLOR,[Bm]:n.ONE_MINUS_DST_ALPHA,[Vm]:n.CONSTANT_COLOR,[Wm]:n.ONE_MINUS_CONSTANT_COLOR,[$m]:n.CONSTANT_ALPHA,[Xm]:n.ONE_MINUS_CONSTANT_ALPHA};function he(et,Ut,ft,Ft,Vt,vt,te,ee,He,Le){if(et===Bi){p===!0&&(Et(n.BLEND),p=!1);return}if(p===!1&&(tt(n.BLEND),p=!0),et!==Rm){if(et!==g||Le!==S){if((b!==Co||C!==Co)&&(n.blendEquation(n.FUNC_ADD),b=Co,C=Co),Le)switch(et){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ja:n.blendFunc(n.ONE,n.ONE);break;case nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",et);break}else switch(et){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ja:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nh:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",et);break}R=null,M=null,P=null,z=null,E.set(0,0,0),y=0,g=et,S=Le}return}Vt=Vt||Ut,vt=vt||ft,te=te||Ft,(Ut!==b||Vt!==C)&&(n.blendEquationSeparate(pe[Ut],pe[Vt]),b=Ut,C=Vt),(ft!==R||Ft!==M||vt!==P||te!==z)&&(n.blendFuncSeparate(oe[ft],oe[Ft],oe[vt],oe[te]),R=ft,M=Ft,P=vt,z=te),(ee.equals(E)===!1||He!==y)&&(n.blendColor(ee.r,ee.g,ee.b,He),E.copy(ee),y=He),g=et,S=!1}function be(et,Ut){et.side===ri?Et(n.CULL_FACE):tt(n.CULL_FACE);let ft=et.side===Kn;Ut&&(ft=!ft),ae(ft),et.blending===vr&&et.transparent===!1?he(Bi):he(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),r.setFunc(et.depthFunc),r.setTest(et.depthTest),r.setMask(et.depthWrite),o.setMask(et.colorWrite);const Ft=et.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),rn(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(et){B!==et&&(et?n.frontFace(n.CW):n.frontFace(n.CCW),B=et)}function Pe(et){et!==Tm?(tt(n.CULL_FACE),et!==k&&(et===eh?n.cullFace(n.BACK):et===Am?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),k=et}function $e(et){et!==V&&(T&&n.lineWidth(et),V=et)}function rn(et,Ut,ft){et?(tt(n.POLYGON_OFFSET_FILL),(W!==Ut||N!==ft)&&(W=Ut,N=ft,r.getReversed()&&(Ut=-Ut),n.polygonOffset(Ut,ft))):Et(n.POLYGON_OFFSET_FILL)}function we(et){et?tt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function je(et){et===void 0&&(et=n.TEXTURE0+H-1),I!==et&&(n.activeTexture(et),I=et)}function nt(et,Ut,ft){ft===void 0&&(I===null?ft=n.TEXTURE0+H-1:ft=I);let Ft=L[ft];Ft===void 0&&(Ft={type:void 0,texture:void 0},L[ft]=Ft),(Ft.type!==et||Ft.texture!==Ut)&&(I!==ft&&(n.activeTexture(ft),I=ft),n.bindTexture(et,Ut||J[et]),Ft.type=et,Ft.texture=Ut)}function ze(){const et=L[I];et!==void 0&&et.type!==void 0&&(n.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function Ue(){try{n.compressedTexImage2D(...arguments)}catch(et){Ge("WebGLState:",et)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(et){Ge("WebGLState:",et)}}function A(){try{n.texSubImage2D(...arguments)}catch(et){Ge("WebGLState:",et)}}function rt(){try{n.texSubImage3D(...arguments)}catch(et){Ge("WebGLState:",et)}}function ut(){try{n.compressedTexSubImage2D(...arguments)}catch(et){Ge("WebGLState:",et)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(et){Ge("WebGLState:",et)}}function St(){try{n.texStorage2D(...arguments)}catch(et){Ge("WebGLState:",et)}}function Lt(){try{n.texStorage3D(...arguments)}catch(et){Ge("WebGLState:",et)}}function pt(){try{n.texImage2D(...arguments)}catch(et){Ge("WebGLState:",et)}}function gt(){try{n.texImage3D(...arguments)}catch(et){Ge("WebGLState:",et)}}function Bt(et){return h[et]!==void 0?h[et]:n.getParameter(et)}function Zt(et,Ut){h[et]!==Ut&&(n.pixelStorei(et,Ut),h[et]=Ut)}function zt(et){ht.equals(et)===!1&&(n.scissor(et.x,et.y,et.z,et.w),ht.copy(et))}function Pt(et){Mt.equals(et)===!1&&(n.viewport(et.x,et.y,et.z,et.w),Mt.copy(et))}function ne(et,Ut){let ft=u.get(Ut);ft===void 0&&(ft=new WeakMap,u.set(Ut,ft));let Ft=ft.get(et);Ft===void 0&&(Ft=n.getUniformBlockIndex(Ut,et.name),ft.set(et,Ft))}function ie(et,Ut){const Ft=u.get(Ut).get(et);l.get(Ut)!==Ft&&(n.uniformBlockBinding(Ut,Ft,et.__bindingPointIndex),l.set(Ut,Ft))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},I=null,L={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,b=null,R=null,M=null,C=null,P=null,z=null,E=new Wt(0,0,0),y=0,S=!1,B=null,k=null,V=null,W=null,N=null,ht.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:tt,disable:Et,bindFramebuffer:$t,drawBuffers:Ct,useProgram:ue,setBlending:he,setMaterial:be,setFlipSided:ae,setCullFace:Pe,setLineWidth:$e,setPolygonOffset:rn,setScissorTest:we,activeTexture:je,bindTexture:nt,unbindTexture:ze,compressedTexImage2D:Ue,compressedTexImage3D:$,texImage2D:pt,texImage3D:gt,pixelStorei:Zt,getParameter:Bt,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:St,texStorage3D:Lt,texSubImage2D:A,texSubImage3D:rt,compressedTexSubImage2D:ut,compressedTexSubImage3D:mt,scissor:zt,viewport:Pt,reset:fe}}function aM(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new se,c=new WeakMap,h=new Set;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _($,A){return m?new OffscreenCanvas($,A):Pr("canvas")}function p($,A,rt){let ut=1;const mt=Ue($);if((mt.width>rt||mt.height>rt)&&(ut=rt/Math.max(mt.width,mt.height)),ut<1)if(typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&$ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&$ instanceof ImageBitmap||typeof VideoFrame<"u"&&$ instanceof VideoFrame){const St=Math.floor(ut*mt.width),Lt=Math.floor(ut*mt.height);d===void 0&&(d=_(St,Lt));const pt=A?_(St,Lt):d;return pt.width=St,pt.height=Lt,pt.getContext("2d").drawImage($,0,0,St,Lt),ve("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+St+"x"+Lt+")."),pt}else return"data"in $&&ve("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),$;return $}function g($){return $.generateMipmaps}function b($){n.generateMipmap($)}function R($){return $.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:$.isWebGL3DRenderTarget?n.TEXTURE_3D:$.isWebGLArrayRenderTarget||$.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M($,A,rt,ut,mt,St=!1){if($!==null){if(n[$]!==void 0)return n[$];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+$+"'")}let Lt;ut&&(Lt=t.get("EXT_texture_norm16"),Lt||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=A;if(A===n.RED&&(rt===n.FLOAT&&(pt=n.R32F),rt===n.HALF_FLOAT&&(pt=n.R16F),rt===n.UNSIGNED_BYTE&&(pt=n.R8),rt===n.UNSIGNED_SHORT&&Lt&&(pt=Lt.R16_EXT),rt===n.SHORT&&Lt&&(pt=Lt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.R8UI),rt===n.UNSIGNED_SHORT&&(pt=n.R16UI),rt===n.UNSIGNED_INT&&(pt=n.R32UI),rt===n.BYTE&&(pt=n.R8I),rt===n.SHORT&&(pt=n.R16I),rt===n.INT&&(pt=n.R32I)),A===n.RG&&(rt===n.FLOAT&&(pt=n.RG32F),rt===n.HALF_FLOAT&&(pt=n.RG16F),rt===n.UNSIGNED_BYTE&&(pt=n.RG8),rt===n.UNSIGNED_SHORT&&Lt&&(pt=Lt.RG16_EXT),rt===n.SHORT&&Lt&&(pt=Lt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RG8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RG16UI),rt===n.UNSIGNED_INT&&(pt=n.RG32UI),rt===n.BYTE&&(pt=n.RG8I),rt===n.SHORT&&(pt=n.RG16I),rt===n.INT&&(pt=n.RG32I)),A===n.RGB_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),rt===n.UNSIGNED_INT&&(pt=n.RGB32UI),rt===n.BYTE&&(pt=n.RGB8I),rt===n.SHORT&&(pt=n.RGB16I),rt===n.INT&&(pt=n.RGB32I)),A===n.RGBA_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),rt===n.UNSIGNED_INT&&(pt=n.RGBA32UI),rt===n.BYTE&&(pt=n.RGBA8I),rt===n.SHORT&&(pt=n.RGBA16I),rt===n.INT&&(pt=n.RGBA32I)),A===n.RGB&&(rt===n.UNSIGNED_SHORT&&Lt&&(pt=Lt.RGB16_EXT),rt===n.SHORT&&Lt&&(pt=Lt.RGB16_SNORM_EXT),rt===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),rt===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),A===n.RGBA){const gt=St?nl:Be.getTransfer(mt);rt===n.FLOAT&&(pt=n.RGBA32F),rt===n.HALF_FLOAT&&(pt=n.RGBA16F),rt===n.UNSIGNED_BYTE&&(pt=gt===We?n.SRGB8_ALPHA8:n.RGBA8),rt===n.UNSIGNED_SHORT&&Lt&&(pt=Lt.RGBA16_EXT),rt===n.SHORT&&Lt&&(pt=Lt.RGBA16_SNORM_EXT),rt===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),rt===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function C($,A){let rt;return $?A===null||A===Hi||A===Cr?rt=n.DEPTH24_STENCIL8:A===Oi?rt=n.DEPTH32F_STENCIL8:A===Ar&&(rt=n.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Hi||A===Cr?rt=n.DEPTH_COMPONENT24:A===Oi?rt=n.DEPTH_COMPONENT32F:A===Ar&&(rt=n.DEPTH_COMPONENT16),rt}function P($,A){return g($)===!0||$.isFramebufferTexture&&$.minFilter!==Tn&&$.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:$.mipmaps!==void 0&&$.mipmaps.length>0?$.mipmaps.length:$.isCompressedTexture&&Array.isArray($.image)?A.mipmaps.length:1}function z($){const A=$.target;A.removeEventListener("dispose",z),y(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&h.delete(A)}function E($){const A=$.target;A.removeEventListener("dispose",E),B(A)}function y($){const A=i.get($);if(A.__webglInit===void 0)return;const rt=$.source,ut=f.get(rt);if(ut){const mt=ut[A.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&S($),Object.keys(ut).length===0&&f.delete(rt)}i.remove($)}function S($){const A=i.get($);n.deleteTexture(A.__webglTexture);const rt=$.source,ut=f.get(rt);delete ut[A.__cacheKey],r.memory.textures--}function B($){const A=i.get($);if($.depthTexture&&($.depthTexture.dispose(),i.remove($.depthTexture)),$.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(A.__webglFramebuffer[ut]))for(let mt=0;mt<A.__webglFramebuffer[ut].length;mt++)n.deleteFramebuffer(A.__webglFramebuffer[ut][mt]);else n.deleteFramebuffer(A.__webglFramebuffer[ut]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ut])}else{if(Array.isArray(A.__webglFramebuffer))for(let ut=0;ut<A.__webglFramebuffer.length;ut++)n.deleteFramebuffer(A.__webglFramebuffer[ut]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ut=0;ut<A.__webglColorRenderbuffer.length;ut++)A.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ut]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const rt=$.textures;for(let ut=0,mt=rt.length;ut<mt;ut++){const St=i.get(rt[ut]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),r.memory.textures--),i.remove(rt[ut])}i.remove($)}let k=0;function V(){k=0}function W(){return k}function N($){k=$}function H(){const $=k;return $>=s.maxTextures&&ve("WebGLTextures: Trying to use "+($+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,$}function T($){const A=[];return A.push($.wrapS),A.push($.wrapT),A.push($.wrapR||0),A.push($.magFilter),A.push($.minFilter),A.push($.anisotropy),A.push($.internalFormat),A.push($.format),A.push($.type),A.push($.generateMipmaps),A.push($.premultiplyAlpha),A.push($.flipY),A.push($.unpackAlignment),A.push($.colorSpace),A.join()}function O($,A){const rt=i.get($);if($.isVideoTexture&&nt($),$.isRenderTargetTexture===!1&&$.isExternalTexture!==!0&&$.version>0&&rt.__version!==$.version){const ut=$.image;if(ut===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(rt,$,A);return}}else $.isExternalTexture&&(rt.__webglTexture=$.sourceTexture?$.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture,n.TEXTURE0+A)}function w($,A){const rt=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&rt.__version!==$.version){Et(rt,$,A);return}else $.isExternalTexture&&(rt.__webglTexture=$.sourceTexture?$.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,rt.__webglTexture,n.TEXTURE0+A)}function I($,A){const rt=i.get($);if($.isRenderTargetTexture===!1&&$.version>0&&rt.__version!==$.version){Et(rt,$,A);return}e.bindTexture(n.TEXTURE_3D,rt.__webglTexture,n.TEXTURE0+A)}function L($,A){const rt=i.get($);if($.isCubeDepthTexture!==!0&&$.version>0&&rt.__version!==$.version){$t(rt,$,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture,n.TEXTURE0+A)}const j={[Tr]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},at={[Tn]:n.NEAREST,[Km]:n.NEAREST_MIPMAP_NEAREST,[qr]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Ol]:n.LINEAR_MIPMAP_NEAREST,[Bs]:n.LINEAR_MIPMAP_LINEAR},ht={[Qm]:n.NEVER,[sg]:n.ALWAYS,[tg]:n.LESS,[vd]:n.LEQUAL,[eg]:n.EQUAL,[_d]:n.GEQUAL,[ng]:n.GREATER,[ig]:n.NOTEQUAL};function Mt($,A){if(A.type===Oi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Mn||A.magFilter===Ol||A.magFilter===qr||A.magFilter===Bs||A.minFilter===Mn||A.minFilter===Ol||A.minFilter===qr||A.minFilter===Bs)&&ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri($,n.TEXTURE_WRAP_S,j[A.wrapS]),n.texParameteri($,n.TEXTURE_WRAP_T,j[A.wrapT]),($===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY)&&n.texParameteri($,n.TEXTURE_WRAP_R,j[A.wrapR]),n.texParameteri($,n.TEXTURE_MAG_FILTER,at[A.magFilter]),n.texParameteri($,n.TEXTURE_MIN_FILTER,at[A.minFilter]),A.compareFunction&&(n.texParameteri($,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri($,n.TEXTURE_COMPARE_FUNC,ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Tn||A.minFilter!==qr&&A.minFilter!==Bs||A.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf($,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Dt($,A){let rt=!1;$.__webglInit===void 0&&($.__webglInit=!0,A.addEventListener("dispose",z));const ut=A.source;let mt=f.get(ut);mt===void 0&&(mt={},f.set(ut,mt));const St=T(A);if(St!==$.__cacheKey){mt[St]===void 0&&(mt[St]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,rt=!0),mt[St].usedTimes++;const Lt=mt[$.__cacheKey];Lt!==void 0&&(mt[$.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(A)),$.__cacheKey=St,$.__webglTexture=mt[St].texture}return rt}function J($,A,rt){return Math.floor(Math.floor($/rt)/A)}function tt($,A,rt,ut){const St=$.updateRanges;if(St.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,rt,ut,A.data);else{St.sort((Zt,zt)=>Zt.start-zt.start);let Lt=0;for(let Zt=1;Zt<St.length;Zt++){const zt=St[Lt],Pt=St[Zt],ne=zt.start+zt.count,ie=J(Pt.start,A.width,4),fe=J(zt.start,A.width,4);Pt.start<=ne+1&&ie===fe&&J(Pt.start+Pt.count-1,A.width,4)===ie?zt.count=Math.max(zt.count,Pt.start+Pt.count-zt.start):(++Lt,St[Lt]=Pt)}St.length=Lt+1;const pt=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),Bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Zt=0,zt=St.length;Zt<zt;Zt++){const Pt=St[Zt],ne=Math.floor(Pt.start/4),ie=Math.ceil(Pt.count/4),fe=ne%A.width,et=Math.floor(ne/A.width),Ut=ie,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),e.pixelStorei(n.UNPACK_SKIP_ROWS,et),e.texSubImage2D(n.TEXTURE_2D,0,fe,et,Ut,ft,rt,ut,A.data)}$.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Bt)}}function Et($,A,rt){let ut=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ut=n.TEXTURE_3D);const mt=Dt($,A),St=A.source;e.bindTexture(ut,$.__webglTexture,n.TEXTURE0+rt);const Lt=i.get(St);if(St.version!==Lt.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+rt),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const ft=Be.getPrimaries(Be.workingColorSpace),Ft=A.colorSpace===ys?null:Be.getPrimaries(A.colorSpace),Vt=A.colorSpace===ys||ft===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let gt=p(A.image,!1,s.maxTextureSize);gt=ze(A,gt);const Bt=o.convert(A.format,A.colorSpace),Zt=o.convert(A.type);let zt=M(A.internalFormat,Bt,Zt,A.normalized,A.colorSpace,A.isVideoTexture);Mt(ut,A);let Pt;const ne=A.mipmaps,ie=A.isVideoTexture!==!0,fe=Lt.__version===void 0||mt===!0,et=St.dataReady,Ut=P(A,gt);if(A.isDepthTexture)zt=C(A.format===zs,A.type),fe&&(ie?e.texStorage2D(n.TEXTURE_2D,1,zt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,zt,gt.width,gt.height,0,Bt,Zt,null));else if(A.isDataTexture)if(ne.length>0){ie&&fe&&e.texStorage2D(n.TEXTURE_2D,Ut,zt,ne[0].width,ne[0].height);for(let ft=0,Ft=ne.length;ft<Ft;ft++)Pt=ne[ft],ie?et&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Pt.width,Pt.height,Bt,Zt,Pt.data):e.texImage2D(n.TEXTURE_2D,ft,zt,Pt.width,Pt.height,0,Bt,Zt,Pt.data);A.generateMipmaps=!1}else ie?(fe&&e.texStorage2D(n.TEXTURE_2D,Ut,zt,gt.width,gt.height),et&&tt(A,gt,Bt,Zt)):e.texImage2D(n.TEXTURE_2D,0,zt,gt.width,gt.height,0,Bt,Zt,gt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ie&&fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,zt,ne[0].width,ne[0].height,gt.depth);for(let ft=0,Ft=ne.length;ft<Ft;ft++)if(Pt=ne[ft],A.format!==_i)if(Bt!==null)if(ie){if(et)if(A.layerUpdates.size>0){const Vt=zh(Pt.width,Pt.height,A.format,A.type);for(const vt of A.layerUpdates){const te=Pt.data.subarray(vt*Vt/Pt.data.BYTES_PER_ELEMENT,(vt+1)*Vt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,vt,Pt.width,Pt.height,1,Bt,te)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Pt.width,Pt.height,gt.depth,Bt,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,zt,Pt.width,Pt.height,gt.depth,0,Pt.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Pt.width,Pt.height,gt.depth,Bt,Zt,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,zt,Pt.width,Pt.height,gt.depth,0,Bt,Zt,Pt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ie&&fe&&e.texStorage2D(n.TEXTURE_2D,Ut,zt,ne[0].width,ne[0].height);for(let ft=0,Ft=ne.length;ft<Ft;ft++)Pt=ne[ft],A.format!==_i?Bt!==null?ie?et&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Pt.width,Pt.height,Bt,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,zt,Pt.width,Pt.height,0,Pt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?et&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Pt.width,Pt.height,Bt,Zt,Pt.data):e.texImage2D(n.TEXTURE_2D,ft,zt,Pt.width,Pt.height,0,Bt,Zt,Pt.data)}else if(A.isDataArrayTexture)if(ie){if(fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,zt,gt.width,gt.height,gt.depth),et)if(A.layerUpdates.size>0){const ft=zh(gt.width,gt.height,A.format,A.type);for(const Ft of A.layerUpdates){const Vt=gt.data.subarray(Ft*ft/gt.data.BYTES_PER_ELEMENT,(Ft+1)*ft/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,gt.width,gt.height,1,Bt,Zt,Vt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Bt,Zt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,zt,gt.width,gt.height,gt.depth,0,Bt,Zt,gt.data);else if(A.isData3DTexture)ie?(fe&&e.texStorage3D(n.TEXTURE_3D,Ut,zt,gt.width,gt.height,gt.depth),et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Bt,Zt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,zt,gt.width,gt.height,gt.depth,0,Bt,Zt,gt.data);else if(A.isFramebufferTexture){if(fe)if(ie)e.texStorage2D(n.TEXTURE_2D,Ut,zt,gt.width,gt.height);else{let ft=gt.width,Ft=gt.height;for(let Vt=0;Vt<Ut;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,zt,ft,Ft,0,Bt,Zt,null),ft>>=1,Ft>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),gt.parentNode!==ft){ft.appendChild(gt),h.add(A),ft.onpaint=Ft=>{const Vt=Ft.changedElements;for(const vt of h)Vt.includes(vt.image)&&(vt.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,gt);else{const Vt=n.RGBA,vt=n.RGBA,te=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Vt,vt,te,gt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ie&&fe){const ft=Ue(ne[0]);e.texStorage2D(n.TEXTURE_2D,Ut,zt,ft.width,ft.height)}for(let ft=0,Ft=ne.length;ft<Ft;ft++)Pt=ne[ft],ie?et&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Bt,Zt,Pt):e.texImage2D(n.TEXTURE_2D,ft,zt,Bt,Zt,Pt);A.generateMipmaps=!1}else if(ie){if(fe){const ft=Ue(gt);e.texStorage2D(n.TEXTURE_2D,Ut,zt,ft.width,ft.height)}et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Bt,Zt,gt)}else e.texImage2D(n.TEXTURE_2D,0,zt,Bt,Zt,gt);g(A)&&b(ut),Lt.__version=St.version,A.onUpdate&&A.onUpdate(A)}$.__version=A.version}function $t($,A,rt){if(A.image.length!==6)return;const ut=Dt($,A),mt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+rt);const St=i.get(mt);if(mt.version!==St.__version||ut===!0){e.activeTexture(n.TEXTURE0+rt);const Lt=Be.getPrimaries(Be.workingColorSpace),pt=A.colorSpace===ys?null:Be.getPrimaries(A.colorSpace),gt=A.colorSpace===ys||Lt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Bt=A.isCompressedTexture||A.image[0].isCompressedTexture,Zt=A.image[0]&&A.image[0].isDataTexture,zt=[];for(let vt=0;vt<6;vt++)!Bt&&!Zt?zt[vt]=p(A.image[vt],!0,s.maxCubemapSize):zt[vt]=Zt?A.image[vt].image:A.image[vt],zt[vt]=ze(A,zt[vt]);const Pt=zt[0],ne=o.convert(A.format,A.colorSpace),ie=o.convert(A.type),fe=M(A.internalFormat,ne,ie,A.normalized,A.colorSpace),et=A.isVideoTexture!==!0,Ut=St.__version===void 0||ut===!0,ft=mt.dataReady;let Ft=P(A,Pt);Mt(n.TEXTURE_CUBE_MAP,A);let Vt;if(Bt){et&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,fe,Pt.width,Pt.height);for(let vt=0;vt<6;vt++){Vt=zt[vt].mipmaps;for(let te=0;te<Vt.length;te++){const ee=Vt[te];A.format!==_i?ne!==null?et?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,te,0,0,ee.width,ee.height,ne,ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,te,fe,ee.width,ee.height,0,ee.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,te,0,0,ee.width,ee.height,ne,ie,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,te,fe,ee.width,ee.height,0,ne,ie,ee.data)}}}else{if(Vt=A.mipmaps,et&&Ut){Vt.length>0&&Ft++;const vt=Ue(zt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,fe,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Zt){et?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,zt[vt].width,zt[vt].height,ne,ie,zt[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,fe,zt[vt].width,zt[vt].height,0,ne,ie,zt[vt].data);for(let te=0;te<Vt.length;te++){const He=Vt[te].image[vt].image;et?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,te+1,0,0,He.width,He.height,ne,ie,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,te+1,fe,He.width,He.height,0,ne,ie,He.data)}}else{et?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ne,ie,zt[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,fe,ne,ie,zt[vt]);for(let te=0;te<Vt.length;te++){const ee=Vt[te];et?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,te+1,0,0,ne,ie,ee.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,te+1,fe,ne,ie,ee.image[vt])}}}g(A)&&b(n.TEXTURE_CUBE_MAP),St.__version=mt.version,A.onUpdate&&A.onUpdate(A)}$.__version=A.version}function Ct($,A,rt,ut,mt,St){const Lt=o.convert(rt.format,rt.colorSpace),pt=o.convert(rt.type),gt=M(rt.internalFormat,Lt,pt,rt.normalized,rt.colorSpace),Bt=i.get(A),Zt=i.get(rt);if(Zt.__renderTarget=A,!Bt.__hasExternalTextures){const zt=Math.max(1,A.width>>St),Pt=Math.max(1,A.height>>St);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,St,gt,zt,Pt,A.depth,0,Lt,pt,null):e.texImage2D(mt,St,gt,zt,Pt,0,Lt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,$),je(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,mt,Zt.__webglTexture,0,we(A)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,mt,Zt.__webglTexture,St),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ue($,A,rt){if(n.bindRenderbuffer(n.RENDERBUFFER,$),A.depthBuffer){const ut=A.depthTexture,mt=ut&&ut.isDepthTexture?ut.type:null,St=C(A.stencilBuffer,mt),Lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;je(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(A),St,A.width,A.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(A),St,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,St,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,$)}else{const ut=A.textures;for(let mt=0;mt<ut.length;mt++){const St=ut[mt],Lt=o.convert(St.format,St.colorSpace),pt=o.convert(St.type),gt=M(St.internalFormat,Lt,pt,St.normalized,St.colorSpace);je(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(A),gt,A.width,A.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(A),gt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,gt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe($,A,rt){const ut=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,$),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const mt=i.get(A.depthTexture);if(mt.__renderTarget=A,(!mt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ut){if(mt.__webglInit===void 0&&(mt.__webglInit=!0,A.depthTexture.addEventListener("dispose",z)),mt.__webglTexture===void 0){mt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,A.depthTexture);const Bt=o.convert(A.depthTexture.format),Zt=o.convert(A.depthTexture.type);let zt;A.depthTexture.format===rs?zt=n.DEPTH_COMPONENT24:A.depthTexture.format===zs&&(zt=n.DEPTH24_STENCIL8);for(let Pt=0;Pt<6;Pt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,zt,A.width,A.height,0,Bt,Zt,null)}}else O(A.depthTexture,0);const St=mt.__webglTexture,Lt=we(A),pt=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+rt:n.TEXTURE_2D,gt=A.depthTexture.format===zs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===rs)je(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,pt,St,0,Lt):n.framebufferTexture2D(n.FRAMEBUFFER,gt,pt,St,0);else if(A.depthTexture.format===zs)je(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,pt,St,0,Lt):n.framebufferTexture2D(n.FRAMEBUFFER,gt,pt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe($){const A=i.get($),rt=$.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==$.depthTexture){const ut=$.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ut){const mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ut.removeEventListener("dispose",mt)};ut.addEventListener("dispose",mt),A.__depthDisposeCallback=mt}A.__boundDepthTexture=ut}if($.depthTexture&&!A.__autoAllocateDepthBuffer)if(rt)for(let ut=0;ut<6;ut++)pe(A.__webglFramebuffer[ut],$,ut);else{const ut=$.texture.mipmaps;ut&&ut.length>0?pe(A.__webglFramebuffer[0],$,0):pe(A.__webglFramebuffer,$,0)}else if(rt){A.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ut]),A.__webglDepthbuffer[ut]===void 0)A.__webglDepthbuffer[ut]=n.createRenderbuffer(),ue(A.__webglDepthbuffer[ut],$,!1);else{const mt=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,St)}}else{const ut=$.texture.mipmaps;if(ut&&ut.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ue(A.__webglDepthbuffer,$,!1);else{const mt=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,St)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function he($,A,rt){const ut=i.get($);A!==void 0&&Ct(ut.__webglFramebuffer,$,$.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),rt!==void 0&&oe($)}function be($){const A=$.texture,rt=i.get($),ut=i.get(A);$.addEventListener("dispose",E);const mt=$.textures,St=$.isWebGLCubeRenderTarget===!0,Lt=mt.length>1;if(Lt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=A.version,r.memory.textures++),St){rt.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(A.mipmaps&&A.mipmaps.length>0){rt.__webglFramebuffer[pt]=[];for(let gt=0;gt<A.mipmaps.length;gt++)rt.__webglFramebuffer[pt][gt]=n.createFramebuffer()}else rt.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){rt.__webglFramebuffer=[];for(let pt=0;pt<A.mipmaps.length;pt++)rt.__webglFramebuffer[pt]=n.createFramebuffer()}else rt.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let pt=0,gt=mt.length;pt<gt;pt++){const Bt=i.get(mt[pt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),r.memory.textures++)}if($.samples>0&&je($)===!1){rt.__webglMultisampledFramebuffer=n.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let pt=0;pt<mt.length;pt++){const gt=mt[pt];rt.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,rt.__webglColorRenderbuffer[pt]);const Bt=o.convert(gt.format,gt.colorSpace),Zt=o.convert(gt.type),zt=M(gt.internalFormat,Bt,Zt,gt.normalized,gt.colorSpace,$.isXRRenderTarget===!0),Pt=we($);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,zt,$.width,$.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,rt.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),$.depthBuffer&&(rt.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(rt.__webglDepthRenderbuffer,$,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(St){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,A);for(let pt=0;pt<6;pt++)if(A.mipmaps&&A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)Ct(rt.__webglFramebuffer[pt][gt],$,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,gt);else Ct(rt.__webglFramebuffer[pt],$,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(A)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let pt=0,gt=mt.length;pt<gt;pt++){const Bt=mt[pt],Zt=i.get(Bt);let zt=n.TEXTURE_2D;($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(zt=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(zt,Zt.__webglTexture),Mt(zt,Bt),Ct(rt.__webglFramebuffer,$,Bt,n.COLOR_ATTACHMENT0+pt,zt,0),g(Bt)&&b(zt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if(($.isWebGL3DRenderTarget||$.isWebGLArrayRenderTarget)&&(pt=$.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,ut.__webglTexture),Mt(pt,A),A.mipmaps&&A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)Ct(rt.__webglFramebuffer[gt],$,A,n.COLOR_ATTACHMENT0,pt,gt);else Ct(rt.__webglFramebuffer,$,A,n.COLOR_ATTACHMENT0,pt,0);g(A)&&b(pt),e.unbindTexture()}$.depthBuffer&&oe($)}function ae($){const A=$.textures;for(let rt=0,ut=A.length;rt<ut;rt++){const mt=A[rt];if(g(mt)){const St=R($),Lt=i.get(mt).__webglTexture;e.bindTexture(St,Lt),b(St),e.unbindTexture()}}}const Pe=[],$e=[];function rn($){if($.samples>0){if(je($)===!1){const A=$.textures,rt=$.width,ut=$.height;let mt=n.COLOR_BUFFER_BIT;const St=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get($),pt=A.length>1;if(pt)for(let Bt=0;Bt<A.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const gt=$.texture.mipmaps;gt&&gt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Bt=0;Bt<A.length;Bt++){if($.resolveDepthBuffer&&($.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),$.stencilBuffer&&$.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Bt]);const Zt=i.get(A[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,rt,ut,0,0,rt,ut,mt,n.NEAREST),l===!0&&(Pe.length=0,$e.length=0,Pe.push(n.COLOR_ATTACHMENT0+Bt),$.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&(Pe.push(St),$e.push(St),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$e)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Bt=0;Bt<A.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Bt]);const Zt=i.get(A[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if($.depthBuffer&&$.storeMultisampledDepthBuffer===!1&&l){const A=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function we($){return Math.min(s.maxSamples,$.samples)}function je($){const A=i.get($);return $.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function nt($){const A=r.render.frame;c.get($)!==A&&(c.set($,A),$.update())}function ze($,A){const rt=$.colorSpace,ut=$.format,mt=$.type;return $.isCompressedTexture===!0||$.isVideoTexture===!0||rt!==el&&rt!==ys&&(Be.getTransfer(rt)===We?(ut!==_i||mt!==ti)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",rt)),A}function Ue($){return typeof HTMLImageElement<"u"&&$ instanceof HTMLImageElement?(u.width=$.naturalWidth||$.width,u.height=$.naturalHeight||$.height):typeof VideoFrame<"u"&&$ instanceof VideoFrame?(u.width=$.displayWidth,u.height=$.displayHeight):(u.width=$.width,u.height=$.height),u}this.allocateTextureUnit=H,this.resetTextureUnits=V,this.getTextureUnits=W,this.setTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=w,this.setTexture3D=I,this.setTextureCube=L,this.rebindTextures=he,this.setupRenderTarget=be,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=je,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function lM(n,t){function e(i,s=ys){let o;const r=Be.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===hd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tp)return n.BYTE;if(i===Ap)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===dd)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Oi)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===Pp)return n.ALPHA;if(i===Lp)return n.RGB;if(i===_i)return n.RGBA;if(i===rs)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===Dp)return n.RED;if(i===pd)return n.RED_INTEGER;if(i===Ws)return n.RG;if(i===md)return n.RG_INTEGER;if(i===gd)return n.RGBA_INTEGER;if(i===Ga||i===Va||i===Wa||i===$a)if(r===We)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ga)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ga)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jc||i===Qc||i===tu||i===eu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===jc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nu||i===iu||i===su||i===ou||i===ru||i===Qa||i===au)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===nu||i===iu)return r===We?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===su)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===ou)return o.COMPRESSED_R11_EAC;if(i===ru)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Qa)return o.COMPRESSED_RG11_EAC;if(i===au)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lu||i===cu||i===uu||i===du||i===hu||i===fu||i===pu||i===mu||i===gu||i===vu||i===_u||i===xu||i===yu||i===Mu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===lu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===du)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_u)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mu)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bu||i===Su||i===wu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===bu)return r===We?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Su)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eu||i===Tu||i===tl||i===Au)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Eu)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Tu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Au)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const cM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uM=`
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

}`;class dM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Wp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new mn({vertexShader:cM,fragmentShader:uM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hM extends Ys{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",p=new dM,g={},b=e.getContextAttributes();let R=null,M=null;const C=[],P=[],z=new se;let E=null,y=null;const S=new qn;S.viewport=new Je;const B=new qn;B.viewport=new Je;const k=[S,B],V=new pv;let W=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=C[J];return tt===void 0&&(tt=new Vl,C[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=C[J];return tt===void 0&&(tt=new Vl,C[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=C[J];return tt===void 0&&(tt=new Vl,C[J]=tt),tt.getHandSpace()};function H(J){const tt=P.indexOf(J.inputSource);if(tt===-1)return;const Et=C[tt];Et!==void 0&&(Et.update(J.inputSource,J.frame,u||r),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function T(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",O);for(let J=0;J<C.length;J++){const tt=P[J];tt!==null&&(P[J]=null,C[J].disconnect(tt))}W=null,N=null,p.reset();for(const J in g)delete g[J];if(t.setRenderTarget(R),f=null,d=null,h=null,s=null,M=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(z.width,z.height,!1),y!==null){const J=y.camera;J.fov=y.fov,J.zoom=y.zoom,J.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",T),s.addEventListener("inputsourceschange",O),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(z),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,$t=null,Ct=null;b.depth&&(Ct=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?zs:rs,$t=b.stencil?Cr:Hi);const ue={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Cn(d.textureWidth,d.textureHeight,{format:_i,type:ti,depthTexture:new Dr(d.textureWidth,d.textureHeight,$t,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Cn(f.framebufferWidth,f.framebufferHeight,{format:_i,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(J){for(let tt=0;tt<J.removed.length;tt++){const Et=J.removed[tt],$t=P.indexOf(Et);$t>=0&&(P[$t]=null,C[$t].disconnect(Et))}for(let tt=0;tt<J.added.length;tt++){const Et=J.added[tt];let $t=P.indexOf(Et);if($t===-1){for(let ue=0;ue<C.length;ue++)if(ue>=P.length){P.push(Et),$t=ue;break}else if(P[ue]===null){P[ue]=Et,$t=ue;break}if($t===-1)break}const Ct=C[$t];Ct&&Ct.connect(Et)}}const w=new K,I=new K;function L(J,tt,Et){w.setFromMatrixPosition(tt.matrixWorld),I.setFromMatrixPosition(Et.matrixWorld);const $t=w.distanceTo(I),Ct=tt.projectionMatrix.elements,ue=Et.projectionMatrix.elements,pe=Ct[14]/(Ct[10]-1),oe=Ct[14]/(Ct[10]+1),he=(Ct[9]+1)/Ct[5],be=(Ct[9]-1)/Ct[5],ae=(Ct[8]-1)/Ct[0],Pe=(ue[8]+1)/ue[0],$e=pe*ae,rn=pe*Pe,we=$t/(-ae+Pe),je=we*-ae;if(tt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(je),J.translateZ(we),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ct[10]===-1)J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const nt=pe+we,ze=oe+we,Ue=$e-je,$=rn+($t-je),A=he*oe/ze*nt,rt=be*oe/ze*nt;J.projectionMatrix.makePerspective(Ue,$,A,rt,nt,ze),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function j(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let tt=J.near,Et=J.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(Et=p.depthFar)),V.near=B.near=S.near=tt,V.far=B.far=S.far=Et,(W!==V.near||N!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),W=V.near,N=V.far),V.layers.mask=J.layers.mask|6,S.layers.mask=V.layers.mask&-5,B.layers.mask=V.layers.mask&-3;const $t=J.parent,Ct=V.cameras;j(V,$t);for(let ue=0;ue<Ct.length;ue++)j(Ct[ue],$t);Ct.length===2?L(V,S,B):V.projectionMatrix.copy(S.projectionMatrix),y===null&&J.isPerspectiveCamera&&(y={camera:J,fov:J.fov,zoom:J.zoom}),at(J,V,$t)};function at(J,tt,Et){Et===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=No*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(J){return g[J]};let ht=null;function Mt(J,tt){if(c=tt.getViewerPose(u||r),m=tt,c!==null){const Et=c.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let $t=!1;Et.length!==V.cameras.length&&(V.cameras.length=0,$t=!0);for(let oe=0;oe<Et.length;oe++){const he=Et[oe];let be=null;if(f!==null)be=f.getViewport(he);else{const Pe=h.getViewSubImage(d,he);be=Pe.viewport,oe===0&&(t.setRenderTargetTextures(M,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(M))}let ae=k[oe];ae===void 0&&(ae=new qn,ae.layers.enable(oe),ae.viewport=new Je,k[oe]=ae),ae.matrix.fromArray(he.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(he.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(be.x,be.y,be.width,be.height),oe===0&&(V.matrix.copy(ae.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),$t===!0&&V.cameras.push(ae)}const Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const oe=h.getDepthInformation(Et[0]);oe&&oe.isValid&&oe.texture&&p.init(oe,s.renderState)}if(Ct&&Ct.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let oe=0;oe<Et.length;oe++){const he=Et[oe].camera;if(he){let be=g[he];be||(be=new Wp,g[he]=be);const ae=h.getCameraImage(he);be.sourceTexture=ae}}}}for(let Et=0;Et<C.length;Et++){const $t=P[Et],Ct=C[Et];$t!==null&&Ct!==void 0&&Ct.update($t,tt,u||r)}ht&&ht(J,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}const Dt=new Zp;Dt.setAnimationLoop(Mt),this.setAnimationLoop=function(J){ht=J},this.dispose=function(){}}}const fM=new Ke,i0=new Me;i0.set(-1,0,0,0,1,0,0,0,1);function pM(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,$p(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,b,R,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(p,g):g.isMeshLambertMaterial?(o(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(p,g),h(p,g)):g.isMeshPhongMaterial?(o(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(o(p,g),m(p,g)):g.isMeshDepthMaterial?o(p,g):g.isMeshDistanceMaterial?(o(p,g),_(p,g)):g.isMeshNormalMaterial?o(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,b,R):g.isSpriteMaterial?u(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Kn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Kn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const b=t.get(g),R=b.envMap,M=b.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(fM.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(i0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,b,R){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=R*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,b){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Kn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const b=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,C){const P=C.program;i.uniformBlockBinding(M,P)}function u(M,C){let P=s[M.id];P===void 0&&(p(M),P=c(M),s[M.id]=P,M.addEventListener("dispose",b));const z=C.program;i.updateUBOMapping(M,z);const E=t.render.frame;o[M.id]!==E&&(d(M),o[M.id]=E)}function c(M){const C=h();M.__bindingPointIndex=C;const P=n.createBuffer(),z=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,z,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,P),P}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return Ge("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const C=s[M.id],P=M.uniforms,z=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let E=0,y=P.length;E<y;E++){const S=P[E];if(Array.isArray(S))for(let B=0,k=S.length;B<k;B++)f(S[B],E,B,z);else f(S,E,0,z)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,C,P,z){if(_(M,C,P,z)===!0){const E=M.__offset,y=M.value;if(Array.isArray(y)){let S=0;for(let B=0;B<y.length;B++){const k=y[B],V=g(k);m(k,M.__data,S),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(S+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function m(M,C,P){typeof M=="number"||typeof M=="boolean"?C[0]=M:M.isMatrix3?(C[0]=M.elements[0],C[1]=M.elements[1],C[2]=M.elements[2],C[3]=0,C[4]=M.elements[3],C[5]=M.elements[4],C[6]=M.elements[5],C[7]=0,C[8]=M.elements[6],C[9]=M.elements[7],C[10]=M.elements[8],C[11]=0):ArrayBuffer.isView(M)?C.set(new M.constructor(M.buffer,M.byteOffset,C.length)):M.toArray(C,P)}function _(M,C,P,z){const E=M.value,y=C+"_"+P;if(z[y]===void 0)return typeof E=="number"||typeof E=="boolean"?z[y]=E:ArrayBuffer.isView(E)?z[y]=E.slice():z[y]=E.clone(),!0;{const S=z[y];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return z[y]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(S.equals(E)===!1)return S.copy(E),!0}}return!1}function p(M){const C=M.uniforms;let P=0;const z=16;for(let y=0,S=C.length;y<S;y++){const B=Array.isArray(C[y])?C[y]:[C[y]];for(let k=0,V=B.length;k<V;k++){const W=B[k],N=Array.isArray(W.value)?W.value:[W.value];for(let H=0,T=N.length;H<T;H++){const O=N[H],w=g(O),I=P%z,L=I%w.boundary,j=I+L;P+=L,j!==0&&z-j<w.storage&&(P+=z-j),W.__data=new Float32Array(w.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=P,P+=w.storage}}}const E=P%z;return E>0&&(P+=z-E),M.__size=P,M.__cache={},this}function g(M){const C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=48,C.storage=48):M.isMatrix4?(C.boundary=64,C.storage=64):M.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(C.boundary=16,C.storage=M.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",M),C}function b(M){const C=M.target;C.removeEventListener("dispose",b);const P=r.indexOf(C.__bindingPointIndex);r.splice(P,1),n.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function R(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:u,dispose:R}}const gM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ri=null;function vM(){return Ri===null&&(Ri=new Xg(gM,16,16,Ws,On),Ri.name="DFG_LUT",Ri.minFilter=Mn,Ri.magFilter=Mn,Ri.wrapS=es,Ri.wrapT=es,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}class _M{constructor(t={}){const{canvas:e=rg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ti}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const _=f,p=new Set([gd,md,pd]),g=new Set([ti,Hi,Ar,Cr,hd,fd]),b=new Uint32Array(4),R=new Int32Array(4),M=new K;let C=null,P=null;const z=[],E=[];let y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let B=!1,k=null,V=null,W=null,N=null;this._outputColorSpace=hn;let H=0,T=0,O=null,w=-1,I=null;const L=new Je,j=new Je;let at=null;const ht=new Wt(0);let Mt=0,Dt=e.width,J=e.height,tt=1,Et=null,$t=null;const Ct=new Je(0,0,Dt,J),ue=new Je(0,0,Dt,J);let pe=!1;const oe=new bd;let he=!1,be=!1;const ae=new Ke,Pe=new K,$e=new Je,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let we=!1;function je(){return O===null?tt:1}let nt=i;function ze(x,U){return e.getContext(x,U)}let Ue,$,A,rt,ut,mt,St,Lt,pt,gt,Bt,Zt,zt,Pt,ne,ie,fe,et,Ut,ft,Ft,Vt,vt;try{const x={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sd}`),e.addEventListener("webglcontextlost",He,!1),e.addEventListener("webglcontextrestored",Le,!1),e.addEventListener("webglcontextcreationerror",cn,!1),nt===null){const U="webgl2";if(nt=ze(U,x),nt===null)throw ze(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(x){throw e.removeEventListener("webglcontextlost",He,!1),e.removeEventListener("webglcontextrestored",Le,!1),e.removeEventListener("webglcontextcreationerror",cn,!1),Ge("WebGLRenderer: "+x.message),x}function te(){Ue=new vx(nt),Ue.init(),Ft=new lM(nt,Ue),$=new ax(nt,Ue,t,Ft),A=new rM(nt,Ue),$.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),V=nt.createFramebuffer(),W=nt.createFramebuffer(),N=nt.createFramebuffer(),rt=new yx(nt),ut=new Xy,mt=new aM(nt,Ue,A,ut,$,Ft,rt),St=new gx(S),Lt=new bv(nt),Vt=new ox(nt,Lt),pt=new _x(nt,Lt,rt,Vt),gt=new bx(nt,pt,Lt,Vt,rt),et=new Mx(nt,$,mt),ne=new lx(ut),Bt=new $y(S,St,Ue,$,Vt,ne),Zt=new pM(S,ut),zt=new Yy,Pt=new tM(Ue),fe=new sx(S,St,A,gt,m,l),ie=new oM(S,gt,$),vt=new mM(nt,rt,$,A),Ut=new rx(nt,Ue,rt),ft=new xx(nt,Ue,rt),rt.programs=Bt.programs,S.capabilities=$,S.extensions=Ue,S.properties=ut,S.renderLists=zt,S.shadowMap=ie,S.state=A,S.info=rt}_!==ti&&(y=new wx(_,e.width,e.height,a,s,o));const ee=new hM(S,nt);this.xr=ee,this.getContext=function(){return nt},this.getContextAttributes=function(){return nt.getContextAttributes()},this.forceContextLoss=function(){const x=Ue.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Ue.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(x){x!==void 0&&(tt=x,this.setSize(Dt,J,!1))},this.getSize=function(x){return x.set(Dt,J)},this.setSize=function(x,U,X=!0){if(ee.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=x,J=U,e.width=Math.floor(x*tt),e.height=Math.floor(U*tt),X===!0&&(e.style.width=x+"px",e.style.height=U+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set(Dt*tt,J*tt).floor()},this.setDrawingBufferSize=function(x,U,X){Dt=x,J=U,tt=X,e.width=Math.floor(x*X),e.height=Math.floor(U*X),this.setViewport(0,0,x,U)},this.setEffects=function(x){if(_===ti){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let U=0;U<x.length;U++)if(x[U].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(L)},this.getViewport=function(x){return x.copy(Ct)},this.setViewport=function(x,U,X,q){x.isVector4?Ct.set(x.x,x.y,x.z,x.w):Ct.set(x,U,X,q),A.viewport(L.copy(Ct).multiplyScalar(tt).round())},this.getScissor=function(x){return x.copy(ue)},this.setScissor=function(x,U,X,q){x.isVector4?ue.set(x.x,x.y,x.z,x.w):ue.set(x,U,X,q),A.scissor(j.copy(ue).multiplyScalar(tt).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(x){A.setScissorTest(pe=x)},this.setOpaqueSort=function(x){Et=x},this.setTransparentSort=function(x){$t=x},this.getClearColor=function(x){return x.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(x=!0,U=!0,X=!0){let q=0;if(x){let Y=!1;if(O!==null){const ot=O.texture.format;Y=p.has(ot)}if(Y){const ot=O.texture.type,ct=g.has(ot),lt=fe.getClearColor(),_t=fe.getClearAlpha(),xt=lt.r,At=lt.g,Nt=lt.b;ct?(b[0]=xt,b[1]=At,b[2]=Nt,b[3]=_t,nt.clearBufferuiv(nt.COLOR,0,b)):(R[0]=xt,R[1]=At,R[2]=Nt,R[3]=_t,nt.clearBufferiv(nt.COLOR,0,R))}else q|=nt.COLOR_BUFFER_BIT}U&&(q|=nt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(q|=nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&nt.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),k=x},this.dispose=function(){e.removeEventListener("webglcontextlost",He,!1),e.removeEventListener("webglcontextrestored",Le,!1),e.removeEventListener("webglcontextcreationerror",cn,!1),fe.dispose(),zt.dispose(),Pt.dispose(),ut.dispose(),St.dispose(),gt.dispose(),Vt.dispose(),vt.dispose(),Bt.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Js),ee.removeEventListener("sessionend",Wn),$n.stop()};function He(x){x.preventDefault(),sl("WebGLRenderer: Context Lost."),B=!0}function Le(){sl("WebGLRenderer: Context Restored."),B=!1;const x=rt.autoReset,U=ie.enabled,X=ie.autoUpdate,q=ie.needsUpdate,Y=ie.type;te(),rt.autoReset=x,ie.enabled=U,ie.autoUpdate=X,ie.needsUpdate=q,ie.type=Y}function cn(x){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Qe(x){const U=x.target;U.removeEventListener("dispose",Qe),bi(U)}function bi(x){Vn(x),ut.remove(x)}function Vn(x){const U=ut.get(x).programs;U!==void 0&&(U.forEach(function(X){Bt.releaseProgram(X)}),x.isShaderMaterial&&Bt.releaseShaderCache(x))}this.renderBufferDirect=function(x,U,X,q,Y,ot){U===null&&(U=rn);const ct=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,lt=Qs(x,U,X,q,Y);A.setMaterial(q,ct);let _t=X.index,xt=1;if(q.wireframe===!0){if(_t=pt.getWireframeAttribute(X),_t===void 0)return;xt=2}const At=X.drawRange,Nt=X.attributes.position;let Tt=At.start*xt,le=(At.start+At.count)*xt;ot!==null&&(Tt=Math.max(Tt,ot.start*xt),le=Math.min(le,(ot.start+ot.count)*xt)),_t!==null?(Tt=Math.max(Tt,0),le=Math.min(le,_t.count)):Nt!=null&&(Tt=Math.max(Tt,0),le=Math.min(le,Nt.count));const ye=le-Tt;if(ye<0||ye===1/0)return;Vt.setup(Y,q,lt,X,_t);let me,ge=Ut;if(_t!==null&&(me=Lt.get(_t),ge=ft,ge.setIndex(me)),Y.isMesh)q.wireframe===!0?(A.setLineWidth(q.wireframeLinewidth*je()),ge.setMode(nt.LINES)):ge.setMode(nt.TRIANGLES);else if(Y.isLine){let Ot=q.linewidth;Ot===void 0&&(Ot=1),A.setLineWidth(Ot*je()),Y.isLineSegments?ge.setMode(nt.LINES):Y.isLineLoop?ge.setMode(nt.LINE_LOOP):ge.setMode(nt.LINE_STRIP)}else Y.isPoints?ge.setMode(nt.POINTS):Y.isSprite&&ge.setMode(nt.TRIANGLES);if(Y.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))ge.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ot=Y._multiDrawStarts,Rt=Y._multiDrawCounts,De=Y._multiDrawCount,de=_t?Lt.get(_t).bytesPerElement:1,jt=ut.get(q).currentProgram.getUniforms();for(let ce=0;ce<De;ce++)jt.setValue(nt,"_gl_DrawID",ce),ge.render(Ot[ce]/de,Rt[ce])}else if(Y.isInstancedMesh)ge.renderInstances(Tt,ye,Y.count);else if(X.isInstancedBufferGeometry){const Ot=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rt=Math.min(X.instanceCount,Ot);ge.renderInstances(Tt,ye,Rt)}else ge.render(Tt,ye)};function Si(x,U,X,q){k!==null&&x.isNodeMaterial&&k.setObject(q,x),he===!0&&ne.setState(x,X,!1),x.transparent===!0&&x.side===ri&&x.forceSinglePass===!1?(x.side=Kn,x.needsUpdate=!0,Vi(x,U,q),x.side=Gs,x.needsUpdate=!0,Vi(x,U,q),x.side=ri):Vi(x,U,q)}this.compile=function(x,U,X=null){X===null&&(X=x),k!==null&&k.renderStart(x,U,X),P=Pt.get(X),P.init(U),E.push(P),X.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(P.pushLight(Y),Y.castShadow&&P.pushShadow(Y))}),x!==X&&x.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(P.pushLight(Y),Y.castShadow&&P.pushShadow(Y))}),P.setupLights(),k!==null&&k.updateLights(P.state.lightsArray),be=this.localClippingEnabled,he=ne.init(this.clippingPlanes,be),he===!0&&ne.setGlobalState(this.clippingPlanes,U),k!==null&&ie.render(P.state.shadowsArray,X,U);const q=new Set;return x.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ot=Y.material;if(ot)if(Array.isArray(ot))for(let ct=0;ct<ot.length;ct++){const lt=ot[ct];Si(lt,X,U,Y),q.add(lt)}else Si(ot,X,U,Y),q.add(ot)}),P=E.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(x,U,X=null){const q=this.compile(x,U,X);return new Promise(Y=>{function ot(){if(q.forEach(function(ct){const _t=ut.get(ct).currentProgram;(_t===void 0||_t.isReady())&&q.delete(ct)}),q.size===0){Y(x);return}setTimeout(ot,10)}Ue.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let wi=null;function Zs(x){wi&&wi(x)}function Js(){$n.stop()}function Wn(){$n.start()}const $n=new Zp;$n.setAnimationLoop(Zs),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(x){wi=x,ee.setAnimationLoop(x),x===null?$n.stop():$n.start()},ee.addEventListener("sessionstart",Js),ee.addEventListener("sessionend",Wn),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(x,U);const X=ee.enabled===!0&&ee.isPresenting===!0,q=y!==null&&(O===null||X)&&y.begin(S,O);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(U),U=ee.getCamera()),x.isScene===!0&&x.onBeforeRender(S,x,U,O),P=Pt.get(x,E.length),P.init(U),P.state.textureUnits=mt.getTextureUnits(),E.push(P),ae.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),oe.setFromProjectionMatrix(ae,Fi,U.reversedDepth),be=this.localClippingEnabled,he=ne.init(this.clippingPlanes,be),C=zt.get(x,z.length),C.init(),z.push(C),ee.enabled===!0&&ee.isPresenting===!0){const ct=S.xr.getDepthSensingMesh();ct!==null&&Ei(ct,U,-1/0,S.sortObjects)}Ei(x,U,0,S.sortObjects),C.finish(),k!==null&&k.updateLights(P.state.lightsArray),S.sortObjects===!0&&C.sort(Et,$t),we=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,we&&fe.addToRenderList(C,x),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),he===!0&&ne.beginShadows();const Y=P.state.shadowsArray;if(ie.render(Y,x,U),he===!0&&ne.endShadows(),(q&&y.hasRenderPass())===!1){const ct=C.opaque,lt=C.transmissive;if(P.setupLights(),U.isArrayCamera){const _t=U.cameras;if(lt.length>0)for(let xt=0,At=_t.length;xt<At;xt++){const Nt=_t[xt];ws(ct,lt,x,Nt)}we&&fe.render(x);for(let xt=0,At=_t.length;xt<At;xt++){const Nt=_t[xt];Ti(C,x,Nt,Nt.viewport)}}else lt.length>0&&ws(ct,lt,x,U),we&&fe.render(x),Ti(C,x,U)}O!==null&&T===0&&(mt.updateMultisampleRenderTarget(O),mt.updateRenderTargetMipmap(O)),q&&y.end(S),x.isScene===!0&&x.onAfterRender(S,x,U),Vt.resetDefaultState(),w=-1,I=null,E.pop(),E.length>0?(P=E[E.length-1],mt.setTextureUnits(P.state.textureUnits),he===!0&&ne.setGlobalState(S.clippingPlanes,P.state.camera)):P=null,z.pop(),z.length>0?C=z[z.length-1]:C=null,k!==null&&k.renderEnd()};function Ei(x,U,X,q){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)X=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(U);else if(x.isLightProbeGrid)P.pushLightProbeGrid(x);else if(x.isLight)P.pushLight(x),x.castShadow&&P.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||x.intersectsFrustum(oe)){q&&$e.setFromMatrixPosition(x.matrixWorld).applyMatrix4(ae);const ct=gt.update(x),lt=x.material;lt.visible&&C.push(x,ct,lt,X,$e.z,null,U)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||x.intersectsFrustum(oe))){const ct=gt.update(x),lt=x.material;if(q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),$e.copy(x.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),$e.copy(ct.boundingSphere.center)),$e.applyMatrix4(x.matrixWorld).applyMatrix4(ae)),Array.isArray(lt)){const _t=ct.groups;for(let xt=0,At=_t.length;xt<At;xt++){const Nt=_t[xt],Tt=lt[Nt.materialIndex];Tt&&Tt.visible&&C.push(x,ct,Tt,X,$e.z,Nt,U)}}else lt.visible&&C.push(x,ct,lt,X,$e.z,null,U)}}const ot=x.children;for(let ct=0,lt=ot.length;ct<lt;ct++)Ei(ot[ct],U,X,q)}function Ti(x,U,X,q){const{opaque:Y,transmissive:ot,transparent:ct}=x;P.setupLightsView(X),he===!0&&ne.setGlobalState(S.clippingPlanes,X),q&&A.viewport(L.copy(q)),Y.length>0&&ci(Y,U,X),ot.length>0&&ci(ot,U,X),ct.length>0&&ci(ct,U,X),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function ws(x,U,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[q.id]===void 0){const Tt=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[q.id]=new Cn(1,1,{generateMipmaps:!0,type:Tt?On:ti,minFilter:Bs,samples:Math.max(4,$.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}const ot=P.state.transmissionRenderTarget[q.id],ct=q.viewport||L;ot.setSize(ct.z*S.transmissionResolutionScale,ct.w*S.transmissionResolutionScale);const lt=S.getRenderTarget(),_t=S.getActiveCubeFace(),xt=S.getActiveMipmapLevel();S.setRenderTarget(ot),S.getClearColor(ht),Mt=S.getClearAlpha(),Mt<1&&S.setClearColor(16777215,.5),S.clear(),we&&fe.render(X);const At=S.toneMapping;S.toneMapping=zi;const Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),P.setupLightsView(q),he===!0&&ne.setGlobalState(S.clippingPlanes,q),ci(x,X,q),mt.updateMultisampleRenderTarget(ot),mt.updateRenderTargetMipmap(ot),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let le=0,ye=U.length;le<ye;le++){const me=U[le],{object:ge,geometry:Ot,material:Rt,group:De}=me;if(Rt.side===ri&&ge.layers.test(q.layers)){const de=Rt.side;Rt.side=Kn,Rt.needsUpdate=!0,ls(ge,X,q,Ot,Rt,De),Rt.side=de,Rt.needsUpdate=!0,Tt=!0}}Tt===!0&&(mt.updateMultisampleRenderTarget(ot),mt.updateRenderTargetMipmap(ot))}S.setRenderTarget(lt,_t,xt),S.setClearColor(ht,Mt),Nt!==void 0&&(q.viewport=Nt),S.toneMapping=At}function ci(x,U,X){const q=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,ot=x.length;Y<ot;Y++){const ct=x[Y],{object:lt,geometry:_t,group:xt}=ct;let At=ct.material;At.allowOverride===!0&&q!==null&&(At=q),lt.layers.test(X.layers)&&ls(lt,U,X,_t,At,xt)}}function ls(x,U,X,q,Y,ot){k!==null&&Y.isNodeMaterial&&k.setObject(x,Y),x.onBeforeRender(S,U,X,q,Y,ot),x.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),Y.onBeforeRender(S,U,X,q,x,ot),Y.transparent===!0&&Y.side===ri&&Y.forceSinglePass===!1?(Y.side=Kn,Y.needsUpdate=!0,S.renderBufferDirect(X,U,q,Y,x,ot),Y.side=Gs,Y.needsUpdate=!0,S.renderBufferDirect(X,U,q,Y,x,ot),Y.side=ri):S.renderBufferDirect(X,U,q,Y,x,ot),x.onAfterRender(S,U,X,q,Y,ot)}function Vi(x,U,X){U.isScene!==!0&&(U=rn);const q=ut.get(x),Y=P.state.lights,ot=P.state.shadowsArray,ct=Y.state.version,lt=Bt.getParameters(x,Y.state,ot,U,X,P.state.lightProbeGridArray),_t=Bt.getProgramCacheKey(lt);let xt=q.programs;q.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;const At=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;q.envMap=St.get(x.envMap||q.environment,At),q.envMapRotation=q.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,xt===void 0&&(x.addEventListener("dispose",Qe),xt=new Map,q.programs=xt);let Nt=xt.get(_t);if(Nt!==void 0){if(q.currentProgram===Nt&&q.lightsStateVersion===ct)return cs(x,lt),Nt}else lt.uniforms=Bt.getUniforms(x),k!==null&&x.isNodeMaterial&&k.build(x,X,lt),x.onBeforeCompile(lt,S),Nt=Bt.acquireProgram(lt,_t),xt.set(_t,Nt),q.uniforms=lt.uniforms;const Tt=q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Tt.clippingPlanes=ne.uniform),cs(x,lt),q.needsLights=on(x),q.lightsStateVersion=ct,q.needsLights&&(Tt.ambientLightColor.value=Y.state.ambient,Tt.lightProbe.value=Y.state.probe,Tt.sunLights.value=Y.state.sun,Tt.sunLightShadows.value=Y.state.sunShadow,Tt.directionalLights.value=Y.state.directional,Tt.directionalLightShadows.value=Y.state.directionalShadow,Tt.spotLights.value=Y.state.spot,Tt.spotLightShadows.value=Y.state.spotShadow,Tt.rectAreaLights.value=Y.state.rectArea,Tt.ltc_1.value=Y.state.rectAreaLTC1,Tt.ltc_2.value=Y.state.rectAreaLTC2,Tt.pointLights.value=Y.state.point,Tt.pointLightShadows.value=Y.state.pointShadow,Tt.hemisphereLights.value=Y.state.hemi,Tt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Tt.sunShadowCascade.value=Y.state.sunShadowCascade,Tt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Tt.spotLightMatrix.value=Y.state.spotLightMatrix,Tt.spotLightMap.value=Y.state.spotLightMap,Tt.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.lightProbeGrid=P.state.lightProbeGridArray.length>0,q.currentProgram=Nt,q.uniformsList=null,Nt}function js(x){if(x.uniformsList===null){const U=x.currentProgram.getUniforms();x.uniformsList=Xa.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function cs(x,U){const X=ut.get(x);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Es(x,U){if(x.length===0)return null;if(x.length===1)return x[0].texture!==null?x[0]:null;M.setFromMatrixPosition(U.matrixWorld);for(let X=0,q=x.length;X<q;X++){const Y=x[X];if(Y.texture!==null&&Y.boundingBox.containsPoint(M))return Y}return null}function Qs(x,U,X,q,Y){U.isScene!==!0&&(U=rn),mt.resetTextureUnits();const ot=U.fog,ct=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,lt=O===null?S.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Be.workingColorSpace,_t=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,xt=St.get(q.envMap||ct,_t),At=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Nt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Tt=!!X.morphAttributes.position,le=!!X.morphAttributes.normal,ye=!!X.morphAttributes.color;let me=zi;q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(me=S.toneMapping);const ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ot=ge!==void 0?ge.length:0,Rt=ut.get(q),De=P.state.lights;if(he===!0&&(be===!0||x!==I)){const Oe=x===I&&q.id===w;ne.setState(q,x,Oe)}let de=!1;q.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==De.state.version||Rt.outputColorSpace!==lt||Y.isBatchedMesh&&Rt.batching===!1||!Y.isBatchedMesh&&Rt.batching===!0||Y.isBatchedMesh&&Rt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Rt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Rt.instancing===!1||!Y.isInstancedMesh&&Rt.instancing===!0||Y.isSkinnedMesh&&Rt.skinning===!1||!Y.isSkinnedMesh&&Rt.skinning===!0||Y.isInstancedMesh&&Rt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Rt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Rt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Rt.instancingMorph===!1&&Y.morphTexture!==null||Rt.envMap!==xt||q.fog===!0&&Rt.fog!==ot||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==ne.numPlanes||Rt.numIntersection!==ne.numIntersection)||Rt.vertexAlphas!==At||Rt.vertexTangents!==Nt||Rt.morphTargets!==Tt||Rt.morphNormals!==le||Rt.morphColors!==ye||Rt.toneMapping!==me||Rt.morphTargetsCount!==Ot||!!Rt.lightProbeGrid!=P.state.lightProbeGridArray.length>0)&&(de=!0):(de=!0,Rt.__version=q.version);let jt=Rt.currentProgram;de===!0&&(jt=Vi(q,U,Y),k&&q.isNodeMaterial&&k.onUpdateProgram(q,jt,Rt));let ce=!1,Jt=!1,It=!1;const Yt=jt.getUniforms(),Kt=Rt.uniforms;if(A.useProgram(jt.program)&&(ce=!0,Jt=!0,It=!0),q.id!==w&&(w=q.id,Jt=!0),Rt.needsLights){const Oe=Es(P.state.lightProbeGridArray,Y);Rt.lightProbeGrid!==Oe&&(Rt.lightProbeGrid=Oe,Jt=!0)}if(ce||I!==x){A.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Yt.setValue(nt,"projectionMatrix",x.projectionMatrix),Yt.setValue(nt,"viewMatrix",x.matrixWorldInverse);const Se=Yt.map.cameraPosition;Se!==void 0&&Se.setValue(nt,Pe.setFromMatrixPosition(x.matrixWorld)),$.logarithmicDepthBuffer&&Yt.setValue(nt,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Yt.setValue(nt,"isOrthographic",x.isOrthographicCamera===!0),I!==x&&(I=x,Jt=!0,It=!0)}if(Rt.needsLights&&(De.state.sunShadowMap.length>0&&Yt.setValue(nt,"sunShadowMap",De.state.sunShadowMap,mt),De.state.directionalShadowMap.length>0&&Yt.setValue(nt,"directionalShadowMap",De.state.directionalShadowMap,mt),De.state.spotShadowMap.length>0&&Yt.setValue(nt,"spotShadowMap",De.state.spotShadowMap,mt),De.state.pointShadowMap.length>0&&Yt.setValue(nt,"pointShadowMap",De.state.pointShadowMap,mt)),Y.isSkinnedMesh){Yt.setOptional(nt,Y,"bindMatrix"),Yt.setOptional(nt,Y,"bindMatrixInverse");const Oe=Y.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Yt.setValue(nt,"boneTexture",Oe.boneTexture,mt))}Y.isBatchedMesh&&(Yt.setOptional(nt,Y,"batchingTexture"),Yt.setValue(nt,"batchingTexture",Y._matricesTexture,mt),Yt.setOptional(nt,Y,"batchingIdTexture"),Yt.setValue(nt,"batchingIdTexture",Y._indirectTexture,mt),Yt.setOptional(nt,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Yt.setValue(nt,"batchingColorTexture",Y._colorsTexture,mt));const Ne=X.morphAttributes;if((Ne.position!==void 0||Ne.normal!==void 0||Ne.color!==void 0)&&et.update(Y,X,jt),(Jt||Rt.receiveShadow!==Y.receiveShadow)&&(Rt.receiveShadow=Y.receiveShadow,Yt.setValue(nt,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(Kt.envMapIntensity.value=U.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=vM()),Jt){if(Yt.setValue(nt,"toneMappingExposure",S.toneMappingExposure),Rt.needsLights&&yt(Kt,It),ot&&q.fog===!0&&Zt.refreshFogUniforms(Kt,ot),Zt.refreshMaterialUniforms(Kt,q,tt,J,P.state.transmissionRenderTarget[x.id]),Rt.needsLights&&Rt.lightProbeGrid){const Oe=Rt.lightProbeGrid;Kt.probesSH.value=Oe.texture,Kt.probesMin.value.copy(Oe.boundingBox.min),Kt.probesMax.value.copy(Oe.boundingBox.max),Kt.probesResolution.value.copy(Oe.resolution)}Xa.upload(nt,js(Rt),Kt,mt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Xa.upload(nt,js(Rt),Kt,mt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Yt.setValue(nt,"center",Y.center),Yt.setValue(nt,"modelViewMatrix",Y.modelViewMatrix),Yt.setValue(nt,"normalMatrix",Y.normalMatrix),Yt.setValue(nt,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const Oe=q.uniformsGroups;for(let Se=0,Ee=Oe.length;Se<Ee;Se++){const Fe=Oe[Se];vt.update(Fe,jt),vt.bind(Fe,jt)}}return jt}function yt(x,U){x.ambientLightColor.needsUpdate=U,x.lightProbe.needsUpdate=U,x.sunLights.needsUpdate=U,x.sunLightShadows.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function on(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(x,U,X){const q=ut.get(x);q.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ut.get(x.texture).__webglTexture=U,ut.get(x.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,U){const X=ut.get(x);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(x,U=0,X=0){O=x,H=U,T=X;let q=null,Y=!1,ot=!1;if(x){const lt=ut.get(x);if(lt.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(nt.FRAMEBUFFER,lt.__webglFramebuffer),L.copy(x.viewport),j.copy(x.scissor),at=x.scissorTest,A.viewport(L),A.scissor(j),A.setScissorTest(at),w=-1;return}else if(lt.__webglFramebuffer===void 0)mt.setupRenderTarget(x);else if(lt.__hasExternalTextures)mt.rebindTextures(x,ut.get(x.texture).__webglTexture,ut.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const At=x.depthTexture;if(lt.__boundDepthTexture!==At){if(At!==null&&ut.has(At)&&(x.width!==At.image.width||x.height!==At.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(x)}}const _t=x.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ot=!0);const xt=ut.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(xt[U])?q=xt[U][X]:q=xt[U],Y=!0):x.samples>0&&mt.useMultisampledRTT(x)===!1?q=ut.get(x).__webglMultisampledFramebuffer:Array.isArray(xt)?q=xt[X]:q=xt,L.copy(x.viewport),j.copy(x.scissor),at=x.scissorTest}else L.copy(Ct).multiplyScalar(tt).floor(),j.copy(ue).multiplyScalar(tt).floor(),at=pe;if(X!==0&&(q=V),A.bindFramebuffer(nt.FRAMEBUFFER,q)&&A.drawBuffers(x,q),A.viewport(L),A.scissor(j),A.setScissorTest(at),Y){const lt=ut.get(x.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_CUBE_MAP_POSITIVE_X+U,lt.__webglTexture,X)}else if(ot){const lt=U;for(let _t=0;_t<x.textures.length;_t++){const xt=ut.get(x.textures[_t]);nt.framebufferTextureLayer(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0+_t,xt.__webglTexture,X,lt)}}else if(x!==null&&X!==0){const lt=ut.get(x.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,lt.__webglTexture,X)}w=-1};function F(x){const U=ut.get(x);return(U.__readFormat!==x.format||U.__readType!==x.type)&&(U.__readFormat=x.format,U.__readType=x.type,U.__formatReadable=$.textureFormatReadable(x.format),U.__typeReadable=$.textureTypeReadable(x.type)),U}this.readRenderTargetPixels=function(x,U,X,q,Y,ot,ct,lt=0){if(!(x&&x.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=ut.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(_t=_t[ct]),_t){A.bindFramebuffer(nt.FRAMEBUFFER,_t);try{const xt=x.textures[lt],At=xt.format,Nt=xt.type;x.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+lt);const Tt=F(xt);if(Tt.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=x.width-q&&X>=0&&X<=x.height-Y&&nt.readPixels(U,X,q,Y,Ft.convert(At),Ft.convert(Nt),ot)}finally{const xt=O!==null?ut.get(O).__webglFramebuffer:null;A.bindFramebuffer(nt.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(x,U,X,q,Y,ot,ct,lt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=ut.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(_t=_t[ct]),_t)if(U>=0&&U<=x.width-q&&X>=0&&X<=x.height-Y){A.bindFramebuffer(nt.FRAMEBUFFER,_t);const xt=x.textures[lt],At=xt.format,Nt=xt.type;x.textures.length>1&&nt.readBuffer(nt.COLOR_ATTACHMENT0+lt);const Tt=F(xt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const le=nt.createBuffer();nt.bindBuffer(nt.PIXEL_PACK_BUFFER,le),nt.bufferData(nt.PIXEL_PACK_BUFFER,ot.byteLength,nt.STREAM_READ),nt.readPixels(U,X,q,Y,Ft.convert(At),Ft.convert(Nt),0),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null);const ye=O!==null?ut.get(O).__webglFramebuffer:null;A.bindFramebuffer(nt.FRAMEBUFFER,ye);const me=nt.fenceSync(nt.SYNC_GPU_COMMANDS_COMPLETE,0);return nt.flush(),await ag(nt,me,4),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,le),nt.getBufferSubData(nt.PIXEL_PACK_BUFFER,0,ot),nt.bindBuffer(nt.PIXEL_PACK_BUFFER,null),nt.deleteBuffer(le),nt.deleteSync(me),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,U=null,X=0){const q=Math.pow(2,-X),Y=Math.floor(x.image.width*q),ot=Math.floor(x.image.height*q),ct=U!==null?U.x:0,lt=U!==null?U.y:0;mt.setTexture2D(x,0),nt.copyTexSubImage2D(nt.TEXTURE_2D,X,0,0,ct,lt,Y,ot),A.unbindTexture()},this.copyTextureToTexture=function(x,U,X=null,q=null,Y=0,ot=0){let ct,lt,_t,xt,At,Nt,Tt,le,ye;const me=x.isCompressedTexture?x.mipmaps[ot]:x.image;if(X!==null)ct=X.max.x-X.min.x,lt=X.max.y-X.min.y,_t=X.isBox3?X.max.z-X.min.z:1,xt=X.min.x,At=X.min.y,Nt=X.isBox3?X.min.z:0;else{const Kt=Math.pow(2,-Y);ct=Math.floor(me.width*Kt),lt=Math.floor(me.height*Kt),x.isDataArrayTexture?_t=me.depth:x.isData3DTexture?_t=Math.floor(me.depth*Kt):_t=1,xt=0,At=0,Nt=0}q!==null?(Tt=q.x,le=q.y,ye=q.z):(Tt=0,le=0,ye=0);const ge=Ft.convert(U.format),Ot=Ft.convert(U.type);let Rt;U.isData3DTexture?(mt.setTexture3D(U,0),Rt=nt.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(mt.setTexture2DArray(U,0),Rt=nt.TEXTURE_2D_ARRAY):(mt.setTexture2D(U,0),Rt=nt.TEXTURE_2D),A.activeTexture(nt.TEXTURE0),A.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(nt.UNPACK_ALIGNMENT,U.unpackAlignment);const De=A.getParameter(nt.UNPACK_ROW_LENGTH),de=A.getParameter(nt.UNPACK_IMAGE_HEIGHT),jt=A.getParameter(nt.UNPACK_SKIP_PIXELS),ce=A.getParameter(nt.UNPACK_SKIP_ROWS),Jt=A.getParameter(nt.UNPACK_SKIP_IMAGES);A.pixelStorei(nt.UNPACK_ROW_LENGTH,me.width),A.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,me.height),A.pixelStorei(nt.UNPACK_SKIP_PIXELS,xt),A.pixelStorei(nt.UNPACK_SKIP_ROWS,At),A.pixelStorei(nt.UNPACK_SKIP_IMAGES,Nt);const It=x.isDataArrayTexture||x.isData3DTexture,Yt=U.isDataArrayTexture||U.isData3DTexture;if(x.isDepthTexture){const Kt=ut.get(x),Ne=ut.get(U),Oe=ut.get(Kt.__renderTarget),Se=ut.get(Ne.__renderTarget);A.bindFramebuffer(nt.READ_FRAMEBUFFER,Oe.__webglFramebuffer),A.bindFramebuffer(nt.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ee=0;Ee<_t;Ee++)It&&(nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ut.get(x).__webglTexture,Y,Nt+Ee),nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ut.get(U).__webglTexture,ot,ye+Ee)),nt.blitFramebuffer(xt,At,ct,lt,Tt,le,ct,lt,nt.DEPTH_BUFFER_BIT,nt.NEAREST);A.bindFramebuffer(nt.READ_FRAMEBUFFER,null),A.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else if(Y!==0||x.isRenderTargetTexture||ut.has(x)){const Kt=ut.get(x),Ne=ut.get(U);A.bindFramebuffer(nt.READ_FRAMEBUFFER,W),A.bindFramebuffer(nt.DRAW_FRAMEBUFFER,N);for(let Oe=0;Oe<_t;Oe++)It?nt.framebufferTextureLayer(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,Kt.__webglTexture,Y,Nt+Oe):nt.framebufferTexture2D(nt.READ_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,Kt.__webglTexture,Y),Yt?nt.framebufferTextureLayer(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,Ne.__webglTexture,ot,ye+Oe):nt.framebufferTexture2D(nt.DRAW_FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_2D,Ne.__webglTexture,ot),Y!==0?nt.blitFramebuffer(xt,At,ct,lt,Tt,le,ct,lt,nt.COLOR_BUFFER_BIT,nt.NEAREST):Yt?nt.copyTexSubImage3D(Rt,ot,Tt,le,ye+Oe,xt,At,ct,lt):nt.copyTexSubImage2D(Rt,ot,Tt,le,xt,At,ct,lt);A.bindFramebuffer(nt.READ_FRAMEBUFFER,null),A.bindFramebuffer(nt.DRAW_FRAMEBUFFER,null)}else Yt?x.isDataTexture||x.isData3DTexture?nt.texSubImage3D(Rt,ot,Tt,le,ye,ct,lt,_t,ge,Ot,me.data):U.isCompressedArrayTexture?nt.compressedTexSubImage3D(Rt,ot,Tt,le,ye,ct,lt,_t,ge,me.data):nt.texSubImage3D(Rt,ot,Tt,le,ye,ct,lt,_t,ge,Ot,me):x.isDataTexture?nt.texSubImage2D(nt.TEXTURE_2D,ot,Tt,le,ct,lt,ge,Ot,me.data):x.isCompressedTexture?nt.compressedTexSubImage2D(nt.TEXTURE_2D,ot,Tt,le,me.width,me.height,ge,me.data):nt.texSubImage2D(nt.TEXTURE_2D,ot,Tt,le,ct,lt,ge,Ot,me);A.pixelStorei(nt.UNPACK_ROW_LENGTH,De),A.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,de),A.pixelStorei(nt.UNPACK_SKIP_PIXELS,jt),A.pixelStorei(nt.UNPACK_SKIP_ROWS,ce),A.pixelStorei(nt.UNPACK_SKIP_IMAGES,Jt),ot===0&&U.generateMipmaps&&nt.generateMipmap(Rt),A.unbindTexture()},this.initRenderTarget=function(x){ut.get(x).__webglFramebuffer===void 0&&mt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?mt.setTextureCube(x,0):x.isData3DTexture?mt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?mt.setTexture2DArray(x,0):mt.setTexture2D(x,0),A.unbindTexture()},this.resetState=function(){H=0,T=0,O=null,A.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}}const xM=30,yM={"clear-night":{clouds:0},sunny:{clouds:0},exceptional:{clouds:.5},partlycloudy:{clouds:.45},cloudy:{clouds:1},fog:{clouds:1},windy:{clouds:.6},"windy-variant":{clouds:.8},rainy:{clouds:1,rain:.55},pouring:{clouds:1,rain:1},hail:{clouds:1,rain:.8},lightning:{clouds:1,storm:!0},"lightning-rainy":{clouds:1,rain:.8,storm:!0},snowy:{clouds:1,snow:.7},"snowy-rainy":{clouds:1,rain:.4,snow:.4}};function MM(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=[[70,82,44],[118,64,56],[170,78,46],[205,90,32],[42,96,28],[140,92,44]];for(const[s,o,r]of e){const a=t.createRadialGradient(s,o,r*.15,s,o,r);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.6,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const i=new Gi(n);return i.colorSpace=hn,i}function bM(n,{center:t,span:e,bounds:i,low:s=()=>!1,host:o=null}){const r=new Ie;r.name="weather",n.add(r);const a=()=>{},l=MM(),u=[],c=7;for(let w=0;w<c;w++){const I=new Oo({map:l,transparent:!0,depthWrite:!1,opacity:0,fog:!1}),L=new Lr(I);L.raycast=a,L.renderOrder=2;const j=e*(.26+.14*(w*37%10)/10);L.scale.set(j,j*.5,1),L.userData={a:w/c*Math.PI*2+w%2*.3,r:e*(.62+.12*(w%3)),h:4.6+w%3*.9,rank:w*3%c},L.visible=!1,r.add(L),u.push(L)}const h=900,d=new Float32Array(h*6),f=new Float32Array(h*3);for(let w=0;w<h;w++)f[w*3]=Math.random(),f[w*3+1]=Math.random(),f[w*3+2]=Math.random();const m=new en;m.setAttribute("position",new Nn(d,3).setUsage(il));const _=new Hp({color:11454719,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),p=new Kg(m,_);p.frustumCulled=!1,p.raycast=a,p.visible=!1,p.renderOrder=3,r.add(p);let g=null;function b(){if(g||!o)return;const w=document.createElement("canvas");w.className="rain-flat",o.insertBefore(w,o.firstChild?.nextSibling||null),g={cvs:w,ctx:w.getContext("2d"),raf:0,last:0,drops:[]};for(let L=0;L<140;L++)g.drops.push({x:Math.random(),y:Math.random(),s:.7+Math.random()*.6});const I=L=>{if(g.raf=requestAnimationFrame(I),L-g.last<1e3/24)return;const j=Math.min(.1,(L-(g.last||L))/1e3);g.last=L;const{cvs:at,ctx:ht}=g,Mt=Math.min(1.5,window.devicePixelRatio||1),Dt=at.clientWidth,J=at.clientHeight;(at.width!==Math.round(Dt*Mt)||at.height!==Math.round(J*Mt))&&(at.width=Math.round(Dt*Mt),at.height=Math.round(J*Mt)),ht.setTransform(Mt,0,0,Mt,0,0),ht.clearRect(0,0,Dt,J);const tt=(M.snow||0)>(M.rain||0),Et=Math.min(1,Math.max(M.rain||0,M.snow||0)),$t=Math.round(g.drops.length*Et),Ct=S*.25;ht.strokeStyle=tt?"rgba(255,255,255,0.8)":`rgba(174,200,255,${.22+.18*P})`,ht.fillStyle="rgba(255,255,255,0.85)",ht.lineWidth=1,ht.beginPath();for(let ue=0;ue<$t;ue++){const pe=g.drops[ue];pe.y+=j*(tt?.08:1.1)*pe.s,pe.x+=j*Ct*(tt?.3:1),pe.y>1&&(pe.y-=1,pe.x=Math.random()),pe.x>1?pe.x-=1:pe.x<0&&(pe.x+=1);const oe=pe.x*Dt+(tt?Math.sin(L/700+ue)*6:0),he=pe.y*J;tt?(ht.moveTo(oe+1.6,he),ht.arc(oe,he,1.6*pe.s,0,Math.PI*2)):(ht.moveTo(oe,he),ht.lineTo(oe-Ct*14,he-16*pe.s))}tt?ht.fill():ht.stroke()};g.raf=requestAnimationFrame(I)}function R(){g&&(cancelAnimationFrame(g.raf),g.cvs.remove(),g=null)}let M={clouds:0},C=0,P=1,z=0,E=6,y=3,S=.15,B=0,k=0,V=0,W=3;const N=e*.62;function H(w){const I=M.rain||0,L=M.snow||0,j=Math.round(h*Math.min(1,Math.max(I,L)));m.setDrawRange(0,j*2);const at=L>I?1.4:9,ht=L>I?.06:.32;for(let Mt=0;Mt<j;Mt++){const Dt=Mt*3,J=t.x-N+f[Dt]*N*2,tt=t.z-N+f[Dt+2]*N*2,Et=J>i.minX&&J<i.maxX&&tt>i.minZ&&tt<i.maxZ,$t=E-(Et?y:z);f[Dt+1]=(f[Dt+1]+w*at/$t)%1;const Ct=f[Dt+1],ue=L>I?Math.sin(k*1.3+Mt)*.12:0,pe=J+S*Ct*.6+ue,oe=tt+B*Ct*.6,he=E-Ct*$t,be=Mt*6;d[be]=pe,d[be+1]=he,d[be+2]=oe,d[be+3]=pe-S*ht*.6,d[be+4]=he+ht,d[be+5]=oe-B*ht*.6}m.attributes.position.needsUpdate=!0,_.color.set(L>I?16777215:11454719),_.opacity=(L>I?.85:.38)*(.6+.4*P)}function T(){const w=new Wt("#5d6679").lerp(new Wt(M.rain||M.storm?"#c9ced8":"#ffffff"),P);u.forEach(I=>{const L=I.userData.rank<Math.round(C*c)?1:0;I.material.opacity=L*(.42+.3*P)*Math.min(1,C*1.6),I.material.color.copy(w),V>0&&I.material.color.lerp(new Wt("#ffffff"),V),I.visible=I.material.opacity>.01})}function O(){for(const w of u){const{a:I,r:L,h:j}=w.userData;w.position.set(t.x+Math.cos(I)*L,z+j,t.z+Math.sin(I)*L)}}return{root:r,set(w){M={clouds:0,...w?yM[w.condition]||{}:{}};const I=Number(w?.windBearing),L=Math.min(1.2,(Number(w?.windSpeed)||10)/30);if(Number.isFinite(I)){const j=(I+180)*Math.PI/180;S=Math.sin(j)*L,B=-Math.cos(j)*L}this.refresh(),O(),T()},refresh(){const w=!!(M.rain||M.snow);p.visible=w&&!s(),p.visible&&H(0),w&&s()?b():R()},place(w,I){z=w.elevation,y=z+(w.wallHeight||3)+.05,E=y+3.5,P=I,O(),T(),p.visible&&H(0)},get overcast(){return M.clouds||0},get flash(){return V},get animating(){return p.visible||!!M.storm||Math.abs(C-(M.clouds||0))>.01||V>0},update(w){k+=w;let I=!1;const L=M.clouds||0;if(Math.abs(C-L)>.01?(C+=(L-C)*(1-Math.exp(-w*1.5)),I=!0):C!==L&&(C=L,I=!0),C>0)for(const j of u)j.userData.a+=w*.012;return M.storm&&(W-=w,W<=0&&(V=1,W=4+Math.random()*8)),V>0&&(V=Math.max(0,V-w*3.2),I=!0),C>0&&(O(),T()),p.visible&&(H(w),I=!0),I},dispose(){R(),l.dispose(),m.dispose(),_.dispose(),u.forEach(w=>w.material.dispose()),r.parent?.remove(r)}}}const SM=new URL("media/acs-tv.jpg",document.baseURI).href;class Tl{constructor(){this.color=new Wt("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new av().load(SM,t=>{try{const e=document.createElement("canvas");e.width=e.height=8;const i=e.getContext("2d");i.drawImage(t.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let u=0;u<s.length;u+=4)o+=s[u],r+=s[u+1],a+=s[u+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,hn).multiplyScalar(2.2)}catch{}this.pending=!0,Tl.onReady?.()}),this.texture.colorSpace=hn}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const qa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ho{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const wM=new Sl(-1,1,1,-1,0,1);class EM extends en{constructor(){super(),this.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ke([0,2,0,0,2,0],2))}}const TM=new EM;class Al{constructor(t){this._mesh=new re(TM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,wM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class AM extends Ho{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof mn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$s.clone(t.uniforms),this.material=new mn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Al(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class uf extends Ho{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class CM extends Ho{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class RM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new se);this._width=i.width,this._height=i.height,e=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new AM(qa),this.copyPass.material.blending=Bi,this.timer=new mv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}uf!==void 0&&(r instanceof uf?i=!0:r instanceof CM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class PM extends Ho{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Wt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const LM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ko extends Ho{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new se(t.x,t.y):new se(256,256),this.clearColor=new Wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(o,r,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Cn(o,r,{type:On,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Cn(o,r,{type:On,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=LM;this.highPassUniforms=$s.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new se(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$s.clone(qa.uniforms),this.blendMaterial=new mn({uniforms:this.copyUniforms,vertexShader:qa.vertexShader,fragmentShader:qa.fragmentShader,premultipliedAlpha:!0,blending:ja,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Wt,this._oldClearAlpha=1,this._basic=new ei,this._fsQuad=new Al(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new se(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ko.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ko.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],l=r+1<t?e[r+1]:0,u=a+l;s.push((r*a+(r+1)*l)/u),o.push(u)}return new mn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new mn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ko.BlurDirectionX=new se(1,0);ko.BlurDirectionY=new se(0,1);const Sa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class DM extends Ho{constructor(){super(),this.isOutputPass=!0,this.uniforms=$s.clone(Sa.uniforms),this.material=new Xp({name:Sa.name,uniforms:this.uniforms,vertexShader:Sa.vertexShader,fragmentShader:Sa.fragmentShader}),this._fsQuad=new Al(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Be.getTransfer(this._outputColorSpace)===We&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===od?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ad?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ud?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ld&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ir=new K;function oi(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;ir.copy(t),ir[i]=0,ir.normalize();const u=.5*r/(r+a),c=1-ir.angleTo(n)/l;return Math.sign(ir[e])===1?c*u:a/(r+a)+u+u*(1-c)}class Rd extends Gn{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new K,u=new K,c=new K(t,e,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,_=new K,p=.5/r;for(let g=0,b=0;g<h.length;g+=3,b+=2)switch(l.fromArray(h,g),u.copy(l),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),h[g+0]=c.x*Math.sign(l.x)+u.x*o,h[g+1]=c.y*Math.sign(l.y)+u.y*o,h[g+2]=c.z*Math.sign(l.z)+u.z*o,d[g+0]=u.x,d[g+1]=u.y,d[g+2]=u.z,Math.floor(g/m)){case 0:_.set(1,0,0),f[b+0]=oi(_,u,"z","y",o,i),f[b+1]=1-oi(_,u,"y","z",o,e);break;case 1:_.set(-1,0,0),f[b+0]=1-oi(_,u,"z","y",o,i),f[b+1]=1-oi(_,u,"y","z",o,e);break;case 2:_.set(0,1,0),f[b+0]=1-oi(_,u,"x","z",o,t),f[b+1]=oi(_,u,"z","x",o,i);break;case 3:_.set(0,-1,0),f[b+0]=1-oi(_,u,"x","z",o,t),f[b+1]=1-oi(_,u,"z","x",o,i);break;case 4:_.set(0,0,1),f[b+0]=1-oi(_,u,"x","y",o,t),f[b+1]=1-oi(_,u,"y","x",o,e);break;case 5:_.set(0,0,-1),f[b+0]=oi(_,u,"x","y",o,t),f[b+1]=1-oi(_,u,"y","x",o,e);break}}static fromJSON(t){return new Rd(t.width,t.height,t.depth,t.segments,t.radius)}}const df=new Map,Pd=new WeakSet,IM=n=>Pd.has(n);function it(n,{rough:t=.85,metal:e=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,t,e,i,s,o].join("|");let a=df.get(r);return a||(a=new li({color:n,roughness:t,metalness:e}),i&&(a.emissive=new Wt(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),Pd.add(a),df.set(r,a)),a}function Q(n,t,e,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,t,e)/2-.001)),r=o>.002?new Rd(n,t,e,2,o):new Gn(n,t,e);return r.translate(0,t/2,0),new re(r,i)}function Qt(n,t,e,i,s=28){const o=new wn(n,t,e,s);return o.translate(0,e/2,0),new re(o,i)}function G(n,t=0,e=0,i=0){return n.position.set(t,e,i),n}function bs(n){let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const hf=2.4;function Go(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new Gi(e);return i.wrapS=i.wrapT=Tr,i.colorSpace=hn,i.anisotropy=8,i}function Xs(n,t){const e=new Wt(n),i={};return e.getHSL(i),e.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+t))),`#${e.getHexString()}`}function ff(n){return Go(1024,(t,e)=>{const i=bs(n.length*97+n.charCodeAt(3)),s=16,o=e/s;for(let r=0;r<s;r++){let a=-i()*e*.5;for(;a<e;){const l=e*(.35+i()*.35);t.fillStyle=Xs(n,(i()-.5)*.09),t.fillRect(a,r*o,l,o),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*o,1.5,o),t.strokeStyle="rgba(0,0,0,0.05)";for(let u=0;u<3;u++){const c=r*o+i()*o;t.beginPath(),t.moveTo(a,c),t.lineTo(a+l,c+(i()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*o,e,1.5)}})}function pf(n,t,e){return Go(512,(i,s)=>{const o=bs(t*31+n.charCodeAt(2)),r=s/t;i.fillStyle=e,i.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)i.fillStyle=Xs(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function UM(){return Go(512,(n,t)=>{const e=bs(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,t,t);const i=12,s=t/6,o=t/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<t+s;l+=s)n.fillStyle=Xs("#9b958c",(e()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function NM(){return Go(512,(n,t)=>{const e=bs(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,t,t);for(let i=0;i<9e3;i++)n.fillStyle=Xs("#5d8a44",(e()-.5)*.18),n.fillRect(e()*t,e()*t,1.5,3)})}function OM(){return Go(512,(n,t)=>{const e=bs(9091),i=2,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Xs("#ecebe7",(e()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+e()*.18})`,n.lineWidth=.6+e()*1.6;let l=o*s+e()*s,u=r*s;for(n.beginPath(),n.moveTo(l,u);u<(r+1)*s;)l+=(e()-.5)*34,u+=10+e()*18,n.lineTo(l,u);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,t),n.fillRect(0,o*s-.75,t,1.5)})}function FM(){return Go(512,(n,t)=>{const e=bs(5150),i=4,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=Xs("#6b7079",(e()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=Xs("#6b7079",(e()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+e()*s,r*s+e()*s,l?3:1,l?1:3)}}})}const mf={marble:OM,carpet:FM,paving:UM,grass:NM,oak:()=>ff("#c7a47c"),walnut:()=>ff("#94705a"),tile:()=>pf("#d5dade",4,"#aab0b8"),stone:()=>pf("#a2a7ae",3,"#7c828b")},wa=new Map;function kM(n){const t=mf[n]?n:"oak";return wa.has(t)||(wa.set(t,new li({map:mf[t](),roughness:t==="marble"?.28:t==="tile"||t==="stone"?.55:t==="grass"||t==="paving"||t==="carpet"?.95:.75})),Pd.add(wa.get(t))),wa.get(t)}function BM(n,t){const e=new Mi(n.w,n.d);e.rotateX(-Math.PI/2),e.translate(n.x+n.w/2,0,n.z+n.d/2);const i=e.attributes.position,s=e.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/hf,i.getZ(r)/hf);const o=new re(e,kM(t));return o.receiveShadow=!0,o}const Ro=.2,s0=.1,gf=.14,wo=1e-4,vf=.15,_f=.05,zM=.28,sr=n=>Math.round(n*1e3);function HM(n){const t=new Map,e=(a,l)=>{const u=`${a}:${sr(l)}`;return t.has(u)||t.set(u,{axis:a,c:l,edges:[],openings:[]}),t.get(u)};for(const a of n.roomParts)e("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),e("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),e("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),e("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],u=l?`x:${sr(a.from[1])}`:`z:${sr(a.from[0])}`,c=t.get(u);if(!c)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];c.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of t.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(c=>[sr(c.a),sr(c.b)]))].sort((c,h)=>c-h).map(c=>c/1e3),u=[];for(let c=0;c<l.length-1;c++){const h=(l[c]+l[c+1])/2,d=a.edges.filter(_=>_.a<h&&h<_.b);if(!d.length||d.length>1&&d.every(_=>_.room===d[0].room))continue;const f={axis:a.axis,c:a.c,a:l[c],b:l[c+1],kind:d.length>1?"interior":"exterior",inside:d[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},m=u[u.length-1];m&&Math.abs(m.b-f.a)<wo&&m.kind===f.kind&&m.inside===f.inside&&m.opening===f.opening?m.b=f.b:u.push(f)}u.forEach((c,h)=>{c.freeA=!(u[h-1]&&Math.abs(u[h-1].b-c.a)<wo),c.freeB=!(u[h+1]&&Math.abs(u[h+1].a-c.b)<wo)}),i.push(...u)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?Ro:s0)/2,r=(a,l)=>i.filter(u=>u.axis!==a.axis&&s(u)&&Math.abs(u.c-l)<wo&&u.a-wo<=a.c&&a.c<=u.b+wo);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function GM(n){const t=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,u,c,h,d,f]of a){const m=d==="h"?u:l;let _=[[d==="h"?l:u,d==="h"?c:h]];for(const p of n){if(!(d==="h"?f<0?Math.abs(p.z+p.d-m)<1e-6:Math.abs(p.z-m)<1e-6:f<0?Math.abs(p.x+p.w-m)<1e-6:Math.abs(p.x-m)<1e-6))continue;const[b,R]=d==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];_=_.flatMap(([M,C])=>[[M,Math.min(C,b)],[Math.max(M,R),C]].filter(([P,z])=>z-P>1e-6))}for(const[p,g]of _)t.push(d==="h"?[p,m,g,m]:[m,p,m,g])}}return t}function VM(n,t=n.levels[0]){const e=new Ie,i=[],s=t.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(S=>S.level===t.id),a=n.openings.filter(S=>S.level===t.id),{minX:l,minZ:u,maxX:c,maxZ:h}=t.bounds;if(t.elevation===0){const S=Q(c-l+.7,.3,h-u+.7,it("#141927",{rough:.9}),{r:.12});G(S,(l+c)/2,-.305,(u+h)/2),S.receiveShadow=!0,e.add(S)}else{const S=it("#1d2232",{rough:.9});for(const B of r){const k=Q(B.w+Ro,Ja-.01,B.d+Ro,S,{r:0});G(k,B.x+B.w/2,-Ja,B.z+B.d/2),k.receiveShadow=!0,e.add(k)}}for(const S of r){const B=BM(S,S.floor);B.userData={kind:"room",id:S.id},i.push(B),e.add(B)}const d=new ei({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:ri}),f=o+.06;for(const S of new Set(r.filter(B=>B.active===!1).map(B=>B.id))){const B=r.filter(k=>k.id===S);for(const k of B){const V=new re(new Mi(k.w,k.d),d);V.rotation.x=-Math.PI/2,V.position.set(k.x+k.w/2,f+.002,k.z+k.d/2),V.renderOrder=5,e.add(V)}for(const[k,V,W,N]of GM(B)){const H=Math.hypot(W-k,N-V),T=new re(new Mi(H,f),d);T.position.set((k+W)/2,f/2+.002,(V+N)/2),V===N?T.rotation.y=0:T.rotation.y=Math.PI/2,T.renderOrder=5,e.add(T)}}const m=it(t.wallColor||"#e7e3db",{rough:.95}),_=it("#262b3a",{rough:.8}),p=[m,m,_,m,m,m],g=new ei({colorWrite:!1,depthWrite:!1}),b=new li({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),R=it("#2c3142",{rough:.6}),M=(S,B,k,V,W,N,H=p,T=e)=>{const O=k-B,w=S.axis==="x"?new Gn(O,W-V,N):new Gn(N,W-V,O),I=new re(w,H),L=(B+k)/2;return I.position.set(S.axis==="x"?L:S.c,(V+W)/2,S.axis==="x"?S.c:L),I.castShadow=I.receiveShadow=!0,T.add(I),I},C=new Map,P=(S,B)=>{const k=`${S},${B}`;if(!C.has(k)){const V={nx:S,nz:B,tall:new Ie,curb:new Ie,near:null,up:1};e.add(V.tall,V.curb),C.set(k,V)}return C.get(k)},z=r.filter(S=>!S.outdoor);for(const S of HM({roomParts:z,openings:a})){const B=S.kind==="exterior",k=B?Ro:s0,V=S.a-S.extA,W=S.b+S.extB,N=S.opening?.type;let H=e;if(B&&N!=="open"){const O=(w,I)=>{const L=M(S,V,W,w,I,k+.02,g,e);L.receiveShadow=!1};N==="window"?(O(0,S.opening.sill),O(Math.min(S.opening.head,s),s+.05)):O(0,s+.05)}if(B){const O=P(S.axis==="z"?-S.inside:0,S.axis==="x"?-S.inside:0);N!=="door"&&M(S,V,W,0,gf,k,p,O.curb),H=O.tall}if(N==="door"||N==="open")continue;const T=B?s:o;if(N==="window"&&B){const{sill:O,head:w}=S.opening;M(S,V,W,0,O,k,p,H),M(S,V,W,Math.min(w,s),s,k,p,H);const I=M(S,V,W,O,w,.03,b,H);I.castShadow=!1;const L=.05,j=[[V,V+L,O,w],[W-L,W,O,w],[V,W,O,O+L],[V,W,w-L,w]];W-V>1.2&&j.push([(V+W)/2-L/2,(V+W)/2+L/2,O,w]);for(const[at,ht,Mt,Dt]of j)M(S,at,ht,Mt,Dt,.07,R,H);continue}N!=="window"&&(M(S,V,W,0,T,k,p,H),!B&&o<s&&(M(S,V,W,o,s,.04,g).receiveShadow=!1))}for(const S of z){const B=new re(new Gn(S.w+Ro,.06,S.d+Ro),g);B.position.set(S.x+S.w/2,s+.03,S.z+S.d/2),B.castShadow=!0,e.add(B)}const E=gf/s,y=S=>{const B=S.up===0;S.curb.visible=B,S.tall.visible=!B,S.tall.scale.y=E+(1-E)*S.up*S.up*(3-2*S.up)};return{group:e,floors:i,glass:b,view(S,B){for(const k of C.values()){const V=k.nx*S+k.nz*B;k.near===null?(k.near=V>vf,k.up=k.near?0:1,y(k)):k.near=V>vf+(k.near?-_f:_f)}},update(S){let B=!1,k=!1;for(const V of C.values()){const W=V.near?0:1;if(V.up===W)continue;const N=S/zM;V.up=W>V.up?Math.min(W,V.up+N):Math.max(W,V.up-N),y(V),V.up===W?k=!0:B=!0}return B?"moving":k?"stopped":null}}}const _s="#a98459",Eo="#5a4334",Zi="#eceae5",gn="#1b1c21",To="#9a9fa8",tn=(...n)=>{const t=new Ie;return t.add(...n.flat().filter(Boolean)),t};function Ya(n,t=.75){return`#${new Wt(n).multiplyScalar(t).getHexString()}`}function Di(n,t,e,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(G(Qt(o,o*.8,e,i,10),a*(n/2-s),0,l*(t/2-s)));return r}function xf(n,t,e,i){const s=it(e,{rough:1}),o=it(Ya(e,.82),{rough:1}),r=.2,a=n-r*2,l=[...Di(n,t,.1,it(gn,{rough:.5}),.08),G(Q(n,.2,t,o,{r:.05}),0,.1,0),G(Q(a,.52,.24,o,{r:.09}),0,.3,-t/2+.12)];for(const c of[-1,1])l.push(G(Q(r,.36,t,o,{r:.08}),c*(n/2-r/2),.3,0));const u=a/i;for(let c=0;c<i;c++){const h=-a/2+u*(c+.5);l.push(G(Q(u-.02,.17,t-.3,s,{r:.06}),h,.3,.1));const d=G(Q(u-.04,.36,.16,s,{r:.07}),h,.46,-t/2+.3);d.rotation.x=-.14,l.push(d)}return tn(l)}function Ea(n=gn){const t=it(n,{rough:.7}),e=G(Q(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,tn(...Di(.42,.42,.44,t,.04,.015),G(Q(.44,.05,.44,t,{r:.02}),0,.42,0),e)}const yf=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],Mf=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],bf=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function Ta({pose:n="stand",look:t=0,shirt:e,pants:i="#232a3a"}={}){const s=it(e||yf[t%yf.length],{rough:.85}),o=it(i,{rough:.85}),r=it(Mf[t%Mf.length],{rough:.7}),a=it(bf[t%bf.length],{rough:.9}),l=it("#141414",{rough:.6}),u=new re(new Ui(.105,18,14),r),c=new re(new Ui(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new Ie;return n==="sit"?(h.add(G(Q(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),G(Q(.3,.47,.12,o,{r:.04}),0,.02,.36),G(Q(.3,.05,.22,l,{r:.02}),0,0,.42),G(Q(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),G(Q(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),G(Q(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),G(Q(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),G(Q(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),G(Q(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),u.position.set(0,.49+.8,-.05)):(h.add(G(Q(.13,.82,.15,o,{r:.05}),-.085,.03,0),G(Q(.13,.82,.15,o,{r:.05}),.085,.03,0),G(Q(.14,.05,.26,l,{r:.02}),-.085,0,.04),G(Q(.14,.05,.26,l,{r:.02}),.085,0,.04),G(Q(.4,.6,.23,s,{r:.08}),0,.82,0),G(Q(.085,.58,.1,s,{r:.04}),-.245,.84,0),G(Q(.085,.58,.1,s,{r:.04}),.245,.84,0),G(Q(.08,.08,.08,r,{r:.03}),0,1.4,0)),u.position.set(0,1.56,0)),c.position.copy(u.position).add(new K(0,.012,-.012)),h.add(u,c),h}function WM(n){return[G(Q(n,.04,.65,it(_s,{rough:.55}),{r:.012}),0,.72,0),...Di(n,.65,.72,it(gn),.06,.02),G(Q(.56,.34,.025,it(gn,{rough:.3}),{r:.008}),0,.86,-.18),G(Q(.2,.1,.12,it(gn),{r:.008}),0,.76,-.18)]}function Is(n,t,e,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(G(Q(.008,t,.006,o,{r:0}),-n/2+n/s*a,e,i));return r}const o0={rug({size:n=[2,1.4],color:t="#3b4a66"}){const e=tn(G(Q(n[0],.016,n[1],it(t,{rough:1}),{r:.006}),0,0,0),G(Q(n[0]-.24,.018,n[1]-.24,it(Ya(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:n=2.2,color:t="#8b93a7"}){const e=xf(n,.95,t,n>2?3:2),i=G(Q(.36,.36,.12,it("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),e.add(i),e},armchair({color:n="#c28a5a"}){return xf(.92,.88,n,1)},coffeeTable({width:n=1.1}){const t=it(_s,{rough:.6});return tn(G(Q(n,.04,.58,t,{r:.015}),0,.36,0),G(Q(n-.16,.02,.44,it(gn,{rough:.5}),{r:.008}),0,.14,0),...Di(n,.58,.36,it(gn,{rough:.5}),.07,.015),G(Q(.24,.035,.17,it("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),G(Qt(.05,.04,.09,it(Zi,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const t=n*.84,e=t*.5625,i=new li({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return tn(G(Q(n,.36,.4,it(Eo,{rough:.6}),{r:.015}),0,.1,0),...Di(n,.4,.1,it(gn),.08,.015),...Is(n,.3,.13,.2,3,it(gn)),G(Q(t+.03,e+.03,.035,it(gn,{rough:.4}),{r:.008}),0,.72,-.15),G(Q(t-.02,e-.02,.01,i,{r:0}),0,.745,-.129),G(Q(.5,.07,.09,it("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return tn(G(Q(n,.36,.4,it(Eo,{rough:.6}),{r:.015}),0,.1,0),...Di(n,.4,.1,it(gn),.08,.015),...Is(n,.3,.13,.2,3,it(gn)))},sideboard({width:n=1.6}){return tn(...Di(n,.42,.16,it(gn),.07,.015),G(Q(n,.6,.42,it(_s,{rough:.6}),{r:.015}),0,.16,0),...Is(n,.54,.19,.21,4,it(Eo)),G(Qt(.07,.05,.26,it("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),G(Q(.3,.05,.2,it("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:t=6}){const i=it("#b48d63",{rough:.55}),s=tn(G(Q(n,.05,.95,i,{r:.02}),0,.71,0),...Di(n,.95,.71,it(gn,{rough:.5}),.1,.028),G(Qt(.16,.1,.07,it(Zi,{rough:.4})),0,.76,0)),o=Math.ceil(t/2);for(let r=0;r<t;r++){const a=r<o?1:-1,l=r<o?r:r-o,u=r<o?o:t-o,c=Ea("#2b2e37");c.position.set(-n/2+n/u*(l+.5),0,a*(.95/2+.12)),c.rotation.y=a>0?Math.PI:0,s.add(c)}return s},island({width:n=2,stools:t=3}){const e=tn(G(Q(n-.12,.88,.62,it("#39424f",{rough:.7}),{r:.015}),0,0,-.04),G(Q(n,.05,.86,it("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<t;i++){const s=-n/2+n/t*(i+.5);e.add(tn(G(Qt(.16,.16,.012,it(gn,{rough:.4})),s,0,.62),G(Qt(.015,.015,.64,it(To,{rough:.3,metal:.8}),10),s,0,.62),G(Qt(.17,.15,.05,it("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:n=3,upper:t=!0}){const e=it("#e4e1da",{rough:.6}),i=it("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=tn(G(Q(n,.86,.6,e,{r:.008}),0,0,0),...Is(n,.78,.06,.3,s,i),G(Q(n+.02,.04,.63,it("#33363d",{rough:.35}),{r:.008}),0,.86,.005),G(Q(.58,.012,.5,it("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),G(Q(.5,.012,.38,it(To,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),G(Qt(.015,.015,.24,it(To,{rough:.25,metal:.9}),10),n/4,.9,-.22));return t&&o.add(G(Q(n,.72,.35,e,{r:.008}),0,1.48,-.125),...Is(n,.66,1.51,.05,s,i),G(Q(.7,.1,.42,it("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=it("#c5c9d0",{rough:.35,metal:.5});return tn(G(Q(.7,1.92,.68,n,{r:.025}),0,0,0),G(Q(.66,.008,.005,it("#7c8088"),{r:0}),0,1.25,.34),G(Q(.02,.5,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),G(Q(.02,.4,.03,it("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:t="#7f8fb5"}){const i=it("#f1efea",{rough:1}),s=tn(G(Q(n+.1,.26,2.1+.04,it(Eo,{rough:.7}),{r:.03}),0,.04,0),G(Q(n+.16,1.02,.1,it(Ya(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),G(Q(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),G(Q(n+.05,.13,2.1*.63,it(t,{rough:1}),{r:.06}),0,.4,2.1*.17),G(Q(n+.06,.05,.3,it(Ya(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=G(Q(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return tn(G(Q(.46,.44,.4,it(_s,{rough:.6}),{r:.015}),0,.06,0),...Di(.46,.4,.06,it(gn),.06,.014),G(Q(.4,.006,.005,it(Eo),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const t=tn(...Di(n,.45,.1,it(gn),.06,.015),G(Q(n,.74,.45,it(Zi,{rough:.6}),{r:.015}),0,.1,0),G(Qt(.09,.07,.18,it("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let e=1;e<3;e++)t.add(G(Q(n-.06,.006,.005,it("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:n=1.2}){const t=bs(Math.round(n*1e3)),e=[it("#3f7d52",{rough:.9}),it("#4f9462",{rough:.9}),it("#35694a",{rough:.9})],i=tn(G(Qt(.17,.12,.3,it("#d7d0c4",{rough:.8})),0,0,0),G(Qt(.15,.15,.02,it("#3a2c22",{rough:1})),0,.285,0),G(Qt(.015,.02,n*.55,it("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),u=t()*Math.PI*2,c=new re(new wd(.13+t()*.1,1),e[o%3]);c.position.set(Math.cos(u)*l*t(),a,Math.sin(u)*l*t()),c.scale.y=.75+t()*.3,i.add(c)}return i},vanity({width:n=1}){const t=new li({color:"#b9c7dc",roughness:.12,metalness:.9});return tn(G(Q(n,.62,.48,it(_s,{rough:.6}),{r:.012}),0,.2,0),...Is(n,.56,.23,.24,2,it(Eo)),G(Q(n+.03,.04,.5,it(Zi,{rough:.25}),{r:.012}),0,.82,0),G(Qt(.19,.15,.1,it(Zi,{rough:.2})),0,.86,.02),G(Qt(.012,.012,.2,it(To,{rough:.2,metal:.9}),10),0,.86,-.18),G(Q(n*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return tn(G(Q(1.7,.56,.78,it(Zi,{rough:.25}),{r:.1}),0,0,0),G(Q(1.5,.02,.58,it("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),G(Qt(.014,.014,.2,it(To,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=it(Zi,{rough:.25}),t=G(Qt(.19,.13,.4,n),0,0,.1);t.scale.z=1.25;const e=G(Qt(.2,.2,.03,n),0,.4,.1);return e.scale.z=1.25,tn(G(Q(.38,.78,.17,n,{r:.03}),0,0,-.24),t,e)},desk({width:n=1.4,staff:t=!1,look:e=0}){const i=Ea("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...WM(n),i];if(t){const o=Ta({pose:"sit",look:e});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return tn(...s)},person({pose:n="stand",look:t=0,shirt:e,pants:i}){return n!=="sit"?Ta({pose:n,look:t,shirt:e,pants:i}):tn(Ea("#2b2e37"),Ta({pose:n,look:t,shirt:e,pants:i}))},wardrobe({width:n=1.6,height:t=2.1}){return tn(G(Q(n,t,.6,it(Zi,{rough:.6}),{r:.015}),0,0,0),...Is(n,t-.08,.04,.3,Math.max(2,Math.round(n/.55)),it("#b9b6ae")))},bookshelf({width:n=1,height:t=1.8}){const e=bs(Math.round(n*100+t*7)),i=it(_s,{rough:.6}),s=tn(G(Q(n,t,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(G(Q(.03,t,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(t-.03)*(a/o);if(s.add(G(Q(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let u=-n/2+.06;for(;u<n/2-.12;){const c=.03+e()*.04,h=.2+e()*.1;s.add(G(Q(c,h,.2,it(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),u+c/2,l+.03,0)),u+=c+.004,e()<.12&&(u+=.12)}}return s},counter({width:n=2.4,depth:t=1.6,staff:e=!1,look:i=1}){const s=it(Zi,{rough:.45}),o=it(_s,{rough:.5}),r=t/2,a=Ea("#2b2e37");return a.position.z=r-1,tn(G(Q(n,1.08,.1,s,{r:.02}),0,0,r-.05),G(Q(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),G(Q(.1,1.08,t,s,{r:.02}),-n/2+.05,0,0),G(Q(.1,1.08,t,s,{r:.02}),n/2-.05,0,0),G(Q(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),G(Q(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),G(Q(.5,.32,.025,it(gn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...e?[G(Ta({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:t=.9,height:e=1.78}){const i=t/2,s=it("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return tn(G(Q(n,e-.09,t,it("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),G(Q(n*.62,e*.17,.02,s,{r:.005}),0,e*.58,i+.012),G(Q(n*.7,.04,.16,it(To,{rough:.35,metal:.6}),{r:.01}),0,e*.47,i+.07),G(Q(n+.016,.09,t+.016,it("#1f4e9c",{rough:.4}),{r:.02}),0,e-.09,0))},stairs({width:n=1,depth:t=2.8,height:e=2.9}){const i=Math.max(3,Math.round(e/.18)),s=e/i,o=t/i,r=it("#d9d4cb",{rough:.9}),a=it(_s,{rough:.6}),l=new Ie;for(let f=0;f<i;f++){const m=t/2-o*(f+.5);l.add(G(Q(n,s*f+s-.03,o,r,{r:0}),0,0,m)),l.add(G(Q(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,m))}const u=it(gn,{rough:.5}),c=Math.atan2(e,t),h=Math.hypot(e,t),d=G(Q(.04,.04,h,u,{r:.015}),n/2-.03,e/2+.9,0);d.rotation.x=c,l.add(d);for(const f of[.1,.5,.9])l.add(G(Q(.025,.9,.025,u,{r:0}),n/2-.03,e*f,t/2-t*f));return l}},al=Object.keys(o0);function $M(n){const t=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"tvStand":return[t||1.5,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,n.depth||2.8];case"counter":return[t||2.4,n.depth||1.6];case"atm":return[t||.8,n.depth||.9];case"person":return[.5,.5];default:return[.6,.6]}}function XM(n){const t=new Ie;for(const e of n){const i=o0[e.type];if(!i||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}const s=i(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=as.degToRad(e.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o,r.receiveShadow=!0)}),t.add(s)}return t}const mc=n=>n==null?[]:Array.isArray(n)?n:[n],gc=n=>n.split(".")[1]||"",qM=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),YM={s:1,sec:1,min:60,h:3600};function Sf(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const t=n.split(":").map(Number);return t.some(e=>!Number.isFinite(e))?null:t.length===3?t[0]*3600+t[1]*60+t[2]:t.length===2?t[0]*3600+t[1]*60:t[0]}if(typeof n=="object"){const t=e=>Number(n[e])||0;return t("days")*86400+t("hours")*3600+t("minutes")*60+t("seconds")+t("milliseconds")/1e3}return null}async function KM(n){const t=Ye(),e=new Map;if(!t?.states)return e;const i=t.states,s=t.entities||{},o=new Map;for(const[p,g]of Object.entries(s))g?.device_id&&o.set(g.device_id,[...o.get(g.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,u=Object.keys(i).filter(p=>p.startsWith("automation.")),c=await Promise.all(u.map(p=>t.callWS?.({type:"automation/config",entity_id:p}).then(g=>[p,g?.config],()=>[p,null])));let h=null;if(c.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await t.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,m=p=>mc(p).map(f).filter(Boolean),_=(p,g)=>{const b=p.action??p.service;return typeof b=="string"&&/\.turn_off$/.test(b)?[...m(p.target?.entity_id),...m(p.entity_id),...m(p.data?.entity_id)].includes(g):p.type==="turn_off"&&f(p.entity_id)===g};for(const[p,g]of c){if(!g)continue;const b=mc(g.actions??g.action).filter(R=>R&&R.enabled!==!1);for(const R of mc(g.triggers??g.trigger)){if(!R||R.enabled===!1)continue;const M=R.trigger??R.platform;if(M==="state"&&String(R.to)==="on"||M==="device"&&R.type==="turned_on")for(const P of m(R.entity_id)){const z=b.findIndex(S=>_(S,P));if(z<0)continue;const E=Sf(R.for);let y=null;if(E)y={mode:"for",delay:E};else{const S=b.slice(0,z).filter(B=>B.delay!=null).reduce((B,k)=>B+(Sf(k.delay)??NaN),0);S>0&&(y={mode:"delay",delay:S})}y&&l.set(P,[...l.get(P)||[],{...y,automation:p,name:i[p]?.attributes?.friendly_name||g.alias||p}])}}}for(const p of n.lights){const g=p.link?.service==="homeassistant"?p.link.id:null;if(!g)continue;const b=r(g),R=gc(g),M=(S,B)=>b.find(k=>a(k)===S)||(i[B]?B:null),C={entity:g,autos:l.get(g)||[]},P=M("auto_off_at",`sensor.${R}_auto_off_at`);P&&(C.tplink={at:P,enabled:M("auto_off_enabled",`switch.${R}_auto_off_enabled`),minutes:M("auto_off_minutes",`number.${R}_turn_off_in`)});const z=b.filter(S=>S.startsWith("number.")&&/timer|countdown/i.test(`${S} ${s[S]?.name||""}`)),E=(S,B)=>{let k=0;for(;k<S.length&&S[k]===B[k];)k++;return k},y=z.sort((S,B)=>E(gc(B),R)-E(gc(S),R))[0];y&&(C.countdown=y),(C.tplink||C.countdown||C.autos.length)&&e.set(p.id,C)}return e}function ZM(n,t,e=Date.now(),i=new Map){const s=t[n.entity];if(!qM(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||t[n.tplink.enabled]?.state==="on")){const l=Date.parse(t[n.tplink.at]?.state),u=Number(t[n.tplink.minutes]?.state);l>e&&o.push({ends:l,total:Number.isFinite(u)&&u>0?u*60:0,how:"Auto-off"})}if(n.countdown){const l=t[n.countdown],u=Number(l?.state)*(YM[l?.attributes?.unit_of_measurement]||1);if(u>0){const c=Date.parse(l.last_updated)+u*1e3,h=i.get(n.countdown),d=h&&h.since===s.last_changed?Math.max(h.total,u):u;i.set(n.countdown,{since:s.last_changed,total:d}),c>e&&o.push({ends:c,total:d,how:"Timer"})}}for(const l of n.autos){const u=t[l.automation];if(!u||u.state!=="on")continue;let c=null;if(l.mode==="for")c=Date.parse(s.last_changed)+l.delay*1e3;else if(u.attributes?.current>0){const h=Date.parse(u.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(c=h+l.delay*1e3)}c>e&&o.push({ends:c,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,u)=>l.ends-u.ends)[0],a=(r.ends-e)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function r0(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function JM(n){n=Math.max(0,Math.ceil(n));const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return t?`${t}:${s(e)}:${s(i)}`:`${e}:${s(i)}`}function vc(n){const t=Math.floor(n/3600),e=Math.round(n%3600/60);return[t?`${t} h`:"",e?`${e} min`:""].filter(Boolean).join(" ")||"0 min"}function jM(n,{sources:t,tick:e},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await KM(n)}catch{s=new Map}r||t?.(s)};a();const l=setInterval(a,600*1e3),u=setInterval(()=>{const c=Ye()?.states;if(!c||!s.size)return;const h=new Map;for(const[d,f]of s){const m=ZM(f,c,Date.now(),o);m&&h.set(d,m)}e?.(h)},i);return()=>{r=!0,clearInterval(u),clearInterval(l)}}const Aa=128,QM=.024;function t2(){const n=document.createElement("canvas");n.width=n.height=Aa;const t=n.getContext("2d"),e=new Gi(n);e.colorSpace=hn;const i=new Lr(new Oo({map:e,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(QM),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=r0(r.left),u=r.left<60,c=`${l}|${Math.round(a*240)}|${u}`;if(c===s)return!1;s=c;const h=Aa/2;return t.clearRect(0,0,Aa,Aa),t.beginPath(),t.arc(h,h,60,0,Math.PI*2),t.fillStyle="rgba(12, 16, 24, 0.82)",t.fill(),t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(h,h,50,0,Math.PI*2),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke(),t.beginPath(),t.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),t.strokeStyle=u?"#ff8a5c":"#ffc24d",t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,t.fillText(l,h,h-6),t.font="600 17px system-ui, sans-serif",t.globalAlpha=.7,t.fillText("off in",h,h+24),t.globalAlpha=1,e.needsUpdate=!0,!0}return{sprite:i,set:o}}const a0=1200,Ir=n=>n==null?"none":n<800?"good":n<1200?"fair":n<2e3?"poor":"bad",wf={none:"#8d96a8",good:"#3ccf7a",fair:"#f3c13a",poor:"#ff8a2a",bad:"#ff3b3b"},or=[[2200,new Wt("#ff9438")],[3e3,new Wt("#ffbd7a")],[4200,new Wt("#ffe2c2")],[6500,new Wt("#dfe9ff")]];function e2(n,t=new Wt){const e=Math.min(6500,Math.max(2200,n));for(let i=0;i<or.length-1;i++){const[s,o]=or[i],[r,a]=or[i+1];if(e<=r)return t.copy(o).lerp(a,(e-s)/(r-s))}return t.copy(or[or.length-1][1])}function Ka(n,t=new Wt){return n.color?t.set(n.color):e2(n.temp,t)}const Ji="#23262e";function Ae(){return new li({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Ao(n,t){const e=new Yp(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=n,e.userData.canShadow=!0,e}function dn(n,t,{shadow:e=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new bl(16777215,0,i,2);return r.position.set(s,t,o),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const n2={ceiling(n,t){const e=n.y??t-.14;return{parts:[G(Qt(.012,.012,t-e-.05,it(Ji),8),0,e+.05,0)],glow:[G(Qt(.27,.27,.055,Ae(),40),0,e,0)],lights:[Ao(n.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(n,t){const e=n.y??1.8,i=new re(new Ui(.17,32,20),Ae());return i.position.set(0,e,0),{parts:[G(Qt(.006,.006,t-e-.15,it(Ji),6),0,e+.15,0),G(Qt(.04,.05,.05,it(Ji,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[i],lights:[Ao(n.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(n,t){const e=n.y??t-.16,i=[-.32,0,.32].map(s=>G(Qt(.055,.045,.1,Ae(),20),s,e-.05,0));return{parts:[G(Q(.95,.03,.05,it(Ji,{rough:.5}),{r:.01}),0,e+.05,0)],glow:i,lights:[Ao(n.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(n){const t=Qt(.14,.19,.3,Ae(),32);return{parts:[G(Qt(.15,.16,.025,it(Ji,{rough:.4,metal:.5})),0,0,0),G(Qt(.011,.011,1.3,it(Ji,{rough:.4,metal:.5}),8),0,.02,0)],glow:[G(t,0,1.28,0)],lights:[dn(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const t=n.y??.5;return{parts:[G(Qt(.065,.075,.02,it(Ji,{rough:.4,metal:.5})),0,t,0),G(Qt(.01,.01,.18,it(Ji,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[G(Qt(.085,.125,.17,Ae(),28),0,t+.18,0)],lights:[dn(n.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},strip(n){const t=n.y??1,e=n.length??1,i=Math.max(1,Math.round(e/1)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(dn((n.intensity??1.6)/i,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[G(Q(e,.022,.022,Ae(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}},chandelier(n,t){const e=n.y??t-.75,i=it("#c9a25a",{rough:.28,metal:.85}),s=Ae(),o=[G(Qt(.008,.008,t-e-.12,i,8),0,e+.12,0),G(Qt(.07,.03,.06,i,20),0,t-.06,0),G(new re(new Ui(.075,24,16),i),0,e+.05,0),G(Qt(.02,.05,.12,i,16),0,e-.1,0)],r=new re(new mi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(G(r,0,e-.02,0));const a=[],l=6;for(let u=0;u<l;u++){const c=u/l*Math.PI*2,h=Math.cos(c)*.4,d=Math.sin(c)*.4,f=Q(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-c,o.push(G(f,0,e+.03,0)),o.push(G(Qt(.028,.02,.05,i,14),h,e+.03,d));const m=new re(new Ui(.038,16,12),s);m.scale.y=1.35,a.push(G(m,h,e+.12,d))}for(let u=0;u<12;u++){const c=(u+.5)/12*Math.PI*2,h=new re(new Ed(.022),s);h.scale.y=1.8,a.push(G(h,Math.cos(c)*.4,e-.09,Math.sin(c)*.4))}return{parts:o,glow:a,lights:[dn(n.intensity??9,e+.05)],hit:[1,.9,1,e]}},sconce(n){const t=n.y??1.8,e=it("#b8925a",{rough:.35,metal:.75});return{parts:[G(Q(.07,.16,.02,e,{r:.006}),0,t-.08,.11),G(Q(.03,.025,.07,e,{r:.004}),0,t-.012,.14)],glow:[G(Qt(.05,.05,.2,Ae(),24),0,t-.1,.2)],lights:[dn(n.intensity??1.6,t+.14,{shadow:!1,distance:2.6,z:.2}),dn(n.intensity??1.6,t-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,t]}},mirror(n){const t=n.y??1.95,e=n.length??.8,i=Math.max(1,Math.round(e/.8)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(dn((n.intensity??2.2)/i,t-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[G(Q(e,.045,.04,it("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,t-.0225,.12)],glow:[G(Q(e-.02,.014,.012,Ae(),{r:.004}),0,t-.04,.142)],lights:s,hit:[e+.2,.3,.4,t]}},track(n,t){const e=n.y??t-.03,i=n.length??2,s=it("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[G(Q(i,.035,.045,s,{r:.006}),0,e-.035,0)],a=[];for(let c=0;c<o;c++){const h=-i/2+i/o*(c+.5);r.push(G(Qt(.008,.008,.05,s,8),h,e-.085,0)),r.push(G(Qt(.035,.04,.12,s,18),h,e-.2,0)),a.push(G(Qt(.03,.03,.006,Ae(),18),h,e-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),u=[];for(let c=0;c<l;c++){const h=-i/2+i/l*(c+.5),d=Ao((n.intensity??18)/l,e-.22);d.position.x=h,d.target.position.x=h,c>0&&(d.castShadow=!1,d.userData.canShadow=!1),u.push(d)}return{parts:r,glow:a,lights:u,hit:[i+.2,.4,.4,e-.15]}},linear(n,t){const e=n.y??t-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(dn((n.intensity??4)/s,e-.18,{shadow:!1,distance:4,x:a}))}return{parts:[G(Q(i,.02,.07,it("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,e-.02,0)],glow:[G(Q(i-.02,.008,.05,Ae(),{r:.002}),0,e-.026,0)],lights:o,hit:[i+.2,.35,.4,e-.1]}},cove(n,t){const e=n.y??t-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(dn((n.intensity??2)/s,e+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[G(Q(i,.1,.035,it("#ece9e2",{rough:.9}),{r:.004}),0,e,.05),G(Q(i,.02,.16,it("#ece9e2",{rough:.9}),{r:.004}),0,e,-.03)],glow:[G(Q(i-.04,.012,.012,Ae(),{r:.003}),0,e+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,e]}},garden(n){const t=n.y??0,e=it("#2b2e33",{rough:.55,metal:.35});return{parts:[G(Qt(.05,.06,.5,e,20),0,t,0),G(Qt(.075,.075,.025,e,24),0,t+.58,0)],glow:[G(Qt(.052,.052,.08,Ae(),20),0,t+.5,0)],lights:[dn(n.intensity??1.4,t+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,t+.3]}},downlight(n,t){const e=n.y??t-.01;return{parts:[G(Qt(.065,.065,.012,it("#e9e9ea",{rough:.4}),28),0,e-.012,0)],glow:[G(Qt(.047,.047,.006,Ae(),24),0,e-.017,0)],lights:[Ao(n.intensity??8,e-.03)],hit:[.35,.3,.35,e-.08]}},pictureLight(n){const t=n.y??2,e=n.length??.6,i=it("#b8925a",{rough:.3,metal:.8}),s=Q(.02,.02,.14,i,{r:.006});return{parts:[G(Q(.06,.08,.015,i,{r:.006}),0,t-.04,.11),G(s,0,t-.01,.18),G(Q(e,.03,.06,i,{r:.012}),0,t-.015,.26)],glow:[G(Q(e-.04,.006,.03,Ae(),{r:.002}),0,t-.021,.255)],lights:[dn(n.intensity??1.1,t-.15,{shadow:!1,distance:1.8,z:.2})],hit:[e+.2,.3,.4,t]}},stepLight(n){const t=n.y??.3;return{parts:[G(Q(.12,.07,.015,it("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,t-.035,.11)],glow:[G(Q(.09,.012,.01,Ae(),{r:.003}),0,t-.026,.118)],lights:[dn(n.intensity??.6,t-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,t]}},uplight(n){const t=n.y??0;return{parts:[G(Qt(.075,.075,.012,it("#8d9299",{rough:.35,metal:.8}),28),0,t,0)],glow:[G(Qt(.055,.055,.014,Ae(),24),0,t+.001,0)],lights:[dn(n.intensity??1.4,t+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,t+.1]}},lantern(n){const t=n.y??2.1,e=it("#1f2125",{rough:.5,metal:.4}),i=Qt(.01,.13,.08,e,4);return i.rotation.y=Math.PI/4,{parts:[G(Q(.06,.16,.02,e,{r:.006}),0,t-.08,.11),G(Q(.03,.03,.1,e,{r:.006}),0,t+.02,.16),G(Q(.17,.02,.17,e,{r:.004}),0,t-.3,.27),G(i,0,t-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>G(Q(.015,.26,.015,e,{r:0}),s*.078,t-.28,.27+o*.078))],glow:[G(Q(.13,.22,.13,Ae(),{r:.01}),0,t-.27,.27)],lights:[dn(n.intensity??1.8,t-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,t-.15]}},cluster(n,t){const e=n.y??t-.9,i=it("#1d1f24",{rough:.5}),s=[G(Qt(.12,.12,.025,i,28),0,t-.025,0)],o=[],r=Ae(),a=[0,.18,.08,.26,.12];return a.forEach((l,u)=>{const c=u/a.length*Math.PI*2,h=u===0?0:.17,d=Math.cos(c)*h,f=Math.sin(c)*h,m=e+.15-l;s.push(G(Qt(.004,.004,t-m-.07,i,6),d,m+.07,f)),o.push(G(new re(new Ui(.075,24,16),r),d,m,f))}),{parts:s,glow:o,lights:[dn(n.intensity??7,e)],hit:[.7,.8,.7,e]}},ring(n,t){const e=n.y??t-.8,i=(n.length??.8)/2,s=new re(new mi(i,.022,12,96),Ae());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(G(Qt(.003,.003,t-e,it("#1d1f24"),6),Math.cos(a)*i,e,Math.sin(a)*i))}return{parts:o,glow:[G(s,0,e,0)],lights:[dn(n.intensity??7,e-.05)],hit:[i*2+.2,.4,i*2+.2,e]}},flood(n){const t=n.y??2.6,e=it("#2a2c30",{rough:.45,metal:.5}),i=new Ie;i.add(G(Q(.24,.17,.07,e,{r:.012}),0,-.085,0)),i.add(G(Q(.2,.13,.01,Ae(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,t-.05,.24);const s=i.children[1],o=Ao(n.intensity??14,t-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[G(Q(.05,.05,.14,e,{r:.008}),0,t-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,t-.1]}},evCharger(n){const t=n.y??1.2,e=it("#eceef0",{rough:.35}),i=it("#18191d",{rough:.6}),s=new re(new mi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new re(new mi(.045,.008,8,40),Ae());return{parts:[G(Q(.24,.36,.1,e,{r:.03}),0,t-.18,.16),G(Q(.19,.3,.004,i,{r:.02}),0,t-.15,.211),G(s,.17,t-.06,.16),G(Q(.05,.09,.05,i,{r:.012}),.17,t-.24,.17)],glow:[G(o,0,t+.02,.215)],lights:[dn(.25,t,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,t-.05]}},car(n){if(n.body==="suv")return o2(n);const t=it(n.paint||"#d6d9dc",{rough:.25,metal:.55}),e=it("#1b2633",{rough:.08,metal:.4}),i=it("#141518",{rough:.8}),s=it("#b9bdc3",{rough:.3,metal:.85}),o=[G(Q(1.86,.5,4.6,t,{r:.16}),0,.2,0),G(Q(1.62,.5,2.5,e,{r:.22}),0,.64,-.25),G(Q(1.5,.06,2,t,{r:.03}),0,1.11,-.3),G(Q(1.7,.05,1.2,t,{r:.03}),0,.68,1.55),G(Q(1.66,.12,.04,it("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),G(Q(1.66,.06,.04,it("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const u of[-1,1]){const c=Qt(.34,.34,.24,i,28);c.geometry.translate(0,-.12,0),c.rotation.z=Math.PI/2,o.push(G(c,l*.82,.34,u*1.45));const h=Qt(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(G(h,l*.95,.34,u*1.45))}o.push(G(Q(.08,.06,.2,t,{r:.02}),l*.95,.78,.55))}const r=Q(.02,.09,.14,Ae(),{r:.01}),a=Q(1.2,.015,.02,Ae(),{r:.006});return{parts:o,glow:[G(r,-.935,.66,-1.5),G(a,0,.74,.7)],lights:[dn(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,t){const e=n.length??2.4,i=n.y??t-.08,s=it(n.color||"#d8cbb8",{rough:.95}),o=Qt(.014,.014,e+.2,it("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(e+.2)/2,0),o.rotation.z=Math.PI/2;const r=u=>{const c=new Ie,h=8,d=e/2/h;for(let f=0;f<h;f++){const m=(f+.5)*d*-u;c.add(G(Q(d*1.08,i-.04,.025,s,{r:.008}),m,.02,.2+(f%2?.025:-.005)))}return c.position.x=u*e/2,c.userData.anim=!0,c},a=r(-1),l=r(1);return{parts:[G(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:u=>{const c=1-.82*u;a.scale.x=c,l.scale.x=c},hit:[e,i,.5,i/2]}},shutter(n){const t=n.length??1.4,e=n.y??2.25,i=n.drop??1.4,s=it("#e6e4df",{rough:.5}),o=it("#d9d7d1",{rough:.55}),r=.06,a=Math.max(1,Math.round(i/r)),l=new Ie;l.userData.anim=!0;const u=[];for(let h=0;h<a;h++){const d=G(Q(t,r-.008,.02,o,{r:.006}),0,e-.18-(h+1)*r,.2);u.push(d),l.add(d)}const c=G(Q(t,.035,.03,s,{r:.008}),0,0,.2);return l.add(c),{parts:[G(Q(t+.08,.18,.22,s,{r:.02}),0,e-.18,.21),G(Q(.03,i,.04,s,{r:.006}),-t/2-.015,e-.18-i,.2),G(Q(.03,i,.04,s,{r:.006}),t/2+.015,e-.18-i,.2),l],glow:[],lights:[],cover:h=>{const d=Math.round(a*(1-h));u.forEach((f,m)=>{f.visible=m<d}),c.position.y=e-.18-d*r-.035},hit:[t+.2,i+.2,.5,e-i/2]}},switch(n){const t=n.y??1.2;return{parts:[G(Q(.085,.125,.012,it("#ecebe6",{rough:.5}),{r:.006}),0,t-.0625,.11)],glow:[G(Q(.032,.062,.014,Ae(),{r:.004}),0,t-.031,.12)],lights:[],hit:[.32,.34,.32,t]}},outlet(n){const t=n.y??.3,e=it("#3a3d44",{rough:.6});return{parts:[G(Q(.075,.12,.012,it("#ecebe6",{rough:.5}),{r:.006}),0,t-.06,.11),G(Q(.03,.028,.004,e,{r:.003}),0,t+.014,.118),G(Q(.03,.028,.004,e,{r:.003}),0,t-.042,.118)],glow:[G(Q(.012,.012,.006,Ae(),{r:.002}),.026,t+.042,.12)],lights:[],hit:[.3,.32,.3,t]}},ceilingFan(n,t){const e=n.y??t-.42,i=it("#9aa0a8",{rough:.35,metal:.7}),s=new Ie;for(let o=0;o<4;o++){const r=G(Q(.62,.012,.13,it("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new Ie;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=e+.08,{parts:[G(Qt(.012,.012,t-e-.12,i,8),0,e+.12,0),G(Qt(.11,.13,.1,i,24),0,e+.04,0),s],glow:n.hasLight===!1?[]:[G(new re(new Ui(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),Ae()),0,e+.04,0)],lights:n.hasLight===!1?[]:[dn(n.intensity??6,e-.1)],spin:s,hit:[1.2,.5,1.2,e+.05]}},floorFan(n){const t=n.y??0,e=t+.2,i=.16,s=it("#1c1e22",{rough:.55}),o=it("#2c3036",{rough:.45,metal:.3}),r=(_,p,g,b,R)=>{const M=new re(_,p);return M.position.set(g,b,R),M},a=(_,p,g,b=o)=>r(new mi(_,p,6,48),b,0,e,g),l=r(new wn(i,i,.11,48,1,!0),s,0,e,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=ri;const u=_=>Array.from({length:8},(p,g)=>{const b=r(new wn(.0025,.0025,i*2-.01,4),o,0,e,_);return b.rotation.z=g*Math.PI/8,b}),c=r(new wn(.065,.075,.07,28),s,0,e,-.085);c.rotation.x=Math.PI/2;const h=r(new wn(.035,.035,.008,24),it("#3a3e46",{rough:.4,metal:.4}),0,e,.06);h.rotation.x=Math.PI/2;const d=new Ie;for(let _=0;_<3;_++){const p=new Ie;p.add(G(Q(.12,.075,.006,it("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=_*Math.PI*2/3,d.add(p)}d.position.set(0,e,.012);const f=_=>G(Q(.022,e-t+.01,.035,s,{r:.008}),_,t+.02,0),m=_=>{const p=r(new wn(.026,.026,.02,20),o,_,e,0);return p.rotation.z=Math.PI/2,p};return{parts:[G(Q(.38,.035,.2,s,{r:.016}),0,t,-.01),G(Qt(.022,.022,.014,o,20),.12,t+.035,.05),f(-i-.014),f(i+.014),m(-i-.03),m(i+.03),l,c,h,d,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...u(.055),a(i,.008,-.055),a(.11,.003,-.055),...u(-.055)],glow:[],lights:[],spin:d,spinAxis:"z",hit:[.45,.45,.35,e]}},fan(n){const t=it(Ji,{rough:.5,metal:.3}),e=new Ie;for(let i=0;i<3;i++){const s=new Ie;s.add(G(Q(.16,.06,.01,it("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,e.add(s)}return e.position.set(0,1.05,.08),{parts:[G(Qt(.16,.18,.03,t,24),0,0,0),G(Qt(.015,.015,.97,t,8),0,.03,0),G(Qt(.07,.07,.12,t,20),0,1,0),G(new re(new mi(.2,.008,6,40),t),0,1.05,.09),e],glow:[G(Q(.02,.02,.01,Ae()),0,.98,.07)],lights:[],spin:e,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const t=n.y??.95,e=n.length??1.25,i=new li({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new Tl;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[G(Q(e+.03,e*.58,.04,it("#15171c",{rough:.4}),{r:.01}),0,t-e*.29,0),...n.surface?[G(Q(.3,.02,.18,it("#15171c",{rough:.4}),{r:.006}),0,t-e*.29-.03,.02),G(Q(.06,.03,.03,it("#15171c",{rough:.4})),0,t-e*.29-.03,0)]:[]],glow:[G(Q(e,e*.55,.01,i,{r:.004}),0,t-e*.275,.022)],glowScale:s?.42:.3,lights:[dn(n.intensity??1.2,t,{shadow:!1,distance:3,z:.4})],hit:[e+.2,e*.65,.4,t]}},soundbar(n){const t=n.y??.55,e=n.length??1.2;return{parts:[G(Q(e,.065,.12,it("#16181d",{rough:.55}),{r:.025}),0,t-.0325,0),G(Q(e-.04,.045,.004,it("#23262d",{rough:.9}),{r:.01}),0,t-.022,.061)],glow:[G(Q(.05,.008,.004,Ae(),{r:.002}),e*.3,t-.014,.064)],lights:[],hit:[e+.2,.35,.4,t+.03]}},speaker(n){const t=n.y??.9,e=it("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[G(Qt(.11,.12,.02,e,20),0,0,0),G(Qt(.012,.012,t-.1,e,8),0,.02,0)],G(Q(.14,.2,.13,e,{r:.015}),0,t-.1,0),G(Qt(.045,.045,.006,it("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,t-.03,.066),G(Qt(.018,.018,.006,it("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,t+.045,.066)],glow:[G(Q(.012,.012,.004,Ae()),.045,t+.08,.066)],lights:[],hit:[.4,t+.3,.4,(t+.3)/2]}},washer(n){return Ef(n,"#9cc8ff")},fridge(){const n=it("#c5c9d0",{rough:.35,metal:.5}),t=it("#70747c",{metal:.7,rough:.3});return{parts:[G(Q(.7,1.92,.68,n,{r:.025}),0,0,0),G(Q(.66,.008,.005,it("#7c8088"),{r:0}),0,1.25,.34),G(Q(.02,.5,.03,t,{r:.008}),-.26,1.34,.35),G(Q(.02,.4,.03,t,{r:.008}),-.26,.76,.35)],glow:[G(Q(.06,.02,.006,Ae(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return Ef(n,"#ffc48a")},presence(n){const t=n.y??1;return{parts:[G(Q(.07,.05,.025,it("#e9ebee",{rough:.5}),{r:.008}),0,t-.025,0)],glow:[G(Q(.012,.012,.004,Ae(),{r:.002}),.02,t+.008,.014)],lights:[],hit:[.35,.35,.35,t]}},leak(){const n=it("#eef0f2",{rough:.45}),t=new re(new xl(.5,40),new li({color:"#2f8fff",emissive:"#0a3a8a",roughness:.05,metalness:.2,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.rotation.x=-Math.PI/2,t.position.y=.03,t.visible=!1,t.userData.anim=!0,t.material.userData.live=!0,{parts:[G(Qt(.045,.05,.024,n),0,0,0),t],glow:[G(Qt(.012,.012,.004,Ae(),16),0,.024,0)],lights:[],hit:[.35,.25,.35,.05],fx:e=>{t.visible=e>.01,t.material.opacity=.55*Math.min(1,e*1.5),t.scale.setScalar(.25+.75*e)}}},gas(n){const t=n.y??2.1,e=it("#eceef0",{rough:.4}),i=it("#b9bec6",{rough:.6});return{parts:[G(Q(.1,.13,.045,e,{r:.012}),0,t-.065,.13),G(Q(.06,.05,.004,i,{r:.004}),0,t-.045,.153)],glow:[G(Q(.016,.016,.006,Ae(),{r:.003}),0,t+.03,.153)],lights:[],hit:[.35,.38,.35,t]}},co2(n){const t=n.y??1.5;return{parts:[G(Q(.11,.11,.03,it("#f1f2f4",{rough:.4}),{r:.014}),0,t-.055,.12),G(Q(.075,.045,.003,it("#1b1e24",{rough:.3}),{r:.004}),0,t-.005,.136)],glow:[G(Q(.06,.012,.004,Ae(),{r:.002}),0,t-.04,.136)],lights:[],hit:[.35,.35,.35,t],readout:!0}},valve(n){const t=n.y??.5,e=n.medium==="gas",i=.18,s=it(e?"#c9a227":"#a7b0ba",{rough:.3,metal:.85}),o=it("#c8a050",{rough:.28,metal:.9}),r=it(e?"#f2c230":"#2f7fd8",{rough:.4}),a=(g,b,R,M=20)=>{const C=new re(new wn(g,g,b,M),R);return C.rotation.z=Math.PI/2,C},l=a(.03,.9,s);l.position.set(0,t,i);const u=a(.07,.16,o,24);u.position.set(0,t,i);const c=a(.05,.04,o,6);c.position.set(-.1,t,i);const h=a(.05,.04,o,6);h.position.set(.1,t,i);const d=new re(new wn(.018,.018,.07,12),o);d.position.set(0,t+.1,i);const f=new Ie;f.position.set(0,t+.14,i);const m=new re(new wn(.036,.036,.035,20),r),_=Q(.34,.03,.06,r,{r:.012});_.position.set(.15,-.015,0);const p=Q(.12,.045,.075,it("#1d2026",{rough:.8}),{r:.018});return p.position.set(.27,-.022,0),f.add(m,_,p),f.userData.anim=!0,{parts:[l,c,h,u,d,f],glow:[G(Qt(.014,.014,.006,Ae(),16),0,t+.158,i)],lights:[],hit:[.6,.45,.5,t+.05],fx:g=>{f.rotation.y=-(1-g)*Math.PI/2},slow:!0}},siren(n){const t=n.y??2.5,e=it("#e9ebee",{rough:.45}),i=Ae();return{parts:[G(Q(.22,.26,.08,e,{r:.03}),0,t-.13,.14),G(Q(.16,.1,.01,it("#2b2e35",{rough:.7}),{r:.01}),0,t-.1,.183)],glow:[G(Q(.18,.06,.05,i,{r:.02}),0,t+.06,.15)],lights:[],hit:[.5,.5,.45,t],strobe:!0}},bike(){const n=it("#2b3038",{rough:.35,metal:.6}),t=it("#15171b",{rough:.8}),e=it("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(P,z,E=.022,y=n)=>{const S=new K(0,P[0],P[1]),B=new K(0,z[0],z[1]),k=new re(new wn(E,E,S.distanceTo(B),12),y);return k.position.copy(S).add(B).multiplyScalar(.5),k.quaternion.setFromUnitVectors(new K(0,1,0),B.clone().sub(S).normalize()),k},a=P=>{const z=[],E=new re(new mi(i,.03,10,48),t),y=new re(new mi(i-.035,.011,8,48),e);for(const B of[E,y])B.rotation.y=Math.PI/2,B.position.set(0,s,P),z.push(B);for(let B=0;B<8;B++){const k=new re(new wn(.003,.003,(i-.04)*2,4),e);k.rotation.x=B*Math.PI/8,k.position.set(0,s,P),z.push(k)}const S=new re(new wn(.03,.03,.1,16),e);return S.rotation.z=Math.PI/2,S.position.set(0,s,P),z.push(S),z},l=[.3,-.05],u=[.8,-.2],c=[.9,.4],h=[.7,.46],d=new re(new wn(.075,.075,.07,24),it("#3a3f48",{rough:.5,metal:.4}));d.rotation.z=Math.PI/2,d.position.set(0,s,-o);const f=new re(new wn(.09,.09,.008,28),e);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const m=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,e);m.position.x=.07;const _=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],g=[Math.sin(_)*.06,-Math.cos(_)*.06],b=new re(new Gn(.09,.4,.085),it("#1d2026",{rough:.45}));b.rotation.x=_,b.position.set(0,p[0]+g[0]*.9,p[1]+g[1]*.9);const R=new re(new Gn(.094,.16,.012),Ae());R.rotation.x=_,R.position.set(0,p[0]+g[0]*1.55,p[1]+g[1]*1.55);const M=G(Q(.15,.05,.26,t,{r:.02}),0,.93,-.28),C=new re(new wn(.014,.014,.62,12),t);return C.rotation.z=Math.PI/2,C.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),d,f,m,b,M,C,r(l,h,.03),r(l,u,.024),r(u,c,.022),r(h,c,.03),r(l,[s,-o],.015),r([u[0]-.03,u[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(u,[.93,-.25],.014,e),r(c,[1.02,.34],.016)],glow:[R],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const t=n.length??.4,e=n.y??0;return{parts:[G(Q(t,t,t,it("#c9ccd2",{rough:.6}),{r:.03}),0,e,0)],glow:[G(Q(.03,.03,.006,Ae()),t*.3,e+t*.8,t/2+.003)],lights:[],hit:[t+.2,t+.2,t+.2,e+t/2]}}};function Ef(n,t){const o=it("#eef0f2",{rough:.45}),r=it("#b9bec7",{rough:.25,metal:.8}),a=it("#2a2e36",{rough:.5}),l=new Ie,u=new li({color:"#1b2230",roughness:.15,emissive:t,emissiveIntensity:0}),c=G(new re(new xl(.14,32),u),0,.4,.6/2+.01);for(let d=0;d<3;d++){const f=G(Q(.025,.1,.01,it("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),m=new Ie;m.add(f),m.rotation.z=d*Math.PI*2/3,l.add(m)}l.position.set(0,.4,.6/2+.012);const h=new re(new mi(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[G(Q(.6,.85,.6,o,{r:.03}),0,0,0),G(Q(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),G(Qt(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[c,G(Q(.03,.012,.006,Ae(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let rr=null;function i2(){if(rr)return rr;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.strokeStyle="#ffffff",t.lineWidth=10,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),t.globalAlpha=.35,t.lineWidth=22,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),rr=new Gi(n),rr.userData.shared=!0,rr}const Tf=new Wt,Ca={switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class s2{constructor(t,e){this.cfg=t,this.id=t.id;const i=n2[t.type](t,e);this.group=new Ie,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=as.degToRad(t.rot||0),this.model=new Ie,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.fx=i.fx||null,this.slow=!!i.slow,this.strobe=!!i.strobe,this.alarm=["leak","gas","co2","siren"].includes(t.type),this.alarmClock=0,this.spinOn=t.fanString!=="off",this.lightOn=!(t.type==="ceilingFan"&&t.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Lr(new Oo({map:i2(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Ca[t.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Ca[t.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring),this.readout=null,this.isCo2=!!i.readout,this.co2Value=null,this.readout&&(this.readout.sprite.position.set(0,i.hit[3]+.5,Ca[t.type]??.12),this.group.add(this.readout.sprite)),this.tag=null,this.tag&&(this.tag.sprite.position.set(0,i.hit[3]+.3,Ca[t.type]??.12),this.group.add(this.tag.sprite));for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new re(new Gn(s,o,r),new ei),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Wt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:i=0}={}){if(this.isCo2){const o=Number.isFinite(t.value)?t.value:this.cfg.link?.id?null:t.on?1480:620;this.co2Value=o,this.readout?.set(o),this.co2Alarm=(o??0)>=a0,t={...t,value:o,on:o!=null,color:wf[Ir(o)]}}this.tag&&this.paintTag(t);const s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,Ka(t,this.goalColor),this.delay=i,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}paintTag(t){const e=this.cfg.type,i={leak:"#1f6fd1",gas:"#d9480f",co2:"#2b2f38",valve:this.cfg.medium==="gas"?"#c79a00":"#1f7fd1",siren:"#b3261e"}[e];let s;e==="valve"?s=t.on?"#3ccf7a":"#ff3b3b":e==="siren"?s=t.on?"#ff3b3b":"rgba(255,255,255,0.55)":e==="co2"?s=wf[Ir(Number.isFinite(t.value)?t.value:t.on?1500:null)]:s=t.on?"#ff3b3b":"#3ccf7a",this.tag.set(s,e==="valve"&&!t.on?"#4a4f58":i),this.readout&&Number.isFinite(t.value)?this.tag.sprite.visible=!1:this.tag.sprite.visible=!0}bump(){this.pulse=1}setTimer(t){if(!t)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=t2(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=t.left;const e=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(t)||e}highlight(t=4){this.flash=t,this.ring.visible=!0}update(t){let e=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-t);const s=this.flash,o=Math.min(1,s/.4);this.ring.material.opacity=o*(.55+.45*Math.sin(s*9)),this.ring.scale.setScalar(.55+.12*Math.sin(s*9)),s===0&&(this.ring.visible=!1),e=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+t,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),e=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.alarm&&this.goal>.5&&(this.cfg.type!=="co2"||this.co2Alarm)){this.alarmClock+=t;const s=this.alarmClock;if(this.flash||(this.ring.visible=!0,this.ring.material.color.set("#ff3030"),this.ring.material.opacity=.45+.45*Math.abs(Math.sin(s*4)),this.ring.scale.setScalar(.7+.35*(s*1.3%1))),this.strobe){const o=s*2.5%1<.35;for(const r of this.glow)r.emissive.set(o?"#ff1a1a":"#330000"),r.emissiveIntensity=o?4:.3}e=!0}else this.alarmClock&&(this.alarmClock=0,this.flash||(this.ring.visible=!1,this.ring.material.color.set("#59a8ff")),this.write(),e=!0);if(this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=t*9*this.level,e=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const s of this.lights)s.color.copy(this.movie.color);e=!0}return this.step(t)||e}step(t){if(this.delay>0)return this.delay-=t,!0;const e=1-Math.exp(-t*(this.coverFx||this.slow?1.4:this.fx?2:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const t=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);const e=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=e+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(Tf.set("#5b6b93")),s.color.copy(Tf.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level),this.fx&&this.fx(this.level);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function o2(n){const t=it(n.paint||"#4a4f57",{rough:.22,metal:.6}),e=it("#141c26",{rough:.06,metal:.45}),i=it("#121316",{rough:.85}),s=it("#2a2c31",{rough:.6}),o=it("#c3c7cd",{rough:.28,metal:.85}),r=[G(Q(1.96,.2,4.7,s,{r:.06}),0,.26,0),G(Q(1.94,.62,4.74,t,{r:.12}),0,.42,0),G(Q(1.8,.6,2.9,e,{r:.08}),0,1.02,-.32),G(Q(1.84,.08,2.95,t,{r:.04}),0,1.6,-.32),G(Q(1.86,.05,1.55,t,{r:.03}),0,1,1.55),G(Q(1.86,.08,.05,it("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),G(Q(1.3,.22,.04,i,{r:.03}),0,.6,2.37),G(Q(1.8,.07,.04,it("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const u of[-1,1]){r.push(G(Q(.04,.04,2.4,o,{r:.015}),u*.78,1.66,-.32)),r.push(G(Q(.1,.08,.22,t,{r:.02}),u*1.02,1.08,.95));for(const c of[-1,1]){const h=Qt(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(G(h,u*.86,.4,c*1.5));const d=Qt(.27,.27,.02,o,22);d.geometry.translate(0,-.01,0),d.rotation.z=Math.PI/2,r.push(G(d,u*1.01,.4,c*1.5)),r.push(G(Q(.06,.12,1.02,s,{r:.03}),u*.99,.78,c*1.5))}}const a=Q(.02,.09,.14,Ae(),{r:.01}),l=Q(1.4,.015,.02,Ae(),{r:.006});return{parts:r,glow:[G(a,-.985,.9,-1.6),G(l,0,1.04,.85)],lights:[dn(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const Af=new yi,Ra=new K;class l0 extends hv{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new ke(t,3)),this.setAttribute("uv",new ke(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Pu(e,6,1);return this.setAttribute("instanceStart",new ki(i,3,0)),this.setAttribute("instanceEnd",new ki(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new Pu(e,6,1);return this.setAttribute("instanceColorStart",new ki(i,3,0)),this.setAttribute("instanceColorEnd",new ki(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new jg(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Af.setFromBufferAttribute(e),this.boundingBox.union(Af))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Ra.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Ra)),Ra.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Ra));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Gt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new se},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Yn.line={uniforms:$s.merge([Gt.common,Gt.fog,Gt.line]),vertexShader:`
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
		`};class c0 extends mn{constructor(t){super({type:"LineMaterial",uniforms:$s.clone(Yn.line.uniforms),vertexShader:Yn.line.vertexShader,fragmentShader:Yn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const _c=new Je,Cf=new K,Rf=new K,bn=new Je,Sn=new Je,Pi=new Je,xc=new K,yc=new Ke,En=new yv,Pf=new K,Pa=new yi,La=new Ks,Li=new Je;let Ni,Hs;function Lf(n,t,e){return Li.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Li.multiplyScalar(1/Li.w),Li.x=Hs/e.width,Li.y=Hs/e.height,Li.applyMatrix4(n.projectionMatrixInverse),Li.multiplyScalar(1/Li.w),Math.abs(Math.max(Li.x,Li.y))}function r2(n,t){const e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){En.start.fromBufferAttribute(s,a),En.end.fromBufferAttribute(o,a),En.applyMatrix4(e);const u=new K,c=new K;Ni.distanceSqToSegment(En.start,En.end,c,u),c.distanceTo(u)<Hs*.5&&t.push({point:c,pointOnLine:u,distance:Ni.origin.distanceTo(c),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function a2(n,t,e){const i=t.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,u=a.attributes.instanceEnd,c=Math.min(a.instanceCount,l.count),h=-t.near;Ni.at(1,Pi),Pi.w=1,Pi.applyMatrix4(t.matrixWorldInverse),Pi.applyMatrix4(i),Pi.multiplyScalar(1/Pi.w),Pi.x*=o.x/2,Pi.y*=o.y/2,Pi.z=0,xc.copy(Pi),yc.multiplyMatrices(t.matrixWorldInverse,r);for(let d=0,f=c;d<f;d++){if(bn.fromBufferAttribute(l,d),Sn.fromBufferAttribute(u,d),bn.w=1,Sn.w=1,bn.applyMatrix4(yc),Sn.applyMatrix4(yc),bn.z>h&&Sn.z>h)continue;if(bn.z>h){const R=bn.z-Sn.z,M=(bn.z-h)/R;bn.lerp(Sn,M)}else if(Sn.z>h){const R=Sn.z-bn.z,M=(Sn.z-h)/R;Sn.lerp(bn,M)}bn.applyMatrix4(i),Sn.applyMatrix4(i),bn.multiplyScalar(1/bn.w),Sn.multiplyScalar(1/Sn.w),bn.x*=o.x/2,bn.y*=o.y/2,Sn.x*=o.x/2,Sn.y*=o.y/2,En.start.copy(bn),En.start.z=0,En.end.copy(Sn),En.end.z=0;const _=En.closestPointToPointParameter(xc,!0);En.at(_,Pf);const p=as.lerp(bn.z,Sn.z,_),g=p>=-1&&p<=1,b=xc.distanceTo(Pf)<Hs*.5;if(g&&b){En.start.fromBufferAttribute(l,d),En.end.fromBufferAttribute(u,d),En.start.applyMatrix4(r),En.end.applyMatrix4(r);const R=new K,M=new K;Ni.distanceSqToSegment(En.start,En.end,M,R),e.push({point:M,pointOnLine:R,distance:Ni.origin.distanceTo(M),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}class Df extends re{constructor(t=new l0,e=new c0({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let r=0,a=0,l=e.count;r<l;r++,a+=2)Cf.fromBufferAttribute(e,r),Rf.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Cf.distanceTo(Rf);const o=new Pu(s,2,1);return t.setAttribute("instanceDistanceStart",new ki(o,1,0)),t.setAttribute("instanceDistanceEnd",new ki(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Ni=t.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;Hs=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),La.copy(a.boundingSphere).applyMatrix4(r);let u;if(i)u=Hs*.5;else{const h=Math.max(s.near,La.distanceToPoint(Ni.origin));u=Lf(s,h,l.resolution)}if(La.radius+=u,Ni.intersectsSphere(La)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Pa.copy(a.boundingBox).applyMatrix4(r);let c;if(i)c=Hs*.5;else{const h=Math.max(s.near,Pa.distanceToPoint(Ni.origin));c=Lf(s,h,l.resolution)}Pa.expandByScalar(c),Ni.intersectsBox(Pa)!==!1&&(i?r2(this,e):a2(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(_c),this.material.uniforms.resolution.value.set(_c.z,_c.w))}}const zn={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Mc={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},l2={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},u0={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Da=72,c2=2.5,If=.02;class u2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ie,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=u0[t.wall];const e=new Ie;e.position.z=.1+.105;const i=it("#f3f4f6",{rough:.35});this.led=new li({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=Q(.8,.012,.075,it("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new Ie,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Gi(this.canvas),this.tex.colorSpace=hn;const s=it("#fbfbfc",{rough:.18}),o=it("#d9dce1",{rough:.5}),r=[];for(let u=0;u<7;u++)r.push(G(Q(.84,.004,.008,o,{r:0}),0,.145,-.075+u*.022));this.screen=new re(new Mi(.1,.0375),new ei({map:this.tex,toneMapped:!1}));const a=t.type||"ac";a==="ac"?e.add(G(Q(.94,.29,.21,i,{r:.05}),0,-.145,0),G(Q(.9,.2,.012,s,{r:.006}),0,-.075,.104),G(Q(.82,.03,.09,it("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),G(Q(.94,.006,.012,it("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,G(Q(.115,.05,.004,it("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),G(this.screen,.3,.005,.1135),G(Q(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,e,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),e.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),this.group.add(e),this.body=e,e.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new bl(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new l0;if(l.setPositions(new Float32Array(Da*6)),l.setColors(new Float32Array(Da*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(il),this.flowCol.setUsage(il),this.flow=new Df(l,new c0({linewidth:2.4,vertexColors:!0,blending:ja,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=If-(t.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let u=1;u<4;u++){const c=new Ie;c.rotation.y=u*Math.PI/2;const h=new Df(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,c.add(h),this.group.add(c),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=If-(t.y+this.flow.position.y),this.seeds=Array.from({length:Da},(u,c)=>({phase:c*.618034%1,u:c*.381966%1*2-1,speed:.8+c*.7548%1*.5,wobble:c*2.399%(Math.PI*2)})),this.hit=new re(new Gn(1.2,.6,.6),new ei),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Wt(zn.cool),this.goalColor=this.color.clone(),this.speed=Mc.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(t,e,{shell:i,fascia:s,grille:o}){const r=it("#2b2e34",{rough:.6});if(t==="cassette"){e.position.z=0,e.add(G(Q(.64,.035,.64,s,{r:.012}),0,-.035,0),G(Q(.38,.004,.38,o,{r:.004}),0,-.038,0),G(this.screen,.2,-.039,.2),G(Q(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=Q(.46,.006,.05,r,{r:.004}),u=new Ie;u.rotation.y=a*Math.PI/2,u.add(G(l,0,-.04,.25)),e.add(u)}this.flapPivot.visible=!1}else if(t==="ducted"){e.position.z=.5,e.add(G(Q(1.2,.02,.16,s,{r:.006}),0,-.02,0),G(Q(1.12,.004,.1,r,{r:.002}),0,-.022,0),G(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)e.add(G(Q(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else t==="floor"&&(e.position.z=.1+.16,e.add(G(Q(.52,1.76,.3,i,{r:.05}),0,0,0),G(Q(.48,1.3,.012,s,{r:.01}),0,.08,.15),G(Q(.42,.2,.012,r,{r:.01}),0,1.42,.152),G(this.screen,0,1.2,.158),G(Q(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),e.add(this.flapPivot))}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(t){const e=`${t.on}|${t.mode}|${Math.round(t.target??0)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),t.on&&Number.isFinite(t.target)&&(i.fillStyle=`#${new Wt(zn[t.mode]||zn.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(t.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.drawScreen(t),this.goal=t.on&&!t.idle?1:0,this.goalColor.set(zn[t.mode]||zn.cool),this.speed=Mc[t.fan]??Mc.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;const e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:l2[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=as.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const t=this.flowPos,e=this.flowCol,i=as.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,u=(c,h,d,f)=>{const m=c2*h,_=.36+.5*h,p=Math.sin(this.clock*1.6+c.wobble+h*5)*.035*h,g=-s*m-.35*h*h,b=Math.max(0,this.floorY-g);d[f]=c.u*(_+b*.5)+p,d[f+1]=g+b,d[f+2]=o*m+b*.6};for(let c=0;c<Da;c++){const h=this.seeds[c],d=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,d-.085);u(h,d,t.array,c*6),u(h,f,t.array,c*6+3);const m=Math.pow(Math.sin(Math.PI*d),.7)*this.power*1.25;e.array[c*6]=r*m,e.array[c*6+1]=a*m,e.array[c*6+2]=l*m,e.array[c*6+3]=r*m*.1,e.array[c*6+4]=a*m*.1,e.array[c*6+5]=l*m*.1}t.needsUpdate=!0,e.needsUpdate=!0}}class d2{constructor(t){this.cfg=t,this.id=t.id,this.group=new Ie,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=u0[t.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Gi(this.canvas),this.tex.colorSpace=hn;const e=new Ie;e.position.z=.11,this.led=new li({color:"#30343c",emissive:"#000000",roughness:.4}),e.add(G(Q(.11,.14,.022,it("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),G(new re(new Mi(.084,.105),new ei({map:this.tex,toneMapped:!1})),0,.008,.0125),G(Q(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(e),this.body=e,e.userData.anim=!0,this.led.userData.live=!0,e.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new bl(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new re(new Gn(.45,.45,.4),new ei),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Wt(zn.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(t){return t.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(t){const e=`${t.on}|${t.idle}|${t.mode}|${Math.round(t.target??0)}|${t.roomTemp==null?"":Math.round(t.roomTemp)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d"),s=`#${new Wt(zn[t.mode]||zn.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=t.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(t.on?`${Math.round(t.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=t.on?s:"#5d6472",i.fillText(t.on?t.idle?`${t.mode} · idle`:t.mode:"",64,118),t.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(t.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.color.set(zn[t.mode]||zn.heat),this.draw(t),e&&(this.power=this.goal)}update(t){return this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const h2=n=>n.type==="thermostat"?new d2(n):new u2(n),ll=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],Ln=.04,f2=1/0,p2=.45,Uf=.6;function Nf(n,t,e,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(t*e);for(let a=0;a<3;a++){for(let l=0;l<e;l++){const u=l*t;let c=0;for(let h=0;h<=i&&h<t;h++)c+=o[u+h];for(let h=0;h<t;h++)r[u+h]=c/s,h+i+1<t&&(c+=o[u+h+i+1]),h-i>=0&&(c-=o[u+h-i])}for(let l=0;l<t;l++){let u=0;for(let c=0;c<=i&&c<e;c++)u+=r[c*t+l];for(let c=0;c<e;c++)o[c*t+l]=u/s,c+i+1<e&&(u+=r[(c+i+1)*t+l]),c-i>=0&&(u-=r[(c-i)*t+l])}}return o}const Of=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function m2(n,t,e){const i=new Ie,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=e.bounds,u=Math.max(1,Math.ceil((a-o)/Ln)),c=Math.max(1,Math.ceil((l-r)/Ln)),h=n.roomParts.filter(C=>C.level===e.id),d=[...new Set(h.map(C=>C.id))],f=new Int16Array(u*c).fill(-1);for(const C of h){const P=d.indexOf(C.id),z=Math.max(0,Math.floor((C.x-o)/Ln)),E=Math.min(u,Math.ceil((C.x+C.w-o)/Ln)),y=Math.max(0,Math.floor((C.z-r)/Ln)),S=Math.min(c,Math.ceil((C.z+C.d-r)/Ln));for(let B=y;B<S;B++)f.fill(P,B*u+z,B*u+E)}const m=new Set(t.flatMap(C=>C.members)),_=n.lights.filter(C=>C.level===e.id&&!C.plate&&(m.has(C.id)||!C.dumb&&!C.device));if(!_.length)return{group:i,meshes:s};const p=_.map(C=>d.indexOf(C.room)),g=d.map((C,P)=>_.map((z,E)=>E).filter(z=>p[z]===P)),b=new Int16Array(u*c).fill(-1),R=new Float32Array(u*c).fill(1/0);for(let C=0;C<c;C++){const P=r+(C+.5)*Ln;for(let z=0;z<u;z++){const E=f[C*u+z];if(E<0)continue;const y=o+(z+.5)*Ln;let S=1/0,B=-1;for(const k of g[E]){const V=y-_[k].pos[0],W=P-_[k].pos[1],N=V*V+W*W;N<S&&(S=N,B=k)}b[C*u+z]=B,R[C*u+z]=Math.sqrt(S)}}const M=Math.max(1,Math.round(p2/Ln));return t.forEach((C,P)=>{const z=new Set(_.map((J,tt)=>C.members.includes(J.id)?tt:-1).filter(J=>J>=0));if(!z.size)return;const E=new Set([...z].map(J=>d.indexOf(_[J].room)));let y=0;const S=[...z];for(let J=0;J<S.length;J++)for(let tt=J+1;tt<S.length;tt++)y=Math.max(y,Math.hypot(_[S[J]].pos[0]-_[S[tt]].pos[0],_[S[J]].pos[1]-_[S[tt]].pos[1]));const B=Math.max(Uf+.3,Math.min(f2,1.05*y/2)),k=new Float32Array(u*c);for(let J=0;J<u*c;J++)z.has(b[J])&&R[J]<B&&E.has(f[J])&&(k[J]=1);for(const J of z){const[tt,Et]=_[J].pos,$t=Math.ceil(Uf/Ln),Ct=Math.round((tt-o)/Ln),ue=Math.round((Et-r)/Ln);for(let pe=Math.max(0,ue-$t);pe<Math.min(c,ue+$t+1);pe++)for(let oe=Math.max(0,Ct-$t);oe<Math.min(u,Ct+$t+1);oe++)(oe-Ct)**2+(pe-ue)**2<=$t*$t&&E.has(f[pe*u+oe])&&(k[pe*u+oe]=1)}const V=new Float32Array(u*c);for(let J=0;J<u*c;J++)E.has(f[J])&&(V[J]=1);const W=Nf(k,u,c,M),N=Nf(V,u,c,M),H=new Float32Array(u*c);for(let J=0;J<u*c;J++)H[J]=V[J]&&N[J]>.001?W[J]/N[J]:0;const T=document.createElement("canvas");T.width=u,T.height=c;const O=T.getContext("2d"),w=O.createImageData(u,c),I=new Wt(C.color||ll[P%ll.length]),[L,j,at]=[I.r*255,I.g*255,I.b*255];for(let J=0;J<u*c;J++){const tt=H[J],Et=Of(.4,.5,tt),$t=Et*(1-Of(.5,.62,tt)),Ct=Et*.32+$t*.68;w.data[J*4]=L,w.data[J*4+1]=j,w.data[J*4+2]=at,w.data[J*4+3]=Math.round(Ct*255)}O.putImageData(w,0,0);const ht=new Gi(T);ht.colorSpace=hn;const Mt=new re(new Mi(u*Ln,c*Ln),new ei({map:ht,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));Mt.rotation.x=-Math.PI/2,Mt.position.set(o+u*Ln/2,.008+(t.length-P)*.002,r+c*Ln/2),Mt.renderOrder=2+t.length-P;const Dt=new Uint8Array(u*c);for(let J=0;J<u*c;J++)Dt[J]=H[J]>.45?1:0;Mt.userData={kind:"zone",id:C.id,level:0,goal:0,mask:Dt,W:u,H:c},i.add(Mt),s.set(C.id,Mt)}),{group:i,meshes:s}}const g2=4;function v2(){const n=new li({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),t=new re(new Sd(.16,.78,6,16),n);t.position.y=.16+.39+.04;const e=new re(new Ui(.12,20,14),n);e.position.y=1.08+.12;const i=new Ie;i.add(t,e);const s=new re(new Td(.22,.3,40),new ei({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:ri}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new Ie;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function _2(n,t){const e=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(u=>u.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,u,c)=>l.find(h=>u>=h.x&&u<=h.x+h.w&&c>=h.z&&c<=h.z+h.d);for(const l of n.lights.filter(u=>u.type==="presence")){const u=v2();t(l.level)?.add(u.g),e.set(l.id,{cfg:l,...u,state:null,level:0,goal:0,clock:0,target:new K,lying:!1})}function a(l,u){const{cfg:c}=l,h=s(c.room);if(u.inBed){const p=i.filter(g=>r(h,g.pos[0],g.pos[1])).sort((g,b)=>Math.hypot(g.pos[0]-c.pos[0],g.pos[1]-c.pos[1])-Math.hypot(b.pos[0]-c.pos[0],b.pos[1]-c.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=as.degToRad(p.rot||0),!0}l.lying=!1;const d=as.degToRad(c.rot||0);let f,m;if(Number.isFinite(u.distance)&&u.distance>0)f=c.pos[0]+Math.sin(d)*u.distance,m=c.pos[1]+Math.cos(d)*u.distance;else{const p=h[0];f=p?p.x+p.w/2:c.pos[0],m=p?p.z+p.d/2:c.pos[1]}let _=null;for(const p of h){const g=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),b=Math.min(Math.max(m,p.z+.3),p.z+p.d-.3),R=Math.hypot(g-f,b-m);(!_||R<_.d)&&(_={d:R,cx:g,cz:b})}return _&&(f=_.cx,m=_.cz),l.target.set(f,0,m),l.yaw=Math.atan2(c.pos[0]-f,c.pos[1]-m),!0}return{figures:e,set(l,u){const c=e.get(l);if(!c)return;c.state=u;const h=!o.has(c.cfg.room)&&!!(u&&(u.present||u.inBed))&&a(c,u);c.goal=h?1:0,h&&c.level<.01&&c.g.position.copy(c.target)},update(l){let u=!1;for(const c of e.values()){const h=1-Math.exp(-l*g2);if(Math.abs(c.goal-c.level)>.003?(c.level+=(c.goal-c.level)*h,u=!0):c.level=c.goal,c.g.visible=c.level>.01,!c.g.visible)continue;c.mat.opacity=.85*c.level,c.ring.material.opacity=(c.lying?0:.55)*c.level;const d=c.target.clone().sub(c.g.position);d.length()>.005&&(c.g.position.addScaledVector(d,1-Math.exp(-l*3)),u=!0),c.g.rotation.y=c.yaw||0,c.person.rotation.x=c.lying?-Math.PI/2:0,c.person.position.set(0,c.lying?.18:0,c.lying?.66:0),c.state?.moving&&!c.lying?(c.clock+=l,c.person.rotation.z=Math.sin(c.clock*3.2)*.06,c.person.position.y=Math.abs(Math.sin(c.clock*3.2))*.03,u=!0):c.person.rotation.z=0}return u}}}const x2=24,y2=n=>Number.isFinite(n)?Math.min(1,Math.max(0,(n-650)/1350)):0,ji=[[0,"#d7e7a0"],[.3,"#f0d070"],[.6,"#ff9a48"],[1,"#d9553a"]].map(([n,t])=>[n,new Wt(t)]);function M2(n,t){for(let e=1;e<ji.length;e++)if(n<=ji[e][0])return t.copy(ji[e-1][1]).lerp(ji[e][1],(n-ji[e-1][0])/(ji[e][0]-ji[e-1][0]));return t.copy(ji[ji.length-1][1])}let Us=null;function b2(){if(Us)return Us;const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();for(let i=0;i<70;i++){const s=e()*256,o=e()*256,r=18+e()*46,a=.05+e()*.12;for(const l of[-256,0,256])for(const u of[-256,0,256]){const c=t.createRadialGradient(s+l,o+u,0,s+l,o+u,r);c.addColorStop(0,`rgba(255,255,255,${a})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(s+l-r,o+u-r,r*2,r*2)}}return Us=new Gi(n),Us.wrapS=Us.wrapT=Tr,Us.userData.shared=!0,Us}let ar=null;function S2(){if(ar)return ar;const n=document.createElement("canvas");n.width=n.height=32;const t=n.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),ar=new Gi(n),ar.userData.shared=!0,ar}const w2=[.55,1.2,1.85],Ff=()=>{};function E2(n,t,{low:e=()=>!1}={}){const i=new Map,s=new Wt;for(const r of n.lights.filter(a=>a.type==="co2")){const a=n.roomParts.filter(b=>b.id===r.room);if(!a.length)continue;const l=n.levels.find(b=>b.id===r.level)?.wallHeight??2.6,u=new Ie;u.name=`air:${r.id}`,u.visible=!1;const c=[];for(const b of a)w2.forEach((R,M)=>{const C=b2().clone();C.repeat.set(b.w/2.2,b.d/2.2),C.userData.shared=!1;const P=new re(new Mi(b.w-.1,b.d-.1),new ei({map:C,color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1,fog:!1}));P.rotation.x=-Math.PI/2,P.position.set(b.x+b.w/2,R*(l/2.6),b.z+b.d/2),P.raycast=Ff,P.renderOrder=4,u.add(P),c.push({m:P,tex:C,vx:(M%2?-1:1)*(.012+.006*M),vz:M%2?.008:-.01})});const h=a.reduce((b,R)=>b+R.w*R.d,0),d=Math.min(260,Math.round(h*10)),f=new Float32Array(d*3),m=[];for(let b=0;b<d;b++){const R=a[Math.floor(Math.random()*a.length)],M={x:R.x+.1+Math.random()*(R.w-.2),z:R.z+.1+Math.random()*(R.d-.2),y:Math.random()*l*.9,ph:Math.random()*6.28,sp:.05+Math.random()*.08};m.push(M),f.set([M.x,M.y,M.z],b*3)}const _=new en;_.setAttribute("position",new Nn(f,3).setUsage(il));const p=new Gp({map:S2(),color:"#ffffff",size:.07,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),g=new Zg(_,p);g.raycast=Ff,g.frustumCulled=!1,g.renderOrder=4,u.add(g),t(r.level)?.add(u),i.set(r.id,{g:u,layers:c,motes:g,geo:_,pos:f,seeds:m,N:d,H:l,shown:0,goal:0,t:0})}function o(r){const a=r.shown;M2(a,s);for(const{m:l}of r.layers)l.material.color.copy(s),l.material.opacity=.55*a;r.motes.material.color.copy(s),r.motes.material.opacity=.25+.6*a,r.geo.setDrawRange(0,Math.round(r.N*a)),r.g.visible=a>.01}return{set(r,a){const l=i.get(r);l&&(l.goal=y2(a))},get animating(){for(const r of i.values())if(Math.abs(r.shown-r.goal)>.005||r.shown>.01&&!e())return!0;return!1},update(r){let a=!1;for(const l of i.values()){const u=Math.abs(l.shown-l.goal)>.005;if(u&&(l.shown+=(l.goal-l.shown)*(1-Math.exp(-r*1.2)),Math.abs(l.shown-l.goal)<=.005&&(l.shown=l.goal)),u&&(o(l),a=!0),!(l.shown<=.01||e())){l.t+=r;for(const c of l.layers)c.tex.offset.x+=c.vx*r,c.tex.offset.y+=c.vz*r;for(let c=0;c<l.N;c++){const h=l.seeds[c];h.y+=h.sp*r,h.y>l.H*.92&&(h.y=.05),l.pos[c*3]=h.x+Math.sin(l.t*.6+h.ph)*.12,l.pos[c*3+1]=h.y,l.pos[c*3+2]=h.z+Math.cos(l.t*.5+h.ph)*.12}l.geo.attributes.position.needsUpdate=!0,a=!0}}return a}}}const d0=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],T2=n=>d0.some(t=>n[t]),A2=n=>n.userData?.live===!0;function h0(n){return!A2(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function C2(n){return h0(n)?["bake",n.type,...d0.map(t=>n[t]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function bc(n,{isScope:t=()=>!1,skip:e=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=d=>{for(let f=d.parent;f;f=f.parent)if(f===n||t(f))return f;return n},s=(d,f)=>{for(let m=d;m&&m!==f;m=m.parent)if(!m.visible)return!1;return!0},o=[];n.traverse(d=>{d.isMesh&&!d.isInstancedMesh&&!d.isSkinnedMesh&&!d.isBatchedMesh&&!d.morphTargetInfluences&&o.push(d)});const r=new Map,a=[],l=[],u=new Ke;for(const d of o){if(t(d)||e(d)||d.userData.batched)continue;const f=i(d);if(!s(d,f))continue;const m=d.geometry;if(!m?.attributes?.position||m.attributes.position.itemSize!==3||m.isInstancedBufferGeometry)continue;const _=m.index?m.toNonIndexed():m.clone();l.push(_),_.attributes.normal||_.computeVertexNormals(),u.copy(f.matrixWorld).invert().multiply(d.matrixWorld),_.applyMatrix4(u);const p=u.determinant()<0,g=_.attributes.position.count,b=[].concat(d.material),R=Array.isArray(d.material)&&_.groups.length?_.groups:[{start:0,count:g,materialIndex:0}];let M=!1;for(const C of R){const P=b[C.materialIndex];if(!P)continue;const z=Math.min(C.count,g-C.start);if(z<=0)continue;const E=`${C2(P)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}|${d.layers.mask}`;r.has(f)||r.set(f,new Map);const y=r.get(f);y.has(E)||y.set(E,{mat:P,bake:h0(P),cast:d.castShadow,recv:d.receiveShadow,order:d.renderOrder,layers:d.layers.mask,parts:[]}),y.get(E).parts.push({g:_,start:C.start,count:z,color:P.color,vc:P.vertexColors,flip:p}),M=!0}M&&a.push(d)}const c=[],h=[];for(const[d,f]of r)for(const m of f.values()){const _=m.parts.reduce((y,S)=>y+S.count,0),p=T2(m.mat),g=new Float32Array(_*3),b=new Float32Array(_*3),R=p?new Float32Array(_*2):null,M=m.bake?new Float32Array(_*3):null;let C=0;for(const y of m.parts){const S=y.g.attributes.position,B=y.g.attributes.normal,k=y.g.attributes.uv,V=y.g.attributes.color;for(let W=0;W<y.count;W++){let N=y.start+W;if(y.flip){const T=W%3;T&&(N+=T===1?1:-1)}const H=C+W;if(g[H*3]=S.getX(N),g[H*3+1]=S.getY(N),g[H*3+2]=S.getZ(N),b[H*3]=B.getX(N),b[H*3+1]=B.getY(N),b[H*3+2]=B.getZ(N),R&&(R[H*2]=k?k.getX(N):0,R[H*2+1]=k?k.getY(N):0),M){let T=y.color.r,O=y.color.g,w=y.color.b;y.vc&&V&&(T*=V.getX(N),O*=V.getY(N),w*=V.getZ(N)),M[H*3]=T,M[H*3+1]=O,M[H*3+2]=w}}C+=y.count}const P=new en;P.setAttribute("position",new Nn(g,3)),P.setAttribute("normal",new Nn(b,3)),R&&P.setAttribute("uv",new Nn(R,2)),M&&P.setAttribute("color",new Nn(M,3)),P.computeBoundingSphere(),P.computeBoundingBox(),h.push(P);let z=m.mat;m.bake&&(z=m.mat.clone(),z.vertexColors=!0,z.color.setRGB(1,1,1),h.push(z));const E=new re(P,z);E.castShadow=m.cast,E.receiveShadow=m.recv,E.renderOrder=m.order,E.layers.mask=m.layers,E.userData.batched=!0,m.mat.colorWrite===!1&&(E.userData.blocker=!0),E.matrixAutoUpdate=!1,d.add(E),c.push(E)}for(const d of l)d.dispose();for(const d of a)d.visible=!1,d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1;return{made:c,originals:a,dispose(){for(const d of c)d.removeFromParent();for(const d of a)d.visible=!0,d.matrixAutoUpdate=!0,d.matrixWorldAutoUpdate=!0;for(const d of h)d.dispose();c.length=0}}}const Sc=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,R2=`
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
}`,P2=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,L2=`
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
}`,Ia=(n,t,e={})=>new Cn(Math.max(1,n),Math.max(1,t),{type:On,minFilter:Mn,magFilter:Mn,depthBuffer:!1,...e});class D2{constructor(t,{strength:e=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=t,this.samples=o,this.sceneA=Ia(4,4,{depthBuffer:!0,samples:o}),this.sceneB=Ia(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:Ia(4,4),b:Ia(4,4)})),this.down=new mn({uniforms:{tex:{value:null},texel:{value:new se},threshold:{value:i},knee:{value:s}},vertexShader:Sc,fragmentShader:R2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new mn({uniforms:{tex:{value:null},dir:{value:new se}},vertexShader:Sc,fragmentShader:P2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new mn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:e},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:Sc,fragmentShader:L2,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new Al(null)}setSize(t,e,i=!1){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(t,e),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(t/4),o=Math.ceil(e/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.quad.render(this.renderer)}startFade(t){if(!this.prev||!(t>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=t}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(t,e){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(t,e);const o=this.down.uniforms,r=this.blur.uniforms;for(let u=0;u<this.levels.length;u++){const c=this.levels[u],h=u===0?this.scene:this.levels[u-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=u===0?this.threshold:0,this.pass(this.down,c.a),r.tex.value=c.a.texture,r.dir.value.set(1/c.a.width,0),this.pass(this.blur,c.b),r.tex.value=c.b.texture,r.dir.value.set(0,1/c.b.height),this.pass(this.blur,c.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const u=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);u>=1?this.prev=null:l=u*u*(3-2*u)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const t of this.levels)t.a.dispose(),t.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let Uu=null;const Nu={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},kf="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function I2(n,t,e,i){const s=n.indexOf(t);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(e,s),a=n.indexOf(kf,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+e.length,u=a+kf.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,u)}
		} /* house3d */${n.slice(u)}`}function U2({lightCull:n=!1,oneTapLampShadows:t=!1}={}){if(Uu)return;Uu={lightCull:n,oneTapLampShadows:t};const e=Re;if(n){let i=e.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const u=I2(i,r,a,l);u?(i=u,Nu[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}e.lights_fragment_begin=i}if(t){const i=e.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(e.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,Nu.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const N2=()=>Uu,Ou="house3d.quality",O2=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function F2(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}}function k2(){try{const n=localStorage.getItem(Ou);return n==="low"||n==="high"?n:null}catch{return null}}function B2(n){try{n==="low"||n==="high"?localStorage.setItem(Ou,n):localStorage.removeItem(Ou)}catch{}}function z2(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&B2(n==="auto"?null:n);const t=F2(),e=k2();if(e)return{low:e==="low",source:"pinned",gpu:t};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:O2.test(t)||i,source:"auto",gpu:t}}const ss=z2();console.info(`[house3d] quality: ${ss.low?"low":"high"} (${ss.source}; GPU: ${ss.gpu||"unknown"})`);const f0="house3d:layout",Ld="house3d.gfx",p0=n=>{try{return localStorage.getItem(n)}catch{return null}},Dd=(n,t)=>{try{t==null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{}};function m0(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const t=p0(f0);return t==="split"||t==="stack"?t:null}function H2(n){Dd(f0,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const g0={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},v0={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},G2=ss.low?{...g0}:{...v0},Fu={low:{...g0},full:{...v0}};function Id(){try{return JSON.parse(p0(Ld)||"{}")||{}}catch{return{}}}const Qn=()=>({...G2,...Id()});function ku(n){return Dd(Ld,JSON.stringify({...Id(),...n})),Qn()}function V2(){return Dd(Ld,null),Qn()}const _0=()=>Object.keys(Id()).length>0;function cl(){document.documentElement.classList.toggle("lowpower",!!Qn().flatUI)}const W2="#0a0e1a",kn=as.degToRad,Ua=as.clamp,$2=6,X2=89,q2=.3,Y2=1.2,Na=1,K2=.35;function x0(n,t,e,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:u=null,level:c,background:h=W2,renderer:d=null,graphics:f=null}){const m={...Qn(),...f};U2({lightCull:!!m.lightCull,oneTapLampShadows:!!m.fastShaders});const _=N2(),p=d||new _M({canvas:n,antialias:m.antialias,alpha:!1,powerPreference:"high-performance"}),g=new AbortController,b=(D,Z,st={})=>n.addEventListener(D,Z,{...st,signal:g.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,m.pixelRatio)),p.toneMapping=gl,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=gr,p.shadowMap.autoUpdate=!1;const R=new kg;R.background=new Wt(h);const M=new qn(24,1,.5,120),{minX:C,minZ:P,maxX:z,maxZ:E}=t.bounds,y=new K((C+z)/2,0,(P+E)/2),S=Math.max(z-C,E-P),B=new Map(t.levels.map(D=>[D.id,D]));let k=B.get(c)||t.levels[0];const V=t.camera.azimuth,W=t.camera.elevation,N=[];let H=null,T=3,O=!1;const w=new Map,I=new Map;let L=null;const j=.15;for(const D of t.levels){const Z=new Ie;Z.position.y=D.elevation;const st=VM(t,D),dt=XM(t.furniture.filter(bt=>bt.level===D.id));Z.add(st.group,dt),R.add(Z),w.set(D.id,{group:Z,house:st}),m.batch&&(N.push(bc(st.group,{isScope:bt=>bt.parent===st.group&&bt.isGroup})),N.push(bc(dt)))}const at=N.flatMap(D=>D.made.filter(Z=>Z.userData.blocker));for(const D of at)D.visible=!1;const ht=new Map,Mt=_2(t,D=>w.get(D)?.group),Dt=E2(t,D=>w.get(D)?.group,{low:()=>!!m.batch});let J=0;const tt=D=>{D?.isCo2&&Dt.set(D.id,D.co2Value)},Et=[],$t=[];for(const D of t.lights){const Z=new s2(D,B.get(D.level).wallHeight);ht.set(D.id,Z),w.get(D.level).group.add(Z.group);for(const st of Z.lights)st.userData.canShadow&&(st.shadow.autoUpdate=!1,Et.push(st.shadow),$t.push(st))}const Ct=[...ht.values()].filter(D=>D.movie);Tl.onReady=()=>Xe(2);const ue={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},pe=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),oe=()=>m.lampShadows?Math.max(0,Math.min(pe,m.lampShadowCap??pe)):0,he=D=>D.lights.some(Z=>Z.intensity>0);function be(D){if(m.shadowMix!==!1)return null;if(H?.castShadow)return"SpotLight";for(const Z of D){const st=Z.lights.find(dt=>dt.userData.canShadow);if(st)return st.type}return null}const ae=(D,Z)=>D.lights.some(st=>st.userData.canShadow&&(!Z||st.type===Z));let Pe=null;const $e=(D,Z)=>D.lights.find(st=>st.userData.canShadow&&(!Z||st.type===Z))?.type;function rn(D=!1){const Z=[...ht.values()].filter(Ht=>Ht.cfg.level===k.id).sort((Ht,kt)=>(m.lightBudget?he(kt)-he(Ht):0)||(ue[Ht.cfg.type]??9)-(ue[kt.cfg.type]??9)),st=be(Z);if(D&&Pe&&Pe.level===k.id&&Pe.only===st){const Ht={...Pe.counts},kt=new Set,Xt=new Set,xe=Te=>{const Zn=$e(Te,st);Zn&&Ht[Zn]>0&&!kt.has(Te)&&(kt.add(Te),Ht[Zn]--,Xt.add(Te.cfg.room))};for(const Te of Z)Xt.has(Te.cfg.room)||xe(Te);for(const Te of Z)xe(Te);for(const Te of ht.values()){const Zn=kt.has(Te);for(const Xo of Te.lights)Xo.userData.canShadow&&(Xo.castShadow=Zn&&(!st||Xo.type===st))}return}const dt=[],bt=new Set;for(const Ht of Z){if(dt.length>=oe())break;ae(Ht,st)&&!bt.has(Ht.cfg.room)&&(dt.push(Ht),bt.add(Ht.cfg.room))}for(const Ht of Z){if(dt.length>=oe())break;ae(Ht,st)&&!dt.includes(Ht)&&dt.push(Ht)}for(const Ht of ht.values()){const kt=dt.includes(Ht);for(const Xt of Ht.lights)Xt.userData.canShadow&&(Xt.castShadow=kt&&(!st||Xt.type===st))}const qt={PointLight:0,SpotLight:0};for(const Ht of dt){const kt=$e(Ht,st);kt in qt&&qt[kt]++}Pe={level:k.id,only:st,counts:qt}}const we=new Map;for(const D of t.acs){const Z=h2(D);we.set(D.id,Z),w.get(D.level).group.add(Z.group)}if(m.batch){const D=Z=>Z.userData?.anim===!0;for(const Z of[...ht.values(),...we.values()])N.push(bc(Z.group,{isScope:D}))}let je=[];function nt(){for(const[D,{group:Z}]of w)Z.visible=B.get(D).elevation<=k.elevation;for(const D of[...ht.values(),...we.values()])D.group.visible=D.cfg.level===k.id;je=[...[...ht.values()].filter(D=>D.group.visible).map(D=>D.hit),...[...we.values()].filter(D=>D.group.visible).map(D=>D.hit),...w.get(k.id).house.floors],rn(),$.target.position.set(y.x,k.elevation,y.z),L?.(),T=3}function ze(D){const Z=kn(V),st=Math.sin(Z)*3.2+1.5,dt=Math.cos(Z)*3.2-1.5,bt=kn(D-V),qt=Math.cos(bt),Ht=Math.sin(bt);$.position.set(y.x+st*qt+dt*Ht,k.elevation+10,y.z+dt*qt-st*Ht)}const Ue=new lv(9348863,724503,.42);R.add(Ue);const $=new Oh(11124991,.6);$.castShadow=!1,$.shadow.mapSize.set(2048,2048);const A=$.shadow.camera;A.left=A.bottom=-S*.85,A.right=A.top=S*.85,A.near=1,A.far=30,nt(),$.shadow.bias=-8e-4,$.shadow.normalBias=.04,$.shadow.radius=4,R.add($,$.target);const rt=kn(t.north||0),ut=new K(Math.sin(rt),0,-Math.cos(rt)),mt=new K(Math.cos(rt),0,Math.sin(rt)),St=new Oh(16771010,0);St.castShadow=!0,H=St,St.shadow.mapSize.setScalar(m.sunDetail),Object.assign(St.shadow.camera,{left:-S*.85,bottom:-S*.85,right:S*.85,top:S*.85,near:1,far:40}),St.shadow.bias=-8e-4,St.shadow.normalBias=.04,St.shadow.radius=3,R.add(St,St.target);const Lt=new Map;for(const D of t.openings){if(D.type!=="window")continue;const Z=D.from[1]===D.to[1],st=Math.abs(Z?D.to[0]-D.from[0]:D.to[1]-D.from[1]),dt=[(D.from[0]+D.to[0])/2,(D.from[1]+D.to[1])/2],bt=(qt,Ht)=>t.roomParts.find(kt=>kt.level===D.level&&qt>kt.x&&qt<kt.x+kt.w&&Ht>kt.z&&Ht<kt.z+kt.d);for(const qt of[1,-1]){const Ht=Z?0:qt,kt=Z?qt:0,Xt=bt(dt[0]-Ht*.15,dt[1]-kt*.15);!Xt||bt(dt[0]+Ht*.15,dt[1]+kt*.15)||(Lt.has(Xt.id)||Lt.set(Xt.id,[]),Lt.get(Xt.id).push({nx:Ht,nz:kt,area:st*Math.max(.3,(D.head??2.1)-(D.sill??.85)),level:D.level,mid:dt,len:st,sill:D.sill??.85,head:D.head??2.1}))}}const pt=[];for(const[D,Z]of Lt){const st=t.roomParts.filter(xe=>xe.id===D),dt=Math.min(...st.map(xe=>xe.x)),bt=Math.max(...st.map(xe=>xe.x+xe.w)),qt=Math.min(...st.map(xe=>xe.z)),Ht=Math.max(...st.map(xe=>xe.z+xe.d)),kt=B.get(st[0].level),Xt=new bl(16773596,0,Math.max(bt-dt,Ht-qt)*1.3,1.4);Xt.position.set((dt+bt)/2,kt.elevation+kt.wallHeight*.75,(qt+Ht)/2),R.add(Xt),pt.push({light:Xt,wins:Z,level:kt.id})}const gt=[];for(const D of Lt.values())for(const Z of D){const st=B.get(Z.level),dt=st.elevation+(Z.sill+Z.head)/2,bt=new Yp(14674687,0,7,1.05,1,1.6);bt.position.set(Z.mid[0]+Z.nx*.25,dt,Z.mid[1]+Z.nz*.25),bt.target.position.set(Z.mid[0]-Z.nx*2.4,st.elevation,Z.mid[1]-Z.nz*2.4),bt.castShadow=!1,bt.visible=m.windowLight,R.add(bt,bt.target),gt.push({beam:bt,w:Z,level:st.id})}const Bt=(D,Z=null)=>{const st=document.createElement("canvas");st.width=st.height=128;const dt=st.getContext("2d");if(Z)dt.fillStyle="rgba(10,14,24,.75)",dt.beginPath(),dt.arc(64,64,46,0,Math.PI*2),dt.fill(),dt.fillStyle=D,dt.font="bold 64px system-ui, sans-serif",dt.textAlign="center",dt.textBaseline="middle",dt.fillText(Z,64,68);else{const qt=dt.createRadialGradient(64,64,0,64,64,64);qt.addColorStop(0,D),qt.addColorStop(.25,D),qt.addColorStop(1,"rgba(255,200,120,0)"),dt.fillStyle=qt,dt.fillRect(0,0,128,128)}const bt=new Gi(st);return bt.colorSpace=hn,bt},Zt=new Lr(new Oo({map:Bt("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));Zt.scale.setScalar(S*.16),Zt.visible=!1,R.add(Zt);const zt=new Lr(new Oo({map:Bt("#ff6b5a","N"),transparent:!0,depthWrite:!1}));zt.scale.setScalar(.9),R.add(zt);const Pt=bM(R,{center:y,span:S,bounds:t.bounds,low:()=>!!m.batch,host:n.parentElement});let ne=.42,ie=0,fe=null;function et(){const D=new K(y.x,k.elevation,y.z);zt.position.copy(D).addScaledVector(ut,S*.5+.45).setY(k.elevation+.35);const Z=fe?kn(fe.elevation):-1,st=Math.max(0,Math.sin(Z)),dt=Math.min(1,Math.max(0,fe?fe.elevation/25:0)),bt=fe?kn(fe.azimuth):0,qt=ut.clone().multiplyScalar(Math.cos(bt)).addScaledVector(mt,Math.sin(bt)).multiplyScalar(Math.cos(Z)).setY(Math.sin(Z)).normalize();St.position.copy(D).addScaledVector(qt,18),St.target.position.copy(D);const Ht=Pt.overcast;St.intensity=(st>0?.6+2.6*dt:0)*(1-.7*Ht);for(const kt of pt){let Xt=0,xe=0;for(const Te of kt.wins)Xt+=Te.area,xe+=Te.area*Math.max(0,Te.nx*qt.x+Te.nz*qt.z);kt.light.intensity=st>0&&kt.level===k.id?dt*(.2*Xt+.8*xe*(1-.8*Ht)):0,kt.light.color.set("#dfe9ff").lerp(new Wt("#ffe2b8"),Math.min(1,xe/Math.max(Xt,.01)))}St.color.set("#ff9a52").lerp(new Wt("#fff3dc"),dt),$.intensity=.6*(1-dt),ne=.42+.3*dt-.08*Ht*dt,Ue.intensity=ne;for(const{beam:kt,w:Xt,level:xe}of gt){const Te=Math.max(0,Xt.nx*qt.x+Xt.nz*qt.z)*Math.cos(Z);kt.intensity=st>0&&xe===k.id?dt*Xt.area*(2.2+9*Te*(1-.85*Ht)):0,kt.color.set("#dfeaff").lerp(new Wt("#ffd7a0"),Math.min(1,Te*1.5))}for(const kt of w.values()){const Xt=kt.house.glass;Xt&&(Xt.emissive.set("#3d5fae").lerp(new Wt("#e6f0ff"),dt),Xt.emissiveIntensity=.5+1.1*dt,Xt.opacity=.22+.25*dt)}Ue.color.set("#8ea6ff").lerp(new Wt("#bcd4ff"),dt).lerp(new Wt("#b9bfca"),.6*Ht*dt),Zt.visible=st>0&&Ht<.7,Pt.place(k,dt),Zt.position.copy(D).addScaledVector(qt,S*1.15),Zt.material.color.set("#ffb36b").lerp(new Wt("#ffffff"),dt)}et(),L=et;let Ut=null,ft=null;function Ft(){if(ft){for(const D of ft.passes)D.dispose?.();ft.dispose(),Ut?.dispose(),ft=null,Ut=null}}function Vt(){ft||(Ut=new Cn(4,4,{type:On,samples:4}),ft=new RM(p,Ut),ft.addPass(new PM(R,M)),ft.addPass(new ko(new se(4,4),.34,.5,1)),ft.addPass(new DM),ft.setPixelRatio(p.getPixelRatio()),x&&U&&ft.setSize(x,U))}let vt=null;const te=new se;function ee(){vt||(vt=new D2(p,{samples:m.glowSamples??0}),p.getDrawingBufferSize(te),vt.setSize(te.x,te.y))}const He={PointLight:3,SpotLight:2},Le=4,cn=8,Qe={PointLight:0,SpotLight:0},bi=new Set(gt.map(D=>D.beam));let Vn=null,Si=!1,wi="";const Zs=D=>{for(let Z=D.parent;Z;Z=Z.parent)if(!Z.visible)return!1;return!0};function Js(){if(Vn||(Vn=[],R.traverse(D=>{(D.isPointLight||D.isSpotLight)&&Vn.push(D)})),!m.lightBudget){if(Si){for(const D of Vn)D.visible=bi.has(D)?m.windowLight:!0;Si=!1}return}if(Si=!0,m.shadowMix===!1&&H){const D=!!m.sunShadows&&H.intensity>0;H.castShadow!==D&&(H.castShadow=D,p.shadowMap.needsUpdate=!0)}if(m.lampShadows){const D=[...ht.values()].filter(Z=>Z.cfg.level===k.id&&he(Z)).map(Z=>Z.cfg.id).join(",")+`|sun:${!!H?.castShadow}`;if(D!==wi){wi=D;const Z=new Map($t.map(dt=>[dt,dt.castShadow]));rn(!0);let st=!1;for(const[dt,bt]of Z)dt.castShadow!==bt&&(dt.shadow.needsUpdate=!0,st=!0);st&&(p.shadowMap.needsUpdate=!0)}}for(const D of["PointLight","SpotLight"]){const Z=[],st=[];for(const bt of Vn)if(bt.type===D){if(bi.has(bt)&&!m.windowLight){bt.visible=!1;continue}Zs(bt)&&(bt.intensity>0||bt.castShadow?Z:st).push(bt)}Z.length>Qe[D]&&(Qe[D]=Math.min(cn,Math.max(He[D],Math.ceil(Z.length/Le)*Le))),Qe[D]=Math.max(Qe[D],He[D]),Z.sort((bt,qt)=>qt.castShadow-bt.castShadow||qt.intensity-bt.intensity);let dt=Qe[D];for(const bt of Z)bt.visible=dt>0,dt--;for(const bt of st)bt.visible=dt>0,dt--}}let Wn=null,$n=[];const Ei={calls:0,tris:0},Ti=p.getContext();let ws=0,ci=0,ls=null;function Vi(){R.traverse(D=>{D.isLight&&D.shadow?.map&&(D.shadow.map.dispose(),D.shadow.map=null,D.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,T=3}function js(D){if(D<ws)return;ws=D+2e3;const Z=Ti.getError();for(let st=0;st<8&&Ti.getError()!==Ti.NO_ERROR;st++);if(Z!==Ti.INVALID_OPERATION&&Z!==Ti.OUT_OF_MEMORY){ci=0;return}ci++,ci===2?(console.warn(`[house3d] GL error ${Z} on every frame: freeing and rebuilding the shadow maps`),m.glowLite&&ft&&Ft(),Vi()):ci===4&&m.lampShadows&&(ls=`lamp shadows off for this session (GL error ${Z})`,console.warn(`[house3d] ${ls}`),m.lampShadows=!1,wi="",rn(),Vi())}const cs=D=>{const Z=Wn?performance.now():0;Wn&&$n.push(Z),Wn&&p.info.reset(),Es(D),js(performance.now()),Wn&&(Wn.push(performance.now()-Z),Ei.calls=p.info.render.calls,Ei.tris=p.info.render.triangles)},Es=D=>{Js();const Z=at.length>0&&p.shadowMap.needsUpdate;if(Z)for(const st of at)st.visible=!0;if(m.glow?m.glowLite?(ee(),vt.render(R,M)):(Vt(),ft.render(D)):p.render(R,M),Z)for(const st of at)st.visible=!1};let Qs=0;const yt={az:V,el:W,dist:30,target:y.clone(),goal:{az:V,el:W,dist:30,target:y.clone()},zoom:1,focus:null,pan:new K,framed:y.clone()},on={az:V,el:W,zoom:1,pan:new K},F=(D,Z)=>Z+((D-Z)%360+540)%360-180;let x=1,U=1,X=0,q=0,Y=0;const ot=new K,ct=new K,lt=new K,_t=new K;function xt(D,Z){const st=kn(D),dt=kn(Z);_t.set(-Math.sin(st)*Math.cos(dt),-Math.sin(dt),-Math.cos(st)*Math.cos(dt)),ct.set(Math.cos(st),0,-Math.sin(st)),lt.crossVectors(ct,_t)}function At(D,Z,st,dt){xt(Z,st);const bt=D.getCenter(new K),qt=Math.max(.3,(U-X-q)/U),Ht=Math.tan(kn(M.fov/2))*dt*qt,kt=Math.max(.4,(x-Y)/x),Xt=Math.tan(kn(M.fov/2))*M.aspect*dt*kt;let xe=0;for(let Te=0;Te<8;Te++){ot.set(Te&1?D.max.x:D.min.x,Te&2?D.max.y:D.min.y,Te&4?D.max.z:D.min.z).sub(bt);const Zn=ot.dot(_t);xe=Math.max(xe,Math.abs(ot.dot(ct))/Xt-Zn,Math.abs(ot.dot(lt))/Ht-Zn)}return{dist:xe,center:bt}}function Nt(){const D=yt.focus;let Z,st=.96;const dt=k.elevation,bt=k.wallHeight;if(D?.kind==="room"){const Xt=t.rooms.find(xe=>xe.id===D.id);Z=new yi(new K(Xt.x,dt,Xt.z),new K(Xt.x+Xt.w,dt+bt*.75,Xt.z+Xt.d)),st=.84}else if(D?.kind==="ac"){const Xt=we.get(D.id),xe=Xt.group.getWorldPosition(new K),Te=new K(0,0,1).applyQuaternion(Xt.group.quaternion);Z=new yi().setFromCenterAndSize(new K(xe.x+Te.x*1.3,dt+1.25,xe.z+Te.z*1.3),new K(3.6,2.6,3.6)),st=.92}else{const Xt=k.bounds;Z=new yi(new K(Xt.minX,dt,Xt.minZ),new K(Xt.maxX,dt+bt*.8,Xt.maxZ))}const{dist:qt,center:Ht}=At(Z,yt.goal.az,yt.goal.el,st);yt.goal.dist=qt*yt.zoom,yt.framed.copy(Ht);const kt=k.bounds;yt.goal.target.copy(Ht).add(yt.pan),yt.goal.target.x=Ua(yt.goal.target.x,kt.minX-Na,kt.maxX+Na),yt.goal.target.z=Ua(yt.goal.target.z,kt.minZ-Na,kt.maxZ+Na),yt.pan.subVectors(yt.goal.target,Ht)}function Tt(D,Z,st){const dt=kn(yt.goal.az),bt=2*st*Math.tan(kn(M.fov/2))/U,qt=-Z*bt/Math.max(K2,Math.sin(kn(yt.goal.el)));return{x:Math.cos(dt)*D*bt-Math.sin(dt)*qt,z:-Math.sin(dt)*D*bt-Math.cos(dt)*qt}}let le=!1;function ye(){const D=Math.abs(F(yt.goal.az,V)-V)>1||Math.abs(yt.goal.el-W)>1||Math.abs(yt.zoom-1)>.01||yt.pan.lengthSq()>.01;D!==le&&(le=D,l(D))}function me(){yt.focus?.kind!=="ac"&&(on.az=yt.goal.az,on.el=yt.goal.el),yt.focus||(on.zoom=yt.zoom,on.pan.copy(yt.pan)),ye()}function ge(D,Z=!1){const st=an||xn||performance.now()<us,dt=Z?1:1-Math.exp(-D*(st?28:5.5)),bt=yt.goal,qt=Math.abs(bt.az-yt.az)+Math.abs(bt.el-yt.el)+Math.abs(bt.dist-yt.dist)*2+yt.target.distanceTo(bt.target)*4,Ht=U/(2*Math.tan(kn(M.fov)/2)),kt=S*.5;Qs=(kn(Math.abs(bt.az-yt.az)+Math.abs(bt.el-yt.el))*dt*kt/yt.dist+Math.abs(bt.dist-yt.dist)*dt/yt.dist*(kt/yt.dist)+yt.target.distanceTo(bt.target)*dt/yt.dist)*Ht,yt.az+=(bt.az-yt.az)*dt,yt.el+=(bt.el-yt.el)*dt,yt.dist+=(bt.dist-yt.dist)*dt,yt.target.lerp(bt.target,dt),xt(yt.az,yt.el),M.position.copy(yt.target).addScaledVector(_t,-yt.dist),M.up.set(0,1,0),M.lookAt(yt.target);const Xt=S*1.2+8,xe=yt.dist+Xt,Te=Math.max(.3,Math.min(yt.dist-Xt,yt.dist*.5));(Math.abs(M.far-xe)>xe*.02||Math.abs(M.near-Te)>Te*.1)&&(M.far=xe,M.near=Te,M.updateProjectionMatrix());const Zn=kn(yt.az);for(const{house:Xo}of w.values())Xo.view(Math.sin(Zn),Math.cos(Zn));return ze(yt.az),qt>.002}function Ot(D){let Z=!1;for(const{house:st}of w.values()){const dt=st.update(D);dt&&(Z=!0),dt==="stopped"&&(O=!0)}return Z}function Rt(D={}){let Z=0;for(const[st,dt]of ht)dt.apply(e.state.lights[st],{...D,delay:D.stagger?.25+Z++*.06:0}),tt(dt);for(const[st,dt]of we)dt.apply(e.state.acs[st],D);Xe()}const De=e.on(D=>{D.type!=="tick"&&(D.type==="light"?(ht.get(D.id).apply(e.state.lights[D.id]),tt(ht.get(D.id))):D.type==="ac"?we.get(D.id).apply(e.state.acs[D.id]):Rt(),Xe())}),de=new vv,jt=new se;let ce=null,Jt=null;function It(D,{zones:Z=!1}={}){const st=n.getBoundingClientRect();jt.set((D.clientX-st.left)/st.width*2-1,-((D.clientY-st.top)/st.height)*2+1),de.setFromCamera(jt,M);const dt=de.intersectObjects(je,!1),bt=dt.find(qt=>qt.object.userData.kind!=="room");if(bt)return bt.object.userData;if(Z){const qt=[...I].filter(([kt])=>kt.startsWith(`${k.id}|`)).map(([,kt])=>kt);let Ht=null;for(const kt of de.intersectObjects(qt,!1)){const Xt=kt.object.userData;if(!Xt.mask||!kt.uv)continue;const xe=Math.min(Xt.W-1,Math.floor(kt.uv.x*Xt.W)),Te=Math.min(Xt.H-1,Math.floor((1-kt.uv.y)*Xt.H));Xt.mask[xe+Te*Xt.W]&&(!Ht||kt.object.renderOrder>Ht.renderOrder)&&(Ht=kt.object)}if(Ht)return{kind:"group",id:Ht.userData.id,x:D.clientX-st.left,y:D.clientY-st.top}}return dt.length?dt[0].object.userData:null}const Yt=36;function Kt(D){const Z=n.getBoundingClientRect(),st=D.clientX-Z.left,dt=D.clientY-Z.top;jt.set(st/Z.width*2-1,-(dt/Z.height)*2+1),de.setFromCamera(jt,M);const bt=new Map;for(const qt of de.intersectObjects(je,!1)){const Ht=qt.object.userData;Ht.kind!=="room"&&bt.set(`${Ht.kind}|${Ht.id}`,{kind:Ht.kind,id:Ht.id,d:0})}for(const qt of[...ht.values(),...we.values()]){if(!qt.group.visible||(qt.anchor(ot).project(M),ot.z>1))continue;const Ht=Math.hypot((ot.x*.5+.5)*x-st,(-ot.y*.5+.5)*U-dt),kt=qt.hit.userData,Xt=`${kt.kind}|${kt.id}`;Ht<Yt&&(!bt.has(Xt)||bt.get(Xt).d>Ht)&&bt.set(Xt,{kind:kt.kind,id:kt.id,d:Ht})}return[...bt.values()].sort((qt,Ht)=>qt.d-Ht.d)}function Ne(D){return D?.kind==="light"?ht.get(D.id):D?.kind==="ac"?we.get(D.id):null}function Oe(D){const Z=Ne(D);return Z?(Z.anchor(ot).project(M),{x:(ot.x*.5+.5)*x,y:(-ot.y*.5+.5)*U}):null}function Se(D,Z){for(const[st,dt]of I)st.endsWith(`|${D}`)&&(dt.userData.goal=Z?1:j)}function Ee(D){if(ce?.kind===D?.kind&&ce?.id===D?.id)return;const st=Ne(ce);st&&(st.hoverGoal=0),ce?.kind==="group"&&Se(ce.id,!1),ce=D&&D.kind!=="room"?D:null;const dt=Ne(ce);dt&&(dt.hoverGoal=1),ce?.kind==="group"&&Se(ce.id,!0),n.style.cursor=ce?"pointer":Jt?.moved?"grabbing":"grab",i(ce?{...ce,...Oe(ce)}:null),Xe()}const Fe=new Map;let an=null,xn=null,ni=null,Wi=0,us=0;const ui=()=>{const[D,Z=D]=Fe.values();return[D,Z]},ds=()=>{const[D,Z]=ui();return Math.max(1,Math.hypot(D.x-Z.x,D.y-Z.y))},Vo=(D,Z)=>{const st=n.getBoundingClientRect();return{x:D-st.left-x/2+Y/2,y:Z-st.top-U/2-(X-q)/2}},Ve=()=>{const[D,Z]=ui();return Vo((D.x+Z.x)/2,(D.y+Z.y)/2)},un=D=>{const Z=Tt(D.x,D.y,yt.goal.dist);return{x:yt.goal.target.x+Z.x,z:yt.goal.target.z+Z.z}};function Ai(D,Z){const st=Tt(Z.x,Z.y,yt.goal.dist);yt.pan.set(D.x-st.x-yt.framed.x,0,D.z-st.z-yt.framed.z),Nt(),me(),Xe()}function Ts(D,Z,st){yt.zoom=Ua(D,q2,Y2),Nt(),Ai(Z,st)}function As(){an={fingers:Math.min(2,Fe.size),spread:ds(),zoom:yt.zoom,spot:un(Ve())}}const to=()=>Ts(an.zoom*an.spread/ds(),an.spot,Ve());b("pointerdown",D=>{n.setPointerCapture(D.pointerId),Fe.set(D.pointerId,{x:D.clientX,y:D.clientY});const Z=D.pointerType==="mouse"&&(D.button===1||D.button===2||D.shiftKey);if(Fe.size===2||Z){As(),Jt=null,Ee(null),Z&&(n.style.cursor="grabbing");return}if(Fe.size>2)return;Jt={x:D.clientX,y:D.clientY,az:yt.goal.az,el:yt.goal.el,moved:!1};const st=o?It(D,{zones:!0}):null,dt=r?Kt(D):[];if(st&&st.kind!=="room"||dt.length>1){const bt=Jt,qt={x:D.clientX,y:D.clientY};bt.hold=setTimeout(()=>{Jt!==bt||bt.moved||(bt.held=!0,dt.length>1?r(dt,qt,"hold"):(Ne(st)?.bump?.(),o(st)),Xe())},450)}}),b("pointermove",D=>{if(Fe.has(D.pointerId)&&Fe.set(D.pointerId,{x:D.clientX,y:D.clientY}),an){Fe.size>=an.fingers&&to();return}if(Jt){const Z=D.clientX-Jt.x,st=D.clientY-Jt.y;!Jt.moved&&Math.hypot(Z,st)>5&&(Jt.moved=!0,clearTimeout(Jt.hold),Ee(null),n.style.cursor="grabbing"),Jt.moved&&(yt.goal.az=Jt.az-Z*.35,yt.goal.el=Ua(Jt.el+st*.3,$2,X2),Nt(),me(),Xe());return}Ee(It(D,{zones:!0}))}),b("pointerup",D=>{if(Fe.delete(D.pointerId),an){Fe.size?Fe.size>=2&&As():(an=null,n.style.cursor="grab");return}if(!Jt)return;const Z=Jt.moved||Jt.held;if(clearTimeout(Jt.hold),Jt=null,n.style.cursor="grab",Z)return;if(r){const dt=Kt(D);if(dt.length>1){r(dt,{x:D.clientX,y:D.clientY},"tap"),Xe();return}}const st=It(D);if(!st){s(null);return}st.kind==="light"&&ht.get(st.id).bump(),s(st),Xe()}),b("pointercancel",D=>{Fe.delete(D.pointerId),Fe.size?an&&Fe.size>=2&&As():(an=null,n.style.cursor="grab"),Jt&&clearTimeout(Jt.hold),Jt=null}),b("contextmenu",D=>D.preventDefault()),b("pointerleave",()=>{Jt||Ee(null)}),b("wheel",D=>{D.preventDefault();const Z=D.ctrlKey||D.metaKey,st=D.deltaMode===1||D.deltaX===0&&D.wheelDeltaY!==0&&D.wheelDeltaY%120===0;D.timeStamp-Wi>160&&(ni=st?"zoom":"pan"),Wi=D.timeStamp,us=performance.now()+200;const dt=D.deltaMode===1?16:1;if(Z||ni==="zoom"){const qt=Vo(D.clientX,D.clientY);Ts(yt.zoom*Math.exp(D.deltaY*dt*(Z?.0075:.0015)),un(qt),qt);return}const bt=Tt(D.deltaX*dt,D.deltaY*dt,yt.goal.dist);yt.pan.x+=bt.x,yt.pan.z+=bt.z,Nt(),me(),Xe()},{passive:!1}),b("gesturestart",D=>{if(Fe.size)return;D.preventDefault();const Z=Vo(D.clientX,D.clientY);xn={zoom:yt.zoom,spot:un(Z),m:Z}}),b("gesturechange",D=>{xn&&(D.preventDefault(),Ts(xn.zoom/D.scale,xn.spot,xn.m))}),b("gestureend",()=>{xn=null}),n.style.cursor="grab";let di=0,Cl=0,eo=0,Wo=!1,kd=V;function Xe(D=2){eo=Math.max(eo,D),Wo&&!di&&(Cl=performance.now(),Br=0,di=requestAnimationFrame(Pl))}let kr=0,Br=0;function O0(D){if(!(m.maxFps>0))return!1;const Z=1e3/m.maxFps;return kr+=Br?D-Br:Z,Br=D,kr<Z-1.5?!0:(kr=Math.min(kr-Z,Z),!1)}const Rl=.08,F0=.5,$o=()=>Math.min(window.devicePixelRatio||1,m.pixelRatio),Bd=()=>m.motionPixelRatio>0?Math.min($o(),m.motionPixelRatio):$o();let zr=Rl,no=0;function zd(D,Z=!1,st=!1){return!Z&&D===no?!1:(no=D,p.setPixelRatio(D),p.setSize(x,U,!1),ft?.setPixelRatio(D),ft?.setSize(x,U),vt&&(p.getDrawingBufferSize(te),vt.setSize(te.x,te.y,st)),!0)}function Pl(D){if(di=0,O0(D)){Wo&&(di=requestAnimationFrame(Pl));return}const Z=Math.min(.05,(D-Cl)/1e3);Cl=D;let st=ge(Z);zr=st&&Qs>=F0||Jt?0:zr+Z;const dt=Ct.some(kt=>kt.movie.playing),bt=Pt.animating;bt&&(ie+=Z,ie>=1/xM-.004&&(Pt.update(ie)&&(st=!0),Ue.intensity=ne+Pt.flash*1.8,ie=0)),Dt.animating&&(J+=Z,J>=1/x2-.004&&(Dt.update(J)&&(st=!0),J=0));const qt=zr<Rl||dt||bt&&m.batch?Bd():$o(),Ht=qt>no&&no>0&&m.sharpFade>0&&!!vt&&m.glow&&m.glowLite;zd(qt,!1,Ht)&&(st=!0,Ht&&vt.startFade(m.sharpFade)),vt?.fading&&(st=!0),st=Ot(Z)||st;for(const kt of ht.values())st=kt.update(Z)||st;for(const kt of we.values())st=kt.update(Z)||st;st=Mt.update(Z)||st;for(const kt of I.values()){const Xt=kt.material.opacity,xe=kt.userData.goal;Math.abs(Xt-xe)>.005?(kt.material.opacity=Xt+(xe-Xt)*(1-Math.exp(-Z*8)),st=!0):Xt!==xe&&(kt.material.opacity=xe,st=!0)}if(T>0||!st&&(O||Math.abs(yt.az-kd)>1)){if(T>0||O)for(const kt of Et)kt.needsUpdate=!0;p.shadowMap.needsUpdate=!0,T=Math.max(0,T-1),O=!1,kd=yt.az,st=!0}(st||eo>0)&&(cs(Z),k0(D),eo=Math.max(0,eo-1),ce&&st&&i({...ce,...Oe(ce)})),Wo&&(st||eo>0||Pt.animating||Dt.animating||no!==$o()&&!Ct.some(kt=>kt.movie.playing))&&(di=requestAnimationFrame(Pl))}let Hd=0,Gd=!u;const Ll=[];function k0(D){if(Gd)return;const Z=D-Hd;if(Hd=D,Z>0&&Z<1e3&&Ll.push(Z),Ll.length<60)return;Gd=!0;const st=[...Ll].sort((dt,bt)=>dt-bt)[30];st>50&&u(Math.round(1e3/st))}function Hr(){const D=n.getBoundingClientRect();!D.width||!D.height||(x=D.width,U=D.height,zd(zr<Rl?Bd():$o(),!0),M.aspect=x/U,M.setViewOffset(x,U,Y/2,-(X-q)/2,x,U),M.updateProjectionMatrix(),Nt(),Xe(3))}const Gr={lights:ht,acs:we,zoneMeshes:I,get camera(){return M},setInsets(D,Z,st=0){X=D,q=Z,Y=st,Hr()},resize:Hr,get level(){return k.id},setLevel(D){const Z=B.get(D);!Z||Z===k||(k=Z,nt(),yt.focus&&Wd(yt.focus)!==k.id&&(yt.focus=null),ze(yt.az),Nt(),me(),Xe(4),a(k.id))},focus(D){const Z=D&&Wd(D);Z&&Z!==k.id&&Gr.setLevel(Z),yt.focus=D,yt.zoom=D?1:on.zoom,D?yt.pan.set(0,0,0):yt.pan.copy(on.pan),yt.goal.az=F(D?.kind==="ac"?Vd(we.get(D.id).cfg):on.az,yt.goal.az),yt.goal.el=D?.kind==="ac"?30:on.el,Nt(),ye(),Xe()},setTimers(D){let Z=!1;for(const[st,dt]of ht)Z=dt.setTimer(D.get(st)||null)||Z;Z&&Xe(2)},setPresence(D,Z){Mt.set(D,Z),ht.get(D)?.apply({on:!!(Z?.present||Z?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),Xe(3)},setGraphics(D){const Z=m.batch;if(Object.assign(m,D),m.batch!==Z&&Pt.refresh(),("pixelRatio"in D||"motionPixelRatio"in D)&&Hr(),("glow"in D||"glowLite"in D)&&m.glow&&(m.glowLite?ee():Vt()),"glowSamples"in D&&vt&&(vt.dispose(),vt=null),m.glowLite&&ft&&Ft(),"shadowMix"in D&&m.shadowMix!==!1&&(St.castShadow=m.sunShadows),"lampShadows"in D||"lampShadowCap"in D||"lightBudget"in D||"shadowMix"in D){wi="",rn();for(const st of Et)st.needsUpdate=!0}if("sunShadows"in D&&(St.castShadow=m.sunShadows),"sunDetail"in D&&(St.shadow.mapSize.setScalar(m.sunDetail),St.shadow.map?.dispose(),St.shadow.map=null),"windowLight"in D)for(const{beam:st}of gt)st.visible=m.windowLight;return T=3,p.shadowMap.needsUpdate=!0,Xe(4),"antialias"in D&&D.antialias!==p.getContextAttributes()?.antialias||"batch"in D&&!!D.batch!=!!Z||"fastShaders"in D&&!!D.fastShaders!==_.oneTapLampShadows||"lightCull"in D&&!!D.lightCull!==_.lightCull},get graphics(){return{...m,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(x),Math.round(U)],fault:ls}},measure(D=3){return new Promise(Z=>{const st=yt.goal.az;let dt=0;const bt=performance.now(),qt=Ht=>{dt++,yt.goal.az=st+(Ht-bt)/1e3*40,Nt(),Xe(2),Ht-bt<D*1e3?requestAnimationFrame(qt):(yt.goal.az=st,Nt(),Xe(3),Z(Math.round(dt/(Ht-bt)*1e4)/10))};requestAnimationFrame(qt)})},bench(D=4){return new Promise(Z=>{const st=yt.goal.az;Wn=[],$n=[],p.info.autoReset=!1;const dt=performance.now(),bt=(Ht,kt)=>{const Xt=[...Ht].sort((xe,Te)=>xe-Te);return Xt.length?Math.round(Xt[Math.min(Xt.length-1,Math.floor(Xt.length*kt))]*10)/10:null},qt=Ht=>{if(yt.goal.az=st+(Ht-dt)/1e3*40,Nt(),Xe(2),Ht-dt<D*1e3){requestAnimationFrame(qt);return}const kt=Wn,Xt=$n,xe=Xt.slice(1).map((Te,Zn)=>Te-Xt[Zn]);Wn=null,p.info.autoReset=!0,yt.goal.az=st,Nt(),Xe(3),Z({fps:Math.round(Xt.length/((Ht-dt)/1e3)*10)/10,frameMed:bt(xe,.5),frameP90:bt(xe,.9),frameP99:bt(xe,.99),maxFps:m.maxFps||0,cpuMed:bt(kt,.5),cpuP90:bt(kt,.9),calls:Ei.calls,tris:Ei.tris,programs:p.info.programs?.length,lights:Vn?.filter(Te=>Te.visible&&Zs(Te)).length??null,fastShaders:{...Nu},renderPixelRatio:no,graphics:Gr.graphics})};requestAnimationFrame(qt)})},setBackground(D){R.background?.isColor?R.background.set(D):R.background=new Wt(D),Xe(2)},setWeather(D){Pt.set(D),et(),Xe(3)},setSun(D){fe=D&&Number.isFinite(D.azimuth)&&Number.isFinite(D.elevation)?D:null,et(),T=2,Xe(3)},setGroups(D){for(const Z of I.values())Z.parent?.remove(Z),Z.material.map?.dispose(),Z.material.dispose(),Z.geometry.dispose();I.clear();for(const Z of t.levels){const{group:st,meshes:dt}=m2(t,D,Z);w.get(Z.id).group.add(st);for(const[bt,qt]of dt)qt.userData.goal=j,qt.material.opacity=j,I.set(`${Z.id}|${bt}`,qt)}Xe(3)},showGroup(D,Z){for(const[st,dt]of I)st.endsWith(`|${D}`)&&(dt.userData.goal=Z?1:j);Xe()},highlight(D,Z){const st=ht.get(D);return st?(st.cfg.level!==k.id&&Gr.setLevel(st.cfg.level),st.highlight(Z),Xe(),!0):!1},resetView(){on.az=V,on.el=W,on.zoom=1,on.pan.set(0,0,0),yt.zoom=1,yt.pan.set(0,0,0),yt.goal.az=F(yt.focus?.kind==="ac"?Vd(we.get(yt.focus.id).cfg):V,yt.goal.az),yt.goal.el=yt.focus?.kind==="ac"?30:W,Nt(),ye(),Xe()},intro(){Rt({instant:!0});for(const D of ht.values())D.level=0,D.write();for(const D of we.values())D.power=0;Rt({stagger:!0}),Nt(),yt.az=yt.goal.az-16,yt.el=yt.goal.el+9,yt.dist=yt.goal.dist*1.28,yt.target.copy(yt.goal.target),Xe(4)},setRunning(D){Wo=D,D?Xe(4):di&&(cancelAnimationFrame(di),di=0)},renderer:p,dispose({keepRenderer:D=!1}={}){De(),g.abort(),Wo=!1,di&&cancelAnimationFrame(di),di=0,Pt.dispose(),Ft(),Ut?.dispose(),vt?.dispose();for(const dt of N)dt.dispose();if(!D){p.dispose(),p.forceContextLoss();return}const Z=new Set,st=dt=>{dt&&!Z.has(dt)&&(Z.add(dt),dt.dispose())};R.traverse(dt=>{st(dt.geometry);for(const bt of[].concat(dt.material||[]))if(!IM(bt)){for(const qt of Object.values(bt))qt?.isTexture&&!qt.userData.shared&&st(qt);st(bt)}dt.isLight&&dt.shadow?.map&&dt.shadow.dispose()}),R.environment?.isTexture&&st(R.environment),R.background?.isTexture&&st(R.background)},settle(D=6){for(let Z=0;Z<D;Z+=.05){ge(.05),Ot(.05);for(const st of ht.values())st.update(.05);for(const st of we.values())st.update(.05)}for(const Z of Et)Z.needsUpdate=!0;p.shadowMap.needsUpdate=!0,cs(0)}},Vd=D=>V+(Z2[D.wall]??0);function Wd(D){return D.kind==="room"?t.rooms.find(Z=>Z.id===D.id)?.level:(D.kind==="ac"?we:ht).get(D.id)?.cfg.level}return Rt({instant:!0}),Hr(),ge(0,!0),Gr}const Z2={north:-14,west:14,south:0,east:0};function v(n,t,...e){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),t&&(t instanceof Node||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(const[r,a]of Object.entries(t||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,u]of Object.entries(a))o.style.setProperty(l,u);else o.setAttribute(r,a===!0?"":a);for(const r of e.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const Hn=(n,t,e)=>Math.min(e,Math.max(t,n));function pr({min:n,max:t,step:e=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=e}){const u=v("div.slider-fill"),c=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},u,c),d=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const m=b=>{f=b,_(),a(f)},_=()=>{d.style.setProperty("--p",String(Hn((f-n)/(t-n),0,1)))};new ResizeObserver(()=>d.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=b=>{const R=h.getBoundingClientRect(),M=R.height,C=Hn((b.clientX-R.left-M/2)/(R.width-M),0,1),P=n+C*(t-n);return Hn(Math.round(P/e)*e,n,t)};h.addEventListener("pointerdown",b=>{h.setPointerCapture(b.pointerId),d.classList.add("dragging");const R=p(b);R!==f&&m(R)}),h.addEventListener("pointermove",b=>{if(!d.classList.contains("dragging"))return;const R=p(b);R!==f&&m(R)});const g=()=>d.classList.remove("dragging");return h.addEventListener("pointerup",g),h.addEventListener("pointercancel",g),_(),{el:d,set(b){b!==f&&!d.classList.contains("dragging")&&(f=b,_())}}}function J2(n,t,e,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(t.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of e){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const u=n.getBoundingClientRect(),c=t.getBoundingClientRect(),h=s.offsetWidth,d=s.offsetHeight,f=c.top-u.top<d+16,m=Hn(c.right-u.left-h,10,u.width-h-10);s.style.left=`${m}px`,s.style.top=f?`${c.bottom-u.top+8}px`:`${c.top-u.top-d-8}px`;const _=Hn((c.left+c.width/2-u.left-m)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function j2(n){const t=parseInt(String(n).replace("#",""),16);if(Number.isNaN(t))return null;const e=(t>>16&255)/255,i=(t>>8&255)/255,s=(t&255)/255,o=Math.max(e,i,s),r=o-Math.min(e,i,s);let a=0;return r>0&&(o===e?a=(i-s)/r%6:o===i?a=(s-e)/r+2:a=(e-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function wc(n,t,e=1){const i=s=>{const o=(s+n/60)%6;return Math.round((e-e*t*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Ec=.12;function Q2({value:n,onInput:t}){const e=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},e);let s=!1;const o=(u,c,h)=>{i.classList.remove("empty"),e.style.left=`${u*100}%`,e.style.top=`${c*100}%`,e.style.background=h},r=u=>{const c=u&&j2(u);if(!c){i.classList.add("empty");return}o(c.h/360,Hn((1-c.s)/(1-Ec),0,1),wc(c.h,c.s,1))},a=u=>{const c=i.getBoundingClientRect(),h=Hn((u.clientX-c.left)/c.width,0,1),d=Hn((u.clientY-c.top)/c.height,0,1),f=wc(Math.min(359.9,h*360),1-d*(1-Ec),1);o(h,d,f),t(f)};i.addEventListener("pointerdown",u=>{try{i.setPointerCapture(u.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(u)}),i.addEventListener("pointermove",u=>{s&&a(u)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",u=>{const c={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[u.key];if(!c)return;u.preventDefault();const h=Hn((parseFloat(e.style.left)||0)/100+c[0],0,1),d=Hn((parseFloat(e.style.top)||0)/100+c[1],0,1),f=wc(Math.min(359.9,h*360),1-d*(1-Ec),1);o(h,d,f),t(f)}),r(n),{el:i,set(u){s||r(u)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y0=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=y0(s);i.appendChild(o)}),i},eb=(n,t={})=>{const i={...tb,...t};return y0(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bf=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tc=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fb=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ac=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zf=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hf=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gf=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vf=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wf=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $f=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZS=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sw=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aw=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lw=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qf=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uw=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hw=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pw=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],Yf={wxCloud:Db,wxCloudSun:Lb,wxCloudMoon:Cb,wxRain:Rb,wxDrizzle:wb,wxStorm:Ab,wxSnow:Pb,wxFog:Eb,wxHail:Tb,wxArrow:vS,wxGauge:Xb,wxWind:QS,pin:dS,power:ES,sun:Xf,sofa:HS,film:Hb,moon:gS,door:Ob,ceiling:jb,pendant:iS,spots:Hf,floor:tS,table:Qb,strip:$f,chandelier:qb,sconce:nS,track:VS,linear:Gf,cove:yS,mirror:TS,garden:Gb,downlight:bb,pictureLight:$b,stepLight:Wb,uplight:KS,lantern:eS,cluster:ib,ring:tw,flood:Xf,utensils:rw,pencil:bS,wand:cw,car:fb,evCharger:zb,curtain:xS,shutter:ub,cool:zS,heat:zf,dry:Bb,fan:Ac,auto:CS,wind:uw,leaf:rS,down:mb,back:gb,plus:wS,minus:Gf,thermo:JS,sliders:kS,check:pb,home:Kb,settings:IS,ac:Bf,folder:Vb,plug:Vf,dim:YS,bright:qS,tv:iw,bed:lb,palette:_S,sparkles:$f,close:dw,shield:US,link:aS,copy:Ub,chat:pS,book:db,terminal:ZS,rotate:RS,globe:Yb,laptop:sS,clock:Sb,box:Tc,download:Fb,undo:sw,activity:nb,key:Jb,external:rb,camera:hb,stop:XS,homeassistant:Zb,phone:BS,radar:Wf,ok:Mb,alert:yb,next:vb,unlink:ow,spinner:cS,bridge:LS,bulb:Hf,list:lS,trash:ew,fit:DS,redo:AS,map:hS,opening:Nb,furniture:ob,layers:oS,stairs:xb,rotateCw:PS,zoomIn:fw,zoomOut:pw,split:$S,duplicate:Ib,window:sb,room:WS,switch:jS,outlet:Vf,ceilingFan:Ac,speaker:GS,soundbar:ab,appliance:Tc,washer:qf,dryer:qf,fridge:Tc,maximize:fS,minimize:mS,lock:uS,presence:Wf,bike:cb,floorFan:Ac,leak:kb,gas:zf,co2:Bf,valve:hw,siren:NS,warning:nw,volume:aw,muted:lw,play:SS,pause:MS,skipBack:OS,skipFwd:FS,up:_b};function wt(n,t=18,e=1.8){const i=eb(Yf[n]||Yf.sparkles);return i.setAttribute("width",t),i.setAttribute("height",t),i.setAttribute("stroke-width",e),i.classList.add("icon"),i}const Bu="house3d.theme",qs={acs:{name:"ACS",swatch:["#F47B2A","#C52551","#FBB31A"],accent:"#F47B2A",accentRgb:"244, 123, 42",accentHi:"#FFA56B",accent2:"#C52551",accent3:"#FBB31A",bg:"#0e0b0a",panelRgb:"26, 19, 16",mood:"#2c1509",body:["#7a4a2c","#5c2234","#1b1513"],muted:"rgba(246, 236, 228, 0.6)",faint:"rgba(246, 236, 228, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},crimson:{name:"ACS Crimson",swatch:["#E0446E","#F47B2A","#2b0d17"],accent:"#D93A64",accentRgb:"217, 58, 100",accentHi:"#FF86A6",accent2:"#F47B2A",accent3:"#FBB31A",bg:"#0f090b",panelRgb:"28, 15, 20",mood:"#2e0c18",body:["#6e2a3c","#6a3a22","#1a1215"],muted:"rgba(246, 232, 236, 0.6)",faint:"rgba(246, 232, 236, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},midnight:{name:"Midnight",swatch:["#3d8bff","#17274f","#ffb46b"],accent:"#3d8bff",accentRgb:"61, 139, 255",accentHi:"#6fb0ff",accent2:"#2f7cf6",accent3:"#ffb46b",bg:"#0a0e1a",panelRgb:"14, 18, 30",mood:"#17274f",body:["#5b6f8f","#6e5a4a","#2b3140"],muted:"rgba(222, 230, 247, 0.58)",faint:"rgba(222, 230, 247, 0.34)",display:null},emerald:{name:"Emerald",swatch:["#22b573","#0d2a1d","#f3c969"],accent:"#1fa868",accentRgb:"31, 168, 104",accentHi:"#6fe3a8",accent2:"#0f7a4a",accent3:"#f3c969",bg:"#070f0c",panelRgb:"12, 22, 18",mood:"#0c2a1d",body:["#2f6a52","#5a5a34","#121a17"],muted:"rgba(226, 244, 236, 0.58)",faint:"rgba(226, 244, 236, 0.34)",display:null},royal:{name:"Royal",swatch:["#8b5cf6","#24164a","#f0abfc"],accent:"#7c4dff",accentRgb:"124, 77, 255",accentHi:"#b49bff",accent2:"#5b2fd6",accent3:"#f0abfc",bg:"#0b0915",panelRgb:"20, 15, 36",mood:"#23154a",body:["#4e3d8a","#6a3a5c","#16131f"],muted:"rgba(234, 228, 250, 0.58)",faint:"rgba(234, 228, 250, 0.34)",display:null}},Ud="acs";let zu=Ud;const Hu=new Set;function Gu(){try{return localStorage.getItem(Bu)}catch{return null}}function M0(){const n=Gu();return qs[n]?n:qs[zu]?zu:Ud}function Vu(){return qs[M0()]}function mw(n){return Hu.add(n),()=>Hu.delete(n)}let Kf=!1;function gw(){if(Kf)return;Kf=!0;const n=document.createElement("link");n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&display=swap",document.head.appendChild(n)}function Nd(){const n=M0(),t=qs[n],e=document.documentElement.style;document.documentElement.dataset.theme=n,e.setProperty("--accent",t.accent),e.setProperty("--accent-rgb",t.accentRgb),e.setProperty("--accent-hi",t.accentHi),e.setProperty("--accent-2",t.accent2),e.setProperty("--accent-3",t.accent3),e.setProperty("--bg",t.bg),e.setProperty("--panel-rgb",t.panelRgb),e.setProperty("--mood-idle",t.mood),e.setProperty("--muted",t.muted),e.setProperty("--faint",t.faint),e.setProperty("--body-a",t.body[0]),e.setProperty("--body-b",t.body[1]),e.setProperty("--body-c",t.body[2]),t.display?(gw(),e.setProperty("--f-display",t.display)):e.removeProperty("--f-display");for(const i of Hu)i(t,n);return t}function vw(n){return zu=qs[n]?n:Ud,Nd()}function Zf(n){try{n&&qs[n]?localStorage.setItem(Bu,n):localStorage.removeItem(Bu)}catch{}return Nd()}const Wu="house3d:kiosk",$u="house3d-kiosk",_w=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,xw=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function b0(){try{const t=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=t?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:t,root:i}}catch{return{}}}function Jf(n,t){if(!n||n.getElementById($u))return!!n;const e=document.createElement("style");return e.id=$u,e.textContent=t,n.appendChild(e),!0}function jf(n){n?.getElementById($u)?.remove()}const Od=()=>{try{return localStorage.getItem(Wu)==="1"}catch{return!1}};function S0(){const{main:n,root:t}=b0(),e=Jf(n,_w),i=Jf(t,xw);return e&&i}function w0(){const{main:n,root:t}=b0();jf(n),jf(t)}function yw(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function Mw(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function bw(){const n=!Od();try{n?localStorage.setItem(Wu,"1"):localStorage.removeItem(Wu)}catch{}return n?(yw(),{on:n,ok:S0()}):(w0(),Mw(),{on:n,ok:!0})}function Sw(){if(Od()){let n=0;const t=setInterval(()=>{(S0()||++n>20)&&clearInterval(t)},250)}window.addEventListener("pagehide",w0)}const sn=(n,...t)=>n.replaceChildren(...t.flat(1/0).filter(e=>e!=null&&e!==!1)),Cc="house3d_auto_",ww=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],Rc=n=>String(Math.abs(n)).padStart(2,"0"),Ur=n=>JSON.parse(JSON.stringify(n??null)),Ze=n=>n==null?[]:Array.isArray(n)?n:[n],Qi=n=>String(n||"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase());let xi=null,Oa=null;function Xu(){return xi?Promise.resolve(xi):Oa||(Oa=(async()=>{const n=Ye(),t=_=>new Promise(p=>{let g=!1;n.connection.subscribeMessage(b=>{g||(g=!0,p(b))},{type:_}).then(b=>setTimeout(()=>b(),1e3)).catch(()=>p({})),setTimeout(()=>{g||(g=!0,p({}))},5e3)}),e=async _=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:_}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([t("trigger_platforms/subscribe"),t("condition_platforms/subscribe"),e("triggers"),e("conditions"),e("services"),e("title")]),u=_=>l[`component.${_}.title`]||Qi(_),c={...o,...r,...a},h=(_,p,g)=>{const[b,R]=p.split(".");return c[`component.${b}.${_}.${R}.${g}`]},d=Object.entries(i).map(([_,p])=>({key:_,kind:"smart",group:u(_.split(".")[0]),name:h("triggers",_,"name")||Qi(_.split(".")[1]),desc:h("triggers",_,"description")||"",def:p,field:g=>h("triggers",_,`fields.${g}.name`)||Qi(g)})),f=Object.entries(s).map(([_,p])=>({key:_,kind:"smart",group:u(_.split(".")[0]),name:h("conditions",_,"name")||Qi(_.split(".")[1]),desc:h("conditions",_,"description")||"",def:p,field:g=>h("conditions",_,`fields.${g}.name`)||Qi(g)})),m=[];for(const[_,p]of Object.entries(n.services))for(const[g,b]of Object.entries(p)){const R=`${_}.${g}`;m.push({key:R,kind:"service",group:u(_),name:h("services",R,"name")||b.name||Qi(g),desc:h("services",R,"description")||b.description||"",def:b,field:M=>h("services",R,`fields.${M}.name`)||b.fields?.[M]?.name||Qi(M)})}return xi={triggers:d,conditions:f,actions:m,domainName:u},xi})(),Oa)}function Fd(){const n=Ye(),t=e=>{const i=n.entities?.[e],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(e=>({id:e.entity_id,domain:e.entity_id.split(".")[0],name:e.attributes.friendly_name||e.entity_id,area:t(e.entity_id),dc:e.attributes.device_class||"",unit:e.attributes.unit_of_measurement||""})).sort((e,i)=>(e.area+e.name).localeCompare(i.area+i.name))}const ul=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function E0(n){const t=Ze(n).filter(Boolean);return t.length?e=>t.some(i=>(!i.domain||Ze(i.domain).includes(e.domain))&&(!i.device_class||Ze(i.device_class).includes(e.dc))):()=>!0}function Or(n,t,{multi:e=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=Fd().filter(i);let r=e?Ze(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),u=v("div.au-chips"),c=()=>{sn(u,...(e?r:r?[r]:[]).map(d=>v("span.au-chip",ul(o.find(f=>f.id===d))||d,v("button",{"aria-label":"Remove",onclick:()=>{r=e?r.filter(f=>f!==d):null,c(),t(r)}},"×")))),a.hidden=!e&&!!r},h=()=>{const d=a.value.trim().toLowerCase(),f=(d?o.filter(m=>`${m.area} ${m.name} ${m.id}`.toLowerCase().includes(d)):o).slice(0,d?10:6);sn(l,...f.map(m=>v("button.au-opt",{onmousedown:_=>_.preventDefault(),onclick:()=>{r=e?[...new Set([...r,m.id])]:m.id,a.value="",sn(l),c(),t(r)}},v("b",m.name),v("small",m.area||m.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>sn(l),150)),c(),v("div.au-picker",u,a,l)}const In=(n,t,e)=>{const i=v("div.disp-seg"),s=()=>sn(i,...n.map(([o,r])=>v(`button.pill${t()===o?".on":""}`,{onclick:()=>{e(o),s()}},r)));return s(),i},os=(n,t,{min:e,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:e,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>t(a.target.value===""?void 0:Number(a.target.value))}),ks=(n,t,e="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:e,oninput:s=>t(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:e,oninput:s=>t(s.target.value)});function dl(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const t=String(n).trim().startsWith("-"),[e,i,s]=String(n).replace("-","").split(":").map(Number);return(t?-1:1)*((e||0)*3600+(i||0)*60+(s||0))}const Ew=n=>`${n<0?"-":""}${Rc(Math.floor(Math.abs(n)/3600))}:${Rc(Math.floor(Math.abs(n)%3600/60))}:${Rc(Math.abs(n)%60)}`;function yr(n,t,{signed:e=!1}={}){const i=dl(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>t(Ew((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",e?In([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,os(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),os(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),os(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function Nr(n,t,e=3){const i=v("textarea.rt-input.au-text.au-json",{rows:e,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){t(void 0),i.classList.remove("bad");return}try{t(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function hl(n,t,e){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",os(t(),e,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return In([[!0,"Yes"],[!1,"No"]],()=>!!t(),e);case"text":case"state":case"theme":case"conversation_agent":return ks(t(),e,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(t()||"").slice(0,8),oninput:r=>e(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:t()||"",oninput:r=>e(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(t()||"").replace(" ","T").slice(0,16),oninput:r=>e(`${r.target.value.replace("T"," ")}:00`)});case"duration":return yr(t(),e,{signed:o.mode==="offset"});case"select":{const r=Ze(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,Qi(a)]);if(o.multiple){const a=()=>Ze(t()),l=v("div.disp-seg"),u=()=>sn(l,...r.map(([c,h])=>v(`button.pill${a().includes(c)?".on":""}`,{onclick:()=>{const d=a();e(d.includes(c)?d.filter(f=>f!==c):[...d,c]),u()}},h)));return u(),l}return r.length<=8?In(r,t,e):v("select.rt-input",{onchange:a=>e(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:t()===a},l)))}case"automation_behavior":return o.mode==="condition"?In([["any","Any one of them"],["all","All of them"]],()=>t()||"any",e):In([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>t()||"each",e);case"entity":return Or(t(),e,{multi:!!o.multiple,filter:E0(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=Ze(t()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const u=l.target.value;e([1,3,5].map(c=>parseInt(u.slice(c,c+2),16)))}})}case"color_temp":return v("div.au-line",os(t(),e,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=Ze(o.unit_of_measurement),a=t()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return t()||e(a),v("div.au-line",In([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,e({...a})}),os(a.value?.number,l=>{a.value={...a.value,number:l},e({...a})},{width:90}),r.length>1?In(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},e({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return Nr(t(),e)}}function Tw(n,t,e){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",e(r),a.required?null:v("small"," optional")),hl(a.selector,()=>t[r],l=>{l===void 0||l===""?delete t[r]:t[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,u]of Object.entries(a.fields))s.push([l,u]);continue}a.required||t[r]!==void 0?(t[r]===void 0&&a.default!==void 0&&(t[r]=Ur(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>t[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},wt("sliders",13),`More options (${s.length})`);for(const[l,u]of s)r.append(o(l,u));i.append(a,r)}return i}const T0=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],A0=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],C0=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],Aw={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function Cw(n,t){const e=n==="trigger"?xi.triggers:n==="condition"?xi.conditions:xi.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?T0:n==="condition"?A0:C0).map(p=>({...p,group:i,kind:"classic"})),...e],r=Aw[n].map(p=>o.find(g=>g.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,g)=>p===i?-1:g===i?1:p.localeCompare(g));let l=null;const u=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),c=v("div.au-groups"),h=v("div.au-cat");let d=null;const f=p=>{d.remove(),t(p)},m=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),_=()=>{const p=u.value.trim().toLowerCase();sn(c,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,_()}},"Popular"),a.map(b=>v(`button.pill${l===b?".on":""}`,{onclick:()=>{l=b,u.value="",_()}},b)));const g=p?o.filter(b=>`${b.name} ${b.desc} ${b.group} ${b.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(b=>b.group===l):r;sn(h,g.length?g.map(m):v("div.au-note","Nothing found"))};u.addEventListener("input",_),d=v("div.au-overlay",{onclick:p=>{p.target===d&&d.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>d.remove()},wt("close",15))),u,c,h)),_(),document.body.append(d),u.focus()}function Rw(n,t){if(t.kind==="classic")return t.make();const e={};for(const[s,o]of Object.entries(t.def.fields||{}))o.required&&o.default!==void 0&&(e[s]=Ur(o.default));if(n==="action"){const s={action:t.key};return t.def.target&&(s.target={entity_id:[]}),Object.keys(e).length&&(s.data=e),s}const i={[n]:t.key};return t.def.target&&(i.target={entity_id:[]}),i.options=e,i}function Pw(n,t){if(n==="action"){const o=t.action||t.service;if(o){const l=xi.actions.find(u=>u.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in t)||(t.condition?"condition":"");return{title:C0.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const e=t[n]||t.platform,i=(n==="trigger"?xi.triggers:xi.conditions).find(o=>o.key===e);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&e==="state"&&Ze(t.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?T0:A0).find(o=>o.key===e)?.name||Qi(e),sub:"Classic",classic:e}}const Fa=new WeakSet,Lw=n=>{const t=Ze(n.target?.entity_id??n.entity_id);if(!t.length)return"";const e=Ye()?.states||{},i=s=>e[s]?.attributes?.friendly_name||s;return t.length===1?i(t[0]):`${i(t[0])} +${t.length-1}`};function gi(n,t){const e=v("div.au-steps"),i=(o,r)=>{const a=Pw(n,o),l=o.enabled===!1,u=Fa.has(o),c=Lw(o),h=()=>{u?Fa.delete(o):Fa.add(o),s()};return v(`div.au-step${l?".off":""}${u?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:u?"Open":"Fold",onclick:h},wt(u?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${c?" · "+c:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{t.splice(r-1,0,t.splice(r,1)[0]),s()}},wt("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},wt(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{t.splice(r+1,0,Ur(o)),s()}},wt("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{t.splice(r,1),s(),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},wt("close",13)))),u?null:R0(n,o,a))};function s(){sn(e,t.map(i),v("button.pill.au-add",{onclick:async()=>{await Xu(),Cw(n,o=>{t.forEach(a=>Fa.add(a));const r=Rw(n,o);t.push(r),s(),requestAnimationFrame(()=>e.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},wt("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),e}function Dw(n,t){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),Or(Ze(n.target.entity_id),e=>{n.target.entity_id=e},{multi:!0,filter:E0(t?.entity),placeholder:"Add devices… (search by room or name)"}))}const fl=(n,t)=>{if(t){for(const e of Object.keys(n))delete n[e];Object.assign(n,t)}};function R0(n,t,e){if(e.it){const i=n==="action"?t.data||={}:t.options||={};return v("div.au-fields",e.it.def.target?Dw(t,e.it.def.target):null,Tw(e.it.def.fields,i,e.it.field))}if(n==="trigger")switch(e.classic){case"time":return v("div.au-field",v("label","At"),hl({time:{}},()=>t.at,i=>{t.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),In([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>t.hours==="/1"?"hour":t.minutes,i=>{i==="hour"?(t.hours="/1",t.minutes=0):(delete t.hours,t.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),Or(Ze(t.entity_id),i=>{t.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),ks(t.from,i=>{i?t.from=i:delete t.from},"any"),v("span","To"),ks(t.to,i=>{i?t.to=i:delete t.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),yr(t.for,i=>{dl(i)?t.for=i:delete t.for})));case"numeric_state":return P0(t);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),ks(Ze(t.command).join(`
`),i=>{t.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return In([["start","Starts"],["shutdown","Shuts down"]],()=>t.event,i=>{t.event=i});case"template":return v("div.au-field",v("label","Template"),ks(t.value_template,i=>{t.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return Nr(t,i=>fl(t,i),4)}if(n==="condition"||e.block==="condition")return Iw(t);switch(e.block){case"delay":return v("div.au-field",v("label","Wait for"),yr(t.delay,i=>{t.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),gi("trigger",t.wait_for_trigger=Ze(t.wait_for_trigger)),v("div.au-field",v("label","Give up after"),yr(t.timeout,i=>{dl(i)?t.timeout=i:delete t.timeout})),v("div.au-field",v("label","If it gives up"),In([[!0,"Carry on"],[!1,"Stop"]],()=>t.continue_on_timeout!==!1,i=>{t.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),gi("condition",t.if=Ze(t.if)),v("div.au-sub","Then"),gi("action",t.then=Ze(t.then)),v("div.au-sub","Else (optional)"),gi("action",t.else=Ze(t.else)));case"repeat":{const i=t.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>sn(o,s()==="count"?v("div.au-line",v("span","Times"),os(i.count,a=>{i.count=a||1},{min:1,width:70})):gi("condition",i[s()]=Ze(i[s()])));return r(),v("div.au-fields",In([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),gi("action",i.sequence=Ze(i.sequence)))}case"parallel":return gi("action",t.parallel=Ze(t.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),ks(t.stop,i=>{t.stop=i}));default:return Nr(t,i=>fl(t,i),4)}}function P0(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),Or(Ze(n.entity_id),t=>{n.entity_id=t},{multi:!0,filter:t=>["sensor","number","input_number","climate"].includes(t.domain)})),v("div.au-line",v("span","Above"),os(n.above,t=>{t===void 0?delete n.above:n.above=t}),v("span","Below"),os(n.below,t=>{t===void 0?delete n.below:n.below=t})))}function Iw(n){const t=n.condition;if(t==="state"&&Ze(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(t==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),Or(Ze(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),In([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),yr(n.for,i=>{dl(i)?n.for=i:delete n.for})));if(t==="numeric_state")return P0(n);if(t==="time"){const i=()=>Ze(n.weekday),s=v("div.disp-seg"),o=()=>sn(s,...ww.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(u=>u!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),hl({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),hl({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(t==="and"||t==="or"||t==="not")return gi("condition",n.conditions=Ze(n.conditions));if(t==="template")return v("div.au-field",v("label","Template"),ks(n.value_template,i=>{n.value_template=i},"",!0));if(t==="sun")return v("div.au-line",v("span","After"),In([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),In([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const e=xi.conditions.find(i=>i.key===t);return e?R0("condition",n,{it:e}):Nr(n,i=>fl(n,i),4)}function Uw(){const n=Fd(),t=n.filter(l=>l.domain==="light"),e=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys(Ye()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=t.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=e&&(t.find(l=>l.area&&l.area===e.area)||t[0]);return[t[0]&&{title:`Tell me when ${ul(t[0])} turns on`,cfg:{alias:`${t[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[t[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${ul(t[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${e.area||e.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[e.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},t.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}}]}},t.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const L0=()=>Object.keys(Ye()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function Nw(n){const t=Ye(),e=L0();if(!e)throw new Error("no-ai");const i=Fd().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${ul(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(t.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await t.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:e},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function Ow(n,t){const e=Ye();if(!e?.callApi||!e.user?.is_admin){sn(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}Xu();function i(){sn(t.headSlot);const o=Object.values(e.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(Cc)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(Cc)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),u=v("button.pill.primary",{onclick:()=>h()},wt("sparkles",14),"Make it"),c=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){t.toast("Write your idea first");return}if(!L0()){sn(c,wt("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}u.disabled=!0,sn(c,wt("spinner",14),v("span","Thinking…"));try{const m=await Nw(f);sn(c),t.toast("Here is a draft: check it, then Save"),s(m,null)}catch(m){sn(c,wt("alert",14),v("span",`The AI could not make it: ${m?.message||m}. Try saying it differently, or build it below.`))}finally{u.disabled=!1}}const d=(f,m)=>{const _=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",wt("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",_?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{e.callService("automation","trigger",{entity_id:f.entity_id}),t.toast("Running")}},wt("play",15)),v(`button.round${_?".on":""}`,{title:_?"Turn off":"Turn on",onclick:async()=>{await e.callService("automation",_?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},wt("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await e.callApi("GET",`config/automation/config/${p}`),p)}catch{t.toast("This one is in YAML: edit it in Home Assistant")}}},wt("pencil",15)):null,m?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await e.callApi("DELETE",`config/automation/config/${p}`),t.toast("Deleted"),setTimeout(i,600))}},wt("trash",15)):null)};sn(n,v("div.au-ai",l,v("div.au-ai-row",u,v("button.pill",{onclick:()=>s(null,null)},wt("plus",14),"Build step by step"))),c,v("div.field-label",v("span","Ideas")),v("div.au-ideas",Uw().map(f=>v("button.au-idea-btn",{onclick:()=>s(Ur(f.cfg),null)},wt("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>d(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>d(f,!1))):null)}async function s(o,r){sn(n,v("div.au-note",wt("spinner",14)," Loading Home Assistant’s triggers and actions…")),await Xu();const a=o?Ur(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=Ze(a.triggers??a.trigger),delete a.trigger,a.conditions=Ze(a.conditions??a.condition),delete a.condition,a.actions=Ze(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),u=v("div.au-editor");let c=!1;const h=()=>{if(c){sn(u,Nr(a,R=>fl(a,R),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),m=v("div.field-label.au-sec",v("span","2 · And if (optional)")),_=v("div.field-label.au-sec",v("span","3 · Then do")),p=R=>R.scrollIntoView({block:"start",behavior:"smooth"}),g=v("div.au-jump"),b=()=>sn(g,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(m)},"And if"),v("button.pill",{onclick:()=>p(_)},"Then do"));b(),u.addEventListener("au-changed",b),sn(u,g,f,gi("trigger",a.triggers),m,gi("condition",a.conditions),_,gi("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),In([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,R=>{a.mode=R}))};async function d(){if(!String(a.alias||"").trim()){t.toast("Give it a name"),l.focus();return}if(!a.triggers.length){t.toast("Add at least one trigger (When)");return}if(!a.actions.length){t.toast("Add at least one action (Then do)");return}const f=await e.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),m=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(m){t.toast(`Check “${m==="triggers"?"When":m==="conditions"?"And if":"Then do"}”: ${f[m].error}`);return}const _=r||`${Cc}${Date.now().toString(36)}`;try{await e.callApi("POST",`config/automation/config/${_}`,{...a,id:_,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),t.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){t.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}sn(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),In([[!1,"Simple"],[!0,"JSON"]],()=>c,f=>{c=f,h()})),u,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:d},wt("check",15),"Save"))),sn(t.headSlot,v("button.pill.primary.rt-save-top",{onclick:d},wt("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&u.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const Pc=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),Fw=["sun","moon","bed","sofa","film","utensils","door","sparkles"],qu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],kw=[-60,-30,-15,0,15,30,60],Bw=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function D0(n){if(!n||n.kind==="none")return"Button only";const t=!n.days||n.days.length===7?"every day":qu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${t}`;const e=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${e} · ${t}`}function zw(n,t){const e={};for(const[i,s]of Object.entries(n)){const o=t.lightCfg.get(i),r=o&&Un(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?e[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?e[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:e[r]={state:s.on?"on":"off"}}return e}function Hw(n){if(!n||n.kind==="none")return null;const t=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,e=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:t(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[e],conditions:i}}async function Qf(n,t,{remove:e=!1}={}){const i=Ye();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(e)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=zw(n.lights,t);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=Hw(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${D0(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function tp(){return structuredClone(await gp()||await nd())}function Gw(n,t,e,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=e.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const u=v("div.disp-seg.rt-tabs"),c=()=>u.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([R,M])=>v(`button.pill${l===R?".on":""}`,{onclick:()=>{l=R,c(),h()}},M))),h=()=>l==="autos"?Ow(s,{toast:e.toast,headSlot:r}):p(),d=[a,u,s],f=n.lights.filter(R=>!R.dumb&&!(R.plate&&!Un(R))),m=new Map(n.rooms.map(R=>[R.id,R.name])),_=new Map;for(const R of f)_.has(R.room)||_.set(R.room,[]),_.get(R.room).push(R);function p(){r.replaceChildren();const R=n.scenes;Pc(s,v("button.pill.primary.rt-new",{onclick:()=>{g(null)}},wt("plus",15),"New scene"),R.length?v("div.rt-list",R.map(M=>v("div.rt-row",v("span.rt-ic",wt(M.icon,18)),v("div.rt-txt",v("b",M.name),v("small",M.routine?D0(M.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{t.applyScene(M.id),e.toast(`${M.name} on`)}},wt("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>g(M)},wt("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>b(M)},wt("trash",15))))):null,v("div.sheet-note",wt("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function g(R){const M=R?structuredClone({...R,routine:R.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},C=M.routine.when;C.days||=qu.map(([O])=>O),C.at||="22:30",C.offset??=0;const P=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:M.name,oninput:O=>{M.name=O.target.value}}),z=v("div.disp-seg"),E=()=>z.replaceChildren(...Fw.map(O=>v(`button.pill.rt-icon${M.icon===O?".on":""}`,{onclick:()=>{M.icon=O,E()}},wt(O,16)))),y=v("div.rt-devices"),S=()=>y.replaceChildren(...[..._].map(([O,w])=>v("div.rt-room",v("div.rt-room-head",v("b",m.get(O)||O),v("button.pill",{onclick:()=>{for(const I of w)M.lights[I.id]={on:!0,...I.capabilities.includes("brightness")?{brightness:1}:{}};S()}},"All on"),v("button.pill",{onclick:()=>{for(const I of w)M.lights[I.id]={on:!1};S()}},"All off"),v("button.pill",{onclick:()=>{for(const I of w)delete M.lights[I.id];S()}},"Not in scene")),w.map(I=>{const L=M.lights[I.id],j=L?L.on?"on":"off":"skip",at=Mt=>{Mt==="skip"?delete M.lights[I.id]:Mt==="off"?M.lights[I.id]={on:!1}:M.lights[I.id]={on:!0,...I.capabilities.includes("brightness")?{brightness:L?.brightness??1}:{}},S()},ht=j==="on"&&I.capabilities.includes("brightness")?pr({min:5,max:100,step:1,value:Math.round((L.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:Mt=>{M.lights[I.id].brightness=Mt/100}}).el:null;return v(`div.rt-dev${j!=="skip"?".picked":""}`,{"data-id":I.id},v("div.rt-dev-top",v("span.rt-dev-ic",wt(I.type,15)),v("span.rt-dev-name",I.name,Un(I)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([Mt,Dt])=>v(`button.pill${j===Mt?".on":""}`,{onclick:()=>at(Mt)},Dt)))),ht)})))),B=v("div.disp-seg"),k=v("div.rt-when"),V=()=>{B.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([w,I])=>v(`button.pill${C.kind===w?".on":""}`,{onclick:()=>{C.kind=w,V()}},I)));const O=v("div.disp-seg",qu.map(([w,I])=>v(`button.pill${C.days.includes(w)?".on":""}`,{onclick:()=>{C.days=C.days.includes(w)?C.days.filter(L=>L!==w):[...C.days,w],C.days.length||(C.days=[w]),V()}},I)));Pc(k,C.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:C.at,oninput:w=>{C.at=w.target.value||"22:30"}}):null,C.kind==="sunset"||C.kind==="sunrise"?v("div.disp-seg",kw.map(w=>v(`button.pill${C.offset===w?".on":""}`,{onclick:()=>{C.offset=w,V()}},w===0?"On time":`${w>0?"+":"−"}${Math.abs(w)} min`))):null,C.kind!=="none"?v("div.field-label",v("span","Days")):null,C.kind!=="none"?O:null)},W=new Set(f.map(O=>O.id)),N=t.on(O=>{if(!y.isConnected){N();return}if(O.type!=="light"||!W.has(O.id))return;const w=f.find(j=>j.id===O.id),I=t.state.lights[O.id];M.lights[O.id]=I.on?{on:!0,...w.capabilities.includes("brightness")&&I.brightness!=null?{brightness:I.brightness}:{}}:{on:!1},S();const L=y.querySelector(`[data-id="${CSS.escape(O.id)}"]`);L&&(L.scrollIntoView({block:"nearest",behavior:"smooth"}),L.classList.add("flash"),setTimeout(()=>L.classList.remove("flash"),900))}),H=v("button.pill.primary",{onclick:()=>T()},wt("check",15),"Save");async function T(){if(!M.name.trim()){e.toast("Give the scene a name"),P.focus();return}if(!Object.keys(M.lights).length){e.toast("Pick at least one light (On or Off)");return}H.disabled=!0;try{const O=await tp();O.scenes||=[],M.name=M.name.trim(),M.id||=`${Bw(M.name)}_${Math.random().toString(36).slice(2,6)}`;const w={id:M.id,name:M.name,icon:M.icon,lights:M.lights,routine:{when:{...C}}};C.kind==="none"&&(w.routine.when={kind:"none"});const I=O.scenes.findIndex(j=>j.id===M.id);I>=0?O.scenes[I]={...O.scenes[I],...w}:O.scenes.push(w);const L=await Qf(w,t);await zc(O),e.toast(L.skipped?"Saved in House 3D (Home Assistant automations need an admin)":L.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${L.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(O){H.disabled=!1,e.toast(`Could not save: ${O?.message||O}`)}}Pc(s,v("div.field-label",v("span","Name")),P,v("div.field-label",v("span","Icon")),z,v("div.field-label",v("span","Lights")),v("div.rt-tip",wt("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{M.lights={};for(const O of f){const w=t.state.lights[O.id];w?.on&&(M.lights[O.id]={on:!0,...O.capabilities.includes("brightness")&&w.brightness!=null?{brightness:w.brightness}:{}})}S(),e.toast(Object.keys(M.lights).length?`${Object.keys(M.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const O of f)M.lights[O.id]={on:!1};S()}},"Everything off"),v("button.pill",{onclick:()=>{M.lights={},S()}},"Clear")),y,v("div.field-label",v("span","When")),B,k,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),H)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>T()},wt("check",15),"Save")),E(),S(),V(),P.focus()}async function b(R){if(confirm(`Delete “${R.name}”? Its Home Assistant scene and automation go too.`))try{const M=await tp();M.scenes=(M.scenes||[]).filter(C=>C.id!==R.id),await Qf(R,t,{remove:!0}),await zc(M),e.toast(`${R.name} deleted`),setTimeout(()=>location.reload(),700)}catch(M){e.toast(`Could not delete: ${M?.message||M}`)}}return c(),h(),{nodes:d,update(){}}}const Yu={none:"",good:"Good",fair:"Fair",poor:"Poor",bad:"Bad"},Os=(n,t)=>Number.isFinite(t?.value)?t.value:n.link?.id?null:t?.on?1480:620,Ku=n=>`${Math.round(n).toLocaleString("en-US")} ppm`,Lc={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},Vw={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},Ww={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},ep=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],$w="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",np="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",Xw="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",lr=new Wt("#17274f"),qw=["curtain","shutter","car","evCharger","bike"],Yw=n=>!n.device&&!n.plate&&!qw.includes(n.type),Fs=new Wt,Dc=n=>`#${n.getHexString()}`;function ka(n,t){if(n.type==="bike"||n.type==="car")return t.on?"Charging":"Not charging";if(n.type==="evCharger")return t.on?"Charging":"Idle";if(n.cover)return t.on?n.capabilities.includes("brightness")?`Open ${Math.round(t.brightness*100)}%`:"Open":"Closed";if(n.type==="leak")return t.on?"Water detected":"Dry";if(n.type==="gas")return t.on?"Gas detected":"Clear";if(n.type==="co2"){const e=Os(n,t);return e!=null?`${Ku(e)} · ${Yu[Ir(e)]} air`:"No reading"}if(n.type==="valve")return t.on?"Open":"Closed";if(n.type==="siren")return t.on?"Sounding":"Silent";if(!t.on)return"Off";if(n.type==="ceilingFan"){const e=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return e&&i?"On · light and fan":e?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(t.brightness*100)}%`:"On"}function Kw(n,t){const e=Hn((n-t.min)/(t.max-t.min),0,1);return Fs.set("#1c4fc0").lerp(new Wt("#8a3d12"),e).clone()}function Zw(n,t,e,{onFocus:i,onMenu:s,onSunMode:o=null}){lr.set(Vu().mood);const{state:r}=e,a={room:"all",sheet:null,level:t.levels[0].id};let l=null;const u=new Map(t.rooms.map(F=>[F.id,F.name])),c=t.lights.filter(F=>!F.plate&&!F.dumb&&!F.device);let h=new Map,d=new Map;const f=[];function m(F,x){const U=F.members.filter(X=>e.lightCfg.get(X)?.critical);if(!U.length){g.toggle(F,x);return}for(const X of F.members)U.includes(X)||e.setLight(X,{on:x});ae(`${F.name}: left ${U.map(X=>e.lightCfg.get(X).name).join(", ")} as it is (critical)`)}let _=0;const p=F=>(F?.link?.id||"").startsWith("media_player.");let g=null,b=new Map;const R=new Map(t.rooms.map(F=>[F.id,F.level])),M=t.levels.length>1,C=v("canvas",{tabindex:-1}),P=v("div.tooltip"),z=v("div.home-sub"),E=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:ne},wt("power",21,2.2)),y=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(y)},wt("settings",17)),S=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(S,"scan")},wt("camera",17)),B=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(B,"kiosk")},wt(Od()?"minimize":"maximize",17)),k=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>Qe({kind:"routines",tab:"autos"})},wt("wand",17)),V={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},W=v("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function N(F){const[x,U]=V[F]||V.auto;W.title=U,W.dataset.mode=F,W.replaceChildren(wt(x,17))}N("auto");const H=v("div.alarms",{hidden:!0,role:"alert"});let T="";const O=F=>u.get(F.room)||"";function w(F,x){const U=t.lights.filter(q=>q.type==="valve"&&q.medium==="gas"==(x==="gas")),X=U.filter(q=>q.room===F.room);return X.length?X:U}function I(){const F=[];for(const X of t.lights){if(!X.safety||X.type==="valve")continue;const q=r.lights[X.id];q?.on&&(X.type==="co2"&&(Os(X,q)??0)<a0||F.push(X))}const x=F.map(X=>X.id).join("|")+"#"+t.lights.filter(X=>X.type==="valve").map(X=>r.lights[X.id].on?1:0).join("")+"#"+F.map(X=>Math.round(Os(X,r.lights[X.id])||0)).join(",");if(x===T)return;F.some(X=>!T.split("#")[0].split("|").includes(X.id)),T=x,H.hidden=!F.length,document.documentElement.classList.toggle("alarming",F.length>0);const U=(X,q)=>{const Y=w(X,q);if(!Y.length)return v("span.al-note",`No ${q} valve on the plan`);const ot=Y.filter(ct=>r.lights[ct.id].on);return ot.length?v("button.al-act",{onclick:()=>{for(const ct of ot)e.setLight(ct.id,{on:!1}),l?.highlight(ct.id,4)}},wt("valve",15,2.2),`Close ${q} valve`):v("span.al-done",wt("ok",14,2.4),`${q==="gas"?"Gas":"Water"} valve closed`)};H.replaceChildren(...F.map(X=>{const q=r.lights[X.id],Y=Un(X)?"":" (test)",[ot,ct,lt]=X.type==="leak"?["leak",`Water leak · ${O(X)}${Y}`,U(X,"water")]:X.type==="gas"?["gas",`Gas leak · ${O(X)}${Y}`,U(X,"gas")]:X.type==="co2"?["co2",`CO₂ ${Ku(Os(X,q))} · ${Yu[Ir(Os(X,q))]} air · ${O(X)}${Y}`,v("span.al-note","Open a window")]:["siren",`${X.name} sounding${Y}`,v("button.al-act",{onclick:()=>{e.setLight(X.id,{on:!1})}},"Stop")];return v(`div.al-item.al-${X.type}`,v("button.al-what",{onclick:()=>{gt(X.room),l?.highlight(X.id,5)}},v("span.al-icon",wt(ot,17,2.2)),v("b",ct)),lt)}))}const L=v("div.weather",{hidden:!0}),j={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},at={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},ht=["N","NE","E","SE","S","SW","W","NW"],Mt=(F,x=0)=>Number.isFinite(Number(F))?Number(F).toFixed(x):null;function Dt(F){if(!F||t.showWeather===!1){L.hidden=!0;return}L.hidden=!1;const x=Mt(F.temperature),U=Mt(F.windSpeed),X=Number.isFinite(Number(F.windBearing))?ht[Math.round(Number(F.windBearing)/45)%8]:"",q=wt("wxArrow",12,2.2);X&&(q.style.transform=`rotate(${(Number(F.windBearing)+180)%360}deg)`);const Y=(t.city||F.city||"").trim(),ot=[Y?v("span.wx-city",{title:"City"},wt("pin",13),Y):null,v("span.wx-now",wt(j[F.condition]||"wxCloud",17),v("b",x!=null?`${x}°`:"–"),v("span.wx-cond",at[F.condition]||F.condition)),U!=null?v("span.wx-item",{title:"Wind"},wt("wind",14),`${U} ${F.windUnit}`,X?v("span.wx-dir",q,X):null):null,Mt(F.humidity)!=null?v("span.wx-item",{title:"Humidity"},wt("dry",14),`${Mt(F.humidity)}%`):null].filter(Boolean);L.replaceChildren(...ot),L.classList.toggle("stale",!!F.stale),L.title=F.stale?`Weather service not answering. Last reading ${new Date(F.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:F.name?`Weather: ${F.name}`:"Weather"}const J=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(J,"layout")},wt("split",17)),tt=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(tt,"agent")},wt("sparkles",13,2.2),v("span","AI")),Et=v("div.scenes"),$t=v("div.groups");$t.style.display="none";const Ct=v("div.rooms"),ue=v("span.title"),pe=v("div.grid"),oe=v("section.panel",Et,$t,Ct,v("div.list-head",ue,v("button.pill",{onclick:()=>Pt(!0)},"All on"),v("button.pill",{onclick:()=>Pt(!1)},"All off")),v("div.devices",pe));t.hideRoomList&&oe.classList.add("no-list");const he=v("section.sheet.hidden");he.inert=!0;const be=v("div.panel-toast");function ae(F,x=null){be.replaceChildren(...x?[v("span.toast-ai",wt("sparkles",13,2.2),x),v("span",F)]:[F]),be.classList.toggle("ai",!!x),be.classList.add("show"),clearTimeout(be.timer),be.timer=setTimeout(()=>be.classList.remove("show"),3200)}const Pe=v("div.confirm.hidden"),$e=v("div.ring.hidden"),rn=new Map,we=v("div.floors",{role:"group","aria-label":"Floors",hidden:!M},t.levels.map(F=>{const x=v("span.count.zero","0"),U=v("button.floor",{"aria-label":F.name,onclick:()=>{Bt(F.id)}},v("span",F.name),x);return rn.set(F.id,{b:U,count:x}),U})),je=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},wt("fit",15,2)),nt=v("div.card-clip",v("div.stage",C,we,je),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>St()},wt("home",17)),v("div",v("div.home-name",t.name),z)),tt,B,J,S,W,k,y,E),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),L,H,P,oe,he,be,Pe,$e),ze=v("div.card.booting",v("div.notch"),nt);n.replaceChildren(ze);const Ue=new Map;for(const F of t.scenes){const x=v("button.scene",{onclick:()=>{e.applyScene(F.id)}},wt(F.icon,19),F.name);Ue.set(F.id,x),Et.append(x)}Et.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{Qe({kind:"routines"})}},wt("plus",19),"New"));const $="house3d:room",A=120*1e3,rt=()=>{try{return localStorage.getItem($)||null}catch{return null}},ut=F=>{try{F?localStorage.setItem($,F):localStorage.removeItem($)}catch{}};let mt=Date.now();for(const F of["pointerdown","keydown","wheel"])n.addEventListener(F,()=>{mt=Date.now()},{capture:!0,passive:!0});function St(){a.sheet&&bi(),a.room!=="all"&&gt("all"),l?.resetView()}function Lt(){const F=rt();F&&pt.has(F)&&a.room!==F&&gt(F)}setInterval(()=>{!a.sheet&&rt()&&Date.now()-mt>A&&Lt()},15e3);const pt=new Map;for(const F of[{id:"all",name:"All"},...t.rooms.filter(x=>!x.hidden&&x.active!==!1)]){const x=v("span.count.zero","0"),U=v("button.room",{onclick:()=>{gt(F.id)}},F.name,x);pt.set(F.id,{b:U,count:x}),Ct.append(U)}function gt(F){F!=="all"&&!pt.has(F)||(a.room===F&&(F="all"),a.room=F,Le(),on(),pt.get(F).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(F==="all"?null:{kind:"room",id:F}))}function Bt(F){a.room!=="all"&&R.get(a.room)!==F&&(a.room="all",Le()),l?.setLevel(F),Zt(F)}function Zt(F){a.level!==F&&(a.level=F,M&&a.room==="all"&&Le(),on())}function zt(F){return a.room==="all"||F.room===a.room}function Pt(F){if(a.room==="all"){e.setAllLights(F);return}for(const x of c)x.room===a.room&&!x.critical&&e.setLight(x.id,{on:F})}function ne(){if(c.some(x=>r.lights[x.id].on)||Object.values(r.acs).some(x=>x.on)){e.setAllLights(!1);for(const x of Object.keys(r.acs))e.acCfg.get(x).critical||e.setAC(x,{on:!1})}else e.setAllLights(!0)}const ie=new Map;function fe(F){const x=F.capabilities.includes("brightness"),U=()=>F.capabilities.length>0||p(F)||h.has(F.id),X=v("div.tile-sub"),q=Xn?null:v("button.tile-more",{"aria-label":`${F.name} settings`,onclick:lt=>{lt.stopPropagation(),Qe({kind:"light",id:F.id})}},wt("sliders",15)),Y=v(`div.tile${x?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":F.name},v("div.bubble",wt(F.plate||F.device||F.capabilities.length?F.type:"plug",19)),v("div.tile-text",v("div.tile-name",F.name),X),F.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},wt("lock",14,2.2)):null,q,v("div.tile-level"));let ot=null;Y.addEventListener("pointerdown",lt=>{if(lt.target.closest(".tile-more")||lt.button!==0)return;Y.setPointerCapture(lt.pointerId);const _t=r.lights[F.id];ot={x:lt.clientX,y:lt.clientY,start:_t.on?_t.brightness:0,moved:!1,step:null},Y.classList.add("pressed"),Xn&&U()&&(ot.hold=setTimeout(()=>{!ot||ot.moved||(ot=null,Y.classList.remove("pressed"),Qe({kind:"light",id:F.id}))},420))}),Y.addEventListener("pointermove",lt=>{if(!ot)return;const _t=lt.clientX-ot.x;if(Math.hypot(_t,lt.clientY-ot.y)>8&&clearTimeout(ot.hold),!ot.moved&&x&&Math.abs(_t)>6&&Math.abs(_t)>Math.abs(lt.clientY-ot.y)&&(ot.moved=!0,Y.classList.add("dragging")),ot.moved){const xt=Hn(ot.start+_t/Y.clientWidth,0,1),At=Math.round(xt*20);At!==ot.step&&(ot.step,ot.step=At),e.setLight(F.id,xt<.04?{on:!1}:{on:!0,brightness:xt})}});const ct=lt=>{if(!ot)return;const _t=!ot.moved&&lt.type==="pointerup";clearTimeout(ot.hold),ot=null,Y.classList.remove("pressed","dragging"),_t&&vt(F.id)};return Y.addEventListener("pointerup",ct),Y.addEventListener("pointercancel",ct),Y.addEventListener("keydown",lt=>{(lt.key===" "||lt.key==="Enter")&&(lt.preventDefault(),vt(F.id))}),{el:Y,cfg:F,kind:"light",update(){const lt=r.lights[F.id];Y.classList.toggle("on",lt.on),Y.style.setProperty("--c",Dc(Ka(lt,Fs))),Y.style.setProperty("--level",lt.on?String(lt.brightness):"0");const _t=d.get(F.id),xt=_t?`${ka(F,lt)} · off in ${r0(_t.left)}`:ka(F,lt);X.textContent=a.room==="all"&&!Xn?`${xt} · ${u.get(F.room)}`:xt,Y.classList.toggle("timing",!!_t),q&&(q.hidden=!U())}}}function et(F){const x=v("div.tile-sub"),U=v("div.value"),X=v("div.bubble"),q=ct=>lt=>{lt.stopPropagation();const _t=r.acs[F.id];e.setAC(F.id,{on:!0,target:_t.target+ct})},Y=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":F.name,onclick:()=>Qe({kind:"ac",id:F.id})},X,v("div.tile-text",v("div.tile-name",F.name),x),F.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},wt("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:q(-1)},wt("minus",15,2.2)),U,v("button",{"aria-label":"Warmer",onclick:q(1)},wt("plus",15,2.2))),v("button.mini-power",{"aria-label":`${F.name} power`,onclick:ct=>{ct.stopPropagation();const lt=!r.acs[F.id].on;He(F,lt,()=>{e.setAC(F.id,{on:lt})})}},wt("power",16,2.2)));Y.addEventListener("keydown",ct=>{ct.key==="Enter"&&Qe({kind:"ac",id:F.id})});let ot=null;return{el:Y,cfg:F,kind:"ac",update(){const ct=r.acs[F.id];Y.classList.toggle("on",ct.on),Y.classList.toggle("idle",ct.on&&ct.idle),Y.style.setProperty("--c",zn[ct.mode]),ot!==ct.mode&&(X.replaceChildren(wt(F.type==="thermostat"?"thermo":ct.mode,19)),ot=ct.mode),U.textContent=`${ct.target}°`,x.textContent=`${ct.on?ct.idle?"Idle":Lc[ct.mode]:"Off"} · Room ${ct.roomTemp.toFixed(Xn?0:1)}°`}}}for(const F of t.acs)ie.set(F.id,et(F));const Ut=new Set(t.lights.filter(F=>Un(F)).map(F=>F.id)),ft=new Set(t.lights.filter(F=>F.plate).map(F=>F.id)),Ft=F=>F.plate?Ut.has(F.id):F.dumb?Ut.has(F.poweredBy)&&ft.has(F.poweredBy):!0;for(const F of t.lights)Ft(F)&&ie.set(F.id,fe(F));function Vt(F){if(l?.highlight(F.id,3),Un(F)){ae(`${F.name}: ${ka(F,r.lights[F.id])}`);return}e.toggleLight(F.id);const x=r.lights[F.id];F.type==="co2"?ae(`Test: CO₂ ${Ku(Os(F,x))} · ${Yu[Ir(Os(F,x))]} air (not linked to a sensor yet)`):ae(x.on?`Test: ${F.name} alarm (not linked to a sensor yet)`:`Test over: ${F.name}`)}function vt(F){const x=e.lightCfg.get(F);if(vp.includes(x.type)){Vt(x);return}He(x,!r.lights[F].on,()=>{l?.lights.get(F)?.bump(),e.toggleLight(F)})}const te=F=>["tv","soundbar"].includes(F?.type)||(F?.link?.id||"").startsWith("media_player."),ee=(F,x)=>F?.confirm===!0||te(F)&&F?.confirm!==!1||!x&&F?.confirmOff===!0||["valve","siren"].includes(F?.type);function He(F,x,U){if(!ee(F,x)){U();return}const X=()=>{Pe.classList.add("hidden"),Pe.replaceChildren()},[q,Y]=F.type==="valve"?[`${x?"Open":"Close"} ${F.name}?`,x?"Open":"Close"]:F.type==="siren"?[x?`Sound ${F.name}?`:`Stop ${F.name}?`,x?"Sound siren":"Stop"]:[`Turn ${F.name} ${x?"on":"off"}?`,x?"Turn on":"Turn off"];Pe.replaceChildren(v("div.confirm-box",v("div.confirm-title",q),v("div.confirm-actions",v("button.pill",{onclick:X},"Cancel"),v(`button.pill.primary${F.type==="siren"&&x?".danger":""}`,{onclick:()=>{X(),U()}},Y)))),Pe.classList.remove("hidden"),Pe.onclick=ot=>{ot.target===Pe&&X()}}function Le(){const F=[];let x=0;const U=q=>{q.el.style.setProperty("--i",x++),F.push(q.el)},X=[...t.levels].sort((q,Y)=>(Y.id===a.level)-(q.id===a.level));for(const q of X){const Y=F.length;for(const ot of t.rooms){if(ot.level!==q.id||a.room!=="all"&&ot.id!==a.room)continue;const ct=[...ie.values()].filter(lt=>lt.cfg.room===ot.id);ct.length&&(a.room==="all"&&F.push(v("div.group-label",ot.name)),ct.filter(lt=>lt.kind==="ac").forEach(U),ct.filter(lt=>lt.kind==="light").forEach(U))}M&&a.room==="all"&&F.length>Y&&F.splice(Y,0,v("div.level-label",q.name))}F.length?Xn&&t.lights.some(q=>q.capabilities.length&&zt(q))&&F.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):F.push(v("div.group-label","No devices in this room yet")),pe.replaceChildren(...F),pe.parentElement.scrollTop=0}let cn=null;function Qe(F){a.sheet=F,F.kind==="group"&&g?.show(b.get(F.id),!0),cn=F.kind==="routines"?Gw(t,e,{sheetHead:Vn,toast:ae,close:bi},{tab:F.tab||"scenes"}):F.kind==="display"?Zs():F.kind==="ac"?wi(F.id):F.kind==="group"?Vi(F.id):p(e.lightCfg.get(F.id))?ls(F.id):cs(F.id),clearInterval(_),cn.live&&(_=setInterval(()=>cn?.update(),1e3)),he.replaceChildren(...cn.nodes),oe.classList.add("hidden"),he.classList.remove("hidden"),document.documentElement.classList.add("sheet-open"),oe.inert=!0,he.inert=!1,ze.classList.add("detail"),Es(),F.kind!=="display"&&F.kind!=="routines"&&i(F.kind==="ac"?F:{kind:"room",id:e.lightCfg.get(F.kind==="group"?b.get(F.id).members[0]:F.id).room}),on()}function bi(){return a.sheet?(clearInterval(_),a.sheet.kind==="group"&&g?.show(b.get(a.sheet.id),!1),a.sheet=null,cn=null,he.classList.add("hidden"),document.documentElement.classList.remove("sheet-open"),oe.classList.remove("hidden"),oe.inert=!1,he.inert=!0,ze.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),on(),!0):!1}function Vn(F,x,U){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:bi},wt("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",F),x),U)}function Si(F){const x=v("span.num"),U=v("div.big",x,v("small",F));let X=null;return{el:U,set(q,Y){U.classList.toggle("off",Y),q!==X&&(X!==null&&(x.classList.remove("tick-up","tick-down"),x.offsetWidth,x.classList.add(q>X?"tick-up":"tick-down")),x.textContent=q,X=q)}}}function wi(F){const x=e.acCfg.get(F),U=()=>r.acs[F],X=Ot=>e.setAC(F,Ot),q=e.acCfg.get(F),Y=v("div.sheet-sub"),ot=v("button.round.power",{"aria-label":"Power",onclick:()=>{const Ot=!U().on;He(q,Ot,()=>{X({on:Ot})})}},wt("power",21,2.2)),ct=Si("°C"),lt=v("button.toggle-chip",{onclick:()=>{X({eco:!U().eco})}},wt("leaf",17),"Eco Mode",v("span.switch")),_t=pr({min:x.min,max:x.max,value:U().target,gradient:$w,labels:[`${x.min}°`,`${x.max}°`],onInput:Ot=>X({on:!0,target:Ot})}),xt=()=>e.acFeatures(F),At=(Ot,Rt,De,de,jt)=>{const ce=v("div.option-value");let Jt=v("span");const It=v("button.option",{onclick:()=>{It.classList.add("open"),J2(nt,It,de().map(Kt=>({label:De[Kt],selected:U()[Ot]===Kt,icon:U()[Ot]===Kt?wt("check",16,2.4):null,action:()=>{X(Ot==="mode"?{on:!0,mode:Kt}:{[Ot]:Kt})}})),{onClose:()=>It.classList.remove("open")})}},Jt,v("span.corner",wt("down",15,2.2)),v("div.option-label",Rt),ce);let Yt=null;return{el:It,update(){ce.textContent=De[U()[Ot]];const Kt=jt||U().mode;if(Yt!==Kt){const Ne=wt(Kt,24,1.6);Jt.replaceWith(Ne),Jt=Ne,Yt=Kt}}}},Nt=At("mode","Mode",Lc,()=>xt().modes,null),Tt=At("fan",Xn?"Fan":"Fan speed",Vw,()=>xt().fans,"fan"),le=At("swing","Airflow",Ww,()=>bm,"wind"),ye=v("div.option-value"),me=v("button.option",{onclick:()=>{X({sleep:!U().sleep})}},wt("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),ye),ge=v("div.options",Nt.el,Tt.el,me,le.el);return{nodes:[Vn(x.name,Y,ot),v("div.readout",ct.el,lt),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{X({on:!0,target:U().target-1})}},wt("minus",18,2.2)),_t.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{X({on:!0,target:U().target+1})}},wt("plus",18,2.2))),ge],update(){const Ot=U(),Rt=xt(),De=[[Nt.el,Rt.modes.length>0],[Tt.el,Rt.fans.length>0],[me,Rt.sleep],[le.el,Rt.swing]];for(const[de,jt]of De)de.hidden=!jt;lt.hidden=!Rt.eco,ge.style.gridTemplateColumns=`repeat(${De.filter(([,de])=>de).length||1}, 1fr)`,ot.classList.toggle("on",Ot.on),Y.replaceChildren(wt("thermo",14),"Room ",v("b",`${Ot.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:Ot.on?zn[Ot.mode]:"rgba(255,255,255,.25)",boxShadow:Ot.on&&!Ot.idle?`0 0 8px ${zn[Ot.mode]}`:"none"}})),ct.set(Ot.target,!Ot.on),_t.set(Ot.target),lt.classList.toggle("on",Ot.eco),Nt.update(),Tt.update(),le.update(),me.classList.toggle("active",Ot.sleep),ye.textContent=Ot.sleep?"On":"Off"}}}function Zs(){const F=v("div.sheet-sub"),x=()=>l?l.graphics:Qn();let U=null;const X=It=>{ku(It),cl(),l?.setGraphics(It)&&ae("This one takes effect after a refresh (button below)"),Jt.update()},q=(It,Yt,Kt)=>{const Ne=v("div.disp-seg");return{el:Ne,draw:()=>Ne.replaceChildren(...It.map(([Se,Ee])=>v(`button.pill${Yt()===Se?".on":""}`,{onclick:()=>{Kt(Se)}},Ee)))}},Y=(()=>{const It=v("button.disp-toggle",{onclick:()=>{X({maxFps:(x().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:It,draw:()=>It.classList.toggle("on",(x().maxFps||0)>0)}})(),ot=(It,Yt,Kt)=>{const Ne=v("button.disp-toggle",{onclick:()=>{X({[It]:!x()[It]})}},v("span.disp-knob"),v("span",v("b",Yt),Kt?v("small",Kt):null));return{el:Ne,draw:()=>Ne.classList.toggle("on",!!x()[It])}},ct=(()=>{const It=v("div.theme-row");return{el:It,draw:()=>It.replaceChildren(v(`button.theme-pick.theme-home${Gu()?"":".on"}`,{onclick:()=>{Zf(null),Jt.update()}},v("span.theme-sw",v("i",{style:{background:"linear-gradient(135deg,#555,#222)"}})),v("span","Home default")),...Object.entries(qs).map(([Kt,Ne])=>v(`button.theme-pick${Gu()===Kt?".on":""}`,{onclick:()=>{Zf(Kt),Jt.update()}},v("span.theme-sw",...Ne.swatch.map(Oe=>v("i",{style:{background:Oe}}))),v("span",Ne.name))))}})(),lt=q([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],m0,It=>{H2(It),Jt.update()}),_t=q([[null,"Whole home"],...[...pt.keys()].filter(It=>It!=="all").map(It=>[It,u.get(It)])],rt,It=>{ut(It),It&&Lt(),Jt.update()}),xt=q([["low","Low power"],["full","Full"],["device","Device default"]],()=>_0()?Object.entries(Fu).find(([,It])=>Object.entries(It).every(([Yt,Kt])=>Qn()[Yt]===Kt))?.[0]||null:"device",It=>{const Yt=It==="device"?V2():ku(Fu[It]);cl(),l?.setGraphics({...Yt})&&ae("This one takes effect after a refresh (button below)"),Jt.update()}),At=q([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>Qn().pixelRatio,It=>X({pixelRatio:It})),Nt=q([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>Qn().motionPixelRatio>0?Qn().motionPixelRatio:null,It=>X({motionPixelRatio:It})),Tt=q([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>Qn().sharpFade??0,It=>X({sharpFade:It})),le=q([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>Qn().sunDetail,It=>X({sunDetail:It})),ye=q([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>Qn().lampShadowCap,It=>X({lampShadowCap:It})),me=q([[0,"Off"],[4,"4×"]],()=>Qn().glowSamples,It=>X({glowSamples:It})),ge=[Y,ot("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),ot("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),ot("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),ot("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),ot("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],Ot=[ot("glow","Glow","bloom around lit lamps"),ot("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),ot("sunShadows","Sun shadows"),ot("windowLight","Window light","soft daylight beams"),ot("antialias","Smooth edges","MSAA; after a refresh"),ot("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],Rt=v("span.disp-fps","—"),De=v("p.timer-note.disp-note.disp-fault"),de=v("button.pill",{onclick:async()=>{l&&(de.disabled=!0,Rt.textContent="measuring for 4 s…",U=l.bench?await l.bench(4):{fps:await l.measure(3)},de.disabled=!1,Jt.update())}},wt("activity",14),"Benchmark"),jt=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},wt("rotate",14),"Refresh dashboard (load updates)"),Jt={nodes:[Vn("Display",F,null),v("div.field-label",v("span","Theme")),ct.el,v("div.field-label",v("span","Layout")),lt.el,v("div.field-label",v("span","Room on this device")),_t.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),xt.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),At.el,v("div.field-label",v("span","Resolution while moving")),Nt.el,v("div.field-label",v("span","Sharpen after moving")),Tt.el,v("div.disp-toggles",Ot.map(It=>It.el)),v("div.field-label",v("span","Sun shadow detail")),le.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",ge.map(It=>It.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),ye.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),me.el,v("div.disp-row",de,Rt),De,jt,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const It=x();ct.draw(),lt.draw(),_t.draw(),xt.draw(),At.draw(),Nt.draw(),Tt.draw(),le.draw(),ye.draw(),me.draw();for(const Ne of[...Ot,...ge])Ne.draw();F.replaceChildren(`${ss.gpu||"GPU unknown"} · started ${ss.low?"low power":"full"} (${ss.source})`),De.hidden=!It.fault,De.textContent=It.fault?`Graphics fallback: ${It.fault}. Refresh to try again.`:"";const Yt=It.size?`${It.size[0]}×${It.size[1]}`:"",Kt=U;Rt.textContent=Kt==null?`drawing ${Yt} at ${It.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${Kt.fps} fps`,Kt.frameP90!=null?`p90 ${Kt.frameP90} ms`:null,Kt.calls!=null?`${Kt.calls} draws`:null,Kt.cpuMed!=null?`CPU ${Kt.cpuMed} ms`:null,Kt.renderPixelRatio?`while moving at ${Kt.renderPixelRatio}× (${Yt})`:`${Yt} at ${It.drawnPixelRatio}×`,Kt.fastShaders?`fast shaders ${Object.values(Kt.fastShaders).filter(Boolean).length}/${Object.keys(Kt.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return Jt}const Js={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},Wn=F=>F?.tvColour?{...F.tvColour}:{...Js},$n=F=>F?.tvColour?t.lights.find(x=>x.id===F.tvColour.light&&x.follow):t.lights.find(x=>x.follow),Ei=()=>t.lights.filter(F=>(F.capabilities||[]).includes("color")&&F.link?.service==="homeassistant"&&String(F.link.id||"").startsWith("light.")),Ti=F=>!!nn(`script.lamp_step_${String(F).split(".")[1]}`)||/KAJPLATS/i.test(Yd(F));function ws(F){let x=!1;for(const U of t.lights){if(U.type!=="tv")continue;const X=$n(U),q=nn(Wn(U).target)?.state;if(!(!X||!q)){if(q===F.link?.id)return X.follow;X.id===F.id&&(x=!0)}}return x?null:F.follow||null}function ci(F){const x=Wn(F);if(!nn(x.interval)&&!nn(x.band))return null;const U=$n(F),X=(jt,ce)=>hs("input_number","set_value",{value:ce},jt).catch(Jt=>ae(Jt.message||String(Jt))),q=jt=>t.lights.find(ce=>ce.link?.id===jt)?.name||nn(jt)?.attributes?.friendly_name||jt,Y=()=>nn(x.target)?nn(x.target).state:null,ot=v("b"),ct=U?v("button.disp-toggle",{onclick:jt=>{jt.currentTarget.classList.toggle("on"),hs("input_boolean","toggle",{},U.follow).catch(ce=>ae(ce.message||String(ce)))}},v("span.disp-knob"),v("span",ot,v("small","takes the colour of the top of the screen"))):null,lt=async jt=>{const ce=nn(x.target)?.attributes?.options||[];try{ce.includes(jt)||await hs("input_select","set_options",{options:[...ce,jt]},x.target),await hs("input_select","select_option",{option:jt},x.target)}catch(Jt){ae(Jt.message||String(Jt))}},_t=v("div.field-label",v("span","Light that follows")),xt=v("div.tv-target");let At=null;const Nt=()=>{const jt=Y();_t.style.display=xt.style.display=jt==null?"none":"";const ce=Ei(),Jt=JSON.stringify([jt,ce.map(Yt=>[Yt.id,Yt.name])]);if(jt==null||Jt===At)return;At=Jt;const It=ce.filter((Yt,Kt)=>ce.findIndex(Ne=>Ne.link.id===Yt.link.id)===Kt).map(Yt=>[Yt.link.id,Yt.name]);if(It.some(([Yt])=>Yt===jt)||It.push([jt,q(jt)]),It.length<=4)xt.replaceChildren(v("div.disp-seg",...It.map(([Yt,Kt])=>v(`button.pill${Yt===jt?".on":""}`,{onclick:()=>{lt(Yt)}},Kt))));else{const Yt=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>lt(Yt.value)},...It.map(([Kt,Ne])=>v("option",{value:Kt},Ne)));Yt.value=jt,xt.replaceChildren(Yt)}},Tt=(jt,ce)=>{const Jt=v("div.disp-seg");let It=null;return{row:Jt,draw:()=>{const Kt=Number(nn(jt)?.state);Kt!==It&&(It=Kt,Jt.replaceChildren(...ce.map(([Ne,Oe])=>v(`button.pill${Kt===Ne?".on":""}`,{onclick:()=>{X(jt,Ne)}},Oe))))}}},le=Tt(x.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),ye=Tt(x.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),me=Tt(x.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),ge=v("div.field-label",v("span","Fade")),Ot=v("p.timer-note","This lamp can’t fade; steps only."),Rt=v("span"),De=v("span");return{el:v("div.tv-colour",ct,_t,xt,v("div.field-label",v("span","Colour sampled every"),Rt),le.row,v("div.field-label",v("span","Top band of the picture"),De),ye.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){ct?.classList.toggle("on",nn(U.follow)?.state==="on");const jt=Y();ct&&(ot.textContent=`${jt?q(jt):U.name} follows the picture`),Nt();const ce=!!(jt&&nn(x.fade)),Jt=ce&&!Ti(jt);ge.style.display=me.row.style.display=Jt?"":"none",Ot.style.display=ce&&!Jt?"":"none",ce&&!Jt&&(Ot.textContent=/KAJPLATS/i.test(Yd(jt))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),Jt&&me.draw(),le.draw(),ye.draw();const It=Number(nn(x.interval)?.state),Yt=Number(nn(x.band)?.state);Rt.textContent=Number.isFinite(It)?It===0?"as fast as it can":`${It} s + sampling`:"—",De.textContent=Number.isFinite(Yt)?`top ${Yt} %`:"—"}}}function ls(F){const x=e.lightCfg.get(F),U=x.link.id,X=()=>nn(U),q=(Se,Ee)=>Wr(U,Se,Ee).catch(Fe=>ae(`${x.name}: ${Fe.message||Fe.code||Fe}`)),Y=v("div.sheet-sub"),ot=v("button.round.power",{"aria-label":"Power",onclick:()=>vt(F)},wt("power",21,2.2)),ct=Si("%"),lt=[Vn(x.name,Y,ot),v("div.readout",ct.el)];let _t=0;const xt=pr({min:0,max:100,value:Math.round((X()?.attributes?.volume_level??0)*100),gradient:np,detent:5,onInput:Se=>{_t=Date.now(),ct.set(Se,!1),clearTimeout(xt.t),xt.t=setTimeout(()=>q("volume_set",{volume_level:Se/100}),150)}}),At=v("button.round",{"aria-label":"Mute",onclick:()=>{q("volume_mute",{is_volume_muted:!X()?.attributes?.is_volume_muted})}},wt("speaker",18)),Nt=v("div.slider-row",At,xt.el,v("button.round",{"aria-label":"Louder",onclick:()=>{q("volume_up")}},wt("plus",18))),Tt=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>q("media_previous_track")},wt("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{q("media_play_pause")}},wt("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>q("media_next_track")},wt("skipFwd",18,2.2))),le=Tt.children[1],ye=v("select.media-select",{onchange:()=>q("select_source",{source:ye.value})}),me=v("select.media-select",{onchange:()=>q("select_sound_mode",{sound_mode:me.value})}),ge=v("label.media-field",v("span","Input"),ye),Ot=v("label.media-field",v("span","Sound mode"),me),Rt=v("div.sheet-note");let De=null,de=null,jt=null,ce=null,Jt=null,It=null;if(x.remote||x.volumeScript){const Se=Ve=>hs("remote","send_command",{command:Ve},x.remote).catch(un=>ae(`Remote: ${un.message||un.code||un}`)),Ee=Ve=>(x.volumeScript?hs("script",x.volumeScript.replace(/^script\./,""),{steps:Ve}):Wr(U,Ve>0?"volume_up":"volume_down")).catch(un=>ae(`Volume: ${un.message||un.code||un}`)),Fe=(Ve,un,Ai,Ts="")=>{let As=0;const to=()=>{clearInterval(As),As=0};return v(`button.round${Ts}`,{"aria-label":Ve,onpointerdown:Fr=>{Fr.preventDefault(),Ai(),to(),As=setInterval(Ai,260)},onpointerup:to,onpointerleave:to,onpointercancel:to,oncontextmenu:Fr=>Fr.preventDefault()},un)},an=(Ve,un,Ai,Ts="")=>v(`button.round${Ts}`,{"aria-label":Ve,onclick:()=>{Ai()}},un);de=x.volumeScript?t.lights.find(Ve=>Ve.type==="soundbar"&&Ve.room===x.room&&Ve.link?.service==="homeassistant"&&Ve.link.id.startsWith("media_player."))?.link.id||null:U;const xn=de;jt=v("div.vol-track",v("i.vol-fill")),ce=v("span.vol-pct",""),Jt=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{xn&&Wr(xn,"volume_mute",{is_volume_muted:!nn(xn)?.attributes?.is_volume_muted}).catch(Ve=>ae(`Mute: ${Ve.message||Ve.code||Ve}`))}},wt("volume",20,2));let ni=null;const Wi=Ve=>{const un=jt.getBoundingClientRect();return Hn(1-(Ve.clientY-un.top)/un.height,0,1)},us=Ve=>{_t=Date.now(),jt.style.setProperty("--v",String(Ve)),ce.textContent=`${Math.round(Ve*100)}%`};jt.addEventListener("pointerdown",Ve=>{!xn||nn(xn)?.attributes?.volume_level==null||(Ve.preventDefault(),jt.setPointerCapture(Ve.pointerId),ni=!0,us(Wi(Ve)))}),jt.addEventListener("pointermove",Ve=>{ni&&us(Wi(Ve))});const ui=Ve=>{if(!ni)return;ni=null;const un=Wi(Ve);us(un),Wr(xn,"volume_set",{volume_level:Math.round(un*100)/100}).catch(Ai=>ae(`Volume: ${Ai.message||Ai.code||Ai}`))};jt.addEventListener("pointerup",ui),jt.addEventListener("pointercancel",()=>{ni=null});const ds=x.remote?v("div.dpad-ring",Fe("Up",wt("up",26,2.4),()=>Se("DPAD_UP"),".arrow.up"),Fe("Left",wt("back",26,2.4),()=>Se("DPAD_LEFT"),".arrow.left"),Fe("Right",wt("next",26,2.4),()=>Se("DPAD_RIGHT"),".arrow.right"),Fe("Down",wt("down",26,2.4),()=>Se("DPAD_DOWN"),".arrow.down"),an("OK",v("span","OK"),()=>Se("DPAD_CENTER"),".ok")):null;It=x.remote?an("Play or pause",wt("play",20,2.2),()=>Se("MEDIA_PLAY_PAUSE")):null;const Vo=x.remote?v("div.remote-keys",an("Back",wt("undo",20,2.2),()=>Se("BACK")),an("Home",wt("home",20,2),()=>Se("HOME")),It):null;De=v("div.remote-body",v("div.remote-main",ds,Vo),v("div.vol-pill",Jt,Fe("Volume up",wt("plus",20,2.4),()=>Ee(1),".vol-key"),jt,Fe("Volume down",wt("minus",20,2.4),()=>Ee(-1),".vol-key"),ce))}const Yt=x.type==="tv"?ci(x):null,Kt=v("div.field-label",v("span","Volume")),Ne=v("div.field-label",v("span","Playback"));lt.push(...De?[v("div.field-label",v("span","Remote")),De]:[],Kt,Nt,Ne,Tt,...Yt?[v("div.field-label",v("span","Backlight from the picture")),Yt.el]:[],ge,Ot,Rt);const Oe=(Se,Ee,Fe)=>{const an=JSON.stringify(Ee);Se.dataset.key!==an&&(Se.dataset.key=an,Se.replaceChildren(...Ee.map(xn=>v("option",{value:xn},xn)))),Fe!=null&&document.activeElement!==Se&&(Se.value=Fe)};return{nodes:lt,live:!0,update(){const Se=X(),Ee=Se?.attributes||{},Fe=r.lights[F].on;ot.classList.toggle("on",Fe);const an=[Ee.app_name,Ee.media_title].filter(Boolean).join(" · ");Y.replaceChildren(u.get(x.room)," · ",v("b",Se?Se.state==="unavailable"?"Offline":Se.state[0].toUpperCase()+Se.state.slice(1):"Not found"),an?` · ${an}`:"");const ni=Ee.volume_level!=null&&!x.volumeScript&&!De;Nt.style.display=Kt.style.display=ni?"":"none",ni&&Date.now()-_t>2500&&(xt.set(Math.round(Ee.volume_level*100)),ct.set(Math.round(Ee.volume_level*100),!Fe||Ee.is_volume_muted)),ni||ct.set(Fe?100:0,!Fe),lt[1].style.display=De?"none":"",At.classList.toggle("on",!!Ee.is_volume_muted);const Wi=Se?.state==="playing";le.replaceChildren(wt(Wi?"pause":"play",20,2.2)),It?.replaceChildren(wt(Wi?"pause":"play",20,2.2));const us=["playing","paused","buffering"].includes(Se?.state)||!!Ee.media_title;if(Ne.style.display=Tt.style.display=us?"":"none",jt){const ui=de?nn(de)?.attributes||{}:{},ds=ui.volume_level!=null;jt.classList.toggle("unknown",!ds),ds&&Date.now()-_t>2500&&(jt.style.setProperty("--v",String(ui.volume_level)),ce.textContent=ui.is_volume_muted?"muted":`${Math.round(ui.volume_level*100)}%`),ds||(ce.textContent=""),Jt.replaceChildren(wt(ui.is_volume_muted?"muted":"volume",20,2)),Jt.classList.toggle("on",!!ui.is_volume_muted)}ge.style.display=Array.isArray(Ee.source_list)&&Ee.source_list.length?"":"none",Array.isArray(Ee.source_list)&&Oe(ye,Ee.source_list,Ee.source),Ot.style.display=Array.isArray(Ee.sound_mode_list)&&Ee.sound_mode_list.length?"":"none",Array.isArray(Ee.sound_mode_list)&&Oe(me,Ee.sound_mode_list,Ee.sound_mode),Rt.textContent=Se?`${U}${Ee.source?` · input ${Ee.source}`:""}`:`${U} is not in Home Assistant right now`,Yt?.update()}}}function Vi(F){const x=b.get(F),U=x.members.filter(Y=>r.lights[Y]),X=[...new Set(U.flatMap(Y=>e.lightCfg.get(Y).capabilities))],q=()=>r.lights[U.find(Y=>r.lights[Y].on)||U[0]];return cs(U[0],{name:x.name,caps:X,s:q,set:Y=>{for(const ot of U)e.setLight(ot,Y)},toggle:()=>{const Y=!U.some(ot=>r.lights[ot].on);m(x,Y)},sub:()=>{const Y=U.filter(ot=>r.lights[ot].on).length;return[`Group · ${U.length} lamps`," · ",v("b",Y?`${Y} on`:"Off")]}})}function js(F){const x=h.get(F);if(!x)return null;const U=v("span.timer-text"),X=v("i"),q=(xt,At,Nt,Tt)=>hs(xt,At,Nt,Tt).catch(le=>ae(le.message||String(le))),Y=[v("div.timer-line",wt("clock",15,2.2),U),v("div.timer-bar",X)];let ot=null,ct=null;const lt=x.tplink;if(lt?.enabled||lt?.minutes){const xt=[];if(lt.enabled&&(ot=v("button.disp-toggle.timer-auto",{onclick:()=>{q("switch","toggle",{},lt.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),xt.push(ot)),lt.minutes){ct=v("span.timer-mins");const At=Nt=>()=>{const Tt=nn(lt.minutes),le=Tt?.attributes||{},ye=Math.min(le.max??1440,Math.max(le.min??1,(Number(Tt?.state)||0)+Nt));q("number","set_value",{value:ye},lt.minutes)};xt.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:At(-15)},wt("minus",16,2.4)),ct,v("button.round",{"aria-label":"15 minutes more",onclick:At(15)},wt("plus",16,2.4))))}Y.push(...xt)}if(x.countdown){const xt=()=>nn(x.countdown),At=()=>({s:1,sec:1,min:60,h:3600})[xt()?.attributes?.unit_of_measurement]||1,Nt=Tt=>()=>{q("number","set_value",{value:Math.round(Tt/At())},x.countdown)};Y.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:Nt(1800)},"30 min"),v("button.pill",{onclick:Nt(3600)},"1 h"),v("button.pill",{onclick:Nt(2*3600)},"2 h"),v("button.pill",{onclick:Nt(0)},"Cancel")))}for(const xt of x.autos)Y.push(v("p.timer-note",`“${xt.name}” switches it off ${vc(xt.delay)} after it comes on.`));const _t=v("div.timer-box",...Y);return{el:_t,update(){const xt=d.get(F);if(_t.classList.toggle("running",!!xt),xt)U.replaceChildren("Turns off in ",v("b",JM(xt.left)),v("span.timer-how",` · ${xt.how}`)),X.style.width=`${Math.max(0,Math.min(100,xt.left/xt.total*100))}%`;else{const At=lt?.enabled?nn(lt.enabled)?.state==="on":!!lt,Nt=Number(nn(lt?.minutes)?.state);U.replaceChildren(lt&&At&&Nt>0?`Auto-off ${vc(Nt*60)} after it comes on`:x.autos.length?"Switched off by an automation after a while":lt&&!At?"Auto-off is off":"No timer running"),X.style.width="0%"}if(ot?.classList.toggle("on",nn(lt.enabled)?.state==="on"),ct){const At=Number(nn(lt.minutes)?.state);ct.textContent=Number.isFinite(At)?`after ${vc(At*60)}`:"—"}}}}function cs(F,x=null){const U=x?{...e.lightCfg.get(F),name:x.name,capabilities:x.caps}:e.lightCfg.get(F),X=x?x.s:()=>r.lights[F],q=x?x.set:Ot=>e.setLight(F,Ot),Y=U.capabilities,ot=v("div.sheet-sub"),ct=v("button.round.power",{"aria-label":"Power",onclick:()=>x?x.toggle():vt(F)},wt("power",21,2.2)),lt=Si("%"),_t=[Vn(U.name,ot,ct),v("div.readout",lt.el)],xt={};Y.includes("brightness")&&(xt.brightness=pr({min:5,max:100,value:Math.round(X().brightness*100),gradient:np,detent:5,onInput:Ot=>q({on:!0,brightness:Ot/100})}),_t.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{q({on:!0,brightness:X().brightness-.1})}},wt("dim",18)),xt.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{q({on:!0,brightness:X().brightness+.1})}},wt("bright",18)))));let At=null;Y.includes("temp")&&(At=v("span"),xt.temp=pr({min:2200,max:6500,step:100,value:X().temp,gradient:Xw,compact:!0,detent:500,onInput:Ot=>q({on:!0,temp:Ot})}),_t.push(v("div.field-label",v("span","Colour temperature"),At),v("div.slider-row",xt.temp.el)));let Nt=null;const Tt=x?null:ws(U);Tt&&(Nt=v("button.disp-toggle.follow",{onclick:()=>{Nt.classList.toggle("on"),hs("input_boolean","toggle",{},Tt).catch(Ot=>ae(Ot.message||String(Ot)))}},v("span.disp-knob"),v("span",v("b",U.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),_t.push(Nt));const le=x?null:js(F);le&&_t.push(le.el);let ye=[],me=null,ge=null;return Y.includes("color")?(ge=v("span"),me=Q2({value:X().color,onInput:Ot=>q({on:!0,color:Ot})}),ye=ep.map(Ot=>v("button.swatch",{"aria-label":`Colour ${Ot}`,vars:{"--sw":Ot},onclick:()=>{q({on:!0,color:Ot})}})),_t.push(v("div.field-label",v("span","Colour"),ge),me.el,v("div.swatches",ye))):_t.push(v("div.sheet-note",wt(U.type,20),`${u.get(U.room)} · drag across a light tile to dim it, or ${Xn?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:_t,live:!!Nt,update(){const Ot=X();ct.classList.toggle("on",Ot.on),Nt&&Nt.classList.toggle("on",nn(Tt)?.state==="on"),le?.update(),x?ot.replaceChildren(...x.sub()):ot.replaceChildren(u.get(U.room)," · ",v("b",Ot.on?"On":"Off")),lt.set(Y.includes("brightness")?Math.round(Ot.brightness*100):Ot.on?100:0,!Ot.on),xt.brightness?.set(Math.round(Ot.brightness*100)),xt.temp?.set(Ot.temp),At&&(At.textContent=Ot.color?"—":`${Ot.temp} K`),ye.forEach((Rt,De)=>Rt.classList.toggle("selected",Ot.color?.toLowerCase()===ep[De])),me?.set(Ot.color),ge&&(ge.textContent=Ot.color?Ot.color.toUpperCase():"White")}}}function Es(){P.classList.remove("show")}function Qs(F){if(!F){Es();return}let x,U,X,q;if(F.kind==="light"){const Y=e.lightCfg.get(F.id),ot=r.lights[F.id];x=Y.name,U=ka(Y,ot),X=ot.on,q=Dc(Ka(ot,Fs))}else if(F.kind==="group"){const Y=b.get(F.id);if(!Y){Es();return}const ot=Y.members.filter(ct=>r.lights[ct]?.on).length;x=Y.name,U=`${ot}/${Y.members.length} on · hold for controls`,X=ot>0,q=Y.color||"#7fb0ff"}else{const Y=e.acCfg.get(F.id),ot=r.acs[F.id];x=Y.name,U=ot.on?`${ot.idle?"Idle":Lc[ot.mode]} ${ot.target}°`:"Off",X=ot.on&&!ot.idle,q=zn[ot.mode]}P.replaceChildren(v("i.dot"),x,v("span",U)),P.classList.toggle("on",X),P.style.setProperty("--dot",q),P.style.left=`${Hn(F.x,70,ze.clientWidth-70)}px`,P.style.top=`${Math.max(64,F.y)}px`,P.classList.add("show")}function yt(){if(a.sheet?.kind==="ac"){const U=r.acs[a.sheet.id];return U.on?U.mode==="cool"||U.mode==="heat"||U.mode==="auto"?Kw(U.target,e.acCfg.get(a.sheet.id)):new Wt(zn[U.mode]).multiplyScalar(.38):lr.clone().multiplyScalar(.8)}const F=new Wt(0,0,0);let x=0;for(const U of t.lights){const X=r.lights[U.id];if(!X.on||!Yw(U))continue;const q=U.capabilities.includes("brightness")?X.brightness:1;Ka(X,Fs),F.r+=Fs.r*q,F.g+=Fs.g*q,F.b+=Fs.b*q,x+=q}return x?(F.multiplyScalar(.42/x),lr.clone().lerp(F,Hn(x/3.5,.25,.8))):lr.clone()}function on(){I();const F=c.map(ct=>r.lights[ct.id]),x=F.filter(ct=>ct.on).length,U=Object.values(r.acs).filter(ct=>ct.on),X=x>0||U.length>0;z.replaceChildren(v("span.hs-count",v("span.live",{style:X?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",x?`${x} of ${F.length}`:"No")),v("span.hs-label",`lights on${U.length?` · AC ${U[0].target}°`:""}`)),E.classList.toggle("on",X);for(const[ct,lt]of Ue)lt.classList.toggle("active",e.sceneActive(ct));for(const[ct,{b:lt,count:_t}]of pt){lt.classList.toggle("active",a.room===ct);const xt=c.filter(At=>(ct==="all"||At.room===ct)&&r.lights[At.id].on).length;_t.textContent=xt,_t.classList.toggle("zero",xt===0||ct==="all")}for(const[ct,{b:lt,count:_t}]of rn){lt.classList.toggle("active",a.level===ct),lt.setAttribute("aria-pressed",String(a.level===ct));const xt=c.filter(At=>At.level===ct&&r.lights[At.id].on).length;_t.textContent=xt,_t.classList.toggle("zero",xt===0)}const q=c.filter(zt),Y=q.filter(ct=>r.lights[ct.id].on).length;ue.replaceChildren(v("b",a.room==="all"?"Whole home":u.get(a.room)),` · ${Y} of ${q.length} on`);for(const ct of ie.values())ct.update();for(const ct of f)ct();cn?.update();const ot=Dc(yt());ze.style.setProperty("--mood",ot)}return e.on(()=>on()),window.addEventListener("keydown",F=>{F.key==="Escape"&&!bi()&&s(null,"escape")}),Le(),on(),{canvas:C,card:ze,attach(F){l=F,ze.classList.remove("booting"),Zt(F.level),Lt()},setTimerSources(F){h=F;for(const x of F.keys())ie.get(x)?.update()},setTimers(F){const x=new Set([...d.keys(),...F.keys()]);d=F;for(const U of x)ie.get(U)?.update();a.sheet?.kind==="light"&&(x.has(a.sheet.id)||h.has(a.sheet.id))&&cn?.update()},levelShown:Zt,viewMoved(F){je.classList.toggle("show",F)},showTooltip:Qs,openSheet:Qe,closeSheet:bi,selectRoom:gt,toggleLight:vt,get room(){return a.room},setNotch(F){ze.style.setProperty("--notch-x",`${F}px`)},setAgentLive(F){tt.hidden=!F},relayout(){ze.classList.remove("relayout"),ze.offsetWidth,ze.classList.add("relayout"),clearTimeout(ze.relayoutTimer),ze.relayoutTimer=setTimeout(()=>ze.classList.remove("relayout"),600)},setGroups(F,x){f.length=0,g=x,b=new Map(F.map(U=>[U.id,U])),$t.replaceChildren(...F.map(U=>{const X=v("span.group-dot",{style:{background:U.color}}),q=v("span.group-n");let Y=0,ot=!1;const ct=v("button.group",{title:`${U.name}: ${U.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(ot){ot=!1;return}const lt=!U.members.some(_t=>r.lights[_t]?.on);m(U,lt),x.show(U,!0),setTimeout(()=>x.show(U,!1),1600)},onpointerdown:()=>{ot=!1,Y=setTimeout(()=>{ot=!0,Qe({kind:"group",id:U.id})},450)},onpointerup:()=>clearTimeout(Y),onpointercancel:()=>clearTimeout(Y),onpointerenter:()=>x.show(U,!0),onpointerleave:()=>{clearTimeout(Y),a.sheet?.id!==U.id&&x.show(U,!1)},oncontextmenu:lt=>lt.preventDefault()},X,v("span.group-name",U.name),q);return f.push(()=>{const lt=U.members.filter(_t=>r.lights[_t]?.on).length;ct.classList.toggle("on",lt>0),q.textContent=`${lt}/${U.members.length}`}),ct})),$t.style.display=F.length?"":"none",on()},confirmPower:He,setKioskIcon(F){B.replaceChildren(wt(F?"minimize":"maximize",17))},choose(F,x,U,{onHover:X=()=>{}}={}){const q=ze.getBoundingClientRect(),Y=x.x-q.left,ot=x.y-q.top,ct=F.length,lt=ct<=2?62:ct<=4?74:88,_t=()=>{$e.classList.add("hidden"),$e.replaceChildren(),X(null)},xt=F.slice(0,8).map((At,Nt)=>{const Tt=At.kind==="ac"?e.acCfg.get(At.id):e.lightCfg.get(At.id),le=-Math.PI/2+Nt*2*Math.PI/Math.min(ct,8),ye=At.kind==="ac"?r.acs[At.id]?.on:r.lights[At.id]?.on,me=(Tt?.name||At.id).length>16?`${(Tt?.name||At.id).slice(0,15)}…`:Tt?.name||At.id;return v(`button.ring-item${ye?".on":""}`,{style:{left:`${Y+Math.cos(le)*lt}px`,top:`${ot+Math.sin(le)*lt}px`},onclick:ge=>{ge.stopPropagation(),_t(),U(At)},onpointerenter:()=>X(At),onpointerleave:()=>X(null)},v("span.ring-icon",wt(At.kind==="ac"?Tt?.type==="thermostat"?"thermo":"ac":Tt?.type||"bulb",17)),v("span.ring-name",me))});$e.replaceChildren(v("div.ring-dot",{style:{left:`${Y}px`,top:`${ot}px`}}),...xt),$e.classList.remove("hidden"),$e.onpointerdown=At=>{At.target===$e&&_t()}},toast:ae,setSunMode:N,setWeather:Dt,safetyTap:Vt,themeChanged(){lr.set(Vu().mood),on()},anchorMenu:nt}}const Zu=["sun","sofa","film","moon","door","bed","tv","sparkles"],Ju=["north","south","east","west"],Jw=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],ip=["id","name","room","type","pos","y","rot","length","capabilities","color"],sp=["id","name","room","wall","pos","y","min","max"];class I0 extends Error{}const _e=n=>{throw new I0(n)},ts=n=>typeof n=="number"&&Number.isFinite(n),pl=n=>Array.isArray(n)&&n.length===2&&n.every(ts),Ii=n=>Math.round(n*100)/100,Mr=(n,t)=>Object.fromEntries(Object.entries(n||{}).filter(([e])=>t.includes(e)));function jw(n){const t=structuredClone(n);for(const e of[t.lights||[],t.acs||[]])for(const i of e)if(wr.some(s=>i[s])){for(const s of wr)delete i[s];i.linked=!0}return t}function Qw(n,t){for(const e of["lights","acs"]){const i=new Map((t[e]||[]).map(s=>[s.id,Mr(s,wr)]));for(const s of n[e]||[]){delete s.linked;for(const o of wr)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function Za(n,t){(!n||typeof n!="object")&&_e(`${t}: a furniture item must be an object`),al.includes(n.type)||_e(`${t}: unknown furniture type "${n.type}". Use one of: ${al.join(", ")}`),pl(n.pos)||_e(`${t}: "pos" must be [x, z] in metres (the centre of the piece)`);const e=Mr(n,Jw);e.pos=e.pos.map(Ii),e.rot!=null&&(ts(e.rot)||_e(`${t}: "rot" must be a number of degrees`),e.rot=Math.round(e.rot));for(const i of["width","height","depth"])e[i]!=null&&!(ts(e[i])&&e[i]>.1&&e[i]<12)&&_e(`${t}: "${i}" must be metres between 0.1 and 12`);e.size!=null&&!(pl(e.size)&&e.size.every(i=>i>.1&&i<15))&&_e(`${t}: "size" must be [width, depth] in metres`),e.color!=null&&!/^#[0-9a-f]{6}$/i.test(e.color)&&_e(`${t}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])e[i]!=null&&!(Number.isInteger(e[i])&&e[i]>=0&&e[i]<=12)&&_e(`${t}: "${i}" must be a whole number 0–12`);return e.upper!=null&&(e.upper=!!e.upper),e.rot===0&&delete e.rot,e}function br(n,[t,e],i){const s=ed(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&t>=o.rect[0]-.01&&t<=o.rect[0]+o.rect[2]+.01&&e>=o.rect[1]-.01&&e<=o.rect[1]+o.rect[3]+.01)}const ju=(n,t)=>t?.level??ed(n)[0].id,Ic=(n,t,e)=>ju(n,t)===ju(n,e);function Ns(n,t,e){const i=n.findIndex(s=>s.id===t);return i<0&&_e(`There is no ${e} with id "${t}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function op(n,t){return Array.isArray(n)&&n.length===4&&n.every(ts)&&n[2]>.3&&n[3]>.3||_e(`${t}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Ii)}function tE(n,t){(!Array.isArray(t)||!t.length)&&_e('"operations" must be a non-empty list');const e=structuredClone(n);for(const c of["rooms","openings","furniture","lights","acs","scenes"])e[c]=e[c]||[];const i=e.furniture.length,s=e.openings.length,o=new Set,r=new Set,a=[],l=[],u=(c,h)=>((!Number.isInteger(c.index)||c.index<0||c.index>=i)&&_e(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(c.index)&&_e(`${h}: furniture #${c.index} is already removed in this edit`),c.index);return t.forEach((c,h)=>{const d=`Operation ${h+1} (${c?.op})`;switch((!c||typeof c!="object")&&_e(`Operation ${h+1} must be an object`),c.op){case"set_home":{c.name!=null&&(e.name=String(c.name).slice(0,60)),c.outdoorTemp!=null&&(ts(c.outdoorTemp)||_e(`${d}: outdoorTemp must be a number`),e.outdoorTemp=c.outdoorTemp),c.wallHeight!=null&&(ts(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||_e(`${d}: wallHeight must be 1.8–6 m`),e.wallHeight=c.wallHeight),c.camera!=null&&(e.camera={...e.camera,...Mr(c.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&_e(`${d}: "id" must be a short word like "office"`),e.rooms.some(m=>m.id===c.id)&&_e(`${d}: a room "${c.id}" already exists`),c.floor!=null&&!dr.includes(c.floor)&&_e(`${d}: "floor" must be one of ${dr.join(", ")}`);const f={id:c.id,name:String(c.name||c.id),rect:op(c.rect,d),floor:c.floor||"oak"};c.level!=null&&(f.level=String(c.level)),e.rooms.push(f),l.push(`added room ${c.name||c.id}`);break}case"add_floor":case"update_floor":{const f=c.op==="add_floor";if((typeof c.id!="string"||!/^[a-z0-9_.-]+$/i.test(c.id))&&_e(`${d}: "id" must be a short word like "upstairs"`),!Array.isArray(e.levels)||!e.levels.length){e.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const p of e[_])p.level??="ground"}let m=e.levels.find(_=>_.id===c.id);f&&m&&_e(`${d}: a floor "${c.id}" already exists`),!f&&!m&&_e(`${d}: there is no floor "${c.id}". Floors: ${e.levels.map(_=>_.id).join(", ")}`),f&&(m={id:c.id,name:String(c.name||c.id)},c.below?e.levels.unshift(m):e.levels.push(m)),c.name!=null&&(m.name=String(c.name).slice(0,40)),c.wallHeight!=null&&(ts(c.wallHeight)&&c.wallHeight>1.8&&c.wallHeight<6||_e(`${d}: wallHeight must be 1.8–6 m`),m.wallHeight=c.wallHeight),l.push(`${f?"added":"changed"} floor ${m.name}`);break}case"update_room":{const f=e.rooms[Ns(e.rooms,c.id,"room")];if(c.name!=null&&(f.name=String(c.name)),c.rect!=null){const m=op(c.rect,d),[_,p]=[m[0]-f.rect[0],m[1]-f.rect[1]];if(c.moveContents!==!1&&(_||p)){const g=b=>br({rooms:[f]},b);for(const b of e.furniture)Ic(e,b,f)&&g(b.pos)&&(b.pos=[Ii(b.pos[0]+_),Ii(b.pos[1]+p)]);for(const b of[...e.lights,...e.acs])b.room===f.id&&(b.pos=[Ii(b.pos[0]+_),Ii(b.pos[1]+p)])}f.rect=m}c.floor!=null&&(dr.includes(c.floor)||_e(`${d}: "floor" must be one of ${dr.join(", ")}`),f.floor=c.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=Ns(e.rooms,c.id,"room");[...e.lights,...e.acs].filter(p=>p.room===c.id).some(Un)&&_e(`${d}: this room has devices linked to real hardware; unlink them in the editor first`);const _=e.rooms[f];e.furniture.forEach((p,g)=>{g<i&&Ic(e,p,_)&&br({rooms:[_]},p.pos)&&o.add(g)}),e.lights=e.lights.filter(p=>p.room!==c.id),e.acs=e.acs.filter(p=>p.room!==c.id),e.rooms.splice(f,1),l.push(`removed room ${_.name}`);break}case"furnish_room":{const f=e.rooms[Ns(e.rooms,c.room,"room")];Array.isArray(c.items)||_e(`${d}: "items" must be a list of furniture`),e.furniture.forEach((m,_)=>{_<i&&Array.isArray(m.pos)&&Ic(e,m,f)&&br({rooms:[f]},m.pos)?.id===f.id&&o.add(_)}),c.items.forEach((m,_)=>a.push(Za(f.level&&!m?.level?{...m,level:f.level}:m,`${d}, item ${_+1}`))),l.push(`refurnished ${f.name} (${c.items.length} pieces)`);break}case"add_furniture":{const f=c.items||[c.item];f.forEach((m,_)=>a.push(Za(m,`${d}, item ${_+1}`))),l.push(`added ${f.map(m=>m.type).join(", ")}`);break}case"update_furniture":{const f=u(c,d);e.furniture[f]=Za({...e.furniture[f],...c.set||{}},d),l.push(`changed ${e.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=u(c,d);o.add(f),l.push(`removed ${e.furniture[f].type} #${f}`);break}case"add_opening":{const f=c.type||"door";["door","window","open"].includes(f)||_e(`${d}: "type" must be door, window or open`),(!pl(c.from)||!pl(c.to))&&_e(`${d}: "from" and "to" must be [x, z] points on a wall`),c.from[0]!==c.to[0]&&c.from[1]!==c.to[1]&&_e(`${d}: an opening must be horizontal or vertical`);const m={type:f,from:c.from.map(Ii),to:c.to.map(Ii)};c.level!=null&&(m.level=String(c.level)),f==="window"&&(ts(c.sill)&&(m.sill=c.sill),ts(c.head)&&(m.head=c.head)),e.openings.push(m),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(c.index)||c.index<0||c.index>=s)&&_e(`${d}: "index" must be 0–${s-1}`),r.add(c.index),l.push(`removed ${e.openings[c.index].type} #${c.index}`);break}case"add_light":case"add_ac":{const f=c.op==="add_light",m=f?e.lights:e.acs,_=Mr(c,f?ip:sp);(typeof _.id!="string"||!_.id)&&_e(`${d}: "id" is required, e.g. "living.reading"`),[...e.lights,...e.acs].some(p=>p.id===_.id)&&_e(`${d}: id "${_.id}" is taken`),f&&!Vc.includes(_.type)&&_e(`${d}: "type" must be one of ${Vc.join(", ")}`),!f&&!Ju.includes(_.wall)&&_e(`${d}: "wall" must be one of ${Ju.join(", ")}`),m.push(_),l.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=c.op==="update_light",m=f?e.lights:e.acs,_=Ns(m,c.id,f?"light":"AC"),p=Mr(c.set,(f?ip:sp).filter(g=>g!=="id"));(wr.some(g=>c.set?.[g])||c.set?.linked!=null)&&_e(`${d}: links to real devices are made in the editor, not here`),Object.assign(m[_],p),l.push(`changed ${m[_].name||m[_].id}`);break}case"remove_light":case"remove_ac":{const f=c.op==="remove_light",m=f?e.lights:e.acs,_=Ns(m,c.id,f?"light":"AC");Un(m[_])&&_e(`${d}: "${m[_].name}" is a real device; unlink it in the editor before removing it`);const[p]=m.splice(_,1);for(const g of e.scenes)delete g[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=c.op==="add_scene",m=f?c:{...e.scenes[Ns(e.scenes,c.id,"scene")],...c.set||{}};f&&e.scenes.some(p=>p.id===c.id)&&_e(`${d}: a scene "${c.id}" already exists`),(typeof m.id!="string"||!m.id)&&_e(`${d}: "id" is required`),m.icon!=null&&!Zu.includes(m.icon)&&_e(`${d}: "icon" must be one of ${Zu.join(", ")}`);const _={id:m.id,name:String(m.name||m.id),icon:m.icon||"sparkles",lights:m.lights||{},acs:m.acs||{}};for(const[p,g]of Object.entries(_.lights))p!=="*"&&!e.lights.some(b=>b.id===p)&&_e(`${d}: unknown light "${p}"`),g.brightness!=null&&!(g.brightness>0&&g.brightness<=1)&&_e(`${d}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(_.acs))p!=="*"&&!e.acs.some(g=>g.id===p)&&_e(`${d}: unknown AC "${p}"`);f?e.scenes.push(_):e.scenes[e.scenes.findIndex(p=>p.id===c.id)]=_,l.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=Ns(e.scenes,c.id,"scene");l.push(`removed scene ${e.scenes[f].name}`),e.scenes.splice(f,1);break}default:_e(`${d}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),e.furniture=e.furniture.filter((c,h)=>!o.has(h)).concat(a),e.openings=e.openings.filter((c,h)=>!r.has(h)),{plan:e,changes:l,warnings:U0(e)}}function U0(n){try{id(structuredClone(n))}catch(e){_e(e.message)}const t=[];n.furniture.forEach((e,i)=>{al.includes(e.type)||_e(`Furniture #${i} has unknown type "${e.type}"`),br(n,e.pos,ju(n,e))||t.push(`furniture #${i} (${e.type}) stands outside every room of its floor`)});for(const e of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===e.room);i&&br({rooms:[i]},e.pos)?.id!==i.id&&t.push(`${e.name||e.id} is outside its room "${i.name}"`)}return t}function eE(n,t){(!t||typeof t!="object"||!Array.isArray(t.rooms))&&_e('"plan" must be a floor plan object with a "rooms" list');const e=Qw(structuredClone(t),n);e.furniture=(e.furniture||[]).map((s,o)=>Za(s,`Furniture #${o}`)),n.version!=null&&e.version==null&&(e.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>Un(s)&&![...e.lights||[],...e.acs||[]].some(o=>o.id===s.id));return i.length&&_e(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:e,warnings:U0(e)}}const nE={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function Uc(){return al.map(n=>{const[t,e]=$M({type:n});return{type:n,footprint:[Ii(t),Ii(e)],about:nE[n]||n}})}const cr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},ur={warm:2700,neutral:4e3,cool:6500},Ba=(n,t,e)=>Math.min(e,Math.max(t,n)),rp=n=>`${Math.round(n*100)}%`;class Qu extends Error{}const Dn=n=>{throw new Qu(n)};function iE({store:n,config:t,raw:e,render:i,onAction:s}){const{state:o}=n,r=new Map(t.rooms.map(T=>[T.id,T.name]));function a(T){const O=T.capabilities;return O.length?[O.includes("brightness")&&"dims",O.includes("temp")&&"white temperature",O.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(T,O=o.lights[T.id]){if(!O.on)return"off";const w=["on"];return T.capabilities.includes("brightness")&&w.push(rp(O.brightness)),O.color&&T.capabilities.includes("color")?w.push(`colour ${O.color}`):T.capabilities.includes("temp")&&w.push(`${O.temp} K`),w.join(", ")}function u(T,O=o.acs[T.id]){const w=`room ${O.roomTemp.toFixed(1)}°C`;return O.on?`on, ${O.mode}, target ${O.target}°C, fan ${O.fan} (${w})`:`off (${w})`}const c=T=>({id:T.id,name:T.name,room:T.room,type:T.type,abilities:T.capabilities,real:Un(T),...o.lights[T.id],brightness:Math.round(o.lights[T.id].brightness*100)}),h=T=>({id:T.id,name:T.name,room:T.room,real:Un(T),min:T.min,max:T.max,modes:n.acFeatures(T.id).modes,fans:n.acFeatures(T.id).fans,on:o.acs[T.id].on,target:o.acs[T.id].target,mode:o.acs[T.id].mode,fan:o.acs[T.id].fan,roomTemp:o.acs[T.id].roomTemp});function d(){const T=t.lights.filter(L=>o.lights[L.id].on).length,O=t.acs.filter(L=>o.acs[L.id].on).length,w=t.scenes.find(L=>L.id===o.scene),I=[`Home "${t.name}": ${t.rooms.length} rooms, ${t.lights.length} lights (${T} on), ${t.acs.length} air conditioners (${O} running).${w?` Active scene: ${w.name}.`:""}`];for(const L of t.rooms){const j=t.lights.filter(ht=>ht.room===L.id),at=t.acs.filter(ht=>ht.room===L.id);if(!j.length&&!at.length){I.push("",`${L.name} [${L.id}] — no devices`);continue}I.push("",`${L.name} [${L.id}]`);for(const ht of j)I.push(`  • ${ht.name} [${ht.id}] — light (${ht.type}; ${a(ht)}): ${l(ht)}`);for(const ht of at)I.push(`  • ${ht.name} [${ht.id}] — air conditioner (${ht.min}–${ht.max}°C): ${u(ht)}`)}return t.scenes.length&&I.push("",`Scenes: ${t.scenes.map(L=>`${L.name} [${L.id}]`).join(", ")}`),I.join(`
`)}function f(){return{home:t.name,scene:o.scene,rooms:t.rooms.map(T=>({id:T.id,name:T.name,lights:t.lights.filter(O=>O.room===T.id).map(c),acs:t.acs.filter(O=>O.room===T.id).map(h)})),scenes:t.scenes.map(T=>({id:T.id,name:T.name}))}}const m=T=>String(T).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(T,O,w){T==null&&Dn(`Say which ${w} to change: ids, room ids, names, or "all".`);const I=Array.isArray(T)?T:[T];I.length||Dn(`The list of ${w} is empty.`);const L=new Set;for(const j of I){const at=m(j);if(at==="all"||at==="*"||at==="everything"){for(const tt of O)L.add(tt);continue}const ht=O.find(tt=>tt.id===j);if(ht){L.add(ht);continue}const Mt=t.rooms.find(tt=>tt.id===j||m(tt.name)===at);if(Mt){const tt=O.filter(Et=>Et.room===Mt.id);tt.length||Dn(`${Mt.name} has no ${w}.`);for(const Et of tt)L.add(Et);continue}const Dt=O.filter(tt=>m(tt.name)===at||m(`${r.get(tt.room)} ${tt.name}`)===at);if(Dt.length===1){L.add(Dt[0]);continue}const J=O.filter(tt=>m(`${r.get(tt.room)} ${tt.name} ${tt.id}`).includes(at));if((Dt.length>1||J.length>1)&&Dn(`"${j}" matches several ${w}: ${(Dt.length>1?Dt:J).map(tt=>`${tt.name} [${tt.id}]`).join(", ")}. Use an id.`),J.length===1){L.add(J[0]);continue}Dn(`No ${w.replace(/s$/,"")} matches "${j}". Known: ${O.map(tt=>`${tt.name} [${tt.id}]`).join(", ")}.`)}return[...L]}function p(T){const O=m(T);if(cr[O])return cr[O];const w=String(T).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(w)?w.toLowerCase():(Dn(`Colour "${T}" is not understood. Use #rrggbb or one of ${Object.keys(cr).join(", ")}.`),null)}function g(T){const O=_(T.lights??T.targets??T.target,t.lights,"lights"),w=[],I=[];for(const L of O){const j=L.capabilities,at={};if(T.on!=null&&(at.on=!!T.on),T.brightness!=null){const ht=Number(T.brightness);Number.isFinite(ht)||Dn('"brightness" is a percentage, 1–100.'),j.includes("brightness")?(at.brightness=Ba(ht>1||ht===0?ht/100:ht,.05,1),at.on??=!0):w.push(`${L.name} cannot dim.`)}T.white!=null&&T.color_temperature==null&&(T.color_temperature=ur[m(T.white)]??Dn('"white" is warm, neutral or cool.')),T.color_temperature!=null&&(j.includes("temp")?(at.temp=Ba(Number(T.color_temperature),2200,6500),at.color=null,at.on??=!0):w.push(`${L.name} has no adjustable white.`)),T.color!=null&&(j.includes("color")?(at.color=p(T.color),at.on??=!0):w.push(`${L.name} cannot change colour.`)),T.toggle&&(at.on=!o.lights[L.id].on),Object.keys(at).length&&(n.setLight(L.id,at),I.push(L))}return!I.length&&!w.length&&Dn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:I,notes:w}}function b(T){const O=_(T.acs??T.targets??T.target,t.acs,"air conditioners"),w=[],I=[];for(const L of O){const j=n.acFeatures(L.id),at={};if(T.temperature!=null){const ht=Math.round(Number(T.temperature));Number.isFinite(ht)||Dn('"temperature" is in °C.'),(ht<L.min||ht>L.max)&&w.push(`${L.name} goes from ${L.min} to ${L.max}°C; set to ${Ba(ht,L.min,L.max)}.`),at.target=Ba(ht,L.min,L.max)}T.mode!=null&&(j.modes.includes(T.mode)||Dn(`${L.name} modes: ${j.modes.join(", ")}.`),at.mode=T.mode),T.fan!=null&&(j.fans.includes(T.fan)||Dn(`${L.name} fan speeds: ${j.fans.join(", ")}.`),at.fan=T.fan),T.on!=null?at.on=!!T.on:Object.keys(at).length&&(at.on=!0),Object.keys(at).length&&(n.setAC(L.id,at),I.push(L))}return I.length||Dn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:I,notes:w}}function R(T){const O=m(T.scene??""),w=t.scenes.find(I=>I.id===T.scene||m(I.name)===O);return w||Dn(`No scene "${T.scene}". Scenes: ${t.scenes.map(I=>`${I.name} [${I.id}]`).join(", ")||"none"}.`),n.applyScene(w.id),w}function M(T,O,w){return[...T.map(L=>w==="light"?`${r.get(L.room)} · ${L.name}: ${l(L)}`:`${r.get(L.room)} · ${L.name}: ${u(L)}`),...O].join(`
`)}function C(T,O){const w=T.map(j=>j.name),I=w.length>3?`${w.length} ${O==="light"?"lights":"ACs"}`:w.join(", ");if(O==="light"){const j=T.filter(Dt=>o.lights[Dt.id].on).length,at=j===T.length?"On":j===0?"Off":"Set",ht=o.lights[T[0].id],Mt=T.length===1&&ht.on&&T[0].capabilities.includes("brightness")?` · ${rp(ht.brightness)}`:"";return`${at}: ${I}${Mt}`}const L=o.acs[T[0].id];return L.on?`${I} → ${L.target}° ${L.mode}`:`Off: ${I}`}const P={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},z={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:Uc().map(T=>T.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},E=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:d(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:P,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(ur)},color:{type:"string",description:`#rrggbb or ${Object.keys(cr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const{changed:O,notes:w}=g(T);return{text:M(O,w,"light")||w.join(`
`),summary:O.length?C(O,"light"):w[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...P,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:xp},fan:{type:"string",enum:yp}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const{changed:O,notes:w}=b(T);return{text:M(O,w,"ac"),summary:C(O,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(T){const O=R(T),w=t.lights.filter(I=>o.lights[I.id].on);return{text:`Scene "${O.name}" is on. Lights on now: ${w.map(I=>`${I.name} (${l(I)})`).join(", ")||"none"}.`,summary:`Scene · ${O.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const T=jw(e),O=(T.furniture||[]).map((w,I)=>({index:I,...w}));return{text:`${ap}

Furniture catalogue (type — default [width, depth] in m — notes):
`+Uc().map(w=>`  ${w.type} — [${w.footprint.join(", ")}] — ${w.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...T,furniture:O},null,1)}`,data:{plan:{...T,furniture:O},catalogue:Uc()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:dr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:z},item:z,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${Vc.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:Ju},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Zu},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(T){const{plan:O,changes:w,warnings:I}=tE(e,T.operations);return{text:`Saved: ${w.join("; ")}. The 3D model on the user's screen is updating now.`+(I.length?`
Check: ${I.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:T.note||sE(w.join(", ")),savePlan:O}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(T){const O=typeof T.plan=="string"?JSON.parse(T.plan):T.plan;for(const L of O?.furniture||[])delete L.index;const{plan:w,warnings:I}=eE(e,O);return{text:"Saved. The 3D model on the user's screen is updating now."+(I.length?`
Check: ${I.join("; ")}.`:""),summary:T.note||"Replaced the floor plan",savePlan:w}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(T){T.room&&!t.rooms.some(L=>L.id===T.room)&&Dn(`No room "${T.room}".`);const O=await i?.(T.room||null);O||Dn("The 3D view cannot draw right now.");const[w,I]=O.split(",");return{image:{data:I,mimeType:w.slice(5).split(";")[0]},text:`The 3D model${T.room?` of ${r.get(T.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],y=(T,O)=>T.group==="read"||T.group==="control"&&O?.control!==!1||T.group==="edit"&&O?.edit!==!1;function S(T){return E.filter(O=>y(O,T)).map(({name:O,title:w,description:I,inputSchema:L,annotations:j})=>({name:O,title:w,description:I,inputSchema:L,annotations:j}))}async function B(T,O,w,I){const L=E.find(j=>j.name===T);if(!L)return k(`Unknown tool "${T}". Tools: ${S(w).map(j=>j.name).join(", ")}.`,`Unknown tool ${T}`);if(!y(L,w))return k(`The owner of this home has not allowed ${L.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${L.title}`);try{const j=await L.run(O||{});L.group==="control"&&s?.({client:I,summary:j.summary});const at=[];j.image&&at.push({type:"image",...j.image}),at.push({type:"text",text:j.text});const ht={content:at,isError:!1,summary:j.summary,quiet:j.quiet||!1};return j.data&&(ht.structuredContent=j.data),j.savePlan&&(ht.savePlan=j.savePlan),j.undo&&(ht.undo=!0),ht}catch(j){return!(j instanceof Qu)&&!(j instanceof I0)&&!(j instanceof SyntaxError)&&console.error(j),k(j.message,`${L.title} failed: ${j.message.length>80?`${j.message.slice(0,78)}…`:j.message}`)}}function k(T,O){return{content:[{type:"text",text:`Error: ${T}`}],isError:!0,summary:O}}function V(T,O,w,I){const[L,j,at,ht]=T,Mt=(J,tt)=>({text:`${J}

${W(O)}`,summary:tt,ok:!0}),Dt=(J,tt=400)=>({text:`Not done: ${J}

The guide with every link: ${O}`,status:tt,ok:!1,summary:`Link refused: ${J}`});try{if(L==="state"||!L)return{text:`${d()}

${W(O)}`,summary:"Looked at the home",ok:!0};if(w?.control===!1)return Dt("the owner has not allowed controlling devices through this link.",403);let J;if(L==="light"){const tt={lights:[j]};if(at==="on"||at==="off")tt.on=at==="on";else if(at==="toggle")tt.toggle=!0;else if(at==="brightness")tt.brightness=Number(ht);else if(ur[at])tt.color_temperature=ur[at];else if(at==="kelvin")tt.color_temperature=Number(ht);else if(at==="color")tt.color=ht;else return Dt(`unknown light action "${at}".`);return J=g(tt),s?.({client:I,summary:C(J.changed,"light")}),Mt(`Done.
${M(J.changed,J.notes,"light")}`,C(J.changed,"light"))}if(L==="ac"){const tt={acs:[j]};if(at==="on"||at==="off")tt.on=at==="on";else if(at==="temp")tt.temperature=Number(ht);else if(at==="mode")tt.mode=ht;else if(at==="fan")tt.fan=ht;else return Dt(`unknown AC action "${at}".`);return J=b(tt),s?.({client:I,summary:C(J.changed,"ac")}),Mt(`Done.
${M(J.changed,J.notes,"ac")}`,C(J.changed,"ac"))}if(L==="scene"){const tt=R({scene:j});return s?.({client:I,summary:`Scene · ${tt.name}`}),Mt(`Done. Scene "${tt.name}" is on.`,`Scene · ${tt.name}`)}if(L==="room"||L==="all"){const tt=L==="room"?j:"all",[Et,$t]=L==="room"?[at,ht]:[j,at];if(L==="all"&&Et==="off"){n.setAllLights(!1);for(const Ct of t.acs)n.setAC(Ct.id,{on:!1});return s?.({client:I,summary:"Everything off"}),Mt("Done. Every light and air conditioner is off.","Everything off")}if(Et==="lights"&&($t==="on"||$t==="off")){J=g({lights:[tt],on:$t==="on"});const Ct=`${$t==="on"?"On":"Off"}: ${tt==="all"?"all lights":`${r.get(tt)||tt} lights`}`;return s?.({client:I,summary:Ct}),Mt(`Done.
${M(J.changed,J.notes,"light")}`,Ct)}if(Et==="acs"&&($t==="on"||$t==="off")){J=b({acs:[tt],on:$t==="on"});const Ct=`${$t==="on"?"On":"Off"}: ${tt==="all"?"all ACs":`${r.get(tt)||tt} ACs`}`;return s?.({client:I,summary:Ct}),Mt(`Done.
${M(J.changed,J.notes,"ac")}`,Ct)}}return Dt(`"${T.join("/")}" is not an action link.`,404)}catch(J){return J instanceof Qu||console.error(J),Dt(J.message)}}const W=T=>`The home now:
${d()}

All actions: ${T}`;function N(T){const O=[T?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",T?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${O.length?` and ${O.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(T?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function H(T,O){const w=O?.control!==!1,I=O?.edit!==!1,L=[];if(L.push(`# House Control — ${t.name}`,""),L.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),L.push("## Rules",""),L.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),L.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),L.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),L.push("- Air conditioners may be infrared: the state below is what was last sent to them."),w||L.push("- The owner made this link read-only for devices: you can look, but not switch anything."),L.push(""),L.push("## How to act",""),L.push("Use the first of these that you can:",""),L.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${T}/mcp\` (Streamable HTTP, no sign-in). Tools: ${S(O).map(j=>j.name).join(", ")}.`),L.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${T}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${T}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${T}/api/tools\`; OpenAPI: \`${T}/openapi.json\`.`),L.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${T}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),L.push(""),L.push("## The home right now","","```",d(),"```",""),L.push(`Fresh state at any time: ${T}/do/state`,""),w){L.push("## Action links",""),L.push("### Everything"),L.push(`- All lights on: ${T}/do/all/lights/on`),L.push(`- All lights off: ${T}/do/all/lights/off`),t.acs.length&&L.push(`- Every air conditioner off: ${T}/do/all/acs/off`),L.push(`- Everything off (lights and air conditioners): ${T}/do/all/off`);for(const j of t.scenes)L.push(`- Scene "${j.name}": ${T}/do/scene/${encodeURIComponent(j.id)}`);for(const j of t.rooms){const at=t.lights.filter(Mt=>Mt.room===j.id),ht=t.acs.filter(Mt=>Mt.room===j.id);if(!(!at.length&&!ht.length)){L.push("",`### ${j.name}`),at.length>1&&L.push(`- All ${j.name} lights: on ${T}/do/room/${j.id}/lights/on · off ${T}/do/room/${j.id}/lights/off`);for(const Mt of at){const Dt=`${T}/do/light/${encodeURIComponent(Mt.id)}`,J=[`on ${Dt}/on`,`off ${Dt}/off`];if(Mt.capabilities.includes("brightness"))for(const tt of[10,30,50,75,100])J.push(`${tt}% ${Dt}/brightness/${tt}`);if(Mt.capabilities.includes("temp"))for(const tt of Object.keys(ur))J.push(`${tt} white ${Dt}/${tt}`);if(Mt.capabilities.includes("color"))for(const tt of Object.keys(cr))J.push(`${tt} ${Dt}/color/${tt}`);L.push(`- ${Mt.name} [${l(Mt)}]: ${J.join(" · ")}`)}for(const Mt of ht){const Dt=`${T}/do/ac/${encodeURIComponent(Mt.id)}`,J=n.acFeatures(Mt.id),tt=[];for(let Et=Math.max(Mt.min,17);Et<=Math.min(Mt.max,28);Et++)tt.push(`${Et}° ${Dt}/temp/${Et}`);L.push(`- ${Mt.name} [${u(Mt)}]: on ${Dt}/on · off ${Dt}/off`),L.push(`  - temperature (switches it on): ${tt.join(" · ")}`),L.push(`  - mode: ${J.modes.map(Et=>`${Et} ${Dt}/mode/${Et}`).join(" · ")}`),L.push(`  - fan: ${J.fans.map(Et=>`${Et} ${Dt}/fan/${Et}`).join(" · ")}`)}}}L.push("")}if(I){L.push("## Changing the home itself (the 3D model)",""),L.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),L.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${T}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),L.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),L.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),L.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const j=t.rooms[0]?.id||"living";L.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${j}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),L.push(ap,"")}return L.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),L.join(`
`)}return{async handle(T){const{op:O,permissions:w,base:I,client:L}=T;switch(O){case"tools":return{tools:S(w)};case"call":return B(T.tool,T.arguments,w,L);case"guide":return{text:H(I,w)};case"instructions":return{text:N(w)};case"link":return V(T.path||[],I,w,L);default:return{error:`Unknown request ${O}`}}}}}const sE=n=>n.charAt(0).toUpperCase()+n.slice(1),ap=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,oE=720,lp=360,cp=480,rE=600;function aE(n,t,e,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(cp,Math.max(lp,n/2));return{kind:"split",start:n-s,end:n-s}}if(e&&e.width>0&&e.height>e.width)return{kind:"split",start:e.x,end:e.x+e.width};if(e&&e.height>0)return{kind:"table",start:e.y,end:e.y+e.height};if(n>=oE&&n>t*.8){const s=Math.min(cp,Math.max(lp,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=rE&&t>n?{kind:"stack",start:Math.round(t/2)}:{kind:"stack",start:null}}const lE=(n,t)=>n&&t&&n.kind===t.kind&&n.start===t.start&&n.end===t.end;function cE(n,t,e){const{kind:i,id:s}=e;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:e.on??!n.state.lights[s].on});break;case"room":{const o=t.lights.filter(a=>a.room===s).map(a=>a.id),r=e.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(e.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:e.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(e.target)&&n.setAC(s,{target:e.target});break;default:return!1}return!0}const uE=900;let Nc=0,up=0;function dE(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function dp(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function hp(n,t){try{const e=t.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new e(t,{bubbles:!0}))}catch{}}const Oc=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function hE(){const n=dE();if(n){for(const t of["pointerdown","pointermove","keydown"])window.addEventListener(t,e=>{const i=performance.now();if(dp(n)){hp(n,t),Nc=i+uE,Oc(e);return}if(i<Nc){Oc(e);return}t!=="pointermove"&&i-up>1e3&&(up=i,hp(n,t))},{capture:!0,passive:!1});for(const t of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(t,e=>{(performance.now()<Nc||dp(n))&&Oc(e)},{capture:!0,passive:!1})}}Nd();cl();const Fc=[62,50],Lo=document.getElementById("app");Xn&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const t=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));Xn&&t&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${t}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function kc(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),t=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),t}function fE(n,t){const e=new URL(location.href);e.searchParams.set("mode",n),t&&e.searchParams.set("room",t),location.href=e.toString()}function pE(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Sr(n,t){console.error(t),Lo.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(t?.message||t)))),String(t?.message||t)}async function mE(){let n,t;try{t=await nd(),n=id(structuredClone(t))}catch(w){Sr("Could not open this home",w);return}vw(n.theme);const e=Em(n);j0(n);const i=[...n.lights,...n.acs].some(Un);if(!e.restored&&!i){const w=n.scenes.find(I=>I.id==="cozy")||n.scenes[1]||n.scenes[0];w&&e.applyScene(w.id),n.acs[0]&&e.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=Zw(Lo,n,e,{onFocus:w=>s?.focus(w),onSunMode:()=>f(),onMenu:(w,I)=>{if(I!=="escape"){if(I!=="agent")if(I==="scan")fE("scan",o.room!=="all"?o.room:null);else if(I==="kiosk"){const{on:L,ok:j}=bw();o.setKioskIcon(L),o.toast(j?L?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else I==="layout"?o.openSheet({kind:"display"}):pE()}}});try{let w=function(L){if(L.kind==="ac"||L.kind==="group"){o.openSheet({kind:L.kind,id:L.id});return}const j=e.lightCfg.get(L.id);if(j.dumb||j.plate&&!Un(j)){I(L);return}o.openSheet({kind:"light",id:L.id})},I=function(L){if(L)if(L.kind==="light"){const j=e.lightCfg.get(L.id);if(["leak","gas","co2"].includes(j.type)){o.safetyTap(j);return}if(["valve","siren"].includes(j.type)){o.confirmPower(j,!e.state.lights[j.id]?.on,()=>{e.toggleLight(j.id)});return}if(!n.explainSwitches&&(j.dumb||j.plate&&!Un(j))){const at=j.dumb&&j.poweredBy?e.lightCfg.get(j.poweredBy):null,ht=at?at.id:L.id;o.confirmPower(e.lightCfg.get(ht),!e.state.lights[ht]?.on,()=>{e.toggleLight(ht);for(const Mt of n.lights)Mt.poweredBy===ht&&s.highlight(Mt.id,2)});return}if(j.dumb){const at=j.poweredBy&&e.lightCfg.get(j.poweredBy);at&&s.highlight(at.id),o.toast(at?`${j.name} is powered by ${at.name}${Un(at)?"":" (a plain switch)"}`:`${j.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(j.plate&&!Un(j)){s.highlight(j.id,2);const at=n.lights.filter(ht=>ht.poweredBy===j.id).map(ht=>ht.name);o.toast(`${j.name} is a plain switch${at.length?` for ${at.join(", ")}`:""}`);for(const ht of n.lights)ht.poweredBy===j.id&&s.highlight(ht.id,2);return}o.confirmPower(j,!e.state.lights[L.id].on,()=>{e.toggleLight(L.id);for(const at of n.lights)at.poweredBy===L.id&&s.highlight(at.id,2)})}else L.kind==="ac"?o.openSheet(L):L.kind==="room"&&o.selectRoom(L.id)};s=x0(o.canvas,n,e,{background:Vu().bg,level:gE(n),onLevel(L){o.levelShown(L);try{localStorage.setItem(N0(n),L)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:L=>{if(ss.low||ss.source==="pinned"||_0())return;const j=ku(Fu.low);s?.setGraphics({...j}),cl(),o.toast(`Switched to Low power for smooth motion on this device (${L} fps). Display settings change it back.`)},onPick:L=>I(L),onAmbiguous:(L,j,at)=>o.choose(L,j,ht=>at==="hold"?w(ht):I(ht),{onHover:ht=>{ht?.kind==="light"&&s.highlight(ht.id,1.2)}}),onHold:L=>w(L)})}catch(w){Sr("3D view failed to start",w);return}o.attach(s),Sw(),am(n,(w,I)=>s.setPresence(w,I));let r=new Map;jM(n,{sources(w){o.setTimerSources(w);const I=new Map;for(const[L,j]of w)I.set(j.entity,[...I.get(j.entity)||[],L]);r=new Map;for(const L of I.values()){const j=L.filter(at=>!n.lights.find(ht=>ht.id===at)?.plate);for(const at of j.length?j:L)r.set(at,!0)}},tick(w){o.setTimers(w),s.setTimers(new Map([...w].filter(([I])=>r.has(I))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",u={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let c="auto";try{const w=localStorage.getItem(l);(w==="day"||w==="night")&&(c=w)}catch{}let h=null;function d(){a||(s.setSun(c==="auto"?h:u[c]),o.setSunMode(c))}function f(){c={auto:"day",day:"night",night:"auto"}[c];try{c==="auto"?localStorage.removeItem(l):localStorage.setItem(l,c)}catch{}d()}if(mw(w=>{s?.setBackground?.(w.bg),o.themeChanged?.()}),(n.showWeather!==!1||n.weatherFx!==!1)&&rm(w=>{o.setWeather(w),n.weatherFx!==!1&&s.setWeather(w&&!w.stale?w:null)},{entity:n.weather||null}),a){const[w,I]=a.split(",").map(Number);s.setSun({azimuth:w,elevation:I})}else om(w=>{h=w,c==="auto"&&s.setSun(w)}),d();const m=im(n).map((w,I)=>({...w,color:ll[I%ll.length]}));m.length&&(s.setGroups(m),o.setGroups(m,{toggle:(w,I)=>sm(w.id,I).catch(L=>o.toast(`${w.name}: ${L.message||L}`)),show:(w,I)=>s.showGroup(w.id,I)}));const _=document.documentElement,[p,g,b,R]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let M=window.__HOUSE_BOOT__?.fold||(R?{x:p,y:g,width:b,height:R}:null),C=null,P=innerWidth>=600;function z(){if(!Xn)return;const w=aE(innerWidth,innerHeight,M,m0()),I=innerWidth>=600;if(C&&I&&!P&&s.intro(),P=I,lE(C,w))return;const L=C&&C.kind!==w.kind;C=w,_.classList.toggle("split",w.kind==="split"),_.classList.toggle("table",w.kind==="table");for(const[j,at]of[["--split-start",w.start],["--split-end",w.end]])at==null?_.style.removeProperty(j):_.style.setProperty(j,`${Math.round(at)}px`);L&&(o.relayout(),V())}ii.setFold=w=>{M=w||null,z()},window.addEventListener("house3d:layout",z),window.addEventListener("resize",z),z();const E=n.levels.length>1?44:0,y=n.hideRoomList===!0;_.classList.toggle("no-list",y);const S=n.scenesDock;_.dataset.dock=S;let B=0;function k(){let w=0;try{const I=window.frameElement;if(I){const L=window.parent.visualViewport?.height||window.parent.innerHeight;w=Math.max(0,Math.min(innerHeight*.5,Math.round(I.getBoundingClientRect().bottom-L)))}}catch{}w!==B&&(B=w,document.documentElement.style.setProperty("--frame-cut",`${w}px`),V())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(k)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(k)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(k),{capture:!0,passive:!0})}catch{}function V(){const w=Xn?50+kc():Fc[0],I=innerWidth<600;y&&I?s.setInsets(kc()+140,E+86+B):y&&S==="top"?s.setInsets(w+84,E):y&&S==="bottomRight"?s.setInsets(w,E+90):y?s.setInsets(w,E,S==="rail"?84:112):Xn?s.setInsets(50+kc(),(C?.kind==="stack"?36:0)+E):s.setInsets(Fc[0],Fc[1]+E)}V(),k(),setTimeout(k,800),new ResizeObserver(()=>{k(),Xn?V():s.resize()}).observe(o.canvas);const W=()=>{s.setRunning(!0),s.intro()},N=()=>{s.setRunning(!1)};if(ii.shown=W,ii.hidden=()=>{N(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},ii.setNotch=w=>o.setNotch(w),Xn){let w=null;window.addEventListener("pointerdown",I=>{const L=C?.kind==="split"?C.end:0;w=I.clientX>=L&&I.clientX-L<28?{x:I.clientX,y:I.clientY}:null},!0),window.addEventListener("pointerup",I=>{const L=w&&I.clientX-w.x>56&&Math.abs(I.clientY-w.y)<80;w=null,L&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{w=null},!0)}ii.applyRemote=w=>e.applyRemote(w),e.onSettled=tm,em(w=>e.applyRemote(w)),ii.adopt=w=>e.adopt(w),ii.share=()=>e.share(),ii.widget=w=>{e.source="Widget";try{for(const I of[].concat(w))cE(e,n,I)}finally{e.source=null}},ii.openDevice=w=>{e.acCfg.has(w)?o.openSheet({kind:"ac",id:w}):e.lightCfg.has(w)?o.openSheet({kind:"light",id:w}):n.rooms.some(I=>I.id===w)&&(o.closeSheet(),o.selectRoom(w))};const H=iE({store:e,config:n,raw:t,render:w=>vE(n,e,w),onAction:({client:w,summary:I})=>{I&&o.toast(I,w||"AI")}});ii.agent=async w=>{e.source=w.client||"AI";try{return JSON.stringify(await H.handle(w))}finally{e.source=null}},ii.agentLive=w=>o.setAgentLive(!!w),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,ii.openAtLogin=w=>{},e.onDeviceError=(w,I)=>{const L=e.lightCfg.get(w)?.name||e.acCfg.get(w)?.name||w;o.toast(`${L}: ${I}`)};const T=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?N():T());for(const w of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(w,T,{passive:!0});const O=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");e.acCfg.has(O)?o.openSheet({kind:"ac",id:O}):e.lightCfg.has(O)&&o.openSheet({kind:"light",id:O}),W(),e.summary(),window.__house={store:e,world:s,panel:o,config:n}}const N0=n=>`house.level:${n.name}`;function gE(n){try{return localStorage.getItem(N0(n))}catch{return null}}async function vE(n,t,e){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=x0(i,n,t,{onHover(){},onPick(){}}),o.setInsets(0,0),e&&o.focus({kind:"room",id:e}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}hE();const za=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";za==="editor"?(document.documentElement.classList.add("mode-editor"),Vr(()=>import("./editor-BEjjLxvB.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(Lo)).catch(n=>Sr("Editor failed to start",n))):za==="scan"?(document.documentElement.classList.add("mode-scan"),Vr(()=>import("./scan-ShxtNTX2.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(Lo)).catch(n=>Sr("Scan page failed to start",n))):za==="agent"?Vr(()=>import("./console-DdwRyPjM.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(Lo)).catch(n=>Sr("AI Access failed to start",n)):za==="island"?(document.documentElement.classList.add("mode-island"),Vr(()=>import("./island-BC_bMiCD.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(Lo)).catch(n=>console.error(n))):mE();export{vw as A,Vu as B,Wt as C,Em as D,Ka as E,al as F,_E as L,zn as M,ss as Q,Zd as R,xE as S,qs as T,um as W,Mm as a,ME as b,_p as c,nd as d,ed as e,Xn as f,Ye as g,v as h,wt as i,Un as j,x0 as k,xm as l,$M as m,id as n,hm as o,Hn as p,ii as q,fm as r,_m as s,bE as t,SE as u,k2 as v,B2 as w,dr as x,Vc as y,yE as z};
